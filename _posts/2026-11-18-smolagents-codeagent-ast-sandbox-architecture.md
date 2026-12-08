---
title: "Smolagents Audit: CodeAgent AST Execution & Sandbox Limits"
description: "Source audit of Hugging Face smolagents: CodeAgent AST execution in LocalPythonExecutor, @tool prompt synthesis, and sandbox limits."
date: 2026-11-18 11:45:00 +0900
categories: [AI, Agents]
tags: [smolagents, python, ast, security, codeagent]
image:
  path: /assets/img/posts/2026-11-18-smolagents-codeagent-ast-sandbox-architecture/diagram.png
  alt: "Smolagents CodeAgent Architecture & Security Sandbox Diagram"
image_policy: source-first-fallback
---

## The Architectural Shift: ToolCallingAgent vs CodeAgent

Traditional multi-agent frameworks—including early LangChain agent executors, AutoGen JSON tool loops, and OpenAI-style function-calling harnesses—standardized on JSON-RPC tool schemas injected directly into large language model system prompts. While structured JSON schemas provide strict parameter typing, that design introduces significant orchestration overhead on multi-step engineering tasks. Whenever a workflow needs intermediate data transformations, conditional branching, iteration over retrieved records, or multi-variable aggregation, the model must serialize every intermediate value into JSON across repeated request-response turns.

Hugging Face's [`smolagents`](https://github.com/huggingface/smolagents) takes a deliberately minimal alternative centered on **Code Agents**, implemented in `CodeAgent` alongside a conventional `ToolCallingAgent` baseline in the [official `smolagents` documentation](https://huggingface.co/docs/smolagents/en/index). Rather than constraining the model to emit one JSON tool invocation per turn, `CodeAgent` instructs the model to emit executable Python code blocks. That shift lets a single model turn express loops, conditional checks, exception handling, and multi-tool composition directly in Python, keeping intermediate variables inside the Python execution state instead of echoing them back and forth through the LLM context window.

<figure class="explanatory-image">
  <img src="/assets/img/posts/2026-11-18-smolagents-codeagent-ast-sandbox-architecture/diagram.png" alt="Smolagents CodeAgent Architecture and Security Sandbox Diagram">
  <figcaption>AI-generated illustration by Gemini; interpretation of CodeAgent architecture, not source evidence</figcaption>
</figure>

## CodeAct Grounding: Fewer Round-Trips and Higher Compositionality

The architectural rationale behind `CodeAgent` draws directly on the **CodeAct** framework introduced by Wang et al. (2024), [*Executable Code Actions Elicit Better LLM Agents*](https://arxiv.org/abs/2402.01030). By unifying tool invocation and control flow into executable Python code rather than isolated JSON or text actions, Wang et al. demonstrated across 17 evaluated language models that executable code actions improved task success rates by up to 20 percentage points over JSON and text baselines while reducing the number of multi-turn interaction steps required to complete multi-tool tasks.

Consider a concrete telemetry triage workflow where an agent must fetch service records, filter outliers above a latency threshold, compute an aggregate metric, and return a concise summary. Under a step-by-step JSON tool-calling loop, each stage forces a separate LLM turn:

1. **Step 1**: Call `fetch_records` -> Host returns the full JSON array into the conversation history.
2. **Step 2**: Model reads every record in context and emits a `filter_records` tool call.
3. **Step 3**: Model issues `compute_aggregates` on the filtered subset.
4. **Step 4**: Model formats the final user response.

In `CodeAgent`, the agent can collapse those intermediate serialization round-trips into one Python action block:

```python
# Unified multi-step action inside smolagents CodeAgent
records = fetch_telemetry_dataset("service-cluster-alpha")
high_latency_samples = [r for r in records if r["latency_ms"] > 450]
summary_metric = compute_moving_average(high_latency_samples, window=10)
final_answer(
    f"Observed {len(high_latency_samples)} outliers with mean latency {summary_metric:.2f}ms"
)
```

Because `records` and `high_latency_samples` stay inside the executor's `state` dictionary between statements, the model only sees what the script explicitly prints or passes to `final_answer(...)`. This qualitative reduction in step count and intermediate payload echoing is especially valuable in long-horizon agent harnesses—much like how event-driven orchestration in [LlamaIndex Workflows](/posts/llamaindex-workflows-event-driven-state-machines/) and typed state transitions in [PydanticAI durable graphs](/posts/pydantic-ai-durable-graph-and-replay-telemetry/) isolate intermediate state from raw prompt history.

## How `LocalPythonExecutor` Evaluates Code via `evaluate_ast`

Executing LLM-generated Python directly via Python's built-in `exec()` or `eval()` exposes the host to arbitrary file system writes, credential exfiltration, and subprocess execution. Rather than delegating to raw `exec()`, `smolagents` implements a custom AST-walking interpreter in [`src/smolagents/local_python_executor.py`](https://github.com/huggingface/smolagents/blob/main/src/smolagents/local_python_executor.py) centered on `LocalPythonExecutor` and the recursive `evaluate_ast` dispatcher.

When `CodeAgent` runs a generated code snippet locally, `LocalPythonExecutor` parses the source string with Python's `ast.parse()` and passes each AST node to `evaluate_ast`, which evaluates supported syntax nodes against an explicit `state` dictionary and controlled built-in table (`BASE_PYTHON_TOOLS` / custom tools). Documented usage exposes this control directly at agent or executor initialization:

```python
from smolagents import CodeAgent, InferenceClientModel
from smolagents.local_python_executor import LocalPythonExecutor

# 1. Standard CodeAgent configuration with explicit import allowlisting
agent = CodeAgent(
    tools=[],
    model=InferenceClientModel(),
    additional_authorized_imports=["math", "json", "numpy"],
)

# 2. Direct LocalPythonExecutor usage for isolated AST evaluation
executor = LocalPythonExecutor(
    additional_authorized_imports=["math", "statistics"],
    max_print_outputs_length=50_000,
    timeout_seconds=30,
)
state = {}
output = executor("import statistics; avg = statistics.mean([12, 18, 24])", state)
```

Inside `local_python_executor.py`, safety checks are organized around explicit module allowlists, blocklists, and AST node restrictions rather than a blanket `exec()` wrapper:

### Import Allowlisting: `BASE_BUILTIN_MODULES` and `authorized_imports`
- **`BASE_BUILTIN_MODULES`**: A minimal default list of benign standard-library modules (such as `collections`, `datetime`, `itertools`, `math`, `queue`, `random`, `re`, `stat`, `statistics`, `time`, and `unicodedata`) permitted without extra opt-in.
- **`authorized_imports` / `additional_authorized_imports`**: Any module outside `BASE_BUILTIN_MODULES`—including third-party data libraries like `numpy` or `pandas`, or submodules accessed directly—is rejected unless explicitly authorized when instantiating `CodeAgent` or `LocalPythonExecutor`.
- **`DANGEROUS_MODULES`**: High-risk system modules—including `builtins`, `io`, `multiprocessing`, `os`, `pathlib`, `pty`, `shutil`, `socket`, `subprocess`, and `sys`—are cataloged in `DANGEROUS_MODULES` and blocked by default. Note an important operational nuance in the source: import authorization ultimately checks against `authorized_imports`, so passing a sensitive module such as `os` into `additional_authorized_imports` explicitly overrides the default restriction.

### AST Node & Attribute Guards in `evaluate_ast`
- **Explicit AST Dispatch**: `evaluate_ast` handles known AST constructs (`ast.Assign`, `ast.AugAssign`, `ast.Call`, `ast.For`, `ast.If`, comprehensions, function definitions, and binary/boolean operators) and raises `InterpreterError` on unsupported or disallowed syntax.
- **Dunder Attribute & Private Access Restrictions**: Attribute lookups in `evaluate_ast` block dunder attributes (such as `__class__`, `__subclasses__`, and `__globals__`) to close classic Python object-graph sandbox-escape chains.
- **Execution Budgets**: `LocalPythonExecutor` tracks operation counts (`MAX_OPERATIONS`), enforces per-block `timeout_seconds` limits, and caps captured stdout via `max_print_outputs_length` so runaway loops cannot hang or flood the agent context.

## Dynamic Tool Synthesis via the `@tool` Decorator

Tool registration in `smolagents` avoids boilerplate Pydantic wrapper hierarchies. Any typed Python function decorated with `@tool` is inspected at initialization via Python's `inspect.signature` and AST/docstring parsing to extract parameter names, type hints, return types, and `Args:` descriptions:

```python
from smolagents import tool

@tool
def analyze_log_cluster(cluster_id: str, severity: str = "ERROR") -> dict:
    """Queries cluster logs and returns frequency distribution by error code.

    Args:
        cluster_id: Unique identifier of the target Kubernetes cluster.
        severity: Minimum log severity level to aggregate.
    """
    raw_entries = telemetry_backend.query_logs(cluster_id, severity)
    return summarize_log_distribution(raw_entries)
```

For `CodeAgent`, `smolagents` injects Python function signatures and docstrings directly into the system prompt so the model calls tools as ordinary Python functions inside its generated code blocks, leveraging code pretraining rather than verbose JSON Schema wrappers.

## Security Boundaries: When `LocalPythonExecutor` Is Not Enough

A crucial finding from auditing both the `smolagents` codebase and the [official `smolagents` security documentation](https://huggingface.co/docs/smolagents/en/tutorials/secure_code_execution) is that **`LocalPythonExecutor` is explicitly not a full security sandbox** against adversarial or untrusted inputs:

1. **Authorized C-Extension & Library Surfaces**: Once a user authorizes a third-party or standard module via `additional_authorized_imports` (for example, `numpy`, `requests`, or `os`), `evaluate_ast` delegates function execution to that imported module's Python or compiled C implementation, outside AST-level visibility.
2. **Host Process & Resource Contention**: `LocalPythonExecutor` runs inside the host Python process. Blocking C calls, memory exhaustion inside authorized libraries, or misconfigured import allowlists can still affect host availability or leak process-level environment state.
3. **Rule Order and Policy Discipline**: Just as permission evaluation order determines real safety in [OpenHarness permission-order audits](/posts/openharness-permission-order-audit/) and daemon isolation defines safety in [Browser Use cloud execution boundaries](/posts/browser-use-1-cloud-execution-boundary/), AST filtering only protects the surface that never leaves the interpreter.

For untrusted user prompts, multi-tenant environments, or web-connected agents, `smolagents` provides isolated remote execution backends—including **E2B** (`E2BExecutor`), **Docker** (`DockerExecutor`), **Modal**, and **Blaxel**—that move code evaluation out of the host process into disposable containers or microVMs.

## Summary and Practical Takeaways

Hugging Face's `smolagents` keeps agent orchestration lean by treating Python code as the primary action language, aligning with Wang et al.'s CodeAct findings on multi-step composition and reduced interaction turns. In `src/smolagents/local_python_executor.py`, `LocalPythonExecutor` and `evaluate_ast` enforce import allowlists (`BASE_BUILTIN_MODULES` + `authorized_imports`), block `DANGEROUS_MODULES` by default, restrict dunder attributes, and bound execution steps—providing sensible guardrails for local, trusted workflows, while requiring remote containerized executors (`E2BExecutor` or `DockerExecutor`) whenever untrusted inputs cross the execution boundary.

## References

- [Hugging Face `smolagents` GitHub Repository](https://github.com/huggingface/smolagents) — Source implementation of `CodeAgent`, `@tool`, and [`src/smolagents/local_python_executor.py`](https://github.com/huggingface/smolagents/blob/main/src/smolagents/local_python_executor.py).
- [Hugging Face `smolagents` Official Documentation](https://huggingface.co/docs/smolagents/en/index) — `CodeAgent` architecture, `additional_authorized_imports`, and [secure code execution guide](https://huggingface.co/docs/smolagents/en/tutorials/secure_code_execution).
- Wang, X., Chen, Y., Yuan, L., Zhang, Y., Li, Y., Peng, H., & Ji, H. (2024). *Executable Code Actions Elicit Better LLM Agents* (CodeAct). ICML 2024 / [arXiv:2402.01030](https://arxiv.org/abs/2402.01030).

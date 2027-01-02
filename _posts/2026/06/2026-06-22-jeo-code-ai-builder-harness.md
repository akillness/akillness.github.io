---
title: "jeo-code Puts Skills and Approval Gates Around Coding Agents"
description: "An affiliated overview of jeo-code v1.0.30, its skill-driven workflow with jeo-skills (648 skills, v2.1.0), approval gates, and measurement plan instead of unverified productivity promises."
categories: [AI, Agents]
tags: [jeo-code, jeo-skills, jeobts, HarnessEngineering, AIBuilder, AgentWorkflow, ClaudeCode, OpenAI, Remotion]
date: 2026-06-22 10:00:00 +0900
correction_date: "2027-01-02"
correction_note: "Updated to jeo-code v1.0.30 (4b32c54), jeo-skills catalog v2.1.0 (648 skills, 6b91164b), and refreshed warm-cream visuals on 2027-01-02; earlier productivity claims remain withdrawn. Other historical examples are illustrative, not verified runs."
pin: true
mermaid: false
math: false
image:
  path: /assets/img/jeo-code/cover.png
  alt: "jeo-code v1.0.30 warm cream cover featuring the Jeo crayfish mascot, 648 skills badge, and five-stage spec-first workflow pipeline"
---

## What If Your Coding Agent Came with Its Own Skill Tree?

My interest is in the **harness**: the scaffolding, approval boundaries and feedback loops around a coding agent. This article describes that design direction, not a controlled comparison of developer productivity.

That question stuck with me: **What if the harness itself was the product?**

Enter **[jeo-code](https://github.com/akillness/jeo-code)** (`v1.0.30`) — and its companion **[jeo-skills](https://github.com/akillness/jeo-skills)** (`v2.1.0`, 648 skills).

I maintain the linked jeo-code, jeo-skills, and JeoBts projects. This is an affiliated overview, not an independent product review. The repository snapshot, catalog counts, and visuals below were refreshed on 2027-01-02; historical scenarios remain illustrations, not verified runs.

> **Curiosity:** Can reusable skills and explicit approval gates make repeated engineering tasks easier to inspect and reproduce?
{: .prompt-tip}

---

## Technical Analysis: What Is jeo-code (`v1.0.30`)?

![jeo-code warm cream hero banner with Jeo crayfish mascot and helper bots](/assets/img/jeo-code/hero.png){: .w-100 .shadow .rounded-10 }

**jeo-code** (`jeo` on the CLI, `v1.0.30`) is a Bun-based local-first coding agent with zero native dependencies. Its [README at commit `4b32c54`](https://github.com/akillness/jeo-code/blob/4b32c54248782326066a54519b893ba6340a8487/README.md) describes a spec-first workflow, reviewed plans, a multi-provider loop, an inline TUI, content-anchored edits, `/bots` multi-bot personas, smart `/route` model failover, and opt-in `/computer` desktop automation. It can read and edit files and run commands; effective permissions and verification depend on the environment and configuration.

The implementation tracks mutation and verification ordering in its [agent engine](https://github.com/akillness/jeo-code/blob/4b32c54248782326066a54519b893ba6340a8487/src/agent/engine.ts). These signals are bounded guards, not independent proof that a test covers the requirement or that the workspace cannot change later. The project README explicitly describes that boundary.

But the design philosophy is what sets it apart.

### The Five Harness Principles Baked In

<img src="/assets/img/jeo-code/d1-harness-principles.svg" alt="The Five Harness Principles spec-first loop: spec-first workflow, reviewed plans, gated execution, honest verification, self-correcting loop" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;" />

| Principle | What It Means | Why It Matters |
|:----------|:--------------|:---------------|
| **Spec-First** | Requirements interview before execution | Make ambiguous requirements explicit |
| **Reviewed Plans** | A critic reviews the proposed plan | Keep a review decision available for inspection |
| **Gated Execution** | An approval step before execution | State who may authorize the work |
| **Honest Verification** | Completion claims checked against test output | Retain evidence, including failures |
| **Self-Correcting Loop** | Post-edit diagnostics returned to the agent | Make errors available for another iteration |

### Multi-Provider Routing, One Loop

<img src="/assets/img/jeo-code/character-v2.png" alt="Jeo smart-routing prompts at a wooden desk across pastel provider clouds" style="display:block;width:100%;max-width:440px;height:auto;margin:1.25rem auto;border-radius:14px;" />

<img src="/assets/img/jeo-code/d2-multi-provider.svg" alt="jeo agent fans out to Anthropic Claude, OpenAI plus Codex, Antigravity, xAI Grok plus Kimi, and Ollama plus LM Studio through one uniform JSON tool loop" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;" />

One uniform JSON tool loop supports Anthropic, OpenAI (+Codex), Gemini, Antigravity, Ollama, LM Studio, and 20+ OpenAI/Anthropic-compatible endpoints (`jeo provider add`). Cost- and credential-aware turn routing (`/route [status|on|off|why|history]`) only selects providers your configured credentials can actually serve and fails over on 429s, timeouts, or uncategorized safety refusals. Availability, authentication, and input capabilities vary by provider; `/provider login <name>` handles interactive sign-in, and `jeo auth login perplexity` enables Perplexity-first `web_search`.

### What Was Added Through `v1.0.30`

| Capability | Surface | Operational Boundary |
|:-----------|:--------|:---------------------|
| **Standalone Multi-Bot Personas (`/bots`)** | Isolated sessions, fenced `SOUL.md`/`MEMORY.md`, atomic local group rooms, per-bot MCP (`stdio` or `127.0.0.1` loopback), double-gated scheduler | Opt-in and Orca-independent; persistent bots SQLite state |
| **Default Orca-Free `/orch`** | Discord-thread orchestration defaulting to `tmux` → `headless` | `orca` is explicit opt-in (`--backend orca` or `JEO_ORCH_BACKEND=orca`) |
| **Fail-Closed Computer Use (`v1.0.29`)** | `/computer [status|on|off]` with Pareto capture, smart settle, 32×32 tile diff, 500 ms heartbeat supervisor, HMAC audit redaction | Opt-in and guarded by both a config flag and kill-switch supervisor |
| **Headless Browser `verify`** | Playwright Chromium `open`/`act`/`observe` plus vision-graded `act {verb:"verify"}` | Requires separate `npx playwright install chromium`; keeps `jeo` zero native deps |
| **Compounding Skill Lessons** | Stalled turns append "Known Failure Modes" to `.jeo/skills/<name>.md`; `jeo skills eval <skill>` checks staleness | Deterministic project-local writes; evaluation uses an LLM judgment |
| **GitHub Actions Routines** | `jeo routine init` generates scheduled/PR headless workflows (`--dry-run`, `--no-pr`) | Runs on GitHub runners; no in-process webhook listener |
| **Remote Daemon** | `jeo daemon start` mirrors live sessions to Telegram, Discord, or Slack (`/steer`, `/cancel`, `/sessions`, `/send`) | Allowlist-gated remote steering; standalone `jeo messenger run` defaults to `toolNames: []` |
| **Phase 1 & 2 Perf** | Prompt caching, lazy TypeScript loading, bounded caches, persistent bots SQLite | Engineering optimizations recorded in commits `4b1bc1b` and `a6e54c6`; no comparative speedup claimed here |

![jeo-code /orch Discord thread orchestrator and Orca-free worker pool diagram](/assets/img/jeo-code/orch-flow.png){: .w-100 .shadow .rounded-10 }

### The TUI That Doesn't Get in Your Way

```bash
jeo                                    # interactive agent in your repo
jeo "refactor auth module + run tests" # one-shot
jeo --tmux                             # isolated tmux session
jeo doctor                             # check config + model connection
```

| Action | Shortcut |
|--------|----------|
| Slash command palette | `/` + Tab |
| Run a skill workflow | `$<skill> [intent]` |
| Direct shell command | `!<command>` |
| Recall previous queries | `↑ / ↓` (persisted in `.jeo/input-history`) |
| Expand last response | `Ctrl+O` |
| Paste clipboard image | `Ctrl+V` |

---

## See It In Action

A promotional overview accompanies the workflow description. Treat it as an illustration, not a measurement of developer productivity:

<video src="/assets/img/jeo-code/jeo-code-promo.mp4" controls muted playsinline width="100%" style="border-radius:12px; box-shadow: 0 8px 32px rgba(56,39,28,0.18); margin: 1.5rem 0;"></video>

> Full demo and install guide → [docs/usage-guide.md](https://github.com/akillness/jeo-code/blob/main/docs/usage-guide.md)

And here is the **Remotion-animated promo** rendered as React code for this post — 4 scenes, 300 frames at 30fps, 1920×1080:

<video src="/assets/img/jeo-code/jeo-promo-remotion.mp4" controls muted playsinline width="100%" style="border-radius:12px; box-shadow: 0 8px 32px rgba(56,39,28,0.18); margin: 1.5rem 0;"></video>

> The Remotion source lives at [`tools/jeo-promo-video/src/JeoPromo.tsx`](https://github.com/akillness/akillness.github.io/blob/9abcb5d1c99b5471e1e676ec37d9a40bb15abcce/tools/jeo-promo-video/src/JeoPromo.tsx) in this blog's repo.

---

## Where It Gets Powerful: jeo-skills (`v2.1.0` · 648 Skills)

![jeo-skills warm pastel hero banner with Jeo and companion bots](/assets/img/jeo-code/jeo-skills-hero.webp){: .w-100 .shadow .rounded-10 }

The harness engine alone is powerful. With **[jeo-skills](https://github.com/akillness/jeo-skills)**, repeated procedures become inspectable, selectively installed contracts instead of pasted prompt walls.

> **[Star jeo-skills on GitHub →](https://github.com/akillness/jeo-skills)**

The catalog's [metadata at commit `6b91164b`](https://github.com/akillness/jeo-skills/blob/6b91164b9444560ff8107a2e85fe1298709853dc/.agent-skills/skills.json) (`version: 2.1.0`) lists **648 skills** across **10 categories** and **18 curated bundles**, projected across **15 runtimes** through a shared `hosts_registry` SSOT (`jeo`, `jeopi`, `pi`, `omp`, `gjc`, `codex`, `claude-code`, `agy`, `kimi`, `grok`, `opencode`, `cursor`, `crush`, `antigravity`, and `aside`). That count is a dated snapshot (2027-01-02), not a promise that it remains fixed.

![jeo-skills ecosystem bar chart showing 648 installable skills across 10 categories, 18 bundles, and 15 runtimes](/assets/img/jeo-code/skills-ecosystem.png){: .w-100 .shadow .rounded-10 }

![Ten pastel jeo-skills category tiles: Web, Infrastructure, Game, Creative Media, CLI Tools, AI and Agents, Engineering, Research, Business, and Utilities](/assets/img/jeo-code/jeo-skills-categories.webp){: .w-100 .shadow .rounded-10 }

### Preview, Install, and Prune Safely

First inspect the [installer at commit `6b91164b`](https://github.com/akillness/jeo-skills/blob/6b91164b9444560ff8107a2e85fe1298709853dc/install.sh) and the [setup guide](https://github.com/akillness/jeo-skills/blob/6b91164b9444560ff8107a2e85fe1298709853dc/README.md). The default installer sets up the router rather than the entire catalog, while the guided full-mode installer covers shared CLIs, the optional `second-brain` vault (`~/vaults/jeo-second-brain`, opt-out via `JEO_SKILLS_SECOND_BRAIN=skip`), and GitHub star (`JEO_SKILLS_STAR=false` to skip). Optional integrations (`OpenSpace`, `Jev` hot-index, and `Jevgrep`) keep separate setup and approval boundaries.

```bash
jeo-skill doctor
jeo-skill search "react performance"
jeo-skill install react-best-practices --global --dry-run
jeo-skill install react-best-practices --global --yes
jeo-skill usage scan
jeo-skill usage report --status candidate
jeo-skill prune-unused --global
```

![Three-lane jeo-skills lifecycle: Track usage scan, Safe Cleanup quarantine and restore, and Sync and Verify links and doctor](/assets/img/jeo-code/jeo-skills-lifecycle.webp){: .w-100 .shadow .rounded-10 }

Installing a skill writes `SKILL.md` guidance into a host root; it does not install or run every external tool mentioned inside that skill, and placement alone does not prove a host loaded it.

---

## Key Takeaways: A Workflow That Can Be Evaluated

![Warm cream AI development loop diagram showing Curiosity, Retrieve, and Innovation with failed attempts feeding forward as state](/assets/img/jeo-code/philosophy.png){: .w-100 .shadow .rounded-10 }

The real insight isn't "jeo runs your AI." The insight is **what changes about how you think when you have a trustworthy harness**.

### The Builder's Flywheel

<img src="/assets/img/jeo-code/d4-flywheel.svg" alt="The Builder's Flywheel — you, the jeo engine, and the jeo-skills layer running in a continuous loop" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;" />

### Use Cases

These are illustrative scenarios, not measured delivery reports. The questions, task split and time required depend on the repository, model and acceptance criteria.

<details markdown="1">
<summary style="font-size:20px; font-weight:bold; cursor:pointer;">Use Case 1: Game Feature Development</summary>

**Scenario:** Ship a new procedural level system for a mobile RPG.

```bash
jeo "design and implement a wave-function-collapse dungeon generator
     using existing TileMap class, integrate with GameManager, test on device spec"
```

**What happens:**

1. `deep-interview` asks clarifying questions (tile types? seeding strategy? fallback for impossible states?)
2. `ralplan` generates a phased blueprint, critic subagent signs off with `[OKAY]`
3. `jeo approve` gates until you read and confirm
4. `team` spawns executor subagents: one for WFC algorithm, one for GameManager integration, one for unit tests
5. Post-edit hook runs `tsc && jest --coverage`, errors fed back to the agent, fixed in-loop
6. `ultragoal` reviews the available evidence; a suite result is a global signal, not proof of every criterion.

**With `unity-gamedev-skill-pack`:** The instructions may help route the task to relevant Unity guidance. Check the actual output and sources; installation alone does not guarantee correct behavior.

</details>

<details markdown="1">
<summary style="font-size:20px; font-weight:bold; cursor:pointer;">Use Case 2: Research → Production Pipeline</summary>

**Scenario:** Implement a RAG-based player-support bot from a recent paper.

```bash
jeo "$deep-dive implement context-aware retrieval system from arxiv 2506.xxxxx
     for our player support knowledge base"
```

**What happens:**

1. `deep-dive` activates — traces causal hypotheses, crystallizes requirements
2. `llm-wiki` captures findings into `~/vaults/llm-wiki/` for durable memory
3. `graphify` builds a knowledge graph of the system architecture
4. `scrapling` fetches and parses the arxiv paper + related GitHub repos
5. `ralplan` blueprints the implementation with honest tradeoff tables
6. `team` builds the retrieval layer, embedding pipeline, and eval harness

**What to measure:** record research, implementation and review time for the same acceptance criteria. This scenario has no measured time-saving result.

</details>

<details markdown="1">
<summary style="font-size:20px; font-weight:bold; cursor:pointer;">Use Case 3: Marketing Content at Code Speed</summary>

**Scenario:** Generate a promotional video + blog post for a new AI feature launch.

```bash
jeo "create a Remotion promo video + blog post for our new matchmaking AI feature"
```

**What happens:**

1. `remotion-video-production` skill activates — plans scenes, animation budget, asset list
2. `god-tibo-imagen` generates missing hero images via Codex backend (no extra API key)
3. Remotion compositions rendered at 1920×1080 as MP4
4. Blog post authored with crisp SVG workflow diagrams, embedded video, GitHub links
5. `vercel-deploy` or Jekyll build deploys the post

This article includes diagrams and promotional media. Those artifacts do not establish that an agent completed the end-to-end scenario above.

</details>

### What the Workflow Should Make Explicit

These are evaluation questions, not a claim that other coding agents lack the same capabilities.

| Design concern | Question to check on a real task |
|:---------------|:--------------------------------|
| Requirements | Were the acceptance criteria written before execution? |
| Approval | Did the executed steps stay within the approved scope? |
| Verification | Can each completion claim be traced to actual test output? |
| Recovery | Can a fresh session recover the relevant state and evidence? |
| Provider choice | Does the selected provider support the tools and inputs required? |
| Skill fit | Did the selected procedure help this task, or cause rework? |

---

## Architecture Deep Dive

The catalog supplies instructions; the host agent decides how and when to load them and which tools it can run.

### How a Skill Execution Works

<img src="/assets/img/jeo-code/d5-skill-sequence.svg" alt="Sequence diagram: a skill execution flows from user to jeo agent to SKILL router to shell and file system" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;" />

Every skill is **routing-first**: picks the *lightest workable path*, routes out honestly if scope is exceeded. No over-promising. No silent failures.

---

## Installation & Quick Start

### Install with Bun

Install Bun 1.3.14 or later using the [official instructions](https://bun.sh/docs/installation), then:

```bash
# Install jeo-code globally
bun install -g jeo-code

# Verify
jeo --version
```

`jeo update` refreshes `jeo-code` in its own isolated `~/.jeo/global` directory (`%USERPROFILE%\.jeo\global` on Windows) without touching other globally installed Bun packages such as `jeopi`.

### Other installation options

Check the [current install instructions](https://github.com/akillness/jeo-code/blob/4b32c54248782326066a54519b893ba6340a8487/README.md#install) for supported runtimes and Windows PowerShell setup. The documented requirement is Bun 1.3.14 or later; do not assume a Node-only installation is supported.

### Connect Your LLM Provider (required)

Run `jeo doctor` to inspect configuration and connection status. Use `jeo setup` for provider setup; the interactive TUI also provides `/provider login <name>`. Provider support and authentication requirements vary; consult the current guide for the provider you intend to use.

### Select skills instead of assuming a full install

Use the router preview above to check the exact selection and destination. For a guided full-catalog installation, ask an agent to read the [setup prompt](https://github.com/akillness/jeo-skills/blob/6b91164b9444560ff8107a2e85fe1298709853dc/setup-all-skills-prompt.md); the default router installer is not the same operation. `jeo` and `jeopi` share the `~/.agents/skills` root. Placement alone does not prove that a host loaded or followed a skill.

---

## How to Measure the Difference

No controlled productivity benchmark is supplied in this article. The earlier setup-time and speed rankings have been withdrawn. A useful comparison would run the same tasks under the same model, budget and acceptance tests, both with and without the skill layer.

| Metric | Definition | Evidence to retain |
|:-------|:-----------|:-------------------|
| Setup effort | Active time required before the first valid run | Setup log and environment versions |
| Completion time | Wall-clock time and human intervention time | Timestamped run record |
| Correctness | The same acceptance tests for every approach | Full test results, including failures |
| Rework | Corrections needed after the first proposed completion | Review findings and patches |
| Cost | Provider usage plus review effort | Usage records and stated accounting method |
| Repeatability | Variation across repeated fresh runs | Per-run results, not only the best run |

A workflow may help one task and hurt another. Until those measurements exist, a productivity multiplier is unknown.

---

## Engineering Judgments, Not Performance Results

My experience in production game AI suggests three design priorities. These are engineering judgments, not measured outcomes from using jeo-code:

**1. Gates make checks explicit.** A mechanical completion gate can catch some missing or stale verification signals. It cannot establish that a test is relevant, trustworthy, or sufficient for every acceptance criterion.

**2. Skills encode institutional knowledge.** Each skill in jeo-skills is a distilled answer to "what does an expert do when they encounter this?" Agents with skills don't reinvent — they apply. The difference is the same as a junior developer Googling vs a senior who already knows the answer.

**3. Reuse needs evaluation.** A reusable workflow can reduce repeated setup, but stale or poorly matched instructions can also create rework. Test that trade-off on the tasks you actually repeat rather than assuming a gain.

### New Questions This Raises

- Can we auto-generate new skills by having jeo observe expert developers in real sessions?
- What does a "skill marketplace" look like — where game studios share domain-specific harnesses?
- How do we benchmark skill quality? Is `ultragoal` the right metric, or do we need skill-specific eval harnesses?

---

## Open-Source Repositories

All three companion repositories are open source and actively maintained:

<div style="display:flex; gap:1rem; flex-wrap:wrap; margin:1.5rem 0;">
  <a href="https://github.com/akillness/jeo-code" target="_blank" rel="noopener noreferrer" style="flex:1; min-width:220px; display:block; background:var(--surface-glass-strong, var(--card-bg)); border:1.5px solid var(--accent-primary); border-radius:16px; padding:1.25rem; text-decoration:none; box-shadow:var(--card-shadow);">
    <div style="font-family:'IBM Plex Mono', monospace; font-size:1.05rem; font-weight:700; color:var(--accent-primary); margin-bottom:0.35rem;">jeo-code · v1.0.30</div>
    <div style="color:var(--text-color); font-size:0.9rem; line-height:1.45;">Bun CLI harness · /bots · /orch · /route · /computer · anchored edits</div>
    <div style="color:var(--text-muted-color); font-size:0.78rem; margin-top:0.55rem; font-family:'IBM Plex Mono', monospace;">bun install -g jeo-code</div>
  </a>
  <a href="https://github.com/akillness/jeo-skills" target="_blank" rel="noopener noreferrer" style="flex:1; min-width:220px; display:block; background:var(--surface-glass-strong, var(--card-bg)); border:1.5px solid var(--accent-secondary); border-radius:16px; padding:1.25rem; text-decoration:none; box-shadow:var(--card-shadow);">
    <div style="font-family:'IBM Plex Mono', monospace; font-size:1.05rem; font-weight:700; color:var(--accent-secondary); margin-bottom:0.35rem;">jeo-skills · 648 skills</div>
    <div style="color:var(--text-color); font-size:0.9rem; line-height:1.45;">v2.1.0 catalog · 10 categories · 18 bundles · 15 runtimes · usage lifecycle</div>
    <div style="color:var(--text-muted-color); font-size:0.78rem; margin-top:0.55rem; font-family:'IBM Plex Mono', monospace;">jeo-skill install &lt;name&gt; --dry-run</div>
  </a>
  <a href="/jeobts/" style="flex:1; min-width:220px; display:block; background:var(--surface-glass-strong, var(--card-bg)); border:1.5px solid var(--border-strong, var(--main-border-color)); border-radius:16px; padding:1.25rem; text-decoration:none; box-shadow:var(--card-shadow);">
    <div style="font-family:'IBM Plex Mono', monospace; font-size:1.05rem; font-weight:700; color:var(--heading-color); margin-bottom:0.35rem;">JeoBts · v0.0.7</div>
    <div style="color:var(--text-color); font-size:0.9rem; line-height:1.45;">12-crate zero-unsafe Rust 8-bot team + Flutter native apps (0.0.7+4)</div>
    <div style="color:var(--text-muted-color); font-size:0.78rem; margin-top:0.55rem; font-family:'IBM Plex Mono', monospace;">Open /jeobts/ installer hub →</div>
  </a>
</div>

---

## Meet the jeo Character

<div style="display:flex; align-items:center; gap:2rem; flex-wrap:wrap; margin:1.5rem 0;">
  <img src="/assets/img/jeo-code/character.png" alt="Warm pastel Jeo red crayfish mascot with round glasses holding a code window beside an anchor and checkmark" style="width:220px; border-radius:16px; box-shadow:var(--card-shadow);" />
  <div>
    <p>The jeo mascot is the embodiment of the harness philosophy — methodical, precise, and always honest about what it knows. When jeo says <code>[OKAY]</code>, it means it.</p>
    <p>Built with Bun (`v1.0.30`). This overview presents a multi-provider loop extended through the `jeo-skills` (`v2.1.0`, 648 skills) catalog.</p>
    <p><strong>The workflow is a design proposal, not a measured productivity guarantee.</strong></p>
  </div>
</div>

**Related audits on this site:** see the broader architecture in [The jeo Ecosystem: State Over History](/posts/jeo-ecosystem-context-engineering/) and [Engineering Discipline's Handoff Gate Audit](/posts/engineering-discipline-ai-coding-agents/), or browse [Start Here](/start-here/).

---

## References

**Projects (verified 2027-01-02):**
- [jeo-code `v1.0.30` (`4b32c54`) — GitHub Repository](https://github.com/akillness/jeo-code/tree/4b32c54248782326066a54519b893ba6340a8487)
- [jeo-skills `v2.1.0` (`6b91164b`) — GitHub Repository](https://github.com/akillness/jeo-skills/tree/6b91164b9444560ff8107a2e85fe1298709853dc)
- [JeoBts `v0.0.7` (`f24394e`) — GitHub Repository](https://github.com/akillness/jeoBts/tree/f24394e86a70b06a5a7db2b95f19573e9c90c53c) · [Installer Hub](/jeobts/)
- [jeo-code Usage Guide](https://github.com/akillness/jeo-code/blob/main/docs/usage-guide.md)
- [jeo-skills CHANGELOG](https://github.com/akillness/jeo-skills/blob/main/CHANGELOG.md)

**Tools Used in This Post:**
- [Remotion v4](https://remotion.dev) — code-first video production from React components
- [god-tibo-imagen](https://github.com/NomaDamas/god-tibo-imagen) — AI image generation via Codex backend
- [Scrapling](https://github.com/D4Vinci/Scrapling) — adaptive web scraping
- [Bun runtime](https://bun.sh) — fast JavaScript/TypeScript runtime

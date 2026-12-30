---
# the default layout is 'page'
icon: fas fa-info-circle
order: 5
mermaid: false
---

<section class="about-hero" aria-labelledby="about-intro-title">
  <div class="about-hero__copy">
    <p class="about-eyebrow">A ROADMAP FROM GAMES TO AI PRODUCTS</p>
    <h2 id="about-intro-title">Building useful AI, one milestone at a time.</h2>
    <p class="about-hero__lead">I'm <strong>Jang Young Jeong</strong> (Fodev JEO). My path connects game systems, research, and practical AI products.</p>
    <p class="about-hero__location">Based in Hwaseong, Gyeonggi-do, South Korea</p>
    <div class="about-actions">
      <a class="about-button about-button--primary" href="#selected-work">Explore the roadmap <span aria-hidden="true">→</span></a>
      <a class="about-button about-button--secondary" href="/contact/">Get in touch <span aria-hidden="true">↗</span></a>
    </div>
  </div>
  <figure class="about-hero__art">
    <img src="/assets/img/about-ai-product-hero.png" alt="AI-generated illustration of a workspace connecting games, research, agent networks and evaluation dashboards" width="1672" height="941" fetchpriority="high">
    <figcaption>Concept illustration generated with GTI; not an actual workspace.</figcaption>
  </figure>
</section>

<div class="about-snapshot" aria-label="Background at a glance">
  <div><span>CURRENT ROLE</span><strong>MAIS</strong><small>Head of AI Service Dev · Dec 2026–Present</small></div>
  <div><span>RESEARCH</span><strong>Hongik University</strong><small>Ph.D. candidate · Game Engineering</small></div>
  <div><span>FOUNDATION</span><strong>8 years in games</strong><small>NCSOFT + Com2uS</small></div>
</div>

<nav class="about-jump" aria-label="On this page">
  <span>EXPLORE</span>
  <a href="#selected-work">Roadmap</a>
  <a href="#what-i-build-now">What I build</a>
  <a href="#open-source">Open source</a>
  <a href="#editorial-method-and-ai-assistance">Editorial method</a>
</nav>


---

### How I connect research to product work

I started in games because games force systems to be interactive, measurable, and brutally honest. If the AI is weak, players feel it. If the pipeline is slow, the team feels it. That environment shaped how I still build today.

My work began with game AI, procedural systems, digital humans, and computer-vision-based QA. Over time, that naturally expanded into a broader question: how do you turn research and experimentation into AI products people can actually use? That question is what now drives my work as an AI product engineer.

![Workflow from framing a question through retrieving evidence, building a system, and evaluating results, with feedback informing the next question](/assets/img/about-workflow.svg){: .w-100 }

The loop is **question → evidence → build → evaluate**. Evaluation feeds the next question; the diagram is a conceptual model, not a claim that every project followed the same sequence.

---

### What I Build Now

I am currently focused on AI products that need more than a good demo. I care about systems that can use tools, work with multimodal inputs, stay inspectable under failure, and improve through evaluation rather than intuition alone.

Since Dec 14, 2026, I lead AI service development at **MAIS Co., Ltd.** (a Megastudy Education subsidiary), architecting the internal **Work Progress Dashboard & Agentic Workspace** ([architecture note](/portfolio/mais-agentic-workspace/)) and publishing our engineering notes openly on the [MAIS Tech Blog](https://blog.mais-ai.com/en/). In the first two weeks, the system moved onto a single on-premises **A100 80GB** server running **6 local models** (~50GB active within a 60GB budget: `Qwen4-35B-A3B` 4-bit and `Cohere Transcribe 2` via `vLLM`; `Jev` / H2O Lightning 4B, `EmbeddingGemma 2` image and text, and `bge-reranker-v2-m3` via `llama.cpp`) behind a unified API gateway and 6-step trust pipeline. Local **`jeo 1.0.30`** bots drive **`maiSearch`** (4-step ACL-first hybrid search plus code-verified PDF/Word/Excel/PPT/HWP generation), **`maiSiri`** (task/schedule/OKR CRUD, drafts, voice-to-input-box, and 30-min TTL idempotent HITL confirmation with fail-closed restart safety), and **`maiSource`** (`cocoindex-code` 5-min incremental read-only codebase RAG with per-repo ACL and **MCP** integration, **21/24 = 87.5% Top-3** and **44 → 120/120** exact-filename Top-1). On 74 internal PoC evaluation queries, line-level matching plus `bge-reranker-v2-m3` reached **Top-1 58% / Top-5 83%** (up from `36% / 65%` on the initial `EmbeddingGemma 2` switch and `54% / 77%` on `bge-m3`), while we also documented dropped methods (2:1 rank fusion `51 → 48/60`, reranker swap within noise, `0.97` semantic collision) and factored all three lab tools into standalone internal packages verified by blind AI-agent independent install testing. `Cohere Transcribe 2` achieved **1.63% Korean CER** (vs Whisper turbo `2.86%`). `CocoIndex` runs 30-second incremental refresh solely for task deduplication (134 items: `0.9s -> 0.5s`); chatbot task search and 3x daily auto-triage across collaboration tools, work email, and GitHub apply the incremental principle independently.

Previously, in my Supercent role (Dec 2025 - Sep 30, 2026), I designed and shipped end-to-end AI products on top of multimodal-embedding RAG and agentic workflows:

- **SAGA** — a game-studio "AI brain": a RAG search engine over game design docs using RAG-Fusion, CRAG, hybrid search, Cross-Encoder reranking, and a Grounding-Guardian generation pattern, indexing 594 documents / 1,563 vectors across 15 games.
- **Millie** — a per-user RAG assistant plus a Slack-bot-driven, local-LLM "ClawTeam" autonomous-agent system, with an admin control hub for knowledge sources (Notion/Drive/Calendar), credentials, agent assignment, and LLM call-quality monitoring.
- **Brain** — a GCP VM-hosted multimodal Knowledge Ops RAG service pairing a `CocoIndex` incremental pipeline (`Gemini Embedding`) with a citation-first wiki and human-approved delta sync.

Beyond shipped products, I spend time on problems like:

- agent workflows that combine reasoning, tool use, and clear product boundaries
- multimodal QA pipelines that read gameplay, images, or video and turn them into useful reports
- harness engineering, tracing, and human-in-the-loop checks for agent reliability
- product surfaces where AI feels legible, not magical
- the overlap between interactive systems, wellness, robotics, and AI-native user experiences

---

### Why This Path Makes Sense

My background is not separate from this work. It is the reason I fit it.

At NCSOFT and Com2uS, I worked on game AI, balancing agents, procedural generation, and automation problems where feedback loops were tight and product quality mattered every day. In graduate research, I kept moving toward systems that observe what happened on screen, interpret it, and generate useful action from it. That line continues directly into current work on AI products, agents, and multimodal workflows.

The common thread is simple: build systems that can perceive context, make useful decisions, and help teams move faster without losing control.

---

### Current Direction

My current focus builds on that shift from specialized game AI into broader AI product development. As Head of AI Service Development at MAIS (Dec 14, 2026 - Present), following my Supercent role (Dec 2025 - Sep 30, 2026), I own on-premises AI platforms from architecture to operation, build inspectable trust pipelines, and standardize AI-native team workflows. My ongoing interests include context engineering, harness engineering, MCP-connected tools, local and open-model serving, and practical multi-agent orchestration.

I am especially interested in the part of the ecosystem that is becoming more real and less theoretical:

- production agent stacks built around tools, tracing, and evals
- MCP as a standard way to connect models to tools, data, and workflows
- A2A-style interoperability for agent-to-agent collaboration
- interfaces that keep human review in the loop for higher-risk actions

I prefer starting with one capable agent and adding orchestration only when the problem truly earns the extra complexity.

---

### Open Source

I build and maintain agent-tooling projects in public. Each project has a different role; installing a skill or using a gate is not a guarantee of a correct outcome.

<div class="about-projects" aria-label="Open source projects">
  <a class="about-project" href="https://github.com/akillness/jeo-bot"><span>BOT FRAMEWORK</span><strong>JeoBts (jeo-bot) <span aria-hidden="true">↗</span></strong><p>11-crate zero-unsafe Rust SuperAgent secretary bot framework with Rattle policy core, SQLite WAL + kg.db ontology, Smart Router, Web UI, and TUI.</p></a>
  <a class="about-project" href="https://github.com/akillness/jeo-code"><span>CODING AGENT</span><strong>jeo-code <span aria-hidden="true">↗</span></strong><p>Bun-based agent with multi-provider tools and anchored edits.</p></a>
  <a class="about-project" href="https://github.com/akillness/jeopi"><span>AGENT RUNTIME</span><strong>jeopi <span aria-hidden="true">↗</span></strong><p>An oh-my-pi fork with a spec-first, critic-gated workflow.</p></a>
  <a class="about-project" href="https://github.com/akillness/jeo-skills"><span>SKILL CATALOG</span><strong>jeo-skills <span aria-hidden="true">↗</span></strong><p>Discover and install reusable instructions for coding agents.</p></a>
  <a class="about-project" href="https://github.com/akillness/oh-my-jeo"><span>WORKFLOW PACK</span><strong>oh-my-jeo <span aria-hidden="true">↗</span></strong><p>Spec-first workflows and contracts for chat agents.</p></a>
  <a class="about-project" href="https://github.com/akillness/jeo-claw"><span>ORCHESTRATION</span><strong>jeo-claw <span aria-hidden="true">↗</span></strong><p>Discord-controlled agentic repository workflows.</p></a>
</div>

---

### Selected Work

From game development to research and AI products: these milestones summarize work already undertaken. Research and industry roles overlap; the final stop describes current interests, not a promised release schedule.

<ol class="about-roadmap" aria-label="Career roadmap and milestones">
  <li class="about-roadmap__stop">
    <div class="about-roadmap__marker" aria-hidden="true">01</div>
    <div class="about-roadmap__card"><span class="about-roadmap__date">FOUNDATION · GAMES</span><h4>Interactive systems in production</h4><p>At Com2uS and NCSOFT, I worked on game programming, AI agents, procedural generation, and internal tools.</p><span class="about-roadmap__tag">GAME AI &amp; AUTOMATION</span></div>
  </li>
  <li class="about-roadmap__stop">
    <div class="about-roadmap__marker" aria-hidden="true">02</div>
    <div class="about-roadmap__card"><span class="about-roadmap__date">2024–PRESENT · RESEARCH</span><h4>Game engineering at Hongik University</h4><p>Ph.D. research explores game QA automation, visual understanding, and agentic workflows alongside industry work.</p><span class="about-roadmap__tag">MULTIMODAL QA</span></div>
  </li>
  <li class="about-roadmap__stop">
    <div class="about-roadmap__marker" aria-hidden="true">03</div>
    <div class="about-roadmap__card"><span class="about-roadmap__date">JUL–DEC 2025 · SK INTELIX</span><h4>AI for connected products</h4><p>At SmartHome Tech, I worked on AI feature compliance, TTS/STT collaboration, and a device-monitoring frontend.</p><span class="about-roadmap__tag">PRODUCT &amp; DEVICE UX</span></div>
  </li>
  <li class="about-roadmap__stop">
    <div class="about-roadmap__marker" aria-hidden="true">04</div>
    <div class="about-roadmap__card"><span class="about-roadmap__date">DEC 2025–SEP 30, 2026 · SUPERCENT</span><h4>From retrieval to internal AI products</h4><p>Built SAGA, Millie, and Brain — internal Firebase/Genkit and GCP VM platforms using RAG, CocoIndex incremental indexing, and agentic workflows.</p><span class="about-roadmap__tag">RAG &amp; AGENT WORKFLOWS</span></div>
  </li>
  <li class="about-roadmap__stop about-roadmap__stop--current">
    <div class="about-roadmap__marker" aria-hidden="true">05</div>
    <div class="about-roadmap__card"><span class="about-roadmap__date">DEC 14, 2026–PRESENT · MAIS</span><h4>On-premises Agentic Workspace</h4><p>Leading AI service development at MAIS (Megastudy Education subsidiary): 6-model single A100 80GB stack, 6-step trust pipeline, jeo 1.0.30 bots (maiSearch, maiSiri, maiSource via MCP), blind AI-agent install QA, and the public MAIS Tech Blog.</p><a href="/portfolio/mais-agentic-workspace/">View architecture &amp; PoC note <span aria-hidden="true">→</span></a></div>
  </li>
  <li class="about-roadmap__stop">
    <div class="about-roadmap__marker" aria-hidden="true">06</div>
    <div class="about-roadmap__card"><span class="about-roadmap__date">CURRENT DIRECTION · EXPLORING</span><h4>More inspectable AI systems</h4><p>Ongoing open-source work covers evaluation, context engineering, Rust bot runtimes, MCP-connected tools, and human review for higher-risk actions.</p><a href="#open-source">Explore the open-source projects <span aria-hidden="true">→</span></a></div>
  </li>
</ol>

**Recent research and publications**

- IEEE RAAI 2024 poster on image-based game QA automation
- 2025 publication on automated game QA reporting based on natural language captions
- patents in emotional computing and game difficulty determination

**Previous industry path**

- AI Programmer, NCSOFT (match-3 difficulty agents, CA/GAN level generation, 4D digital human pipelines)
- Game Programmer, Com2uS (DQN reinforcement-learning prototypes, Unity↔Python socket systems, internal tooling)

This path gave me a strong bias toward systems that are measurable, iterative, and useful under real constraints.

---

### How I Work

- I prototype early to learn where the real constraints are.
- I use research to sharpen direction, not to avoid shipping.
- I treat evaluation, traces, and failure analysis as product work, not cleanup.
- I care about clear interfaces because trust in AI systems is a UX problem as much as a model problem.
- I like fast feedback loops, small experiments, and systems that get better with use.

### Editorial Method and AI Assistance

I am accountable for this publication and its editorial rules. AI tools assist research, drafting, translation, diagrams, and code review; their output is not evidence. Scheduled source audits may publish under a standing, evidence-gated policy after independent evidence review and automated checks, without a separate human approval for each page. That review is not a claim that I personally performed every check. Technical claims should point to primary documentation, pinned source code, runnable checks, or dated measurements. Unsupported claims are removed or marked as opinion or limitation. This section is the single, site-wide disclosure of that method; individual articles link here instead of repeating a disclaimer.

What a reader can expect from every current article (editorial standard updated 2026-10-14):

- **A finding, not a paraphrase.** Each source audit reads a pinned commit, release, paper version, or documentation page and reports something the source does not say about itself: a behavior, a contradiction, a measurement, or a decision boundary. Summaries, translations, or stitched material without added analysis are not published.
- **Headings that say what they contain.** Section headings name the question and the findings in plain words. There is no reusable template skeleton, and the same claim is never spread across multiple pages to target search variations.
- **Maintained structure.** Articles live in three category axes (`AI, Agents`, `AI, Research`, `AI, Tooling`); thin tag and category archives are not generated. An article that stops meeting the standard is improved or leaves search and advertising together, and material corrections carry a dated correction notice.
- **Measured cadence.** At most one scheduled article is published per run, on Tuesday and Friday, and a run publishes nothing when no candidate clears the evidence gates.

New source audits follow the evidence-gated standard above. On 2026-10-12 I approved a separate, bounded restoration of 283 historical reference notes to public search. Their original publication dates are retained and advertising remains disabled on every note that still carries the archive notice. This archive exception is not a claim that every historical statement was freshly fact-checked or rewritten. Since 2026-10-14 those notes are being rebuilt one at a time: each rebuilt article re-reads its primary sources, states what changed since the original date, carries a dated rebuild note at the top, and only then leaves the archive exception. Notes that cannot be rebuilt honestly are withdrawn from search instead. On 2026-11-05 I applied that rule to 225 of the 273 notes that had been marked rebuilt, because the rebuild ledger holds no per-post record of the primary sources re-read for them (214 of them were processed in a single batch on 2026-10-18). Together with 10 notes withdrawn earlier, 235 of the 283 notes are now out of search, the sitemap, and advertising; the other 48 rebuilt articles stay indexed because their ledger entries name what was re-read or a dated correction audit covers them. Outside this exact restored cohort, notes without sufficient original analysis are removed from search and advertising. The five existing search-excluded notes remain excluded. Corrections can be reported through [Contact](/contact/) or the public Git history. A dated correction notice identifies the scope of a material correction. It does not mean every other claim was re-reviewed. Repository change dates can also include metadata maintenance, so they should not be read as independent source-review dates.

---

### Personal Activity

Outside formal work, I actively write and experiment in public.

- I run this AI tech blog as a place to connect research, tooling, and product practice.
- I have been exploring wellness, robotics, and AI through Wellflix and adjacent personal projects.
- I regularly study and document topics like Claude Code, Codex, context engineering, MCP, ACP, LSP, harness engineering, and long-running agent workflows.
- I also build and test multi-agent prototypes with local models, semantic routing, query expansion, and retrieval-heavy workflows.

This site is where those threads come together.

---

### Tech I Reach For

| Area | Tools and themes |
|:--|:--|
| Languages and ML | Python, Rust, C, C++, C#, Dart, PyTorch, TensorFlow, Transformers, OpenCV |
| AI stack | LangGraph, LlamaIndex, RAG, pgvector, BM25, CocoIndex, cocoindex-code, Qdrant, ColBERT, PEFT/LoRA, ONNX, MCP |
| Product and infrastructure | vLLM, llama.cpp, Docker, Kubernetes, Linux, GCP, AWS, Firebase, Genkit, Next.js, SQLite WAL, WebSocket, PyQt, Flutter |
| Current themes | Agents, MCP, A2A, evals, tracing, multimodal QA, tool use, trust pipelines, product engineering |

---

### Links

- [Portfolio guide](/projects/)
- [Contact](/contact/)
- [Visual portfolio](/portfolio/)
- [Resume](/resume_eng/)
- [LinkedIn](https://www.linkedin.com/in/akillness38/)
- [GitHub](https://github.com/akillness)
- [AI Tech Blog](https://akillness.github.io)
- [MAIS Tech Blog](https://blog.mais-ai.com/en/)
- [Naver Blog (Korean edition)](https://blog.naver.com/akillness)

If you are building AI products that need to be grounded in real workflows, multimodal inputs, or interactive systems, I am always interested in comparing notes.

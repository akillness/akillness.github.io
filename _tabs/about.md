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
    <img src="/assets/img/about-ai-product-hero.png" alt="AI-generated illustration of a workspace connecting games, research, agent networks and evaluation dashboards" width="1280" height="720" fetchpriority="high">
    <figcaption>Concept illustration generated with AGY; not an actual workspace.</figcaption>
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
  <a href="#tech-i-reach-for">Stack</a>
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

<div class="visual-metric-strip" aria-label="MAIS on-premises A100 stack metrics">
  <div class="visual-metric-card">
    <strong data-rb-count="6">6</strong>
    <span>LOCAL MODELS</span>
    <small>1× A100 80GB · ~50GB active</small>
  </div>
  <div class="visual-metric-card">
    <strong data-rb-count="87.5%">87.5%</strong>
    <span>MAISOURCE TOP-3</span>
    <small>21/24 · 44→120/120 exact file</small>
  </div>
  <div class="visual-metric-card">
    <strong><span data-rb-count="58%">58%</span> / <span data-rb-count="83%">83%</span></strong>
    <span>POC TOP-1 / TOP-5</span>
    <small>74 internal eval queries</small>
  </div>
  <div class="visual-metric-card">
    <strong data-rb-count="1.63%">1.63%</strong>
    <span>KOREAN CER</span>
    <small>Cohere Transcribe 2 vs 2.86%</small>
  </div>
</div>

<div class="visual-product-grid" aria-label="MAIS internal AI workspace modules">
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/mais-maisearch.webp" alt="maiSearch teal comma mascot connected to retrieved source cards" width="1600" height="900" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">MAIS · HYBRID RAG</span>
    <h4>maiSearch</h4>
    <p>4-step ACL-first hybrid search with code-verified PDF, Word, Excel, PPT, and HWP document generation.</p>
    <div class="visual-product-card__meta"><span>jeo 1.0.30</span><span>58% / 83% PoC</span></div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/mais-maisiri.webp" alt="maiSiri teal comma mascot assisting with schedules, drafts, and voice input" width="1600" height="900" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">MAIS · HITL ASSISTANT</span>
    <h4>maiSiri</h4>
    <p>Task, schedule, and OKR CRUD, drafts, voice-to-input-box transcription, and 30-min TTL idempotent HITL confirmation.</p>
    <div class="visual-product-card__meta"><span>Fail-closed</span><span>1.63% CER</span></div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/mais-maisource.webp" alt="maiSource teal comma mascot indexing repository code via MCP" width="1600" height="900" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">MAIS · CODEBASE RAG</span>
    <h4>maiSource</h4>
    <p><code>cocoindex-code</code> 5-min incremental read-only codebase RAG with per-repo ACL and MCP integration.</p>
    <div class="visual-product-card__meta"><span>21/24 Top-3</span><span>44→120/120 exact</span></div>
  </article>
</div>

Since Dec 14, 2026, I lead AI service development at **MAIS Co., Ltd.** (a Megastudy Education subsidiary), architecting the internal **Work Progress Dashboard & Agentic Workspace** ([architecture note](/portfolio/mais-agentic-workspace/)) and publishing our engineering notes openly on the [MAIS Tech Blog](https://blog.mais-ai.com/en/). In the first two weeks, the system moved onto a single on-premises **A100 80GB** server running **6 local models** (~50GB active within a 60GB budget: `Qwen4-35B-A3B` 4-bit and `Cohere Transcribe 2` via `vLLM`; `Jev` / H2O Lightning 4B, `EmbeddingGemma 2` image and text, and `bge-reranker-v2-m3` via `llama.cpp`) behind a unified API gateway and 6-step trust pipeline. Local **`jeo 1.0.30`** bots drive **`maiSearch`** (4-step ACL-first hybrid search plus code-verified PDF/Word/Excel/PPT/HWP generation), **`maiSiri`** (task/schedule/OKR CRUD, drafts, voice-to-input-box, and 30-min TTL idempotent HITL confirmation with fail-closed restart safety), and **`maiSource`** (`cocoindex-code` 5-min incremental read-only codebase RAG with per-repo ACL and **MCP** integration, **21/24 = 87.5% Top-3** and **44 → 120/120** exact-filename Top-1). On 74 internal PoC evaluation queries, line-level matching plus `bge-reranker-v2-m3` reached **Top-1 58% / Top-5 83%** (up from `36% / 65%` on the initial `EmbeddingGemma 2` switch and `54% / 77%` on `bge-m3`), while we also documented dropped methods (2:1 rank fusion `51 → 48/60`, reranker swap within noise, `0.97` semantic collision) and factored all three lab tools into standalone internal packages verified by blind AI-agent independent install testing. `Cohere Transcribe 2` achieved **1.63% Korean CER** (vs Whisper turbo `2.86%`). `CocoIndex` runs 30-second incremental refresh solely for task deduplication (134 items: `0.9s -> 0.5s`); chatbot task search and 3x daily auto-triage across collaboration tools, work email, and GitHub apply the incremental principle independently.

Previously, in my Supercent role (Dec 2025 - Sep 30, 2026), I designed and shipped end-to-end AI products on top of multimodal-embedding RAG and agentic workflows:

<div class="visual-product-grid" aria-label="Supercent shipped AI products">
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/saga.png" alt="SAGA game-studio AI brain search interface showing 15 games, 594 documents, and 1,563 vectors" width="1200" height="678" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">SUPERCENT · STUDIO RAG</span>
    <h4>SAGA</h4>
    <p>A game-studio "AI brain" over game design docs using RAG-Fusion, CRAG, hybrid search, Cross-Encoder reranking, and a Grounding-Guardian generation pattern.</p>
    <div class="visual-product-card__meta"><span>594 docs</span><span>1,563 vectors · 15 games</span></div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/millie.png" alt="Millie per-user RAG assistant and Slack-bot autonomous agent interface" width="1200" height="678" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">SUPERCENT · AGENT HUB</span>
    <h4>Millie</h4>
    <p>Per-user RAG assistant plus a Slack-bot-driven, local-LLM "ClawTeam" autonomous-agent system with an admin control hub for knowledge sources (Notion/Drive/Calendar), credentials, agent assignment, and LLM call-quality monitoring.</p>
    <div class="visual-product-card__meta"><span>ClawTeam</span><span>Admin control hub</span></div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/brain.png" alt="Brain multimodal Knowledge Ops RAG interface with citation-first wiki" width="1200" height="750" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">SUPERCENT · KNOWLEDGE OPS</span>
    <h4>Brain</h4>
    <p>GCP VM-hosted multimodal Knowledge Ops RAG service pairing a <code>CocoIndex</code> incremental pipeline (<code>Gemini Embedding</code>) with a citation-first wiki and human-approved delta sync.</p>
    <div class="visual-product-card__meta"><span>CocoIndex</span><span>Human-approved sync</span></div>
  </article>
</div>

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
  <div class="about-project about-project--featured">
    <span>BOT FRAMEWORK · v0.0.7</span>
    <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
      <a href="https://github.com/akillness/jeoBts" aria-label="JeoBts on GitHub"><img src="/portfolio/assets/brand/icons/jeobts.jpg" alt="JeoBts brand icon" width="36" height="36" loading="lazy" decoding="async" style="width:36px;height:36px;border-radius:0.55rem;object-fit:cover;display:block;"></a>
      <strong><a href="https://github.com/akillness/jeoBts" style="color:inherit;text-decoration:none;"><span class="oss-neon-inline" data-product="jeobts">JeoBts</span> <span aria-hidden="true">↗</span></a></strong>
    </div>
    <p>12-crate zero-unsafe Rust 8-bot framework (CLI <code>jbs</code>) with 13-crate Rattle policy mirror, <code>state.db</code> v18 + <code>kg.db</code> v2, 4-platform Flutter app (0.0.7+4), and <a href="/jeobts/">one-click installers</a>.</p>
  </div>
  <div class="about-project">
    <span>CODING AGENT · v1.0.30</span>
    <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
      <a href="https://github.com/akillness/jeo-code" aria-label="jeo-code on GitHub"><img src="/portfolio/assets/brand/icons/jeo.jpg" alt="jeo-code brand icon" width="36" height="36" loading="lazy" decoding="async" style="width:36px;height:36px;border-radius:0.55rem;object-fit:cover;display:block;"></a>
      <strong><a href="https://github.com/akillness/jeo-code" style="color:inherit;text-decoration:none;"><span class="oss-neon-inline" data-product="jeo-code">jeo-code</span> <span aria-hidden="true">↗</span></a></strong>
    </div>
    <p>Zero-native-dep Bun agent with /bots personas, Orca-free /orch, /route failover, /computer, and anchored edits.</p>
  </div>
  <div class="about-project">
    <span>AGENT RUNTIME · v16.7.15</span>
    <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
      <strong><a href="https://github.com/akillness/jeopi" style="color:inherit;text-decoration:none;"><span class="oss-neon-inline" data-product="jeopi">jeopi</span> <span aria-hidden="true">↗</span></a></strong>
    </div>
    <p>oh-my-pi fork with critic-gated /jeo spine, 32-way P2P IRC subagent mesh, messenger gateway, and Rust natives.</p>
  </div>
  <div class="about-project">
    <span>SKILL CATALOG · v2.1.0</span>
    <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
      <a href="https://github.com/akillness/jeo-skills" aria-label="jeo-skills on GitHub"><img src="/portfolio/assets/brand/icons/jeo-skills.jpg" alt="jeo-skills brand icon" width="36" height="36" loading="lazy" decoding="async" style="width:36px;height:36px;border-radius:0.55rem;object-fit:cover;display:block;"></a>
      <strong><a href="https://github.com/akillness/jeo-skills" style="color:inherit;text-decoration:none;"><span class="oss-neon-inline" data-product="jeo-skills">jeo-skills</span> <span aria-hidden="true">↗</span></a></strong>
    </div>
    <p>648 SKILL.md entries across 10 categories, 18 bundles, and 15 runtimes with reversible usage cleanup.</p>
  </div>
  <div class="about-project">
    <span>WORKFLOW LAYER · v1.3.1</span>
    <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
      <strong><a href="https://github.com/akillness/oh-my-jeo" style="color:inherit;text-decoration:none;"><span class="oss-neon-inline" data-product="oh-my-jeo">oh-my-jeo</span> <span aria-hidden="true">↗</span></a></strong>
    </div>
    <p>Hermes-default spec-first wrapper orchestration layer with omj hud, doctor, and CodeGraph support.</p>
  </div>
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

<div class="visual-stack-grid" aria-label="Core technical stack">
  <div class="visual-stack-card">
    <h4>Languages &amp; ML</h4>
    <ul class="visual-chip-list">
      <li>Python</li>
      <li>Rust</li>
      <li>C</li>
      <li>C++</li>
      <li>C#</li>
      <li>Dart</li>
      <li>PyTorch</li>
      <li>TensorFlow</li>
      <li>Transformers</li>
      <li>OpenCV</li>
    </ul>
  </div>
  <div class="visual-stack-card">
    <h4>AI Stack</h4>
    <ul class="visual-chip-list">
      <li>LangGraph</li>
      <li>LlamaIndex</li>
      <li>RAG</li>
      <li>pgvector</li>
      <li>BM25</li>
      <li>CocoIndex</li>
      <li>cocoindex-code</li>
      <li>Qdrant</li>
      <li>ColBERT</li>
      <li>PEFT/LoRA</li>
      <li>ONNX</li>
      <li>MCP</li>
    </ul>
  </div>
  <div class="visual-stack-card">
    <h4>Product &amp; Infrastructure</h4>
    <ul class="visual-chip-list">
      <li>vLLM</li>
      <li>llama.cpp</li>
      <li>Docker</li>
      <li>Kubernetes</li>
      <li>Linux</li>
      <li>GCP</li>
      <li>AWS</li>
      <li>Firebase</li>
      <li>Genkit</li>
      <li>Next.js</li>
      <li>SQLite WAL</li>
      <li>WebSocket</li>
      <li>PyQt</li>
      <li>Flutter</li>
    </ul>
  </div>
  <div class="visual-stack-card">
    <h4>Current Themes</h4>
    <ul class="visual-chip-list">
      <li>Agents</li>
      <li>MCP</li>
      <li>A2A</li>
      <li>evals</li>
      <li>tracing</li>
      <li>multimodal QA</li>
      <li>tool use</li>
      <li>trust pipelines</li>
      <li>product engineering</li>
    </ul>
  </div>
</div>

---

### Links

<div class="visual-link-tiles" aria-label="External and internal links">
  <a class="visual-link-tile" href="/projects/"><span>GUIDE</span><strong>Portfolio guide ↗</strong></a>
  <a class="visual-link-tile" href="/contact/"><span>DIRECT</span><strong>Contact ↗</strong></a>
  <a class="visual-link-tile" href="/portfolio/"><span>GALLERY</span><strong>Visual portfolio ↗</strong></a>
  <a class="visual-link-tile" href="/resume_eng/"><span>CV</span><strong>Resume ↗</strong></a>
  <a class="visual-link-tile" href="https://www.linkedin.com/in/akillness38/"><span>PROFILE</span><strong>LinkedIn ↗</strong></a>
  <a class="visual-link-tile" href="https://github.com/akillness"><span>CODE</span><strong>GitHub ↗</strong></a>
  <a class="visual-link-tile" href="https://akillness.github.io"><span>PUBLICATION</span><strong>AI Tech Blog ↗</strong></a>
  <a class="visual-link-tile" href="https://blog.mais-ai.com/en/"><span>ENGINEERING</span><strong>MAIS Tech Blog ↗</strong></a>
  <a class="visual-link-tile" href="https://blog.naver.com/akillness"><span>KOREAN</span><strong>Naver Blog (Korean edition) ↗</strong></a>
</div>

If you are building AI products that need to be grounded in real workflows, multimodal inputs, or interactive systems, I am always interested in comparing notes.

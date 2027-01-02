---
icon: fas fa-briefcase
order: 6
title: Portfolio
permalink: /projects/
description: A compact evidence map of AI products, agent tooling, multimodal QA, and game AI, with clear links to inspectable work and a visual portfolio.
---

<section class="page-visual-hero" aria-label="Portfolio overview pillars">
  <p>FOUR TRACKS · INSPECTABLE EVIDENCE</p>
  <h2>AI systems, agent harnesses, multimodal QA, and game automation.</h2>
  <div class="page-visual-pills">
    <a href="#project-ai-products">AI Products &amp; RAG</a>
    <a href="#project-agent-harness">Agent Harnesses</a>
    <a href="#project-multimodal-qa">Multimodal QA</a>
    <a href="#project-game-ai">Game AI &amp; Automation</a>
    <a href="#project-side-projects">Side Projects</a>
  </div>
</section>

The [visual portfolio](/portfolio/) is the gallery; this page is the evidence map. Each thread connects the problem, what I built, and evidence readers can inspect. Private data and unpublished work are clearly separated from public evidence.
{: .project-evidence-intro }

<nav class="project-quick-links" aria-label="Related pages">
  <a href="/portfolio/">Visual portfolio</a>
  <a href="/about/">About</a>
  <a href="/start-here/">Technical archive</a>
  <a href="/work-with-me/">Work with me</a>
</nav>

<p class="project-evidence-note"><strong>Evidence boundary.</strong> Shipped internal systems, public repositories, and published technical analysis are different evidence types.</p>

## Project map

<table class="project-evidence-table">
<thead>
<tr><th scope="col">Project thread</th><th scope="col">Problem, contribution, and evidence</th></tr>
</thead>
<tbody>
<tr>
<th scope="row"><a href="#project-side-projects">Recent side projects</a></th>
<td><strong>Problem:</strong> Apply evidence-aware workflows to distinct creative, game, and discovery problems.<br><strong>Built:</strong> Five independent projects developed alongside a shared agent-harness and skills practice.<br><strong>Evidence:</strong> <a href="#project-side-projects">Project details</a> and the <a href="/portfolio/">visual portfolio</a>.</td>
</tr>
<tr>
<th scope="row"><a href="#project-ai-products">AI products &amp; RAG</a></th>
<td><strong>Problem:</strong> Make private studio knowledge searchable, grounded, and operable.<br><strong>Built:</strong> Retrieval pipelines, agent workflows, product surfaces, and operational controls.<br><strong>Evidence:</strong> <a href="#project-ai-products">Project details</a>, <a href="/start-here/#retrieval--agent-memory">retrieval writing</a>, and the <a href="/portfolio/">visual portfolio</a>.</td>
</tr>
<tr>
<th scope="row"><a href="#project-agent-harness">Agent harness</a></th>
<td><strong>Problem:</strong> Help tool-using agents finish bounded work without hiding failure.<br><strong>Built:</strong> Execution loops, edit integrity, critic gates, reusable skills, and verification contracts.<br><strong>Evidence:</strong> <a href="https://github.com/akillness">Public repositories</a> and <a href="/categories/agents/">agent writing</a>.</td>
</tr>
<tr>
<th scope="row"><a href="#project-multimodal-qa">Multimodal QA</a></th>
<td><strong>Problem:</strong> Turn gameplay screenshots and video into reviewable QA signals.<br><strong>Built:</strong> CV, OCR, detection, VLM interpretation, and report workflows.<br><strong>Evidence:</strong> <a href="#project-multimodal-qa">Research details</a> and <a href="/start-here/#multimodal-video--game-ai">multimodal writing</a>.</td>
</tr>
<tr>
<th scope="row"><a href="#project-game-ai">Game AI &amp; automation</a></th>
<td><strong>Problem:</strong> Make game evaluation and production workflows reproducible.<br><strong>Built:</strong> Simulation agents, procedural systems, Unity tooling, and agent-driven builds.<br><strong>Evidence:</strong> <a href="#project-game-ai">Project details</a> and playable projects below.</td>
</tr>
</tbody>
</table>

## Recent side projects: one development practice, distinct products
{: #project-side-projects }

These five separate projects share a development-system context: **jeo** and **jeopi** explore spec-first planning and verification harnesses, while **jeo-skills** packages reusable skill contracts. That shared practice does not mean every runtime or provider is connected, or that every project is production-verified. The [visual portfolio](/portfolio/) includes their images and captured demonstrations.

<div class="visual-side-grid" aria-label="Recent side projects gallery">
  <article class="visual-side-card">
    <div class="visual-side-card__thumb">
      <img src="/portfolio/assets/side-projects/frameforge.png" alt="FrameForge Studio local video-production hub interface shown with fixture data" width="1280" height="720" loading="lazy" decoding="async">
    </div>
    <span class="visual-side-card__badge">FIXTURE-DATA UI</span>
    <h3>FrameForge Studio</h3>
    <p>A local/admin video-production hub carrying source-backed research through versioned storyboards, layout, optional generation, rendering, and human review. Its bounded workflows include version and paid-generation guards, output hashing, and approval tied to the reviewed output. No public deployment is claimed.</p>
    <div class="visual-side-card__actions">
      <a href="/portfolio/">Visual portfolio ↗</a>
    </div>
  </article>
  <article class="visual-side-card">
    <div class="visual-side-card__thumb">
      <img src="/portfolio/assets/side-projects/echo-turn.png" alt="Ttoktak Brain (Echo Turn) portrait Unity puzzle game captured in the Unity Editor" width="960" height="1958" loading="lazy" decoding="async">
    </div>
    <span class="visual-side-card__badge">UNITY EDITOR CAPTURE</span>
    <h3>Ttoktak Brain (Echo Turn)</h3>
    <p>A portrait Unity puzzle where P follows the current command and Q repeats the previous accepted command; A/B plates open the exit. Turn-based puzzle with undo, restart, and optional guidance. The captured image is a Unity Editor capture, not evidence of a device build.</p>
    <div class="visual-side-card__actions">
      <a href="/portfolio/">Visual portfolio ↗</a>
    </div>
  </article>
  <article class="visual-side-card">
    <div class="visual-side-card__thumb">
      <img src="/portfolio/assets/side-projects/wonder-scanner.png" alt="Wonder Scanner browser camera collection game UI sequence" width="1280" height="900" loading="lazy" decoding="async">
    </div>
    <span class="visual-side-card__badge">LIVE APP · UI SEQUENCE</span>
    <h3>Wonder Scanner</h3>
    <p>A browser camera collection game that runs object recognition locally and turns everyday objects into 80 collectible Wonders. The scan, resonance, and capture loop includes a codex, album, quests, and a mobile-friendly fallback. The portfolio UI sequence does not show a live camera scan.</p>
    <div class="visual-side-card__actions">
      <a href="https://wonderscanner.vercel.app/">Open Wonder Scanner ↗</a>
      <a href="/portfolio/">Gallery</a>
    </div>
  </article>
  <article class="visual-side-card">
    <div class="visual-side-card__thumb">
      <img src="/portfolio/assets/side-projects/trace-rpg-gameplay.png" alt="TRACE-RPG The Sealed Lighthouse turn-based investigation micro-RPG gameplay" width="1280" height="720" loading="lazy" decoding="async">
    </div>
    <span class="visual-side-card__badge">PUBLIC DASHBOARD &amp; REPO</span>
    <h3>TRACE-RPG — The Sealed Lighthouse</h3>
    <p>A Godot turn-based investigation micro-RPG where generated events are proposals and deterministic symbolic commit gates decide canonical state. Includes parsing, validation, bounded repair, and hash-linked receipts. Public engineering evidence, not player efficacy or usability results.</p>
    <div class="visual-side-card__actions">
      <a href="https://sealed-lighthouse-trace-rpg.vercel.app/dashboard/">Dashboard ↗</a>
      <a href="https://github.com/akillness/neural_symbolic_in_game">Repository ↗</a>
    </div>
  </article>
  <article class="visual-side-card">
    <div class="visual-side-card__thumb">
      <img src="/portfolio/assets/side-projects/notchima.png" alt="Notchima family-event discovery map and five-axis filter interface" width="1280" height="900" loading="lazy" decoding="async">
    </div>
    <span class="visual-side-card__badge">LIVE APP &amp; REPO</span>
    <h3>Notchima (놓치마)</h3>
    <p>A Korea-wide family-event discovery service with map search, five-axis filters, and source-backed listings. Its file-first pipeline ingests public APIs and web search, normalizes events, and builds JSON and SQLite indexes for a static UI.</p>
    <div class="visual-side-card__actions">
      <a href="https://happy-our-planning.vercel.app/">Open app ↗</a>
      <a href="https://github.com/akillness/happy-our-planning">Repository ↗</a>
    </div>
  </article>
</div>

## AI products: retrieval in real workflows
{: #project-ai-products }

<div class="visual-metric-strip" aria-label="MAIS on-premises A100 evaluation metrics">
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

<div class="visual-product-grid" aria-label="AI products and MAIS surfaces">
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/mais-workspace.svg" alt="MAIS Agentic Workspace architecture diagram showing the A100 80GB server, 6 local models, gateway, and 6-step trust pipeline" width="1200" height="750" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">MAIS · ARCHITECTURE</span>
    <h3>MAIS Workspace</h3>
    <p>On-premises single A100 80GB stack running 6 local models behind a unified gateway, 6-step trust pipeline, and <code>jeo 1.0.30</code> lab services (<code>maiSearch</code>, <code>maiSiri</code>, <code>maiSource</code>).</p>
    <div class="visual-product-card__meta">
      <a href="/portfolio/mais-agentic-workspace/">Architecture note ↗</a>
    </div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/assets/img/pages/portfolio/mais-tech-blog.webp" alt="MAIS Tech Blog brand illustration of the teal comma surrounded by reading, video, audio waveform, and verification cards" width="1600" height="900" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">MAIS · PUBLIC NOTES</span>
    <h3>MAIS Tech Blog</h3>
    <p>Transparent engineering notes covering retrieval evaluations, dropped experiments, and blind AI-agent independent install QA.</p>
    <div class="visual-product-card__meta">
      <a href="https://blog.mais-ai.com/en/">blog.mais-ai.com ↗</a>
    </div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/saga.png" alt="SAGA game-studio AI brain search interface across 15 games and 594 documents" width="1200" height="678" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">SUPERCENT · RAG ENGINE</span>
    <h3>SAGA</h3>
    <p>Indexes 594 game-design documents and 1,563 vectors across 15 games with RAG-Fusion, CRAG, hybrid search, cross-encoder reranking, and Grounding-Guardian generation.</p>
    <div class="visual-product-card__meta"><span>594 docs</span><span>1,563 vectors</span></div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/millie.png" alt="Millie per-user RAG assistant and Slack-driven local-agent control hub" width="1200" height="678" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">SUPERCENT · AGENT HUB</span>
    <h3>Millie</h3>
    <p>Per-user knowledge operations paired with a Slack-driven local-LLM ClawTeam agent system and admin control hub.</p>
    <div class="visual-product-card__meta"><span>ClawTeam</span><span>Admin hub</span></div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/brain.png" alt="Brain multimodal Knowledge Ops RAG service with citation-first wiki" width="1200" height="750" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">SUPERCENT · KNOWLEDGE OPS</span>
    <h3>Brain</h3>
    <p>Citation-first Knowledge Ops RAG with incremental <code>CocoIndex</code> ingestion and connected editing workflows.</p>
    <div class="visual-product-card__meta"><span>CocoIndex</span><span>Citation-first</span></div>
  </article>
</div>

At **MAIS** (Megastudy Education subsidiary, Dec 14, 2026 - Present), I lead AI service development for the internal **Work Progress Dashboard & Agentic Workspace** ([MAIS Agentic Workspace architecture note](/portfolio/mais-agentic-workspace/)) and share public engineering write-ups on the [MAIS Tech Blog](https://blog.mais-ai.com/en/). The system runs 6 local models on a single on-premises A100 80GB GPU (~50GB active within a 60GB budget: `Qwen4-35B-A3B` 4-bit and `Cohere Transcribe 2` on `vLLM`; `Jev` / H2O Lightning 4B, `EmbeddingGemma 2` image and text, and `bge-reranker-v2-m3` on `llama.cpp`) behind a unified API gateway and 6-step trust pipeline (network isolation + server proxy, pre-retrieval ACL, name pseudonymization to numeric IDs, `pgvector` vectors-only storage with BM25 fallback, post-generation code guard with clickable citations and document number/date checks, and `maiSiri` 30-min TTL idempotent HITL confirmation with fail-closed restart safety). Internal PoC evaluations measured **Top-1 58% / Top-5 83%** on 74 Qwen4-generated queries (vs `36% / 65%` initial `EmbeddingGemma 2` switch and `54% / 77%` `bge-m3`), **21/24 (87.5%) Top-3** on **`maiSource`** (`cocoindex-code`, 5-min incremental, read-only per-repo ACL, **MCP** integration, **44 → 120/120** exact-filename Top-1 prioritization, selecting semantic `EmbeddingGemma 2` over hybrid in a 4-way 24-query eval), and **1.63% Korean CER** on `Cohere Transcribe 2` (vs Whisper turbo `2.86%`). We also logged dropped experiments (2:1 rank fusion `51 → 48/60`, reranker swap noise across 80/224 queries, `0.97` semantic collision on `"this week"` vs `"next week"`) and factored `maiSearch`, `maiSiri`, and `maiSource` into standalone internal packages verified by blind AI-agent independent install testing. `CocoIndex` runs 30-second incremental refresh solely for task deduplication (134 items: `0.9s -> 0.5s`); chatbot task search and 3x daily auto-triage across collaboration tools, work email, and GitHub implement the incremental principle independently. Because the internal work board is an employer R&D system, private records, staging URLs, and internal screenshots remain excluded from public evidence.

![SAGA RAG search engine operations interface](/assets/img/pages/portfolio/saga.jpg){: .w-100 .shadow .rounded-10 }
_SAGA connects retrieval quality to a product surface that a game studio can actually operate._
{: .project-image-caption }

At Supercent (Dec 2025 - Sep 30, 2026), I built AI products where retrieval was only the middle of the system. **SAGA** indexes 594 game-design documents and 1,563 vectors across 15 games, combining RAG-Fusion, CRAG, hybrid search, cross-encoder reranking, and a grounding-oriented generation pattern. **Millie** extends that direction into per-user knowledge operations and a Slack-driven local-agent system. **Brain** focuses on citation-first knowledge operations with incremental ingestion and connected editing workflows.

I extended retrieval into operational workflows: cited answers, incremental knowledge updates, connected sources, and agent-assisted actions. I see this progression from RAG search to a system teams can operate as groundwork for productizing AI agents, rather than a claim that retrieval alone makes an autonomous product.

The portfolio shows these as shipped products. The related writing explains the reusable engineering questions:

- [LLM2Vec, Two Years On](/posts/llm2vec-embedding-models/) checks an embedding paper's SOTA claim against its own leaderboard placement and two years of download data.
- [One Memory Setup, Every Harness](/posts/omnigent-hindsight-universal-memory/) reads a memory bridge at the seam where retrieval becomes shared agent state.

The practical lesson is that retrieval quality, permissions, observability, and user experience cannot be reviewed independently. A good answer is not enough if nobody can trace its source, correct the knowledge, or understand why the system chose a tool.

## Agent tooling: verification is part of the product
{: #project-agent-harness }

<div class="visual-product-grid" aria-label="Open-source agent tooling">
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/jeo-bot.webp" alt="JeoBts warm pastel hero banner with Jeo and seven companion bots" width="1280" height="580" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">BOT FRAMEWORK · v0.0.7 + APP 0.0.7+4</span>
    <h3><span class="oss-neon-inline" data-product="jeobts">JeoBts</span></h3>
    <p>12-crate zero-<code>unsafe</code> Rust 2021 SuperAgent secretary bot framework (CLI <code>jbs</code>, <code>~/.jeobts</code>) with a 13-crate Rattle policy mirror (336 constant checks; compiler not run on macOS arm64), dual SQLite WAL (<code>state.db</code> v18 + <code>kg.db</code> v2), L0–L3 trust ladder with 1-click Undo, cross-OS sandbox, opt-in CDP CUA, read-only Workspace Inspector, and 4-platform Flutter app.</p>
    <div class="visual-product-card__meta">
      <a href="/jeobts/">Installers ↗</a>
      <a href="https://github.com/akillness/jeoBts">GitHub ↗</a>
    </div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/jeo-code.png" alt="Warm cream jeo-code hero banner with Jeo crayfish mascot and helper bots" width="1600" height="900" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">CODING HARNESS · BUN v1.0.30</span>
    <h3><span class="oss-neon-inline" data-product="jeo-code">jeo-code</span></h3>
    <p>Zero-native-dep Bun coding-agent CLI with multi-provider <code>/route</code> failover, standalone <code>/bots</code> personas, Orca-free <code>/orch</code>, fail-closed <code>/computer</code>, anchored edits, and Playwright <code>browser verify</code>.</p>
    <div class="visual-product-card__meta">
      <a href="https://github.com/akillness/jeo-code">GitHub ↗</a>
    </div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/jeopi.png" alt="Warm pastel jeopi hero banner with stitched hooded pi mascot and Jeo" width="1600" height="900" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">AGENT RUNTIME · v16.7.15</span>
    <h3><span class="oss-neon-inline" data-product="jeopi">jeopi</span></h3>
    <p>Fork of <code>oh-my-pi</code> with runtime-enforced <code>/jeo</code> critic gates (3-strike breaker), Hashline edits, 32-way P2P IRC subagent mesh, outbound messenger gateway, and Rust <code>jeopi-natives</code>.</p>
    <div class="visual-product-card__meta">
      <a href="https://github.com/akillness/jeopi">GitHub ↗</a>
    </div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/jeo-skills.png" alt="Warm pastel jeo-skills hero banner with Jeo and companion bots" width="1600" height="900" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">SKILL CATALOG · v2.1.0 · 648 SKILLS</span>
    <h3><span class="oss-neon-inline" data-product="jeo-skills">jeo-skills</span></h3>
    <p>648 <code>SKILL.md</code> entries across 10 categories, 18 bundles, and 15 runtimes via shared <code>hosts_registry</code> SSOT, with dry-run previews and reversible usage cleanup.</p>
    <div class="visual-product-card__meta">
      <a href="https://github.com/akillness/jeo-skills">GitHub ↗</a>
    </div>
  </article>
  <article class="visual-product-card">
    <div class="visual-product-card__thumb">
      <img src="/portfolio/assets/projects/oh-my-jeo.png" alt="oh-my-jeo AI agent wrapper orchestration layer diagram" width="1693" height="929" loading="lazy" decoding="async">
    </div>
    <span class="visual-product-card__kicker">WORKFLOW LAYER · v1.3.1</span>
    <h3><span class="oss-neon-inline" data-product="oh-my-jeo">oh-my-jeo</span></h3>
    <p>Hermes-default spec-first wrapper orchestration layer with <code>omj hud</code>, <code>omj doctor</code>, CodeGraph, and Pi adapters.</p>
    <div class="visual-product-card__meta">
      <a href="https://github.com/akillness/oh-my-jeo">GitHub ↗</a>
    </div>
  </article>
</div>

The associated articles are not release announcements. They document design pressure and failure boundaries:

- [jeo-code Puts Skills and Approval Gates Around Coding Agents](/posts/jeo-code-ai-builder-harness/)
- [DeepSeek Harness: What If the Agent Loop Itself Were Just Another Plugin?](/posts/deepseek-harness-everything-is-a-plugin/)

I treat agent orchestration as earned complexity. One capable agent with clear tools and a visible completion contract is usually better than a large cast of agents with vague authority.

## Multimodal QA: evidence, not verdict
{: #project-multimodal-qa }

<div class="visual-split-feature">
  <figure>
    <img src="/assets/img/pages/portfolio/autoqa.jpg" alt="AutoQA tooling running against a game screen" width="1200" height="414" loading="lazy" decoding="async">
    <figcaption>AutoQA work combines classical vision, learned detectors, and language-based reporting rather than assuming one model can own the whole verdict.</figcaption>
  </figure>
  <div markdown="1">
My graduate research and personal tooling connect image-based QA, OCR, multi-scale template matching, fine-tuned detection models, video context, and VLM-assisted bug reporting. The interesting problem is not whether a model can describe a frame. It is whether a team can turn visual observations into a reproducible QA workflow with known false negatives and reviewable evidence.

This thread includes an IEEE RAAI 2024 poster on image-based game QA automation and a 2025 publication on automated QA reporting from natural-language captions. The [multimodal, video and game AI section of Start Here](/start-here/#multimodal-video--game-ai) provides the wider technical context behind that work.
  </div>
</div>

Internal data and unpublished research artifacts are not public evidence. Where I cannot share a dataset, customer document, or source repository, I state the boundary instead of replacing it with a stronger claim.
{: .prompt-warning }

## Game AI and automation: repeatable production
{: #project-game-ai }

<div class="visual-split-feature">
  <figure>
    <img src="/assets/img/pages/portfolio/castle-war.jpg" alt="Castle War physics siege gameplay" width="1200" height="675" loading="lazy" decoding="async">
    <figcaption>Castle War is a playable project, but the main experiment was the coding-agent-driven production workflow behind it.</figcaption>
  </figure>
  <div markdown="1">
At NCSOFT and Com2uS, I worked on simulation-based difficulty evaluation, cellular-automata and GAN-based generation, reinforcement-learning prototypes, Unity-to-Python systems, and internal production tools. That experience shaped a simple bias: an AI feature is unfinished until the surrounding workflow is measurable and reproducible.

Recent public work carries that idea into build automation and agent-driven game production:

- [MCP for Unity Ships a Drift Check No Workflow Ever Runs](/posts/unity-mcp-release-notes-drift-audit/)
- [Castle War, playable build](https://jellyggumi.github.io/games/castle-war/)
- [Abyssal Lantern, playable build](https://akillness.github.io/hongT/)

The games matter, but so does the method: explicit build contracts, generated assets with review boundaries, repeatable verification, and honest reporting when the environment cannot complete a native build.
  </div>
</div>

## How I make the writing inspectable

Search rankings, GitHub stars, and a polished screenshot are weak substitutes for evidence. My editorial contract is more specific:

1. **Who:** Every article is published under my name and links back to [About](/about/), where my production and research background is explicit.
2. **How:** Repository articles start from primary sources. When I claim code runs, I execute it or label the limitation. Version-sensitive findings are dated.
3. **Why:** The goal is to help engineers make a decision, reproduce a result, or avoid a failure mode. It is not to summarize every trending repository.
4. **Corrections:** Readers can report a mistake through [Contact](/contact/). I verify concrete corrections and update the article rather than silently preserving a stronger claim.

This does not make every post equally useful to every reader. It does make the origin, method, and boundary of the work visible.

## Further reading

<nav class="project-more-links" aria-label="More pages">
  <a href="/start-here/">Start Here</a>
  <a href="/resume_eng/">Resume</a>
  <a href="https://github.com/akillness">Public repositories</a>
  <a href="/work-with-me/">Work with Me</a>
  <a href="/contact/">Contact</a>
</nav>

<p class="project-evidence-closing">The visual portfolio records what I built; this page and the technical writing expose the reasoning, evidence, and open questions behind that work.</p>

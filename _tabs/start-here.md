---
icon: fas fa-compass
order: 1
title: Start Here
description: A guided entry point to articles on AI agents, harness engineering, RAG, models, and game AI, organised by topic and format instead of by date.
mermaid: false
---

<section class="page-visual-hero" aria-labelledby="start-here-hero-title">
<div class="page-visual-hero__copy" markdown="1">
<p class="page-visual-hero__eyebrow">Curated Reader Hub &middot; Evidence First</p>
<h2 id="start-here-hero-title">A reverse-chronological archive is not a way in. This page is the way in.</h2>
<p class="page-visual-hero__lead">Every post starts with one primary source read properly, verifies the claims against real code or data, and reports what held up — including where my first calculation failed.</p>
<div class="page-visual-hero__actions">
<a class="page-visual-btn page-visual-btn--primary" href="#if-you-have-five-minutes">5-minute fast lane <span aria-hidden="true">&rarr;</span></a>
<a class="page-visual-btn page-visual-btn--secondary" href="#by-topic">Browse 6 tracks</a>
</div>
<div class="page-visual-pills" aria-label="Quick section jump links">
<a href="#agents--harness-engineering">Agents</a>
<a href="#retrieval--agent-memory">Memory</a>
<a href="#models--papers">Papers</a>
<a href="#infrastructure--production-systems">Systems</a>
<a href="#multimodal-video--game-ai">Multimodal</a>
<a href="#developer-tooling">Tooling</a>
</div>
</div>
<figure class="page-visual-hero__media page-visual-hero__media--svg">
<img src="/assets/img/pages/start-here-map.svg" alt="Reader journey diagram moving from the 5-Minute Fast Lane through Agents and Harnesses, Retrieval and Memory, and Multimodal and Game AI into the Portfolio Evidence Map" width="880" height="480" fetchpriority="high">
<figcaption>Fast lane &rarr; 3 core topic clusters &rarr; Portfolio evidence map</figcaption>
</figure>
</section>

<div class="visual-metric-strip" aria-label="Publication snapshot">
<div class="visual-metric-card" data-accent="persimmon">
<span class="visual-metric-card__label">Indexed Articles</span>
<strong class="visual-metric-card__value">164</strong>
<small class="visual-metric-card__sublabel">81 Agents &middot; 47 Research &middot; 36 Tooling</small>
</div>
<div class="visual-metric-card" data-accent="teal">
<span class="visual-metric-card__label">Topic Tracks</span>
<strong class="visual-metric-card__value">6</strong>
<small class="visual-metric-card__sublabel">Organised by problem, not publish date</small>
</div>
<div class="visual-metric-card" data-accent="honey">
<span class="visual-metric-card__label">Evidence Formats</span>
<strong class="visual-metric-card__value">5</strong>
<small class="visual-metric-card__sublabel">Code &middot; video &middot; diagrams &middot; deep dives &middot; audits</small>
</div>
<div class="visual-metric-card" data-accent="persimmon">
<span class="visual-metric-card__label">Archive Rebuilt</span>
<strong class="visual-metric-card__value">48 / 283</strong>
<small class="visual-metric-card__sublabel">235 withdrawn &middot; 5 excluded</small>
</div>
</div>

## If you have five minutes
{: #if-you-have-five-minutes }

The four posts that best show what this blog does — read one primary source properly, verify the claims, and report what actually held up:

<div class="visual-card-grid" markdown="1">
<article class="visual-card" data-accent="persimmon" markdown="1">
<a class="visual-card__thumb" href="/posts/ouroboros-agent-os-spec-first-loop/" aria-label="Read Ouroboros: The Agent OS That Hides the Answer Key From Its Own Workers">
<img src="/assets/img/2026-08-20-ouroboros/social-preview.png" alt="Ouroboros — the spec-first Agent OS for replayable AI coding workflows" width="1280" height="640" loading="lazy" decoding="async">
</a>
<div class="visual-card__body" markdown="1">
<span class="visual-card__kicker">Runnable Code &middot; Agent OS</span>

### [Ouroboros: The Agent OS That Hides the Answer Key From Its Own Workers](/posts/ouroboros-agent-os-spec-first-loop/)

<p class="visual-card__text">A spec-first agent OS where the grading command never reaches the worker. Includes a stdlib reimplementation of its two mathematical gates, plus one documentation defect found by reading the source instead of the docs.</p>
<p class="visual-card__footer" markdown="1">[Read audit &rarr;](/posts/ouroboros-agent-os-spec-first-loop/)</p>
</div>
</article>

<article class="visual-card" data-accent="teal" markdown="1">
<a class="visual-card__thumb" href="/posts/twelve-agent-concepts-durable-execution/" aria-label="Read Twelve Concepts, One Missing Layer">
<img src="/assets/img/2026-08-20-agent-concepts/durable-ai-agents-3.png" alt="Durable execution diagram — retry only the failed step and replay the rest from checkpoint" width="1200" height="675" loading="lazy" decoding="async">
</a>
<div class="visual-card__body" markdown="1">
<span class="visual-card__kicker">Curriculum Audit &middot; Runnable Code</span>

### [Twelve Concepts, One Missing Layer](/posts/twelve-agent-concepts-durable-execution/)

<p class="visual-card__text">Worked through a 12-article agent curriculum and found the load-bearing layer missing from its own summary. Durable execution implemented and verified from scratch.</p>
<p class="visual-card__footer" markdown="1">[Read audit &rarr;](/posts/twelve-agent-concepts-durable-execution/)</p>
</div>
</article>

<article class="visual-card" data-accent="honey" markdown="1">
<a class="visual-card__thumb visual-card__thumb--svg" href="/posts/headroom-gsm8k-prompts-saved-zero-tokens/" aria-label="Read In my rerun, Headroom saved 0 tokens on its GSM8K eval prompts">
<img src="/assets/img/posts/2026-10-03-headroom-gsm8k-prompts-saved-zero-tokens/headroom-proxy-tokens-forwarded.svg" alt="Bar chart comparing tokens before and after the default Headroom 0.39.1 proxy: GSM8K and TruthfulQA requests pass through unchanged while a JSON control drops from 4,844 to 2,863 tokens" width="900" height="440" loading="lazy" decoding="async">
</a>
<div class="visual-card__body" markdown="1">
<span class="visual-card__kicker">Source Audit &middot; Benchmark Rerun</span>

### [In my rerun, Headroom saved 0 tokens on its GSM8K eval prompts](/posts/headroom-gsm8k-prompts-saved-zero-tokens/)

<p class="visual-card__text">The seeded savings table reproduced to the last token, but the requests Headroom's own GSM8K and TruthfulQA eval generates passed through the default proxy byte-identical.</p>
<p class="visual-card__footer" markdown="1">[Read audit &rarr;](/posts/headroom-gsm8k-prompts-saved-zero-tokens/)</p>
</div>
</article>

<article class="visual-card" data-accent="persimmon" markdown="1">
<a class="visual-card__thumb" href="/posts/diagram-design-drift-audit/" aria-label="Read diagram-design Hash-Locks Its Screenshots, Not Its Storefront">
<img src="/assets/img/posts/2026-09-05-diagram-design-drift-audit/cover.png" alt="Editorial illustration of framed diagrams sealed with wax stamps and padlocks while one unsealed sign hangs beyond the wall" width="1536" height="1024" loading="lazy" decoding="async">
</a>
<div class="visual-card__body" markdown="1">
<span class="visual-card__kicker">Drift Audit &middot; Digest Check</span>

### [diagram-design Hash-Locks Its Screenshots, Not Its Storefront](/posts/diagram-design-drift-audit/)

<p class="visual-card__text">All 78 screenshot digests recomputed byte-exactly against the pinned manifest, and the one drift no in-repo verifier can reach: a GitHub description that still says 38 types while the tree ships 39.</p>
<p class="visual-card__footer" markdown="1">[Read audit &rarr;](/posts/diagram-design-drift-audit/)</p>
</div>
</article>
</div>

## By topic
{: #by-topic }

Six curated tracks grouped by the engineering problem you are trying to solve rather than publication order:

<div class="visual-track-grid" markdown="1">
<section class="visual-track-card" data-accent="persimmon" markdown="1">
<div class="visual-track-card__head">
<span class="visual-track-card__icon" aria-hidden="true"><i class="fas fa-sitemap"></i></span>
<div class="visual-track-card__title-wrap" markdown="1">
<p class="visual-track-card__kicker">Track 01 &middot; Primary Thread</p>

### Agents & harness engineering
{: #agents--harness-engineering }

</div>
</div>
<p class="visual-track-card__desc">Agent loops, tool dispatch, spec-first workflows, evaluation, and the scaffolding that decides whether an agent survives contact with production.</p>

- [DeepSeek Harness: What If the Agent Loop Itself Were Just Another Plugin?](/posts/deepseek-harness-everything-is-a-plugin/)
- [jeo-code Puts Skills and Approval Gates Around Coding Agents](/posts/jeo-code-ai-builder-harness/) — includes video
- [One Memory Setup, Every Harness: Omnigent's Hindsight Bridge](/posts/omnigent-hindsight-universal-memory/)
- [OpenHarness Lets Its Allow List Outrank Your Deny Rules](/posts/openharness-permission-order-audit/)

<p class="visual-track-card__footer" markdown="1">[All agent posts &rarr;](/categories/agents/)</p>
</section>

<section class="visual-track-card" data-accent="teal" markdown="1">
<div class="visual-track-card__head">
<span class="visual-track-card__icon" aria-hidden="true"><i class="fas fa-database"></i></span>
<div class="visual-track-card__title-wrap" markdown="1">
<p class="visual-track-card__kicker">Track 02 &middot; Shared State</p>

### Retrieval & agent memory
{: #retrieval--agent-memory }

</div>
</div>
<p class="visual-track-card__desc">Memory that has to survive real use: a shared memory layer across harnesses, concurrent agents writing to shared knowledge, and a forgetting fix checked against what its benchmark actually measured.</p>

- [Twelve Concepts, One Missing Layer: graph memory and durable execution](/posts/twelve-agent-concepts-durable-execution/)
- [One Memory Setup, Every Harness: Omnigent's Hindsight Bridge](/posts/omnigent-hindsight-universal-memory/)
- [mini-AGI's forgetting fix is measured on reading, not on chat](/posts/mini-agi-forgetting-fix-reading-not-chat/)

<p class="visual-track-card__footer" markdown="1">[Portfolio retrieval systems &rarr;](/projects/#project-ai-products)</p>
</section>

<section class="visual-track-card" data-accent="teal" markdown="1">
<div class="visual-track-card__head">
<span class="visual-track-card__icon" aria-hidden="true"><i class="fas fa-flask"></i></span>
<div class="visual-track-card__title-wrap" markdown="1">
<p class="visual-track-card__kicker">Track 03 &middot; Research Notes</p>

### Models & papers
{: #models--papers }

</div>
</div>
<p class="visual-track-card__desc">Architectures read closely enough to explain, not just cite.</p>

- [LongCat-Video: The Continuation State Is the Product](/posts/longcat-video-stateful-continuation/)
- [FreeToken: 284B on a Gaming Desktop, 753B on One Workstation GPU](/posts/freetoken-edge-native-moe-serving/)
- [NPGA: tracking and rendering measured separately](/posts/npga-paper/)
- [LLM2Vec, Two Years On: The Thesis Won, the Recipe Did Not](/posts/llm2vec-embedding-models/)

<p class="visual-track-card__footer" markdown="1">[All research posts &rarr;](/categories/research/)</p>
</section>

<section class="visual-track-card" data-accent="honey" markdown="1">
<div class="visual-track-card__head">
<span class="visual-track-card__icon" aria-hidden="true"><i class="fas fa-server"></i></span>
<div class="visual-track-card__title-wrap" markdown="1">
<p class="visual-track-card__kicker">Track 04 &middot; Production Ops</p>

### Infrastructure & production systems
{: #infrastructure--production-systems }

</div>
</div>
<p class="visual-track-card__desc">What it takes to run this material rather than demo it.</p>

- [TradingAgents and LibreChat Are Not Drop-In Replacements](/posts/tradingagents-librechat-self-hosting-audit/)
- [SQLite in Games: A Save File Is Never Just a File](/posts/sqlite-game-save-contract/)
- [Metal Cannot Preempt: What oMLX Rediscovers From Game Engines](/posts/omlx-metal-residency/)

<p class="visual-track-card__footer" markdown="1">[All tooling posts &rarr;](/categories/tooling/)</p>
</section>

<section class="visual-track-card" data-accent="honey" markdown="1">
<div class="visual-track-card__head">
<span class="visual-track-card__icon" aria-hidden="true"><i class="fas fa-film"></i></span>
<div class="visual-track-card__title-wrap" markdown="1">
<p class="visual-track-card__kicker">Track 05 &middot; Origin Cluster</p>

### Multimodal, video & game AI
{: #multimodal-video--game-ai }

</div>
</div>
<p class="visual-track-card__desc">Coming from game AI, this is where I started: systems that read a screen and act on what they see, and the generative stacks that now feed game content.</p>

- [MiniMax H3 LoRAs Are Not a Folder: A 19-Release Compatibility Audit](/posts/minimax-h3-lora-compatibility-audit/)
- [After Seedance 2.0, I Re-Audited Four AI Drama Stacks](/posts/seedance-2-ai-drama-stack-audit/)
- [CozyClay: AI Video Needed a Shot Contract, Not Another Prompt Box](/posts/cozyclay-shot-contract/)
- [Hugging Face's AI Game Development Course, Audited in 2026](/posts/game-development-with-ai-trying/) — includes video

<p class="visual-track-card__footer" markdown="1">[Posts tagged AI video &rarr;](/tags/ai-video/)</p>
</section>

<section class="visual-track-card" data-accent="persimmon" markdown="1">
<div class="visual-track-card__head">
<span class="visual-track-card__icon" aria-hidden="true"><i class="fas fa-wrench"></i></span>
<div class="visual-track-card__title-wrap" markdown="1">
<p class="visual-track-card__kicker">Track 06 &middot; Verification &amp; CI</p>

### Developer tooling
{: #developer-tooling }

</div>
</div>
<p class="visual-track-card__desc">Release checks, CLI collisions, and cost-guard behavior verified at the source line.</p>

- [MCP for Unity Ships a Drift Check No Workflow Ever Runs](/posts/unity-mcp-release-notes-drift-audit/)
- [MEX on macOS Broke Before Project Memory Even Loaded](/posts/mex-macos-command-collision/)
- [CodeBurn's $15 hard cap denies tools when it could stop Claude](/posts/codeburn-guard-hard-cap-audit/)

<p class="visual-track-card__footer" markdown="1">[Posts tagged CI &rarr;](/tags/ci/)</p>
</section>
</div>

## From projects to technical evidence
{: #from-projects-to-technical-evidence }

<div class="visual-split-feature" data-accent="teal" markdown="1">
<div class="visual-split-feature__media">
<img src="/assets/img/pages/portfolio/portfolio-overview.jpg" alt="Overview montage of Jang Young Jeong's AI products, agent harnesses, multimodal QA pipelines, and game systems" width="1200" height="750" loading="lazy" decoding="async">
</div>
<div class="visual-split-feature__copy" markdown="1">
<p class="visual-split-feature__eyebrow">Systems &rarr; Articles &rarr; Repositories</p>
<h3 class="visual-split-feature__title">Start from something I built instead of a topic label</h3>
<p class="visual-split-feature__body" markdown="1">Use [Portfolio](/projects/) to connect production AI products, public agent tooling, multimodal QA research, and game automation to the articles and repositories that provide the technical trail. The separate [visual portfolio](/portfolio/) provides the full bilingual gallery and career timeline.</p>
<div class="oss-neon-row" aria-label="Public open-source agent tools">
<a class="oss-neon-inline" data-product="jeobts" href="https://github.com/akillness/jeo-bot" target="_blank" rel="noopener noreferrer">JeoBts</a>
<a class="oss-neon-inline" data-product="jeo-code" href="https://github.com/akillness/jeo-code" target="_blank" rel="noopener noreferrer">jeo-code</a>
<a class="oss-neon-inline" data-product="jeopi" href="https://github.com/akillness/jeopi" target="_blank" rel="noopener noreferrer">jeopi</a>
<a class="oss-neon-inline" data-product="jeo-skills" href="https://github.com/akillness/jeo-skills" target="_blank" rel="noopener noreferrer">jeo-skills</a>
<a class="oss-neon-inline" data-product="oh-my-jeo" href="https://github.com/akillness/oh-my-jeo" target="_blank" rel="noopener noreferrer">oh-my-jeo</a>
</div>
<div class="visual-split-feature__actions">
<a class="page-visual-btn page-visual-btn--primary" href="/projects/">Open Portfolio <span aria-hidden="true">&rarr;</span></a>
<a class="page-visual-btn page-visual-btn--secondary" href="/portfolio/">Visual gallery <span aria-hidden="true">&#8599;</span></a>
</div>
</div>
</div>

## By format
{: #by-format }

Different posts do different work. If you prefer one mode over another:

<div class="visual-format-grid" markdown="1">
<article class="visual-format-card" data-accent="persimmon" markdown="1">
<span class="visual-format-card__icon" aria-hidden="true"><i class="fas fa-terminal"></i></span>
<h3 class="visual-format-card__title">Runnable code</h3>
<p class="visual-format-card__desc">Companion <code>.py</code> files you can download and execute; every assertion in the post was produced by running them.</p>
<p class="visual-format-card__examples" markdown="1">[Ouroboros gates](/posts/ouroboros-agent-os-spec-first-loop/) &middot; [Durable execution](/posts/twelve-agent-concepts-durable-execution/)</p>
</article>

<article class="visual-format-card" data-accent="teal" markdown="1">
<span class="visual-format-card__icon" aria-hidden="true"><i class="fas fa-play"></i></span>
<h3 class="visual-format-card__title">Video</h3>
<p class="visual-format-card__desc">Embedded walkthroughs and recorded demos showing real tool behavior instead of static claims.</p>
<p class="visual-format-card__examples" markdown="1">[jeo-code harness](/posts/jeo-code-ai-builder-harness/) &middot; [MoneyPrinterTurbo control plane](/posts/moneyprinterturbo-production-control-plane/) &middot; [AI game development course](/posts/game-development-with-ai-trying/)</p>
</article>

<article class="visual-format-card" data-accent="honey" markdown="1">
<span class="visual-format-card__icon" aria-hidden="true"><i class="fas fa-project-diagram"></i></span>
<h3 class="visual-format-card__title">Diagrams</h3>
<p class="visual-format-card__desc">Architecture, state-machine, and flow diagrams authored directly from verified code boundaries.</p>
<p class="visual-format-card__examples" markdown="1">[LongCat-Video continuation](/posts/longcat-video-stateful-continuation/) &middot; [DeepSeek Harness](/posts/deepseek-harness-everything-is-a-plugin/) &middot; [SQLite game saves](/posts/sqlite-game-save-contract/)</p>
</article>

<article class="visual-format-card" data-accent="teal" markdown="1">
<span class="visual-format-card__icon" aria-hidden="true"><i class="fas fa-book-open"></i></span>
<h3 class="visual-format-card__title">Deep dives</h3>
<p class="visual-format-card__desc">2,500+ words on a single subject, built from primary sources and dated measurements only.</p>
<p class="visual-format-card__examples" markdown="1">[Moli benchmark provenance](/posts/moli-benchmark-provenance-audit/) &middot; [TradingAgents and LibreChat](/posts/tradingagents-librechat-self-hosting-audit/) &middot; [FreeToken](/posts/freetoken-edge-native-moe-serving/)</p>
</article>

<article class="visual-format-card" data-accent="persimmon" markdown="1">
<span class="visual-format-card__icon" aria-hidden="true"><i class="fas fa-microscope"></i></span>
<h3 class="visual-format-card__title">Source audits</h3>
<p class="visual-format-card__desc">One repository, paper, or release read at a pinned commit; what the README claims versus what the code does.</p>
<p class="visual-format-card__examples" markdown="1">[OpenHarness permission order](/posts/openharness-permission-order-audit/) &middot; [HyperFrames determinism](/posts/hyperframes-determinism-audit/) &middot; [Unity MCP drift check](/posts/unity-mcp-release-notes-drift-audit/)</p>
</article>
</div>

## How this blog works
{: #how-this-blog-works }

Six conventions worth knowing before you read:

<div class="visual-principle-grid" markdown="1">
<article class="visual-principle-card" data-accent="persimmon" markdown="1">
<div class="visual-principle-card__head">
<span class="visual-principle-card__num">01</span>
<h3 class="visual-principle-card__title">Primary sources over summaries</h3>
</div>
<p class="visual-principle-card__body">When a post analyses a repository, I read the source, not only the README — and say so when the two disagree.</p>
</article>

<article class="visual-principle-card" data-accent="teal" markdown="1">
<div class="visual-principle-card__head">
<span class="visual-principle-card__num">02</span>
<h3 class="visual-principle-card__title">Code is executed, not illustrated</h3>
</div>
<p class="visual-principle-card__body">Where a post claims code runs, the output shown is real output. Companion files are downloadable so you can check.</p>
</article>

<article class="visual-principle-card" data-accent="honey" markdown="1">
<div class="visual-principle-card__head">
<span class="visual-principle-card__num">03</span>
<h3 class="visual-principle-card__title">Findings are dated</h3>
</div>
<p class="visual-principle-card__body">Star counts, version numbers, and benchmarks are recorded on the date noted. They will drift; the post says when it was true.</p>
</article>

<article class="visual-principle-card" data-accent="persimmon" markdown="1">
<div class="visual-principle-card__head">
<span class="visual-principle-card__num">04</span>
<h3 class="visual-principle-card__title">Mistakes get published too</h3>
</div>
<p class="visual-principle-card__body">Several posts document where my own first calculation was wrong. That is the useful part.</p>
</article>

<article class="visual-principle-card" data-accent="teal" markdown="1">
<div class="visual-principle-card__head">
<span class="visual-principle-card__num">05</span>
<h3 class="visual-principle-card__title">AI assistance is disclosed site-wide</h3>
</div>
<p class="visual-principle-card__body" markdown="1">AI can assist research, drafting, translation, diagrams, and code review. Scheduled audits may publish under standing approval after independent evidence review and automated checks, not per-page human approval. I remain accountable for the editorial rules and corrections. The [editorial method](/about/#editorial-method-and-ai-assistance) explains this boundary; AI output is never evidence by itself.</p>
</article>

<article class="visual-principle-card" data-accent="honey" markdown="1">
<div class="visual-principle-card__head">
<span class="visual-principle-card__num">06</span>
<h3 class="visual-principle-card__title">Historical notes have a separate archive boundary</h3>
</div>
<p class="visual-principle-card__body">Of the 283-note archive restored on 2026-10-12, 48 notes were rebuilt with recorded source checks and remain indexed with original dates retained; the other 235 were withdrawn from search, the sitemap, and advertising, and may return only through a recorded rebuild. Restoration is not a fresh fact-check of every historical claim. New audits keep the evidence-gated standard, and the five existing search-excluded notes remain excluded. Outside this exact restored cohort, notes without sufficient original analysis are removed from search and advertising.</p>
</article>
</div>

## Publishing cadence
{: #publishing-cadence }

Active since 2024, publishing in research and project bursts. Cadence varies with PhD research and independent projects: bursts when a topic opens up, quieter when a project is consuming the week.

<div class="visual-link-tiles" aria-label="Archive navigation">
<a class="visual-link-tile" data-accent="persimmon" href="/archives/">
<span class="visual-link-tile__icon" aria-hidden="true"><i class="fas fa-archive"></i></span>
<strong class="visual-link-tile__label">Full archive by date</strong>
<small class="visual-link-tile__meta">Chronological index &rarr;</small>
</a>
<a class="visual-link-tile" data-accent="teal" href="/categories/">
<span class="visual-link-tile__icon" aria-hidden="true"><i class="fas fa-stream"></i></span>
<strong class="visual-link-tile__label">All categories</strong>
<small class="visual-link-tile__meta">Agents &middot; Research &middot; Tooling</small>
</a>
<a class="visual-link-tile" data-accent="honey" href="/tags/">
<span class="visual-link-tile__icon" aria-hidden="true"><i class="fas fa-tags"></i></span>
<strong class="visual-link-tile__label">All tags</strong>
<small class="visual-link-tile__meta">Topic clusters &rarr;</small>
</a>
<a class="visual-link-tile" data-accent="persimmon" href="/feed.xml">
<span class="visual-link-tile__icon" aria-hidden="true"><i class="fas fa-rss"></i></span>
<strong class="visual-link-tile__label">RSS feed</strong>
<small class="visual-link-tile__meta">Latest 25 indexed posts</small>
</a>
</div>

## Who writes this
{: #who-writes-this }

<div class="visual-author-strip" markdown="1">
<p markdown="1">**Jang Young Jeong** is Head of AI Service Development at MAIS (a Megastudy Education subsidiary, Dec 14, 2026 - Present) and a Ph.D. candidate in Game Engineering at Hongik University, with 8 years of shipped AI work at NCSOFT and Com2uS. He previously worked as an AI Product Developer at Supercent (Dec 2025 - Sep 30, 2026).</p>
<div class="visual-author-strip__actions">
<a class="page-visual-btn page-visual-btn--primary" href="/about/">About <span aria-hidden="true">&rarr;</span></a>
<a class="page-visual-btn page-visual-btn--secondary" href="/contact/">Contact</a>
</div>
</div>

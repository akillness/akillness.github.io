---
title: "The jeo Ecosystem: State Over History — Five Repos That Build Agents Which Don't Forget What Matters"
description: "oh-my-jeo, jeo-code, jeopi, JeoBts, and jeo-skills form one spec-first ecosystem. A deep dive into carrying forward failed-attempt state and evidence instead of bloated chat transcripts."

categories: [AI, Agents]
tags: [jeo-code, oh-my-jeo, jeopi, jeobts, jeo-skills, ContextEngineering, AgentMemory, HarnessEngineering, ReasoningData, VerifierDesign]

date: 2026-06-29 10:00:00 +0900
correction_date: "2027-01-02"
correction_note: "Updated the five-repo ecosystem tour on 2027-01-02 to replace retired jeo-claw with JeoBts v0.0.7 (f24394e), refresh jeo-code to v1.0.30 (4b32c54), jeopi to v16.7.15 (40da1c6), jeo-skills to v2.1.0 (648 skills, 6b91164b), and oh-my-jeo to v1.3.1 (199a627), and align diagrams and artwork with the current repos."
pin: true
math: false
image:
  path: /assets/img/2026-06-29-jeo-ecosystem-context-engineering/oh-my-jeo-ecosystem-hero.png
  alt: "The jeo ecosystem — oh-my-jeo v1.3.1, jeo-code v1.0.30, jeopi v16.7.15, JeoBts v0.0.7, and jeo-skills v2.1.0 (648 skills) arranged around State Over History"

---

## Why Does More Context Sometimes Make an Agent *Worse*?

Eight years shipping AI systems into production games taught me to distrust a very seductive idea: that if an agent just had a **longer memory**, it would perform better. Give it the whole chat log, the whole diff history, every tool call it ever made — surely more signal is more help?

It isn't. What actually predicts whether an agent finishes a task well is not *how much* history it's carrying, but whether it still knows **the state of the work right now**, and whether the lesson from its last failure survived into its next action. A 40,000-token transcript full of dead ends is worse than a 400-token note that says: *"tried X, it failed because Y, don't retry X, next candidate is Z."*

> **Curiosity:** What if the actual unit of agent competence isn't "context window" or "model size," but a small, disciplined *state object* — search conditions, evidence kept, failed attempts, unconfirmed candidates — that survives across turns and tool calls?
{: .prompt-tip }

That question anchors five active repositories under one author, each solving a different slice of the same problem (refreshed **2027-01-02**): **[oh-my-jeo](https://github.com/akillness/oh-my-jeo)** (`v1.3.1`), **[jeo-code](https://github.com/akillness/jeo-code)** (`v1.0.30`), **[jeopi](https://github.com/akillness/jeopi)** (`v16.7.15`), **[JeoBts](https://github.com/akillness/jeoBts)** (`v0.0.7` host + Flutter app `0.0.7+4`), and **[jeo-skills](https://github.com/akillness/jeo-skills)** (`v2.1.0`, 648 skills). The retired `jeo-claw` orchestrator was replaced here by **JeoBts**, which moves the local-first team, policy mirror, and durable state machine into a zero-`unsafe` Rust workspace.

---

## Technical Analysis: Five Repos, One Underlying Bet

Before the tour, here is the bet these five projects share, stated as plainly as I can:

| Belief | What it rules out |
|---|---|
| An agent's next action should come from *current task state*, not a full replay of history | Cramming the whole transcript back into every prompt |
| A failure is only useful if it changes the *next* attempt | Retrying the same dead end because nothing recorded it failed |
| "Done" must be backed by evidence a verifier actually produced | An agent narrating success it never demonstrated |
| Harness quality (state, rules, evidence trail) matters more than swapping in a bigger model | Assuming a bigger LLM alone fixes a broken workflow |
| When judgment is genuinely ambiguous, the *reasons* for a decision must survive, not just the final vote | Collapsing disagreement into a single silent majority answer |

Each repo below picks up a different piece of this.

### 1. oh-my-jeo (`v1.3.1`) — the harness you add *without* replacing your agent

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/oh-my-jeo-hero.png" alt="Hermes agent hero illustration from oh-my-jeo" style="display:block;width:100%;max-width:640px;height:auto;margin:1.25rem auto;border-radius:12px;" />

**[oh-my-jeo](https://github.com/akillness/oh-my-jeo/tree/199a6272b093a332800d3930aed9a6321b484fa2)** (`v1.3.1`, HEAD `199a627`) starts from a realistic premise: most of the time you *cannot* swap out the underlying model. What you *can* change is the layer around it. oh-my-jeo wraps a [Hermes-style chat agent](https://github.com/nousresearch/hermes-agent) with a thin, deterministic contract layer, separating chat continuity and planning from execution handoff (`Codex`, `Claude Code`, `Pi` adapters, or `Hermes`) and shipping `@colbymchenry/codegraph` support.

```text
user says a plain request in chat
  -> oh-my-jeo routes it to the right skill / playbook / profile
  -> the agent explains the next action and the evidence boundary
  -> coding is handed off to the selected runtime only when accepted
```

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/oh-my-jeo-architecture.svg" alt="oh-my-jeo architecture and workflow map" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;" />

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/omj-core-workflows.png" alt="OMJ Core Workflows — Plan and decide, Learn and gather, Create materials and visuals, Delegate coding and ship, Operate and observe" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;border-radius:8px;" />

The `omj` CLI keeps setup, repair, `omj doctor`, `omj hud` liveness checks, and a bounded observation journal together so a plain chat message becomes a **reviewable contract** before code changes happen.

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/oh-my-jeo-spec-pipeline.svg" alt="oh-my-jeo spec pipeline diagram" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;" />

```bash
# Bootstrap Hermes + oh-my-jeo (plan-only by default)
omj hermes install --apply
omj doctor
```

### 2. jeo-code (`v1.0.30`) — the harness engine that treats edits as evidence, not text

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/jeo-code-hero.png" alt="Warm cream jeo-code hero banner with Jeo the coral-red crayfish mascot and pastel helper bots" style="display:block;width:100%;max-width:680px;height:auto;margin:1.25rem auto;border-radius:14px;" />

**[jeo-code](https://github.com/akillness/jeo-code/tree/4b32c54248782326066a54519b893ba6340a8487)** (`jeo` on the CLI, `v1.0.30`) uses content anchors such as `42ab|` for edits. Anchored edits can detect stale content and reject a change; they do not guarantee semantic correctness. Through `v1.0.30` and commit `4b32c54`, it adds:

- **Opt-in `/bots` multi-bot personas** (Orca-independent): isolated sessions, fenced `SOUL.md`/`MEMORY.md`, atomic local group rooms, per-bot MCP (`stdio` or `127.0.0.1` loopback), and a double-gated scheduler backed by persistent bots SQLite state.
- **Default Orca-free `/orch`**: Discord-thread orchestration defaulting to `tmux` → `headless` (`orca` requires explicit opt-in).
- **Turn-by-turn `/route` smart routing & failover** across Anthropic, OpenAI (+Codex), Gemini, Antigravity, Ollama, LM Studio, and custom `jeo provider add` endpoints.
- **Fail-closed `/computer` desktop automation (`v1.0.29`)** with heartbeat supervision and HMAC audit redaction, plus Playwright headless `browser verify`.
- **Compounding `.jeo/skills/<name>.md` lessons** written from stalled turns, plus Phase 1/2 prompt-caching and lazy-loading optimizations.

| Principle | What it means | Why it matters for state-over-history |
|:----------|:--------------|:---------------------------------------|
| **Spec-First** | `deep-interview` Socratic gate before code | Ambiguity gets resolved once, not re-litigated every turn |
| **Reviewed Plans** | `ralplan` critic subagent's `[OKAY]` is persisted and *required* | The plan's reasoning survives as a durable artifact |
| **Gated Execution** | `jeo approve` blocks until you confirm | Human judgment enters where it changes the outcome |
| **Honest Verification** | Suite output provides a global signal | Individual requirements still need relevant evidence |
| **Self-Correcting Loop** | Post-edit hooks (`tsc`/`eslint`/tests) feed diagnostics back in-loop | The lesson from a failed run becomes the very next action |

Built in pure TypeScript on **Bun (≥ 1.3.14)** with zero native dependencies, `jeo` keeps frozen specs, plans, approval gates, and hook diagnostics under `.jeo/` with atomic writes and cross-process run locks.

```bash
jeo                                    # interactive agent in your repo
jeo "refactor auth module + run tests" # one-shot
jeo --tmux                             # isolated tmux session
jeo doctor                             # check config + model connection
```

### 3. jeopi (`v16.7.15`) — the same discipline, welded onto `oh-my-pi`

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/jeopi-hero.png" alt="Warm pastel jeopi hero banner with stitched hooded pi mascot holding a golden checkmark shield alongside Jeo the crayfish" style="display:block;width:100%;max-width:680px;height:auto;margin:1.25rem auto;border-radius:14px;" />

**[jeopi](https://github.com/akillness/jeopi/tree/40da1c67063eb8783fee2de9c7e93064179dc45d)** (`v16.7.15`, `bun install -g jeopi-cli`) forks [can1357/oh-my-pi](https://github.com/can1357/oh-my-pi) (itself a fork of [badlogic/pi-mono](https://github.com/badlogic/pi-mono)) and welds the spec-first `/jeo` spine onto its engine: **40+** providers, **32-way parallel P2P IRC subagent mesh** (`task`, `irc`, `job`) with CoW `pi-iso` clones, outbound **Discord / Slack / Telegram messenger gateway** (no public IP or webhooks, with media delivery), and in-process **`jeopi-natives`** Rust N-API (`ripgrep`, `glob`, `brush`, `ast-grep`).

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/jeopi-workflow.svg" alt="jeopi /jeo spec-first workflow architecture showing interview, frozen seed, read-only plan, critic gate with 3-strike circuit breaker, bounded execution, and verification" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;" />

| Stage | Standing agent | Intended discipline |
|---|---|---|
| Plan → gate | `critic` | Emits `okay` / `iterate` / `reject`; non-`okay` locks `write`/`edit`/`task` with a 3-strike circuit breaker |
| Review | `architect` | Return a verdict with the list of files actually inspected |
| Execute | `task` | Bounded parallel subagents using Hashline content-hash anchors; failed attempts feed lessons forward |

In goal mode, the [evidence tracker](https://github.com/akillness/jeopi/blob/5b7690dc1c10f67923cbb1eccb9be8b9b7cf43f8/packages/coding-agent/src/goals/evidence-gate.ts) orders recorded mutations and verification signals. Its first blocked completion can be followed by an unchanged retry that passes; the separate verifier is conditional and also has a bounce-once override. These are bounded guards, not unconditional proof of correctness, and a new user message can clear the session critic gate.

### 4. JeoBts (`v0.0.7` + Flutter App `0.0.7+4`) — local 8-bot orchestration with Rattle-mirrored rules

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/jeobts-hero.webp" alt="JeoBts hero banner showing Jeo the small red crayfish and seven pastel bot companions in warm cream style" style="display:block;width:100%;max-width:720px;height:auto;margin:1.25rem auto;border-radius:14px;" />

**[JeoBts](https://github.com/akillness/jeoBts/tree/f24394e86a70b06a5a7db2b95f19573e9c90c53c)** (package `jeobts`, CLI `jbs`/`jb`/`jeobts`, data stored locally under `~/.jeobts`, **[installer hub →](/jeobts/)**) replaces the retired `jeo-claw` concept with a **12-crate zero-`unsafe` Rust 2021** host workspace (including `jeo-bot-plugins`) and a **4-platform Flutter companion app** (`0.0.7+4` — Windows `.exe`, macOS `.dmg`, Android `.apk`/`.aab`, iOS TestFlight).

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/jeobts-team.webp" alt="The eight JeoBts bots in a row: Pixel, Nubi, Dalkak, Tok, Jeo on a small podium, Kkom, Jaekkak, and Memo" style="display:block;width:100%;max-width:720px;height:auto;margin:1.25rem auto;border-radius:14px;" />

Host **Jeo** routes multi-part requests across seven specialists — **Nubi** (Research), **Dalkak** (Code), **Kkom** (Review), **Tok** (Comms), **Jaekkak** (Schedule), **Memo** (Notes), and **Pixel** (Design) — with a transparent "How it was done" trace. Six interaction surfaces share one local store (`~/.jeobts/state.db` v18 + bitemporal ontology `kg.db` v2):

1. Browser Web UI (`jbs ui`) with read-only Orca parity **Workspace Inspector**
2. 4-platform native **Flutter app** with offline Demo Mode and `#pair=` pairing
3. **Tailscale QR** phone connect (5-min single-use code, 30-day session)
4. Terminal CLI and **6-view TUI**
5. **Slack & Discord** (polling + signed webhooks; strangers get no tools)
6. OpenAI/Anthropic-compatible local API proxy (`jbs serve`)

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/jeobts-architecture.svg" alt="JeoBts architecture diagram showing six interaction surfaces, twelve zero-unsafe Rust crates, Rattle-mirrored policy rules, and dual SQLite storage" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;" />

| Safety / Policy Layer | Mechanism in `v0.0.7` |
|---|---|
| **Rattle-mirrored policy core** | 13 Rattle specification crates mirror `jeo-bot-policy`: **336 constant checks**, **107 AnTT spec checks**, **25 body-parity checks**, and **36 task FSM transitions**. *Honest boundary:* static parity passes on macOS arm64 via `check-rattle-parity.mjs`; the upstream Rattle/AnTT compiler requires x86-64 Linux + Bazel (`rattleCompilerExecuted: false` on macOS arm64). |
| **L0–L3 Trust Ladder & Undo** | New bots start read-only; file changes wait for explicit approval with delta cards and 1-click Undo receipts (`jbs trust undo --id <receipt_id>`). |
| **Cross-OS Sandbox & CUA** | Sandbox modes (`Off` / `Observe` / `Enforce`) with egress limits; opt-in browser CDP CUA driver is off by default with SSRF filtering and prompt-injection screening. |
| **Pull-only PC Companion Link** | Linked PCs pull work outbound only — no inbound listener opened on remote hosts. |
| **Read-only Workspace Inspector** | Exposes workspace metadata, worktrees, files, diffs, PR, and Orca status while blocking `browser eval/exec/cookie`, `terminal send`, and `plugin test/check/install`. |

```bash
jbs ui          # start local host server & open browser messenger
jbs mobile      # generate 5-min Tailscale QR code for phone pairing
jbs doctor      # inspect AI CLI / API / local model readiness
```

### 5. jeo-skills (`v2.1.0`) — the shared vocabulary of "which tool, which condition"

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/jeo-skills-hero.webp" alt="jeo-skills warm pastel hero banner with Jeo the crayfish and companion bots" style="display:block;width:100%;max-width:680px;height:auto;margin:1.25rem auto;border-radius:14px;" />

**[jeo-skills](https://github.com/akillness/jeo-skills/tree/6b91164b9444560ff8107a2e85fe1298709853dc)** is a catalog of reusable `SKILL.md` instructions. Its [metadata at commit `6b91164b`](https://github.com/akillness/jeo-skills/blob/6b91164b9444560ff8107a2e85fe1298709853dc/.agent-skills/skills.json) (`v2.1.0`) lists **648 skills** across **10 categories**, **18 curated bundles**, and **15 supported runtimes** via a shared `hosts_registry` SSOT.

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/jeo-skills-categories.webp" alt="Ten pastel skill category tiles: Web, Infrastructure, Game, Creative Media, CLI Tools, AI and Agents, Engineering, Research, Business, and Utilities" style="display:block;width:100%;max-width:720px;height:auto;margin:1.25rem auto;border-radius:14px;" />

| Category | Count |
|---|---:|
| `ai-agents` | 114 |
| `web` | 98 |
| `game` | 88 |
| `creative-media` | 73 |
| `business` | 73 |
| `cli-tools` | 61 |
| `infrastructure` | 39 |
| `engineering` | 39 |
| `utilities` | 34 |
| `research` | 29 |
| **Total (`v2.1.0`)** | **648** |

```bash
jeo-skill search "react performance"
jeo-skill install react-best-practices --global --dry-run
jeo-skill usage scan
jeo-skill prune-unused --global
```

The [setup guide](https://github.com/akillness/jeo-skills/blob/6b91164b9444560ff8107a2e85fe1298709853dc/README.md) separates router installation from the full catalog and keeps `second-brain`, OpenSpace, Jev hot-index, and Jevgrep behind explicit opt-out and approval boundaries. Placement alone does not prove host loading or execution.

---

## Walking the Full Loop, End to End

Put the five active repos together and you get one coherent lifecycle, not five unrelated tools:

<img src="/assets/img/2026-06-29-jeo-ecosystem-context-engineering/innovation-lifecycle.svg" alt="The full loop across all five repos — Interview, Plan, Execute, Verify, Evolve — with feedback feeding new ambiguity back into Interview" style="display:block;width:100%;max-width:100%;height:auto;margin:1.25rem auto;border-radius:12px;" />

```bash
# 1. Interview — freeze ambiguity before writing code
jeo                         # or: jeopi + /jeo "add rate-limiting to the API"

# 2. Plan — review with a critic before execution
#    (jeo-code: ralplan · jeopi: plan + critic write-lock)

# 3. Execute — bounded subagents, /bots personas, or JeoBts 8-bot team
jeo "implement the rate limiter per the approved plan"
jbs team run "compare options, draft rollout plan, and prepare review notes"

# 4. Verify — real output and explicit trust boundaries
#    jeo-code/jeopi: test output vs acceptance criteria
#    JeoBts: approval delta card + 1-click Undo receipt + static Rattle parity

# 5. Evolve — carry verified state forward
jeo skills eval <skill>     # review stale project-local lessons in .jeo/skills/
jeo-skill usage scan        # inspect observed skill usage & quarantine unused
```

### Why this matters for reasoning data, not just agent ops

The same discipline that makes an *agent* reliable is the discipline that makes **reasoning training data** trustworthy:

- A problem-answer pair with no record of *how* the answer was reached is like a task marked "done" with no evidence attached.
- Verification output is evidence, not a substitute for checking whether a test addresses each requirement — including accounting for `jeopi`'s bounce-once override and `JeoBts`'s unexecuted Rattle compiler caveat on macOS arm64.
- `jeopi`'s `critic` refusing to soften a blocking gap into `iterate` matches the data-quality principle that a verifier smoothing over failures stops being a verifier.
- `JeoBts`'s bitemporal ontology (`kg.db` v2) and `jeo-code`'s project-local failure lessons separate *observed execution state* from later synthesis so mistakes never vanish silently between sessions.

### Key Takeaways

| Insight | Where it lives | Concrete mechanism |
|---|---|---|
| State beats history | `jeo-code` (`v1.0.30`) | Content-anchored edits (`42ab|`), `.jeo/` atomic state, `/bots` SQLite, compounding `.jeo/skills/` lessons |
| Harness quality matters more than model size alone | `oh-my-jeo` (`v1.3.1`) | Hermes-default wrapper contract layer, `omj hud`, bounded observation journal |
| A softened verdict is a signal, not a courtesy | `jeopi` (`v16.7.15`) | Schema-enforced `okay`/`iterate`/`reject`, write-lock, 3-strike circuit breaker |
| Trust should be progressive and reversible | `JeoBts` (`v0.0.7`) | 12-crate zero-`unsafe` Rust, L0–L3 trust ladder, 1-click Undo, 13-crate Rattle static parity |
| Skill reuse needs lifecycle hygiene | `jeo-skills` (`v2.1.0`) | 648 `SKILL.md` entries, 15-runtime `hosts_registry`, `usage scan` and reversible quarantine |

### New Questions This Raises

- How should cross-runtime telemetry compare `jeo-code` `/bots` personas against `JeoBts` 8-bot delegations on the same acceptance criteria?
- `jeopi`'s `architect` verdict requires listing files inspected; could a similar "show your inspected evidence" check become a standard across MCP tool gateways?
- When a `JeoBts` skill is distilled into `kg.db` v2, what evaluation harness catches stale guidance before it propagates to another bot?

---

## References

**Repositories covered (verified 2027-01-02):**
- [akillness/oh-my-jeo `v1.3.1` (`199a627`)](https://github.com/akillness/oh-my-jeo/tree/199a6272b093a332800d3930aed9a6321b484fa2) — Hermes-default spec-first wrapper orchestration layer
- [akillness/jeo-code `v1.0.30` (`4b32c54`)](https://github.com/akillness/jeo-code/tree/4b32c54248782326066a54519b893ba6340a8487) — Bun CLI coding-agent harness with `/bots`, `/orch`, `/route`, and `/computer`
- [akillness/jeopi `v16.7.15` (`40da1c6`)](https://github.com/akillness/jeopi/tree/40da1c67063eb8783fee2de9c7e93064179dc45d) — `oh-my-pi` fork with critic-gated `/jeo` spine, 32× IRC mesh, and Rust N-API
- [akillness/jeoBts `v0.0.7` (`f24394e`)](https://github.com/akillness/jeoBts/tree/f24394e86a70b06a5a7db2b95f19573e9c90c53c) — 12-crate zero-`unsafe` Rust 8-bot team + 4-platform Flutter app (`0.0.7+4`) · [Installer Hub](/jeobts/)
- [akillness/jeo-skills `v2.1.0` (`6b91164b`)](https://github.com/akillness/jeo-skills/tree/6b91164b9444560ff8107a2e85fe1298709853dc) — 648-skill catalog, router CLI, and usage lifecycle

**Related reading on this blog:**
- [jeo-code Puts Skills and Approval Gates Around Coding Agents](/posts/jeo-code-ai-builder-harness/)
- [JeoBts Product & One-Click Installers](/jeobts/)

**Upstream projects referenced by the ecosystem:**
- [Hermes Agent](https://github.com/nousresearch/hermes-agent) (Nous Research)
- [Pi](https://github.com/badlogic/pi-mono) (Mario Zechner)
- [can1357/oh-my-pi](https://github.com/can1357/oh-my-pi) — `jeopi`'s upstream fork base
- [Ouroboros](https://github.com/Q00/ouroboros) — spec-first control loop (`ooo`)
- [semble](https://github.com/MinishLab/semble) — token-efficient code search

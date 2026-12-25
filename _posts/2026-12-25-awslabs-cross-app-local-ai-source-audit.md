---
title: "How AWS Labs Built cross-app-local-ai for On-Device macOS AI"
description: "Source audit of awslabs/cross-app-local-ai (eeeac12): Gemma 4 llama.cpp, WhisperKit, Kokoro-82M CoreML, actor pipelines, and XPC credential boundaries."
date: 2026-12-25 09:20:00 +0900
lastmod: 2026-12-25 09:20:00 +0900
categories: [AI, Tooling]
tags: [local-ai, macos, gemma-4, whisperkit, kokoro-tts, llama-cpp, swift, aws-labs]
image:
  path: /assets/img/posts/2026-12-25-awslabs-cross-app-local-ai-source-audit/cover.png
  alt: "Editorial architectural visual representing a macOS on-device AI hub routing text, speech-to-text, and text-to-speech across local desktop applications."
mermaid: true
math: false
ads: true
---

## Why Does On-Device macOS AI Need an Actor State Machine and XPC Isolation?

Running a local language model, speech recognizer, and neural voice synthesizer inside a macOS menu bar utility sounds straightforward until the app actually has to touch arbitrary desktop software. Pressing a global hotkey mid-sentence exposes three systems hazards at once: asynchronous clipboard races that clobber user data or paste into the wrong window, small quantized models that stall or balloon prompt budgets, and Apple App Sandbox restrictions that break shell-based credential plugins the moment you offer an optional cloud fallback.

That engineering problem sits at the center of [`awslabs/cross-app-local-ai`](https://github.com/awslabs/cross-app-local-ai) (MIT-licensed; internally named `FastLang` with bundle identifier `com.aws.fastlang`), an Apple Silicon macOS utility that surfaced in local AI community threads such as [this Korean AI Homelab post](https://arca.live/b/aihomelab/193168217). Public summaries emphasize its headline bundle—**Gemma 4 + WhisperKit + Kokoro-82M**—running offline behind global hotkeys. Reading the Swift source directly at pinned commit [`eeeac1222258e4ad37cdb8ebf510b0103fd300cf`](https://github.com/awslabs/cross-app-local-ai/commit/eeeac1222258e4ad37cdb8ebf510b0103fd300cf) (pushed November 9, 2026; inspected December 25, 2026) reveals a much more opinionated architecture—plus several integrity asymmetries and config discrepancies that the README never mentions.

```mermaid
flowchart TD
    HK["HotkeyManager (Option+Space / Cmd+Shift+Z / Cmd+Shift+X)"]
    BA["BackgroundAgent (Swift actor state machine)"]
    MP["MacPlatformService (AXUIElement -> CGEvent Cmd+C / Cmd+V)"]
    AR["AppResolver (bundleId -> browser title -> appName -> generic)"]
    LLM["LlmService (LocalLLMClient llama.cpp Metal | #if BEDROCK_ENABLED)"]
    STT["SttService (WhisperKit via argmax-oss-swift / ANE)"]
    TTS["TtsService (Kokoro-82M CoreML | AVSpeechSynthesizer fallback)"]
    XPC["BedrockCredentialHelper (unsandboxed XPC boundary)"]

    HK --> BA
    BA --> MP
    MP --> AR
    AR --> LLM
    BA --> STT
    BA --> TTS
    LLM -. "Optional cloud mode" .-> XPC
```

*Scope note:* All facts below are **verified** against static reads of commit `eeeac1222258e4ad37cdb8ebf510b0103fd300cf` on December 25, 2026 (`README.md`, `SECURITY.md`, `LICENSE`, `project.yml`, and Swift modules under `Sources/`). No runtime benchmarks, Xcode compilation, or live inference latency measurements were executed on local hardware during this audit.

## Three On-Device Engines Behind Swift Protocols and Hidden Config Defaults

`cross-app-local-ai` hides every AI modality behind a Swift protocol (`LlmProvider`, `SttProvider`, `TtsProvider`), allowing local and optional cloud providers to swap cleanly without rewriting call sites. What stands out in the source is not the protocol pattern itself, but the concrete parameter budgets, dependency pins, and minor mismatches between `README.md` and `project.yml`.

| Capability | Backing Package (`project.yml`) | Curated Models / Tiers | Runtime Defaults & Notable Limits | Verification State in Code |
|---|---|---|---|---|
| **Local LLM** | `LocalLLMClient 0.5.0` (`llama.cpp` + Metal) | `gemma-4-e2b` (3.11 GB, `3000 MB` RAM, score `8.09`); `gemma-4-e4b` (4.98 GB, `4800 MB` RAM, score `8.48`) | `localGpuLayers = 999`, `localContextSize = 4096`, `maxTokens = 1024`, `temperature = 0.7`, `timeoutSeconds = 30` | Commit-pinned HF URLs + full GGUF SHA-256 (`localModelPath` bypasses hash check) |
| **Cloud LLM (optional)** | `aws-sdk-swift 1.6.102` (`#if BEDROCK_ENABLED`) | Default `us.anthropic.claude-sonnet-5-5`, region `us-east-1` | Compiled out unless `BEDROCK_ENABLED` flag is set; resolves creds via XPC | Out of scope for local weights; gated by XPC trust checks |
| **STT (Push-to-Talk)** | `argmax-oss-swift 1.0.0` (WhisperKit / ANE) | 5 tiers: `tiny` (75 MB), `base` (142 MB), `small` (466 MB), `medium` (1.53 GB / 1800 MB RAM), `large-v3` (3.1 GB / 3200 MB RAM) | 39 supported languages per README; WhisperKit manages downloads natively | `revision: nil`; only `small` hashes 3 weight files, others hash `AudioEncoder` only |
| **TTS (Read Aloud)** | `aufklarer/Kokoro-82M-CoreML` (CoreML / ANE) | Single bundled neural voice model (~170 MB weights, e.g., `af_heart`, `am_adam`, `bf_emma`) | Non-autoregressive (~45 ms doc claim), 128-phoneme chunks, 24 kHz `[Float]` PCM, `pred_dur` word timing, `AVSpeechSynthesizer` fallback | Commit-pinned rev `f8ff771e` + `kokoro_5s.mlmodelc/weights/weight.bin` SHA-256 |

Three concrete source-level discoveries jump out from `Config.swift`, `project.yml`, and `KokoroTtsProvider.swift`:

1. **SPM graph resolution dictated the WhisperKit package choice.** Rather than importing `argmaxinc/WhisperKit` directly, `project.yml` depends on the umbrella package `argmax-oss-swift` (`1.0.0`) because importing `WhisperKit` standalone pulls an older `swift-transformers` release that conflicts with `LocalLLMClient 0.5.0`. Both converge cleanly on `swift-transformers 1.3.0`—and `yyjson 0.12.0` plus `swift-transformers` are explicitly re-declared at the top level solely so FastLang's module search path resolves transitive `Hub` imports.
2. **CoreML cold-start latency is masked by background preloading.** In `KokoroTtsProvider.init`, if weights are already cached on disk, the actor immediately kicks off `Task { await self.preloadModel() }`. A source comment explains why: without eager warming, the first `speak()` call stalls **10–30 seconds** while CoreML compiles and loads the model from disk. For synchronized word highlighting, the provider avoids fragile character-length guesses and derives offsets directly from the model's `pred_dur` tensor.
3. **Dormant flags and doc-to-build drift exist in the committed config.** `HotkeyConfig` binds `Option+Space` (overlay), `Cmd+Shift+Z` (push-to-talk), `Cmd+Shift+X` (read aloud), and a fourth shortcut, `aiSearch = "Cmd+Shift+G"`, that is compiled off behind `FeatureFlags.aiSearchEnabled = false`. Similarly, `README.md` lists `macOS 15+` and `Xcode 16+` as prerequisites, whereas `project.yml` sets `deploymentTarget.macOS: "14.0"` and `xcodeVersion: "26.0"`. Both `LlamaCppModels.swift` and the codebase comments also note that `modelRegistry` mirrors an earlier Rust `MODEL_REGISTRY`, hinting at the app's port history.

<figure class="source-image">
  <img src="/assets/img/posts/2026-12-25-awslabs-cross-app-local-ai-source-audit/references/settings-panel.png" alt="FastLang Settings panel showing General, LLM, Speech, Read Aloud, Hotkeys, Prompts, and Memory tabs with overlay font scale and dismissal toggles." width="1163" height="805">
  <figcaption>FastLang Settings window in awslabs/cross-app-local-ai exposing General preferences (auto-capture selection, clipboard restoration, overlay font scale, and dismissal rules) alongside LLM, Speech, Read Aloud, Hotkeys, Prompts, and Memory tabs. Source: Amazon.com, Inc. / AWS Labs (https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/docs/images/settings.png), licensed under MIT (https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/LICENSE), metadata stripped.</figcaption>
</figure>

<figure class="source-image">
  <img src="/assets/img/posts/2026-12-25-awslabs-cross-app-local-ai-source-audit/references/read-aloud-tts.png" alt="FastLang Read Aloud floating overlay panel displaying selected text from TextEdit alongside playback controls and a 1.1x speed slider." width="1280" height="720">
  <figcaption>Read Aloud floating panel in awslabs/cross-app-local-ai showing captured text, play/stop controls, and playback speed slider (set to 1.1x) over TextEdit. Source: Amazon.com, Inc. / AWS Labs (https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/docs/images/tts.png), licensed under MIT (https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/LICENSE), metadata stripped.</figcaption>
</figure>

## Deterministic Actor Orchestration, 4-Tier App Resolution, and Capture-vs-Paste Asymmetry

Many desktop AI wrappers attach async callbacks straight to global hotkey listeners. When a user double-taps a shortcut or switches Spaces mid-generation, the app fires duplicate inference jobs or pastes output into the wrong editor. `cross-app-local-ai` avoids that failure mode by centralizing flow control inside `BackgroundAgent`, a Swift `actor` in `Sources/App/BackgroundAgent.swift`.

Every invocation progresses serially through a strict state machine: `idle → contextCapture → awaitingPrompt → generating → awaitingAction → injecting → idle`. Crucially, `onHotkeyPressed()` refuses to transition unless `state` is `.idle`, turning accidental double-taps into harmless no-ops. Likewise, `onContextCaptured` and `handleUIMessage` guard every case against the expected state and carry `originalApp: AppContext` inside the enum payload itself—ensuring the accepted rewrite targets the window that triggered the shortcut, not whatever window happens to have focus two seconds later.

To tailor prompts automatically without maintaining brittle per-app plugins, `AppResolver.swift` applies a deterministic four-tier lookup order:

1. **Exact `bundleId` match** (fastest path for native apps like Outlook, VS Code, or Slack desktop).
2. **Browser detection + case-insensitive `windowTitle` substring match** (distinguishing browser-hosted Gmail, Slack, or Docs tabs from generic browsing).
3. **Exact `appName` match** (fallback when bundle IDs are absent or renamed).
4. **Normalized `appName` mapped to `.generic`**.

On the macOS platform edge, `MacPlatformService.swift` reveals an interesting **capture-vs-injection asymmetry**. Selection *capture* uses a clean two-tier strategy: query `AXUIElement` first (fast and completely clipboard-neutral), and fall back to simulated `CGEvent` `Cmd+C` polling (bounded by `defaultClipboardPollMaxMs = 500` ms) only when an app refuses to expose selected text through Accessibility APIs. Text *injection*, by contrast, takes a single path: reactivate the saved target PID via `NSRunningApplication.activate()` (falling back to AppleScript if activation returns false), then simulate `CGEvent` `Cmd+V`. That keeps injection predictable across Electron and web editors where `AXUIElement` writes frequently fail silently, at the cost of relying on the `restoreClipboard` toggle to protect whatever the user copied earlier.

Long selections go through `TextMapReduce.swift`, a pure, dependency-free chunker deliberately decoupled from `LlmService` so tests run without models, clocks, or network access. It exposes two folds over the same token-budgeted splitter:

- **Lossless `map`** for rewriting, where every chunk is transformed and kept so no paragraph disappears silently.
- **Iterative `mapReduce`** for summarizing (`minReduceDepth = 4`), rejoining partial summaries with `\n\n` until one output fits the budget.

Notably, `TextMapReduce` guards against a classic 2B–4B quantized LLM pathology: models that paraphrase instead of compressing. If a reduce pass emits at least as much text as it received, it throws `TextMapReduceError.reductionStalled(depth:)` rather than spinning through endless inference cycles; if compression stays positive but still exceeds budget after hitting the depth ceiling, it throws `TextMapReduceError.depthExhausted(depth:)`.

<figure class="source-image">
  <img src="/assets/img/posts/2026-12-25-awslabs-cross-app-local-ai-source-audit/references/text-editing-overlay.png" alt="FastLang Rewrite floating overlay above TextEdit displaying selected text, Document context badge, quick-prompt chips, and Explain or Rewrite actions." width="1280" height="720">
  <figcaption>Text refinement overlay in awslabs/cross-app-local-ai capturing selected text from TextEdit, identifying the context as Document, and exposing one-click quick-prompt chips before generation. Source: Amazon.com, Inc. / AWS Labs (https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/docs/images/text_editing_1.png), licensed under MIT (https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/LICENSE), metadata stripped.</figcaption>
</figure>

<figure class="source-image">
  <img src="/assets/img/posts/2026-12-25-awslabs-cross-app-local-ai-source-audit/references/text-editing-replace.png" alt="FastLang Review overlay showing the generated text candidate with Reject, Refine, and Insert buttons above the source TextEdit selection." width="1280" height="720">
  <figcaption>Review stage of the awslabs/cross-app-local-ai overlay after generation, letting the user explicitly reject, refine, or insert the output back into the originating TextEdit process. Source: Amazon.com, Inc. / AWS Labs (https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/docs/images/text_editing_2.png), licensed under MIT (https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/LICENSE), metadata stripped.</figcaption>
</figure>

## Why Per-App Adaptive Memory Replaced Structured JSON with a 1,500-Character Prose Blob

One of the sharpest pragmatic engineering lessons in the repository sits in `Sources/App/AppPreferences.swift`. Older builds tried to maintain structured JSON per-app memory (`summary` plus an `insights: [LegacyInsight]` array with individual items). The current `Codable` decoder migrates those legacy keys forward once and immediately drops them on the next save.

In their place, `AppPreference` splits memory into two strict channels:

- **`learnedText`**: a plain 3–5 sentence prose summary generated by the model, injected verbatim into future prompts, refreshed after `stalenessThresholdSeconds = 86400` (24 hours), and hard-truncated at `maxLearnedTextLength = 1500` characters so a chatty model cannot eat the 4,096-token local context window.
- **`userRules: [String]`**: explicit rules written by the user, rendered as a numbered list that the background extractor never edits and that take precedence over inferred prose.

For teams building with 2B–4B parameter local models, this simplification hits an important truth: **schema parsing adds fragility without necessarily improving steerability**. Replacing per-item JSON toggles with a hard-capped prose block eliminates malformed-JSON extraction failures while keeping explicit human rules isolated and auditable—a pattern that contrasts sharply with larger multi-agent frameworks where complex orchestration relies on frontier-class structured outputs (see our [Anthropic 20-article AI agent engineering synthesis](/posts/anthropic-20-paper-ai-agent-engineering-textbook/)).

## Model Integrity Verification Asymmetry and SPM Supply-Chain Controls

`ModelIntegrityVerifier.swift` implements a clean Swift `actor` that streams multi-gigabyte model weights in 1 MiB (`1_048_576`-byte) chunks through `CryptoKit` SHA-256 and caches verified results per URL for the app session. That avoids loading a 5 GB GGUF into RAM just to check its digest. Yet comparing `LlamaCppModels.swift` and `ModelIntegrityHashes.swift` exposes an uneven verification posture across the three modalities:

| Model Family | Download Source Pinned to Commit? | Weight Files Verified by SHA-256 | Audit Finding |
|---|---|---|---|
| **Gemma 4 E2B / E4B GGUF** | Yes (`739965d73654`, `0720adb23527`) | Full `.gguf` binary | Strongest verification; `localModelPath` custom override intentionally skips registry checks |
| **Kokoro-82M CoreML** | Yes (`f8ff771e4cab`) | `kokoro_5s.mlmodelc/weights/weight.bin` | Pinned revision; verifies primary weight file only (not ancillary JSON/config files) |
| **WhisperKit (`small`)** | No (`revision: nil`) | `AudioEncoder`, `MelSpectrogram`, `TextDecoder` `weight.bin` | Unpinned upstream repo; best multi-component hash coverage in WhisperKit |
| **WhisperKit (`tiny`, `base`, `medium`, `large-v3`)** | No (`revision: nil`) | `AudioEncoder.mlmodelc/weights/weight.bin` **only** | `MelSpectrogram` and `TextDecoder` weights are unverified in `ModelIntegrityHashes.swift` |

A second subtle detail appears in `WhisperKitModels.swift`: its `downloadUrl` entries still point to `https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-*.bin` purely for Settings UI size/label display, because WhisperKit downloads CoreML bundles natively rather than `.bin` whisper.cpp files. Anyone auditing network egress from `WhisperKitModels.swift` alone would misread the actual runtime download source.

On the Swift Package Manager side, however, `project.yml` is unusually disciplined. Every direct package is locked with `exactVersion`, `Package.resolved` is committed to pin transitive commit SHAs, and the repository explicitly overrides three transitive SwiftNIO packages to security-patch floors (`swift-nio >= 2.100.0` for CVE-2026-28970, CVE-2026-28980, and CVE-2026-43671; `swift-nio-http2 >= 1.44.0` for CVE-2026-28898; and `swift-nio-extras >= 1.34.1` for CVE-2026-28975).

## Sandboxing Amazon Bedrock via XPC and the macOS TCC Ad-Hoc Signing Trap

Because the default build keeps macOS App Sandbox enabled, the main process cannot spawn arbitrary AWS `credential_process` binaries. Instead of dropping App Sandbox globally—a mistake that would expose an Accessibility-privileged process to shell execution—the project moves credential lookup into a dedicated unsandboxed XPC helper (`BedrockCredentialHelper`) behind a typed `fetchCredentials(profile:reply:)` interface.

`SECURITY.md` stands out for documenting **both** its mitigations and its three residual trust limits explicitly:

- **Implemented mitigations:** SSH-style ownership and group/other-write permission checks on both `~/.aws/config` and `~/.aws/credentials`, plus a **45-second timeout** across both the hardened `credential_process` subprocess wrapper and the AWS SDK's `ProfileAWSCredentialIdentityResolver`.
- **Openly documented limitations:** (1) `FileManager.attributesOfItem` follows symlinks rather than rejecting symlinked config files; (2) if a requested profile delegates via `source_profile` to a *second* profile containing `credential_process`, only the top-level profile receives the hardened exec path; and (3) trust checks do not cover indirect files referenced by a profile (`sso_session`, `web_identity_token_file`, or `~/.aws/sso/cache/`).

For engineers building from source, the most useful operational warning sits in `README.md` and `Local.xcconfig`: **ad-hoc Debug signing breaks macOS TCC persistence**. Because ad-hoc signing generates a fresh code directory hash on every rebuild, macOS treats the new binary as a brand-new application and strips Accessibility and Microphone grants after every compile. The repo wires a clean gitignored override (`Local.private.xcconfig`) accepting `CODE_SIGN_STYLE = Manual` and the 40-character SHA-1 hash of a personal `Apple Development` certificate—explicitly advising against name + `DEVELOPMENT_TEAM` signing, which trips team-membership errors for personal certificates. That pragmatic separation mirrors the broader containment thinking we examined in [Kata Containers microVM boundaries](/posts/kata-containers-qemu-cloud-hypervisor-audit/) and [smolagents AST execution sandboxes](/posts/smolagents-codeagent-ast-sandbox-architecture/).

## Key Takeaways

- **Use an actor state machine before wrapping desktop automation.** `BackgroundAgent` prevents double-hotkey races and binds `originalApp` inside state payloads so slow local inference never injects text into the wrong window.
- **Right-size memory formats to your model tier.** Dropping structured JSON in favor of a hard-capped `1,500`-character prose blob (`learnedText`) alongside immutable `userRules` eliminates extraction brittleness on 2B–4B local models.
- **Tighten verification evenly across modalities.** While Gemma 4 GGUFs and Kokoro-82M pin Hugging Face revisions, four of five WhisperKit entries leave `revision: nil` and verify only `AudioEncoder.mlmodelc/weights/weight.bin`.
- **Keep optional cloud credentials outside the Accessibility-privileged process.** Splitting `BedrockCredentialHelper` over XPC preserves App Sandbox on the UI/Accessibility host, even with three clearly documented symlink and nested-profile boundaries.
- **Pin local Debug signing via SHA-1 immediately.** Anyone compiling `cross-app-local-ai` locally should create `Local.private.xcconfig` before the first rebuild to avoid repeatedly re-granting macOS Accessibility and Microphone permissions.

## Open Questions

1. **Full WhisperKit bundle integrity:** Will `ModelIntegrityHashes.swift` pin explicit Hugging Face revisions and extend SHA-256 checks to `MelSpectrogram` and `TextDecoder` across `tiny`, `base`, `medium`, and `large-v3`—matching `openai_whisper-small`?
2. **Multilingual TTS coverage beyond Kokoro's phonemizers:** `Sources/Models/KokoroTTS/` ships dedicated `Latin`, `Japanese`, `Chinese`, and `Hindi` phonemizers, while Korean is absent from that directory. How gracefully does Read Aloud switch to `AVSpeechSynthesizer` when fed mixed Korean-English technical prose?
3. **AXUIElement write path vs. clipboard mutation:** Would adding an opt-in Accessibility direct-value replacement tier before `CGEvent` `Cmd+V` reduce clipboard clobbering risk in native AppKit editors (TextEdit, Notes, Xcode) without breaking Electron apps?

## References

### Primary Source (Inspected 2026-12-25 at Pinned Commit `eeeac1222258e4ad37cdb8ebf510b0103fd300cf`)

- [awslabs/cross-app-local-ai (MIT License)](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/LICENSE) — Repository root & license.
- [README.md](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/README.md) — Architecture overview, XcodeGen build instructions, and TCC ad-hoc signing guide.
- [SECURITY.md](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/SECURITY.md) — XPC `BedrockCredentialHelper` mitigations, residual limitations, and SPM supply-chain posture.
- [project.yml](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/project.yml) — Exact SPM dependency pins, `argmax-oss-swift` constraint, SwiftNIO CVE floors, and deployment target.
- [Sources/App/BackgroundAgent.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/App/BackgroundAgent.swift) — Actor-based deterministic state machine.
- [Sources/App/AppResolver.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/App/AppResolver.swift) — Four-tier app identity resolution.
- [Sources/App/AppPreferences.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/App/AppPreferences.swift) — 1,500-char prose memory and legacy JSON migration.
- [Sources/App/Config.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/App/Config.swift) — Defaults, `FeatureFlags`, `HotkeyConfig`, and `#if BEDROCK_ENABLED` gating.
- [Sources/Platform/MacPlatformService.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/Platform/MacPlatformService.swift) — `AXUIElement` / `CGEvent` capture and paste injection.
- [Sources/Core/TextMapReduce.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/Core/TextMapReduce.swift) — Pure-function chunker with `depthExhausted` and `reductionStalled` errors.
- [Sources/Core/Security/ModelIntegrityVerifier.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/Core/Security/ModelIntegrityVerifier.swift) and [ModelIntegrityHashes.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/Core/Security/ModelIntegrityHashes.swift) — Streaming 1 MiB SHA-256 verification and per-model hash coverage.
- [Sources/Providers/LlamaCpp/LlamaCppModels.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/Providers/LlamaCpp/LlamaCppModels.swift), [WhisperKitModels.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/Providers/WhisperKit/WhisperKitModels.swift), and [KokoroTtsProvider.swift](https://github.com/awslabs/cross-app-local-ai/blob/eeeac1222258e4ad37cdb8ebf510b0103fd300cf/Sources/Providers/Kokoro/KokoroTtsProvider.swift) — Local model registries and CoreML runtime behavior.

### Community Context (Discovery Pointer, Not Used as Source Proof)

- [Arca.live AI Homelab Thread #193168217](https://arca.live/b/aihomelab/193168217?p=1) — Initial discovery pointer (body inaccessible via automated HTTP due to Cloudflare challenge; verified against upstream repository source above).

### Related Engineering Audits

- [Anthropic's 20-Article AI Agent Engineering Textbook: Full Map](/posts/anthropic-20-paper-ai-agent-engineering-textbook/)
- [Kata Containers Source Audit: Cloud-Hypervisor MicroVMs](/posts/kata-containers-qemu-cloud-hypervisor-audit/)
- [Smolagents Audit: CodeAgent AST Execution & Sandbox Limits](/posts/smolagents-codeagent-ast-sandbox-architecture/)

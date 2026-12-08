---
layout: page
title: Editorial Policy
description: Evidence-gated source verification, AI-assistance disclosure, corrections process, and commercial boundaries for Fodev JEO.
permalink: /editorial-policy/
nav: false
sitemap: true
ads: false
mermaid: false
---

**Last updated:** 2026-12-08

This page documents the editorial standards, AI-assistance disclosures, source-verification rules, and correction process governing articles published on `akillness.github.io` (Fodev JEO).

## Accountability and Scope

All articles on this site are published under the editorial accountability of **Jang Young Jeong** (Fodev JEO), an AI product engineer based in South Korea. Posts reflect independent technical analysis rather than the views of any current or former employer.

For background on the author and the site's publishing history, see [About & Editorial Method](/about/#editorial-method-and-ai-assistance).

## Evidence-Gated Source Verification

Every technical source audit and long-form engineering article adheres to explicit verification rules:

1. **Pinned Primary Sources:** Technical claims about open-source frameworks, benchmarks, papers, or APIs must reference primary documentation, pinned Git commits, tagged releases, or immutable arXiv versions with explicit access dates.
2. **Scoped Measurements:** Benchmark figures, latency numbers, and throughput comparisons are reported alongside the exact evaluation configuration, sample size, and hardware or model conditions from the cited source—never generalized as universal performance guarantees.
3. **Executable Separation:** Where code snippets or checks are executed locally, the scope of what ran (and what remained static inspection) is stated explicitly.
4. **Minimum Depth Boundary:** Short reference notes without sufficient original analysis (below the configured 800-word threshold, aside from the bounded historical archive exception documented on the About page) are withheld from search (`noindex, follow`), excluded from `sitemap.xml` and `/feed.xml`, and never display ads.

## AI-Assistance Disclosure

AI tools are used to assist research synthesis, drafting, editing, diagram generation, and code review across this site. **AI output is never treated as primary evidence.**

- Claims, file paths, symbol names, and metrics must trace back to inspected primary sources or runnable checks.
- Scheduled source audits publish only after passing automated editorial boundary verification and evidence checks under our standing policy.
- Original explanatory illustrations generated programmatically or with AI tools are labeled as non-evidence diagrams rather than screenshots of live systems.

## Corrections and Archive Maintenance

Fast-moving AI frameworks and APIs change frequently. When an error, stale claim, or missing attribution is identified:

- Material corrections carry a dated correction banner at the top of the article describing the exact scope of what changed.
- Readers, maintainers, or rights holders can report inaccuracies, broken attributions, or removal requests through the [Contact](/contact/) page or directly via [email](mailto:akillness38@gmail.com).
- Articles that no longer meet the verification standard are rebuilt against pinned primary sources or withdrawn from search and advertising together.

## Commercial and Policy Boundaries

- Eligible long-form articles may display Google AdSense units; `noindex` pages, short notes, archive hubs, `/404.html`, and policy pages (including this page) load no advertising slots.
- Content is never sponsored unless explicitly disclosed in the article.
- For licensing and liability terms, see [Terms of Use](/terms/). For analytics, cookie controls, and third-party data practices, see [Privacy Policy](/privacy/).

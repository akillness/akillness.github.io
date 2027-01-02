---
layout: page
title: JeoBts
icon: fas fa-robot
order: 0
permalink: /jeobts/
hide_panel: true
description: JeoBts product overview and one-click installers for Windows (.exe), macOS (.dmg & TestFlight), iOS (TestFlight), Android (.apk), and local Host Server (jbs CLI).
mermaid: false
ads: false
---

{% assign jb = site.data.jeobts %}
{% assign jb_ver = site.data.jeobts.syncedAt | default: '20270102-3' | url_encode %}
{% assign host = jb.host %}
{% assign app = jb.app %}
{% assign h_assets = host.assets %}
{% assign a_assets = app.assets %}
{% assign apple = app.apple %}
{% assign host_date = host.publishedAt | slice: 0, 10 %}
{% assign app_date = app.publishedAt | slice: 0, 10 %}
{% assign sync_date = jb.syncedAt | slice: 0, 10 %}
{% assign npm_pkg = host.npmPackage | default: 'jeobts' %}
{% assign tf_href = apple.publicBetaUrl | default: '' %}
{% if tf_href == '' %}{% assign tf_href = apple.testFlightAppUrl %}{% endif %}

<div class="jb-page">
<section class="jb-hero" aria-labelledby="jb-title">
<div class="jb-hero-util">
<p class="jb-eyebrow" data-i18n="eyebrow">LOCAL SUPERAGENT ORCHESTRATOR · RUST + FLUTTER</p>
<div class="jb-lang" role="group" aria-label="Language switcher">
<button type="button" class="jb-lang-btn is-active" data-lang="en" aria-pressed="true">EN</button>
<button type="button" class="jb-lang-btn" data-lang="ko" aria-pressed="false">KO</button>
</div>
</div>
<div class="jb-hero-grid">
<div class="jb-hero-left">
<div class="jb-brand">
<img class="jb-app-icon" src="/assets/img/jeobts/app-icon.png" alt="JeoBts app icon" width="512" height="512" fetchpriority="high">
<div class="jb-brand-copy">
<h2 id="jb-title" class="jb-hero-title">JeoBts</h2>
<p class="jb-tagline" data-i18n="tagline">A team of AI bots that runs on your own computer. One-click installers for Windows, macOS, iOS, Android, and your local jbs host server.</p>
</div>
</div>
<div class="jb-meta-strip" aria-label="Current release metadata">
<span class="jb-pill"><span data-i18n="meta_host_label">Host</span> <strong data-jb-version="host">v{{ host.version }}</strong>{% if host_date != '' %} · <span data-jb-date="host">{{ host_date }}</span>{% endif %}</span>
<span class="jb-pill"><span data-i18n="meta_app_label">App</span> <strong data-jb-version="app">v{{ app.pubspecVersion | default: app.version }}</strong>{% if app_date != '' %} · <span data-jb-date="app">{{ app_date }}</span>{% endif %}</span>
<span class="jb-pill"><span data-i18n="meta_license_label">License</span> <strong>MIT</strong></span>
<span class="jb-pill jb-pill--sync" data-jb-sync-pill><span class="jb-dot" aria-hidden="true"></span><span data-jb-sync-status data-i18n="sync_ssr">Static snapshot</span>{% if sync_date != '' %} · <span data-jb-date="synced">{{ sync_date }}</span>{% endif %}</span>
<button type="button" class="jb-refresh-btn" data-jb-refresh aria-label="Refresh release metadata">
<i class="fas fa-rotate" aria-hidden="true"></i>
<span data-i18n="refresh_btn">Refresh</span>
</button>
</div>
<div class="jb-primary-cta" aria-live="polite">
<div class="jb-primary-cta__copy">
<p class="jb-primary-cta__eyebrow" data-jb-primary-eyebrow>ONE-CLICK INSTALLER</p>
<p class="jb-primary-cta__title" data-jb-primary-title>JeoBts Native App &amp; Host Server</p>
<p class="jb-primary-cta__note" data-jb-primary-note>Choose the installer matching your operating system below.</p>
</div>
<div class="jb-primary-cta__actions">
<a class="jb-btn jb-btn--primary jb-btn--hero" data-jb-primary-btn href="{{ a_assets.macosDmg.url }}" rel="noopener noreferrer"><i class="fab fa-apple" data-jb-primary-icon aria-hidden="true"></i><span data-jb-primary-btn-text>Download macOS .dmg</span></a>
<a class="jb-btn jb-btn--ghost" href="#native-apps" data-i18n="other_platforms">All platforms ↓</a>
</div>
</div>
<nav class="jb-jump" aria-label="On this page">
<a href="#native-apps" data-i18n="jump_apps">Native Apps</a>
<a href="#host-server" data-i18n="jump_host">Host Server (jbs)</a>
<a href="#architecture" data-i18n="jump_arch">Architecture</a>
<a href="#versions-checksums" data-i18n="jump_checksums">Versions &amp; Checksums</a>
<a href="{{ host.releaseUrl }}" data-jb-href="host.release" target="_blank" rel="noopener noreferrer" data-i18n="jump_releases">GitHub Releases ↗</a>
</nav>
</div>
<div class="jb-hero-right">
<figure class="jb-preview">
<img src="/assets/img/jeobts/ui-app-4platform.gif" alt="JeoBts 4-platform native Flutter app running across macOS, iOS, Windows, and Android layouts" width="1280" height="760">
<figcaption data-i18n="preview_caption">JeoBts 4-platform native Flutter app with Mobile-Resolution Linked Mode, offline Demo Mode, and jeobts://pair QR linking.</figcaption>
</figure>
</div>
</div>
</section>

<section id="native-apps" class="jb-section" aria-labelledby="jb-apps-heading">
<div class="jb-section-head">
<p class="jb-section-kicker" data-i18n="apps_kicker">SECTION 01 · NATIVE CLIENT</p>
<h2 id="jb-apps-heading" data-i18n="apps_title">Desktop &amp; Mobile Native App</h2>
<p data-i18n="apps_desc">Install the Flutter companion app directly on your device. Pair mobile with macOS/Windows over LAN or Tailscale via jeobts://pair QR, and toggle Mobile-Resolution Linked Mode on desktop (393×852, 375×667, 430×932, 360×800, 412×915).</p>
</div>
<div class="jb-grid">
<article class="jb-card" data-jb-card="windows">
<span class="jb-card__rec-badge" data-i18n="rec_badge">Recommended for your OS</span>
<div class="jb-card__head">
<span class="jb-card__icon" aria-hidden="true"><i class="fab fa-windows"></i></span>
<div>
<h3>Windows</h3>
<span class="jb-card__sub" data-i18n="win_app_sub">Win 10/11 · x64 Setup</span>
</div>
</div>
<p class="jb-card__desc" data-i18n="win_app_desc">Direct installer (.exe) with Start Menu shortcut and clean uninstall — no zip required.</p>
<div class="jb-card__meta">
<span class="jb-chip">{{ a_assets.windowsExe.name }}</span>
<span class="jb-chip" data-jb-size="app.windowsExe">{% if a_assets.windowsExe.sizeLabel != '' %}{{ a_assets.windowsExe.sizeLabel }}{% else %}app-latest{% endif %}</span>
</div>
<div class="jb-card__actions">
<a class="jb-btn jb-btn--primary" data-jb-href="app.windowsExe" href="{{ a_assets.windowsExe.url }}" rel="noopener noreferrer"><i class="fas fa-download" aria-hidden="true"></i><span data-i18n="win_app_btn">Download .exe</span></a>
</div>
<p class="jb-card__note" data-i18n="win_app_note">SmartScreen: More info → Run anyway.</p>
</article>

<article class="jb-card" data-jb-card="macos">
<span class="jb-card__rec-badge" data-i18n="rec_badge">Recommended for your OS</span>
<div class="jb-card__head">
<span class="jb-card__icon" aria-hidden="true"><i class="fab fa-apple"></i></span>
<div>
<h3>macOS</h3>
<span class="jb-card__sub" data-i18n="mac_app_sub">macOS {{ apple.minMacos | default: '13.0' }}+ · DMG / TestFlight</span>
</div>
</div>
<p class="jb-card__desc" data-i18n="mac_app_desc">Drag-and-drop disk image (.dmg) or signed beta updates via Apple TestFlight.</p>
<div class="jb-card__meta">
<span class="jb-chip">{{ a_assets.macosDmg.name }}</span>
<span class="jb-chip" data-jb-size="app.macosDmg">{% if a_assets.macosDmg.sizeLabel != '' %}{{ a_assets.macosDmg.sizeLabel }}{% else %}app-latest{% endif %}</span>
</div>
<div class="jb-card__actions">
<a class="jb-btn jb-btn--primary" data-jb-href="app.macosDmg" href="{{ a_assets.macosDmg.url }}" rel="noopener noreferrer"><i class="fas fa-download" aria-hidden="true"></i><span data-i18n="mac_app_btn">Download .dmg</span></a>
<a class="jb-btn jb-btn--secondary" data-jb-href="app.apple.testFlight" href="{{ tf_href }}" target="_blank" rel="noopener noreferrer"><i class="fas fa-plane" aria-hidden="true"></i><span data-i18n="mac_tf_btn">TestFlight Beta</span></a>
</div>
<p class="jb-card__note" data-i18n="mac_app_note">Gatekeeper: Privacy &amp; Security → Open Anyway.</p>
</article>

<article class="jb-card" data-jb-card="android">
<span class="jb-card__rec-badge" data-i18n="rec_badge">Recommended for your OS</span>
<div class="jb-card__head">
<span class="jb-card__icon" aria-hidden="true"><i class="fab fa-android"></i></span>
<div>
<h3>Android</h3>
<span class="jb-card__sub" data-i18n="android_app_sub">Android · APK &amp; Play AAB</span>
</div>
</div>
<p class="jb-card__desc" data-i18n="android_app_desc">Standalone sideload APK for phones and tablets, plus AAB bundle for Google Play.</p>
<div class="jb-card__meta">
<span class="jb-chip">{{ a_assets.androidApk.name }}</span>
<span class="jb-chip" data-jb-size="app.androidApk">{% if a_assets.androidApk.sizeLabel != '' %}{{ a_assets.androidApk.sizeLabel }}{% else %}app-latest{% endif %}</span>
</div>
<div class="jb-card__actions">
<a class="jb-btn jb-btn--primary" data-jb-href="app.androidApk" href="{{ a_assets.androidApk.url }}" rel="noopener noreferrer"><i class="fas fa-download" aria-hidden="true"></i><span data-i18n="android_apk_btn">Download .apk</span></a>
<a class="jb-btn jb-btn--ghost" data-jb-href="app.androidAab" href="{{ a_assets.androidAab.url }}" rel="noopener noreferrer"><i class="fas fa-box-open" aria-hidden="true"></i><span data-i18n="android_aab_btn">AAB Bundle</span></a>
</div>
<p class="jb-card__note" data-i18n="android_app_note">Allow "Install unknown apps" once for APK.</p>
</article>

<article class="jb-card" data-jb-card="ios">
<span class="jb-card__rec-badge" data-i18n="rec_badge">Recommended for your OS</span>
<div class="jb-card__head">
<span class="jb-card__icon" aria-hidden="true"><i class="fab fa-app-store-ios"></i></span>
<div>
<h3>iOS / iPadOS</h3>
<span class="jb-card__sub" data-i18n="ios_app_sub">iOS {{ apple.minIos | default: '15.0' }}+ · TestFlight</span>
</div>
</div>
<p class="jb-card__desc" data-i18n="ios_app_desc">Signed iOS build on Apple TestFlight ({{ apple.bundleId }}). Ask if no public link is open.</p>
<div class="jb-card__meta">
<span class="jb-chip">{{ apple.bundleId }}</span>
<span class="jb-chip">TestFlight</span>
</div>
<div class="jb-card__actions">
<a class="jb-btn jb-btn--primary" data-jb-href="app.apple.testFlight" href="{{ tf_href }}" target="_blank" rel="noopener noreferrer"><i class="fab fa-app-store-ios" aria-hidden="true"></i><span data-jb-ios-label data-i18n="{% if apple.publicBetaUrl != '' %}ios_public_beta_btn{% else %}ios_tf_btn{% endif %}">{% if apple.publicBetaUrl != '' %}Join Public Beta{% else %}Get TestFlight{% endif %}</span></a>
<a class="jb-btn jb-btn--secondary" href="{{ apple.requestInviteUrl }}" rel="noopener noreferrer"><i class="fas fa-envelope" aria-hidden="true"></i><span data-i18n="ios_invite_btn">Request Invite</span></a>
</div>
<p class="jb-card__note" data-i18n="ios_app_note">TestFlight: no personal invites posted here.</p>
</article>
</div>
</section>

<section id="host-server" class="jb-section" aria-labelledby="jb-host-heading">
<div class="jb-section-head">
<p class="jb-section-kicker" data-i18n="host_kicker">SECTION 02 · LOCAL ORCHESTRATOR</p>
<h2 id="jb-host-heading" data-i18n="host_title">Host Server (jbs CLI &amp; Web UI)</h2>
<p data-i18n="host_desc">Run the zero-unsafe Rust host server on your computer to orchestrate bots, store state.db and kg.db locally under ~/.jeobts, and serve Web UI, TUI, channels, and native apps.</p>
</div>
<div class="jb-host-grid">
<article class="jb-card">
<div class="jb-card__head">
<span class="jb-card__icon" aria-hidden="true"><i class="fab fa-windows"></i></span>
<div>
<h3>Windows Host</h3>
<span class="jb-card__sub" data-i18n="host_win_sub">Windows x64 &amp; ARM64</span>
</div>
</div>
<p class="jb-card__desc" data-i18n="host_win_desc">One-click setup installer providing jbs, jb, and jeobts commands.</p>
<div class="jb-card__meta">
<span class="jb-chip">{{ h_assets.windowsExe.name }}</span>
<span class="jb-chip" data-jb-size="host.windowsExe">{{ h_assets.windowsExe.sizeLabel }}</span>
</div>
<div class="jb-card__actions">
<a class="jb-btn jb-btn--primary jb-btn--sm" data-jb-href="host.windowsExe" href="{{ h_assets.windowsExe.url }}" rel="noopener noreferrer"><i class="fas fa-download" aria-hidden="true"></i><span data-i18n="host_win_btn">Host Setup .exe</span></a>
</div>
</article>

<article class="jb-card">
<div class="jb-card__head">
<span class="jb-card__icon" aria-hidden="true"><i class="fab fa-apple"></i></span>
<div>
<h3>macOS Host</h3>
<span class="jb-card__sub" data-i18n="host_mac_sub">Apple Silicon &amp; Intel</span>
</div>
</div>
<p class="jb-card__desc" data-i18n="host_mac_desc">Native macOS package installer for the local jbs host daemon and CLI.</p>
<div class="jb-card__meta">
<span class="jb-chip">{{ h_assets.macosPkg.name }}</span>
<span class="jb-chip" data-jb-size="host.macosPkg">{{ h_assets.macosPkg.sizeLabel }}</span>
</div>
<div class="jb-card__actions">
<a class="jb-btn jb-btn--primary jb-btn--sm" data-jb-href="host.macosPkg" href="{{ h_assets.macosPkg.url }}" rel="noopener noreferrer"><i class="fas fa-download" aria-hidden="true"></i><span data-i18n="host_mac_btn">Host Installer .pkg</span></a>
</div>
</article>

<article class="jb-card" data-jb-card="linux">
<span class="jb-card__rec-badge" data-i18n="rec_badge">Recommended for your OS</span>
<div class="jb-card__head">
<span class="jb-card__icon" aria-hidden="true"><i class="fab fa-linux"></i></span>
<div>
<h3>Linux Host</h3>
<span class="jb-card__sub" data-i18n="host_linux_sub">x64 &amp; ARM64 · glibc 2.35+</span>
</div>
</div>
<p class="jb-card__desc" data-i18n="host_linux_desc">Debian/Ubuntu .deb packages and portable .tar.gz archives for Linux hosts.</p>
<div class="jb-card__actions jb-card__actions--grid">
<a class="jb-btn jb-btn--primary jb-btn--sm" data-jb-href="host.linuxDebX64" href="{{ h_assets.linuxDebX64.url }}" rel="noopener noreferrer" data-i18n="host_deb_x64">x64 .deb</a>
<a class="jb-btn jb-btn--ghost jb-btn--sm" data-jb-href="host.linuxDebArm64" href="{{ h_assets.linuxDebArm64.url }}" rel="noopener noreferrer" data-i18n="host_deb_arm64">arm64 .deb</a>
<a class="jb-btn jb-btn--ghost jb-btn--sm" data-jb-href="host.linuxTarX64" href="{{ h_assets.linuxTarX64.url }}" rel="noopener noreferrer" data-i18n="host_tar_x64">x64 .tar.gz</a>
<a class="jb-btn jb-btn--ghost jb-btn--sm" data-jb-href="host.linuxTarArm64" href="{{ h_assets.linuxTarArm64.url }}" rel="noopener noreferrer" data-i18n="host_tar_arm64">arm64 .tar.gz</a>
</div>
</article>
</div>

<div class="jb-cmd jb-tabs" data-jb-tabs>
<div class="jb-cmd__bar">
<div class="jb-tablist" role="tablist" aria-label="Quickstart install commands">
<button type="button" class="jb-tab is-active" role="tab" id="jb-tab-unix" aria-selected="true" aria-controls="jb-panel-unix" tabindex="0" data-jb-tab="unix" data-i18n="tab_unix">macOS / Linux</button>
<button type="button" class="jb-tab" role="tab" id="jb-tab-ps" aria-selected="false" aria-controls="jb-panel-ps" tabindex="-1" data-jb-tab="ps" data-i18n="tab_ps">Windows PowerShell</button>
<button type="button" class="jb-tab" role="tab" id="jb-tab-pkg" aria-selected="false" aria-controls="jb-panel-pkg" tabindex="-1" data-jb-tab="pkg" data-i18n="tab_pkg">Bun / npm</button>
</div>
<button type="button" class="jb-copy-btn" data-jb-active-copy data-copy="curl -fsSL https://github.com/akillness/jeoBts/releases/latest/download/install.sh | sh"><i class="far fa-copy" aria-hidden="true"></i><span data-jb-copy-label data-i18n="cmd_copy">Copy</span></button>
</div>
<div class="jb-tabpanel" role="tabpanel" id="jb-panel-unix" aria-labelledby="jb-tab-unix" data-jb-panel="unix">
<p class="jb-cmd__hint" data-i18n="cmd_unix_label">SHA-256 verified shell installer for macOS &amp; Linux</p>
<pre><code>curl -fsSL https://github.com/akillness/jeoBts/releases/latest/download/install.sh | sh</code></pre>
</div>
<div class="jb-tabpanel" role="tabpanel" id="jb-panel-ps" aria-labelledby="jb-tab-ps" data-jb-panel="ps" hidden>
<p class="jb-cmd__hint" data-i18n="cmd_ps_label">SHA-256 verified PowerShell installer for Windows</p>
<pre><code>irm https://github.com/akillness/jeoBts/releases/latest/download/install.ps1 | iex</code></pre>
</div>
<div class="jb-tabpanel" role="tabpanel" id="jb-panel-pkg" aria-labelledby="jb-tab-pkg" data-jb-panel="pkg" hidden>
<p class="jb-cmd__hint" data-i18n="cmd_pkg_label">Global CLI install via Bun or npm, then launch Web UI</p>
<pre><code data-jb-npm-code>bun add -g {{ npm_pkg }}
# or: npm install -g {{ npm_pkg }}
jbs ui</code></pre>
</div>
</div>
</section>

<section id="architecture" class="jb-section" aria-labelledby="jb-arch-heading">
<div class="jb-section-head">
<p class="jb-section-kicker" data-i18n="arch_kicker">SECTION 03 · ARCHITECTURE &amp; SAFETY</p>
<h2 id="jb-arch-heading" data-i18n="arch_title">How JeoBts Is Built</h2>
<p data-i18n="arch_desc">Twelve Rust crates with #![forbid(unsafe_code)] across the entire workspace, keeping conversations, tasks, ontology, and credentials strictly on your computer.</p>
</div>
<div class="jb-arch-grid">
<article class="jb-arch-card">
<span class="jb-arch-card__tag" data-i18n="arch_c1_tag">8-BOT TEAM</span>
<h3 data-i18n="arch_c1_title">SuperAgent Delegation</h3>
<p data-i18n="arch_c1_desc">Jeo leads seven specialists — Nubi (Research), Dalkak (Code), Kkom (Review), Tok (Comms), Jaekkak (Schedule), Memo (Notes), and Pixel (Design). Bots start read-only and wait for your approval before modifying files.</p>
</article>
<article class="jb-arch-card">
<span class="jb-arch-card__tag" data-i18n="arch_c2_tag">POLICY CORE</span>
<h3 data-i18n="arch_c2_title">Rattle-Mirrored Safety</h3>
<p data-i18n="arch_c2_desc">Thirteen Rattle specification crates mirror jeo-bot-policy with 336 constant checks, 107 AnTT spec checks, 25 body-parity checks, 36 task FSM transitions, L0–L3 trust ladder, and cross-OS sandboxing.</p>
</article>
<article class="jb-arch-card">
<span class="jb-arch-card__tag" data-i18n="arch_c3_tag">6 SURFACES</span>
<h3 data-i18n="arch_c3_title">Reach Bots Anywhere</h3>
<p data-i18n="arch_c3_desc">Terminal (jbs &amp; 6-view TUI), browser Web UI, 4-platform Flutter app, Tailscale mobile QR pairing, Slack &amp; Discord (polling + signed webhooks; strangers get no tools), and OpenAI/Anthropic-compatible API.</p>
</article>
</div>
<figure class="jb-diagram">
<img src="/assets/img/jeobts/diagram-architecture.svg" alt="JeoBts architecture diagram showing 6 surfaces, 12 zero-unsafe Rust crates, Rattle-mirrored rules, and local state.db and kg.db storage" width="1200" height="760">
<figcaption data-i18n="arch_caption">JeoBts architecture: 6 interaction surfaces, 12 zero-unsafe Rust crates, Rattle-mirrored rules, and local ~/.jeobts/state.db (v18) + kg.db (v2).</figcaption>
</figure>
<div class="jb-callout" role="note">
<strong data-i18n="rattle_note_title">Honest verification note:</strong>
<span data-i18n="rattle_note_body">Static parity passes on macOS arm64 via check-rattle-parity.mjs, but the upstream Rattle/AnTT proof compiler requires x86-64 Linux + Bazel (rattleCompilerExecuted: false on macOS arm64).</span>
</div>
</section>

<section id="versions-checksums" class="jb-section" aria-labelledby="jb-matrix-heading">
<div class="jb-section-head">
<p class="jb-section-kicker" data-i18n="matrix_kicker">SECTION 04 · INTEGRITY &amp; AUTO-SYNC</p>
<h2 id="jb-matrix-heading" data-i18n="matrix_title">Version Matrix &amp; Checksums</h2>
<p data-i18n="matrix_desc">Metadata stays synced automatically via live browser checks (2-minute session cache + manual Refresh) and 30-minute GitHub Pages smart drift detection.</p>
</div>
<div class="jb-matrix-wrap">
<table class="jb-matrix">
<thead>
<tr>
<th data-i18n="th_target">Target</th>
<th data-i18n="th_file">Artifact</th>
<th data-i18n="th_version">Version</th>
<th data-i18n="th_size">Size</th>
<th data-i18n="th_sha">SHA-256 (prefix)</th>
<th data-i18n="th_link">Link</th>
</tr>
</thead>
<tbody>
<tr>
<td>App · Windows</td>
<td><code>{{ a_assets.windowsExe.name }}</code></td>
<td data-jb-version="app">v{{ app.pubspecVersion | default: app.version }}</td>
<td data-jb-size="app.windowsExe">{% if a_assets.windowsExe.sizeLabel != '' %}{{ a_assets.windowsExe.sizeLabel }}{% else %}—{% endif %}</td>
<td class="jb-sha" data-jb-sha="app.windowsExe">{% if a_assets.windowsExe.sha256 != '' %}{{ a_assets.windowsExe.sha256 | slice: 0, 12 }}…{% else %}<span data-i18n="pending_label">Pending app-latest CI</span>{% endif %}</td>
<td><a data-jb-href="app.windowsExe" href="{{ a_assets.windowsExe.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
<tr>
<td>App · macOS</td>
<td><code>{{ a_assets.macosDmg.name }}</code></td>
<td data-jb-version="app">v{{ app.pubspecVersion | default: app.version }}</td>
<td data-jb-size="app.macosDmg">{% if a_assets.macosDmg.sizeLabel != '' %}{{ a_assets.macosDmg.sizeLabel }}{% else %}—{% endif %}</td>
<td class="jb-sha" data-jb-sha="app.macosDmg">{% if a_assets.macosDmg.sha256 != '' %}{{ a_assets.macosDmg.sha256 | slice: 0, 12 }}…{% else %}<span data-i18n="pending_label">Pending app-latest CI</span>{% endif %}</td>
<td><a data-jb-href="app.macosDmg" href="{{ a_assets.macosDmg.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
<tr>
<td>App · Android APK</td>
<td><code>{{ a_assets.androidApk.name }}</code></td>
<td data-jb-version="app">v{{ app.pubspecVersion | default: app.version }}</td>
<td data-jb-size="app.androidApk">{% if a_assets.androidApk.sizeLabel != '' %}{{ a_assets.androidApk.sizeLabel }}{% else %}—{% endif %}</td>
<td class="jb-sha" data-jb-sha="app.androidApk">{% if a_assets.androidApk.sha256 != '' %}{{ a_assets.androidApk.sha256 | slice: 0, 12 }}…{% else %}<span data-i18n="pending_label">Pending app-latest CI</span>{% endif %}</td>
<td><a data-jb-href="app.androidApk" href="{{ a_assets.androidApk.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
<tr>
<td>App · Android AAB</td>
<td><code>{{ a_assets.androidAab.name }}</code></td>
<td data-jb-version="app">v{{ app.pubspecVersion | default: app.version }}</td>
<td data-jb-size="app.androidAab">{% if a_assets.androidAab.sizeLabel != '' %}{{ a_assets.androidAab.sizeLabel }}{% else %}—{% endif %}</td>
<td class="jb-sha" data-jb-sha="app.androidAab">{% if a_assets.androidAab.sha256 != '' %}{{ a_assets.androidAab.sha256 | slice: 0, 12 }}…{% else %}<span data-i18n="pending_label">Pending app-latest CI</span>{% endif %}</td>
<td><a data-jb-href="app.androidAab" href="{{ a_assets.androidAab.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
<tr>
<td>Host · Windows</td>
<td><code>{{ h_assets.windowsExe.name }}</code></td>
<td data-jb-version="host">v{{ host.version }}</td>
<td data-jb-size="host.windowsExe">{{ h_assets.windowsExe.sizeLabel }}</td>
<td class="jb-sha" data-jb-sha="host.windowsExe">{{ h_assets.windowsExe.sha256 | slice: 0, 12 }}…</td>
<td><a data-jb-href="host.windowsExe" href="{{ h_assets.windowsExe.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
<tr>
<td>Host · macOS</td>
<td><code>{{ h_assets.macosPkg.name }}</code></td>
<td data-jb-version="host">v{{ host.version }}</td>
<td data-jb-size="host.macosPkg">{{ h_assets.macosPkg.sizeLabel }}</td>
<td class="jb-sha" data-jb-sha="host.macosPkg">{{ h_assets.macosPkg.sha256 | slice: 0, 12 }}…</td>
<td><a data-jb-href="host.macosPkg" href="{{ h_assets.macosPkg.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
<tr>
<td>Host · Linux x64 .deb</td>
<td><code>{{ h_assets.linuxDebX64.name }}</code></td>
<td data-jb-version="host">v{{ host.version }}</td>
<td data-jb-size="host.linuxDebX64">{{ h_assets.linuxDebX64.sizeLabel }}</td>
<td class="jb-sha" data-jb-sha="host.linuxDebX64">{{ h_assets.linuxDebX64.sha256 | slice: 0, 12 }}…</td>
<td><a data-jb-href="host.linuxDebX64" href="{{ h_assets.linuxDebX64.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
<tr>
<td>Host · Linux arm64 .deb</td>
<td><code>{{ h_assets.linuxDebArm64.name }}</code></td>
<td data-jb-version="host">v{{ host.version }}</td>
<td data-jb-size="host.linuxDebArm64">{{ h_assets.linuxDebArm64.sizeLabel }}</td>
<td class="jb-sha" data-jb-sha="host.linuxDebArm64">{{ h_assets.linuxDebArm64.sha256 | slice: 0, 12 }}…</td>
<td><a data-jb-href="host.linuxDebArm64" href="{{ h_assets.linuxDebArm64.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
<tr>
<td>Host · Linux x64 .tar.gz</td>
<td><code>{{ h_assets.linuxTarX64.name }}</code></td>
<td data-jb-version="host">v{{ host.version }}</td>
<td data-jb-size="host.linuxTarX64">{{ h_assets.linuxTarX64.sizeLabel }}</td>
<td class="jb-sha" data-jb-sha="host.linuxTarX64">{{ h_assets.linuxTarX64.sha256 | slice: 0, 12 }}…</td>
<td><a data-jb-href="host.linuxTarX64" href="{{ h_assets.linuxTarX64.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
<tr>
<td>Host · Linux arm64 .tar.gz</td>
<td><code>{{ h_assets.linuxTarArm64.name }}</code></td>
<td data-jb-version="host">v{{ host.version }}</td>
<td data-jb-size="host.linuxTarArm64">{{ h_assets.linuxTarArm64.sizeLabel }}</td>
<td class="jb-sha" data-jb-sha="host.linuxTarArm64">{{ h_assets.linuxTarArm64.sha256 | slice: 0, 12 }}…</td>
<td><a data-jb-href="host.linuxTarArm64" href="{{ h_assets.linuxTarArm64.url }}" rel="noopener noreferrer" data-i18n="tbl_download">Download</a></td>
</tr>
</tbody>
</table>
</div>
<div class="jb-verify-links">
<a class="jb-btn jb-btn--ghost jb-btn--sm" data-jb-href="host.sha256sums" href="{{ host.sha256SumsUrl }}" target="_blank" rel="noopener noreferrer" data-i18n="verify_sums_host">Host SHA256SUMS</a>
<a class="jb-btn jb-btn--ghost jb-btn--sm" data-jb-href="app.sha256sums" href="{{ app.sha256SumsUrl }}" target="_blank" rel="noopener noreferrer" data-i18n="verify_sums_app">App SHA256SUMS</a>
<a class="jb-btn jb-btn--ghost jb-btn--sm" href="https://raw.githubusercontent.com/akillness/jeoBts/release-feed/downloads.json" target="_blank" rel="noopener noreferrer" data-i18n="verify_feed">release-feed/downloads.json</a>
<a class="jb-btn jb-btn--ghost jb-btn--sm" href="https://raw.githubusercontent.com/akillness/jeoBts/main/docs/downloads.json" target="_blank" rel="noopener noreferrer" data-i18n="verify_downloads">docs/downloads.json</a>
<a class="jb-btn jb-btn--ghost jb-btn--sm" href="https://github.com/akillness/jeoBts/releases" target="_blank" rel="noopener noreferrer" data-i18n="verify_releases">All Releases ↗</a>
</div>
<p class="jb-sync-note" data-i18n="sync_note">Auto-sync: visitors fetch the live CORS-open release-feed branch and GitHub Releases API directly in the browser (2-minute session cache), while GitHub Pages checks every 30 minutes and rebuilds only when version, publish timestamp, beta link, or SHA-256 fingerprint changes.</p>
</section>
</div>

<script defer src="{{ '/assets/js/jeobts-downloads.js' | relative_url }}?v={{ jb_ver }}"></script>

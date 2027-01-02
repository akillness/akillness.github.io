(() => {
  'use strict';

  const REPO = 'akillness/jeoBts';
  const RELEASE_FEED_URL = `https://raw.githubusercontent.com/${REPO}/release-feed/downloads.json`;
  const RELEASES_API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=20`;
  const CACHE_KEY = 'jeobts_downloads_v2';
  const CACHE_TTL_MS = 2 * 60 * 1000;
  const LANG_STORAGE_KEY = 'resume-lang';
  const FETCH_TIMEOUT_MS = 8000;

  const HOST_ASSET_MAP = {
    'jeobts-windows-setup.exe': 'windowsExe',
    'jeobts-macos.pkg': 'macosPkg',
    'jeobts-linux-x64.deb': 'linuxDebX64',
    'jeobts-linux-arm64.deb': 'linuxDebArm64',
    'jeobts-linux-x64.tar.gz': 'linuxTarX64',
    'jeobts-linux-arm64.tar.gz': 'linuxTarArm64',
    'install.sh': 'installSh',
    'install.ps1': 'installPs1'
  };

  const APP_ASSET_MAP = {
    'JeoBts-App-Setup-x64.exe': 'windowsExe',
    'JeoBts-App-macOS.dmg': 'macosDmg',
    'JeoBts-Android.apk': 'androidApk',
    'JeoBts-Android.aab': 'androidAab'
  };

  const I18N = {
    en: {
      eyebrow: 'LOCAL SUPERAGENT ORCHESTRATOR · RUST + FLUTTER',
      tagline:
        'A team of AI bots that runs on your own computer. One-click installers for Windows, macOS, iOS, Android, and your local jbs host server.',
      meta_host_label: 'Host',
      meta_app_label: 'App',
      meta_license_label: 'License',
      sync_ssr: 'Static snapshot',
      sync_live: 'Live GitHub synced',
      sync_cached: 'Cached live feed',
      sync_fallback: 'Snapshot fallback',
      sync_refreshing: 'Refreshing…',
      refresh_btn: 'Refresh',
      refresh_aria: 'Refresh release metadata',
      jump_apps: 'Native Apps',
      jump_host: 'Host Server (jbs)',
      jump_arch: 'Architecture',
      jump_checksums: 'Versions & Checksums',
      jump_releases: 'GitHub Releases ↗',
      preview_caption:
        'JeoBts 4-platform native Flutter app with Mobile-Resolution Linked Mode, offline Demo Mode, and jeobts://pair QR linking.',
      apps_kicker: 'SECTION 01 · NATIVE CLIENT',
      apps_title: 'Desktop & Mobile Native App',
      apps_desc:
        'Install the Flutter companion app directly on your device. Pair mobile with macOS/Windows over LAN or Tailscale via jeobts://pair QR, and toggle Mobile-Resolution Linked Mode on desktop (393×852, 375×667, 430×932, 360×800, 412×915).',
      rec_badge: 'Recommended for your OS',
      win_app_sub: 'Win 10/11 · x64 Setup',
      win_app_desc: 'Direct installer (.exe) with Start Menu shortcut and clean uninstall — no zip required.',
      win_app_btn: 'Download .exe',
      win_app_note: 'SmartScreen: More info → Run anyway.',
      mac_app_sub: 'macOS 13.0+ · DMG / TestFlight',
      mac_app_desc: 'Drag-and-drop disk image (.dmg) or signed beta updates via Apple TestFlight.',
      mac_app_btn: 'Download .dmg',
      mac_tf_btn: 'TestFlight Beta',
      mac_app_note: 'Gatekeeper: Privacy & Security → Open Anyway.',
      android_app_sub: 'Android · APK & Play AAB',
      android_app_desc: 'Standalone sideload APK for phones and tablets, plus AAB bundle for Google Play.',
      android_apk_btn: 'Download .apk',
      android_aab_btn: 'AAB Bundle',
      android_app_note: 'Allow "Install unknown apps" once for APK.',
      ios_app_sub: 'iOS 15.0+ · TestFlight',
      ios_app_desc: 'Signed iOS build on Apple TestFlight (com.akillness.jeobts). Ask if no public link is open.',
      ios_tf_btn: 'Get TestFlight',
      ios_invite_btn: 'Request Invite',
      ios_public_beta_btn: 'Join Public Beta',
      ios_app_note: 'TestFlight: no personal invites posted here.',
      host_kicker: 'SECTION 02 · LOCAL ORCHESTRATOR',
      host_title: 'Host Server (jbs CLI & Web UI)',
      host_desc:
        'Run the zero-unsafe Rust host server on your computer to orchestrate bots, store state.db and kg.db locally under ~/.jeobts, and serve Web UI, TUI, channels, and native apps.',
      host_win_sub: 'Windows x64 & ARM64',
      host_win_desc: 'One-click setup installer providing jbs, jb, and jeobts commands.',
      host_win_btn: 'Host Setup .exe',
      host_mac_sub: 'Apple Silicon & Intel',
      host_mac_desc: 'Native macOS package installer for the local jbs host daemon and CLI.',
      host_mac_btn: 'Host Installer .pkg',
      host_linux_sub: 'x64 & ARM64 · glibc 2.35+',
      host_linux_desc: 'Debian/Ubuntu .deb packages and portable .tar.gz archives for Linux hosts.',
      host_deb_x64: 'x64 .deb',
      host_deb_arm64: 'arm64 .deb',
      host_tar_x64: 'x64 .tar.gz',
      host_tar_arm64: 'arm64 .tar.gz',
      tab_unix: 'macOS / Linux',
      tab_ps: 'Windows PowerShell',
      tab_pkg: 'Bun / npm',
      cmd_unix_label: 'SHA-256 verified shell installer for macOS & Linux',
      cmd_ps_label: 'SHA-256 verified PowerShell installer for Windows',
      cmd_pkg_label: 'Global CLI install via Bun or npm, then launch Web UI',
      cmd_copy: 'Copy',
      cmd_copied: 'Copied!',
      arch_kicker: 'SECTION 03 · ARCHITECTURE & SAFETY',
      arch_title: 'How JeoBts Is Built',
      arch_desc:
        'Twelve Rust crates with #![forbid(unsafe_code)] across the entire workspace, keeping conversations, tasks, ontology, and credentials strictly on your computer.',
      arch_c1_tag: '8-BOT TEAM',
      arch_c1_title: 'SuperAgent Delegation',
      arch_c1_desc:
        'Jeo leads seven specialists — Nubi (Research), Dalkak (Code), Kkom (Review), Tok (Comms), Jaekkak (Schedule), Memo (Notes), and Pixel (Design). Bots start read-only and wait for your approval before modifying files.',
      arch_c2_tag: 'POLICY CORE',
      arch_c2_title: 'Rattle-Mirrored Safety',
      arch_c2_desc:
        'Thirteen Rattle specification crates mirror jeo-bot-policy with 336 constant checks, 107 AnTT spec checks, 25 body-parity checks, 36 task FSM transitions, L0–L3 trust ladder, and cross-OS sandboxing.',
      arch_c3_tag: '6 SURFACES',
      arch_c3_title: 'Reach Bots Anywhere',
      arch_c3_desc:
        'Terminal (jbs & 6-view TUI), browser Web UI, 4-platform Flutter app, Tailscale mobile QR pairing, Slack & Discord (polling + signed webhooks; strangers get no tools), and OpenAI/Anthropic-compatible API.',
      arch_caption:
        'JeoBts architecture: 6 interaction surfaces, 12 zero-unsafe Rust crates, Rattle-mirrored rules, and local ~/.jeobts/state.db (v18) + kg.db (v2).',
      rattle_note_title: 'Honest verification note:',
      rattle_note_body:
        'Static parity passes on macOS arm64 via check-rattle-parity.mjs, but the upstream Rattle/AnTT proof compiler requires x86-64 Linux + Bazel (rattleCompilerExecuted: false on macOS arm64).',
      matrix_kicker: 'SECTION 04 · INTEGRITY & AUTO-SYNC',
      matrix_title: 'Version Matrix & Checksums',
      matrix_desc:
        'Metadata stays synced automatically via live browser checks (2-minute session cache + manual Refresh) and 30-minute GitHub Pages smart drift detection.',
      th_target: 'Target',
      th_file: 'Artifact',
      th_version: 'Version',
      th_size: 'Size',
      th_sha: 'SHA-256 (prefix)',
      th_link: 'Link',
      tbl_download: 'Download',
      verify_sums_host: 'Host SHA256SUMS',
      verify_sums_app: 'App SHA256SUMS',
      verify_feed: 'release-feed/downloads.json',
      verify_downloads: 'docs/downloads.json',
      verify_releases: 'All Releases ↗',
      sync_note:
        'Auto-sync: visitors fetch the live CORS-open release-feed branch and GitHub Releases API directly in the browser (2-minute session cache), while GitHub Pages checks every 30 minutes and rebuilds only when version, publish timestamp, beta link, or SHA-256 fingerprint changes.',
      other_platforms: 'All platforms ↓',
      pending_label: 'Pending app-latest CI',
      cta_eyebrow_detected: 'DETECTED:',
      cta_eyebrow_fallback: 'ONE-CLICK INSTALLER',
      cta_note_detected: 'Browser detected: {browser}. Direct installer highlighted below.',
      cta_win_title: 'JeoBts App for Windows (x64)',
      cta_win_btn: 'Download Windows .exe',
      cta_mac_title: 'JeoBts App for macOS',
      cta_mac_btn: 'Download macOS .dmg',
      cta_android_title: 'JeoBts App for Android',
      cta_android_btn: 'Download Android .apk',
      cta_ios_title: 'JeoBts App for iOS (TestFlight)',
      cta_ios_btn: 'Open TestFlight',
      cta_ios_public_btn: 'Join TestFlight Beta',
      cta_linux_title: 'JeoBts Host Server for Linux',
      cta_linux_btn: 'Download Linux x64 .deb'
    },
    ko: {
      eyebrow: '로컬 슈퍼에이전트 오케스트레이터 · RUST + FLUTTER',
      tagline:
        '내 컴퓨터에서 직접 실행하는 AI 봇 팀. Windows, macOS, iOS, Android 네이티브 앱과 로컬 jbs 호스트 서버를 원클릭 설치 파일로 제공합니다.',
      meta_host_label: '호스트',
      meta_app_label: '앱',
      meta_license_label: '라이선스',
      sync_ssr: '정적 스냅샷',
      sync_live: 'GitHub 실시간 동기화',
      sync_cached: '캐시된 실시간 피드',
      sync_fallback: '스냅샷 폴백',
      sync_refreshing: '새로고침 중…',
      refresh_btn: '새로고침',
      refresh_aria: '릴리스 메타데이터 새로고침',
      jump_apps: '네이티브 앱',
      jump_host: '호스트 서버 (jbs)',
      jump_arch: '아키텍처',
      jump_checksums: '버전 & 체크섬',
      jump_releases: 'GitHub 릴리스 ↗',
      preview_caption:
        '모바일 해상도 연동 모드, 오프라인 데모 모드, jeobts://pair QR 연동을 지원하는 JeoBts 4플랫폼 Flutter 네이티브 앱.',
      apps_kicker: 'SECTION 01 · 네이티브 클라이언트',
      apps_title: '데스크톱 & 모바일 네이티브 앱',
      apps_desc:
        '기기별 원클릭 설치 파일로 바로 시작하세요. 사설 LAN/Tailscale에서 jeobts://pair QR로 모바일과 macOS/Windows를 독립 연동하고, 데스크톱에서 모바일 해상도 프리셋(393×852, 375×667, 430×932, 360×800, 412×915)으로 전환할 수 있습니다.',
      rec_badge: '현재 OS 권장',
      win_app_sub: 'Win 10/11 · x64 설치 파일',
      win_app_desc: 'ZIP 압축 해제 없이 시작 메뉴 등록과 깔끔한 제거를 지원하는 .exe 설치 파일입니다.',
      win_app_btn: '.exe 다운로드',
      win_app_note: 'SmartScreen: 추가 정보 → 실행.',
      mac_app_sub: 'macOS 13.0+ · DMG / TestFlight',
      mac_app_desc: '드래그 앤 드롭 .dmg 디스크 이미지 또는 서명된 Apple TestFlight 베타를 지원합니다.',
      mac_app_btn: '.dmg 다운로드',
      mac_tf_btn: 'TestFlight 베타',
      mac_app_note: 'Gatekeeper: 개인정보 보호 및 보안 → 확인 없이 열기.',
      android_app_sub: 'Android · APK & Play AAB',
      android_app_desc: '스마트폰·태블릿 직접 설치용 APK와 Google Play 배포용 AAB 번들을 제공합니다.',
      android_apk_btn: '.apk 다운로드',
      android_aab_btn: 'AAB 번들',
      android_app_note: 'APK 설치 시 "출처를 알 수 없는 앱" 1회 허용.',
      ios_app_sub: 'iOS 15.0+ · TestFlight',
      ios_app_desc: 'Apple TestFlight로 설치합니다(com.akillness.jeobts). 공개 베타 전에는 초대를 요청하세요.',
      ios_tf_btn: 'TestFlight 설치',
      ios_invite_btn: '초대 요청',
      ios_public_beta_btn: '공개 베타 참여',
      ios_app_note: '개인 1회용 초대 링크는 게시하지 않습니다.',
      host_kicker: 'SECTION 02 · 로컬 오케스트레이터',
      host_title: '호스트 서버 (jbs CLI & 웹 UI)',
      host_desc:
        'unsafe 코드가 없는 Rust 호스트 서버를 내 컴퓨터에서 실행해 state.db·kg.db를 ~/.jeobts에 안전하게 저장하고 웹 UI, TUI, 채널, 네이티브 앱을 연결합니다.',
      host_win_sub: 'Windows x64 & ARM64',
      host_win_desc: 'jbs, jb, jeobts 명령을 제공하는 Windows 원클릭 설치 파일입니다.',
      host_win_btn: '호스트 설치 .exe',
      host_mac_sub: 'Apple Silicon & Intel',
      host_mac_desc: '로컬 jbs 호스트 데몬과 CLI용 macOS 패키지 설치 파일입니다.',
      host_mac_btn: '호스트 설치 .pkg',
      host_linux_sub: 'x64 & ARM64 · glibc 2.35+',
      host_linux_desc: 'Linux 호스트용 Debian/Ubuntu .deb 패키지와 포터블 .tar.gz 아카이브입니다.',
      host_deb_x64: 'x64 .deb',
      host_deb_arm64: 'arm64 .deb',
      host_tar_x64: 'x64 .tar.gz',
      host_tar_arm64: 'arm64 .tar.gz',
      tab_unix: 'macOS / Linux',
      tab_ps: 'Windows PowerShell',
      tab_pkg: 'Bun / npm',
      cmd_unix_label: 'macOS·Linux용 SHA-256 검증 셸 설치 스크립트',
      cmd_ps_label: 'Windows용 SHA-256 검증 PowerShell 설치 스크립트',
      cmd_pkg_label: 'Bun 또는 npm으로 전역 CLI 설치 후 웹 UI 실행',
      cmd_copy: '복사',
      cmd_copied: '복사됨!',
      arch_kicker: 'SECTION 03 · 아키텍처 & 안전성',
      arch_title: 'JeoBts 동작 구조',
      arch_desc:
        '12개 Rust 크레이트 전체에 #![forbid(unsafe_code)]를 적용하며 대화·작업·온톨로지·자격 증명을 내 컴퓨터 안에만 보관합니다.',
      arch_c1_tag: '8-BOT 팀',
      arch_c1_title: 'SuperAgent 협업 오케스트레이션',
      arch_c1_desc:
        '제오(Jeo)가 누비(조사), 달칵(코드), 꼼(검토), 톡(메시지), 재깍(일정), 메모(요약), 픽셀(디자인)을 지휘합니다. 모든 봇은 읽기 전용으로 시작하며 파일 수정 전 승인을 기다립니다.',
      arch_c2_tag: '정책 코어',
      arch_c2_title: 'Rattle 미러링 안전 규칙',
      arch_c2_desc:
        '13개 Rattle 명세 크레이트를 jeo-bot-policy와 미러링하여 상수 336개, AnTT 명세 107개, 본문 패리티 25개, 작업 FSM 전이 36개, L0–L3 신뢰 사다리, 크로스 OS 샌드박스를 검증합니다.',
      arch_c3_tag: '6개 접점',
      arch_c3_title: '어디서나 봇과 연결',
      arch_c3_desc:
        '터미널(jbs 및 6뷰 TUI), 브라우저 웹 UI, 4플랫폼 Flutter 앱, Tailscale 모바일 QR 페어링, Slack·Discord(폴링+서명 웹훅, 외부인은 도구 차단), OpenAI/Anthropic 호환 API를 지원합니다.',
      arch_caption:
        'JeoBts 아키텍처: 6개 접점, 12개 zero-unsafe Rust 크레이트, Rattle 미러링 규칙, 로컬 ~/.jeobts/state.db (v18) 및 kg.db (v2).',
      rattle_note_title: '정직한 검증 고지:',
      rattle_note_body:
        'macOS arm64에서는 check-rattle-parity.mjs 정적 패리티가 통과했으며, 업스트림 Rattle/AnTT 증명 컴파일러는 x86-64 Linux + Bazel이 필요해 실행되지 않았습니다(rattleCompilerExecuted: false).',
      matrix_kicker: 'SECTION 04 · 무결성 & 자동 동기화',
      matrix_title: '버전 매트릭스 & 체크섬',
      matrix_desc:
        '브라우저 실시간 동기화(2분 세션 캐시 + 수동 새로고침)와 GitHub Pages 30분 주기 변경 감지로 최신 메타데이터를 유지합니다.',
      th_target: '대상',
      th_file: '파일',
      th_version: '버전',
      th_size: '용량',
      th_sha: 'SHA-256 (앞자리)',
      th_link: '링크',
      tbl_download: '다운로드',
      verify_sums_host: '호스트 SHA256SUMS',
      verify_sums_app: '앱 SHA256SUMS',
      verify_feed: 'release-feed/downloads.json',
      verify_downloads: 'docs/downloads.json',
      verify_releases: '전체 릴리스 ↗',
      sync_note:
        '자동 동기화: 방문자는 CORS가 열린 release-feed 브랜치와 GitHub Releases API를 브라우저에서 직접 확인하며(2분 세션 캐시), GitHub Pages는 30분마다 버전·발행 시각·베타 링크·SHA-256 지문 변경 시에만 재배포합니다.',
      other_platforms: '다른 플랫폼 ↓',
      pending_label: 'app-latest CI 대기 중',
      cta_eyebrow_detected: '감지됨:',
      cta_eyebrow_fallback: '원클릭 설치 파일',
      cta_note_detected: '감지된 브라우저: {browser}. 아래 해당 OS 카드가 강조되었습니다.',
      cta_win_title: 'Windows용 JeoBts 앱 (x64)',
      cta_win_btn: 'Windows .exe 다운로드',
      cta_mac_title: 'macOS용 JeoBts 앱',
      cta_mac_btn: 'macOS .dmg 다운로드',
      cta_android_title: 'Android용 JeoBts 앱',
      cta_android_btn: 'Android .apk 다운로드',
      cta_ios_title: 'iOS용 JeoBts 앱 (TestFlight)',
      cta_ios_btn: 'TestFlight 열기',
      cta_ios_public_btn: 'TestFlight 베타 참여',
      cta_linux_title: 'Linux용 JeoBts 호스트 서버',
      cta_linux_btn: 'Linux x64 .deb 다운로드'
    }
  };

  const state = {
    lang: 'en',
    env: detectClient(),
    publicBetaUrl: '',
    syncKey: 'sync_ssr',
    syncFallback: false,
    syncTimeLabel: ''
  };

  function safeHttpsUrl(value, { rejectZip = false, rejectPersonalInvite = false } = {}) {
    if (typeof value !== 'string') return '';
    const trimmed = value.trim();
    if (!trimmed) return '';
    let parsed;
    try {
      parsed = new URL(trimmed);
    } catch {
      return '';
    }
    if (parsed.protocol !== 'https:') return '';
    if (rejectPersonalInvite && /testflight\.apple\.com\/v1\/invite\//i.test(trimmed)) return '';
    if (rejectZip && /\.zip$/i.test(parsed.pathname)) return '';
    return parsed.toString();
  }

  function sanitizeNpmPackage(value) {
    if (typeof value !== 'string') return 'jeobts';
    const pkg = value.trim();
    if (!pkg || pkg.includes('://')) return 'jeobts';
    return /^[a-z0-9@/_.-]+$/i.test(pkg) ? pkg : 'jeobts';
  }

  function parseSemver(value) {
    if (typeof value !== 'string') return null;
    const match = value.trim().replace(/^v/i, '').match(/^(\d+)\.(\d+)\.(\d+)$/);
    if (!match) return null;
    return [Number(match[1]), Number(match[2]), Number(match[3])];
  }

  function compareSemver(a, b) {
    const pa = parseSemver(a);
    const pb = parseSemver(b);
    if (!pa && !pb) return 0;
    if (pa && !pb) return 1;
    if (!pa && pb) return -1;
    for (let i = 0; i < 3; i += 1) {
      if (pa[i] !== pb[i]) return pa[i] > pb[i] ? 1 : -1;
    }
    return 0;
  }

  function parseAppVersion(value) {
    if (typeof value !== 'string') return null;
    const match = value.trim().replace(/^v/i, '').match(/^(\d+)\.(\d+)\.(\d+)(?:\+(\d+))?$/);
    if (!match) return null;
    return [Number(match[1]), Number(match[2]), Number(match[3]), match[4] ? Number(match[4]) : 0];
  }

  function compareAppVersion(a, b) {
    const pa = parseAppVersion(a);
    const pb = parseAppVersion(b);
    if (!pa && !pb) return 0;
    if (pa && !pb) return 1;
    if (!pa && pb) return -1;
    for (let i = 0; i < 4; i += 1) {
      if (pa[i] !== pb[i]) return pa[i] > pb[i] ? 1 : -1;
    }
    return 0;
  }

  function parseTimeMs(iso) {
    if (typeof iso !== 'string' || !iso.trim()) return 0;
    const ms = Date.parse(iso);
    return Number.isFinite(ms) ? ms : 0;
  }

  function formatSize(bytes) {
    if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) return '';
    if (bytes < 1000) return `${Math.round(bytes)} B`;
    if (bytes < 1_000_000) return `${(bytes / 1000).toFixed(1)} KB`;
    if (bytes < 1_000_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
    return `${(bytes / 1_000_000_000).toFixed(2)} GB`;
  }

  function shortDate(iso) {
    if (typeof iso !== 'string' || !iso) return '';
    return iso.slice(0, 10);
  }

  function formatClockTime(dateObj) {
    const hh = String(dateObj.getHours()).padStart(2, '0');
    const mm = String(dateObj.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function shortSha(sha) {
    if (typeof sha !== 'string') return '';
    const clean = sha.trim().replace(/^sha256:/i, '').toLowerCase();
    if (!/^[a-f0-9]{64}$/.test(clean)) return '';
    return `${clean.slice(0, 12)}…`;
  }

  function detectClient() {
    const ua = navigator.userAgent || '';
    const platformHint = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    const touchPoints = Number(navigator.maxTouchPoints || 0);

    let os = 'linux';
    let osLabel = 'Linux';
    if (/android/i.test(ua)) {
      os = 'android';
      osLabel = 'Android';
    } else if (/iphone|ipod|ipad/i.test(ua) || (/macintosh|macintel/i.test(`${ua} ${platformHint}`) && touchPoints > 1)) {
      os = 'ios';
      osLabel = 'iOS / iPadOS';
    } else if (/win/i.test(platformHint) || /windows/i.test(ua)) {
      os = 'windows';
      osLabel = 'Windows';
    } else if (/mac/i.test(platformHint) || /mac os x/i.test(ua)) {
      os = 'macos';
      osLabel = 'macOS';
    } else if (/linux|x11|cros/i.test(`${platformHint} ${ua}`)) {
      os = 'linux';
      osLabel = 'Linux';
    }

    let browser = 'Browser';
    if (/SamsungBrowser/i.test(ua)) browser = 'Samsung Internet';
    else if (/Edg\//i.test(ua)) browser = 'Edge';
    else if (/Brave/i.test(ua) || (navigator.brave && typeof navigator.brave.isBrave === 'function')) browser = 'Brave';
    else if (/Arc\//i.test(ua)) browser = 'Arc';
    else if (/Firefox\//i.test(ua)) browser = 'Firefox';
    else if (/Chrome\//i.test(ua) || /CriOS\//i.test(ua)) browser = 'Chrome';
    else if (/Safari\//i.test(ua)) browser = 'Safari';

    return { os, osLabel, browser };
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || '';
  }

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get('lang') || '').toLowerCase();
    if (paramLang === 'ko' || paramLang === 'en') return paramLang;
    try {
      const stored = (window.localStorage.getItem(LANG_STORAGE_KEY) || '').toLowerCase();
      if (stored === 'ko' || stored === 'en') return stored;
    } catch {
      // Ignore storage access errors in restricted browsers.
    }
    return 'en';
  }

  function getCardLink(os) {
    const map = {
      windows: {
        hrefKey: 'app.windowsExe',
        fallbackHref: `https://github.com/${REPO}/releases/download/app-latest/JeoBts-App-Setup-x64.exe`,
        titleKey: 'cta_win_title',
        btnKey: 'cta_win_btn',
        icon: 'fab fa-windows'
      },
      macos: {
        hrefKey: 'app.macosDmg',
        fallbackHref: `https://github.com/${REPO}/releases/download/app-latest/JeoBts-App-macOS.dmg`,
        titleKey: 'cta_mac_title',
        btnKey: 'cta_mac_btn',
        icon: 'fab fa-apple'
      },
      android: {
        hrefKey: 'app.androidApk',
        fallbackHref: `https://github.com/${REPO}/releases/download/app-latest/JeoBts-Android.apk`,
        titleKey: 'cta_android_title',
        btnKey: 'cta_android_btn',
        icon: 'fab fa-android'
      },
      ios: {
        hrefKey: 'app.apple.testFlight',
        fallbackHref: state.publicBetaUrl || 'https://apps.apple.com/app/testflight/id899247664',
        titleKey: 'cta_ios_title',
        btnKey: state.publicBetaUrl ? 'cta_ios_public_btn' : 'cta_ios_btn',
        icon: 'fab fa-app-store-ios'
      },
      linux: {
        hrefKey: 'host.linuxDebX64',
        fallbackHref: `https://github.com/${REPO}/releases/latest/download/jeobts-linux-x64.deb`,
        titleKey: 'cta_linux_title',
        btnKey: 'cta_linux_btn',
        icon: 'fab fa-linux'
      }
    };
    return map[os] || map.macos;
  }

  function renderRecommendedState() {
    const { os, osLabel, browser } = state.env;
    const cfg = getCardLink(os);

    document.querySelectorAll('[data-jb-card]').forEach((card) => {
      card.classList.toggle('is-recommended', card.getAttribute('data-jb-card') === os);
    });

    const eyebrowEl = document.querySelector('[data-jb-primary-eyebrow]');
    const titleEl = document.querySelector('[data-jb-primary-title]');
    const noteEl = document.querySelector('[data-jb-primary-note]');
    const btnEl = document.querySelector('[data-jb-primary-btn]');
    const btnTextEl = document.querySelector('[data-jb-primary-btn-text]');
    const btnIconEl = document.querySelector('[data-jb-primary-icon]');

    if (eyebrowEl) eyebrowEl.textContent = `${t('cta_eyebrow_detected')} ${osLabel}`;
    if (titleEl) titleEl.textContent = t(cfg.titleKey);
    if (noteEl) noteEl.textContent = t('cta_note_detected').replace('{browser}', browser);
    if (btnTextEl) btnTextEl.textContent = t(cfg.btnKey);
    if (btnIconEl) btnIconEl.className = cfg.icon;

    if (btnEl) {
      let targetUrl = cfg.fallbackHref;
      const sourceEl = document.querySelector(`[data-jb-href="${cfg.hrefKey}"]`);
      if (sourceEl) {
        const candidate = safeHttpsUrl(sourceEl.getAttribute('href'), {
          rejectZip: cfg.hrefKey.startsWith('app.'),
          rejectPersonalInvite: true
        });
        if (candidate) targetUrl = candidate;
      }
      btnEl.setAttribute('href', targetUrl);
    }
  }

  function renderSyncPill() {
    const pill = document.querySelector('[data-jb-sync-pill]');
    const text = document.querySelector('[data-jb-sync-status]');
    if (text) {
      const base = t(state.syncKey);
      text.textContent = state.syncTimeLabel && state.syncKey !== 'sync_refreshing'
        ? `${base} · ${state.syncTimeLabel}`
        : base;
    }
    if (pill) pill.classList.toggle('is-fallback', state.syncFallback);
  }

  function applyLang(lang, { persist = true } = {}) {
    state.lang = lang === 'ko' ? 'ko' : 'en';
    document.documentElement.lang = state.lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      if (value) el.textContent = value;
    });

    document.querySelectorAll('.jb-lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const refreshBtn = document.querySelector('[data-jb-refresh]');
    if (refreshBtn) refreshBtn.setAttribute('aria-label', t('refresh_aria'));

    const iosLabel = document.querySelector('[data-jb-ios-label]');
    if (iosLabel && state.publicBetaUrl) {
      iosLabel.setAttribute('data-i18n', 'ios_public_beta_btn');
      iosLabel.textContent = t('ios_public_beta_btn');
    }

    renderRecommendedState();
    renderSyncPill();

    if (persist) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, state.lang);
      } catch {
        // Ignore storage errors.
      }
      try {
        const url = new URL(window.location.href);
        if (state.lang === 'ko') url.searchParams.set('lang', 'ko');
        else url.searchParams.delete('lang');
        window.history.replaceState(null, '', url.toString());
      } catch {
        // Ignore history restrictions.
      }
    }
  }

  function patchHref(key, url, opts) {
    const safe = safeHttpsUrl(url, opts);
    if (!safe) return;
    document.querySelectorAll(`[data-jb-href="${key}"]`).forEach((el) => {
      el.setAttribute('href', safe);
    });
  }

  function patchText(selector, value) {
    if (!value) return;
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = value;
    });
  }

  function applyAssetPatch(prefix, asset, { rejectZip = false } = {}) {
    if (!asset || typeof asset !== 'object') return;
    const url = asset.url || asset.browser_download_url;
    if (url) patchHref(prefix, url, { rejectZip });
    const sizeLabel = asset.sizeLabel || formatSize(Number(asset.sizeBytes ?? asset.size));
    if (sizeLabel) patchText(`[data-jb-size="${prefix}"]`, sizeLabel);
    const sha = shortSha(asset.sha256 || asset.digest);
    if (sha) patchText(`[data-jb-sha="${prefix}"]`, sha);
  }

  function syncActiveCopyCommand() {
    const copyBtn = document.querySelector('[data-jb-active-copy]');
    const activePanel = document.querySelector('.jb-tabpanel:not([hidden])');
    if (!copyBtn || !activePanel) return;
    const codeEl = activePanel.querySelector('pre code');
    if (codeEl) copyBtn.setAttribute('data-copy', (codeEl.textContent || '').trim());
  }

  function applySyncedData(data) {
    if (!data || typeof data !== 'object') return;

    if (data.host) {
      if (data.host.version) {
        patchText('[data-jb-version="host"]', `v${String(data.host.version).replace(/^v/i, '')}`);
      }
      if (data.host.publishedAt) {
        patchText('[data-jb-date="host"]', shortDate(data.host.publishedAt));
      }
      if (data.host.releaseUrl) patchHref('host.release', data.host.releaseUrl);
      if (data.host.sha256SumsUrl) patchHref('host.sha256sums', data.host.sha256SumsUrl);

      if (data.host.npmPackage) {
        const pkg = sanitizeNpmPackage(data.host.npmPackage);
        const npmCode = document.querySelector('[data-jb-npm-code]');
        if (npmCode) {
          npmCode.textContent = `bun add -g ${pkg}\n# or: npm install -g ${pkg}\njbs ui`;
          syncActiveCopyCommand();
        }
      }

      if (data.host.assets) {
        Object.keys(data.host.assets).forEach((key) => {
          applyAssetPatch(`host.${key}`, data.host.assets[key]);
        });
      }
    }

    if (data.app) {
      const appVer = data.app.pubspecVersion || data.app.version;
      if (appVer) {
        patchText('[data-jb-version="app"]', `v${String(appVer).replace(/^v/i, '')}`);
      }
      if (data.app.publishedAt) {
        patchText('[data-jb-date="app"]', shortDate(data.app.publishedAt));
      }
      if (data.app.releaseUrl) patchHref('app.release', data.app.releaseUrl);
      if (data.app.manifestUrl) patchHref('app.manifest', data.app.manifestUrl);
      if (data.app.sha256SumsUrl) patchHref('app.sha256sums', data.app.sha256SumsUrl);

      if (data.app.assets) {
        Object.keys(data.app.assets).forEach((key) => {
          applyAssetPatch(`app.${key}`, data.app.assets[key], { rejectZip: true });
        });
      }

      if (data.app.apple) {
        const publicBeta = safeHttpsUrl(data.app.apple.publicBetaUrl, { rejectPersonalInvite: true });
        if (publicBeta) {
          state.publicBetaUrl = publicBeta;
          patchHref('app.apple.testFlight', publicBeta, { rejectPersonalInvite: true });
          const iosLabel = document.querySelector('[data-jb-ios-label]');
          if (iosLabel) {
            iosLabel.setAttribute('data-i18n', 'ios_public_beta_btn');
            iosLabel.textContent = t('ios_public_beta_btn');
          }
        }
      }
    }

    if (data.syncedAt) {
      patchText('[data-jb-date="synced"]', shortDate(data.syncedAt));
    }

    renderRecommendedState();
  }

  function parseAppReleaseTitle(title) {
    if (typeof title !== 'string') return {};
    const match = title.match(/\(([0-9]+\.[0-9]+\.[0-9]+)\+([0-9]+)\)/);
    if (!match) return {};
    return {
      version: match[1],
      build: Number(match[2]),
      pubspecVersion: `${match[1]}+${match[2]}`
    };
  }

  function parseVersionedAppTag(tag) {
    if (typeof tag !== 'string') return {};
    const match = tag.match(/^app-v(\d+\.\d+\.\d+)(?:-b(\d+))?$/i);
    if (!match) return {};
    const build = match[2] ? Number(match[2]) : null;
    return {
      version: match[1],
      build,
      pubspecVersion: build !== null ? `${match[1]}+${match[2]}` : match[1]
    };
  }

  const MODERN_HOST_ASSET_SENTINELS = new Set([
    'jeobts-windows-setup.exe',
    'jeobts-macos.pkg',
    'jeobts-linux-x64.deb',
    'install.sh'
  ]);

  function hasModernHostAssets(rel) {
    return Array.isArray(rel && rel.assets) && rel.assets.some((asset) => asset && MODERN_HOST_ASSET_SENTINELS.has(asset.name));
  }

  function normalizeFromReleases(releases) {
    if (!Array.isArray(releases)) return null;
    const out = { host: { assets: {} }, app: { assets: {} } };

    const stableHosts = releases.filter(
      (r) => r && !r.draft && !r.prerelease && /^v\d+\.\d+\.\d+$/.test(r.tag_name || '')
    );
    const modernHosts = stableHosts.filter(hasModernHostAssets);
    const hostCandidates = modernHosts.length ? modernHosts : stableHosts;
    // Prefer most recently published modern JeoBts release (avoids pre-reset legacy v0.5.0 tags).
    const hostRel = hostCandidates.sort((a, b) => {
      const timeDiff = parseTimeMs(b.published_at) - parseTimeMs(a.published_at);
      return timeDiff !== 0 ? timeDiff : compareSemver(b.tag_name, a.tag_name);
    })[0];

    if (hostRel) {
      out.host.tag = hostRel.tag_name;
      out.host.version = hostRel.tag_name.replace(/^v/i, '');
      out.host.publishedAt = hostRel.published_at || '';
      out.host.releaseUrl = hostRel.html_url || '';
      (hostRel.assets || []).forEach((asset) => {
        if (asset.name === 'SHA256SUMS') out.host.sha256SumsUrl = asset.browser_download_url;
        if (HOST_ASSET_MAP[asset.name]) {
          out.host.assets[HOST_ASSET_MAP[asset.name]] = {
            name: asset.name,
            url: `https://github.com/${REPO}/releases/latest/download/${asset.name}`,
            sizeBytes: asset.size,
            sha256: asset.digest || ''
          };
        }
      });
    }

    const versionedApp = releases
      .filter((r) => r && !r.draft && /^app-v\d+\.\d+\.\d+(?:-b\d+)?$/i.test(r.tag_name || ''))
      .sort((a, b) => {
        const pa = parseVersionedAppTag(a.tag_name);
        const pb = parseVersionedAppTag(b.tag_name);
        const diff = compareAppVersion(pb.pubspecVersion, pa.pubspecVersion);
        return diff !== 0 ? diff : parseTimeMs(b.published_at) - parseTimeMs(a.published_at);
      })[0];

    const appRel = releases.find((r) => r && !r.draft && r.tag_name === 'app-latest');
    if (appRel) {
      const titleMeta = parseAppReleaseTitle(appRel.name);
      const versionedMeta = versionedApp ? parseVersionedAppTag(versionedApp.tag_name) : {};
      if (titleMeta.version || versionedMeta.version) {
        out.app.version = titleMeta.version || versionedMeta.version;
      }
      if (titleMeta.build || versionedMeta.build) {
        out.app.build = titleMeta.build || versionedMeta.build;
      }
      if (titleMeta.pubspecVersion || versionedMeta.pubspecVersion) {
        out.app.pubspecVersion = titleMeta.pubspecVersion || versionedMeta.pubspecVersion;
      }
      out.app.publishedAt = appRel.published_at || '';
      out.app.releaseUrl = appRel.html_url || '';
      (appRel.assets || []).forEach((asset) => {
        if (asset.name === 'SHA256SUMS') out.app.sha256SumsUrl = asset.browser_download_url;
        if (asset.name === 'app-manifest.json') out.app.manifestUrl = asset.browser_download_url;
        if (APP_ASSET_MAP[asset.name]) {
          out.app.assets[APP_ASSET_MAP[asset.name]] = {
            name: asset.name,
            url: asset.browser_download_url,
            sizeBytes: asset.size,
            sha256: asset.digest || ''
          };
        }
      });
    } else if (versionedApp) {
      const parsed = parseVersionedAppTag(versionedApp.tag_name);
      if (parsed.version) out.app.version = parsed.version;
      if (parsed.build) out.app.build = parsed.build;
      if (parsed.pubspecVersion) out.app.pubspecVersion = parsed.pubspecVersion;
      if (versionedApp.published_at) out.app.publishedAt = versionedApp.published_at;
    }

    return out;
  }

  function mergeLivePayloads(feedData, relData) {
    const merged = { host: { assets: {} }, app: { assets: {}, apple: {} } };

    if (feedData && typeof feedData === 'object') {
      if (feedData.host && typeof feedData.host === 'object') {
        merged.host = {
          ...feedData.host,
          npmPackage: sanitizeNpmPackage(feedData.host.npmPackage),
          assets: { ...(feedData.host.assets || {}) }
        };
      }
      if (feedData.app && typeof feedData.app === 'object') {
        merged.app = {
          ...feedData.app,
          assets: { ...(feedData.app.assets || {}) },
          apple: { ...(feedData.app.apple || {}) }
        };
      }
    }

    if (relData) {
      // Live-wins overlay: only override feed when Releases API has a strictly newer version or publish timestamp,
      // or fill missing size/SHA-256 for the exact same version.
      if (relData.host && relData.host.version) {
        const verCmp = compareSemver(relData.host.version, merged.host.version);
        const timeCmp = parseTimeMs(relData.host.publishedAt) - parseTimeMs(merged.host.publishedAt);
        if (!merged.host.version || timeCmp > 0 || (timeCmp === 0 && verCmp > 0)) {
          merged.host = {
            ...merged.host,
            ...relData.host,
            npmPackage: sanitizeNpmPackage(merged.host.npmPackage),
            assets: { ...merged.host.assets, ...(relData.host.assets || {}) }
          };
        } else if (verCmp === 0) {
          Object.entries(relData.host.assets || {}).forEach(([key, asset]) => {
            const cur = merged.host.assets[key] || {};
            merged.host.assets[key] = {
              ...cur,
              sizeBytes: cur.sizeBytes || asset.sizeBytes,
              sha256: cur.sha256 || asset.sha256
            };
          });
        }
      }

      if (relData.app && (relData.app.pubspecVersion || relData.app.version || Object.keys(relData.app.assets || {}).length)) {
        const relPubspec = relData.app.pubspecVersion || relData.app.version || '';
        const curPubspec = merged.app.pubspecVersion || merged.app.version || '';
        const verCmp = relPubspec ? compareAppVersion(relPubspec, curPubspec) : 0;
        const timeCmp = parseTimeMs(relData.app.publishedAt) - parseTimeMs(merged.app.publishedAt);
        if (!curPubspec || verCmp > 0 || (verCmp === 0 && timeCmp > 0)) {
          merged.app = {
            ...merged.app,
            ...relData.app,
            assets: { ...merged.app.assets, ...(relData.app.assets || {}) },
            apple: { ...merged.app.apple }
          };
        } else if (!relPubspec || verCmp === 0) {
          Object.entries(relData.app.assets || {}).forEach(([key, asset]) => {
            const cur = merged.app.assets[key] || {};
            merged.app.assets[key] = {
              ...cur,
              sizeBytes: cur.sizeBytes || asset.sizeBytes,
              sha256: cur.sha256 || asset.sha256
            };
          });
        }
      }
    }

    return merged;
  }

  async function fetchJsonWithTimeout(url) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS) : null;
    try {
      const response = await fetch(url, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (!response.ok) return null;
      return await response.json();
    } catch {
      return null;
    } finally {
      if (timer !== null) window.clearTimeout(timer);
    }
  }

  function readCache() {
    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.ts !== 'number' || !parsed.data) return null;
      if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function writeCache(data) {
    try {
      window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
    } catch {
      // Ignore quota or privacy mode errors.
    }
  }

  function setRefreshingUi(active) {
    const btn = document.querySelector('[data-jb-refresh]');
    if (!btn) return;
    btn.classList.toggle('is-refreshing', active);
    btn.setAttribute('aria-busy', active ? 'true' : 'false');
    btn.disabled = active;
  }

  async function runLiveSync({ force = false } = {}) {
    if (!force) {
      const cached = readCache();
      if (cached) {
        applySyncedData(cached.data);
        state.syncKey = 'sync_cached';
        state.syncFallback = false;
        state.syncTimeLabel = formatClockTime(new Date(cached.ts));
        renderSyncPill();
        return;
      }
    }

    setRefreshingUi(true);
    state.syncKey = 'sync_refreshing';
    state.syncFallback = false;
    renderSyncPill();

    try {
      const [feedJson, releasesJson] = await Promise.all([
        fetchJsonWithTimeout(RELEASE_FEED_URL),
        fetchJsonWithTimeout(RELEASES_API_URL)
      ]);

      const relData = releasesJson ? normalizeFromReleases(releasesJson) : null;
      const hasFeed = Boolean(feedJson && typeof feedJson === 'object');
      const hasRel = Boolean(relData && (relData.host.version || relData.app.version || Object.keys(relData.app.assets).length));

      if (hasFeed || hasRel) {
        const mergedPayload = mergeLivePayloads(hasFeed ? feedJson : null, hasRel ? relData : null);
        const now = new Date();
        mergedPayload.syncedAt = now.toISOString();
        applySyncedData(mergedPayload);
        writeCache(mergedPayload);
        state.syncKey = 'sync_live';
        state.syncFallback = false;
        state.syncTimeLabel = formatClockTime(now);
      } else {
        state.syncKey = 'sync_fallback';
        state.syncFallback = true;
        state.syncTimeLabel = formatClockTime(new Date());
      }
    } finally {
      setRefreshingUi(false);
      renderSyncPill();
    }
  }

  function setupTabs() {
    const container = document.querySelector('[data-jb-tabs]');
    if (!container) return;
    const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
    const panels = Array.from(container.querySelectorAll('[role="tabpanel"]'));

    function activate(tab, { focus = false } = {}) {
      const targetId = tab.getAttribute('aria-controls');
      tabs.forEach((btn) => {
        const selected = btn === tab;
        btn.classList.toggle('is-active', selected);
        btn.setAttribute('aria-selected', selected ? 'true' : 'false');
        btn.setAttribute('tabindex', selected ? '0' : '-1');
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
      syncActiveCopyCommand();
      if (focus) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          activate(tabs[(index + 1) % tabs.length], { focus: true });
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          activate(tabs[(index - 1 + tabs.length) % tabs.length], { focus: true });
        } else if (event.key === 'Home') {
          event.preventDefault();
          activate(tabs[0], { focus: true });
        } else if (event.key === 'End') {
          event.preventDefault();
          activate(tabs[tabs.length - 1], { focus: true });
        }
      });
    });

    syncActiveCopyCommand();
  }

  function setupCopyButtons() {
    document.querySelectorAll('.jb-copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy') || '';
        if (!value) return;
        let copied = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
            copied = true;
          }
        } catch {
          copied = false;
        }
        if (!copied) {
          try {
            const area = document.createElement('textarea');
            area.value = value;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            copied = document.execCommand('copy');
            document.body.removeChild(area);
          } catch {
            copied = false;
          }
        }
        if (!copied) return;
        btn.classList.add('is-copied');
        const label = btn.querySelector('[data-jb-copy-label]');
        if (label) label.textContent = t('cmd_copied');
        window.setTimeout(() => {
          btn.classList.remove('is-copied');
          if (label) label.textContent = t('cmd_copy');
        }, 1600);
      });
    });
  }

  function init() {
    document.querySelectorAll('.jb-lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLang(btn.getAttribute('data-lang') || 'en', { persist: true });
      });
    });

    const refreshBtn = document.querySelector('[data-jb-refresh]');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        void runLiveSync({ force: true });
      });
    }

    setupTabs();
    setupCopyButtons();
    applyLang(getInitialLang(), { persist: false });
    void runLiveSync({ force: false });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

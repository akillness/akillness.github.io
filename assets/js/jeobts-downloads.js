(() => {
  'use strict';

  const REPO = 'akillness/jeoBts';
  const DOWNLOADS_JSON_URL = `https://raw.githubusercontent.com/${REPO}/main/docs/downloads.json`;
  const RELEASES_API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=10`;
  const APP_MANIFEST_URL = `https://github.com/${REPO}/releases/download/app-latest/app-manifest.json`;
  const CACHE_KEY = 'jeobts_downloads_v1';
  const CACHE_TTL_MS = 10 * 60 * 1000;
  const LANG_STORAGE_KEY = 'resume-lang';
  const FETCH_TIMEOUT_MS = 8000;

  const I18N = {
    en: {
      eyebrow: 'LOCAL SUPERAGENT ORCHESTRATOR · RUST + FLUTTER',
      tagline:
        'A team of AI bots that runs on your own computer. One-click installers for Windows, macOS, iOS, Android, and your local jbs host server.',
      meta_host_label: 'Host',
      meta_app_label: 'App',
      meta_license_label: 'License',
      meta_updated_label: 'Synced',
      sync_ssr: 'Static snapshot',
      sync_live: 'Live GitHub synced',
      sync_cached: 'Cached GitHub data',
      sync_fallback: 'Snapshot fallback',
      jump_apps: 'Native Apps',
      jump_host: 'Host Server (jbs)',
      jump_arch: 'Architecture',
      jump_checksums: 'Versions & Checksums',
      jump_releases: 'GitHub Releases ↗',
      preview_caption:
        'JeoBts 4-platform native Flutter app (macOS, iOS, Windows, Android) with offline Demo Mode and #pair= pairing.',
      apps_kicker: 'SECTION 01 · NATIVE CLIENT',
      apps_title: 'Desktop & Mobile Native App',
      apps_desc:
        'Install the Flutter companion app directly on your device. Explore immediately in offline Demo Mode or connect to your own local/Tailscale jbs host via #pair= link.',
      rec_badge: 'Recommended for your OS',
      win_app_sub: 'Windows 10/11 · x64 Inno Setup',
      win_app_desc:
        'Direct Windows installer (.exe) with Start Menu shortcut, desktop integration, and clean uninstall — no zip extraction required.',
      win_app_btn: 'Download .exe',
      win_app_note: 'Unsigned CI build: click "More info → Run anyway" if SmartScreen prompts.',
      mac_app_sub: 'macOS 13.0+ · Universal DMG / TestFlight',
      mac_app_desc:
        'Drag-and-drop macOS disk image (.dmg) for direct installation, or join via Apple TestFlight for signed beta updates.',
      mac_app_btn: 'Download .dmg',
      mac_tf_btn: 'TestFlight Beta',
      mac_app_note: 'Direct .dmg is unsigned CI output: allow via System Settings → Privacy & Security → Open Anyway.',
      android_app_sub: 'Android · Direct APK & Play AAB',
      android_app_desc:
        'Sideload the standalone APK on Android phones or tablets, or grab the AAB bundle prepared for Google Play distribution.',
      android_apk_btn: 'Download .apk',
      android_aab_btn: 'AAB Bundle',
      android_app_note: 'Enable "Install unknown apps" once when sideloading the APK.',
      ios_app_sub: 'iOS 15.0+ · Apple TestFlight',
      ios_app_desc:
        'Install the iOS companion through Apple TestFlight (Bundle ID: com.akillness.jeobts). Request beta access if no public link is open yet.',
      ios_tf_btn: 'Get TestFlight',
      ios_invite_btn: 'Request Invite',
      ios_public_beta_btn: 'Join Public Beta',
      ios_app_note: 'Personal single-use invite links are never published here. Ask via Contact for an active invite.',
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
      cmd_unix_label: 'macOS / Linux shell installer (SHA-256 verified)',
      cmd_ps_label: 'Windows PowerShell installer (SHA-256 verified)',
      cmd_pkg_label: 'Bun / npm global install & first start',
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
        'Metadata is refreshed automatically from akillness/jeoBts releases during GitHub Pages builds and client-side with a 10-minute session cache.',
      th_target: 'Target',
      th_file: 'Artifact',
      th_version: 'Version',
      th_size: 'Size',
      th_sha: 'SHA-256 (prefix)',
      th_link: 'Link',
      tbl_download: 'Download',
      verify_sums_host: 'Host SHA256SUMS',
      verify_sums_app: 'App SHA256SUMS',
      verify_manifest: 'app-manifest.json',
      verify_downloads: 'docs/downloads.json',
      verify_releases: 'All Releases ↗',
      other_platforms: 'All installers ↓',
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
      meta_updated_label: '동기화',
      sync_ssr: '정적 스냅샷',
      sync_live: 'GitHub 실시간 동기화',
      sync_cached: '캐시된 GitHub 데이터',
      sync_fallback: '스냅샷 폴백',
      jump_apps: '네이티브 앱',
      jump_host: '호스트 서버 (jbs)',
      jump_arch: '아키텍처',
      jump_checksums: '버전 & 체크섬',
      jump_releases: 'GitHub 릴리스 ↗',
      preview_caption:
        '오프라인 데모 모드와 #pair= 페어링을 지원하는 JeoBts 4플랫폼 Flutter 네이티브 앱(macOS, iOS, Windows, Android).',
      apps_kicker: 'SECTION 01 · 네이티브 클라이언트',
      apps_title: '데스크톱 & 모바일 네이티브 앱',
      apps_desc:
        '기기별 원클릭 설치 파일로 Flutter 컴패니언 앱을 바로 시작하세요. 오프라인 데모 모드로 체험하거나 #pair= 링크로 로컬/Tailscale jbs 호스트에 연결할 수 있습니다.',
      rec_badge: '현재 OS 권장',
      win_app_sub: 'Windows 10/11 · x64 Inno Setup',
      win_app_desc:
        'ZIP 압축 해제 없이 바로 설치하는 Windows 설치 프로그램(.exe). 시작 메뉴 등록과 깔끔한 제거를 지원합니다.',
      win_app_btn: '.exe 다운로드',
      win_app_note: '미서명 CI 빌드: SmartScreen 경고 시 "추가 정보 → 실행"을 선택하세요.',
      mac_app_sub: 'macOS 13.0+ · Universal DMG / TestFlight',
      mac_app_desc:
        '드래그 앤 드롭으로 설치하는 macOS 디스크 이미지(.dmg) 또는 서명된 베타 업데이트용 Apple TestFlight를 선택할 수 있습니다.',
      mac_app_btn: '.dmg 다운로드',
      mac_tf_btn: 'TestFlight 베타',
      mac_app_note: '직접 배포 .dmg는 미서명 CI 빌드입니다. 시스템 설정 → 개인정보 보호 및 보안 → "확인 없이 열기"로 허용하세요.',
      android_app_sub: 'Android · 직접 설치 APK & Play AAB',
      android_app_desc:
        'Android 스마트폰·태블릿에 바로 설치하는 APK와 Google Play 배포 준비용 AAB 번들을 제공합니다.',
      android_apk_btn: '.apk 다운로드',
      android_aab_btn: 'AAB 번들',
      android_app_note: 'APK 설치 시 최초 1회 "출처를 알 수 없는 앱 설치" 허용이 필요합니다.',
      ios_app_sub: 'iOS 15.0+ · Apple TestFlight',
      ios_app_desc:
        'Apple TestFlight로 iOS 앱을 설치합니다(Bundle ID: com.akillness.jeobts). 공개 베타 링크가 열려 있지 않다면 초대를 요청해 주세요.',
      ios_tf_btn: 'TestFlight 설치',
      ios_invite_btn: '초대 요청',
      ios_public_beta_btn: '공개 베타 참여',
      ios_app_note: '개인 1회용 초대 링크는 이곳에 게시하지 않습니다. Contact 페이지로 문의해 주세요.',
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
      cmd_unix_label: 'macOS / Linux 셸 설치 (SHA-256 검증)',
      cmd_ps_label: 'Windows PowerShell 설치 (SHA-256 검증)',
      cmd_pkg_label: 'Bun / npm 전역 설치 및 첫 실행',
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
        'akillness/jeoBts 릴리스 메타데이터는 GitHub Pages 빌드 시 자동 갱신되며 브라우저에서도 10분 세션 캐시로 최신 상태를 확인합니다.',
      th_target: '대상',
      th_file: '파일',
      th_version: '버전',
      th_size: '용량',
      th_sha: 'SHA-256 (앞자리)',
      th_link: '링크',
      tbl_download: '다운로드',
      verify_sums_host: '호스트 SHA256SUMS',
      verify_sums_app: '앱 SHA256SUMS',
      verify_manifest: 'app-manifest.json',
      verify_downloads: 'docs/downloads.json',
      verify_releases: '전체 릴리스 ↗',
      other_platforms: '다른 설치 파일 ↓',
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
    syncFallback: false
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
    } else if (/iphone|ipod|ipad/i.test(ua) || (/macintosh|macintel/i.test(ua + ' ' + platformHint) && touchPoints > 1)) {
      os = 'ios';
      osLabel = 'iOS / iPadOS';
    } else if (/win/i.test(platformHint) || /windows/i.test(ua)) {
      os = 'windows';
      osLabel = 'Windows';
    } else if (/mac/i.test(platformHint) || /mac os x/i.test(ua)) {
      os = 'macos';
      osLabel = 'macOS';
    } else if (/linux|x11|cros/i.test(platformHint + ' ' + ua)) {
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
    if (text) text.textContent = t(state.syncKey);
    if (pill) pill.classList.toggle('is-fallback', state.syncFallback);
  }

  function applyLang(lang, { persist = true } = {}) {
    state.lang = lang === 'ko' ? 'ko' : 'en';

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

  function applySyncedData(data) {
    if (!data || typeof data !== 'object') return;

    if (data.host) {
      if (data.host.version) {
        patchText('[data-jb-version="host"]', `v${String(data.host.version).replace(/^v/, '')}`);
      }
      if (data.host.publishedAt) {
        patchText('[data-jb-date="host"]', shortDate(data.host.publishedAt));
      }
      if (data.host.releaseUrl) patchHref('host.release', data.host.releaseUrl);
      if (data.host.sha256SumsUrl) patchHref('host.sha256sums', data.host.sha256SumsUrl);
      if (data.host.npmPackage) patchHref('host.npm', data.host.npmPackage);

      if (data.host.assets) {
        Object.keys(data.host.assets).forEach((key) => {
          applyAssetPatch(`host.${key}`, data.host.assets[key]);
        });
      }
    }

    if (data.app) {
      const appVer = data.app.pubspecVersion || data.app.version;
      if (appVer) {
        patchText('[data-jb-version="app"]', `v${String(appVer).replace(/^v/, '')}`);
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

  function normalizeFromReleases(releases) {
    if (!Array.isArray(releases)) return null;
    const out = { host: { assets: {} }, app: { assets: {} } };

    const hostRel = releases
      .filter((r) => r && !r.draft && !r.prerelease && /^v\d+\.\d+\.\d+$/.test(r.tag_name || ''))
      .sort((a, b) => Date.parse(b.published_at || 0) - Date.parse(a.published_at || 0))[0];

    if (hostRel) {
      out.host.version = hostRel.tag_name.replace(/^v/, '');
      out.host.publishedAt = hostRel.published_at || '';
      out.host.releaseUrl = hostRel.html_url || '';
      const map = {
        'jeobts-windows-setup.exe': 'windowsExe',
        'jeobts-macos.pkg': 'macosPkg',
        'jeobts-linux-x64.deb': 'linuxDebX64',
        'jeobts-linux-arm64.deb': 'linuxDebArm64',
        'jeobts-linux-x64.tar.gz': 'linuxTarX64',
        'jeobts-linux-arm64.tar.gz': 'linuxTarArm64',
        'install.sh': 'installSh',
        'install.ps1': 'installPs1'
      };
      (hostRel.assets || []).forEach((asset) => {
        if (asset.name === 'SHA256SUMS') out.host.sha256SumsUrl = asset.browser_download_url;
        if (map[asset.name]) {
          out.host.assets[map[asset.name]] = {
            name: asset.name,
            url: `https://github.com/${REPO}/releases/latest/download/${asset.name}`,
            sizeBytes: asset.size,
            sha256: asset.digest || ''
          };
        }
      });
    }

    const appRel = releases.find((r) => r && !r.draft && r.tag_name === 'app-latest');
    if (appRel) {
      out.app.publishedAt = appRel.published_at || '';
      out.app.releaseUrl = appRel.html_url || '';
      const appMap = {
        'JeoBts-App-Setup-x64.exe': 'windowsExe',
        'JeoBts-App-macOS.dmg': 'macosDmg',
        'JeoBts-Android.apk': 'androidApk',
        'JeoBts-Android.aab': 'androidAab'
      };
      (appRel.assets || []).forEach((asset) => {
        if (asset.name === 'SHA256SUMS') out.app.sha256SumsUrl = asset.browser_download_url;
        if (asset.name === 'app-manifest.json') out.app.manifestUrl = asset.browser_download_url;
        if (appMap[asset.name]) {
          out.app.assets[appMap[asset.name]] = {
            name: asset.name,
            url: asset.browser_download_url,
            sizeBytes: asset.size,
            sha256: asset.digest || ''
          };
        }
      });
    }

    return out;
  }

  async function fetchJsonWithTimeout(url) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS) : null;
    try {
      const response = await fetch(url, {
        headers: { Accept: 'application/json' },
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
      return parsed.data;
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

  async function runLiveSync() {
    const cached = readCache();
    if (cached) {
      applySyncedData(cached);
      state.syncKey = 'sync_cached';
      state.syncFallback = false;
      renderSyncPill();
      return;
    }

    const [downloadsJson, releasesJson, manifestJson] = await Promise.all([
      fetchJsonWithTimeout(DOWNLOADS_JSON_URL),
      fetchJsonWithTimeout(RELEASES_API_URL),
      fetchJsonWithTimeout(APP_MANIFEST_URL)
    ]);

    let updated = false;
    const mergedPayload = { host: { assets: {} }, app: { assets: {}, apple: {} } };

    if (releasesJson) {
      const relData = normalizeFromReleases(releasesJson);
      if (relData) {
        Object.assign(mergedPayload.host, relData.host);
        Object.assign(mergedPayload.app, relData.app);
        applySyncedData(relData);
        updated = true;
      }
    }

    if (downloadsJson && typeof downloadsJson === 'object') {
      applySyncedData(downloadsJson);
      if (downloadsJson.host) mergedPayload.host = downloadsJson.host;
      if (downloadsJson.app) mergedPayload.app = downloadsJson.app;
      updated = true;
    }

    if (manifestJson && typeof manifestJson === 'object') {
      const normalized = { app: manifestJson };
      applySyncedData(normalized);
      mergedPayload.app = {
        ...mergedPayload.app,
        ...manifestJson,
        assets: { ...mergedPayload.app.assets, ...(manifestJson.assets || {}) },
        apple: { ...mergedPayload.app.apple, ...(manifestJson.apple || {}) }
      };
      updated = true;
    }

    if (updated) {
      mergedPayload.syncedAt = new Date().toISOString();
      writeCache(mergedPayload);
      state.syncKey = 'sync_live';
      state.syncFallback = false;
    } else {
      state.syncKey = 'sync_fallback';
      state.syncFallback = true;
    }
    renderSyncPill();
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

    setupCopyButtons();
    applyLang(getInitialLang(), { persist: false });
    void runLiveSync();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

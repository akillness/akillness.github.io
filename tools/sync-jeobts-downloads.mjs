#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'akillness/jeoBts';
const PRODUCT_PAGE = 'https://akillness.github.io/jeobts/';
const DOWNLOADS_JSON_URL = `https://raw.githubusercontent.com/${REPO}/main/docs/downloads.json`;
const RELEASES_API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=10`;
const APP_MANIFEST_URL = `https://github.com/${REPO}/releases/download/app-latest/app-manifest.json`;
const REQUEST_TIMEOUT_MS = 10_000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_PATH = path.resolve(__dirname, '../_data/jeobts.json');
const STRICT = process.argv.includes('--strict');

const HOST_ASSET_NAMES = {
  windowsExe: 'jeobts-windows-setup.exe',
  macosPkg: 'jeobts-macos.pkg',
  linuxDebX64: 'jeobts-linux-x64.deb',
  linuxDebArm64: 'jeobts-linux-arm64.deb',
  linuxTarX64: 'jeobts-linux-x64.tar.gz',
  linuxTarArm64: 'jeobts-linux-arm64.tar.gz',
  installSh: 'install.sh',
  installPs1: 'install.ps1'
};

const APP_ASSET_NAMES = {
  windowsExe: 'JeoBts-App-Setup-x64.exe',
  macosDmg: 'JeoBts-App-macOS.dmg',
  androidApk: 'JeoBts-Android.apk',
  androidAab: 'JeoBts-Android.aab'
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

function normalizeSha256(value) {
  if (typeof value !== 'string') return '';
  const cleaned = value.trim().replace(/^sha256:/i, '').toLowerCase();
  return /^[a-f0-9]{64}$/.test(cleaned) ? cleaned : '';
}

function normalizeSizeBytes(value) {
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? Math.round(num) : null;
}

function readExisting() {
  if (!fs.existsSync(OUTPUT_PATH)) return null;
  try {
    return JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf8'));
  } catch (error) {
    console.warn(`[sync-jeobts] Could not parse existing ${OUTPUT_PATH}: ${error.message}`);
    return null;
  }
}

function defaultSeed() {
  const hostAssets = {};
  for (const [key, name] of Object.entries(HOST_ASSET_NAMES)) {
    hostAssets[key] = {
      name,
      url: `https://github.com/${REPO}/releases/latest/download/${name}`,
      sizeBytes: null,
      sizeLabel: '',
      sha256: ''
    };
  }
  const appAssets = {};
  for (const [key, name] of Object.entries(APP_ASSET_NAMES)) {
    appAssets[key] = {
      name,
      url: `https://github.com/${REPO}/releases/download/app-latest/${name}`,
      sizeBytes: null,
      sizeLabel: '',
      sha256: ''
    };
  }
  return {
    schemaVersion: 1,
    syncedAt: new Date().toISOString(),
    sourceRepo: REPO,
    productPage: PRODUCT_PAGE,
    source: 'fallback',
    host: {
      version: '',
      tag: '',
      publishedAt: '',
      npmPackage: 'jeobts',
      npmTarballUrl: '',
      releaseUrl: `https://github.com/${REPO}/releases/latest`,
      latestReleaseUrl: `https://github.com/${REPO}/releases/latest`,
      sha256SumsUrl: `https://github.com/${REPO}/releases/latest/download/SHA256SUMS`,
      assets: hostAssets
    },
    app: {
      version: '',
      build: null,
      pubspecVersion: '',
      tag: 'app-latest',
      versionedTag: '',
      publishedAt: '',
      releaseUrl: `https://github.com/${REPO}/releases/tag/app-latest`,
      manifestUrl: APP_MANIFEST_URL,
      sha256SumsUrl: `https://github.com/${REPO}/releases/download/app-latest/SHA256SUMS`,
      assets: appAssets,
      apple: {
        channel: 'testflight',
        bundleId: 'com.akillness.jeobts',
        minIos: '15.0',
        minMacos: '13.0',
        testFlightAppUrl: 'https://apps.apple.com/app/testflight/id899247664',
        publicBetaUrl: '',
        requestInviteUrl: 'https://akillness.github.io/contact/'
      }
    }
  };
}

async function fetchJson(url) {
  const parsed = new URL(url);
  const headers = {
    Accept: parsed.host === 'api.github.com' ? 'application/vnd.github+json' : 'application/json',
    'User-Agent': 'akillness-github-io-jeobts-sync'
  };
  if (parsed.host === 'api.github.com' && process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const response = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url}`);
  }
  return response.json();
}

function mergeAsset(base, incoming, { rejectZip = false } = {}) {
  const name = typeof incoming?.name === 'string' && incoming.name.trim()
    ? incoming.name.trim()
    : base.name;
  const candidateUrl = safeHttpsUrl(incoming?.url || incoming?.browser_download_url, { rejectZip });
  const sizeBytes = normalizeSizeBytes(incoming?.sizeBytes ?? incoming?.size) ?? base.sizeBytes ?? null;
  const sha256 = normalizeSha256(incoming?.sha256 ?? incoming?.digest) || base.sha256 || '';
  return {
    name,
    url: candidateUrl || base.url,
    sizeBytes,
    sizeLabel: formatSize(sizeBytes) || (typeof incoming?.sizeLabel === 'string' && incoming.sizeLabel.trim() ? incoming.sizeLabel.trim() : base.sizeLabel || ''),
    sha256
  };
}

function indexReleaseAssets(release) {
  const byName = new Map();
  if (!release || !Array.isArray(release.assets)) return byName;
  for (const asset of release.assets) {
    if (asset?.name) byName.set(asset.name, asset);
  }
  return byName;
}

function findHostRelease(releases) {
  if (!Array.isArray(releases)) return null;
  const stable = releases.filter(
    (rel) =>
      rel &&
      !rel.draft &&
      !rel.prerelease &&
      typeof rel.tag_name === 'string' &&
      /^v\d+\.\d+\.\d+$/.test(rel.tag_name)
  );
  if (!stable.length) return null;
  return stable.sort((a, b) => Date.parse(b.published_at || 0) - Date.parse(a.published_at || 0))[0];
}

function findAppLatestRelease(releases) {
  if (!Array.isArray(releases)) return null;
  return releases.find((rel) => rel && !rel.draft && rel.tag_name === 'app-latest') || null;
}

function findVersionedAppRelease(releases) {
  if (!Array.isArray(releases)) return null;
  const matches = releases.filter(
    (rel) => rel && !rel.draft && typeof rel.tag_name === 'string' && /^app-v\d+\.\d+\.\d+(?:-b\d+)?$/i.test(rel.tag_name)
  );
  if (!matches.length) return null;
  return matches.sort((a, b) => Date.parse(b.published_at || 0) - Date.parse(a.published_at || 0))[0];
}

function parseVersionedAppTag(tag) {
  if (typeof tag !== 'string') return {};
  const match = tag.match(/^app-v(\d+\.\d+\.\d+)(?:-b(\d+))?$/i);
  if (!match) return {};
  const version = match[1];
  const build = match[2] ? Number(match[2]) : null;
  return {
    version,
    build,
    pubspecVersion: build !== null ? `${version}+${build}` : version
  };
}

function applyDownloadsJson(merged, payload) {
  if (!payload || typeof payload !== 'object') return;
  if (payload.host && typeof payload.host === 'object') {
    const h = payload.host;
    if (typeof h.version === 'string' && h.version.trim()) merged.host.version = h.version.trim();
    if (typeof h.tag === 'string' && h.tag.trim()) merged.host.tag = h.tag.trim();
    if (typeof h.publishedAt === 'string' && h.publishedAt.trim()) merged.host.publishedAt = h.publishedAt.trim();
    if (typeof h.npmPackage === 'string') {
      const pkg = h.npmPackage.trim();
      if (pkg && !pkg.includes('://') && /^[a-z0-9@/_.-]+$/i.test(pkg)) {
        merged.host.npmPackage = pkg;
      } else {
        merged.host.npmPackage = 'jeobts';
      }
    } else if (!merged.host.npmPackage || merged.host.npmPackage.includes('://')) {
      merged.host.npmPackage = 'jeobts';
    }
    const relUrl = safeHttpsUrl(h.releaseUrl);
    if (relUrl) merged.host.releaseUrl = relUrl;
    const latestUrl = safeHttpsUrl(h.latestReleaseUrl);
    if (latestUrl) merged.host.latestReleaseUrl = latestUrl;
    const sumsUrl = safeHttpsUrl(h.sha256SumsUrl);
    if (sumsUrl) merged.host.sha256SumsUrl = sumsUrl;
    if (h.assets && typeof h.assets === 'object') {
      for (const key of Object.keys(HOST_ASSET_NAMES)) {
        if (h.assets[key]) {
          merged.host.assets[key] = mergeAsset(merged.host.assets[key], h.assets[key]);
        }
      }
    }
  }
  if (payload.app && typeof payload.app === 'object') {
    const a = payload.app;
    if (typeof a.version === 'string' && a.version.trim()) merged.app.version = a.version.trim();
    if (Number.isInteger(Number(a.build)) && Number(a.build) > 0) merged.app.build = Number(a.build);
    if (typeof a.pubspecVersion === 'string' && a.pubspecVersion.trim()) merged.app.pubspecVersion = a.pubspecVersion.trim();
    if (typeof a.tag === 'string' && a.tag.trim()) merged.app.tag = a.tag.trim();
    if (typeof a.versionedTag === 'string' && a.versionedTag.trim()) merged.app.versionedTag = a.versionedTag.trim();
    if (typeof a.publishedAt === 'string' && a.publishedAt.trim()) merged.app.publishedAt = a.publishedAt.trim();
    const relUrl = safeHttpsUrl(a.releaseUrl);
    if (relUrl) merged.app.releaseUrl = relUrl;
    const manifestUrl = safeHttpsUrl(a.manifestUrl);
    if (manifestUrl) merged.app.manifestUrl = manifestUrl;
    const sumsUrl = safeHttpsUrl(a.sha256SumsUrl);
    if (sumsUrl) merged.app.sha256SumsUrl = sumsUrl;
    if (a.assets && typeof a.assets === 'object') {
      for (const key of Object.keys(APP_ASSET_NAMES)) {
        if (a.assets[key]) {
          merged.app.assets[key] = mergeAsset(merged.app.assets[key], a.assets[key], { rejectZip: true });
        }
      }
    }
    if (a.apple && typeof a.apple === 'object') {
      const apple = a.apple;
      if (typeof apple.channel === 'string' && apple.channel.trim()) merged.app.apple.channel = apple.channel.trim();
      if (typeof apple.bundleId === 'string' && apple.bundleId.trim()) merged.app.apple.bundleId = apple.bundleId.trim();
      if (typeof apple.minIos === 'string' && apple.minIos.trim()) merged.app.apple.minIos = apple.minIos.trim();
      if (typeof apple.minMacos === 'string' && apple.minMacos.trim()) merged.app.apple.minMacos = apple.minMacos.trim();
      const tfAppUrl = safeHttpsUrl(apple.testFlightAppUrl, { rejectPersonalInvite: true });
      if (tfAppUrl) merged.app.apple.testFlightAppUrl = tfAppUrl;
      const publicBeta = safeHttpsUrl(apple.publicBetaUrl, { rejectPersonalInvite: true });
      if (publicBeta) merged.app.apple.publicBetaUrl = publicBeta;
      const inviteReq = safeHttpsUrl(apple.requestInviteUrl, { rejectPersonalInvite: true });
      if (inviteReq) merged.app.apple.requestInviteUrl = inviteReq;
    }
  }
}

function applyAppManifest(merged, manifest) {
  if (!manifest || typeof manifest !== 'object') return;
  if (typeof manifest.version === 'string' && manifest.version.trim()) merged.app.version = manifest.version.trim();
  if (Number.isInteger(Number(manifest.build)) && Number(manifest.build) > 0) merged.app.build = Number(manifest.build);
  if (typeof manifest.pubspecVersion === 'string' && manifest.pubspecVersion.trim()) {
    merged.app.pubspecVersion = manifest.pubspecVersion.trim();
  } else if (merged.app.version && merged.app.build !== null) {
    merged.app.pubspecVersion = `${merged.app.version}+${merged.app.build}`;
  }
  if (typeof manifest.tag === 'string' && manifest.tag.trim()) merged.app.tag = manifest.tag.trim();
  if (typeof manifest.versionedTag === 'string' && manifest.versionedTag.trim()) {
    merged.app.versionedTag = manifest.versionedTag.trim();
  }
  if (typeof manifest.publishedAt === 'string' && manifest.publishedAt.trim()) {
    merged.app.publishedAt = manifest.publishedAt.trim();
  }
  const relUrl = safeHttpsUrl(manifest.releaseUrl);
  if (relUrl) merged.app.releaseUrl = relUrl;
  const sumsUrl = safeHttpsUrl(manifest.sha256SumsUrl);
  if (sumsUrl) merged.app.sha256SumsUrl = sumsUrl;

  if (manifest.assets && typeof manifest.assets === 'object') {
    for (const [key, defaultName] of Object.entries(APP_ASSET_NAMES)) {
      const candidate =
        manifest.assets[key] ||
        manifest.assets[defaultName] ||
        Object.values(manifest.assets).find((item) => item?.name === defaultName);
      if (candidate) {
        merged.app.assets[key] = mergeAsset(merged.app.assets[key], candidate, { rejectZip: true });
      }
    }
  }
}

function applyReleases(merged, releases) {
  const hostRel = findHostRelease(releases);
  if (hostRel) {
    const assetsByName = indexReleaseAssets(hostRel);
    merged.host.tag = hostRel.tag_name;
    merged.host.version = hostRel.tag_name.replace(/^v/, '');
    merged.host.publishedAt = hostRel.published_at || merged.host.publishedAt;
    merged.host.releaseUrl = safeHttpsUrl(hostRel.html_url) || merged.host.releaseUrl;
    merged.host.latestReleaseUrl = `https://github.com/${REPO}/releases/latest`;
    if (assetsByName.has('SHA256SUMS')) {
      merged.host.sha256SumsUrl = safeHttpsUrl(assetsByName.get('SHA256SUMS').browser_download_url) || merged.host.sha256SumsUrl;
    }
    const tgzName = `jeobts-${merged.host.version}.tgz`;
    if (assetsByName.has(tgzName)) {
      merged.host.npmTarballUrl = safeHttpsUrl(assetsByName.get(tgzName).browser_download_url) || merged.host.npmTarballUrl;
    }
    for (const [key, name] of Object.entries(HOST_ASSET_NAMES)) {
      if (assetsByName.has(name)) {
        const asset = assetsByName.get(name);
        // Keep stable /releases/latest/download/ URLs for one-click host installers,
        // while syncing verified size and SHA-256 from the latest stable release.
        const sizeBytes = normalizeSizeBytes(asset.size) ?? merged.host.assets[key].sizeBytes;
        const sha256 = normalizeSha256(asset.digest) || merged.host.assets[key].sha256;
        merged.host.assets[key] = {
          name,
          url: `https://github.com/${REPO}/releases/latest/download/${name}`,
          sizeBytes,
          sizeLabel: formatSize(sizeBytes),
          sha256
        };
      }
    }
  }

  const appLatest = findAppLatestRelease(releases);
  if (appLatest) {
    const assetsByName = indexReleaseAssets(appLatest);
    merged.app.tag = 'app-latest';
    merged.app.publishedAt = appLatest.published_at || merged.app.publishedAt;
    merged.app.releaseUrl = safeHttpsUrl(appLatest.html_url) || merged.app.releaseUrl;
    if (assetsByName.has('SHA256SUMS')) {
      merged.app.sha256SumsUrl = safeHttpsUrl(assetsByName.get('SHA256SUMS').browser_download_url) || merged.app.sha256SumsUrl;
    }
    if (assetsByName.has('app-manifest.json')) {
      merged.app.manifestUrl = safeHttpsUrl(assetsByName.get('app-manifest.json').browser_download_url) || merged.app.manifestUrl;
    }
    for (const [key, name] of Object.entries(APP_ASSET_NAMES)) {
      if (assetsByName.has(name)) {
        merged.app.assets[key] = mergeAsset(merged.app.assets[key], assetsByName.get(name), { rejectZip: true });
      }
    }
  } else {
    // Only refresh versionedTag/date metadata when app-latest is not yet published;
    // keep clean app-latest direct installer URLs and never substitute .zip archives.
    const versionedApp = findVersionedAppRelease(releases);
    if (versionedApp) {
      const parsed = parseVersionedAppTag(versionedApp.tag_name);
      merged.app.versionedTag = versionedApp.tag_name;
      if (parsed.version && !merged.app.version) merged.app.version = parsed.version;
      if (parsed.build !== undefined && parsed.build !== null && merged.app.build === null) merged.app.build = parsed.build;
      if (parsed.pubspecVersion && !merged.app.pubspecVersion) merged.app.pubspecVersion = parsed.pubspecVersion;
      if (versionedApp.published_at && !merged.app.publishedAt) merged.app.publishedAt = versionedApp.published_at;
    }
  }
}

async function main() {
  const existing = readExisting();
  const base = existing ? structuredClone(existing) : defaultSeed();
  const merged = defaultSeed();

  // Preserve existing fields before overlaying live data.
  applyDownloadsJson(merged, base);
  if (typeof base.syncedAt === 'string' && base.syncedAt) merged.syncedAt = base.syncedAt;

  const sources = [
    { name: 'downloads.json', url: DOWNLOADS_JSON_URL },
    { name: 'releases', url: RELEASES_API_URL },
    { name: 'app-manifest.json', url: APP_MANIFEST_URL }
  ];

  const results = await Promise.allSettled(sources.map((src) => fetchJson(src.url)));
  const errors = [];
  let liveCount = 0;

  let downloadsPayload = null;
  let releasesPayload = null;
  let manifestPayload = null;

  results.forEach((result, index) => {
    const src = sources[index];
    if (result.status === 'fulfilled') {
      liveCount += 1;
      if (src.name === 'downloads.json') downloadsPayload = result.value;
      if (src.name === 'releases') releasesPayload = result.value;
      if (src.name === 'app-manifest.json') manifestPayload = result.value;
    } else {
      errors.push(`${src.name}: ${result.reason?.message || result.reason}`);
    }
  });

  // Merge order: releases -> downloads.json -> app-manifest.json (most authoritative last).
  if (releasesPayload) applyReleases(merged, releasesPayload);
  if (downloadsPayload) applyDownloadsJson(merged, downloadsPayload);
  if (manifestPayload) applyAppManifest(merged, manifestPayload);

  // Enforce clean invariants on final output.
  merged.schemaVersion = 1;
  merged.sourceRepo = REPO;
  merged.productPage = PRODUCT_PAGE;
  merged.app.apple.testFlightAppUrl =
    safeHttpsUrl(merged.app.apple.testFlightAppUrl, { rejectPersonalInvite: true }) ||
    'https://apps.apple.com/app/testflight/id899247664';
  merged.app.apple.publicBetaUrl = safeHttpsUrl(merged.app.apple.publicBetaUrl, { rejectPersonalInvite: true });
  merged.app.apple.requestInviteUrl =
    safeHttpsUrl(merged.app.apple.requestInviteUrl, { rejectPersonalInvite: true }) ||
    'https://akillness.github.io/contact/';

  for (const [key, name] of Object.entries(APP_ASSET_NAMES)) {
    const asset = merged.app.assets[key];
    asset.name = asset.name && !/\.zip$/i.test(asset.name) ? asset.name : name;
    asset.url =
      safeHttpsUrl(asset.url, { rejectZip: true }) ||
      `https://github.com/${REPO}/releases/download/app-latest/${name}`;
    asset.sizeLabel = formatSize(asset.sizeBytes);
  }
  for (const [key, name] of Object.entries(HOST_ASSET_NAMES)) {
    const asset = merged.host.assets[key];
    asset.name = asset.name || name;
    asset.url =
      safeHttpsUrl(asset.url) ||
      `https://github.com/${REPO}/releases/latest/download/${name}`;
    asset.sizeLabel = formatSize(asset.sizeBytes);
  }

  if (liveCount > 0) {
    merged.source = 'live';
    merged.syncedAt = new Date().toISOString();
  } else {
    merged.source = 'fallback';
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');

  if (errors.length) {
    console.warn(`[sync-jeobts] Partial/fallback sync (${liveCount}/${sources.length} live): ${errors.join(' | ')}`);
    if (STRICT) {
      process.exitCode = 1;
      return;
    }
  } else {
    console.log(`[sync-jeobts] Synced ${OUTPUT_PATH} from all ${sources.length} live sources (host v${merged.host.version}, app ${merged.app.pubspecVersion || merged.app.version}).`);
    return;
  }

  console.log(`[sync-jeobts] Wrote ${OUTPUT_PATH} (source=${merged.source}, host=${merged.host.tag || 'n/a'}, app=${merged.app.tag}).`);
}

main().catch((error) => {
  console.warn(`[sync-jeobts] Unexpected failure: ${error.message}`);
  if (STRICT) process.exitCode = 1;
});

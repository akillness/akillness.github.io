#!/usr/bin/env node

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'akillness/jeoBts';
const PRODUCT_PAGE = 'https://akillness.github.io/jeobts/';
const RELEASE_FEED_URL = `https://raw.githubusercontent.com/${REPO}/release-feed/downloads.json`;
const RELEASES_API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=20`;
const FALLBACK_DOWNLOADS_JSON_URL = `https://raw.githubusercontent.com/${REPO}/main/docs/downloads.json`;
const APP_MANIFEST_URL = `https://github.com/${REPO}/releases/download/app-latest/app-manifest.json`;
const REQUEST_TIMEOUT_MS = 10_000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_PATH = path.resolve(__dirname, '../_data/jeobts.json');

const args = process.argv.slice(2);
const STRICT = args.includes('--strict');
const GITHUB_OUTPUT = args.includes('--github-output');
const CHECK_DEPLOYED_INDEX = args.indexOf('--check-deployed');
const CHECK_DEPLOYED_URL = CHECK_DEPLOYED_INDEX >= 0 ? args[CHECK_DEPLOYED_INDEX + 1] || '' : '';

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

function sanitizeNpmPackage(value) {
  if (typeof value !== 'string') return 'jeobts';
  const pkg = value.trim();
  if (!pkg || pkg.includes('://')) return 'jeobts';
  return /^[a-z0-9@/_.-]+$/i.test(pkg) ? pkg : 'jeobts';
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

function stableSortValue(value) {
  if (Array.isArray(value)) return value.map(stableSortValue);
  if (value && typeof value === 'object') {
    const sorted = {};
    for (const key of Object.keys(value).sort()) {
      sorted[key] = stableSortValue(value[key]);
    }
    return sorted;
  }
  return value;
}

function canonicalAssetShas(data) {
  const assetShas = {};
  for (const key of Object.keys(HOST_ASSET_NAMES).sort()) {
    assetShas[`host.${key}`] = normalizeSha256(data?.host?.assets?.[key]?.sha256);
  }
  for (const key of Object.keys(APP_ASSET_NAMES).sort()) {
    assetShas[`app.${key}`] = normalizeSha256(data?.app?.assets?.[key]?.sha256);
  }
  return assetShas;
}

function extractFingerprintInput(data) {
  const rawHostTag = String(data?.host?.tag || '').trim();
  const rawHostVer = String(data?.host?.version || '').trim().replace(/^v/i, '');
  const hostTag = rawHostTag || (rawHostVer ? `v${rawHostVer}` : '');
  return {
    appPubspecVersion: String(data?.app?.pubspecVersion || data?.app?.version || '').trim(),
    appPublishedAt: String(data?.app?.publishedAt || '').trim(),
    assetShas: canonicalAssetShas(data),
    hostPublishedAt: String(data?.host?.publishedAt || '').trim(),
    hostTag,
    publicBetaUrl: safeHttpsUrl(data?.app?.apple?.publicBetaUrl, { rejectPersonalInvite: true })
  };
}

function computeFingerprint(data) {
  const canonical = stableSortValue(extractFingerprintInput(data));
  return crypto.createHash('sha256').update(JSON.stringify(canonical)).digest('hex');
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
    fingerprint: '',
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
    cache: 'no-store',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status} from ${url}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

function mergeAsset(base, incoming, { rejectZip = false, fillMissingOnly = false } = {}) {
  const name = typeof incoming?.name === 'string' && incoming.name.trim()
    ? incoming.name.trim()
    : base.name;
  const candidateUrl = safeHttpsUrl(incoming?.url || incoming?.browser_download_url, { rejectZip });
  const incomingSize = normalizeSizeBytes(incoming?.sizeBytes ?? incoming?.size);
  const incomingSha = normalizeSha256(incoming?.sha256 ?? incoming?.digest);

  const sizeBytes = fillMissingOnly
    ? (base.sizeBytes ?? incomingSize ?? null)
    : (incomingSize ?? base.sizeBytes ?? null);
  const sha256 = fillMissingOnly
    ? (base.sha256 || incomingSha || '')
    : (incomingSha || base.sha256 || '');
  const url = fillMissingOnly
    ? (base.url || candidateUrl)
    : (candidateUrl || base.url);
  const fallbackLabel = typeof incoming?.sizeLabel === 'string' && incoming.sizeLabel.trim()
    ? incoming.sizeLabel.trim()
    : '';

  return {
    name: fillMissingOnly ? (base.name || name) : name,
    url,
    sizeBytes,
    sizeLabel: formatSize(sizeBytes) || (fillMissingOnly ? (base.sizeLabel || fallbackLabel) : (fallbackLabel || base.sizeLabel || '')),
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

const MODERN_HOST_ASSET_SENTINELS = new Set([
  'jeobts-windows-setup.exe',
  'jeobts-macos.pkg',
  'jeobts-linux-x64.deb',
  'install.sh'
]);

function hasModernHostAssets(rel) {
  return Array.isArray(rel?.assets) && rel.assets.some((asset) => MODERN_HOST_ASSET_SENTINELS.has(asset?.name));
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
  const modern = stable.filter(hasModernHostAssets);
  const candidates = modern.length ? modern : stable;
  // Prefer most recently published modern JeoBts release (avoids legacy pre-reset v0.5.0 tags
  // from 2026-12-28 that lack jeobts-* installers); break timestamp ties by semver descending.
  return candidates.sort((a, b) => {
    const timeDiff = parseTimeMs(b.published_at) - parseTimeMs(a.published_at);
    if (timeDiff !== 0) return timeDiff;
    return compareSemver(b.tag_name, a.tag_name);
  })[0];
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
  return matches.sort((a, b) => {
    const pa = parseVersionedAppTag(a.tag_name);
    const pb = parseVersionedAppTag(b.tag_name);
    const verDiff = compareAppVersion(pb.pubspecVersion, pa.pubspecVersion);
    if (verDiff !== 0) return verDiff;
    return parseTimeMs(b.published_at) - parseTimeMs(a.published_at);
  })[0];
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

function parseAppReleaseTitle(title) {
  if (typeof title !== 'string') return {};
  const match = title.match(/\(([0-9]+\.[0-9]+\.[0-9]+)\+([0-9]+)\)/);
  if (!match) return {};
  const version = match[1];
  const build = Number(match[2]);
  return {
    version,
    build: Number.isInteger(build) && build > 0 ? build : null,
    pubspecVersion: `${version}+${match[2]}`
  };
}

function applyDownloadsPayload(merged, payload, { fillMissingOnly = false } = {}) {
  if (!payload || typeof payload !== 'object') return;
  if (payload.host && typeof payload.host === 'object') {
    const h = payload.host;
    const incomingVer = typeof h.version === 'string' ? h.version.trim().replace(/^v/i, '') : '';
    const sameHostVersion = !incomingVer || !merged.host.version || compareSemver(incomingVer, merged.host.version) === 0;
    const overwriteHost = !fillMissingOnly || !merged.host.version;

    if (overwriteHost) {
      if (incomingVer) merged.host.version = incomingVer;
      if (typeof h.tag === 'string' && h.tag.trim()) merged.host.tag = h.tag.trim();
      if (typeof h.publishedAt === 'string' && h.publishedAt.trim()) merged.host.publishedAt = h.publishedAt.trim();
      const relUrl = safeHttpsUrl(h.releaseUrl);
      if (relUrl) merged.host.releaseUrl = relUrl;
      const latestUrl = safeHttpsUrl(h.latestReleaseUrl);
      if (latestUrl) merged.host.latestReleaseUrl = latestUrl;
      const sumsUrl = safeHttpsUrl(h.sha256SumsUrl);
      if (sumsUrl) merged.host.sha256SumsUrl = sumsUrl;
      const tarballUrl = safeHttpsUrl(h.npmTarballUrl);
      if (tarballUrl) merged.host.npmTarballUrl = tarballUrl;
    } else if (sameHostVersion) {
      if (!merged.host.tag && typeof h.tag === 'string' && h.tag.trim()) merged.host.tag = h.tag.trim();
      if (!merged.host.publishedAt && typeof h.publishedAt === 'string' && h.publishedAt.trim()) merged.host.publishedAt = h.publishedAt.trim();
      if (!merged.host.npmTarballUrl) {
        const tarballUrl = safeHttpsUrl(h.npmTarballUrl);
        if (tarballUrl) merged.host.npmTarballUrl = tarballUrl;
      }
    }

    if (typeof h.npmPackage === 'string') {
      const sanitized = sanitizeNpmPackage(h.npmPackage);
      if (!fillMissingOnly || !merged.host.npmPackage || merged.host.npmPackage.includes('://')) {
        merged.host.npmPackage = sanitized;
      }
    } else {
      merged.host.npmPackage = sanitizeNpmPackage(merged.host.npmPackage);
    }

    if (h.assets && typeof h.assets === 'object' && (overwriteHost || sameHostVersion)) {
      for (const key of Object.keys(HOST_ASSET_NAMES)) {
        if (h.assets[key]) {
          merged.host.assets[key] = mergeAsset(merged.host.assets[key], h.assets[key], {
            fillMissingOnly
          });
        }
      }
    }
  }

  if (payload.app && typeof payload.app === 'object') {
    const a = payload.app;
    const incomingPubspec = typeof a.pubspecVersion === 'string' && a.pubspecVersion.trim()
      ? a.pubspecVersion.trim().replace(/^v/i, '')
      : (typeof a.version === 'string' ? a.version.trim().replace(/^v/i, '') : '');
    const currentPubspec = merged.app.pubspecVersion || merged.app.version;
    const sameAppVersion = !incomingPubspec || !currentPubspec || compareAppVersion(incomingPubspec, currentPubspec) === 0;
    const overwriteApp = !fillMissingOnly || !currentPubspec;

    if (overwriteApp) {
      if (typeof a.version === 'string' && a.version.trim()) merged.app.version = a.version.trim().replace(/^v/i, '');
      if (Number.isInteger(Number(a.build)) && Number(a.build) > 0) merged.app.build = Number(a.build);
      if (typeof a.pubspecVersion === 'string' && a.pubspecVersion.trim()) {
        merged.app.pubspecVersion = a.pubspecVersion.trim().replace(/^v/i, '');
      }
      if (typeof a.tag === 'string' && a.tag.trim()) merged.app.tag = a.tag.trim();
      if (typeof a.versionedTag === 'string' && a.versionedTag.trim()) merged.app.versionedTag = a.versionedTag.trim();
      if (typeof a.publishedAt === 'string' && a.publishedAt.trim()) merged.app.publishedAt = a.publishedAt.trim();
      const relUrl = safeHttpsUrl(a.releaseUrl);
      if (relUrl) merged.app.releaseUrl = relUrl;
      const manifestUrl = safeHttpsUrl(a.manifestUrl);
      if (manifestUrl) merged.app.manifestUrl = manifestUrl;
      const sumsUrl = safeHttpsUrl(a.sha256SumsUrl);
      if (sumsUrl) merged.app.sha256SumsUrl = sumsUrl;
    } else if (sameAppVersion) {
      if (!merged.app.versionedTag && typeof a.versionedTag === 'string' && a.versionedTag.trim()) {
        merged.app.versionedTag = a.versionedTag.trim();
      }
      if (!merged.app.publishedAt && typeof a.publishedAt === 'string' && a.publishedAt.trim()) {
        merged.app.publishedAt = a.publishedAt.trim();
      }
    }

    if (a.assets && typeof a.assets === 'object' && (overwriteApp || sameAppVersion)) {
      for (const key of Object.keys(APP_ASSET_NAMES)) {
        if (a.assets[key]) {
          merged.app.assets[key] = mergeAsset(merged.app.assets[key], a.assets[key], {
            rejectZip: true,
            fillMissingOnly
          });
        }
      }
    }

    if (a.apple && typeof a.apple === 'object') {
      const apple = a.apple;
      const pickText = (cur, inc) => {
        const clean = typeof inc === 'string' ? inc.trim() : '';
        if (fillMissingOnly) return cur || clean;
        return clean || cur;
      };
      merged.app.apple.channel = pickText(merged.app.apple.channel, apple.channel);
      merged.app.apple.bundleId = pickText(merged.app.apple.bundleId, apple.bundleId);
      merged.app.apple.minIos = pickText(merged.app.apple.minIos, apple.minIos);
      merged.app.apple.minMacos = pickText(merged.app.apple.minMacos, apple.minMacos);
      const tfAppUrl = safeHttpsUrl(apple.testFlightAppUrl, { rejectPersonalInvite: true });
      if (tfAppUrl && (!fillMissingOnly || !merged.app.apple.testFlightAppUrl)) {
        merged.app.apple.testFlightAppUrl = tfAppUrl;
      }
      const publicBeta = safeHttpsUrl(apple.publicBetaUrl, { rejectPersonalInvite: true });
      if (publicBeta && (!fillMissingOnly || !merged.app.apple.publicBetaUrl)) {
        merged.app.apple.publicBetaUrl = publicBeta;
      }
      const inviteReq = safeHttpsUrl(apple.requestInviteUrl, { rejectPersonalInvite: true });
      if (inviteReq && (!fillMissingOnly || !merged.app.apple.requestInviteUrl)) {
        merged.app.apple.requestInviteUrl = inviteReq;
      }
    }
  }
}

function applyReleasesCrossCheck(merged, releases) {
  let overlaidNewer = false;

  const hostRel = findHostRelease(releases);
  if (hostRel) {
    const relVersion = hostRel.tag_name.replace(/^v/i, '');
    const verCmp = compareSemver(relVersion, merged.host.version);
    const timeCmp = parseTimeMs(hostRel.published_at) - parseTimeMs(merged.host.publishedAt);
    const shouldOverlayHost =
      !merged.host.version ||
      timeCmp > 0 ||
      (timeCmp === 0 && verCmp > 0);
    const assetsByName = indexReleaseAssets(hostRel);

    if (shouldOverlayHost) {
      merged.host.tag = hostRel.tag_name;
      merged.host.version = relVersion;
      merged.host.publishedAt = hostRel.published_at || merged.host.publishedAt;
      merged.host.releaseUrl = safeHttpsUrl(hostRel.html_url) || merged.host.releaseUrl;
      merged.host.latestReleaseUrl = `https://github.com/${REPO}/releases/latest`;
      if (assetsByName.has('SHA256SUMS')) {
        merged.host.sha256SumsUrl = safeHttpsUrl(assetsByName.get('SHA256SUMS').browser_download_url) || merged.host.sha256SumsUrl;
      }
      const tgzName = `jeobts-${relVersion}.tgz`;
      if (assetsByName.has(tgzName)) {
        merged.host.npmTarballUrl = safeHttpsUrl(assetsByName.get(tgzName).browser_download_url) || merged.host.npmTarballUrl;
      }
      for (const [key, name] of Object.entries(HOST_ASSET_NAMES)) {
        if (assetsByName.has(name)) {
          const asset = assetsByName.get(name);
          const sizeBytes = normalizeSizeBytes(asset.size) ?? merged.host.assets[key].sizeBytes;
          const sha256 = normalizeSha256(asset.digest) || (verCmp === 0 ? merged.host.assets[key].sha256 : '');
          merged.host.assets[key] = {
            name,
            url: `https://github.com/${REPO}/releases/latest/download/${name}`,
            sizeBytes,
            sizeLabel: formatSize(sizeBytes),
            sha256
          };
        }
      }
      if (timeCmp > 0 || (timeCmp === 0 && verCmp > 0)) overlaidNewer = true;
    } else if (verCmp === 0) {
      // Fill missing asset size/SHA-256 for the exact same host version without downgrading.
      for (const [key, name] of Object.entries(HOST_ASSET_NAMES)) {
        if (assetsByName.has(name)) {
          merged.host.assets[key] = mergeAsset(
            merged.host.assets[key],
            {
              ...assetsByName.get(name),
              url: `https://github.com/${REPO}/releases/latest/download/${name}`
            },
            { fillMissingOnly: true }
          );
        }
      }
      const tgzName = `jeobts-${relVersion}.tgz`;
      if (!merged.host.npmTarballUrl && assetsByName.has(tgzName)) {
        merged.host.npmTarballUrl = safeHttpsUrl(assetsByName.get(tgzName).browser_download_url) || '';
      }
    }
  }

  const appLatest = findAppLatestRelease(releases);
  const versionedApp = findVersionedAppRelease(releases);
  if (appLatest) {
    const titleMeta = parseAppReleaseTitle(appLatest.name);
    const versionedMeta = versionedApp ? parseVersionedAppTag(versionedApp.tag_name) : {};
    const relPubspec = titleMeta.pubspecVersion || versionedMeta.pubspecVersion || '';
    const relVersion = titleMeta.version || versionedMeta.version || '';
    const relBuild = titleMeta.build ?? versionedMeta.build ?? null;
    const currentPubspec = merged.app.pubspecVersion || merged.app.version;

    const verCmp = relPubspec ? compareAppVersion(relPubspec, currentPubspec) : 0;
    const timeCmp = parseTimeMs(appLatest.published_at) - parseTimeMs(merged.app.publishedAt);
    const shouldOverlayApp = !currentPubspec || verCmp > 0 || (verCmp === 0 && timeCmp > 0);
    const assetsByName = indexReleaseAssets(appLatest);

    if (shouldOverlayApp) {
      merged.app.tag = 'app-latest';
      if (relVersion) merged.app.version = relVersion;
      if (relBuild !== null) merged.app.build = relBuild;
      if (relPubspec) merged.app.pubspecVersion = relPubspec;
      if (versionedApp && (!relPubspec || compareAppVersion(versionedMeta.pubspecVersion, relPubspec) === 0)) {
        merged.app.versionedTag = versionedApp.tag_name;
      }
      if (appLatest.published_at) merged.app.publishedAt = appLatest.published_at;
      merged.app.releaseUrl = safeHttpsUrl(appLatest.html_url) || merged.app.releaseUrl;
      if (assetsByName.has('SHA256SUMS')) {
        merged.app.sha256SumsUrl = safeHttpsUrl(assetsByName.get('SHA256SUMS').browser_download_url) || merged.app.sha256SumsUrl;
      }
      if (assetsByName.has('app-manifest.json')) {
        merged.app.manifestUrl = safeHttpsUrl(assetsByName.get('app-manifest.json').browser_download_url) || merged.app.manifestUrl;
      }
      for (const [key, name] of Object.entries(APP_ASSET_NAMES)) {
        if (assetsByName.has(name)) {
          const asset = assetsByName.get(name);
          const sizeBytes = normalizeSizeBytes(asset.size) ?? (verCmp === 0 ? merged.app.assets[key].sizeBytes : null);
          const sha256 = normalizeSha256(asset.digest) || (verCmp === 0 ? merged.app.assets[key].sha256 : '');
          merged.app.assets[key] = {
            name,
            url: safeHttpsUrl(asset.browser_download_url, { rejectZip: true }) || merged.app.assets[key].url,
            sizeBytes,
            sizeLabel: formatSize(sizeBytes),
            sha256
          };
        }
      }
      if (timeCmp > 0 || (timeCmp === 0 && verCmp > 0)) overlaidNewer = true;
    } else if (!relPubspec || verCmp === 0) {
      for (const [key, name] of Object.entries(APP_ASSET_NAMES)) {
        if (assetsByName.has(name)) {
          merged.app.assets[key] = mergeAsset(merged.app.assets[key], assetsByName.get(name), {
            rejectZip: true,
            fillMissingOnly: true
          });
        }
      }
    }
  } else if (versionedApp) {
    const parsed = parseVersionedAppTag(versionedApp.tag_name);
    if (!merged.app.pubspecVersion && parsed.pubspecVersion) {
      merged.app.versionedTag = versionedApp.tag_name;
      merged.app.version = parsed.version;
      merged.app.build = parsed.build;
      merged.app.pubspecVersion = parsed.pubspecVersion;
      if (!merged.app.publishedAt && versionedApp.published_at) {
        merged.app.publishedAt = versionedApp.published_at;
      }
    }
  }

  return overlaidNewer;
}

function enforceInvariants(merged) {
  merged.schemaVersion = 1;
  merged.sourceRepo = REPO;
  merged.productPage = PRODUCT_PAGE;
  merged.host.npmPackage = sanitizeNpmPackage(merged.host.npmPackage);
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
    asset.sha256 = normalizeSha256(asset.sha256);
  }
  for (const [key, name] of Object.entries(HOST_ASSET_NAMES)) {
    const asset = merged.host.assets[key];
    asset.name = asset.name || name;
    asset.url =
      safeHttpsUrl(asset.url) ||
      `https://github.com/${REPO}/releases/latest/download/${name}`;
    asset.sizeLabel = formatSize(asset.sizeBytes);
    asset.sha256 = normalizeSha256(asset.sha256);
  }
  merged.fingerprint = computeFingerprint(merged);
  return merged;
}

async function fetchUpstreamSources() {
  const sources = [
    { name: 'release-feed', url: RELEASE_FEED_URL },
    { name: 'releases', url: RELEASES_API_URL },
    { name: 'fallback-docs', url: FALLBACK_DOWNLOADS_JSON_URL }
  ];
  const results = await Promise.allSettled(sources.map((src) => fetchJson(src.url)));
  const errors = [];
  const payloads = { releaseFeed: null, releases: null, fallbackDocs: null };
  const sourcesUsed = [];

  results.forEach((result, index) => {
    const src = sources[index];
    if (result.status === 'fulfilled') {
      sourcesUsed.push(src.name);
      if (src.name === 'release-feed') payloads.releaseFeed = result.value;
      if (src.name === 'releases') payloads.releases = result.value;
      if (src.name === 'fallback-docs') payloads.fallbackDocs = result.value;
    } else {
      errors.push(`${src.name}: ${result.reason?.message || result.reason}`);
    }
  });

  return { payloads, sourcesUsed, errors };
}

function buildMergedFromPayloads(base, payloads) {
  const merged = defaultSeed();
  if (base) {
    applyDownloadsPayload(merged, base, { fillMissingOnly: false });
    if (typeof base.syncedAt === 'string' && base.syncedAt) merged.syncedAt = base.syncedAt;
  }

  // Live-wins merge priority:
  // 1) Primary: release-feed/downloads.json
  // 2) Secondary/Cross-check: GitHub Releases API (only overlays strictly newer or fills missing size/SHA)
  // 3) Fallback metadata only: main/docs/downloads.json (NEVER overwrites live versions/sizes/SHAs)
  if (payloads.releaseFeed) {
    applyDownloadsPayload(merged, payloads.releaseFeed, { fillMissingOnly: false });
  }
  if (payloads.releases) {
    applyReleasesCrossCheck(merged, payloads.releases);
  }
  if (payloads.fallbackDocs) {
    applyDownloadsPayload(merged, payloads.fallbackDocs, { fillMissingOnly: true });
  }

  const feedFp = normalizeSha256(payloads.releaseFeed?.fingerprint);
  enforceInvariants(merged);
  return { merged, feedFingerprint: feedFp };
}

function summarizeSnapshot(data, extras = {}) {
  const fpInput = extractFingerprintInput(data);
  return {
    hostTag: fpInput.hostTag,
    hostPublishedAt: fpInput.hostPublishedAt,
    appPubspecVersion: fpInput.appPubspecVersion,
    appPublishedAt: fpInput.appPublishedAt,
    publicBetaUrl: fpInput.publicBetaUrl,
    fingerprint: normalizeSha256(data?.fingerprint) || computeFingerprint(data),
    ...extras
  };
}

function writeGithubOutput(shouldBuild) {
  if (!GITHUB_OUTPUT) return;
  const outputFile = process.env.GITHUB_OUTPUT;
  if (!outputFile) return;
  fs.appendFileSync(outputFile, `should_build=${shouldBuild ? 'true' : 'false'}\n`, 'utf8');
}

function compareDeployedVsUpstream(deployed, upstream) {
  const deployedFpRaw = normalizeSha256(deployed?.fingerprint);
  const depInput = extractFingerprintInput(deployed);
  const upInput = extractFingerprintInput(upstream);

  if (!deployedFpRaw) {
    return { changed: true, reason: 'deployed snapshot has no fingerprint yet' };
  }
  if (depInput.hostTag !== upInput.hostTag) {
    return { changed: true, reason: `hostTag changed: ${depInput.hostTag || 'none'} -> ${upInput.hostTag || 'none'}` };
  }
  if (depInput.appPubspecVersion !== upInput.appPubspecVersion) {
    return { changed: true, reason: `appPubspecVersion changed: ${depInput.appPubspecVersion || 'none'} -> ${upInput.appPubspecVersion || 'none'}` };
  }
  if (depInput.hostPublishedAt !== upInput.hostPublishedAt) {
    return { changed: true, reason: `hostPublishedAt changed: ${depInput.hostPublishedAt || 'none'} -> ${upInput.hostPublishedAt || 'none'}` };
  }
  if (depInput.appPublishedAt !== upInput.appPublishedAt) {
    return { changed: true, reason: `appPublishedAt changed: ${depInput.appPublishedAt || 'none'} -> ${upInput.appPublishedAt || 'none'}` };
  }
  if (depInput.publicBetaUrl !== upInput.publicBetaUrl) {
    return { changed: true, reason: 'publicBetaUrl changed' };
  }
  for (const key of Object.keys(upInput.assetShas)) {
    if ((depInput.assetShas[key] || '') !== (upInput.assetShas[key] || '')) {
      return { changed: true, reason: `asset SHA-256 changed: ${key}` };
    }
  }
  const depComputed = computeFingerprint(deployed);
  const upComputed = computeFingerprint(upstream);
  if (depComputed !== upComputed) {
    return { changed: true, reason: `fingerprint changed: ${depComputed.slice(0, 12)} -> ${upComputed.slice(0, 12)}` };
  }
  return { changed: false, reason: 'deployed snapshot matches upstream live feed' };
}

async function runCheckDeployed(deployedUrl) {
  if (!safeHttpsUrl(deployedUrl)) {
    const out = { changed: false, reason: 'invalid deployed URL (must be https)', deployed: null, upstream: null };
    console.log(JSON.stringify(out, null, 2));
    writeGithubOutput(false);
    return;
  }

  let deployed = null;
  let deployedStatus = null;
  try {
    deployed = await fetchJson(deployedUrl);
  } catch (error) {
    deployedStatus = error?.status ?? null;
    if (deployedStatus !== 404) {
      const out = {
        changed: false,
        reason: `deployed endpoint temporarily unreachable (${error.message}); skipping build safely`,
        deployed: null,
        upstream: null
      };
      console.log(JSON.stringify(out, null, 2));
      writeGithubOutput(false);
      return;
    }
  }

  const { payloads, sourcesUsed, errors } = await fetchUpstreamSources();
  const hasPrimaryOrReleases = Boolean(payloads.releaseFeed || payloads.releases);
  if (!hasPrimaryOrReleases) {
    const out = {
      changed: false,
      reason: `upstream live sources unavailable (fail-safe skip): ${errors.join(' | ')}`,
      deployed: deployed ? summarizeSnapshot(deployed) : null,
      upstream: null
    };
    console.log(JSON.stringify(out, null, 2));
    writeGithubOutput(false);
    return;
  }

  const { merged } = buildMergedFromPayloads(null, payloads);
  const upstreamSummary = summarizeSnapshot(merged, { sourcesUsed });

  if (deployedStatus === 404) {
    const out = {
      changed: true,
      reason: 'deployed endpoint returned 404 (initial rollout required)',
      deployed: null,
      upstream: upstreamSummary
    };
    console.log(JSON.stringify(out, null, 2));
    writeGithubOutput(true);
    return;
  }

  const diff = compareDeployedVsUpstream(deployed, merged);
  const out = {
    changed: diff.changed,
    reason: diff.reason,
    deployed: summarizeSnapshot(deployed),
    upstream: upstreamSummary
  };
  console.log(JSON.stringify(out, null, 2));
  writeGithubOutput(diff.changed);
}

async function main() {
  if (CHECK_DEPLOYED_INDEX >= 0) {
    await runCheckDeployed(CHECK_DEPLOYED_URL);
    return;
  }

  const existing = readExisting();
  const { payloads, sourcesUsed, errors } = await fetchUpstreamSources();
  const liveSourcesUsed = sourcesUsed.filter((s) => s !== 'fallback-docs');
  const { merged } = buildMergedFromPayloads(existing, payloads);

  if (liveSourcesUsed.length > 0 || sourcesUsed.length > 0) {
    merged.source = liveSourcesUsed.length > 0 ? 'live' : 'fallback';
    if (liveSourcesUsed.length > 0) merged.syncedAt = new Date().toISOString();
  } else {
    merged.source = 'fallback';
  }
  merged.fingerprint = computeFingerprint(merged);

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');

  if (errors.length) {
    console.warn(`[sync-jeobts] Partial/fallback sync (${sourcesUsed.length}/3 sources): ${errors.join(' | ')}`);
    if (STRICT) {
      process.exitCode = 1;
      return;
    }
  } else {
    console.log(
      `[sync-jeobts] Synced ${OUTPUT_PATH} from all 3 sources (host v${merged.host.version}, app ${merged.app.pubspecVersion || merged.app.version}, fp ${merged.fingerprint.slice(0, 12)}).`
    );
    return;
  }

  console.log(
    `[sync-jeobts] Wrote ${OUTPUT_PATH} (source=${merged.source}, host=${merged.host.tag || 'n/a'}, app=${merged.app.pubspecVersion || merged.app.tag}, fp=${merged.fingerprint.slice(0, 12)}).`
  );
}

main().catch((error) => {
  console.warn(`[sync-jeobts] Unexpected failure: ${error.message}`);
  if (CHECK_DEPLOYED_INDEX >= 0) {
    console.log(JSON.stringify({ changed: false, reason: `unexpected error (fail-safe skip): ${error.message}`, deployed: null, upstream: null }, null, 2));
    writeGithubOutput(false);
    return;
  }
  if (STRICT) process.exitCode = 1;
});

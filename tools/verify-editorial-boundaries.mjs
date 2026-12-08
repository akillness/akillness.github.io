#!/usr/bin/env node

import { sourceFirstFallbackApproved, validateShippedImageFallback, collectReferenceFiles } from './lib/source-image-manifest.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { validateArchiveRestoration, APPROVED_RESTORATION_ID } from './lib/archive-restoration-policy.mjs';
import { validateArchiveDevelopment, graduatedFrontMatterErrors, retiredFrontMatterErrors } from './lib/archive-development-policy.mjs';
import { parsePostFrontMatter } from './lib/public-post-cohort.mjs';
import {
  MAX_REFERENCE_IMAGE_BYTES,
  MAX_REFERENCE_IMAGE_TOTAL_BYTES,
  MAXIMUM_REFERENCE_IMAGES,
  MINIMUM_REFERENCE_IMAGES,
  SOURCE_IMAGE_CONTRACT_EFFECTIVE_DATE,
  extractSourceImageFigures,
  sourceImageContractAppliesToStem,
  hasValidImageExtension,
  hasValidSourceFigureRightsCaption,
  inspectRasterImage
} from './lib/source-image-manifest.mjs';

const root = path.resolve(process.argv[2] || process.cwd());
const failures = [];
const check = (condition, message) => {
  if (!condition) failures.push(message);
};
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const policyLines = read('.claude/editorial-policy.yml').split(/\r?\n/);
const policyScalar = (key) => {
  const line = policyLines.find((entry) => entry.startsWith(`${key}:`));
  return (line?.slice(key.length + 1).split('#')[0] || '').trim().replace(/^['"]|['"]$/g, '');
};
const policyList = (key) => {
  const start = policyLines.findIndex((entry) => entry.startsWith(`${key}:`));
  if (start < 0) return [];
  const values = [];
  for (const line of policyLines.slice(start + 1)) {
    if (!line.trim().startsWith('-')) break;
    values.push(line.trim().slice(1).trim().replace(/^['"]|['"]$/g, ''));
  }
  return values;
};
const firstPartyScreenshotPolicy = {
  scope: policyScalar('reference_image_first_party_scope'),
  allowedArticleStems: policyList('reference_image_first_party_article_stems'),
  allowedSourcePageUrls: policyList('reference_image_first_party_source_page_urls'),
  owner: policyScalar('reference_image_first_party_owner'),
  ownerReuseAttestation: policyScalar('reference_image_first_party_owner_reuse_attestation')
};
const indexablePostMinimum = Number(read('_config.yml').match(/^google_index_min_post_words:\s*(\d+)/m)?.[1]);
check(Number.isInteger(indexablePostMinimum) && indexablePostMinimum > 0, '_config.yml does not set a positive google_index_min_post_words');
const restorationValidation = validateArchiveRestoration(JSON.parse(read('_data/archive_restoration.json')));
failures.push(...restorationValidation.errors);
const restoredSources = restorationValidation.restoredSources;
for (const file of restoredSources) check(fs.existsSync(path.join(root, file)), `approved restored source is missing: ${file}`);
// Archive development program (2026-10-14): a restored source that the ledger
// marks graduated has left the archive exception and follows the editorial
// cohort rules; a retired/merged one follows the noindex triple. Everything
// else still carries the 2026-10-12 restoration flags.
const developmentValidation = validateArchiveDevelopment(JSON.parse(read('_data/archive_development.json')), restoredSources);
failures.push(...developmentValidation.errors);
const graduatedSources = developmentValidation.graduatedSources;
const retiredSources = new Set([...developmentValidation.retiredSources, ...developmentValidation.mergedSources.keys()]);
for (const target of developmentValidation.mergedSources.values()) check(fs.existsSync(path.join(root, target)), `merged archive target is missing: ${target}`);
const sourceWordCount = (body) => body
  .replace(/```[\s\S]*?```/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .split(/\s+/)
  .filter(Boolean)
  .length;

const protectedPosts = [
  '_posts/2017/02/2017-02-20-family-life-blog-roundup.md',
  '_posts/2024/03/2024-03-31-serach-utility.md',
  '_posts/2024/04/2024-04-17-study-vae.md',
  '_posts/2024/05/2024-05-15-googleio-review.md',
  '_posts/2024/07/2024-07-12-llama-cpp-ggml-simple-matmul.md'
];
for (const file of protectedPosts) {
  const text = read(file);
  const frontMatter = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] || '';
  check(/^robots:\s*noindex, follow$/m.test(frontMatter), `${file} is not noindex, follow`);
  check(/^sitemap:\s*false$/m.test(frontMatter), `${file} is not excluded from the sitemap`);
  check(/^ads:\s*false$/m.test(frontMatter), `${file} does not explicitly disable ads`);
}

const sourceChecks = [
  ['_layouts/home.html', "robots contains 'noindex'"],
  ['_layouts/archives.html', "robots contains 'noindex'"],
  ['_layouts/tag.html', "robots contains 'noindex'"],
  ['_layouts/category.html', "robots contains 'noindex'"],
  ['_layouts/categories.html', "robots contains 'noindex'"],
  ['_includes/update-list.html', "robots contains 'noindex'"],
  ['_includes/related-posts.html', "robots contains 'noindex'"],
  ['assets/js/data/search.json', "robots contains 'noindex'"],
  ['assets/js/data/search-meta.json', "robots contains 'noindex'"],
  ['assets/feed.xml', "robots contains 'noindex'"]
];
for (const [file, phrase] of sourceChecks) check(read(file).includes(phrase), `${file} does not filter ${phrase}`);

// Tag surfaces no longer count visible posts in Liquid. A generated tag page
// below the floor is not built at all, so the one place that applies the
// noindex/hidden predicate is the plugin that decides the pages, and every
// template that links a tag must consume that same surviving set. Keep the
// predicate, the floor and all three consumers locked together.
const tagPolicy = read('_plugins/archive_quality_policy.rb');
check(tagPolicy.includes("post.data['hidden'] == true"), 'tag policy does not exclude hidden posts');
check(tagPolicy.includes("post.data['robots'].to_s.include?('noindex')"), 'tag policy does not exclude noindex posts');
// Match the invariant (the config key and the site.data keys the templates
// consume), not one Ruby spelling of how the plugin reaches them.
check(/['"]tag_archive_min_posts['"]/.test(tagPolicy), 'tag policy does not read the configured floor');
check(tagPolicy.includes('site.pages.reject!'), 'tag policy does not remove thin tag archives from the build');
check(/['"]linkable_tags['"]/.test(tagPolicy), 'tag policy does not publish the surviving tag set');
check(/['"]tag_visible_counts['"]/.test(tagPolicy), 'tag policy does not publish visible tag counts');
check(/^tag_archive_min_posts:\s*[2-9]\d*\s*$/m.test(read('_config.yml')), '_config.yml does not set a tag archive floor of at least 2');
// Category archives share the contract: floor in _config.yml, surviving set
// published for the post tail and the categories hub.
check(/['"]category_archive_min_posts['"]/.test(tagPolicy), 'category policy does not read the configured floor');
check(/['"]linkable_categories['"]/.test(tagPolicy), 'category policy does not publish the surviving category set');
check(/['"]category_visible_counts['"]/.test(tagPolicy), 'category policy does not publish visible category counts');
check(/^category_archive_min_posts:\s*[2-9]\d*\s*$/m.test(read('_config.yml')), '_config.yml does not set a category archive floor of at least 2');
for (const file of ['_layouts/categories.html', '_includes/post-categories.html']) {
  check(read(file).includes('site.data.linkable_categories contains'), `${file} links categories without filtering on the surviving set`);
}
check(!read('_layouts/post.html').includes('/categories/'), '_layouts/post.html still links categories directly instead of through post-categories.html');
for (const file of ['_layouts/tags.html', '_includes/trending-tags.html', '_includes/post-tags.html']) {
  const text = read(file);
  check(text.includes('site.data.linkable_tags'), `${file} does not filter on the surviving tag set`);
  check(!/\bsite\.tags\b/.test(text), `${file} still enumerates the unfiltered tag list`);
}
check(read('_includes/post-tags.html').includes('site.data.linkable_tags contains tag'), '_includes/post-tags.html does not gate each chip on the surviving tag set');
check(read('_layouts/post.html').includes('include post-tags.html'), '_layouts/post.html does not route tag chips through the guarded include');

const related = read('_includes/related-posts.html');
check(!related.includes('push: site.categories'), 'related-posts still pushes a category array as one nested item');
check(!related.includes('push: site.tags'), 'related-posts still pushes a tag array as one nested item');
check(related.includes('match_urls contains candidate.url'), 'related-posts does not deduplicate candidates by URL');
check(!related.includes('content=post.content'), 'related-posts excerpt still parses full post.content');

const home = read('_layouts/home.html');
check(home.includes('post.description | default: post.excerpt'), 'home cards do not prefer description/excerpt');
check(!home.includes('content=post.content'), 'home cards still parse full post.content');
check(home.includes('visible_total_pages'), 'home pagination does not use the filtered visible count');

const searchMeta = read('assets/js/data/search-meta.json');
check(!searchMeta.includes('content=post.content'), 'search-meta tier still loads full post bodies');
check(searchMeta.includes('post.description | default: post.excerpt'), 'search-meta does not use description/excerpt');
const search = read('assets/js/data/search.json');
check(search.includes('"content":'), 'full-text search tier lost its content field');
const feed = read('assets/feed.xml');
check(!feed.includes('content=post.content'), 'feed still renders full body just to make a summary');
check(feed.includes('post.description | default: post.summary | default: post.excerpt'), 'feed does not prefer editorial summaries');

const generator = read('tools/naver-blog-sync.py');
check(generator.includes('extra_categories = sorted'), 'Naver generator can still drop unknown categories');
for (const line of [
  'lines.append("lang: ko")',
  'lines.append("robots: noindex, follow")',
  'lines.append("sitemap: false")',
  'lines.append("ads: false")'
]) check(generator.includes(line), `Naver generator does not preserve ${line}`);

const plugin = read('_plugins/archive_quality_policy.rb');
check(plugin.includes("post.data['hidden'] = true"), 'noindex posts are not hidden before jekyll-paginate counts them');
check(plugin.includes('priority :highest'), 'noindex pagination policy does not run before jekyll-paginate');
check(plugin.includes('page.url.match?'), 'archive policy does not classify pagination URLs');
check(plugin.includes("page.data['sitemap'] = false"), 'archive policy does not exclude generated pages from sitemap');
const head = read('_includes/head.html');
check(head.includes('paginator.page > 1'), 'head does not render pagination noindex as a fallback');

// The published editorial standard on /about/, /start-here/ and /terms/ promises
// that a post without enough original analysis leaves search AND advertising.
// Advertising was enforced by word count from the start; search was not, so the
// site advertised a boundary it only half applied. The three front-matter keys are
// what actually carry the boundary through every listing, feed, search tier and
// the sitemap, so they must always travel together: withdrawing ads without
// withdrawing the page from search is the exact contradiction to prevent.
const promisePages = ['_tabs/about.md', '_tabs/start-here.md', '_tabs/terms.md'];
for (const file of promisePages) {
  check(read(file).includes('removed from search and advertising'), `${file} no longer states the search-and-advertising boundary`);
}
const adsense = read('_includes/adsense.html');
check(adsense.includes('ad_client_configured'), 'adsense include does not separate publisher configuration from ad eligibility');
check(
  /\{%\s*if ad_client_configured\s*%\}\s*<meta name="google-adsense-account"/.test(adsense),
  'ownership meta tag is still gated behind ad eligibility instead of shipping site-wide'
);
check(adsense.includes('{% if adsense_allowed and ad_client_configured %}'), 'ad loader is no longer gated by the editorial ad boundary');

const scopeTool = read('tools/verify-publication-scope.mjs');
check(scopeTool.includes("git', ['diff', '--cached'"), 'Publication scope tool does not verify staged paths');
check(scopeTool.includes('Live article target already exists'), 'Publication scope tool does not block live article collisions');
check(scopeTool.includes('validateImageFallback') && scopeTool.includes('referenceImages.length <= MAXIMUM_REFERENCE_IMAGES'), 'Publication scope tool must enforce audited fallback and source-image upper bound');

const walkFiles = (dir) => {
  if (!fs.existsSync(dir)) return [];
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) check(false, `Published source-image tree contains a symlink: ${path.relative(root, full)}`);
    else if (entry.isDirectory()) found.push(...walkFiles(full));
    else if (entry.isFile()) found.push(full);
    else check(false, `Published source-image tree contains a non-regular entry: ${path.relative(root, full)}`);
  }
  return found;
};
const postFiles = walkFiles(path.join(root, '_posts')).filter((file) => file.endsWith('.md'));

// A post held back from advertising must also be held back from search, and the
// reverse. Enforcing the triple at the source is what makes the boundary cascade:
// every listing, the feed, both search tiers, related-posts and the sitemap all
// key off `robots: noindex`, and `ads: false` is what keeps the ad loader off the
// page. Splitting them is how the site ended up advertising a search boundary it
// never applied to 109 posts.
let boundedPosts = 0;
for (const file of postFiles) {
  const source = fs.readFileSync(file, 'utf8');
  const frontMatter = source.split(/^---\s*$/m)[1] || '';
  const body = source.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, '');
  const published = !/^published:\s*false$/m.test(frontMatter);
  const noindex = /^robots:\s*noindex, follow$/m.test(frontMatter);
  const outOfSitemap = /^sitemap:\s*false$/m.test(frontMatter);
  const noAds = /^ads:\s*false$/m.test(frontMatter);
  const relative = path.relative(root, file).split(path.sep).join('/');
  const fields = parsePostFrontMatter(source).fields;
  if (restoredSources.has(relative) && graduatedSources.has(relative)) {
    failures.push(...graduatedFrontMatterErrors(fields, developmentValidation.entriesByPath.get(relative), relative));
    // A graduated post is an ordinary editorial-cohort post from here on: the
    // word-count / noindex / sitemap / ads coupling below applies to it.
  } else if (restoredSources.has(relative) && retiredSources.has(relative)) {
    failures.push(...retiredFrontMatterErrors(fields, relative));
  } else if (restoredSources.has(relative)) {
    check(published && noAds && fields.published === 'true' && fields.restored_archive === APPROVED_RESTORATION_ID && !/noindex/i.test(fields.robots || '') && fields.sitemap !== 'false' && fields.hidden !== 'true', `${relative}: approved restoration must be public and indexable with advertising explicitly disabled`);
    // Only the indexing coupling is excepted. The independent source-image,
    // privacy, template and advertising checks below still cover this source.
    continue;
  }
  check(!fields.restored_archive, `${relative}: unapproved archive exception marker`);
  if (published && sourceWordCount(body) < indexablePostMinimum) {
    check(noindex && outOfSitemap && noAds, `${path.relative(root, file)}: short published post must be noindex, sitemap false, and ads false`);
  }
  if (!noindex && !outOfSitemap && !noAds) continue;
  boundedPosts += 1;
  check(noindex, `${relative}: withheld from advertising or the sitemap but still indexable`);
  check(outOfSitemap, `${relative}: noindex but still submitted in the sitemap`);
  check(noAds, `${relative}: removed from search but does not explicitly disable ads`);
}
check(boundedPosts >= protectedPosts.length, 'editorial boundary is applied to fewer posts than the protected set');

const postsByStem = new Map();
for (const file of postFiles) {
  const stem = path.basename(file, '.md');
  const matches = postsByStem.get(stem) || [];
  matches.push(file);
  postsByStem.set(stem, matches);
}
for (const [stem, matches] of postsByStem) {
  if (!sourceImageContractAppliesToStem(stem)) continue;
  check(matches.length === 1, `${stem}: source-image contract requires exactly one post for each stem`);
  const referencesDir = path.join(root, 'assets', 'img', 'posts', stem, 'references');
  const source = fs.readFileSync(matches[0], 'utf8');
  const fields = parsePostFrontMatter(source).fields;
  const fallback = fields.image_policy === 'source-first-fallback';
  if (fallback) {
    check(sourceFirstFallbackApproved(read('.claude/editorial-policy.yml')), stem + ': fallback is not approved');
    const prefix = 'assets/img/posts/' + stem + '/';
    const result = validateShippedImageFallback({ articleStem: stem, articleBody: source.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, ''), assetFiles: collectReferenceFiles(path.join(root, prefix), prefix) });
    for (const failure of result.failures) check(false, stem + ': ' + failure);
  } else check(fs.existsSync(referencesDir), `${stem}: posts dated ${SOURCE_IMAGE_CONTRACT_EFFECTIVE_DATE} or later must ship a references directory`);

}
const postAssetRoot = path.join(root, 'assets', 'img', 'posts');
if (fs.existsSync(postAssetRoot)) {
  for (const entry of fs.readdirSync(postAssetRoot, { withFileTypes: true })) {
    const articleDir = path.join(postAssetRoot, entry.name);
    if (entry.isSymbolicLink()) {
      check(false, `Published article asset tree contains a symlink: ${path.relative(root, articleDir)}`);
      continue;
    }
    if (!entry.isDirectory()) continue;
    const referencesDir = path.join(articleDir, 'references');
    if (!fs.existsSync(referencesDir)) continue;
    const referenceFiles = walkFiles(referencesDir);
    const fallbackPost = (postsByStem.get(entry.name) || [])[0];
    const fallbackMode = fallbackPost && parsePostFrontMatter(fs.readFileSync(fallbackPost, 'utf8')).fields.image_policy === 'source-first-fallback';
    check(fallbackMode || referenceFiles.length >= MINIMUM_REFERENCE_IMAGES, `${entry.name}: published reference folder has ${referenceFiles.length} images; expected at least ${MINIMUM_REFERENCE_IMAGES}`);
    check(referenceFiles.length <= MAXIMUM_REFERENCE_IMAGES, `${entry.name}: published reference folder has ${referenceFiles.length} images; maximum is ${MAXIMUM_REFERENCE_IMAGES}`);
    let totalBytes = 0;
    const publicPaths = new Set();
    for (const file of referenceFiles) {
      const relative = path.relative(root, file).split(path.sep).join('/');
      const bytes = fs.readFileSync(file);
      totalBytes += bytes.length;
      publicPaths.add(`/${relative}`);
      check(hasValidImageExtension(relative), `${relative}: unsupported source-image extension`);
      check(bytes.length > 0 && bytes.length <= MAX_REFERENCE_IMAGE_BYTES, `${relative}: source image must be non-empty and no larger than ${MAX_REFERENCE_IMAGE_BYTES} bytes`);
      const raster = inspectRasterImage(relative, bytes);
      check(raster.metadataSegments === 0, `${relative}: source image must have EXIF/XMP/text metadata stripped`);
      check(raster.valid, `${relative}: bytes do not match a metadata-free plausible raster structure for the declared extension`);
    }
    check(totalBytes <= MAX_REFERENCE_IMAGE_TOTAL_BYTES, `${entry.name}: source images exceed the ${MAX_REFERENCE_IMAGE_TOTAL_BYTES}-byte aggregate limit`);

    const matchingPosts = postsByStem.get(entry.name) || [];
    check(matchingPosts.length === 1, `${entry.name}: expected exactly one matching post, found ${matchingPosts.length}`);
    if (matchingPosts.length !== 1) continue;
    const article = fs.readFileSync(matchingPosts[0], 'utf8');
    const body = article.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, '');
    const figures = extractSourceImageFigures(body);
    const uses = new Map();
    for (const figure of figures) {
      if (!figure.src?.startsWith(`/assets/img/posts/${entry.name}/references/`)) continue;
      uses.set(figure.src, (uses.get(figure.src) || 0) + 1);
      check(figure.imgCount === 1 && figure.captionCount === 1, `${entry.name}: every source figure must contain exactly one image and one caption`);
      check(figure.hidden !== true, `${entry.name}: source figure must be a top-level visibly rendered block without hidden, extra-class or inline-style attributes`);
      check(
        hasValidSourceFigureRightsCaption(figure.caption, entry.name, firstPartyScreenshotPolicy),
        `${entry.name}: source figure must visibly carry source and license URLs or the exact owner-authorized first-party credit: ${figure.src}`
      );
      check(publicPaths.has(figure.src), `${entry.name}: source figure references an unshipped image: ${figure.src}`);
    }
    for (const publicPath of publicPaths) check(uses.get(publicPath) === 1, `${entry.name}: published reference image must appear in exactly one credited source figure: ${publicPath}`);
    for (const publicPath of uses.keys()) check(publicPaths.has(publicPath), `${entry.name}: source figure has no matching published reference file: ${publicPath}`);
  }
}
const workspaceTool = read('tools/editorial-workspace.mjs');
check(workspaceTool.includes("case 'verify-archives'"), 'Workspace tool has no archive-integrity command');
check(workspaceTool.includes("algorithm: 'sha256'"), 'Workspace archives are not sealed with SHA-256');
check(/^_workspace\/$/m.test(read('.gitignore')), '.gitignore does not protect _workspace/');
for (const phrase of ['- _workspace/', '- .claude/', '- .agents/', '- AGENTS.md', '- CLAUDE.md']) {
  check(read('_config.yml').includes(phrase), `_config.yml exclude is missing ${phrase}`);
}
const workflow = read('.github/workflows/pages-deploy.yml');
check(workflow.includes('git ls-files -- _workspace'), 'CI does not reject a tracked _workspace');
check(workflow.includes('for p in _workspace'), 'CI does not reject a published _workspace');
check(!/paths-ignore:\s*\n\s*- \.gitignore/m.test(workflow), 'CI still ignores .gitignore-only changes');

const liquidFiles = [
  '_includes/head.html',
  '_includes/post-paginator.html',
  '_includes/post-categories.html',
  '_includes/post-tags.html',
  '_includes/related-posts.html',
  '_includes/trending-tags.html',
  '_includes/update-list.html',
  '_layouts/archives.html',
  '_layouts/categories.html',
  '_layouts/category.html',
  '_layouts/home.html',
  '_layouts/tag.html',
  '_layouts/tags.html',
  'assets/feed.xml',
  'assets/js/data/search.json',
  'assets/js/data/search-meta.json'
];
const openers = new Set(['if', 'unless', 'for', 'case', 'capture', 'comment', 'raw', 'tablerow']);
const closers = new Map([...openers].map((name) => [`end${name}`, name]));
for (const file of liquidFiles) {
  let text = read(file);
  text = text.replace(/{%\s*(comment|raw)\s*%}[\s\S]*?{%\s*end\1\s*%}/g, '');
  const stack = [];
  for (const match of text.matchAll(/{%[-\s]*([a-zA-Z_]+)[\s\S]*?%}/g)) {
    const tag = match[1];
    if (openers.has(tag)) stack.push(tag);
    else if (closers.has(tag)) {
      const expected = closers.get(tag);
      const actual = stack.pop();
      check(actual === expected, `${file} closes ${tag} while ${actual || 'nothing'} is open`);
    }
  }
  check(stack.length === 0, `${file} has unclosed Liquid blocks: ${stack.join(', ')}`);
}

const gscMeta = read('_config.yml').match(/^google_site_verification:\s*["']?([^"'\n#]*)/m)?.[1]?.trim() || '';
check(!/\.html$/i.test(gscMeta), 'google_site_verification in _config.yml must be a token or empty, never an .html filename');

const rootPostStems = new Map();
for (const file of postFiles) {
  const source = fs.readFileSync(file, 'utf8');
  const frontMatter = source.split(/^---\s*$/m)[1] || '';
  const body = source.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, '');
  const isNoindex = /^robots:\s*noindex, follow$/m.test(frontMatter);
  const isUnpublished = /^published:\s*false$/m.test(frontMatter);
  const relative = path.relative(root, file).split(path.sep).join('/');
  if (!isNoindex && !isUnpublished) {
    check(!/https:\/\/github\.com\/[a-z0-9-]+-audit\)/.test(body), `${relative}: contains fabricated *-audit GitHub 404 URL`);
    check(!/To satisfy rigorous factual grounding standards/i.test(body), `${relative}: contains automated grounding boilerplate phrase`);
    check(!/Publisher Policy and Editorial Disclosures/i.test(body), `${relative}: contains redundant Publisher Policy boilerplate section`);
    check(!/::\s*README\.md\s*&\s*core\//i.test(body), `${relative}: contains fabricated core/ repo path`);

    const descMatch = frontMatter.match(/^description:\s*["']?([^"'\n]+)["']?/m)?.[1]?.trim() || '';
    const baseName = path.basename(file);
    if (baseName >= '2026-12-01') {
      check(!/``[^`\n]+`/.test(body), `${relative}: contains broken nested backticks`);
      check(!/[가-힣]/.test(descMatch), `${relative}: description must be English without Hangul`);
      check(!/[가-힣]/.test(body), `${relative}: post dated >= 2026-12-01 must not contain Hangul in English body`);
    }
    if (descMatch) {
      check(!/\b(?:this|the|and|for|to|of|in|with|a|an)\.\s*$/i.test(descMatch), `${relative}: description ends on a dangling stopword (${descMatch})`);
    }
    if (path.dirname(file) === path.join(root, '_posts')) {
      const stem = path.basename(file, '.md').replace(/^\d{4}-\d{2}-\d{2}-/, '');
      if (rootPostStems.has(stem)) {
        check(false, `Duplicate root post stem ${stem}: ${rootPostStems.get(stem)} and ${relative}`);
      }
      rootPostStems.set(stem, relative);
    }
  }
}

if (failures.length) {
  console.error(`Editorial boundary verification failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Editorial boundary verification passed: ${protectedPosts.length} protected posts, ${sourceChecks.length} filtered surfaces, ${liquidFiles.length} balanced Liquid files.`);

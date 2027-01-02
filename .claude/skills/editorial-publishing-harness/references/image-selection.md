# Source-first image selection

Approved scope: akillness Git blog only. Inspect relevant primary materials first. Use relevant rights-cleared source imagery when available; do not pad the count. Fewer than four source images alone does not block an approved fallback package. Legacy manifests retain the 4–12 rule. Source rights, metadata, size, owner-capture allowlists and exact figure credits remain unchanged. Generated/original illustrations are explanations, never primary/source evidence.

## Package contract

Post front matter: image_policy: source-first-fallback. In internal draft/source-image-manifest.json, retain schema_version: 1, matching run_id, and images: [] (or normal source entries). Add:

- image_policy: source-first-fallback
- source_first_audit.report_path: research/image-source-audit.md
- source_first_audit.sha256: SHA-256 of that exact UTF-8 report
- source_first_audit.candidates: nonempty array of {source_page_url, decision, reason}; URLs must be evidence-pack claim source_url values and appear in the report; reason is at least 20 characters. decision is used, rights-unclear, irrelevant, or no-usable-image. Every used candidate must have a normal images[] entry. The report must document inspected imagery, relevance, rights and rejection reasons, not just assert approval.
- explanatory_images: nonempty array of {local_path, kind, creator, alt, attribution_text, sha256, bytes}. kind is original or generated. Store local raster assets outside references/. Hash and byte count must match the actual file.

Each explanatory asset appears exactly once as a top-level visible HTML figure with class="explanatory-image", one img with matching /local_path and alt, and one figcaption containing the exact attribution_text. Credit contains "AI-generated illustration by <creator>" or "Original illustration by <creator>", plus "not source evidence". Identify the actual tool/creator and the depicted idea without implying measured results or source authorship. No hidden figures or no-image bypass. Existing raster limits also apply to fallback. Tables and transparent SVG remain preferred additional explanations but do not substitute for this narrow raster fallback check.

The report and sidecar stay internal. The shipped tree must retain the front-matter mode and visible credited local original/generated illustration; fresh-clone validation checks its presence and bytes. Source image manifests remain required internally whenever sources are used.

## Portfolio + JeoBts Visual Brand Standard

All new manual and automated articles must conform to `visual_brand_policy` in `.claude/editorial-policy.yml`:

### Canonical Palette & Typography

- **Light surfaces**: warm paper canvas `#f5efe3`, frosted ivory card `#fffcf6`, secondary `#f3ebdc`, SVG backdrop `#faf5ec`.
- **Brown mode surfaces**: dark espresso `#1d1512` / `#241a16`, elevated card `#2b201b`.
- **Ink & borders**: primary ink `#1a1f2b`, muted ink `#474d59`, warm hairline border `#dfd3c2` / `rgba(26, 31, 43, 0.14)`.
- **Accents**: persimmon coral `#e7692e` (deep `#c8521c`, soft `#fdf1ea`), deep teal `#1f7a72` (soft `#eaf5f3`), honey amber `#c98a2c` (soft `#fcf5e3`), error/warning burgundy-rust `#b8402e`.
- **Typography**: display/headings `'Space Grotesk', 'Manrope', 'Apple SD Gothic Neo', sans-serif`; body/UI `'Manrope', 'Apple SD Gothic Neo', sans-serif`; technical/mono/metrics/badges `'IBM Plex Mono', ui-monospace, monospace`.

### Authored SVGs & Mermaid

- **Transparent canvas**: do **not** emit a full-canvas dark or stark-white `<rect>` background. The site theme supplies the neutral `#faf5ec` backdrop behind `.svg` figures in both Light and Brown modes.
- **Card geometry & hierarchy**: use rounded glass cards (`rx="12"` to `rx="14"`), warm subtle card drop-shadows, semantic top accent strips (`#e7692e`, `#1f7a72`, `#c98a2c`, or `#b8402e`), pill badges, and high-contrast `#1a1f2b` ink that remains legible on `#faf5ec`.
- **Mermaid theme directive**: use `#fffcf6` primary fill, `#1a1f2b` ink, and `#e7692e` / `#1f7a72` / `#c98a2c` borders and accents (see `persona.md` for the copy-ready `%%{init}%%` block).

### Programmatic Diagram Plates (PNG)

- Compose on a warm `#f5efe3` paper-grid canvas with frosted ivory `#fffcf6` glass surfaces, using the canonical typography and persimmon/teal/honey accents.
- Ensure generous padding and zero text truncation or overflow before export.

### AI Cover & Hero Illustrations

- Prompt `god-tibo-imagen` for **warm matte-ceramic tactile editorial studio dioramas**: `#f5efe3` cream/plaster tabletop, terracotta `#e7692e`, brushed deep teal `#1f7a72`, honey amber `#c98a2c`, sunlit directional studio shadows.
- **Hard exclusions**: strictly zero text and zero watermarks. Keep generated covers outside `references/` and credit them honestly as explanatory/illustrative art, never source evidence.

### Forbidden Legacy Templates

Reject and regenerate any asset matching:

- `flat-wireframe`: bare flat wireframe boxes with no visual hierarchy or brand surface treatment.
- `indigo-template-card`: cold purple-indigo (`#5046e5`) template cards or plates with truncated text.
- `dark-navy-neon-slide`: dark-navy (`#0a0f1d`) neon-cyan slides or dark cyber-navy neon stock scenes.
- `watermarked-ai-cover`: any AI illustration containing text overlays, watermarks, or fake UI gibberish.

### Playwright + Pillow Validation & Metadata Stripping

1. **Render check (Playwright)**: render authored HTML/SVG diagram plates via headless Playwright at target DPR, inspect the captured PNG for clipping, truncation, font fallback, and contrast against both `#faf5ec` (Light) and `#1d1512` / `#241a16` (Brown) page contexts.
2. **Metadata strip (Pillow pixel rebuild)**: copy raw decoded pixels into a fresh Pillow image (`Image.new(mode, size)` + `putdata` / `fromarray` rebuild, never forwarding `info`, `exif`, `icc_profile`, or PNG text chunks) and save cleanly so all EXIF, XMP, `tEXt`, `iTXt`, and `zTXt` chunks are removed.
3. **Fail-closed check**: verify `metadataSegments === 0` (matching `tools/lib/source-image-manifest.mjs`), valid raster structure, pixel/byte bounds, and updated SHA-256 + byte count before embedding or manifesting.

# RevaToolsKit tool audit and batch-fix register

Audit date: 2026-12-01  
Working branch: audit/full-site-batch-2026-12-01  
Production: unchanged by this branch. Deployment remains a manual action.

## Scope and method

A static pattern scan covered the tool component directory (approximately 130 tool components). It looked for dynamic code execution, HTML injection, network requests, file readers, object URLs, browser storage, timers, canvas processing, and PDF operations. High-risk areas were then reviewed in source and grouped into a single batch of fixes.

This is a living register. A static scan is not the same as completing a browser-based test of every tool. Remaining tools still need their individual functional pass before the audit can be marked complete.

## Findings and batch fixes

| Area / tools | Finding | Batch action | Status |
|---|---|---|---|
| CSV to JSON, JSON to CSV, CSV Column Extractor | Quoted fields, multiline cells, delimiter detection, spreadsheet formula injection and duplicate headers could produce incorrect or unsafe output. | Shared CSV parser; formula-safe spreadsheet cells; unique JSON keys for duplicate/blank headers; regression tests. | Fixed in branch |
| JSON Validator | Falsey JSON values and null could be treated as invalid; schema format keywords were not asserted. | Validate parsed JSON values directly and register standard JSON Schema formats with Ajv. | Fixed in branch |
| YAML Formatter, YAML/JSON Converter | YAML parsing/formatting and file-drop paths needed consistent handling; file readers could fail without surfacing an error. | Use a real YAML parser/dumper, validate file type and size for picker/drop, and handle reader errors. | Fixed in branch |
| JavaScript, CSS and SQL formatters | Regex-based formatting could change quoted strings, comments or code structure. | Use Prettier parsers, Terser, CSSO and sql-formatter; surface parser errors; add string-preservation regression tests. | Fixed in branch |
| SQL Formatter | Parenthesis count could report balanced for misordered parentheses; minify indentation settings were unsafe. | Track nesting depth and use a SQL-aware formatter for both format and compact actions. | Fixed in branch |
| EMI and SIP calculators | Zero interest caused division by zero or rejected a valid zero-rate scenario. | Add explicit zero-rate formulas and allow a zero annual rate. | Fixed in branch |
| Compound Interest Calculator | Contribution timing and selected compounding frequency could misstate growth; annual end-of-period deposits were applied at the wrong point. | Derive a monthly effective rate from the selected compounding frequency and apply monthly/annual deposits at the selected timing. | Fixed in branch |
| Age, Date Difference and Time calculators | UTC date-only parsing could shift dates by timezone; month differences were approximate; DST and overnight shifts were mishandled; default dates were stale. | Add local calendar date helpers, clamped month/year arithmetic, DST-safe day counting, current local defaults and overnight shift support. | Fixed in branch |
| GST Calculator | Inter-state supplies were always split into CGST/SGST; IGST was not calculated. | Add intra-state and inter-state modes and clear stale results when inputs change. | Fixed in branch |
| Firebase Pricing Calculator | Phone Auth was modelled with a misleading free allowance/region rate; Firestore egress was omitted; Hosting daily transfer was treated as a monthly quota; new and legacy Storage buckets have different quotas/rates. | Make SMS price an editable destination-specific input; include Firestore egress; model Hosting 360 MB/day as a 30-day approximation; add new/legacy Storage bucket selector and explicit assumptions. | Fixed in branch; estimate still depends on user-entered rates and region |
| 1031 Exchange Calculator | Washington was assigned a state capital-gains rate for real-estate sales; NIIT was enabled by default; the 180-day reference omitted the tax-return due-date limit. | Set Washington real-estate state capital-gains assumption to 0%; default NIIT off with threshold note; add optional tax-return due date and show the earlier controlling date; label recognized-gain tax as a rough estimate. | Fixed in branch; not tax advice |
| PDF Splitter | Split all silently stopped after 15 pages. Range input was not strict enough. | Export every page into one ZIP; strict range parser; explicit 50 MB / 500-page limits. | Fixed in branch |
| PDF Page Extractor | Range parsing, encrypted-file handling, file limits and download URL cleanup needed hardening. | Shared strict page-range parser; reject unreadable/encrypted files; explicit limits; revoke generated URLs. | Fixed in branch |
| PDF Merger, Compressor, Password Protector, Unlock Tool | Oversized files and encrypted-input errors needed clearer handling; some generated URLs were not released. | File-size caps, explicit load failures, UUID IDs and URL cleanup. | Fixed in branch |
| HTML to PDF | User HTML/CSS needed stronger filtering before browser rendering. | Remove scripts, event handlers, frames, forms, templates and unsafe resource attributes; sanitize inline/style-tag CSS; document that remote images can still load. | Fixed in branch |
| GitHub ZIP Uploader | ZIP paths needed stronger traversal checks; token persistence and automatic mirror sync needed safer defaults. | Normalize ZIP separators and reject traversal; require opt-in token persistence; default mirror sync off; keep archive size/entry limits. | Fixed in branch |
| Image Converter, Image To PDF, Image Compressor, Image Cropper, Image Metadata Viewer, EXIF Remover, Image Vectorizer, Image Watermark, Invert Image Color, JPG/PNG converters, WebP Converter | Large images could consume excessive memory; FileReader failures were not consistently handled; object URLs needed cleanup; WebP support was not verified. | Add per-file/total size and pixel caps, reader error handling, object URL cleanup, raster-only restrictions where appropriate, UUID IDs and explicit WebP encoding checks. | Fixed in branch; browser QA pending |
| Unit Converter | US cup conversion used an inaccurate rounded factor. | Use 236.5882365 mL per US customary cup. | Fixed in branch |
| Diff Checker | Full LCS matrices ran on every keystroke with no input or memory bound. | Debounce recalculation; cap total input and line-matrix size; use a bounded fallback for very long changed lines. | Fixed in branch; automated regression guard added |

## Regression coverage added

- scripts/test-csv-utils.cjs
- scripts/test-date-utils.cjs
- scripts/test-pdf-utils.cjs
- scripts/test-json-schema.cjs
- scripts/test-formatters.cjs

The tools:regression package script runs these tests. CI must pass before the batch PR is merged.

## Remaining work

1. Complete the deeper source review of the remaining tool components, not only the static pattern scan.
2. Run TypeScript, lint, build, static export and all regression checks on this branch.
3. Review any CI failures and fix them in this same batch.
4. Perform browser QA on affected upload, download, calculator and formatter flows.
5. Open one consolidated PR for this batch and merge only after checks pass.
6. Production deployment is still manual. Google indexing is a separate external process and cannot be guaranteed by code changes.

---

## Status correction and close-out — 2026-12-01

This section supersedes the earlier "remaining work" and "production unchanged" statements in this historical audit snapshot.

- The batch fixes were consolidated and merged to `main` through PR #32: https://github.com/NiranjanYadavIN/Revatoolskit/pull/32.
- Main CI run #46631853838 passed, including SEO profile checks, localized SEO checks, static tool audit, regression tests, TypeScript check, static build and exported SEO verification: https://github.com/NiranjanYadavIN/Revatoolskit/actions/runs/46631853838.
- The production Firebase Hosting workflow was manually triggered and completed successfully in run #46632649906: https://github.com/NiranjanYadavIN/Revatoolskit/actions/runs/46632649906.
- The deployment reported Hosting version `19ed341e4ce8c307`.
- The project owner subsequently reported that the representative browser smoke-test checklist passed on a separate device.

The automated checks and manual deployment are therefore complete for this batch. The owner-reported smoke test covers the representative checklist, not a documented exhaustive interaction test of every tool, browser, locale and device. Google indexing, rankings and organic traffic remain ongoing external outcomes.

For current AI instructions and future maintenance, use `AGENTS.md` and `docs/AI_HANDOFF.md`. Keep this audit as a dated historical record of the findings and changes from the audit.

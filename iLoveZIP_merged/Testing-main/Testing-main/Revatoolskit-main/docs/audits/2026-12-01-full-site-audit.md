# RevaToolsKit: Full Tool and Page Audit
Date: 2026-12-01
Branch: `audit/full-site-batch-2026-12-01`
Status: initial findings recorded; batch fixes applied in the audit branch; final CI and browser-level QA remain separate validation gates.

## Scope and verification

- Scanned all 131 TypeScript/TSX files under `src/tools/`.
- Confirmed 130 registered tool routes and 130 lazy-loaded tool components. `src/tools/AmazonFbaCalculator.tsx` is an unregistered, unused component.
- Ran source-pattern checks across the tool components for unsafe HTML, dynamic code, network calls, file handling, object URLs, browser storage, timers, canvas use and random-number use.
- Manually reviewed the higher-risk file, crypto, formatter, calculator, PDF, CSV, SVG and pricing implementations listed below.
- Ran live on-page checks for all 130 English tool URLs plus all 7 core pages: 137/137 returned HTTP 200 and were indexable.
- PR #31 was merged and the post-merge `main` CI run passed. This audit branch is not yet merged or deployed; production deployment remains a separate manual action.

## Baseline findings from the initial scan

The items below describe the defects found before the batch fixes. They are not a statement that every item remains unfixed. See `tool-audit-2026-12-01.md` for the fix register and current validation state.

### Critical / security

1. **HTML-to-PDF can execute pasted HTML event handlers in the site origin** — `src/tools/HtmlToPdf.tsx`. User HTML is inserted into a live DOM element with `innerHTML` before rendering. Event attributes such as image error handlers or SVG load handlers can run in the page origin. This becomes especially dangerous because the GitHub uploader stores its token in same-origin local storage. Sanitize HTML before attaching it to the live DOM, block script-capable elements and event attributes, and test malicious HTML/SVG payloads. Review remote asset loading separately.
2. **GitHub personal access token is persisted by default** — `src/tools/GithubZipUploader.tsx`. `rememberToken` defaults to true and the token is read from localStorage automatically. Turning the checkbox off does not reliably remove an already saved token. Make persistence opt-in, remove the saved token when disabled, and do not silently restore old saved tokens.
3. **CSV formula injection is not neutralized on export** — `src/tools/JsonToCsv.tsx` and `src/tools/CsvColumnExtractor.tsx`. Values beginning with spreadsheet formula prefixes (for example `=`, `+`, `-` or `@`) are written to downloadable CSV without neutralization. Add safe-by-default formula escaping and tests.

### High / correctness and security

4. **JWT Generator ships a hard-coded default signing secret** — `src/tools/JwtGenerator.tsx`. It generates a token using a shared secret already present in the public source. When signing fails or the secret is blank, the code can still return a placeholder signature. Require a user-supplied secret or secure random secret and never present a placeholder signature as a signed token.
5. **JWT Decoder implies a token is valid without verifying its signature** — `src/tools/JwtDecoder.tsx`. It labels a token “Active / Valid session” based on the expiry claim alone. It is a decoder, not a signature verifier. Change the status to say only whether the expiry claim appears to be in the future, state clearly that the signature is not verified, and require the expected three compact-JWT segments.
6. **JavaScript minifier/beautifier can change program meaning** — `src/tools/JsMinifier.tsx`. Regex-based whitespace/comment removal does not understand strings, template literals, regular expressions or comments. It can change string values and remove text after URL-like sequences. Replace it with a parser-based formatter/minifier and add regression tests.
7. **CSS formatter can alter string values** — `src/tools/CssFormatter.tsx`. Global whitespace and comment regex replacements also operate inside CSS strings and values. Use a CSS parser/formatter or a tokenizer that preserves strings and comments.
8. **SQL formatter can alter string literals** — `src/tools/SqlFormatter.tsx`. Keyword uppercasing and whitespace replacement operate on quoted SQL strings and comments. Preserve quoted/comment tokens with a tokenizer and test representative SQL.
9. **YAML Formatter does not actually format YAML and uses an incomplete parser** — `src/tools/YamlFormatter.tsx`. The formatting path returns the input unchanged; its hand-written parser does not cover valid YAML structures. Use the existing YAML parser library for parse/validation and a real serializer for formatting.
10. **CSV parsing is not RFC 4180-safe** — `src/tools/CsvToJson.tsx` and `src/tools/CsvColumnExtractor.tsx`. Splitting rows and columns on newline/delimiter breaks quoted delimiters, escaped quotes and quoted multiline cells. Replace the duplicate parsers with one tested CSV parser.
11. **JSON Schema validation is only a small subset of JSON Schema** — `src/tools/JsonValidator.tsx`. It checks basic `type`, `required` and `properties`, but not common schema features such as `items`, `enum`, `const`, numeric/string constraints, `additionalProperties`, composition keywords or references. It also skips schema validation when the valid JSON value is `null`, `false`, `0` or an empty string because it tests truthiness. Use a standards-compliant validator and test valid falsy JSON values.
12. **JSON Compare rejects valid primitive JSON values** — `src/tools/JsonCompare.tsx`. It checks parsed values with truthiness, so valid JSON values such as `null`, `false`, `0` and `""` are treated as missing input. Track parse success separately from the parsed value.
13. **Valid YAML null is reported as a conversion error** — `src/tools/YamlJsonConverter.tsx`. A valid YAML document containing `null` is rejected because the parser result is treated as an error when falsy. Distinguish parse failure from a valid null result.
14. **Regex Tester can block the browser main thread** — `src/tools/RegexTester.tsx`. User-supplied patterns run synchronously with no execution deadline. Catastrophic-backtracking patterns can freeze the tab. Move matching into a terminable Web Worker with a timeout and input limits.
15. **Diff Checker has unbounded quadratic memory/time work on every keystroke** — `src/tools/DiffChecker.tsx`. It builds full LCS matrices for line and character diffs and recalculates automatically as text changes. Add size guards and use a bounded/efficient diff algorithm or worker.
16. **Firebase Pricing Calculator uses inaccurate and mixed-generation pricing assumptions** — `src/tools/FirebasePricingCalculator.tsx`.
    - Firestore us-central1 reads/writes/deletes are hardcoded at $0.06/$0.18/$0.02 per 100k, while Google's current Standard pricing lists $0.03/$0.09/$0.01.
    - Firestore storage is hardcoded at $0.18/GiB; current Standard us-central1 pricing is about $0.15/GiB-month.
    - Storage assumes legacy `*.appspot.com` rates but treats daily free quotas as monthly totals; new `*.firebasestorage.app` buckets use different free quotas and Google Cloud Storage pricing.
    - Phone verification uses fixed old regional prices and a 10,000/month free assumption; Firebase now directs users to current Phone Number Verification pricing.
    - Daily free quotas are reduced to monthly totals without telling users this assumes even daily usage.
    - The calculator claims precise/accurate rates without asking for bucket generation or storage location.
    Use current official pricing, separate legacy and new bucket modes, expose the location assumptions, and label the result an estimate. Official references: [Firestore pricing](https://cloud.google.com/firestore/pricing), [Firebase pricing](https://firebase.google.com/pricing), [Firebase Storage bucket changes](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024).
17. **GST Calculator always divides GST into CGST and SGST** — `src/tools/GstCalculator.tsx`. It has no intra-state/inter-state choice and always returns half CGST plus half SGST. Inter-state supplies use IGST. Add a supply-type selector and display IGST for inter-state supplies. Reference: [CBIC GST FAQ](https://cbic-gst.gov.in/hindi/sectoral-faq.html).
18. **Compound Interest Calculator produces incorrect results for non-monthly compounding** — `src/tools/CompoundInterestCalculator.tsx`. It adds simple monthly interest in months without a compounding event, then applies another compounding factor at the period end. Daily/weekly frequencies are not simulated as daily/weekly periods. Replace with a consistent effective monthly-rate or period-based calculation and test annual, semiannual, quarterly, monthly, weekly and daily cases.
19. **1031 Exchange estimate includes misleading tax assumptions** — `src/tools/1031ExchangeCalculator.tsx`.
    - Washington is assigned a 7% state capital-gains rate even though Washington's capital-gains tax exempts real-estate sales.
    - NIIT is enabled by default without checking income thresholds.
    - Tax due on recognized boot is estimated by pro-rating the entire tax bill, which may not reflect the tax character of recognized gain.
    - The displayed 180-day date is only a reference; the actual replacement-property deadline is the earlier of 180 days or the tax-return due date (including extensions).
    Label the result as a rough illustration, correct the Washington assumption, make NIIT an explicit user assumption, and show the earlier deadline caveat prominently. References: [IRS 2026 Form 8824 instructions](https://www.irs.gov/instructions/i8824), [Washington capital-gains FAQ](https://dor.wa.gov/taxes-rates/other-taxes/capital-gains-tax/frequently-asked-questions-about-washingtons-capital-gains-tax).
20. **PDF tools accept encrypted files at selection but fail later** — `src/tools/PdfMerger.tsx`, `src/tools/PdfSplitter.tsx`, `src/tools/PdfPageExtractor.tsx`. The initial load uses `ignoreEncryption: true`, but the actual operation reloads without it. Reject unsupported encrypted PDFs at selection with a clear message, or implement proper password support.
21. **ZIP upload has no decompressed-size or entry-count guard** — `src/tools/GithubZipUploader.tsx`. A small compressed archive can expand to a huge amount of data and exhaust browser memory. Add compressed-size, total-uncompressed-size, per-file-size and entry-count limits before building the upload payload.

### Medium / functional reliability

22. **Age Calculator has date-only timezone errors** — `src/tools/AgeCalculator.tsx`. `new Date("YYYY-MM-DD")` is interpreted as UTC and then read with local date getters. Users west of UTC can see the previous calendar day; the default target date is also built from UTC rather than local date. Parse date components consistently in local or UTC calendar time.
23. **Date Difference Calculator gives incorrect year/month values when dates are reversed** — `src/tools/DateDifferenceCalculator.tsx`. Total days are made absolute, but the year/month/day breakdown still assumes start precedes end. Sort the dates before computing calendar components and use calendar-aware borrowing.
24. **Time Calculator has inaccurate calendar breakdowns** — `src/tools/TimeCalculator.tsx`. It adds a fixed 30 days when borrowing months and does not normalize negative month differences; e.g. a year-boundary interval can be shown as a year instead of a day. Weekend exclusion also mixes working-time totals with calendar year/month fields. Use one consistent duration model.
25. **EMI and SIP reject a valid zero-interest/zero-return case** — `src/tools/EmiCalculator.tsx` and `src/tools/SipCalculator.tsx`. EMI rejects a zero monthly rate, and SIP rejects a zero expected annual return. Support zero rate with principal divided by term for EMI and total contributions for SIP.
26. **PDF Splitter silently limits its output to the first 15 pages** — `src/tools/PdfSplitter.tsx`. The user action suggests splitting all pages, but the implementation only generates the first 15. Prefer one ZIP containing every page, or make the limit explicit before processing.
27. **PDF range parsing is too permissive** — `src/tools/PdfSplitter.tsx` and `src/tools/PdfPageExtractor.tsx`. `parseInt` accepts malformed inputs such as `2abc` and extra range segments can be ignored. Validate the full range syntax before processing.
28. **PDF size formatting uses 1014 instead of 1024** — `src/tools/PdfSplitter.tsx` and `src/tools/PdfPageExtractor.tsx`. Correct the KiB conversion constant.
29. **Image and PDF tools leak object URLs and lack resource/error guards** — examples include `ImageCompressor`, `ImageCropper`, `ImageMetadataViewer`, `WebpConverter`, `ImageToPdf`, `PdfCompressor`, `PdfMerger`, `PdfSplitter` and `PdfPageExtractor`. Several create object URLs without revoking them, accept files without size/pixel limits, or omit FileReader/image error handlers. Add lifecycle cleanup, sensible input limits, and explicit read/decode errors across the affected file tools.
30. **Currency Converter metadata still describes live rates and historical rate trends** — `src/registry.ts`. The actual tool uses a fixed set of 13 built-in sample rates with a manual custom-rate option, not a live rates feed or historical market data. Update the registry title and description and clearly label the built-in rates as illustrative.
31. **Tool registry descriptions contain stale MD5/SHA security claims** — `src/registry.ts`. They still describe MD5 as highly secure and suitable for password strings, and SHA-1/SHA-256 together as cryptographically secure. Align the directory descriptions with the corrected checksum/legacy SHA-1 wording already added in `src/data/seo/converter.ts`.
32. **Text File Creator overclaims unlimited file size and privacy** — `src/data/seo/text.ts` and `src/tools/TextToFile.tsx`. The tool auto-saves drafts in localStorage, and the FAQ says there are no file-size limits. Explain that drafts remain in this browser's local storage and browser storage/memory limits apply.
33. **EXIF Remover overclaims “absolute privacy”** — `src/data/seo/image.ts`. Replacing an image's metadata does not guarantee absolute privacy. Use precise wording about removing supported embedded metadata and avoid a blanket privacy guarantee.
34. **Base64 copy uses security wording that can imply encryption** — `src/data/seo/converter.ts`. Base64 is encoding, not encryption. Replace “securely” where it describes Base64 encoding.
35. **Unit Converter has an inaccurate US cup conversion constant** — `src/tools/UnitConverter.tsx`. US cup is set to 0.24 L; use the exact US customary cup value (0.2365882365 L) and label approximations elsewhere.
36. **Orphan tool component** — `src/tools/AmazonFbaCalculator.tsx` exists but is not registered or routed. Decide whether to register and test it or remove the dead component.

## On-page SEO results

Source: GSC Wizard live on-page audit, 2026-12-01.

- English tools: 130/130 audited, all 130 indexable, 0 critical, 0 high, 0 medium, 18 low issues.
- Core pages: 7/7 audited, all 7 indexable, 0 critical, 0 high, 0 medium, 2 low issues.
- Combined: 137/137 audited, 137 indexable, 20 low issues.
- 15 English tool pages have duplicate H1 headings because the tool component renders its own H1 beneath the shared page H1:
  - `jpg-to-png`, `png-to-jpg`, `image-resizer`, `image-converter`, `base64-to-image`, `image-to-base64`, `xml-sitemap`, `meta-tag`, `meta-analyzer`, `keyword-density`, `canonical-generator`, `hreflang-generator`, `css-clip-path-generator`, `css-triangle-generator`, `1031-exchange-calculator`.
- Two tool titles are long: UUID Generator (67 chars) and Text File Creator (70 chars).
- Two core-page titles are short: About (24 chars) and Disclaimer (26 chars).
- HTML Formatter reports one image without alt text. The tool component source did not reveal a real image element; investigate the rendered markup before changing code.

## Search indexing context (separate from on-page checks)

- All submitted sitemaps showed 0 errors and 0 warnings; Google downloaded the language and core sitemaps on 2026-12-01.
- English tool sitemap contains 130 URLs. 17 received impressions in the 2026-11-01 to 2026-11-28 GSC window. This is only a lower bound on indexed URLs, not a count of all indexed pages.
- The configured Indexing Tracker covers only 15 selected URLs: 0 indexed, 9 “Crawled - currently not indexed”, 6 “URL is unknown to Google”; health score 26. This is not full-site coverage and indexing is controlled by Google, not by code changes alone.
- Localized sitemap pages were not all individually live-crawled in this pass. Their localized SEO coverage is checked by CI; the shared H1 and tool-code findings also apply wherever the same components are used.

## Batch work and remaining validation

1. Apply the high-risk security, file-handling, formatter/parser, calculator and SEO-copy fixes recorded in the batch register.
2. Run the automated dependency, SEO-profile, localized SEO, functionality, regression, TypeScript and static-build checks on the exact PR head.
3. Complete browser-level smoke tests for representative file upload/download, calculator, formatter, SVG, PDF and responsive mobile flows. Automated source checks do not replace these interactive tests.
4. Recheck unresolved on-page findings, including duplicate H1s and the HTML Formatter image-alt warning, against rendered pages before changing shared layouts.
5. Merge only after the final PR checks pass. Deploy to Firebase Hosting only through the separately authorized manual workflow.
6. Treat Google indexing as an external follow-up; successful code checks and sitemap submission do not guarantee indexing.

Production is not changed by this audit branch.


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

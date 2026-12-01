# RevaTools Kit — AI Project Handoff

Last reviewed: 2026-12-01  
Repository: https://github.com/NiranjanYadavIN/Revatoolskit  
Production: https://revatoolskit.com

This document is the current handoff snapshot for future AI assistants and developers. Re-check the live repository and workflow state before making claims or changes; this file is not a substitute for inspecting the current code.

## Mandatory first steps for any AI assistant

1. Read `AGENTS.md` completely. Its project-specific rules are mandatory.
2. Read this file and `DEVELOPMENT.md`.
3. Inspect the current branch, working tree, recent commits, relevant source files and CI status before editing.
4. Identify the user's requested outcome and make the smallest safe change that achieves it.
5. Do not ask the user to repeat information already present in the repository.
6. Do not claim that work is running in the background. Work only while actively executing the current task.
7. Never say a task is complete unless the relevant code, tests, merge and deployment milestones have actually been verified.

If documents disagree: follow `AGENTS.md` for coding constraints; use this file for the latest project handoff; use `DEVELOPMENT.md` for commands. Historical audit documents record what was found at the time and may contain older statuses.

## Project identity and stack

- Product: RevaTools Kit, a multi-tool web application.
- Domain: `https://revatoolskit.com`.
- Repository: `NiranjanYadavIN/Revatoolskit`.
- Framework: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS.
- Package manager: npm; `package-lock.json` is the lockfile.
- Build output: Next.js static export is prepared in `dist/`.
- Hosting: Firebase Hosting, configured to publish `dist/`.
- Development command: `npm run dev`, port 3000.
- Main application and tool code: `src/`.
- Tool components: `src/tools/`.
- Tool registry: `src/registry.ts`.
- Tool renderer: `src/components/ToolRenderer.tsx`.
- English SEO profiles: `src/data/seo/`.
- Locale dictionaries and localized SEO: `src/i18n/`.
- Sitemap generator: `scripts/generate-sitemap.ts`.
- Regression and audit scripts: `scripts/`.
- Project rules: `AGENTS.md`.

Do not infer the architecture from an old tutorial or an old README example. Inspect the current implementation before changing routing, rendering, lazy loading, static export or localization.

## Important project rules

- Use npm only. Do not use Bun or Yarn and do not create another lockfile.
- Preserve the Next.js App Router and static-export/Firebase Hosting deployment model.
- Do not add legacy `src/pages/` routes.
- Keep all 15 supported locales consistent: `en, es, pt, de, fr, it, id, nl, pl, tr, vi, ru, ja, ko, ar`.
- Localize every user-facing label, placeholder, error, button, modal and toast. Do not hardcode English-only UI.
- Follow the full 7-step new-tool process in `AGENTS.md`: registry, component, renderer, English SEO, 14 non-English SEO entries, UI translations and sitemap regeneration.
- Keep tool-specific SEO content unique and accurate. Never add fabricated ratings/reviews or claim a tool performs live/network work if it does not.
- Preserve `public/robots.txt`, the master sitemap and all localized sitemap files unless a verified requirement demands a change.
- Treat user files, HTML, SVG, CSS, URLs, ZIP archives and text as untrusted. Retain sanitization, file size/pixel/archive limits, error handling and cleanup.
- Add regression coverage when changing parsing, calculations, file handling or security-sensitive behavior.
- Do not commit secrets, populated `.env` files, service-account JSON, tokens or private user data.
- Production deploys are manual only. Never trigger production deployment automatically.

## Useful commands

Install and start:

```bash
npm ci
npm run dev
```

Full validation sequence used by CI:

```bash
npm run seo:audit
npm run seo:localized-audit
npm run tools:audit
npm run tools:regression
npm run lint
npm run build
npm run seo:verify-export
```

What these checks mean:
- `seo:audit`: static SEO profile and sitemap inventory checks.
- `seo:localized-audit`: localized SEO coverage checks.
- `tools:audit`: static source-pattern guards for selected risky tool behaviors.
- `tools:regression`: focused automated tests for CSV, date, PDF, JSON Schema, formatters and regex utilities.
- `lint`: TypeScript check (`tsc --noEmit`), not a full ESLint suite.
- `build`: regenerates sitemaps, builds the static site and prepares `dist/`.
- `seo:verify-export`: checks exported SEO pages.

A green CI run proves these automated checks passed. It does not prove every tool was manually exercised on every browser/device.

## Tool development checklist

For a new or materially changed tool:

1. Register a unique kebab-case ID and slug in `src/registry.ts`.
2. Implement the tool in `src/tools/` using the established UI and translation patterns.
3. Register it in `src/components/ToolRenderer.tsx`.
4. Add a unique, technically accurate English SEO profile in the correct `src/data/seo/` category.
5. Add localized SEO entries for all 14 non-English locales in the correct batch files.
6. Add UI translations for all 15 locales.
7. Regenerate and verify all relevant sitemaps.
8. Add regression tests for the new logic and failure cases.
9. Run the full validation sequence.
10. Review mobile layout, keyboard/accessibility behavior, empty and invalid inputs, file limits, result accuracy, copy and download behavior.
11. Open a focused PR; merge only after checks pass.
12. Do not deploy to production unless the maintainer explicitly triggers the manual deploy workflow.

## Completed work snapshot — 2026-12-01

The following milestones were verified during the December 1, 2026 work session:

- Consolidated batch fixes were merged through PR #32: https://github.com/NiranjanYadavIN/Revatoolskit/pull/32
- Main-branch SEO Quality Check run #46631853838 completed successfully: https://github.com/NiranjanYadavIN/Revatoolskit/actions/runs/46631853838
- Manual Firebase Hosting deployment run #46632649906 completed successfully: https://github.com/NiranjanYadavIN/Revatoolskit/actions/runs/46632649906
- Hosting version reported by the successful deployment: `19ed341e4ce8c307`.
- The project owner reported that the representative browser smoke-test checklist passed on a separate device.

These milestones mean the merged code passed the repository's CI checks and the manual Hosting deployment action succeeded. They do not mean every one of the roughly 130 tools was exhaustively tested across every browser, device, locale or input combination. Do not overstate the scope of the manual smoke test.

## Known follow-ups and limits

- Google Search indexing is controlled by Google. Sitemap submission, a successful build and a deployment do not guarantee indexing, rankings or organic traffic.
- The December 1 GSC tracker described in the audit report covered a selected set of 15 URLs, not the whole site. Do not present those figures as a full-site index count.
- The December 1 on-page audit recorded low-priority items including duplicate H1s on a set of tool pages and an HTML Formatter image-alt warning. Re-check the current rendered output before changing shared components; do not assume those findings have been resolved.
- Browser smoke testing was owner-reported for representative workflows. A future agent should perform a wider, documented browser QA pass if the user asks for exhaustive testing.
- Pricing, tax, financial, health and other regulated-domain calculators need current authoritative sources and clear assumptions. Do not present estimates as professional advice.
- Some tool outputs depend on browser support, device memory, file format and user-supplied inputs. Keep limitations visible and errors understandable.

## Safe handoff prompt

When giving this repository to another AI, ask it to:

> Read `AGENTS.md`, `docs/AI_HANDOFF.md` and `DEVELOPMENT.md` before changing anything. Inspect the current main branch and relevant files. Preserve the existing Next.js static-export, 15-locale SEO and Firebase Hosting architecture. Make focused changes, add regression tests, run the full validation sequence, and report exact evidence. Do not deploy to production; deployment requires an explicit manual action by the maintainer.

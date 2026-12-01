# RevaTools Kit

RevaTools Kit is a multi-tool web application with localized tool pages and SEO content.

- **Production site:** https://revatoolskit.com
- **Repository:** https://github.com/NiranjanYadavIN/Revatoolskit
- **Hosting:** Firebase Hosting (static files from `dist/`)
- **Framework:** Next.js 15 App Router, React 19, TypeScript and Tailwind CSS
- **Package manager:** npm only; commit `package-lock.json`

## Start here when using an AI coding agent

Before changing code, read these files in order:

1. [`AGENTS.md`](./AGENTS.md) — mandatory instructions and project-specific constraints.
2. [`docs/AI_HANDOFF.md`](./docs/AI_HANDOFF.md) — current architecture, workflows, completed work and safe handoff notes.
3. [`DEVELOPMENT.md`](./DEVELOPMENT.md) — commands and the change/test/deploy process.
4. The relevant source files and audit notes under [`docs/audits/`](./docs/audits/).

If instructions conflict, follow `AGENTS.md`, then `docs/AI_HANDOFF.md`. Do not rely on old AI chat history as the source of truth; verify the current `main` branch.

## Local development

Requirements: Node.js 22 or a compatible version supported by the repository workflows.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Validation commands

Run the checks relevant to the files changed. The CI workflow runs the complete sequence:

```bash
npm run seo:audit
npm run seo:localized-audit
npm run tools:audit
npm run tools:regression
npm run lint
npm run build
npm run seo:verify-export
```

- `npm run lint` runs the TypeScript compiler with no emit.
- `npm run build` regenerates sitemaps, performs the Next.js static export and prepares `dist/` for Firebase Hosting.
- `npm run tools:regression` runs the focused regression scripts.
- `npm run tools:audit` runs static source guards; it is not a substitute for interactive browser testing.

## Production deployment

Production deployment is intentionally manual. Do not deploy automatically after a code change.

After changes are reviewed and merged to `main`, a repository maintainer must explicitly run the GitHub Actions workflow **Deploy to Firebase Hosting on Manual Run** using the workflow_dispatch event. Confirm the workflow result before saying the site is deployed.

## Adding or changing a tool

Follow the complete registry, component, renderer, SEO, translation, sitemap and QA rules in `AGENTS.md`. Do not add a tool by editing only its component. Keep every user-facing string localized and verify all supported locales.

## Project status

The batch work in PR #32 was merged to `main`; the main CI workflow and a manually triggered Firebase Hosting deployment both succeeded on 2026-12-01. The owner also reported that the representative browser smoke checks in the handoff checklist passed. Google indexing and organic search performance remain external, ongoing outcomes and are not guaranteed by a successful build or deployment.

See [`docs/AI_HANDOFF.md`](./docs/AI_HANDOFF.md) for exact run references and known limitations.

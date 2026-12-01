# Development Guide

This file is a short command reference. **`AGENTS.md` is the authoritative source for coding rules, architecture constraints, localization, SEO, security and tool-addition requirements.** Read it before making changes. For the latest project status and AI handoff notes, also read [`docs/AI_HANDOFF.md`](./docs/AI_HANDOFF.md).

## Requirements

- Node.js 22 (matches the GitHub Actions workflows).
- npm only.
- Keep `package-lock.json` in sync with dependency changes.
- Do not use Bun or Yarn; do not add alternative lockfiles.

## Install and run

```bash
npm ci
npm run dev
```

The development server uses the Next.js App Router on port 3000 and binds to `0.0.0.0`.

## Checks

```bash
npm run seo:audit
npm run seo:localized-audit
npm run tools:audit
npm run tools:regression
npm run lint
npm run build
npm run seo:verify-export
```

Run the relevant checks while iterating, then run the full CI sequence before requesting merge. Do not treat a static audit or successful build as proof that every browser interaction works.

## Change workflow

1. Read `AGENTS.md`, `docs/AI_HANDOFF.md` and the relevant audit records.
2. Inspect the existing implementation and follow its current patterns. Do not assume old README examples or old chat messages describe the current architecture.
3. Make a focused change. Preserve existing routes, localized URLs, metadata, sitemap entries and Firebase Hosting configuration unless the task explicitly requires a change.
4. Add or update regression tests for behavior changes.
5. Run checks and review the generated diff. Fix failures before opening a PR.
6. Merge only after review and required CI checks pass.

## Production release

Production deployment is **manual only**. Never trigger a production deployment as an automatic side effect of editing, committing or merging code. A maintainer must explicitly run the GitHub Actions workflow **Deploy to Firebase Hosting on Manual Run** (workflow_dispatch). Verify its completed/success conclusion before reporting deployment success.

## Security and data handling

- Never commit API keys, service-account JSON, tokens, passwords, private user data or populated local environment files.
- Use documented GitHub Actions secrets; never print secret values in logs.
- Treat uploaded files and user-provided text as untrusted input.
- Keep file size, image pixel, archive entry and decompressed-size limits where applicable.
- Sanitize HTML, SVG, CSS and URLs before rendering or exporting.

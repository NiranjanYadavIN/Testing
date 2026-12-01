# AI Agent Instructions & Project Protocols

## 1. Project Overview & Architecture
RevaTools Kit is a high-performance, multi-tool web application built with **Next.js 15+ App Router**, **TypeScript**, and **Tailwind CSS**. It is fully internationalized across **15 global languages** with localized SEO, metadata, dynamic routes, and dedicated subpaths for each locale.

- **Primary Domain:** `https://revatoolskit.com`
- **Default Locale:** English (`en`, served at root `/`)
- **Supported 15 Locales:**
  1. `en` (English - default root `/`)
  2. `es` (Español - `/es/*`)
  3. `pt` (Português - `/pt/*`)
  4. `de` (Deutsch - `/de/*`)
  5. `fr` (Français - `/fr/*`)
  6. `it` (Italiano - `/it/*`)
  7. `id` (Bahasa Indonesia - `/id/*`)
  8. `nl` (Nederlands - `/nl/*`)
  9. `pl` (Polski - `/pl/*`)
  10. `tr` (Türkçe - `/tr/*`)
  11. `vi` (Tiếng Việt - `/vi/*`)
  12. `ru` (Русский - `/ru/*`)
  13. `ja` (日本語 - `/ja/*`)
  14. `ko` (한국어 - `/ko/*`)
  15. `ar` (العربية - `/ar/*`, RTL layout)

---

## 2. Critical Operational Directives

1. **Strict Package Manager Rule (NPM ONLY):**
   - This project uses **npm** exclusively with `package-lock.json`.
   - **DO NOT** execute `bun`, `bun install`, `bun add`, or `yarn`.
   - Never generate or commit `bun.lock` or `bun.lockb`. If detected, remove it immediately.
   - Use `npm install <package>` or `npm install -D <package>` for dependency additions.

2. **Port & Runtime Environment:**
   - Dev server runs on port **3000** (`0.0.0.0:3000`).
   - Server-side and client-side code must remain properly isolated (use `'use client'` where React hooks or browser APIs are required).

3. **No Hardcoded English Strings in UI:**
   - Every single user-facing string (button, heading, subtitle, input label, placeholder, error message, toast, modal) **MUST** be localized for all 15 languages.
   - Never hardcode raw English text into JSX/TSX components. Always bind text through the localization dictionary (`useTranslation()`) or tool translation file.

4. **User Approval for Major Changes:**
   - Any major architectural shift, directory reorganization, or breaking modification requires explicit user confirmation prior to execution.

5. **Zero SSR Skeleton / Instant Googlebot Crawl Rule:**
   - **NEVER** create route-level `loading.tsx` files (`src/app/loading.tsx`, `src/app/[slug]/loading.tsx`, `src/app/[slug]/[subslug]/loading.tsx`) or wrap SSR page views in unguarded `<Suspense fallback={<PageSkeleton />}>`.
   - Next.js route-level `loading.tsx` wraps the real page and JSON-LD scripts inside `<div hidden id="S:1">` and serves an empty grey `animate-pulse` skeleton shell to crawlers.
   - In `src/App.tsx` and `src/components/ToolRenderer.tsx`, SSR (`isClient === false`) must render the actual tool component and SEO content directly inline without `"Initializing workspace..."` or skeleton fallbacks.

6. **Zero Boilerplate / 100% Unique Tool-Specific SEO Rule:**
   - **NEVER** use generic copy-paste filler across tools (e.g., `"Software engineers and developers debugging and transforming data on the fly"`, `"cryptographic specifications"`, or `"Free Online Browser Utility"`).
   - Every tool must have 100% unique, domain-specific `seoTitle`, `metaDescription`, `h1Heading`, `shortIntro`, `features`, `howToUseSteps`, `benefits`, `useCases`, `seoContentMarkdown` (including real formulas, technical logic, or standards), and `faqs`.
   - Never duplicate the brand suffix in `<title>` (must be a single `| RevaTools Kit`, never `| RevaTools Kit | RevaTools Kit`).

7. **Clean Structured Data & Sitemap Preservation Rule:**
   - **NEVER** inject hardcoded or fake `AggregateRating` schema (e.g., static `"ratingValue": "4.9"`, `"ratingCount": "148"`) into `SoftwareApplication` JSON-LD, as Google penalizes site-wide fabricated review snippets.
   - **NEVER** delete any of the 15 language XML sitemaps in `public/`. Keep `public/robots.txt` pointing cleanly to the master index (`Sitemap: https://revatoolskit.com/sitemap.xml`), which references all sub-sitemaps.
   - Do not create legacy Pages Router files (`src/pages/*`), which conflict with the Next.js App Router (`src/app/*`).

---

## 3. Standard Protocol for Adding a New Tool

Whenever a new tool is introduced to RevaTools Kit, the developer / AI agent **MUST** follow this exact 7-step checklist without skipping any step:

### Step 1: Register the Tool in `src/registry.ts`
Add a new entry to the `TOOLS` array:
```ts
{
  id: "my-tool-id",              // unique kebab-case identifier
  slug: "my-tool-id",            // URL slug
  name: "My Tool Name",          // English fallback name
  description: "Accurate tool summary in English",
  category: "text",              // Must match a valid CategoryId (e.g. text, dev, math, design, etc.)
  icon: "FileText",              // Lucide icon name matching Lucide icon library
  keywords: ["keyword1", "keyword2", "keyword3"],
  popular: false                 // Set true only if designated as featured
}
```

### Step 2: Implement the Tool Component in `src/tools/`
Create the component file at `src/tools/<ToolComponentName>.tsx`:
- Use `'use client'` at the top.
- Import `useTranslation` from `../i18n/context` to access the current language (`currentLanguage`).
- Handle all text via translation strings (or dedicated tool dictionary).
- Provide copy-to-clipboard, download, clear, and reset actions where relevant.
- Ensure proper accessibility, contrast, and responsive layout (mobile to desktop).
- For Arabic (`ar`), ensure direction/layout works seamlessly with RTL.

### Step 3: Wire into `src/components/ToolRenderer.tsx`
Register the new component in `ToolRenderer.tsx`:
1. Add the tool import and register a `case` in `renderTool()`:
   ```tsx
   case "my-tool-id":
     return <MyTool />;
   ```
2. Ensure SSR renders `renderTool()` directly without falling back to `<ToolSkeleton />` on initial server HTML output.

### Step 4: Add Deep English SEO Profile in `src/data/seo/<category>.ts`
Add a 100% unique, keyword-targeted English SEO profile in the matching category file under `src/data/seo/` (`calculators.ts`, `converter.ts`, `design.ts`, `developer.ts`, `image.ts`, `pdf.ts`, `seo.ts`, `social.ts`, or `text.ts`) and register any custom domain specs in `scripts/generate-modular-seo.ts`:
- `seoTitle`: Search-intent focused title ending with a single `| RevaTools Kit`.
- `metaDescription`: Action-oriented summary (140–160 characters) with primary & secondary keywords.
- `h1Heading`: Clear, user-focused H1 heading matching search intent.
- `shortIntro`: Specific 2-sentence overview of what the tool calculates, converts, or generates.
- `features`, `howToUseSteps`, `benefits`, `useCases`: Specific to the exact workflow and parameters of the tool.
- `seoContentMarkdown`: Deep educational markdown covering how the tool works, exact formulas/technical specifications, and practical examples.
- `faqs`: 4–5 authentic, tool-specific Q&A entries for `FAQPage` JSON-LD rich results.

### Step 5: Add 15-Language SEO Metadata in `src/i18n/seo/`
To prevent the tool page H1, subtitle, meta tags, and localized markdown (`getLocalizedSeo()`) from falling back to English on localized URLs, you **MUST** add localized SEO entries across all 14 non-English languages in the appropriate category batch files under `src/i18n/seo/`:

- **Batch Files Structure by Language Group:**
  - **Part 1:** Spanish (`ES`), Portuguese (`PT`), German (`DE`), French (`FR`)
  - **Part 2:** Italian (`IT`), Indonesian (`ID`), Russian (`RU`), Japanese (`JA`)
  - **Part 3:** Dutch (`NL`), Polish (`PL`), Turkish (`TR`), Vietnamese (`VI`), Korean (`KO`), Arabic (`AR`)

- **Category Batch Files:**
  - Text Tools: `text-batch-translations.ts` (Part 1), `text-batch-translations-part2.ts`, `text-batch-translations-part3.ts`
  - Developer Tools: `dev-batch-translations.ts` (Part 1), `dev-batch-translations-part2.ts`, `dev-batch-translations-part3.ts`
  - Math & Calculator Tools: `math-batch-translations.ts` (Part 1), `math-batch-translations-part2.ts`, `math-batch-translations-part3.ts`
  - PDF Tools: `pdf-batch-translations.ts` (Part 1), `pdf-batch-translations-part2.ts`, `pdf-batch-translations-part3.ts`
  - Image Tools: `image-batch-translations.ts` (Part 1), `image-batch-translations-part2.ts`, `image-batch-translations-part3.ts`
  - CSS / SVG / Design Tools: `css-batch-translations.ts` (Part 1), `css-batch-translations-part2.ts`, `css-svg-batch-translations-part3.ts`
  - Finance Tools: `finance-batch-translations.ts` (Part 1), `finance-batch-translations-part2.ts`, `finance-batch-translations-part3.ts`
  - Health & Lifestyle: `health-life-batch-translations.ts` (Part 1), `health-life-batch-translations-part2.ts`, `health-life-batch-translations-part3.ts`
  - Web & Network Tools: `web-batch-translations.ts` (Part 1), `web-batch-translations-part2.ts`, `web-batch-translations-part3.ts`
  - Social & Content Tools: `social-batch-translations.ts` (Part 1), `social-batch-translations-part2.ts`, `social-batch-translations-part3.ts`

- **Required Schema for each language entry:**
  ```ts
  "my-tool-id": {
    name: "Localized Name",
    description: "Localized short description",
    seoTitle: "SEO Title with Keyword | RevaTools Kit",
    metaDescription: "Meta description for search engine snippet",
    h1Heading: "Localized H1 Heading",
    shortIntro: "Localized Subtitle/Short introduction",
    features: [
      "Feature 1 in target language",
      "Feature 2 in target language",
      "Feature 3 in target language",
      "Feature 4 in target language"
    ],
    howToUseSteps: [
      "Step 1 in target language",
      "Step 2 in target language",
      "Step 3 in target language",
      "Step 4 in target language"
    ],
    benefits: [
      "Benefit 1 in target language",
      "Benefit 2 in target language",
      "Benefit 3 in target language"
    ],
    useCases: [
      "Use case 1 in target language",
      "Use case 2 in target language",
      "Use case 3 in target language"
    ],
    faqs: [
      {
        question: "Frequently asked question in target language?",
        answer: "Detailed answer in target language."
      },
      {
        question: "Is this tool free?",
        answer: "Yes, 100% free with no limits."
      }
    ]
  }
  ```

### Step 6: Add In-Tool UI Translations in `src/i18n/`
Create or update the tool's UI dictionary:
- Create `src/i18n/<tool-id>-translations.ts` (or add to `src/i18n/dictionaries/` or appropriate batch UI file).
- Include key-value pairs for all 15 languages: `en`, `es`, `pt`, `de`, `fr`, `it`, `id`, `nl`, `pl`, `tr`, `vi`, `ru`, `ja`, `ko`, `ar`.
- Import the dictionary inside `src/tools/<ToolComponentName>.tsx` and select strings using `currentLanguage` with fallback to `en`.

### Step 7: Regenerate Sitemaps (`npm run generate-sitemap`)
Run `npm run generate-sitemap` so the new tool is automatically added across `public/sitemap.xml` and all 15 localized XML sitemaps with complete `xhtml:link` hreflang alternates, while keeping `public/robots.txt` clean.

---

## 4. Quality Assurance & Verification Protocol

After creating or modifying any tool or localization file, **ALWAYS** execute this verification sequence:

1. **Test SEO, Anti-Boilerplate & 15-Locale Resolution:**
   Run a quick Node / tsx check to ensure all 15 locales resolve with unique H1s and localized markdown without falling back to English or generic boilerplate:
   ```bash
   npx tsx -e "
   import { getLocalizedSeo } from './src/i18n/seo/index';
   import { TOOLS } from './src/registry';
   const tool = TOOLS.find(t => t.id === '<new-tool-id>');
   ['en', 'es', 'pt', 'de', 'fr', 'it', 'id', 'ru', 'ja', 'nl', 'pl', 'tr', 'vi', 'ko', 'ar'].forEach(l => {
     const s = getLocalizedSeo(tool.id, tool, l);
     console.log(l, '-> Title:', s.seoTitle, '| H1:', s.h1Heading);
   });
   "
   ```

2. **TypeScript Static Compilation (`lint_applet`):**
   ```bash
   npm run lint
   # or: tsc --noEmit
   ```
   Must pass with **0 errors**.

3. **Production Build Verification (`compile_applet`):**
   ```bash
   npm run build
   ```
   Must compile successfully without missing module imports or invalid exports.

4. **Live SSR & Crawler DOM Check (Port 3000):**
   Verify that `http://127.0.0.1:3000/<tool-slug>` and localized routes (e.g. `http://127.0.0.1:3000/es/<tool-slug>`) respond with:
   - HTTP `200 OK`
   - Real interactive tool DOM rendered inside `#tool-workspace` (zero `PageSkeleton` / `"Initializing workspace"` fallback, and no `<div hidden id="S:1">`)
   - Single `| RevaTools Kit` brand suffix in `<title>`
   - Valid `SoftwareApplication`, `FAQPage`, and `BreadcrumbList` JSON-LD schemas (with zero hardcoded fake `AggregateRating`).



## 8. Documentation and AI Handoff (Mandatory)

Before any AI agent or developer changes this repository, read:
1. `AGENTS.md` (this file; authoritative project rules).
2. `docs/AI_HANDOFF.md` (current architecture, commands, verified milestones and known follow-ups).
3. `DEVELOPMENT.md` (short command and release workflow reference).
4. The relevant dated audit documents under `docs/audits/`.

The README is an entry point, not the source of detailed engineering rules. If documentation conflicts, follow this file for coding constraints and `docs/AI_HANDOFF.md` for the latest project status. Dated audit files are historical records; their original findings and statuses may be superseded by a later close-out section.

Never infer current state from a previous AI conversation. Inspect the current branch, latest commits, working tree, CI results and deployment records before editing or reporting status.

## 9. Change, Verification and Release Safety

- Make focused changes and inspect the full diff before committing.
- Add or update automated regression tests for behavior changes, especially parsing, calculations, file handling and security-sensitive code.
- Run the relevant checks and, before merge, the complete validation sequence documented in `docs/AI_HANDOFF.md`.
- A static audit, TypeScript check or successful build is not proof of full browser functionality. Clearly distinguish automated checks, manual smoke tests and exhaustive browser QA.
- Do not commit API keys, service-account JSON, tokens, passwords, populated local environment files or private user data.
- Production deployment is manual only. Never deploy as an automatic side effect of code changes, commits or merges. A maintainer must explicitly trigger the GitHub Actions workflow "Deploy to Firebase Hosting on Manual Run" (workflow_dispatch).
- Report milestones precisely: code changed, tests passed, PR opened, PR merged, production deployment succeeded, browser QA passed and Google indexing are separate claims.

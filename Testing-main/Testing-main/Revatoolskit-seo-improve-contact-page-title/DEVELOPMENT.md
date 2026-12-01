# Development & Tool Add-on Guide (RevaTools Kit)

Welcome to the development guidelines for **RevaTools Kit**. Follow this checklist whenever you add new tools, update components, or work on workflows.

---

## 1. Package Management & Build Safety

* **Package Manager**: **`npm` only**. Do NOT use `bun` or `yarn`.
* **Lockfile**: Only maintain `package-lock.json`. `bun.lock` is ignored in `.gitignore`.
* **Installing Packages**:
  ```bash
  npm install <package-name>
  # For dev dependencies:
  npm install -D <package-name>
  ```
* **Clean Install**:
  ```bash
  npm ci
  ```

---

## 2. Standard 5-Step Protocol for Adding a New Tool

Follow these 5 exact steps whenever adding any new tool to RevaTools Kit:

### Step 1: Register the Tool in `src/registry.ts`
Add a new entry to the `TOOLS` array:
```ts
{
  id: "my-tool-id",              // unique kebab-case identifier
  slug: "my-tool-id",            // URL slug
  name: "My Tool Name",          // English fallback name
  description: "Accurate tool summary in English",
  category: "text",              // CategoryId: text, dev, math, design, pdf, image, finance, health, web, etc.
  icon: "FileText",              // Lucide icon name (from lucide-react)
  keywords: ["keyword1", "keyword2", "keyword3"],
  popular: false
}
```

### Step 2: Implement the Tool Component in `src/tools/<ToolName>.tsx`
Create `src/tools/<ToolComponentName>.tsx`:
- Use `'use client'` at the top.
- Import `useTranslation` from `../i18n/context` for `currentLanguage`.
- Support copy-to-clipboard, download, clear, and reset actions where relevant.
- Ensure proper accessibility, mobile responsiveness, and RTL support for Arabic (`ar`).

### Step 3: Wire into `src/components/ToolRenderer.tsx`
Register the new component:
1. Add a lazy import:
   ```tsx
   const MyTool = lazy(() => import("../tools/MyTool"));
   ```
2. Add a `case` in `renderTool()`:
   ```tsx
   case "my-tool-id":
     return <MyTool />;
   ```

### Step 4: Add 15-Language SEO Metadata in `src/i18n/seo/`
Add localized SEO content (Name, H1, Meta Description, Features, How-To Steps, FAQs) across all 14 non-English languages in the appropriate category batch file:
- **Part 1:** Spanish (`ES`), Portuguese (`PT`), German (`DE`), French (`FR`)
- **Part 2:** Italian (`IT`), Indonesian (`ID`), Russian (`RU`), Japanese (`JA`)
- **Part 3:** Dutch (`NL`), Polish (`PL`), Turkish (`TR`), Vietnamese (`VI`), Korean (`KO`), Arabic (`AR`)

Category files: `text-batch-translations.ts`, `dev-batch-translations.ts`, `math-batch-translations.ts`, `pdf-batch-translations.ts`, `image-batch-translations.ts`, etc.

### Step 5: Add In-Tool UI Translations
Add UI button/label translations for all 15 languages either directly inside the tool component or in `src/i18n/` dictionary files.

---

## 3. Quality & Verification Protocol

Before pushing changes or running GitHub Actions workflows:

1. **Typecheck & Linting**:
   ```bash
   npm run lint
   ```
   *(Must pass with 0 errors)*

2. **Production Build Test**:
   ```bash
   npm run build
   ```
   *(Ensures Next.js SSG/SSR builds without breaking)*

3. **Verify Dev Server**:
   Ensure the application serves correctly on `http://localhost:3000` with status `200 OK`.

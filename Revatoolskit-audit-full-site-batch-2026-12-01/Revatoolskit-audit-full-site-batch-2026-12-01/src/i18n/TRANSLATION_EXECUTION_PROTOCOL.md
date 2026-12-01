# 🚀 Translation & Build Execution Protocol (Zero-Error Strategy)

To prevent dev server timeouts, file system lock issues, and compilation freezes during batch translations across 15 languages, strictly adhere to this protocol.

---

## 📌 1. Root Causes to Avoid
1. **Unregistered Imports / Partial Writes:** Triggering compilation or server restarts when imports and exports are in an intermediate state.
2. **File System Race Conditions:** Running heavy verification commands before disk write/flush finishes.
3. **Heavy Synchronous Checks:** Overloading the container with multiple parallel build/restart commands instead of lightweight type validation.

---

## 🛡️ 2. Step-by-Step Batch Execution Protocol

### Step 1: Self-Contained File Creation
- Create new batch translation files with **complete `LocalizedToolMeta` schemas** (`name`, `description`, `seoTitle`, `metaDescription`, `h1Heading`, `shortIntro`, `features`, `howToUseSteps`).
- Ensure all exported constants match the naming conventions and type definitions exactly.

### Step 2: Atomic Hub Registration
- Update the central registry (`/src/i18n/seo/pilot-translations.ts`) in **one clean surgical edit**:
  1. Add named imports at the top.
  2. Spread into each corresponding language override object (`ES`, `PT`, `DE`, `FR`, `IT`, `ID`, `RU`, `JA`, `NL`, `PL`, `TR`, `VI`, `KO`, `AR`).
- Verify that every exported constant in the sub-files is properly imported and mapped.

### Step 3: Fast & Lightweight Validation
- Run `lint_applet` (`tsc --noEmit`) to verify zero type mismatches or missing property errors.
- Never spam multiple restart commands; verify clean lint output before proceeding.

### Step 4: Progress Documentation
- Update `/src/i18n/COMPLETE_ROADMAP_AND_BATCHES.md` with completed batches and remaining steps.

---

## 🎯 Active Language Coverage (Total: 15)
1. **English (en)** – Default
2. **Spanish (es)**
3. **Portuguese (pt)**
4. **German (de)**
5. **French (fr)**
6. **Italian (it)**
7. **Indonesian (id)**
8. **Russian (ru)**
9. **Japanese (ja)**
10. **Dutch (nl)**
11. **Polish (pl)**
12. **Turkish (tr)**
13. **Vietnamese (vi)**
14. **Korean (ko)**
15. **Arabic (ar)**

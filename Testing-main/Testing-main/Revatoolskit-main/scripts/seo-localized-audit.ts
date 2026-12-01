import { TOOLS } from "../src/registry";
import { SEO_DATA } from "../src/registry-seo";
import { ACTIVE_SUBPATH_LANGUAGES } from "../src/i18n/config";
import { loadLanguageBundle } from "../src/i18n/bundles";
import { getLocalizedTool, getLocalizedSeo } from "../src/i18n/seo";

const failures: string[] = [];
let checked = 0;

for (const lang of ACTIVE_SUBPATH_LANGUAGES) {
  const bundle = await loadLanguageBundle(lang);
  const missing: string[] = [];

  for (const tool of TOOLS) {
    checked += 1;
    const localizedTool = getLocalizedTool(tool, lang, bundle);
    const localizedSeo = getLocalizedSeo(tool.id, localizedTool, lang, bundle);
    const descriptionIsEnglishFallback =
      localizedTool.description.trim() === tool.description.trim();
    const englishSeo = SEO_DATA[tool.id];
    const localizedMetaDescription = localizedSeo.metaDescription || "";
    const metaIsEnglishFallback =
      !!englishSeo?.metaDescription &&
      localizedMetaDescription.trim() === englishSeo.metaDescription.trim();
    const untranslatedSections = ([
      ["SEO title", localizedSeo.seoTitle, englishSeo?.seoTitle],
      ["H1 heading", localizedSeo.h1Heading, englishSeo?.h1Heading],
      ["short intro", localizedSeo.shortIntro, englishSeo?.shortIntro],
      ["SEO body", localizedSeo.seoContentMarkdown, englishSeo?.seoContentMarkdown],
      ["features", localizedSeo.features, englishSeo?.features],
      ["how-to steps", localizedSeo.howToUseSteps, englishSeo?.howToUseSteps],
      ["benefits", localizedSeo.benefits, englishSeo?.benefits],
      ["use cases", localizedSeo.useCases, englishSeo?.useCases],
      ["FAQs", localizedSeo.faqs, englishSeo?.faqs],
    ] as const)
      .filter(([, localized, english]) => {
        if (typeof english === "string") return typeof localized === "string" && localized.trim() === english.trim();
        return Array.isArray(english) && JSON.stringify(localized) === JSON.stringify(english);
      })
      .map(([name]) => name);

    if (descriptionIsEnglishFallback || metaIsEnglishFallback || untranslatedSections.length > 0) {
      missing.push(tool.id);
      failures.push(`${lang}/${tool.slug}: ${[
        descriptionIsEnglishFallback ? "description" : "",
        metaIsEnglishFallback ? "meta description" : "",
        ...untranslatedSections,
      ].filter(Boolean).join(", ")} still use English fallback`);
    }
  }

  console.log(`${lang}: ${TOOLS.length - missing.length}/${TOOLS.length} tools have localized descriptions, metadata, and SEO sections`);
}

if (failures.length) {
  console.error(`Localized SEO audit failed: ${failures.length} fallback gaps across ${checked} tool-language pages.`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Localized SEO audit passed: ${checked} tool-language pages have localized descriptions, metadata, and SEO sections.`);
}

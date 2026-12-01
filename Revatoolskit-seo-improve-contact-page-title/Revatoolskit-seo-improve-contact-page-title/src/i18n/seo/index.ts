import { ToolItem, SeoData } from "../../types";
import { SEO_DATA } from "../../registry-seo";
import { getLocalizedToolData, LocalizedToolMeta, getDevBatchOverride } from "./pilot-translations";
import { getLocalizedCategory } from "./categories";
import { getLocalizedSeoContent } from "./content-engine";
import { LanguageCode } from "../config";
import { getCachedLanguageBundle, LanguageBundle } from "../bundles";

function limitMetaDescription(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= 155) return normalized;
  return `${normalized.slice(0, 154).replace(/\s+\S*$/, "").replace(/[.,;: ]+$/, "")}…`;
}

function limitSeoTitle(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= 70) return normalized;
  const brand = " | RevaTools Kit";
  const unbranded = normalized.replace(/\s*\|\s*RevaTools Kit$/i, "");
  const available = 70 - brand.length;
  const shortened = unbranded.slice(0, available - 1).replace(/\s+\S*$/, "").replace(/[|:, -]+$/, "");
  return `${shortened}${brand}`;
}

function hasSpecificLocalizedContent<T>(value: T[] | undefined): value is T[] {
  if (!Array.isArray(value) || value.length < 2) return false;
  const text = value.map((item) => {
    if (typeof item === "string") return item;
    if (item && typeof item === "object") return Object.values(item as Record<string, unknown>).join(" ");
    return "";
  }).join(" ");
  return !/Main task:|Input guidance:|Review before use:|Copy or export:|A careful workflow|Check before publishing|100% Local Browser Execution|Zero server uploads|Zero-Latency Output|Less manual repetition|Reviewable output|What should I check before using the result\?|Can I use the result in another project\?|100%[^.]{0,40}(?:local|browser|privad|private|privé|privato|privat|lokaal|yerel|localement|locale|lokal|navegador|browser|ブラウザ|로컬|محلي)|(?:sin subir|sem upload|ohne upload|sans upload|senza upload|tanpa upload|zonder upload|bez przesyłania|sunucuya yüklenmez|không tải lên|без загрузки|アップロード不要|업로드하지 않|بدون رفع)/i.test(text);
}

export function getLocalizedTool(
  tool: ToolItem, 
  lang: LanguageCode | string,
  optionalBundle?: LanguageBundle
): ToolItem {
  if (lang === "en" || !lang) return tool;

  // Fast path: Check in-memory language bundle first to avoid overhead
  const bundle = optionalBundle || getCachedLanguageBundle(lang);
  const override = { ...(getDevBatchOverride(tool.id, lang) || {}), ...(bundle?.toolOverrides?.[tool.id] || {}) };
  if (Object.keys(override).length > 0) {
    return {
      ...tool,
      name: override.name || tool.name,
      description: override.description || tool.description,
    };
  }

  const localizedData = getLocalizedToolData(
    tool.id,
    tool.name,
    tool.description,
    tool.category,
    lang
  );

  return {
    ...tool,
    name: localizedData.name,
    description: localizedData.description,
  };
}

export function getLocalizedSeo(
  toolId: string, 
  englishTool: ToolItem, 
  lang: LanguageCode | string,
  optionalBundle?: LanguageBundle
): SeoData {
  const baseSeo = SEO_DATA[toolId] || {};
  if (lang === "en" || !lang) return baseSeo;

  // Fast path: Check in-memory language bundle first
  const bundle = optionalBundle || getCachedLanguageBundle(lang);
  const override = { ...(getDevBatchOverride(toolId, lang) || {}), ...(bundle?.toolOverrides?.[toolId] || {}) };
  if (Object.keys(override).length > 0) {
    const localizedName = override.name || englishTool.name;
    const localizedDesc = override.description || baseSeo.metaDescription || englishTool.description;
    const localizedIntro = override.shortIntro || localizedDesc;
    const localizedContent = getLocalizedSeoContent(localizedName, lang);
    const features = hasSpecificLocalizedContent(override.features) ? override.features : localizedContent.features;
    const steps = hasSpecificLocalizedContent(override.howToUseSteps) ? override.howToUseSteps : localizedContent.howToUseSteps;
    const benefits = hasSpecificLocalizedContent(override.benefits) ? override.benefits : localizedContent.benefits;

    const dynamicMarkdown = `## 1. ${localizedName}\n\n${localizedDesc}\n\n${localizedIntro !== localizedDesc ? `${localizedIntro}\n\n` : ""}---\n\n## 2. ${features[0]?.split(":")[0] || localizedName}\n\n${features.map(f => `- ${f}`).join("\n")}\n\n---\n\n## 3. ${steps[0]?.slice(0, 35) || localizedName}...\n\n${steps.map((s, idx) => `${idx + 1}. ${s}`).join("\n")}\n\n---\n\n${benefits.map(b => `- ${b}`).join("\n")}`;

    return {
      ...baseSeo,
      seoTitle: limitSeoTitle(override.seoTitle || `${localizedName} | RevaTools Kit`),
      metaDescription: limitMetaDescription(override.metaDescription || localizedDesc),
      h1Heading: override.h1Heading || localizedName,
      shortIntro: localizedIntro,
      features,
      howToUseSteps: steps,
      benefits,
      useCases: hasSpecificLocalizedContent(override.useCases) ? override.useCases : localizedContent.useCases,
      seoContentMarkdown: dynamicMarkdown,
      faqs: hasSpecificLocalizedContent(override.faqs) ? override.faqs : localizedContent.faqs,
    };
  }

  const localizedData = getLocalizedToolData(
    toolId,
    englishTool.name,
    baseSeo.metaDescription || englishTool.description,
    englishTool.category,
    lang
  );

  const localizedContent = getLocalizedSeoContent(localizedData.name || englishTool.name, lang);
  const features = hasSpecificLocalizedContent(localizedData.features) ? localizedData.features : localizedContent.features;
  const steps = hasSpecificLocalizedContent(localizedData.howToUseSteps) ? localizedData.howToUseSteps : localizedContent.howToUseSteps;

  return {
    ...baseSeo,
    seoTitle: limitSeoTitle(localizedData.seoTitle || baseSeo.seoTitle || `${englishTool.name} Online | RevaTools Kit`),
    metaDescription: limitMetaDescription(localizedData.metaDescription || baseSeo.metaDescription || englishTool.description),
    h1Heading: localizedData.h1Heading,
    shortIntro: localizedData.shortIntro,
    features,
    howToUseSteps: steps,
    benefits: hasSpecificLocalizedContent(localizedData.benefits) ? localizedData.benefits : localizedContent.benefits,
    useCases: hasSpecificLocalizedContent(localizedData.useCases) ? localizedData.useCases : localizedContent.useCases,
    seoContentMarkdown: `## 1. ${localizedData.h1Heading || localizedData.name}\n\n${localizedData.metaDescription}\n\n---\n\n${features.map(f => `- ${f}`).join("\n")}\n\n---\n\n${steps.map((s, idx) => `${idx + 1}. ${s}`).join("\n")}`,
    faqs: hasSpecificLocalizedContent(localizedData.faqs) ? localizedData.faqs : localizedContent.faqs,
  };
}

export { getLocalizedCategory, getLocalizedSeoContent };
export type { LocalizedToolMeta };

import { getLanguageBundle, LanguageBundle } from "../bundles";
import { DEV_TOOLS_ES, DEV_TOOLS_PT, DEV_TOOLS_DE, DEV_TOOLS_FR } from "./dev-batch-translations";
import { DEV_TOOLS_IT, DEV_TOOLS_ID, DEV_TOOLS_RU, DEV_TOOLS_JA } from "./dev-batch-translations-part2";
import { DEV_TOOLS_NL, DEV_TOOLS_PL, DEV_TOOLS_TR, DEV_TOOLS_VI, DEV_TOOLS_KO, DEV_TOOLS_AR } from "./dev-batch-translations-part3";
import { EXCHANGE_1031_SEO_MAP } from "./exchange-1031-seo";
import { CODE_SEC_TOOLS_8_2_ES, CODE_SEC_TOOLS_8_2_PT, CODE_SEC_TOOLS_8_2_DE, CODE_SEC_TOOLS_8_2_FR } from "../code-sec/code-sec-batch-translations";
import { CODE_SEC_TOOLS_8_2_IT, CODE_SEC_TOOLS_8_2_ID, CODE_SEC_TOOLS_8_2_RU, CODE_SEC_TOOLS_8_2_JA } from "../code-sec/code-sec-batch-translations-part2";
import { CODE_SEC_TOOLS_8_2_NL, CODE_SEC_TOOLS_8_2_PL, CODE_SEC_TOOLS_8_2_TR } from "../code-sec/code-sec-batch-translations-part3";
import { CODE_SEC_TOOLS_8_2_VI, CODE_SEC_TOOLS_8_2_KO, CODE_SEC_TOOLS_8_2_AR } from "../code-sec/code-sec-batch-translations-part4";
import { PRIORITY_TOOL_TRANSLATIONS } from "./priority-tool-translations";
import { MISSING_TOOL_TRANSLATIONS } from "./missing-tool-translations";
import { CONV_TOOLS_8_3_ES, CONV_TOOLS_8_3_PT, CONV_TOOLS_8_3_DE, CONV_TOOLS_8_3_FR } from "../converters/conv-batch-translations";
import { CONV_TOOLS_8_3_IT, CONV_TOOLS_8_3_ID, CONV_TOOLS_8_3_RU, CONV_TOOLS_8_3_JA } from "../converters/conv-batch-translations-part2";
import { CONV_TOOLS_8_3_NL, CONV_TOOLS_8_3_PL, CONV_TOOLS_8_3_TR } from "../converters/conv-batch-translations-part3";
import { CONV_TOOLS_8_3_VI, CONV_TOOLS_8_3_KO, CONV_TOOLS_8_3_AR } from "../converters/conv-batch-translations-part4";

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

export interface LocalizedToolMeta {
  name: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  h1Heading: string;
  shortIntro: string;
  features?: string[];
  howToUseSteps?: string[];
  benefits?: string[];
  useCases?: string[];
  faqs?: Array<{ question: string; answer: string }>;
}

const DEV_TOOLS_BATCH_MAP: Record<string, Record<string, Partial<LocalizedToolMeta>>> = {
  es: DEV_TOOLS_ES,
  pt: DEV_TOOLS_PT,
  de: DEV_TOOLS_DE,
  fr: DEV_TOOLS_FR,
  it: DEV_TOOLS_IT,
  id: DEV_TOOLS_ID,
  ru: DEV_TOOLS_RU,
  ja: DEV_TOOLS_JA,
  nl: DEV_TOOLS_NL,
  pl: DEV_TOOLS_PL,
  tr: DEV_TOOLS_TR,
  vi: DEV_TOOLS_VI,
  ko: DEV_TOOLS_KO,
  ar: DEV_TOOLS_AR,
};

const CODE_SEC_TRANSLATIONS: Record<string, Record<string, Partial<LocalizedToolMeta>>> = {
  es: CODE_SEC_TOOLS_8_2_ES, pt: CODE_SEC_TOOLS_8_2_PT, de: CODE_SEC_TOOLS_8_2_DE, fr: CODE_SEC_TOOLS_8_2_FR,
  it: CODE_SEC_TOOLS_8_2_IT, id: CODE_SEC_TOOLS_8_2_ID, ru: CODE_SEC_TOOLS_8_2_RU, ja: CODE_SEC_TOOLS_8_2_JA,
  nl: CODE_SEC_TOOLS_8_2_NL, pl: CODE_SEC_TOOLS_8_2_PL, tr: CODE_SEC_TOOLS_8_2_TR,
  vi: CODE_SEC_TOOLS_8_2_VI, ko: CODE_SEC_TOOLS_8_2_KO, ar: CODE_SEC_TOOLS_8_2_AR,
};

const CONVERTER_TRANSLATIONS: Record<string, Record<string, Partial<LocalizedToolMeta>>> = {
  es: CONV_TOOLS_8_3_ES, pt: CONV_TOOLS_8_3_PT, de: CONV_TOOLS_8_3_DE, fr: CONV_TOOLS_8_3_FR,
  it: CONV_TOOLS_8_3_IT, id: CONV_TOOLS_8_3_ID, ru: CONV_TOOLS_8_3_RU, ja: CONV_TOOLS_8_3_JA,
  nl: CONV_TOOLS_8_3_NL, pl: CONV_TOOLS_8_3_PL, tr: CONV_TOOLS_8_3_TR,
  vi: CONV_TOOLS_8_3_VI, ko: CONV_TOOLS_8_3_KO, ar: CONV_TOOLS_8_3_AR,
};

export function getDevBatchOverride(toolId: string, lang: string): Partial<LocalizedToolMeta> | undefined {
  if (toolId === "1031-exchange-calculator" && EXCHANGE_1031_SEO_MAP[lang]) {
    return EXCHANGE_1031_SEO_MAP[lang];
  }
  return MISSING_TOOL_TRANSLATIONS[lang]?.[toolId]
    || PRIORITY_TOOL_TRANSLATIONS[lang]?.[toolId]
    || CODE_SEC_TRANSLATIONS[lang]?.[toolId]
    || CONVERTER_TRANSLATIONS[lang]?.[toolId]
    || DEV_TOOLS_BATCH_MAP[lang]?.[toolId];
}

/**
 * Intelligent localized fallback generator:
 * Resolves tool metadata from the active/provided language bundle,
 * with natural category fallbacks if an override is absent.
 */
export function getLocalizedToolData(
  toolId: string,
  englishName: string,
  englishDesc: string,
  englishCategory: string,
  lang: string,
  bundle?: LanguageBundle
): LocalizedToolMeta {
  if (lang === "en" || !lang) {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Online - Free Tool | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: englishName,
      shortIntro: englishDesc
    };
  }

  const activeBundle = bundle || getLanguageBundle(lang);
  const override = activeBundle?.toolOverrides?.[toolId] || getDevBatchOverride(toolId, lang);

  if (override) {
    return {
      name: override.name || englishName,
      description: override.description || englishDesc,
      seoTitle: limitSeoTitle(override.seoTitle || `${override.name || englishName} | RevaTools Kit`),
      metaDescription: limitMetaDescription(override.metaDescription || override.description || englishDesc),
      h1Heading: override.h1Heading || `${override.name || englishName} Online`,
      shortIntro: override.shortIntro || override.description || englishDesc,
      features: override.features,
      howToUseSteps: override.howToUseSteps,
      benefits: override.benefits,
      useCases: override.useCases,
      faqs: override.faqs
    };
  }

  // Language fallback templates when no override is present (clean category templates)
  if (lang === "es") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Online Gratis - Herramienta Rápida | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Online`,
      shortIntro: englishDesc
    };
  }

  if (lang === "pt") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Online Grátis - Ferramenta Rápida | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Online`,
      shortIntro: englishDesc
    };
  }

  if (lang === "de") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Online Kostenlos - Schnelles Web-Tool | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Online`,
      shortIntro: englishDesc
    };
  }

  if (lang === "fr") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} en Ligne Gratuit - Outil Rapide | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} en Ligne`,
      shortIntro: englishDesc
    };
  }

  if (lang === "it") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Online Gratis - Strumento Veloce | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Online`,
      shortIntro: englishDesc
    };
  }

  if (lang === "id") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Online Gratis - Alat Cepat | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Online`,
      shortIntro: englishDesc
    };
  }

  if (lang === "nl") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Online Gratis - Snelle Webtool | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Online`,
      shortIntro: englishDesc
    };
  }

  if (lang === "pl") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Online Za Darmo - Narzędzie Webowe | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Online`,
      shortIntro: englishDesc
    };
  }

  if (lang === "tr") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Çevrimiçi Ücretsiz - Hızlı Araç | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Çevrimiçi`,
      shortIntro: englishDesc
    };
  }

  if (lang === "vi") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Trực Tuyến Miễn Phí | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Trực Tuyến`,
      shortIntro: englishDesc
    };
  }

  if (lang === "ru") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} Онлайн Бесплатно | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} Онлайн`,
      shortIntro: englishDesc
    };
  }

  if (lang === "ja") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} 無料オンラインツール | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} オンライン`,
      shortIntro: englishDesc
    };
  }

  if (lang === "ko") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} 무료 온라인 도구 | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} 온라인`,
      shortIntro: englishDesc
    };
  }

  if (lang === "ar") {
    return {
      name: englishName,
      description: englishDesc,
      seoTitle: limitSeoTitle(`${englishName} أداة مجانية عبر الإنترنت | RevaTools Kit`),
      metaDescription: limitMetaDescription(englishDesc),
      h1Heading: `${englishName} عبر الإنترنت`,
      shortIntro: englishDesc
    };
  }

  // Default English
  return {
    name: englishName,
    description: englishDesc,
    seoTitle: limitSeoTitle(`${englishName} Online - Free Tool | RevaTools Kit`),
    metaDescription: limitMetaDescription(englishDesc),
    h1Heading: englishName,
    shortIntro: englishDesc
  };
}

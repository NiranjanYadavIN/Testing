import { LanguageCode } from "./config";
import { TextSeoTranslations } from "./text-seo-types";
import { 
  TEXT_SEO_EN, 
  TEXT_SEO_ES, 
  TEXT_SEO_PT, 
  TEXT_SEO_DE, 
  TEXT_SEO_FR, 
  TEXT_SEO_IT, 
  TEXT_SEO_ID, 
  TEXT_SEO_RU 
} from "./text-seo-translations-part1";
import { 
  TEXT_SEO_JA, 
  TEXT_SEO_NL, 
  TEXT_SEO_PL, 
  TEXT_SEO_TR, 
  TEXT_SEO_VI, 
  TEXT_SEO_KO, 
  TEXT_SEO_AR 
} from "./text-seo-translations-part2";

export type { TextSeoTranslations };

export const TEXT_SEO_TRANSLATIONS: Record<LanguageCode, TextSeoTranslations> = {
  en: TEXT_SEO_EN,
  es: TEXT_SEO_ES,
  pt: TEXT_SEO_PT,
  de: TEXT_SEO_DE,
  fr: TEXT_SEO_FR,
  it: TEXT_SEO_IT,
  id: TEXT_SEO_ID,
  ru: TEXT_SEO_RU,
  ja: TEXT_SEO_JA,
  nl: TEXT_SEO_NL,
  pl: TEXT_SEO_PL,
  tr: TEXT_SEO_TR,
  vi: TEXT_SEO_VI,
  ko: TEXT_SEO_KO,
  ar: TEXT_SEO_AR,
};

export function getTextSeoTranslations(lang: LanguageCode | string): TextSeoTranslations {
  return TEXT_SEO_TRANSLATIONS[lang as LanguageCode] || TEXT_SEO_TRANSLATIONS.en;
}

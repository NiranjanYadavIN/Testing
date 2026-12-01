export type LanguageCode = 
  | 'en' 
  | 'es' 
  | 'pt' 
  | 'de' 
  | 'fr' 
  | 'it' 
  | 'id' 
  | 'nl' 
  | 'pl' 
  | 'tr' 
  | 'vi' 
  | 'ru' 
  | 'ja' 
  | 'ko' 
  | 'ar';

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  dir?: 'ltr' | 'rtl';
  ogLocale: string;
}

export const BASE_URL = "https://revatoolskit.com";

export const ALL_SUPPORTED_LANGUAGES: LanguageInfo[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', dir: 'ltr', ogLocale: 'en_US' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr', ogLocale: 'es_ES' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷', dir: 'ltr', ogLocale: 'pt_BR' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', dir: 'ltr', ogLocale: 'de_DE' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr', ogLocale: 'fr_FR' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹', dir: 'ltr', ogLocale: 'it_IT' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr', ogLocale: 'id_ID' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱', dir: 'ltr', ogLocale: 'nl_NL' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱', dir: 'ltr', ogLocale: 'pl_PL' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷', dir: 'ltr', ogLocale: 'tr_TR' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳', dir: 'ltr', ogLocale: 'vi_VN' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', dir: 'ltr', ogLocale: 'ru_RU' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', dir: 'ltr', ogLocale: 'ja_JP' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', dir: 'ltr', ogLocale: 'ko_KR' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', dir: 'rtl', ogLocale: 'ar_AR' },
];

// Active languages for all 15 global locales (en, es, pt, de, fr, it, id, nl, pl, tr, vi, ru, ja, ko, ar)
export const PHASE1_LANGUAGES: LanguageCode[] = ['en', 'es', 'pt', 'de', 'fr', 'it', 'id', 'nl', 'pl', 'tr', 'vi', 'ru', 'ja', 'ko', 'ar'];
export const ACTIVE_LANGUAGES: LanguageCode[] = ['en', 'es', 'pt', 'de', 'fr', 'it', 'id', 'nl', 'pl', 'tr', 'vi', 'ru', 'ja', 'ko', 'ar'];
export type SupportedLang = LanguageCode;
export const DEFAULT_LANG: LanguageCode = 'en';

// Secondary active languages with dedicated subpaths (/es, /pt, /de, /fr, /it, /id, /nl, /pl, /tr, /vi, /ru, /ja, /ko, /ar)
export const ACTIVE_SUBPATH_LANGUAGES: LanguageCode[] = ['es', 'pt', 'de', 'fr', 'it', 'id', 'nl', 'pl', 'tr', 'vi', 'ru', 'ja', 'ko', 'ar'];

export function isValidLanguage(lang: string): lang is LanguageCode {
  return ALL_SUPPORTED_LANGUAGES.some(l => l.code === lang);
}

export function getLanguageInfo(lang: LanguageCode | string): LanguageInfo {
  return ALL_SUPPORTED_LANGUAGES.find(l => l.code === lang) || ALL_SUPPORTED_LANGUAGES[0];
}

/**
 * Extracts language code and clean slug from any path.
 * e.g., "/es/age-calculator" -> { lang: "es", slug: "age-calculator", cleanPath: "/age-calculator" }
 * e.g., "/age-calculator" -> { lang: "en", slug: "age-calculator", cleanPath: "/age-calculator" }
 * e.g., "/pt" -> { lang: "pt", slug: "", cleanPath: "/" }
 */
export function parseLocalizedPath(pathname: string): { lang: LanguageCode; slug: string; cleanPath: string } {
  if (!pathname || pathname === "/") {
    return { lang: "en", slug: "", cleanPath: "/" };
  }

  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = normalized.split("/").filter(Boolean);

  if (segments.length === 0) {
    return { lang: "en", slug: "", cleanPath: "/" };
  }

  const firstSegment = segments[0] as LanguageCode;
  if (ACTIVE_SUBPATH_LANGUAGES.includes(firstSegment)) {
    const slug = segments.slice(1).join("/");
    return {
      lang: firstSegment,
      slug,
      cleanPath: slug ? `/${slug}` : "/"
    };
  }

  // English / root path
  return {
    lang: "en",
    slug: segments.join("/"),
    cleanPath: normalized
  };
}

/**
 * Builds localized URL for target language
 */
export function getLocalizedUrl(cleanPath: string, targetLang: LanguageCode): string {
  const normalized = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;
  const pathWithoutLang = parseLocalizedPath(normalized).cleanPath;

  if (targetLang === "en") {
    return pathWithoutLang;
  }

  return pathWithoutLang === "/" ? `/${targetLang}` : `/${targetLang}${pathWithoutLang}`;
}

/**
 * Generates hreflang alternates dictionary for Next.js metadata
 */
export function getHreflangAlternates(cleanPath: string, activeLangs: LanguageCode[] = PHASE1_LANGUAGES): Record<string, string> {
  const alternates: Record<string, string> = {};
  const { cleanPath: path } = parseLocalizedPath(cleanPath);

  // x-default is English default
  alternates['x-default'] = `${BASE_URL}${path === "/" ? "" : path}`;

  for (const lang of activeLangs) {
    if (lang === "en") {
      alternates['en'] = `${BASE_URL}${path === "/" ? "" : path}`;
    } else {
      alternates[lang] = `${BASE_URL}/${lang}${path === "/" ? "" : path}`;
    }
  }

  return alternates;
}

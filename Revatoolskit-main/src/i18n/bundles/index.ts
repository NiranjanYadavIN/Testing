import { enBundle } from "./en";
import { createProxyBundle } from "./proxy";
import type { LanguageBundle } from "./types";
import type { LanguageCode } from "../config";

const cachedBundles: Partial<Record<LanguageCode, LanguageBundle>> = {
  en: enBundle,
};

export async function loadLanguageBundle(lang: LanguageCode | string): Promise<LanguageBundle> {
  const code = lang as LanguageCode;
  if (cachedBundles[code]) {
    return cachedBundles[code]!;
  }

  try {
    let loaded: LanguageBundle;
    switch (code) {
      case "es": loaded = (await import("./es")).esBundle; break;
      case "pt": loaded = (await import("./pt")).ptBundle; break;
      case "de": loaded = (await import("./de")).deBundle; break;
      case "fr": loaded = (await import("./fr")).frBundle; break;
      case "it": loaded = (await import("./it")).itBundle; break;
      case "id": loaded = (await import("./id")).idBundle; break;
      case "nl": loaded = (await import("./nl")).nlBundle; break;
      case "pl": loaded = (await import("./pl")).plBundle; break;
      case "tr": loaded = (await import("./tr")).trBundle; break;
      case "vi": loaded = (await import("./vi")).viBundle; break;
      case "ru": loaded = (await import("./ru")).ruBundle; break;
      case "ja": loaded = (await import("./ja")).jaBundle; break;
      case "ko": loaded = (await import("./ko")).koBundle; break;
      case "ar": loaded = (await import("./ar")).arBundle; break;
      default: loaded = enBundle; break;
    }
    const safeBundle = createProxyBundle(loaded, enBundle);
    cachedBundles[code] = safeBundle;
    return safeBundle;
  } catch (err) {
    console.error(`Failed to load bundle for ${code}:`, err);
    cachedBundles[code] = enBundle;
    return enBundle;
  }
}

export function getLanguageBundle(lang: LanguageCode | string): LanguageBundle {
  const code = lang as LanguageCode;
  return cachedBundles[code] || enBundle;
}

export function getCachedLanguageBundle(lang: LanguageCode | string): LanguageBundle | undefined {
  return cachedBundles[lang as LanguageCode];
}

export { enBundle, createProxyBundle };
export type { LanguageBundle };
export * from "./types";

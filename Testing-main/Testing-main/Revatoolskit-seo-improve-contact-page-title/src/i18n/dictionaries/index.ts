import { enDict, Dictionary } from "./en";
import { LanguageCode } from "../config";

// In-memory cache for downloaded language chunks
const cachedDictionaries: Partial<Record<LanguageCode, Dictionary>> = {
  en: enDict,
};

// Dynamic chunk loader - only downloads the requested language!
export async function loadDictionary(lang: LanguageCode | string): Promise<Dictionary> {
  const code = lang as LanguageCode;
  if (cachedDictionaries[code]) {
    return cachedDictionaries[code]!;
  }

  try {
    let loaded: Dictionary;
    switch (code) {
      case "es":
        loaded = (await import("./es")).esDict;
        break;
      case "pt":
        loaded = (await import("./pt")).ptDict;
        break;
      case "de":
        loaded = (await import("./de")).deDict;
        break;
      case "fr":
        loaded = (await import("./fr")).frDict;
        break;
      case "it":
        loaded = (await import("./it")).itDict;
        break;
      case "id":
        loaded = (await import("./id")).idDict;
        break;
      case "nl":
        loaded = (await import("./nl")).nlDict;
        break;
      case "pl":
        loaded = (await import("./pl")).plDict;
        break;
      case "tr":
        loaded = (await import("./tr")).trDict;
        break;
      case "vi":
        loaded = (await import("./vi")).viDict;
        break;
      case "ru":
        loaded = (await import("./ru")).ruDict;
        break;
      case "ja":
        loaded = (await import("./ja")).jaDict;
        break;
      case "ko":
        loaded = (await import("./ko")).koDict;
        break;
      case "ar":
        loaded = (await import("./ar")).arDict;
        break;
      default:
        loaded = enDict;
        break;
    }
    cachedDictionaries[code] = loaded;
    return loaded;
  } catch (err) {
    console.error(`Failed to load dictionary for ${code}:`, err);
    return enDict;
  }
}

// Synchronous accessor: returns cached dictionary or instant en fallback
export function getDictionary(lang: LanguageCode | string): Dictionary {
  const code = lang as LanguageCode;
  return cachedDictionaries[code] || enDict;
}

export function getCachedDictionary(lang: LanguageCode | string): Dictionary | undefined {
  return cachedDictionaries[lang as LanguageCode];
}

export { enDict };
export type { Dictionary };


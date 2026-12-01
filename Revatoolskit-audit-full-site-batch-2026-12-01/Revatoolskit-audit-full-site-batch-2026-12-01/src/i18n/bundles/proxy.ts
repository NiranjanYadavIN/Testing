import type { LanguageBundle } from "./types";

/**
 * Creates a zero-crash Proxy around a localized object.
 * If any requested key is missing, null, undefined, or empty,
 * it synchronously returns the fallback (English) property.
 * If neither exists, it returns an empty string "" instead of undefined.
 */
export function createNestedProxy<T extends object>(target: Partial<T> | undefined | null, fallback: T): T {
  const safeTarget = target || {};
  return new Proxy(safeTarget as T, {
    get(obj, prop: string | symbol) {
      if (typeof prop === "string") {
        const val = (obj as any)[prop];
        if (val !== undefined && val !== null && val !== "") {
          return val;
        }
        const fallbackVal = (fallback as any)[prop];
        if (fallbackVal !== undefined && fallbackVal !== null) {
          return fallbackVal;
        }
        return "";
      }
      return (obj as any)[prop] ?? (fallback as any)[prop];
    },
    has(obj, prop) {
      return prop in obj || prop in fallback;
    }
  });
}

/**
 * Wraps a target bundle (which might be loading or in fallback)
 * with the base English bundle to guarantee zero crashes.
 */
export function createProxyBundle(
  targetBundle: Partial<LanguageBundle> | null | undefined,
  fallbackBundle: LanguageBundle
): LanguageBundle {
  if (!targetBundle) {
    return fallbackBundle;
  }

  return {
    ws: createNestedProxy(targetBundle.ws, fallbackBundle.ws),
    calc: createNestedProxy(targetBundle.calc, fallbackBundle.calc),
    textSeo: createNestedProxy(targetBundle.textSeo, fallbackBundle.textSeo),
    batch1Calc: createNestedProxy(targetBundle.batch1Calc, fallbackBundle.batch1Calc),
    batch2Design: createNestedProxy(targetBundle.batch2Design, fallbackBundle.batch2Design),
    batch3Data: createNestedProxy(targetBundle.batch3Data, fallbackBundle.batch3Data),
    batch4Svg: createNestedProxy(targetBundle.batch4Svg, fallbackBundle.batch4Svg),
    batch5Image: createNestedProxy(targetBundle.batch5Image, fallbackBundle.batch5Image),
    batch6PdfSeo: createNestedProxy(targetBundle.batch6PdfSeo, fallbackBundle.batch6PdfSeo),
    batch7SocialText: createNestedProxy(targetBundle.batch7SocialText, fallbackBundle.batch7SocialText),
    batch9: createNestedProxy(targetBundle.batch9, fallbackBundle.batch9),
    batch10: createNestedProxy(targetBundle.batch10, fallbackBundle.batch10),
    batch11: createNestedProxy(targetBundle.batch11, fallbackBundle.batch11),
    batch12: createNestedProxy(targetBundle.batch12, fallbackBundle.batch12),
    batch13: createNestedProxy(targetBundle.batch13, fallbackBundle.batch13),
    batch14: createNestedProxy(targetBundle.batch14, fallbackBundle.batch14),
    batch15: createNestedProxy(targetBundle.batch15, fallbackBundle.batch15),
    toolOverrides: targetBundle.toolOverrides || fallbackBundle.toolOverrides || {},
  };
}

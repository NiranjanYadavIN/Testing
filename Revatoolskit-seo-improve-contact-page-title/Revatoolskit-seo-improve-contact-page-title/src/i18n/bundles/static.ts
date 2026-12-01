import { enBundle } from "./en";
import { getLanguageBundle } from "./index";
import type { LanguageCode } from "../config";
import type { LanguageBundle } from "./types";

export function getStaticLanguageBundle(lang: LanguageCode | string): LanguageBundle {
  const code = (lang || "en") as LanguageCode;
  return getLanguageBundle(code);
}


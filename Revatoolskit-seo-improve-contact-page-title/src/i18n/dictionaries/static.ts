import { enDict, Dictionary } from "./en";
import { esDict } from "./es";
import { ptDict } from "./pt";
import { deDict } from "./de";
import { frDict } from "./fr";
import { itDict } from "./it";
import { idDict } from "./id";
import { nlDict } from "./nl";
import { plDict } from "./pl";
import { trDict } from "./tr";
import { viDict } from "./vi";
import { ruDict } from "./ru";
import { jaDict } from "./ja";
import { koDict } from "./ko";
import { arDict } from "./ar";
import { LanguageCode } from "../config";

const staticDictionaries: Record<LanguageCode, Dictionary> = {
  en: enDict,
  es: esDict,
  pt: ptDict,
  de: deDict,
  fr: frDict,
  it: itDict,
  id: idDict,
  nl: nlDict,
  pl: plDict,
  tr: trDict,
  vi: viDict,
  ru: ruDict,
  ja: jaDict,
  ko: koDict,
  ar: arDict,
};

export function getStaticDictionary(lang: LanguageCode | string): Dictionary {
  return staticDictionaries[lang as LanguageCode] || enDict;
}

export type { Dictionary };

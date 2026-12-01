import { getWorkspaceTranslations } from "../workspace-translations";
import { getCalculatorTranslations } from "../calculator-translations";
import { getTextSeoTranslations } from "../text-seo-translations";
import { getBatch1CalcUiTranslations } from "../batch1-calculator-ui-translations";
import { getBatch2DesignUiTranslations } from "../batch2-design-ui-translations";
import { getBatch3DataUiTranslations } from "../batch3-data-ui-translations";
import { getBatch4SvgUiTranslations } from "../batch4-svg-ui-translations";
import { getBatch5ImageUiTranslations } from "../batch5-image-ui-translations";
import { getBatch6PdfSeoUiTranslations } from "../batch6-pdf-seo-ui-translations";
import { getBatch7SocialTextTranslations } from "../batch7-social-text-ui-translations";
import { TOOLS_LOCALIZATION_BATCH9 } from "../tools-localization-batch9";
import { TOOLS_LOCALIZATION_BATCH10 } from "../batch10-tools-translations";
import { TOOLS_LOCALIZATION_BATCH11 } from "../batch11-tools-translations";
import { TOOLS_LOCALIZATION_BATCH12 } from "../batch12-tools-translations";
import { TOOLS_LOCALIZATION_BATCH13 } from "../batch13-tools-translations";
import { TOOLS_LOCALIZATION_BATCH14 } from "../batch14-tools-translations";
import { TOOLS_LOCALIZATION_BATCH15 } from "../batch15-tools-translations";
import { adaptBatch15 } from "./base-en";
import type { LanguageCode } from "../config";
import type { Dictionary } from "../dictionaries";
import type { LanguageBundle, LocalizedToolMeta } from "./types";

export function createLanguageBundle(
  lang: LanguageCode,
  dict: Dictionary,
  toolOverrides: Record<string, Partial<LocalizedToolMeta>>
): LanguageBundle {
  return {
    dict,
    ws: getWorkspaceTranslations(lang),
    calc: getCalculatorTranslations(lang),
    textSeo: getTextSeoTranslations(lang),
    batch1Calc: getBatch1CalcUiTranslations(lang),
    batch2Design: getBatch2DesignUiTranslations(lang),
    batch3Data: getBatch3DataUiTranslations(lang),
    batch4Svg: getBatch4SvgUiTranslations(lang),
    batch5Image: getBatch5ImageUiTranslations(lang),
    batch6PdfSeo: getBatch6PdfSeoUiTranslations(lang),
    batch7SocialText: getBatch7SocialTextTranslations(lang),
    batch9: TOOLS_LOCALIZATION_BATCH9[lang] || TOOLS_LOCALIZATION_BATCH9.en,
    batch10: TOOLS_LOCALIZATION_BATCH10[lang] || TOOLS_LOCALIZATION_BATCH10.en,
    batch11: TOOLS_LOCALIZATION_BATCH11[lang] || TOOLS_LOCALIZATION_BATCH11.en,
    batch12: TOOLS_LOCALIZATION_BATCH12[lang] || TOOLS_LOCALIZATION_BATCH12.en,
    batch13: TOOLS_LOCALIZATION_BATCH13[lang] || TOOLS_LOCALIZATION_BATCH13.en,
    batch14: TOOLS_LOCALIZATION_BATCH14[lang] || TOOLS_LOCALIZATION_BATCH14.en,
    batch15: adaptBatch15(TOOLS_LOCALIZATION_BATCH15[lang] || TOOLS_LOCALIZATION_BATCH15.en),
    toolOverrides,
  };
}

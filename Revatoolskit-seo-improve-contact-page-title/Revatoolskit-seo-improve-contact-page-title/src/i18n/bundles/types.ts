import type { Dictionary } from "../dictionaries";
import type { WorkspaceTranslations } from "../workspace-translations";
import type { CalculatorTranslations } from "../calculator-translations";
import type { TextSeoTranslations } from "../text-seo-translations";
import type { Batch1CalcUiTranslations } from "../batch1-calculator-ui-translations";
import type { Batch2DesignUiTranslations } from "../batch2-design-ui-translations";
import type { Batch3DataUiTranslations } from "../batch3-data-ui-translations";
import type { Batch4SvgUiTranslations } from "../batch4-svg-ui-translations";
import type { Batch5ImageUiTranslations } from "../batch5-image-ui-translations";
import type { Batch6PdfSeoUiTranslations } from "../batch6-pdf-seo-ui-translations";
import type { Batch7SocialTextUiTranslations } from "../batch7-social-text-ui-translations";
import type { ToolsLocalizationBatch9 } from "../tools-localization-batch9";
import type { ToolsLocalizationBatch10 } from "../batch10-tools-translations";
import type { ToolsLocalizationBatch11 } from "../batch11-tools-translations";
import type { ToolsLocalizationBatch12 } from "../batch12-tools-translations";
import type { ToolsLocalizationBatch13 } from "../batch13-tools-translations";
import type { ToolsLocalizationBatch14 } from "../batch14-tools-translations";
import type { ToolsLocalizationBatch15 } from "../batch15-tools-translations";
import type { LocalizedToolMeta } from "../seo/pilot-translations";

export interface LanguageBundle {
  dict?: Dictionary;
  ws: WorkspaceTranslations;
  calc: CalculatorTranslations;
  textSeo: TextSeoTranslations;
  batch1Calc: Batch1CalcUiTranslations;
  batch2Design: Batch2DesignUiTranslations;
  batch3Data: Batch3DataUiTranslations;
  batch4Svg: Batch4SvgUiTranslations;
  batch5Image: Batch5ImageUiTranslations;
  batch6PdfSeo: Batch6PdfSeoUiTranslations;
  batch7SocialText: Batch7SocialTextUiTranslations;
  batch9: ToolsLocalizationBatch9;
  batch10: ToolsLocalizationBatch10;
  batch11: ToolsLocalizationBatch11;
  batch12: ToolsLocalizationBatch12;
  batch13: ToolsLocalizationBatch13;
  batch14: ToolsLocalizationBatch14;
  batch15: ToolsLocalizationBatch15;
  toolOverrides: Record<string, Partial<LocalizedToolMeta>>;
}

export type {
  WorkspaceTranslations,
  CalculatorTranslations,
  TextSeoTranslations,
  Batch1CalcUiTranslations,
  Batch2DesignUiTranslations,
  Batch3DataUiTranslations,
  Batch4SvgUiTranslations,
  Batch5ImageUiTranslations,
  Batch6PdfSeoUiTranslations,
  Batch7SocialTextUiTranslations,
  ToolsLocalizationBatch9,
  ToolsLocalizationBatch10,
  ToolsLocalizationBatch11,
  ToolsLocalizationBatch12,
  ToolsLocalizationBatch13,
  ToolsLocalizationBatch14,
  ToolsLocalizationBatch15,
  LocalizedToolMeta
};

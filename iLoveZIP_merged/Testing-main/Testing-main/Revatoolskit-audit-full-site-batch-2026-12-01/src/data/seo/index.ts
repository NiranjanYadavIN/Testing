import { SeoData } from "../../types";
import { DEVELOPER_SEO } from "./developer";
import { CONVERTER_SEO } from "./converter";
import { DESIGN_SEO } from "./design";
import { CALCULATORS_SEO } from "./calculators";
import { SOCIAL_SEO } from "./social";
import { TEXT_SEO } from "./text";
import { PDF_SEO } from "./pdf";
import { IMAGE_SEO } from "./image";
import { SEO_SEO } from "./seo";

export const COMBINED_SEO_DATA: Record<string, SeoData> = {
  ...DEVELOPER_SEO,
  ...CONVERTER_SEO,
  ...DESIGN_SEO,
  ...CALCULATORS_SEO,
  ...SOCIAL_SEO,
  ...TEXT_SEO,
  ...PDF_SEO,
  ...IMAGE_SEO,
  ...SEO_SEO,
};

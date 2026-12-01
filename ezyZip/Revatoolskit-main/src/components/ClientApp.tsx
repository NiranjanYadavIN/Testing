"use client";

import App from "../App";
import type { ToolItem, SeoData } from "../types";
import type { Dictionary } from "../i18n/dictionaries";

export default function ClientApp({
  initialPath,
  initialDict,
  initialLocalizedTool,
  initialSeoData,
}: {
  initialPath: string;
  initialDict?: Dictionary;
  initialLocalizedTool?: ToolItem;
  initialSeoData?: SeoData;
}) {
  return (
    <App
      initialPath={initialPath}
      initialDict={initialDict}
      initialLocalizedTool={initialLocalizedTool}
      initialSeoData={initialSeoData}
    />
  );
}

import React, { useState, useMemo } from "react";
import {
  Maximize2,
  Sparkles,
  Copy,
  Trash2,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { useI18n } from "../i18n";

const SAMPLES = [
  {
    name: "Static Box No ViewBox",
    value: `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="150" fill="#4f46e5">
  <rect width="300" height="150" rx="10"/>
  <circle cx="150" cy="75" r="30" fill="#f59e0b"/>
</svg>`
  }
];

export default function SvgDimensionExtractor() {
  const { batch4Svg } = useI18n();
  const [svgInput, setSvgInput] = useState<string>(SAMPLES[0].value);
  const [copiedLabel, setCopiedLabel] = useState<boolean>(false);

  const parsedDoc = useMemo(() => {
    if (!svgInput.trim()) return null;
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgInput, "image/svg+xml");
      const parseErrors = doc.getElementsByTagName("parsererror");
      if (parseErrors.length > 0) return null;
      return doc;
    } catch {
      return null;
    }
  }, [svgInput]);

  const dimensionStats = useMemo(() => {
    if (!parsedDoc) {
      return {
        viewBox: "Missing",
        width: "N/A",
        height: "N/A",
        hasViewBox: false,
        aspectRatio: "Unknown"
      };
    }

    const root = parsedDoc.documentElement;
    const viewBox = root.getAttribute("viewBox");
    const width = root.getAttribute("width") || "";
    const height = root.getAttribute("height") || "";

    let hasViewBox = !!viewBox;
    let aspectRatio = "Unknown";

    if (viewBox) {
      const parts = viewBox.trim().split(/\s+/);
      if (parts.length === 4) {
        const wFloat = parseFloat(parts[2]);
        const hFloat = parseFloat(parts[3]);
        if (!isNaN(wFloat) && !isNaN(hFloat) && hFloat !== 0) {
          aspectRatio = `${(wFloat / hFloat).toFixed(2)} : 1 (${wFloat}x${hFloat})`;
        }
      }
    } else if (width && height) {
      const wFloat = parseFloat(width);
      const hFloat = parseFloat(height);
      if (!isNaN(wFloat) && !isNaN(hFloat) && hFloat !== 0) {
        aspectRatio = `${(wFloat / hFloat).toFixed(2)} : 1 (${wFloat}x${hFloat})`;
      }
    }

    return {
      viewBox: viewBox || "Missing",
      width: width || "Not specified",
      height: height || "Not specified",
      hasViewBox,
      aspectRatio
    };
  }, [parsedDoc]);

  // Fix and inject dynamic viewBox values
  const handleAutoFixDimensions = () => {
    if (!parsedDoc) return;
    try {
      const clone = parsedDoc.cloneNode(true) as Document;
      const root = clone.documentElement;

      const currentW = root.getAttribute("width") || "100";
      const currentH = root.getAttribute("height") || "100";

      const cleanW = parseFloat(currentW.replace(/px/gi, "")) || 100;
      const cleanH = parseFloat(currentH.replace(/px/gi, "")) || 100;

      // Inject viewBox and strip static dimensions
      root.setAttribute("viewBox", `0 0 ${cleanW} ${cleanH}`);
      root.removeAttribute("width");
      root.removeAttribute("height");

      const result = new XMLSerializer().serializeToString(clone);
      setSvgInput(result);
    } catch {}
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(svgInput).then(() => {
      setCopiedLabel(true);
      setTimeout(() => setCopiedLabel(false), 2000);
    });
  };

  return (
    <div className="space-y-6" id="svg-dimensions-extractor-workspace">
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800" id="dimensions-title">
          {batch4Svg.dimensionExtractorTitle}
        </h3>
        <p className="text-xs text-slate-500 mt-1" id="dimensions-desc">
          {batch4Svg.dimensionExtractorDesc}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* Inputs section */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
              {batch4Svg.sourceXml}
            </span>
            <textarea
              id="dimensions-textarea"
              value={svgInput}
              onChange={(e) => setSvgInput(e.target.value)}
              placeholder="Paste raw SVG here..."
              className="w-full h-80 p-3 bg-slate-50 border rounded-xl font-mono text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <button
              onClick={() => setSvgInput(SAMPLES[0].value)}
              className="px-3 py-1 bg-white hover:bg-slate-50 border text-xs font-bold text-slate-700 rounded-lg cursor-pointer"
            >
              {batch4Svg.resetColors}
            </button>
          </div>

          {/* Diagnostics and automatic fixes updates */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              {batch4Svg.dimensionAudit}
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 border rounded-xl space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">{batch4Svg.viewBoxGeometry}</span>
                <span className={`text-sm font-extrabold font-mono ${dimensionStats.hasViewBox ? "text-emerald-700" : "text-amber-700"}`}>
                  {dimensionStats.viewBox}
                </span>
              </div>
              <div className="bg-slate-55 p-4 border rounded-xl space-y-1 bg-slate-50">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">{batch4Svg.aspectRatio}</span>
                <span className="text-sm font-extrabold text-slate-700 font-mono">
                  {dimensionStats.aspectRatio}
                </span>
              </div>
              <div className="bg-slate-50 p-4 border rounded-xl space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">{batch4Svg.widthAttribute}</span>
                <span className="text-sm font-extrabold text-slate-700 font-mono">{dimensionStats.width}</span>
              </div>
              <div className="bg-slate-50 p-4 border rounded-xl space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">{batch4Svg.heightAttribute}</span>
                <span className="text-sm font-extrabold text-slate-700 font-mono">{dimensionStats.height}</span>
              </div>
            </div>

            {/* Warning alert message status or success checks */}
            {!dimensionStats.hasViewBox ? (
              <div className="p-4 bg-amber-50 border border-amber-100 text-amber-800 rounded-xl space-y-2 text-xs">
                <p className="font-bold flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4 text-amber-500" />
                  <span>{batch4Svg.missingViewBox}</span>
                </p>
                <p className="text-slate-650">
                  {batch4Svg.fixedDimensions}
                </p>
                <button
                  onClick={handleAutoFixDimensions}
                  className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-extrabold rounded-lg select-none cursor-pointer transition shadow"
                  id="btn-fix-dimensions"
                >
                  {batch4Svg.autoFixViewBox}
                </button>
              </div>
            ) : (
              <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl flex items-start space-x-2 text-xs">
                <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600" />
                <div>
                  <span className="font-bold block">{batch4Svg.hasViewBox}</span>
                  {batch4Svg.fluidDimensions}
                </div>
              </div>
            )}

            {/* Results output section */}
            <div className="space-y-2 pt-2 border-t">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-600 uppercase tracking-wider">{batch4Svg.decodedXmlMarkupOutput}</span>
                <button
                  onClick={handleCopy}
                  className="px-3.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs cursor-pointer shadow-sm"
                  id="btn-copy-dimensions-svg"
                >
                  {copiedLabel ? batch4Svg.copied : batch4Svg.copyCode}
                </button>
              </div>
              <textarea
                readOnly
                value={svgInput}
                className="w-full h-32 bg-slate-100 p-2 text-xs font-mono border rounded-lg focus:outline-none select-all block"
                id="dimensions-output-textarea"
              />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

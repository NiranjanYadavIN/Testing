import React, { useState, useMemo } from "react";
import {
  Palette,
  Sparkles,
  Copy,
  Trash2,
  RefreshCw,
  Upload
} from "lucide-react";
import { useI18n } from "../i18n";
import { sanitizeSvgMarkup } from "../lib/sanitize-svg";

const SAMPLES = [
  {
    name: "Cosmic Star Emblem",
    value: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" rx="20" fill="#4f46e5"/>
  <circle cx="50" cy="50" r="30" fill="#312e81"/>
  <path d="M50 22 L59 41 H80 L63 52 L68 71 L50 60 L32 71 L37 52 L20 41 H41 Z" fill="#38bdf8"/>
  <circle cx="50" cy="50" r="8" fill="#f59e0b"/>
</svg>`
  }
];

export default function SvgColorEditor() {
  const { batch4Svg } = useI18n();
  const [svgInput, setSvgInput] = useState<string>(SAMPLES[0].value);
  const [bgType, setBgType] = useState<string>("checker-light");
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

  // Color Palette extraction logic
  const colorPalette = useMemo(() => {
    if (!parsedDoc) return [];
    const colors = new Set<string>();
    const elements = parsedDoc.querySelectorAll("*");

    elements.forEach((el) => {
      // Direct fill
      const fill = el.getAttribute("fill");
      if (fill && fill !== "none" && !fill.startsWith("url(") && !fill.startsWith("inherit")) {
        colors.add(fill.trim());
      }
      // Direct stroke
      const stroke = el.getAttribute("stroke");
      if (stroke && stroke !== "none" && !stroke.startsWith("url(") && !stroke.startsWith("inherit")) {
        colors.add(stroke.trim());
      }
      // Inline styles
      const style = el.getAttribute("style");
      if (style) {
        const fillMatch = style.match(/fill:\s*([^;]+)/i);
        const strokeMatch = style.match(/stroke:\s*([^;]+)/i);
        if (fillMatch && fillMatch[1] !== "none" && !fillMatch[1].startsWith("url(")) {
          colors.add(fillMatch[1].trim());
        }
        if (strokeMatch && strokeMatch[1] !== "none" && !strokeMatch[1].startsWith("url(")) {
          colors.add(strokeMatch[1].trim());
        }
      }
    });

    return Array.from(colors);
  }, [parsedDoc]);

  // Replace colors in source XML
  const replaceColors = (colorMap: { [oldColor: string]: string }) => {
    if (!parsedDoc) return;
    try {
      const clone = parsedDoc.cloneNode(true) as Document;
      const elements = clone.querySelectorAll("*");

      elements.forEach((el) => {
        const fill = el.getAttribute("fill");
        if (fill && colorMap[fill.trim()]) {
          el.setAttribute("fill", colorMap[fill.trim()]);
        }

        const stroke = el.getAttribute("stroke");
        if (stroke && colorMap[stroke.trim()]) {
          el.setAttribute("stroke", colorMap[stroke.trim()]);
        }

        const style = el.getAttribute("style");
        if (style) {
          let styleStr = style;
          Object.entries(colorMap).forEach(([oldC, newC]) => {
            const regex = new RegExp(`(fill|stroke):\\s*${oldC}`, "gi");
            styleStr = styleStr.replace(regex, `$1: ${newC}`);
          });
          el.setAttribute("style", styleStr);
        }
      });

      const text = new XMLSerializer().serializeToString(clone);
      setSvgInput(text);
    } catch {}
  };

  const applySingleColorChange = (oldVal: string, newVal: string) => {
    replaceColors({ [oldVal.trim()]: newVal });
  };

  // Preset Filters
  const applyPresetFilter = (type: "grayscale" | "sunset" | "ocean" | "invert") => {
    const map: { [oldColor: string]: string } = {};
    colorPalette.forEach((oldC) => {
      if (type === "grayscale") {
        map[oldC] = "#4b5563"; // high contrast default slate
      } else if (type === "sunset") {
        map[oldC] = "#f97316"; // warm harvest orange
      } else if (type === "ocean") {
        map[oldC] = "#0284c7"; // royal sky deep blue
      } else if (type === "invert") {
        map[oldC] = invertHex(oldC);
      }
    });
    replaceColors(map);
  };

  const invertHex = (hex: string): string => {
    if (!hex.startsWith("#")) return hex;
    let clean = hex.slice(1);
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (clean.length !== 6) return hex;
    const r = (255 - parseInt(clean.slice(0, 2), 16)).toString(16).padStart(2, "0");
    const g = (255 - parseInt(clean.slice(2, 4), 16)).toString(16).padStart(2, "0");
    const b = (255 - parseInt(clean.slice(4, 6), 16)).toString(16).padStart(2, "0");
    return `#${r}${g}${b}`;
  };

  const triggerCopy = () => {
    navigator.clipboard.writeText(svgInput).then(() => {
      setCopiedLabel(true);
      setTimeout(() => setCopiedLabel(false), 2000);
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) setSvgInput(text);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6" id="svg-color-swapper-workspace">
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800" id="colors-title">
          {batch4Svg.colorEditorTitle}
        </h3>
        <p className="text-xs text-slate-500 mt-1" id="colors-desc">
          {batch4Svg.colorEditorDesc}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* Inputs, Swatches, and Config panel */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
              <span>{batch4Svg.sourceXml}</span>
              <label htmlFor="file-input-colors" className="cursor-pointer hover:text-indigo-600 flex items-center space-x-1">
                <Upload className="w-3.5 h-3.5" />
                <span>{batch4Svg.uploadSvg}</span>
              </label>
              <input type="file" id="file-input-colors" accept=".svg" onChange={handleFileUpload} className="hidden" />
            </div>

            <textarea
              id="colors-textarea"
              value={svgInput}
              onChange={(e) => setSvgInput(e.target.value)}
              placeholder="Paste SVG containing styling elements inside..."
              className="w-full h-56 p-3 bg-slate-50 border rounded-xl font-mono text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />

            {/* Extracted Swatches */}
            <div className="bg-slate-50 p-5 rounded-2xl border space-y-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block border-b pb-2">
                {batch4Svg.detectedColors} ({colorPalette.length})
              </span>

              {colorPalette.length === 0 ? (
                <p className="text-xs text-slate-500 font-medium text-center py-2">
                  {batch4Svg.noColorsDetected}
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {colorPalette.map((color, idx) => (
                    <div key={idx} className="flex items-center space-x-2 bg-white p-2 border rounded-xl transition hover:border-slate-300">
                      <input
                        type="color"
                        value={color.startsWith("#") && (color.length === 4 || color.length === 7) ? color : "#ffffff"}
                        onChange={(e) => applySingleColorChange(color, e.target.value)}
                        className="w-8 h-8 rounded-lg cursor-pointer border-0 p-0 overflow-hidden shrink-0"
                        id={`colors-swatch-picker-${idx}`}
                      />
                      <div className="text-left">
                        <span className="text-[10px] uppercase font-bold text-slate-500 block">{batch4Svg.originalColor}</span>
                        <span className="text-xs font-mono font-bold text-slate-800">{color}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Global preset modifiers */}
            <div className="bg-slate-50 p-4 border rounded-xl space-y-2">
              <span className="text-xs font-bold text-slate-600 block uppercase">{batch4Svg.colorReplacements}</span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => applyPresetFilter("grayscale")}
                  className="px-3 py-1.5 text-xs bg-white hover:bg-slate-100 border text-slate-700 rounded-lg font-bold cursor-pointer transition shadow-sm"
                >
                  Grayscale
                </button>
                <button
                  onClick={() => applyPresetFilter("sunset")}
                  className="px-3 py-1.5 text-xs bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-700 rounded-lg font-bold cursor-pointer transition shadow-sm"
                >
                  Sunset Harvest
                </button>
                <button
                  onClick={() => applyPresetFilter("ocean")}
                  className="px-3 py-1.5 text-xs bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 rounded-lg font-bold cursor-pointer transition shadow-sm"
                >
                  Ocean Sky
                </button>
                <button
                  onClick={() => applyPresetFilter("invert")}
                  className="px-3 py-1.5 text-xs bg-slate-900 hover:bg-slate-850 text-white rounded-lg font-bold cursor-pointer transition shadow-sm"
                >
                  Invert
                </button>
              </div>
            </div>
          </div>

          {/* Right Preview area and action code */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
              <span>{batch4Svg.liveStageBoard}</span>
              <div className="flex space-x-1.5 bg-slate-50 p-1 border rounded-lg">
                <button
                  onClick={() => setBgType("checker-light")}
                  className={`px-2 py-0.5 text-[10px] rounded ${bgType === "checker-light" ? "bg-indigo-600 text-white" : "text-slate-600"}`}
                >
                  {batch4Svg.gridL}
                </button>
                <button
                  onClick={() => setBgType("checker-dark")}
                  className={`px-2 py-0.5 text-[10px] rounded ${bgType === "checker-dark" ? "bg-indigo-600 text-white" : "text-slate-600"}`}
                >
                  {batch4Svg.gridD}
                </button>
              </div>
            </div>

            <div
              className={`w-full h-64 rounded-2xl relative overflow-hidden flex items-center justify-center border transition-all ${
                bgType === "checker-light"
                  ? "bg-[linear-gradient(45deg,#ccc_25%,transparent_25%),linear-gradient(-45deg,#ccc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ccc_75%),linear-gradient(-45deg,transparent_75%,#ccc_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,8px_0px] bg-slate-50"
                  : "bg-[linear-gradient(45deg,#334155_25%,transparent_25%),linear-gradient(-45deg,#334155_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#334155_75%),linear-gradient(-45deg,transparent_75,#334155_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,8px_0px] bg-slate-900"
              }`}
              id="colors-viewer-canvas"
            >
              {parsedDoc ? (
                <div
                  dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(svgInput) }}
                  className="scale-150 transition-transform flex items-center justify-center"
                />
              ) : (
                <p className="text-xs text-slate-400">{batch4Svg.syntaxError}</p>
              )}
            </div>

            {/* Clean updated code segment copy options */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-600 uppercase tracking-wider">{batch4Svg.decodedXmlMarkupOutput}</span>
                <button
                  onClick={triggerCopy}
                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg cursor-pointer"
                  id="btn-copy-color-edited-svg"
                >
                  {copiedLabel ? batch4Svg.copied : batch4Svg.copyCode}
                </button>
              </div>
              <textarea
                readOnly
                value={svgInput}
                className="w-full h-36 bg-slate-100 p-2 text-xs font-mono border rounded-lg focus:outline-none select-all"
                id="colors-output-textarea"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

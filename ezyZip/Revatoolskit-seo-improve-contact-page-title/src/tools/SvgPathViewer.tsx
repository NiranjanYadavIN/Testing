import React, { useState, useMemo } from "react";
import {
  Layers,
  Sparkles,
  Copy,
  Trash2,
  Info,
  Maximize2,
  Upload
} from "lucide-react";
import { useI18n } from "../i18n";
import { sanitizeSvgMarkup } from "../lib/sanitize-svg";

// Beautiful interactive planetary & tech logo presets
const SAMPLES = [
  {
    name: "Golden Geometric Star",
    value: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" rx="15" fill="#1e1b4b"/>
  <!-- Circle planetary -->
  <circle cx="50" cy="50" r="32" fill="#312e81"/>
  <!-- Path 1: Star Outer layout -->
  <path id="path-outer-star" d="M50 18 L61 38 H83 L66 52 L72 73 L50 60 L28 73 L34 52 L17 38 H39 Z" fill="#38bdf8"/>
  <!-- Path 2: Inner diamond layout -->
  <path id="path-inner-diamond" d="M50 35 L58 50 L50 65 L42 50 Z" fill="#f59e0b"/>
</svg>`
  }
];

interface PathItem {
  id: string;
  index: number;
  d: string;
  fill: string;
  stroke: string;
  rawNode: string;
}

export default function SvgPathViewer() {
  const { batch4Svg } = useI18n();
  const [svgInput, setSvgInput] = useState<string>(SAMPLES[0].value);
  const [isolatedPathIdx, setIsolatedPathIdx] = useState<number | null>(null);
  const [bgType, setBgType] = useState<string>("checker-light");
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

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

  // Extract path entities
  const pathsList = useMemo(() => {
    if (!parsedDoc) return [];
    const elements = parsedDoc.querySelectorAll("path");
    return Array.from(elements).map((el: any, i) => ({
      id: el.getAttribute("id") || `path-${i}`,
      index: i,
      d: el.getAttribute("d") || "",
      fill: el.getAttribute("fill") || "none",
      stroke: el.getAttribute("stroke") || "none",
      rawNode: el.outerHTML
    }));
  }, [parsedDoc]);

  // Render isolated highlighted layers representation
  const isolatedPathSvg = useMemo(() => {
    if (!parsedDoc || isolatedPathIdx === null) return svgInput;
    try {
      const clone = parsedDoc.cloneNode(true) as Document;
      const allPaths = clone.querySelectorAll("path");

      allPaths.forEach((p, idx) => {
        if (idx !== isolatedPathIdx) {
          // Dim surrounding layers for visual context separation
          p.setAttribute("opacity", "0.08");
        } else {
          // Highlight target active path with bright neon pink stroke
          p.setAttribute("stroke", "#ec4899");
          p.setAttribute("stroke-width", "3.5");
          p.setAttribute("opacity", "1");
        }
      });
      return new XMLSerializer().serializeToString(clone);
    } catch {
      return svgInput;
    }
  }, [parsedDoc, isolatedPathIdx, svgInput]);

  const triggerCopy = (label: string, text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 2000);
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
    <div className="space-y-6" id="svg-paths-viewer-workspace">
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800" id="paths-title">
          {batch4Svg.pathViewerTitle}
        </h3>
        <p className="text-xs text-slate-500 mt-1" id="paths-desc">
          {batch4Svg.pathViewerDesc}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* Left Inputs block */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
              <span>{batch4Svg.sourceXml}</span>
              <label htmlFor="file-input-paths" className="cursor-pointer hover:text-indigo-600 flex items-center space-x-1">
                <Upload className="w-3.5 h-3.5" />
                <span>{batch4Svg.uploadSvg}</span>
              </label>
              <input type="file" id="file-input-paths" accept=".svg" onChange={handleFileUpload} className="hidden" />
            </div>

            <textarea
              id="paths-textarea"
              value={svgInput}
              onChange={(e) => {
                setSvgInput(e.target.value);
                setIsolatedPathIdx(null);
              }}
              placeholder="Paste SVG containing <path> tags here..."
              className="w-full h-64 p-3 bg-slate-50 border rounded-xl font-mono text-xs focus:bg-white focus:outline-none"
            />

            {/* List of active paths */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                {batch4Svg.totalPaths} ({pathsList.length})
              </span>

              {pathsList.length === 0 ? (
                <div className="p-4 border rounded-xl bg-slate-50 text-center text-xs text-slate-500 font-medium">
                  {batch4Svg.noPathsFound}
                </div>
              ) : (
                <div className="max-h-60 overflow-y-auto pr-2 space-y-2 border-t pt-2">
                  {pathsList.map((path) => (
                    <div
                      key={path.index}
                      onClick={() => setIsolatedPathIdx(isolatedPathIdx === path.index ? null : path.index)}
                      className={`p-3 border rounded-xl cursor-pointer text-left transition ${
                        isolatedPathIdx === path.index
                          ? "bg-pink-50 border-pink-300 ring-2 ring-pink-500/10"
                          : "bg-white hover:bg-slate-50 border-slate-200"
                      }`}
                      id={`path-selector-item-${path.index}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-700">
                          {batch4Svg.isolatedPath} #{path.index + 1} ({path.id})
                        </span>
                        <div className="flex space-x-1.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              triggerCopy(`d-${path.index}`, path.d);
                            }}
                            className="px-2 py-0.5 text-[10px] text-indigo-600 hover:text-indigo-800 bg-indigo-50 border border-indigo-100 rounded"
                            id={`btn-copy-d-coords-${path.index}`}
                          >
                            {copiedLabel === `d-${path.index}` ? batch4Svg.copied : batch4Svg.copyPathData}
                          </button>
                        </div>
                      </div>
                      <p className="text-[10px] font-mono text-slate-400 mt-1 block truncate">
                        d="{path.d}"
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2">
                        <span>Fill: <strong className="text-slate-700">{path.fill}</strong></span>
                        <span>Stroke: <strong className="text-slate-700">{path.stroke}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Visualizer board */}
          <div className="lg:col-span-7 space-y-4">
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
              className={`w-full h-80 rounded-2xl relative overflow-hidden flex items-center justify-center border transition-all ${
                bgType === "checker-light"
                  ? "bg-[linear-gradient(45deg,#ccc_25%,transparent_25%),linear-gradient(-45deg,#ccc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ccc_75%),linear-gradient(-45deg,transparent_75%,#ccc_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,8px_0px] bg-slate-50"
                  : "bg-[linear-gradient(45deg,#334155_25%,transparent_25%),linear-gradient(-45deg,#334155_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#334155_75%),linear-gradient(-45deg,transparent_75%,#334155_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,8px_0px] bg-slate-900"
              }`}
              id="paths-visualizer-canvas"
            >
              <div
                dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(isolatedPathSvg) }}
                className="max-w-full max-h-full flex items-center justify-center scale-150 transition-transform"
              />

              {isolatedPathIdx !== null && (
                <div className="absolute top-3 left-3 bg-pink-600 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md">
                  {batch4Svg.isolate}: #{isolatedPathIdx + 1}
                </div>
              )}
            </div>

            <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl text-xs text-slate-700">
              <span className="font-bold block text-slate-800 mb-1">{batch4Svg.pathCommands}</span>
              {batch4Svg.pathViewerDesc}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

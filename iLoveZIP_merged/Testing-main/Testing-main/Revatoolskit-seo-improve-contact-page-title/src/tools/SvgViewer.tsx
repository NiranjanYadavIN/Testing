import React, { useState, useMemo } from "react";
import {
  Eye,
  Grid,
  Maximize2,
  Sliders,
  Sparkles,
  Info,
  Copy,
  Trash2,
  Upload
} from "lucide-react";
import { useI18n } from "../i18n";
import { sanitizeSvgMarkup } from "../lib/sanitize-svg";

const SAMPLES = [
  {
    name: "Cosmic Emblem",
    value: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <!-- Rounded elegant card background -->
  <rect width="100" height="100" rx="20" fill="#4f46e5"/>
  <!-- Dark mysterious planetary glow -->
  <circle cx="50" cy="50" r="30" fill="#312e81"/>
  <!-- Golden geometric vector star -->
  <path d="M50 22 L59 41 H80 L63 52 L68 71 L50 60 L32 71 L37 52 L20 41 H41 Z" fill="#38bdf8"/>
  <circle cx="50" cy="50" r="8" fill="#f59e0b"/>
</svg>`
  },
  {
    name: "Shield Badge",
    value: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06b6d4" />
      <stop offset="100%" stop-color="#3b82f6" />
    </linearGradient>
  </defs>
  <path d="M60 15 L100 30 C100 65 80 95 60 105 C40 95 20 65 20 30 Z" fill="url(#shieldGrad)" />
  <path d="M60 30 L85 41 C85 66 73 88 60 95 C47 88 35 66 35 41 Z" fill="#1e1b4b" opacity="0.8" />
  <circle cx="60" cy="55" r="16" fill="none" stroke="#22c55e" stroke-width="4" stroke-dasharray="10, 5" />
</svg>`
  }
];

export default function SvgViewer() {
  const { batch4Svg } = useI18n();
  const [svgInput, setSvgInput] = useState<string>(SAMPLES[0].value);
  const [bgType, setBgType] = useState<string>("checker-light");
  const [zoomScale, setZoomScale] = useState<number>(100);
  const [autoSizing, setAutoSizing] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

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

  const stats = useMemo(() => {
    if (!parsedDoc) {
      return {
        size: 0,
        viewBox: "N/A",
        paths: 0,
        tags: 0
      };
    }
    const root = parsedDoc.documentElement;
    const pathCount = parsedDoc.querySelectorAll("path").length;
    const totalTags = parsedDoc.querySelectorAll("*").length;
    return {
      size: new Blob([svgInput]).size,
      viewBox: root.getAttribute("viewBox") || "Missing",
      paths: pathCount,
      tags: totalTags
    };
  }, [svgInput, parsedDoc]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(svgInput).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
    <div className="space-y-6" id="svg-viewer-workspace">
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800" id="viewer-title">
          {batch4Svg.svgViewerTitle}
        </h3>
        <p className="text-xs text-slate-500 mt-1" id="viewer-desc">
          {batch4Svg.svgViewerDesc}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          {/* Left XML and file load panel */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
              <span>{batch4Svg.rawSvgInput}</span>
              <label htmlFor="viewer-file-upload" className="cursor-pointer hover:text-indigo-600 flex items-center space-x-1">
                <Upload className="w-3.5 h-3.5" />
                <span>{batch4Svg.uploadSvg}</span>
              </label>
              <input type="file" id="viewer-file-upload" accept=".svg" onChange={handleFileUpload} className="hidden" />
            </div>

            <textarea
              id="viewer-textarea"
              value={svgInput}
              onChange={(e) => setSvgInput(e.target.value)}
              placeholder={batch4Svg.pasteRawXmlPlaceholder}
              className="w-full h-80 p-3 bg-slate-50 border rounded-xl font-mono text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-y"
            />

            <div className="flex flex-wrap gap-2">
              {SAMPLES.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setSvgInput(s.value)}
                  className="px-2.5 py-1 text-xs border bg-white hover:bg-slate-50 text-slate-600 rounded-lg font-semibold cursor-pointer"
                  id={`btn-load-view-preset-${idx}`}
                >
                  {batch4Svg.preset} {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right Visual board viewport */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">{batch4Svg.liveStageBoard}</span>
              <div className="flex items-center space-x-1 bg-slate-50 p-1 border rounded-lg">
                <button
                  onClick={() => setBgType("checker-light")}
                  className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded ${bgType === "checker-light" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-200"}`}
                  id="btn-bg-light"
                >
                  {batch4Svg.gridL}
                </button>
                <button
                  onClick={() => setBgType("checker-dark")}
                  className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded ${bgType === "checker-dark" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-200"}`}
                  id="btn-bg-dark"
                >
                  {batch4Svg.gridD}
                </button>
                <button
                  onClick={() => setBgType("clean-dark")}
                  className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded ${bgType === "clean-dark" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-200"}`}
                  id="btn-bg-carbon"
                >
                  {batch4Svg.carbon}
                </button>
              </div>
            </div>

            {/* Rendering Canvas Frame Area */}
            <div
              className={`w-full h-80 rounded-2xl relative overflow-hidden flex items-center justify-center border transition-all ${
                bgType === "checker-light"
                  ? "bg-[linear-gradient(45deg,#ccc_25%,transparent_25%),linear-gradient(-45deg,#ccc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ccc_75%),linear-gradient(-45deg,transparent_75%,#ccc_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,8px_0px] bg-slate-50"
                  : bgType === "checker-dark"
                    ? "bg-[linear-gradient(45deg,#334155_25%,transparent_25%),linear-gradient(-45deg,#334155_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#334155_75%),linear-gradient(-45deg,transparent_75,#334155_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,8px_0px] bg-slate-900"
                    : "bg-slate-950"
              }`}
              id="svg-render-canvas"
            >
              {parsedDoc ? (
                <div
                  style={{
                    transform: `scale(${zoomScale / 100})`,
                    width: autoSizing ? "100%" : "auto",
                    height: autoSizing ? "100%" : "auto"
                  }}
                  className="transition-transform duration-100"
                  dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(svgInput) }}
                />
              ) : (
                <div className="text-center p-6 text-slate-400">
                  <Maximize2 className="w-10 h-10 mx-auto opacity-35 mb-2" />
                  <p className="text-xs">{batch4Svg.noActiveNodes}</p>
                </div>
              )}
            </div>

            {/* Canvas Sliders & Controllers */}
            <div className="bg-slate-50 p-4 border rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-bold text-slate-600">
                  <span>{batch4Svg.zoomLevelAdjustment}</span>
                  <span className="text-indigo-600 font-mono">{zoomScale}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="500"
                  value={zoomScale}
                  onChange={(e) => setZoomScale(Number(e.target.value))}
                  className="w-full h-1 bg-slate-200 accent-indigo-600 appearance-none cursor-pointer rounded-lg"
                  id="range-zoom-scale"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-600">{batch4Svg.autoFitWidth}</span>
                <input
                  type="checkbox"
                  checked={autoSizing}
                  onChange={(e) => setAutoSizing(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded cursor-pointer"
                  id="chk-auto-sizing"
                />
              </div>
            </div>

            {/* Diagnostics Stats card */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white p-3 border rounded-xl text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">{batch4Svg.originalSize}</span>
                <span className="text-lg font-black text-slate-700">{stats.size} B</span>
              </div>
              <div className="bg-white p-3 border rounded-xl text-center">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">{batch4Svg.viewBox}</span>
                <span className="text-xs font-black text-indigo-700 font-mono block truncate mt-1">{stats.viewBox}</span>
              </div>
              <div className="bg-white p-3 border rounded-xl text-center">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block">{batch4Svg.directPaths}</span>
                <span className="text-lg font-black text-emerald-700">{stats.paths}</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

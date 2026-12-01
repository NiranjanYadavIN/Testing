import React, { useState, useMemo, useEffect } from "react";
import { sanitizeSvgMarkup } from "../lib/sanitize-svg";
import {
  Sliders,
  Sparkles,
  Copy,
  Trash2,
  Download,
  Upload,
  AlertCircle,
  HelpCircle,
  CheckCircle,
  Grid
} from "lucide-react";
import { useI18n } from "../i18n";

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

export default function SvgOptimizer() {
  const { ws } = useI18n();
  const [svgInput, setSvgInput] = useState<string>(SAMPLES[0].value);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Optimization parameters
  const [optRemoveComments, setOptRemoveComments] = useState<boolean>(true);
  const [optRemoveXmlDecl, setOptRemoveXmlDecl] = useState<boolean>(true);
  const [optRemoveAttrs, setOptRemoveAttrs] = useState<boolean>(true);
  const [optMinify, setOptMinify] = useState<boolean>(true);
  const [optPrecision, setOptPrecision] = useState<number>(2);

  const [copiedLabel, setCopiedLabel] = useState<boolean>(false);

  const parsedDoc = useMemo(() => {
    if (!svgInput.trim()) return null;
    try {
      const safeSvg = sanitizeSvgMarkup(svgInput);
      if (!safeSvg) return null;
      const parser = new DOMParser();
      const doc = parser.parseFromString(safeSvg, "image/svg+xml");
      if (doc.getElementsByTagName("parsererror").length > 0) return null;
      return doc;
    } catch {
      return null;
    }
  }, [svgInput]);

  useEffect(() => {
    if (!svgInput.trim()) setErrorMsg("Please provide an SVG code.");
    else if (!parsedDoc) setErrorMsg("The SVG is invalid or contains unsafe content that was removed or rejected.");
    else setErrorMsg(null);
  }, [svgInput, parsedDoc]);

  const optimizedSvg = useMemo(() => {
    if (!parsedDoc) return "";
    try {
      const clone = parsedDoc.cloneNode(true) as Document;
      const root = clone.documentElement;

      if (optRemoveAttrs) {
        const metadataElements = clone.querySelectorAll("metadata, sodipodi\\:namedview, inkscape\\:grid, sketch\\:type");
        metadataElements.forEach((node) => node.remove());

        const attrsToRemove = [
          "xml:space",
          "xmlns:sodipodi",
          "xmlns:inkscape",
          "xmlns:sketch",
          "sodipodi:docname",
          "inkscape:version"
        ];
        attrsToRemove.forEach((attr) => {
          root.removeAttribute(attr);
          clone.querySelectorAll("*").forEach((el) => el.removeAttribute(attr));
        });
      }

      let xmlString = new XMLSerializer().serializeToString(clone);

      if (optRemoveComments) {
        xmlString = xmlString.replace(/<!--[\s\S]*?-->/g, "");
      }

      if (optRemoveXmlDecl) {
        xmlString = xmlString.replace(/<\?xml[\s\S]*?\?>/i, "");
        xmlString = xmlString.replace(/<!DOCTYPE[\s\S]*?>/i, "");
      }

      if (optPrecision < 5) {
        const floatRegex = /(-?\d+\.\d+)/g;
        xmlString = xmlString.replace(floatRegex, (match) => {
          const val = parseFloat(match);
          return val.toFixed(optPrecision).replace(/\.0+$/, "");
        });
      }

      if (optMinify) {
        xmlString = xmlString.replace(/>\s+</g, "><").trim();
      }

      return xmlString;
    } catch (e: any) {
      return `Optimization error: ${e.message}`;
    }
  }, [parsedDoc, optRemoveComments, optRemoveXmlDecl, optRemoveAttrs, optMinify, optPrecision]);

  const stats = useMemo(() => {
    const origSize = new Blob([svgInput]).size;
    const optSize = new Blob([optimizedSvg]).size;
    const savings = origSize > 0 ? ((origSize - optSize) / origSize) * 100 : 0;
    return {
      originalSize: origSize,
      optimizedSize: optSize,
      savings: savings > 0 ? savings : 0
    };
  }, [svgInput, optimizedSvg]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(optimizedSvg).then(() => {
      setCopiedLabel(true);
      setTimeout(() => setCopiedLabel(false), 2000);
    });
  };

  const handleDownload = () => {
    const blob = new Blob([optimizedSvg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "optimized_vector.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("SVG files must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }
    if (file.type !== "image/svg+xml" && !file.name.toLowerCase().endsWith(".svg")) {
      setErrorMsg("Please select a valid .svg file.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string" || !sanitizeSvgMarkup(reader.result)) {
        setErrorMsg("The selected file is not a valid, safe SVG.");
        return;
      }
      setSvgInput(reader.result);
      setErrorMsg(null);
    };
    reader.onerror = () => setErrorMsg("The SVG file could not be read.");
    reader.onabort = () => setErrorMsg("SVG file reading was cancelled.");
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="space-y-6" id="svg-optimizer-workspace">
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800" id="opt-title">
          Professional SVG Optimizer
        </h3>
        <p className="text-xs text-slate-500 mt-1" id="opt-desc">
          Upload or paste your SVG files to strip metadata, prune design editor tags, and control vector decimal coordinates for lighter bandwidth payloads.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-600 tracking-wider">
                {ws.sourceSvgCode}
              </span>
              <label 
                htmlFor="opt-file" 
                className="px-2.5 py-1 text-xs bg-slate-50 hover:bg-slate-100 border rounded-lg font-semibold text-slate-700 cursor-pointer flex items-center space-x-1"
                id="opt-file-lbl"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{ws.uploadSvg}</span>
              </label>
              <input type="file" id="opt-file" accept=".svg" onChange={handleFileUpload} className="hidden" />
            </div>

            <textarea
              id="opt-input-textarea"
              value={svgInput}
              onChange={(e) => setSvgInput(e.target.value)}
              placeholder="Paste your <svg> tags here..."
              className="w-full h-80 p-3 bg-slate-50 border rounded-xl font-mono text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />

            <div className="flex flex-wrap gap-2">
              {SAMPLES.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setSvgInput(s.value)}
                  className="px-2 py-1 text-xs bg-white border hover:bg-slate-50 rounded-lg text-slate-600 font-semibold cursor-pointer"
                  id={`opt-sample-btn-${idx}`}
                >
                  Load {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-slate-50 p-5 rounded-2xl border space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block border-b pb-2">
                {ws.options}
              </span>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="opt-comments-check" className="font-semibold text-slate-700 cursor-pointer">
                    {ws.removeComments}
                  </label>
                  <input
                    type="checkbox"
                    id="opt-comments-check"
                    checked={optRemoveComments}
                    onChange={(e) => setOptRemoveComments(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="opt-prolog-check" className="font-semibold text-slate-700 cursor-pointer">
                    {ws.removeXmlProlog}
                  </label>
                  <input
                    type="checkbox"
                    id="opt-prolog-check"
                    checked={optRemoveXmlDecl}
                    onChange={(e) => setOptRemoveXmlDecl(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="opt-attrs-check" className="font-semibold text-slate-700 cursor-pointer">
                    {ws.pruneNamespaces}
                  </label>
                  <input
                    type="checkbox"
                    id="opt-attrs-check"
                    checked={optRemoveAttrs}
                    onChange={(e) => setOptRemoveAttrs(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="opt-minify-check" className="font-semibold text-slate-700 cursor-pointer">
                    {ws.minifyWhitespace}
                  </label>
                  <input
                    type="checkbox"
                    id="opt-minify-check"
                    checked={optMinify}
                    onChange={(e) => setOptMinify(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 cursor-pointer"
                  />
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                    <span>{ws.decimalPrecision}:</span>
                    <span className="text-indigo-600">{optPrecision === 5 ? "Original" : `${optPrecision}`}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    value={optPrecision}
                    onChange={(e) => setOptPrecision(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                    id="opt-precision-range"
                  />
                </div>
              </div>
            </div>

            {/* Savings Scorecard info */}
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center justify-between">
              <div className="text-xs text-slate-600">
                <span className="block text-[10px] font-bold text-emerald-600 uppercase tracking-wider">{ws.compressionReport}</span>
                <span className="font-semibold text-slate-800">
                  {stats.originalSize} B → {stats.optimizedSize} B
                </span>
              </div>
              <div className="text-slate-800 font-bold font-mono text-lg text-emerald-700" id="savings-quota">
                {stats.savings.toFixed(1)}% Saved
              </div>
            </div>

            {/* Optimized results output preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-600 uppercase tracking-wider">{ws.outputResult}</span>
                <div className="flex space-x-1.5">
                  <button
                    onClick={copyToClipboard}
                    className="px-2 py-1 text-xs text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 rounded-lg font-bold cursor-pointer"
                    id="opt-btn-copy"
                  >
                    {copiedLabel ? ws.copied : ws.copy}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="px-2 py-1 text-xs text-emerald-600 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 rounded-lg font-bold cursor-pointer"
                    id="opt-btn-download"
                  >
                    {ws.download}
                  </button>
                </div>
              </div>

              <textarea
                readOnly
                id="opt-output-textarea"
                value={optimizedSvg}
                placeholder="Optimized code will generate here..."
                className="w-full h-44 p-3 bg-slate-100 border rounded-xl font-mono text-xs focus:outline-none select-all block"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Sliders,
  Eye,
  Layers,
  Palette,
  Combine,
  FileCode,
  ArrowUpDown,
  Maximize2,
  Info,
  Copy,
  Download,
  Trash2,
  Plus,
  RefreshCw,
  AlertCircle,
  HelpCircle,
  CheckCircle,
  Upload,
  Minimize,
  Grid,
  FileText,
  Bookmark
} from "lucide-react";
import { useI18n } from "../i18n";
import { sanitizeSvgMarkup } from "../lib/sanitize-svg";

// Types
interface PathItem {
  id: string;
  index: number;
  d: string;
  fill: string;
  stroke: string;
  rawNode: string;
}

interface SpriteItem {
  id: string;
  name: string;
  rawSvg: string;
}

// Global pre-packed samples
const DEFAULT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <!-- Rounded elegant card background -->
  <rect width="100" height="100" rx="20" fill="#4f46e5"/>
  <!-- Dark mysterious planetary glow -->
  <circle cx="50" cy="50" r="30" fill="#312e81"/>
  <!-- Golden geometric vector star -->
  <path d="M50 22 L59 41 H80 L63 52 L68 71 L50 60 L32 71 L37 52 L20 41 H41 Z" fill="#38bdf8"/>
  <circle cx="50" cy="50" r="8" fill="#f59e0b"/>
</svg>`;

const BRAND_LOGO_SAMPLE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06b6d4" />
      <stop offset="100%" stop-color="#3b82f6" />
    </linearGradient>
  </defs>
  <path d="M60 15 L100 30 C100 65 80 95 60 105 C40 95 20 65 20 30 Z" fill="url(#shieldGrad)" />
  <path d="M60 30 L85 41 C85 66 73 88 60 95 C47 88 35 66 35 41 Z" fill="#1e1b4b" opacity="0.8" />
  <circle cx="60" cy="55" r="16" fill="none" stroke="#22c55e" stroke-width="4" stroke-dasharray="10, 5" />
  <path d="M53 55 L58 60 L68 48" fill="none" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;

const MINIMALISTIC_CHEVRON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="m12 19-7-7 7-7" stroke="#dc2626"/>
  <path d="m19 19-7-7 7-7" stroke="#16a34a"/>
</svg>`;

const SAMPLES = [
  { name: "Cosmic Star Emblem", value: DEFAULT_SVG },
  { name: "Shield Security Badge", value: BRAND_LOGO_SAMPLE },
  { name: "Minimal Chevron Dual", value: MINIMALISTIC_CHEVRON }
];

export default function SvgVectorStudio() {
  const { batch4Svg, ws, batch9, batch12, batch15 } = useI18n();
  // Navigation tabs for the 9 specified tools
  const [activeTab, setActiveTab] = useState<string>("optimizer");
  const [svgInput, setSvgInput] = useState<string>(DEFAULT_SVG);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // States for general view controls
  const [bgType, setBgType] = useState<string>("checker-light");
  const [zoomScale, setZoomScale] = useState<number>(100);
  const [autoSizing, setAutoSizing] = useState<boolean>(false);

  // Optimizer parameters
  const [optRemoveComments, setOptRemoveComments] = useState<boolean>(true);
  const [optRemoveXmlDecl, setOptRemoveXmlDecl] = useState<boolean>(true);
  const [optRemoveAttrs, setOptRemoveAttrs] = useState<boolean>(true);
  const [optMinify, setOptMinify] = useState<boolean>(true);
  const [optPrecision, setOptPrecision] = useState<number>(2); // 0-5 decimal rounder

  // Single Path isolation state inside path viewer tab
  const [isolatedPathIdx, setIsolatedPathIdx] = useState<number | null>(null);

  // Multi SVG sprite inputs state
  const [spriteList, setSpriteList] = useState<SpriteItem[]>([
    { id: "icon-home", name: "Home Button", rawSvg: MINIMALISTIC_CHEVRON },
    { id: "icon-star", name: "Star Crest", rawSvg: DEFAULT_SVG }
  ]);
  const [newSpriteName, setNewSpriteName] = useState("");
  const [newSpriteId, setNewSpriteId] = useState("");
  const [newSpriteContent, setNewSpriteContent] = useState("");

  // Data URI tab state
  const [dataUriInput, setDataUriInput] = useState<string>("");
  const [dataUriError, setDataUriError] = useState<string | null>(null);

  // Global validation results
  const [parseStats, setParseStats] = useState({
    originalSize: 0,
    pathsCount: 0,
    tagsCount: 0,
    viewBox: "",
    width: "",
    height: "",
    title: "",
    desc: ""
  });

  // Action Copied feedback notification trigger
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  // Helper trigger to announce visual copying state
  const triggerCopyAnnouncement = (label: string, text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 2000);
    });
  };

  // Safe XML Parser validation
  const parsedDoc = useMemo(() => {
    if (!svgInput.trim()) {
      setErrorMsg(batch9.svgScriptError);
      return null;
    }
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgInput, "image/svg+xml");
      const parseErrors = doc.getElementsByTagName("parsererror");
      if (parseErrors.length > 0) {
        setErrorMsg(`${batch9.xmlParseFail}: ${parseErrors[0].textContent}`);
        return null;
      }
      setErrorMsg(null);
      return doc;
    } catch (e: any) {
      setErrorMsg(`${batch9.crashXmlCompile}: ${e.message}`);
      return null;
    }
  }, [svgInput]);

  // Statistics updates
  useEffect(() => {
    if (parsedDoc) {
      const root = parsedDoc.documentElement;
      const paths = parsedDoc.querySelectorAll("path").length;
      const totalAllNodes = parsedDoc.querySelectorAll("*").length;
      const titleEl = parsedDoc.querySelector("title");
      const descEl = parsedDoc.querySelector("desc");

      setParseStats({
        originalSize: new Blob([svgInput]).size,
        pathsCount: paths,
        tagsCount: totalAllNodes,
        viewBox: root.getAttribute("viewBox") || batch9.viewBoxMissing,
        width: root.getAttribute("width") || batch9.autoDimension,
        height: root.getAttribute("height") || batch9.autoDimension,
        title: titleEl ? titleEl.textContent || "" : "",
        desc: descEl ? descEl.textContent || "" : ""
      });
    } else {
      setParseStats({
        originalSize: new Blob([svgInput]).size,
        pathsCount: 0,
        tagsCount: 0,
        viewBox: "N/A",
        width: "N/A",
        height: "N/A",
        title: "",
        desc: ""
      });
    }
  }, [svgInput, parsedDoc]);

  // SVG Optimizer computed execution
  const optimizedSvg = useMemo(() => {
    if (!parsedDoc) return "";

    try {
      // Clone DOM to preserve reactive model states
      const clone = parsedDoc.cloneNode(true) as Document;
      const root = clone.documentElement;

      // 1. Remove editor characteristics namespaces & metadata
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

      // Serialize to string
      let xmlString = new XMLSerializer().serializeToString(clone);

      // 2. Remove comments
      if (optRemoveComments) {
        xmlString = xmlString.replace(/<!--[\s\S]*?-->/g, "");
      }

      // 3. Remove doctype & standard XML header metadata declarations
      if (optRemoveXmlDecl) {
        xmlString = xmlString.replace(/<\?xml[\s\S]*?\?>/i, "");
        xmlString = xmlString.replace(/<!DOCTYPE[\s\S]*?>/i, "");
      }

      // 4. Decimal float precision reduction in coordinate data and numbers
      if (optPrecision < 5) {
        // Round floats like d="M12.345 56.789"
        const floatRegex = /(-?\d+\.\d+)/g;
        xmlString = xmlString.replace(floatRegex, (match) => {
          const val = parseFloat(match);
          return val.toFixed(optPrecision).replace(/\.0+$/, ""); // drop redundant trailing zeros
        });
      }

      // 5. Minify whitespace
      if (optMinify) {
        xmlString = xmlString.replace(/>\s+</g, "><").trim();
      }

      return xmlString;
    } catch (e) {
      return `Optimization error process: ${e}`;
    }
  }, [parsedDoc, optRemoveComments, optRemoveXmlDecl, optRemoveAttrs, optMinify, optPrecision]);

  // Optimized footprint savings size ratio
  const optimizedSize = useMemo(() => {
    return new Blob([optimizedSvg]).size;
  }, [optimizedSvg]);

  // Elements paths listing for Path Viewer
  const pathsList = useMemo(() => {
    if (!parsedDoc) return [];
    const elements = parsedDoc.querySelectorAll("path");
    return Array.from(elements).map((el: any, i) => ({
      id: el.getAttribute("id") || `path-${i}`,
      index: i,
      d: el.getAttribute("d") || "",
      fill: el.getAttribute("fill") || "N/A",
      stroke: el.getAttribute("stroke") || "N/A",
      rawNode: el.outerHTML
    }));
  }, [parsedDoc]);

  // Isolate dynamic Single Path rendering SVG
  const isolatedPathSvg = useMemo(() => {
    if (!parsedDoc || isolatedPathIdx === null) return null;
    try {
      const clone = parsedDoc.cloneNode(true) as Document;
      const allPaths = clone.querySelectorAll("path");
      
      allPaths.forEach((p, idx) => {
        if (idx !== isolatedPathIdx) {
          // Instead of deleting it completely, dim it to 0.1 for high context highlight
          p.setAttribute("opacity", "0.08");
        } else {
          // Give high aesthetic emphasis outline of royal pink
          p.setAttribute("stroke", "#ec4899");
          p.setAttribute("stroke-width", "3");
          p.setAttribute("stroke-dasharray", "none");
          p.setAttribute("opacity", "1");
        }
      });
      return new XMLSerializer().serializeToString(clone);
    } catch (err) {
      return null;
    }
  }, [parsedDoc, isolatedPathIdx]);

  // Unique Color Palette Extractor
  const colorPalette = useMemo(() => {
    if (!parsedDoc) return [];
    const colors = new Set<string>();
    const elements = parsedDoc.querySelectorAll("*");

    elements.forEach((el) => {
      // 1. check standard fill
      const fill = el.getAttribute("fill");
      if (fill && fill !== "none" && !fill.startsWith("url(") && !fill.startsWith("inherit")) {
        colors.add(fill.trim());
      }
      // 2. check stroke
      const stroke = el.getAttribute("stroke");
      if (stroke && stroke !== "none" && !stroke.startsWith("url(") && !stroke.startsWith("inherit")) {
        colors.add(stroke.trim());
      }
      // 3. check inline styles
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

  // Color replace handler
  const replaceSectorsColors = (colorMap: { [old: string]: string }) => {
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

      const updatedText = new XMLSerializer().serializeToString(clone);
      setSvgInput(updatedText);
    } catch (e: any) {
      setErrorMsg(`Error replacing hex elements: ${e.message}`);
    }
  };

  // Convert color tone maps: monochrome, grayscale, invert
  const runFilterGradientShift = (type: "grayscale" | "invert" | "sunset" | "ocean") => {
    const replacements: { [key: string]: string } = {};
    colorPalette.forEach((oldC) => {
      if (type === "grayscale") {
        replacements[oldC] = "#4b5563"; // high contrast default slate
      } else if (type === "invert") {
        replacements[oldC] = invertHexColor(oldC);
      } else if (type === "sunset") {
        replacements[oldC] = "#f97316"; // warm harvest orange
      } else if (type === "ocean") {
        replacements[oldC] = "#0284c7"; // royal sky deep blue
      }
    });
    replaceSectorsColors(replacements);
  };

  const invertHexColor = (hex: string): string => {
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

  // Sprite compilation builders
  const compiledSpriteSheet = useMemo(() => {
    if (spriteList.length === 0) return "";
    let symbolsAccumulator = "";
    spriteList.forEach((sprite) => {
      // Clean target SVG structure dynamically
      const cleanSvg = sprite.rawSvg
        .replace(/<\?xml[\s\S]*?\?>/gi, "")
        .replace(/<!DOCTYPE[\s\S]*?>/gi, "");

      // Match inner content and viewBox attributes
      const viewBoxMatch = cleanSvg.match(/viewBox=["']([^"']+)["']/i);
      const childMatch = cleanSvg.match(/<svg[^>]*>([\s\S]*)<\/svg>/i);

      const viewBoxStr = viewBoxMatch ? `viewBox="${viewBoxMatch[1]}"` : 'viewBox="0 0 100 100"';
      const innerContent = childMatch ? childMatch[1] : cleanSvg;

      symbolsAccumulator += `  <symbol id="${sprite.id}" ${viewBoxStr}>\n    ${innerContent.trim()}\n  </symbol>\n\n`;
    });

    return `<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">\n<!-- SVG Symbol definitions -->\n${symbolsAccumulator}</svg>`;
  }, [spriteList]);

  // Data URI encoder variables
  const computedDataUriOutputs = useMemo(() => {
    const rawClean = svgInput.trim();
    // 1. Base64 representation
    const base64Encoded = btoa(unescape(encodeURIComponent(rawClean)));
    const base64Uri = `data:image/svg+xml;base64,${base64Encoded}`;

    // 2. Optimized UTF8 encoding
    const utf8Encoded = encodeURIComponent(rawClean)
      .replace(/%20/g, " ")
      .replace(/%3D/g, "=")
      .replace(/%2F/g, "/")
      .replace(/%3A/g, ":");
    const utf8Uri = `data:image/svg+xml;utf-8,${utf8Encoded}`;

    // 3. CSS template
    const cssBg = `background-image: url("${utf8Uri}");`;

    // 4. React template code
    const reactCode = `import React from 'react';\n\nexport const VectorIcon = (props: React.SVGProps<SVGSVGElement>) => (\n${rawClean
      .replace(/<svg/, "<svg {...props}")
      .replace(/stroke-width/g, "strokeWidth")
      .replace(/stroke-linecap/g, "strokeLinecap")
      .replace(/stroke-linejoin/g, "strokeLinejoin")
      .replace(/class=/g, "className=")}\n);`;

    return {
      base64Uri,
      utf8Uri,
      cssBg,
      reactCode
    };
  }, [svgInput]);

  // Decodes Data URI to Raw vector format
  const parseInboundDataUri = () => {
    setDataUriError(null);
    if (!dataUriInput.trim()) {
      setDataUriError("Input string cannot be empty.");
      return;
    }

    try {
      let rawString = dataUriInput.trim();
      let decodedResult = "";

      if (rawString.includes("base64,")) {
        const splitParts = rawString.split("base64,");
        decodedResult = decodeURIComponent(escape(atob(splitParts[1].trim())));
      } else if (rawString.includes("utf-8,")) {
        const splitParts = rawString.split("utf-8,");
        decodedResult = decodeURIComponent(splitParts[1].trim());
      } else if (rawString.includes("data:image/svg+xml,")) {
        const splitParts = rawString.split("data:image/svg+xml,");
        decodedResult = decodeURIComponent(splitParts[1].trim());
      } else if (rawString.startsWith("data:")) {
        // arbitrary format, try standard decode
        const colonSplit = rawString.split(",");
        if (colonSplit.length > 1) {
          decodedResult = decodeURIComponent(colonSplit[1]);
        } else {
          decodedResult = decodeURIComponent(rawString);
        }
      } else {
        // assume raw base64 string
        try {
          decodedResult = decodeURIComponent(escape(atob(rawString)));
        } catch {
          // assume raw URL-encoded string
          decodedResult = decodeURIComponent(rawString);
        }
      }

      if (!decodedResult.includes("<svg")) {
        setDataUriError("Warning: Decoded string does not contain an SVG document header.");
      }

      setSvgInput(decodedResult);
      setActiveTab("viewer");
    } catch (e: any) {
      setDataUriError(`Decode error logic: ${e.message}`);
    }
  };

  // Add ViewBox if missing
  const autoApplyViewportBoundary = () => {
    if (!parsedDoc) return;
    try {
      const root = parsedDoc.documentElement;
      const w = root.getAttribute("width") || "100";
      const h = root.getAttribute("height") || "100";
      const cleanW = parseFloat(w) || 120;
      const cleanH = parseFloat(h) || 120;

      root.setAttribute("viewBox", `0 0 ${cleanW} ${cleanH}`);
      const updatedStr = new XMLSerializer().serializeToString(cloneDocMetadataSafe(parsedDoc));
      setSvgInput(updatedStr);
    } catch (e: any) {
      setErrorMsg(`Failed dynamic viewport check: ${e.message}`);
    }
  };

  const cloneDocMetadataSafe = (srcDoc: Document): Document => {
    return srcDoc.cloneNode(true) as Document;
  };

  // Edit core title / description
  const applyMetadataChanges = (titleVal: string, descVal: string) => {
    if (!parsedDoc) return;
    try {
      const clone = parsedDoc.cloneNode(true) as Document;
      const root = clone.documentElement;

      let titleEl = clone.querySelector("title") as any;
      if (titleVal.trim()) {
        if (!titleEl) {
          titleEl = clone.createElementNS("http://www.w3.org/2000/svg", "title");
          root.prepend(titleEl);
        }
        titleEl.textContent = titleVal.trim();
      } else if (titleEl) {
        titleEl.remove();
      }

      let descEl = clone.querySelector("desc") as any;
      if (descVal.trim()) {
        if (!descEl) {
          descEl = clone.createElementNS("http://www.w3.org/2000/svg", "desc");
          titleEl ? titleEl.after(descEl) : root.prepend(descEl);
        }
        descEl.textContent = descVal.trim();
      } else if (descEl) {
        descEl.remove();
      }

      const updatedStr = new XMLSerializer().serializeToString(clone);
      setSvgInput(updatedStr);
    } catch (e: any) {
      setErrorMsg(`Metadata update failure: ${e.message}`);
    }
  };

  // Drag and Drop files
  const handleSvgFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) {
          setSvgInput(text);
        }
      };
      reader.readAsText(file);
    }
  };

  // Trigger Local Download
  const handleDownloadTrigger = (filename: string, content: string) => {
    const blob = new Blob([content], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8" id="svg-studio-root">
      
      {/* Upper Unified Playground Core with Drag support */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="workspace-layout-panels">
        
        {/* LEFT COLUMN: Input Control & Raw xml editor */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-4" id="left-editor-workspace">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center space-x-2">
              <FileCode className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-bold font-display text-slate-800">
                {batch4Svg.sourceXml}
              </h3>
            </div>
            
            <div className="flex items-center space-x-2">
              <label 
                htmlFor="svg-file-picker" 
                className="px-3 py-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-700 cursor-pointer transition flex items-center space-x-1"
                id="svg-file-upload-lbl"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{batch4Svg.uploadSvg}</span>
              </label>
              <input 
                type="file" 
                id="svg-file-picker" 
                accept=".svg" 
                onChange={handleSvgFileInput}
                className="hidden"
              />
            </div>
          </div>

          {/* Quick presets catalog */}
          <div className="flex items-center space-x-2 flex-wrap gap-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mr-1">
              {batch4Svg.sampleVectors}:
            </span>
            {SAMPLES.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => setSvgInput(sample.value)}
                className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition cursor-pointer ${
                  svgInput.trim() === sample.value
                    ? "bg-indigo-50 border-indigo-200 text-indigo-700 font-semibold"
                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600"
                }`}
                id={`btn-sample-${idx}`}
              >
                {sample.name}
              </button>
            ))}
          </div>

          {/* XML Editor text block */}
          <div className="space-y-1 relative">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {batch4Svg.sourceXml}
            </label>
            <textarea
              id="raw-svg-textarea"
              value={svgInput}
              onChange={(e) => setSvgInput(e.target.value)}
              placeholder={batch4Svg.pasteRawXmlPlaceholder}
              className="w-full h-80 p-4 font-mono text-xs leading-relaxed text-slate-850 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-400 focus:bg-white transition-all resize-y select-all block"
            />
            {errorMsg && (
              <div className="absolute bottom-2 left-2 right-2 bg-rose-50 border border-rose-200 p-2.5 rounded-lg flex items-start space-x-2 shadow-sm animate-pulse z-10" id="xml-editor-error-box">
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span className="text-[11px] text-rose-700 font-medium break-all leading-normal">
                  {errorMsg}
                </span>
              </div>
            )}
          </div>

          {/* Core actions */}
          <div className="flex items-center justify-between pt-2">
            <div className="text-[11px] text-slate-500 font-mono flex items-center space-x-3">
              <span>{batch4Svg.size}: <strong className="text-slate-800">{parseStats.originalSize} B</strong></span>
              <span>{batch4Svg.nodes}: <strong className="text-indigo-600">{parseStats.tagsCount}</strong></span>
              <span>{batch4Svg.paths}: <strong className="text-emerald-600">{parseStats.pathsCount}</strong></span>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => triggerCopyAnnouncement("source", svgInput)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 active:scale-95 transition flex items-center space-x-1 cursor-pointer"
                id="btn-copy-svg-source"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedLabel === "source" ? batch4Svg.copied : batch4Svg.copyCode}</span>
              </button>
              <button
                onClick={() => setSvgInput("")}
                className="px-3 py-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 border border-rose-100 rounded-lg bg-rose-50/50 hover:bg-rose-50/100 active:scale-95 transition flex items-center space-x-1 cursor-pointer"
                id="btn-clear-svg-source"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{batch4Svg.clear}</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: HD Canvas Vector Viewer with interactive settings */}
        <div className="lg:col-span-6 bg-slate-100 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4" id="right-canvas-panel">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-2">
              <Grid className="w-4 h-4 text-indigo-600" />
              <span>{batch4Svg.liveStageBoard}</span>
            </h4>
            <div className="flex items-center space-x-1.5 bg-white p-1 rounded-lg border border-slate-200">
              <button
                onClick={() => setBgType("checker-light")}
                className={`p-1 rounded text-xs px-2 font-mono ${bgType === "checker-light" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                title="Light checkerboard grid"
                id="btn-bg-light"
              >
                {batch4Svg.gridL}
              </button>
              <button
                onClick={() => setBgType("checker-dark")}
                className={`p-1 rounded text-xs px-2 font-mono ${bgType === "checker-dark" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                title="Dark checkerboard grid"
                id="btn-bg-dark"
              >
                {batch4Svg.gridD}
              </button>
              <button
                onClick={() => setBgType("clean-dark")}
                className={`p-1 rounded text-xs px-2 font-mono ${bgType === "clean-dark" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                title="Carbon dark background"
                id="btn-bg-carbon"
              >
                {batch4Svg.carbon}
              </button>
            </div>
          </div>

          {/* Interactive Scaled Canvas Area */}
          <div 
            className={`w-full h-80 rounded-xl relative overflow-hidden flex items-center justify-center border border-slate-350 transition-all ${
              bgType === "checker-light" 
                ? "bg-[linear-gradient(45deg,#ccc_25%,transparent_25%),linear-gradient(-45deg,#ccc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ccc_75%),linear-gradient(-45deg,transparent_75%,#ccc_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,8px_0px] bg-slate-50"
                : bgType === "checker-dark"
                  ? "bg-[linear-gradient(45deg,#334155_25%,transparent_25%),linear-gradient(-45deg,#334155_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#334155_75%),linear-gradient(-45deg,transparent_75,#334155_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,8px_0px] bg-slate-900"
                  : "bg-slate-950"
            }`}
            id="rendering-canvas-stage"
          >
            {/* SVG Visual Render Frame */}
            {parsedDoc && !errorMsg ? (
              <div 
                className="transition-transform duration-100 cursor-zoom-in"
                style={{ 
                  transform: `scale(${zoomScale / 100})`,
                  width: autoSizing ? "100%" : "auto", 
                  height: autoSizing ? "100%" : "auto" 
                }}
                dangerouslySetInnerHTML={{ 
                  // If single path is isolated inside path viewer, render that isolated path SVG
                  __html: sanitizeSvgMarkup((activeTab === "paths" && isolatedPathSvg) ? isolatedPathSvg : svgInput) 
                }}
              />
            ) : (
              <div className="text-center p-6 text-slate-500">
                <Maximize2 className="w-10 h-10 mx-auto opacity-30 mb-2" />
                <p className="text-sm">{batch9.svgSyntaxErrorPreview}</p>
              </div>
            )}

            {/* Iso path banner notice overlay */}
            {activeTab === "paths" && isolatedPathIdx !== null && (
              <div className="absolute top-3 left-3 bg-pink-500 text-white text-[10px] font-black uppercase px-2 py-1 rounded shadow-md border border-pink-400">
                Path {isolatedPathIdx + 1} Isolated
              </div>
            )}
          </div>

          {/* Interactive Scale Controller Sliders */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold uppercase">{batch9.svgCanvasZoom}</span>
                <span className="text-indigo-600 font-bold font-mono">{zoomScale}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="500"
                value={zoomScale}
                onChange={(e) => setZoomScale(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
                id="range-zoom-slider"
              />
            </div>

            <div className="flex items-center justify-between bg-slate-50 p-2 rounded-lg border">
              <label htmlFor="chk-auto-sizing" className="text-slate-600 font-semibold cursor-pointer select-none">
                Auto Fit / Percent Fluid Aspect
              </label>
              <input
                type="checkbox"
                id="chk-auto-sizing"
                checked={autoSizing}
                onChange={(e) => setAutoSizing(e.target.checked)}
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

      </div>

      {/* LOWER TABBED WORKSPACE: The 9 tools specified */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden" id="tabbed-utility-blocks">
        
        {/* Navigation Tabs bar of the 9 vector tools */}
        <div className="bg-slate-900 px-6 py-4 flex items-center overflow-x-auto border-b border-slate-800 scrollbar-none space-x-1" id="tools-navigation-bar">
          {[
            { id: "optimizer", label: "1. SVG Optimizer", icon: Sliders },
            { id: "viewer", label: `2. ${batch4Svg.svgViewerTitle}`, icon: Eye },
            { id: "paths", label: `3. ${batch4Svg.pathViewerTitle}`, icon: Layers },
            { id: "colors", label: `4. ${batch4Svg.colorEditorTitle}`, icon: Palette },
            { id: "sprite", label: `5. ${batch4Svg.spriteGeneratorTitle}`, icon: Combine },
            { id: "to-uri", label: `6. ${batch4Svg.svgToDataUriTitle}`, icon: FileCode },
            { id: "from-uri", label: `7. ${batch4Svg.dataUriToSvgTitle}`, icon: ArrowUpDown },
            { id: "dimensions", label: `8. ${batch4Svg.dimensionExtractorTitle}`, icon: Maximize2 },
            { id: "metadata", label: `9. ${batch4Svg.metadataViewerTitle}`, icon: Info }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1 text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/10"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                }`}
                id={`tab-selector-${tab.id}`}
              >
                <Icon className="w-3.5 h-3.5 mr-1" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab content Workspace rendering */}
        <div className="p-6 md:p-8" id="tab-workspace-viewport">
          
          {/* TAB 1: SVG OPTIMIZER */}
          {activeTab === "optimizer" && (
            <div className="space-y-6 animate-fadeIn" id="utility-block-optimizer">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h4 className="text-lg font-bold text-slate-800 font-display">
                    Advanced SVG Optimizer & Element Trimmer
                  </h4>
                  <p className="text-xs text-slate-500">
                    Clean, compress, trim decimals precision, and strip editor-specific XML garbage data natively.
                  </p>
                </div>
                {optimizedSvg && (
                  <div className="flex items-center space-x-3 bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-xl">
                    <div className="text-left font-mono text-[11px]">
                      <span className="text-slate-500 uppercase block tracking-wider font-sans text-[9px] font-bold">{batch9.svgOptimizationQuotient}</span>
                      <strong className="text-emerald-700">
                        {((parseStats.originalSize - optimizedSize) / (parseStats.originalSize || 1) * 100).toFixed(1)}% Saved
                      </strong>
                      <span className="text-slate-400 ml-1">({parseStats.originalSize} B → {optimizedSize} B)</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Optimization Parameters Form Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Checkboxes parameters panel */}
                <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4" id="opt-checkboxes-panel">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block border-b pb-2">
                    Optimization parameters
                  </span>

                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label htmlFor="opt-comments" className="text-xs font-bold text-slate-700 block cursor-pointer select-none">
                          Strip XML Comments
                        </label>
                        <span className="text-[10px] text-slate-500 block">{batch9.svgDeletesComments}</span>
                      </div>
                      <input
                        type="checkbox"
                        id="opt-comments"
                        checked={optRemoveComments}
                        onChange={(e) => setOptRemoveComments(e.target.checked)}
                        className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label htmlFor="opt-xml" className="text-xs font-bold text-slate-700 block cursor-pointer select-none">
                          Remove XML Prolog / DOCTYPE
                        </label>
                        <span className="text-[10px] text-slate-500 block">{batch9.svgStripsHeaderMeta}</span>
                      </div>
                      <input
                        type="checkbox"
                        id="opt-xml"
                        checked={optRemoveXmlDecl}
                        onChange={(e) => setOptRemoveXmlDecl(e.target.checked)}
                        className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label htmlFor="opt-xml-attrs" className="text-xs font-bold text-slate-700 block cursor-pointer select-none">
                          Prune Editor Namespaces
                        </label>
                        <span className="text-[10px] text-slate-500 block">{batch9.svgStripsEditorMeta}</span>
                      </div>
                      <input
                        type="checkbox"
                        id="opt-xml-attrs"
                        checked={optRemoveAttrs}
                        onChange={(e) => setOptRemoveAttrs(e.target.checked)}
                        className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label htmlFor="opt-minify-check" className="text-xs font-bold text-slate-700 block cursor-pointer select-none">
                          Minify Output Whitespace
                        </label>
                        <span className="text-[10px] text-slate-500 block">{batch9.svgCollapsesSpaces}</span>
                      </div>
                      <input
                        type="checkbox"
                        id="opt-minify-check"
                        checked={optMinify}
                        onChange={(e) => setOptMinify(e.target.checked)}
                        className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                      />
                    </div>

                    <div className="border-t border-slate-200/60 pt-3 space-y-1">
                      <div className="flex justify-between">
                        <span className="text-xs font-bold text-slate-700 uppercase">{batch9.svgCoordinateDecimals}</span>
                        <strong className="text-indigo-600 font-mono text-xs">{optPrecision === 5 ? "Original" : `${optPrecision} decimal places`}</strong>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="5"
                        value={optPrecision}
                        onChange={(e) => setOptPrecision(Number(e.target.value))}
                        className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                        id="range-precision"
                      />
                      <span className="text-[9px] text-slate-400 block italic leading-normal">
                        Lowering decimal places drastically reduces path weight, but may introduce slight distortion on detailed paths.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live Output panel */}
                <div className="lg:col-span-8 space-y-3" id="opt-output-preview-code">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Optimized SVG XML Payload
                    </span>
                    <div className="flex space-x-1.5">
                      <button
                        onClick={() => triggerCopyAnnouncement("optCode", optimizedSvg)}
                        className="px-2.5 py-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 rounded-lg active:scale-95 transition-all cursor-pointer"
                        id="btn-copy-opt"
                      >
                        {copiedLabel === "optCode" ? "Copied!" : "Copy Result"}
                      </button>
                      <button
                        onClick={() => handleDownloadTrigger("optimized_vector.svg", optimizedSvg)}
                        className="px-2.5 py-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 rounded-lg active:scale-95 transition-all cursor-pointer"
                        id="btn-download-opt"
                      >
                        Download SVG
                      </button>
                      <button
                        onClick={() => setSvgInput(optimizedSvg)}
                        className="px-2.5 py-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-100 hover:bg-amber-100 rounded-lg active:scale-95 transition-all cursor-pointer"
                        title="Load this optimized SVG as the active vector for other tools"
                        id="btn-load-opt-active"
                      >
                        Keep in Workspace
                      </button>
                    </div>
                  </div>

                  <textarea
                    readOnly
                    id="opt-svg-output-textarea"
                    value={optimizedSvg}
                    placeholder="Your optimized SVG will generate here..."
                    className="w-full h-80 p-4 font-mono text-xs leading-relaxed text-slate-850 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none placeholder:text-slate-400 resize-y block select-all"
                  />
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: VECTOR VIEWER */}
          {activeTab === "viewer" && (
            <div className="space-y-6 animate-fadeIn" id="utility-block-viewer">
              <div className="border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-800 font-display">
                  Active Sandbox Viewer & Canvas Diagnostics
                </h4>
                <p className="text-xs text-slate-500">
                  Inspect coordinates, tags distribution, outline structure, and view viewport dimensions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Stats panel card 1 */}
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between" id="diagnostics-card-size">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{batch9.svgVectorFootprint}</span>
                    <span className="text-2xl font-black text-slate-800 font-mono">
                      {parseStats.originalSize} Bytes
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                    A typical clean web vector asset averages around 1 KB to 5 KB. Ensure optimizer properties are utilized.
                  </p>
                </div>

                {/* Stats panel card 2 */}
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between" id="diagnostics-card-boundary">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block font-sans">{batch9.svgViewBoxBoundaries}</span>
                    <span className="text-2xl font-black text-indigo-700 font-mono">
                      {parseStats.viewBox}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                    ViewBox defines standard bounding coordinates parameters, ensuring correct responsive scaling values.
                  </p>
                </div>

                {/* Stats panel card 3 */}
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between" id="diagnostics-card-nodes">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{batch9.svgStructuralNodes}</span>
                    <span className="text-2xl font-black text-emerald-600 font-mono">
                      {parseStats.tagsCount} elements
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                    Includes definitions, paths, styling variables, metadata nodes, and standard tags layers count.
                  </p>
                </div>

              </div>

              {/* Advanced info panel about standard vectors rendering */}
              <div className="bg-indigo-50/50 border border-indigo-100 p-5 rounded-2xl text-xs text-slate-700 flex items-start space-x-3">
                <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h5 className="font-bold text-slate-800">{batch12.perfectScalingDiagnostics}</h5>
                  <p className="leading-relaxed">
                    SVGs scale natively because they reference math coordinates curves. However, for a vector to render properly inside HTML containers, it requires a valid <strong className="text-indigo-700 font-mono">viewBox</strong> attribute. Avoid using hardcoded static pixel dimensions for <strong className="font-mono">width</strong> or <strong className="font-mono">height</strong> parent layouts unless targeting strict retro design frameworks.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PATH VIEWER & INSPECTOR */}
          {activeTab === "paths" && (
            <div className="space-y-6 animate-fadeIn" id="utility-block-paths">
              <div className="border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-800 font-display">
                  Detailed SVG Path Inspector
                </h4>
                <p className="text-xs text-slate-500">
                  Isolate and highlight individual path commands directly on the stage canvas, inspect coordinate loops, and verify fills.
                </p>
              </div>

              {pathsList.length === 0 ? (
                <div className="bg-slate-50 rounded-2xl border p-12 text-center text-slate-500">
                  <Layers className="w-12 h-12 text-slate-350 mx-auto mb-2" />
                  <p className="text-sm font-semibold">No direct path elements discovered in this SVG file.</p>
                  <p className="text-xs text-slate-400 mt-1">This SVG might be comprised entirely of circles, polygons, or rect objects.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Left Column: Parsed Path selection List */}
                  <div className="lg:col-span-5 space-y-3 max-h-96 overflow-y-auto pr-2" id="paths-list-scrollbar">
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Discovered Path Layers ({pathsList.length})
                    </span>

                    <div className="space-y-2">
                      {pathsList.map((path) => (
                        <div
                          key={path.index}
                          onClick={() => setIsolatedPathIdx(isolatedPathIdx === path.index ? null : path.index)}
                          className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex items-center justify-between ${
                            isolatedPathIdx === path.index
                              ? "bg-pink-50 border-pink-300 shadow-md shadow-pink-500/5 text-pink-900"
                              : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                          }`}
                          id={`path-item-${path.index}`}
                        >
                          <div className="space-y-1 grow mr-4 overflow-hidden">
                            <div className="flex items-center space-x-2">
                              <span className={`w-2.5 h-2.5 rounded-full ${isolatedPathIdx === path.index ? "bg-pink-500" : "bg-indigo-600"}`} />
                              <strong className="text-xs font-mono tracking-wide truncate block">
                                {path.id}
                              </strong>
                            </div>
                            <p className="text-[10px] text-slate-500 font-mono truncate break-all block">
                              d=&quot;{path.d.substring(0, 40)}...&quot;
                            </p>
                            <div className="flex items-center space-x-3 text-[9px] font-bold text-slate-400 font-mono uppercase tracking-widest pt-1">
                              <span>Fill: <strong style={{ color: path.fill.startsWith("#") ? path.fill : undefined }}>{path.fill}</strong></span>
                              <span>Stroke: <strong style={{ color: path.stroke.startsWith("#") ? path.stroke : undefined }}>{path.stroke}</strong></span>
                            </div>
                          </div>

                          <div className="shrink-0 flex items-center space-x-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                triggerCopyAnnouncement(`path-${path.index}`, path.d);
                              }}
                              className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-indigo-600 rounded transition"
                              title="Copy path coordinates only"
                              id={`btn-copy-path-coords-${path.index}`}
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded font-mono">
                              d.len: {path.d.length}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Isolated Path detailed metrics */}
                  <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6" id="isolated-path-details">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block border-b pb-2 mb-4">
                      Path inspection details
                    </span>

                    {isolatedPathIdx !== null ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center bg-white p-3 rounded-xl border">
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">Isolated Index:</span>
                            <strong className="text-slate-800 text-xs font-mono">{pathsList[isolatedPathIdx].id} (Path index #{isolatedPathIdx})</strong>
                          </div>
                          <button
                            onClick={() => setIsolatedPathIdx(null)}
                            className="text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-lg transition cursor-pointer"
                            id="btn-quit-isolation"
                          >
                            Reset Isolation
                          </button>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Complete Path String Coordinates (d={"{...}"})</span>
                          <textarea
                            readOnly
                            value={pathsList[isolatedPathIdx].d}
                            className="w-full h-40 p-3 bg-white border border-slate-200 rounded-xl font-mono text-[10px] leading-relaxed text-slate-800 resize-none select-all block"
                          />
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">{batch12.pristineRawNodeXml}</span>
                          <code className="bg-slate-900 text-amber-500 text-[10px] font-mono p-3 rounded-lg block overflow-x-auto break-all">
                            {pathsList[isolatedPathIdx].rawNode}
                          </code>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12 text-slate-500 flex flex-col items-center justify-center">
                        <Maximize2 className="w-12 h-12 text-pink-300 mb-2 animate-pulse" />
                        <h5 className="font-bold text-sm text-slate-700">{batch12.noIsolatedPathSelected}</h5>
                        <p className="text-xs text-slate-400 max-w-xs mt-1 leading-relaxed">
                          Click any parsed path layer listing on the left to paint it isolated in bright pink on the canvas while dimming out the rest of the vector.
                        </p>
                      </div>
                    )}
                  </div>

                </div>
              )}
            </div>
          )}

          {/* TAB 4: SVG COLOR EDITOR */}
          {activeTab === "colors" && (
            <div className="space-y-6 animate-fadeIn" id="utility-block-colors">
              <div className="border-b border-slate-100 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-slate-800 font-display">
                    Interactive Vectors Color Palette Swapper
                  </h4>
                  <p className="text-xs text-slate-500">
                    Parse fill and stroke parameters automatically. Swap colors with dynamic pickers without code editing.
                  </p>
                </div>
                
                <div className="flex items-center space-x-1 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                  <button
                    onClick={() => runFilterGradientShift("grayscale")}
                    className="text-[10px] font-extrabold uppercase px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border transition cursor-pointer"
                    id="btn-filter-gray"
                  >
                    Slate Gray
                  </button>
                  <button
                    onClick={() => runFilterGradientShift("invert")}
                    className="text-[10px] font-extrabold uppercase px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border transition cursor-pointer"
                    id="btn-filter-invert"
                  >
                    Invert Hexes
                  </button>
                  <button
                    onClick={() => runFilterGradientShift("sunset")}
                    className="text-[10px] font-extrabold uppercase px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border transition cursor-pointer"
                    id="btn-filter-sunset"
                  >
                    Sunset Orange
                  </button>
                  <button
                    onClick={() => runFilterGradientShift("ocean")}
                    className="text-[10px] font-extrabold uppercase px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border transition cursor-pointer"
                    id="btn-filter-ocean"
                  >
                    Ocean Blue
                  </button>
                </div>
              </div>

              {colorPalette.length === 0 ? (
                <div className="p-12 text-center bg-slate-50 border rounded-2xl text-slate-500">
                  <Palette className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-semibold">No swappable hex/rgba fill colors identified inside the elements.</p>
                  <p className="text-xs text-slate-400 mt-1">Check if elements are relying purely on external style sheets or inline CSS variables.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" id="color-palette-interactive-grid">
                  {colorPalette.map((color, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-xl flex items-center justify-between"
                      id={`color-swapper-${idx}`}
                    >
                      <div className="flex items-center space-x-3 overflow-hidden mr-2">
                        <div
                          className="w-8 h-8 rounded-lg border border-slate-350 shadow-sm shrink-0"
                          style={{ backgroundColor: color }}
                        />
                        <div className="text-left overflow-hidden">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-sans">
                            Target Color:
                          </span>
                          <strong className="text-xs font-mono text-slate-700 truncate block">
                            {color}
                          </strong>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1">
                        <input
                          type="color"
                          value={color.startsWith("#") && (color.length === 4 || color.length === 7) ? color : "#000000"}
                          onChange={(e) => {
                            const map: { [old: string]: string } = {};
                            map[color] = e.target.value;
                            replaceSectorsColors(map);
                          }}
                          className="w-8 h-8 rounded-lg border border-slate-300 cursor-pointer p-0 overflow-hidden bg-transparent shrink-0"
                          title="Click to map to a new color"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SVG SPRITE SHEET GENERATOR */}
          {activeTab === "sprite" && (
            <div className="space-y-6 animate-fadeIn" id="utility-block-sprite">
              <div className="border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-800 font-display">
                  XML SVG Sprite Sheet Compilation Generator
                </h4>
                <p className="text-xs text-slate-500">
                  Combine multiple independent vector elements into a high-performance symbol sprite array layout.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left side: current sprite items list & adder */}
                <div className="lg:col-span-5 space-y-4" id="sprite-builder-inputs">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Active Multi-Asset Sprites Pool ({spriteList.length})
                    </span>
                    <button
                      onClick={() => setSpriteList([])}
                      className="text-[10px] text-rose-600 hover:text-rose-700 font-bold transition flex items-center space-x-1 cursor-pointer"
                      id="btn-clear-all-sprites"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{batch12.purgeAll}</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {spriteList.map((item, index) => (
                      <div
                        key={index}
                        className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between"
                        id={`added-sprite-item-${index}`}
                      >
                        <div className="overflow-hidden mr-3">
                          <strong className="text-xs font-bold text-slate-800 block truncate">{item.name}</strong>
                          <span className="text-[10px] text-indigo-600 font-mono font-bold block">id=&quot;{item.id}&quot;</span>
                        </div>
                        <button
                          onClick={() => setSpriteList(spriteList.filter((_, idx) => idx !== index))}
                          className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded transition cursor-pointer"
                          title="Delete from sprite generator list"
                          id={`btn-del-sprite-${index}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Adder panel */}
                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3" id="sprite-adder-form">
                    <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-widest block">
                      Add New Asset Layer
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-0.5">
                        <label htmlFor="input-new-sprite-name" className="text-[10px] text-slate-500 font-bold uppercase">Name</label>
                        <input
                          id="input-new-sprite-name"
                          type="text"
                          placeholder={batch15.homeButtonPlaceholder}
                          value={newSpriteName}
                          onChange={(e) => setNewSpriteName(e.target.value)}
                          className="w-full text-xs p-1.5 border border-slate-250 bg-white rounded-md focus:border-indigo-500 outline-none"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <label htmlFor="input-new-sprite-id" className="text-[10px] text-slate-500 font-bold uppercase">ID</label>
                        <input
                          id="input-new-sprite-id"
                          type="text"
                          placeholder="icon-home"
                          value={newSpriteId}
                          onChange={(e) => setNewSpriteId(e.target.value)}
                          className="w-full text-xs p-1.5 border border-slate-250 bg-white rounded-md focus:border-indigo-500 outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-0.5">
                      <label htmlFor="input-new-sprite-content" className="text-[10px] text-slate-500 font-bold uppercase">{batch12.rawXmlContent}</label>
                      <textarea
                        id="input-new-sprite-content"
                        placeholder="Paste individual `<svg>...</svg>` element here..."
                        value={newSpriteContent}
                        onChange={(e) => setNewSpriteContent(e.target.value)}
                        className="w-full h-16 text-xs p-1.5 border border-slate-250 bg-white rounded-md font-mono outline-none resize-none"
                      />
                    </div>
                    <button
                      onClick={() => {
                        if (!newSpriteName.trim() || !newSpriteId.trim() || !newSpriteContent.trim()) {
                          alert("Please fill in all layout fields to register sprite item!");
                          return;
                        }
                        setSpriteList([...spriteList, {
                          id: newSpriteId.toLowerCase().replace(/\s+/g, "-"),
                          name: newSpriteName.trim(),
                          rawSvg: newSpriteContent.trim()
                        }]);
                        setNewSpriteName("");
                        setNewSpriteId("");
                        setNewSpriteContent("");
                      }}
                      className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs transition flex items-center justify-center space-x-1 cursor-pointer"
                      id="btn-add-sprite"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{batch12.addToSpritesPool}</span>
                    </button>
                  </div>
                </div>

                {/* Right side: compiled Sprite XML and guide */}
                <div className="lg:col-span-7 space-y-4" id="sprite-builder-outputs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Compiled CSS/XML Sprite Sheet Payload
                    </span>
                    <div className="flex space-x-1.5">
                      <button
                        onClick={() => triggerCopyAnnouncement("spriteSheet", compiledSpriteSheet)}
                        className="px-2.5 py-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 rounded-lg active:scale-95 transition-all cursor-pointer"
                        id="btn-copy-sprite-sheet"
                      >
                        {copiedLabel === "spriteSheet" ? "Copied!" : "Copy Sprite Code"}
                      </button>
                      <button
                        onClick={() => handleDownloadTrigger("vector-sprite-sheet.svg", compiledSpriteSheet)}
                        className="px-2.5 py-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 rounded-lg active:scale-95 transition-all cursor-pointer"
                        id="btn-download-sprite-sheet"
                      >
                        Download Sheet
                      </button>
                    </div>
                  </div>

                  <textarea
                    readOnly
                    id="sprite-sheet-output-textarea"
                    value={compiledSpriteSheet}
                    className="w-full h-80 p-4 font-mono text-xs leading-relaxed text-slate-850 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none resize-none select-all block"
                  />

                  {/* Inline integration guide */}
                  <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl text-left space-y-1">
                    <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">Usage Integration Blueprint:</span>
                    <p className="text-[11px] text-amber-900 leading-normal">
                      Embed this master sprite sheet hidden once near top HTML of your bundle. You can then paint individual icons using their targeted IDs anywhere selectively:
                    </p>
                    <code className="block bg-slate-900 text-slate-200 text-[10.5px] font-mono p-2.5 rounded border border-slate-800 mt-1">
                      {`<svg class="w-6 h-6"><use href="#icon-home" /></svg>`}
                    </code>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 6: SVG TO DATA URI */}
          {activeTab === "to-uri" && (
            <div className="space-y-6 animate-fadeIn" id="utility-block-touri">
              <div className="border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-800 font-display">
                  SVG to Data URI Encoder
                </h4>
                <p className="text-xs text-slate-500">
                  Convert clean vector XML payloads into modern Base64 strings, URL encoding data sets, CSS backgrounds sheets, and raw React wrappers instantly.
                </p>
              </div>

              <div className="space-y-4">
                
                {/* Format 1: UTF8 URL Encoded (Highly Recommended!) */}
                <div className="space-y-1.5 p-4 bg-slate-50 rounded-xl border border-slate-200/60 text-left">
                  <div className="flex justify-between items-center">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest block font-sans">
                        Format A: UTF-8 URL-Encoded Data URI (Recommended)
                      </span>
                      <p className="text-[10px] text-slate-500">Prunes ~10% over-the-air payload size compared to standard base64 structures inside CSS files.</p>
                    </div>
                    <button
                      onClick={() => triggerCopyAnnouncement("utf8Uri", computedDataUriOutputs.utf8Uri)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-white hover:bg-slate-50 border rounded-lg transition active:scale-95 cursor-pointer"
                      id="btn-copy-uri-utf8"
                    >
                      <Copy className="w-3" />
                      <span>{copiedLabel === "utf8Uri" ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <code className="block bg-white border border-slate-200 font-mono text-[10px] p-2.5 rounded-lg select-all break-all h-12 overflow-y-auto">
                    {computedDataUriOutputs.utf8Uri}
                  </code>
                </div>

                {/* Format 2: Base 64 string */}
                <div className="space-y-1.5 p-4 bg-slate-50 rounded-xl border border-slate-200/60 text-left">
                  <div className="flex justify-between items-center">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest block font-sans">
                        Format B: Base64 Data URI Payload
                      </span>
                      <p className="text-[10px] text-slate-500">Standard encoded Base64 schema, solid compatibility for traditional retro layouts and email assets.</p>
                    </div>
                    <button
                      onClick={() => triggerCopyAnnouncement("base64Uri", computedDataUriOutputs.base64Uri)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-white hover:bg-slate-50 border rounded-lg transition active:scale-95 cursor-pointer"
                      id="btn-copy-uri-b64"
                    >
                      <Copy className="w-3" />
                      <span>{copiedLabel === "base64Uri" ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <code className="block bg-white border border-slate-200 font-mono text-[10px] p-2.5 rounded-lg select-all break-all h-12 overflow-y-auto">
                    {computedDataUriOutputs.base64Uri}
                  </code>
                </div>

                {/* Format 3: CSS Background property rule */}
                <div className="space-y-1.5 p-4 bg-slate-50 rounded-xl border border-slate-200/60 text-left">
                  <div className="flex justify-between items-center">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest block font-sans">
                        Format C: CSS Background-Image Rule
                      </span>
                      <p className="text-[10px] text-slate-500">Embed this rule directly into standard class definitions or inline style selectors.</p>
                    </div>
                    <button
                      onClick={() => triggerCopyAnnouncement("cssBg", computedDataUriOutputs.cssBg)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-white hover:bg-slate-50 border rounded-lg transition active:scale-95 cursor-pointer"
                      id="btn-copy-uri-css"
                    >
                      <Copy className="w-3" />
                      <span>{copiedLabel === "cssBg" ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <code className="block bg-white border border-slate-200 font-mono text-[10px] p-2.5 rounded-lg select-all break-all h-12 overflow-y-auto">
                    {computedDataUriOutputs.cssBg}
                  </code>
                </div>

                {/* Format 4: React Wrapper Component */}
                <div className="space-y-1.5 p-4 bg-slate-50 rounded-xl border border-slate-200/60 text-left">
                  <div className="flex justify-between items-center">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest block font-sans">
                        Format D: React / TypeScript JSX Component Block
                      </span>
                      <p className="text-[10px] text-slate-500">Drop-in TSX helper block complete with dynamic root attribute spreading capability.</p>
                    </div>
                    <button
                      onClick={() => triggerCopyAnnouncement("reactCode", computedDataUriOutputs.reactCode)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-white hover:bg-slate-50 border rounded-lg transition active:scale-95 cursor-pointer"
                      id="btn-copy-uri-react"
                    >
                      <Copy className="w-3" />
                      <span>{copiedLabel === "reactCode" ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <textarea
                    readOnly
                    value={computedDataUriOutputs.reactCode}
                    className="w-full h-36 p-3 bg-white border border-slate-200 rounded-xl font-mono text-[10px] leading-relaxed text-slate-800 resize-none select-all block scrollbar-thin"
                  />
                </div>

              </div>
            </div>
          )}

          {/* TAB 7: DATA URI TO SVG */}
          {activeTab === "from-uri" && (
            <div className="space-y-6 animate-fadeIn" id="utility-block-fromuri">
              <div className="border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-800 font-display">
                  Reverse Data URI to SVG Code Decoder
                </h4>
                <p className="text-xs text-slate-500">
                  Paste a base64 encoded block, URL encoded dataset, or background CSS rule, and recover the clean vector XML markup instantly.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="data-uri-input-textarea" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Source data URI payload
                  </label>
                  <textarea
                    id="data-uri-input-textarea"
                    placeholder="Paste your base64 string or CSS data uri here (e.g., `data:image/svg+xml;base64,PHN2Z...` or unencoded values)..."
                    value={dataUriInput}
                    onChange={(e) => setDataUriInput(e.target.value)}
                    className="w-full h-44 p-4 font-mono text-xs leading-relaxed text-slate-850 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-400 focus:bg-white transition-all resize-y block"
                  />
                  {dataUriError && (
                    <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl flex items-center space-x-2 text-rose-700 text-xs animate-shake" id="data-uri-decode-error">
                      <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      <span>{dataUriError}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={parseInboundDataUri}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-600/15 hover:shadow-lg transition-all cursor-pointer flex items-center space-x-1.5"
                    id="btn-decode-uri"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Decode & Load into Workspace</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: SVG BOUNDS EXTRACTOR */}
          {activeTab === "dimensions" && (
            <div className="space-y-6 animate-fadeIn" id="utility-block-dimensions">
              <div className="border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-800 font-display">
                  Core Viewport Bounds & Ratio Extractor
                </h4>
                <p className="text-xs text-slate-500">
                  Analyze geometry aspects, identify missing coordinates attributes, and normalize root sizes for mobile viewing.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Left side: diagnostic measurements specs table */}
                <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4" id="geometry-diagnostics-details">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block border-b pb-2">
                    Attribute measurements summary
                  </span>

                  <div className="divide-y text-xs font-semibold text-slate-700">
                    <div className="flex justify-between py-2">
                      <span className="text-slate-500">Declared WidthAttribute:</span>
                      <strong className="text-slate-800 font-mono text-sm">{parseStats.width}</strong>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-500">Declared HeightAttribute:</span>
                      <strong className="text-slate-800 font-mono text-sm">{parseStats.height}</strong>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-500">Raw ViewBox Attribute:</span>
                      <strong className="text-indigo-600 font-mono text-sm">{parseStats.viewBox}</strong>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-500">Computed Bounds Aspect Proportions:</span>
                      <strong className="text-emerald-600 font-mono text-sm">
                        {(() => {
                          if (parseStats.viewBox && parseStats.viewBox !== "Missing") {
                            const split = parseStats.viewBox.split(/\s+/);
                            if (split.length === 4) {
                              const wFloat = parseFloat(split[2]);
                              const hFloat = parseFloat(split[3]);
                              if (wFloat && hFloat) {
                                return `Proportional Aspect Ratio: ${(wFloat / hFloat).toFixed(2)} : 1 (${wFloat}x${hFloat})`;
                              }
                            }
                          }
                          return "Missing ViewBox details, cannot define scale ratio.";
                        })()}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Right side: Missing viewbox assistant helper block */}
                <div className="bg-white border rounded-2xl p-6 flex flex-col justify-between" id="geometry-viewport-helper flex flex-col justify-between">
                  <div className="space-y-2 text-left">
                    <span className="text-xs font-black uppercase tracking-wider text-indigo-700 flex items-center space-x-1.5 mb-1.5">
                      <Maximize2 className="w-4 h-4 text-indigo-500" />
                      <span>{batch12.viewBoxCorrectionAssistant}</span>
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      If your vector is missing a <strong className="font-mono text-slate-800">viewBox</strong> attribute, it cannot scale fluidly in responsive CSS containers inside modern grid systems.
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      We have detected if your parameters require correction. If needed, click below to generate an exact scale viewport mapping derived from root height/width coordinates attributes automatically.
                    </p>
                  </div>

                  {parseStats.viewBox === "Missing" ? (
                    <div className="pt-4 space-y-3">
                      <div className="bg-amber-50 border border-amber-200/60 p-3 rounded-xl flex items-start space-x-2 text-[11px] text-amber-800">
                        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>Responsive alert: ViewBox property is missing! Root scaling correction requested.</span>
                      </div>
                      <button
                        onClick={autoApplyViewportBoundary}
                        className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 font-bold text-slate-950 rounded-xl text-xs transition cursor-pointer flex items-center justify-center space-x-1"
                        id="btn-fix-viewport"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Initialize Custom ViewBox from Width/Height</span>
                      </button>
                    </div>
                  ) : (
                    <div className="pt-4">
                      <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl flex items-start space-x-2 text-[11px] text-emerald-800">
                        <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                        <div className="text-left font-semibold">
                          <span>Verified scaling configuration: Your SVG root contains a healthy declared viewBox parameter ({parseStats.viewBox}) ensuring solid cross-device fluid support!</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* TAB 9: SVG METADATA VIEWER & EDITOR */}
          {activeTab === "metadata" && (
            <div className="space-y-6 animate-fadeIn" id="utility-block-metadata">
              <div className="border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-800 font-display">
                  XML Structure Nodes and Semantic Metadata Viewer
                </h4>
                <p className="text-xs text-slate-500">
                  Inspect semantic components density mapping, and enrich vector templates metadata tags for SEO indexing speeds.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left side: components counts metrics */}
                <div className="lg:col-span-5 space-y-4" id="metadata-node-structure">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Discovered SVG Markup Tag Structure Counts
                  </span>

                  <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                    {[
                      { tag: "path", label: "Path elements", color: "border-indigo-100 bg-indigo-50/50 text-indigo-700" },
                      { tag: "circle", label: "Circle elements", color: "border-emerald-100 bg-emerald-50/50 text-emerald-700" },
                      { tag: "rect", label: "Rect elements", color: "border-amber-100 bg-amber-50/50 text-amber-700" },
                      { tag: "polygon", label: "Polygon elements", color: "border-pink-100 bg-pink-50/50 text-pink-700" },
                      { tag: "text", label: "Text nodes elements", color: "border-sky-100 bg-sky-50/50 text-sky-700" },
                      { tag: "g", label: "Group wrappers (<g>)", color: "border-slate-200 bg-slate-50 text-slate-700" }
                    ].map((el, i) => {
                      const count = parsedDoc ? parsedDoc.querySelectorAll(el.tag).length : 0;
                      return (
                        <div key={i} className={`p-3 border rounded-xl flex flex-col justify-between text-left ${el.color}`} id={`node-count-box-${el.tag}`}>
                          <span className="text-[10px] uppercase font-bold tracking-widest block font-sans text-slate-500">{el.label}</span>
                          <strong className="text-lg mt-1 font-black leading-none">{count}</strong>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right side: update and write Metadata title / description for SEO */}
                <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4" id="metadata-editor-form">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block border-b pb-2 mb-2">
                    Enrich SEO Semantic Metadata tags
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1 text-left">
                      <label htmlFor="input-meta-title" className="text-[10px] font-bold uppercase text-slate-600 tracking-wide block">
                        Vector title element (&lt;title&gt;)
                      </label>
                      <input
                        id="input-meta-title"
                        type="text"
                        placeholder="Company Star Logo Emblem..."
                        value={parseStats.title}
                        onChange={(e) => setParseStats({ ...parseStats, title: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-250 bg-white rounded-xl focus:border-indigo-500 outline-none block"
                      />
                      <span className="text-[9px] text-slate-400 block">Read by screen readers and accessibility scrapers.</span>
                    </div>

                    <div className="space-y-1 text-left">
                      <label htmlFor="input-meta-desc" className="text-[10px] font-bold uppercase text-slate-600 tracking-wide block">
                        Short Vector Description (&lt;desc&gt;)
                      </label>
                      <input
                        id="input-meta-desc"
                        type="text"
                        placeholder="Detailed chevron curve illustration vector..."
                        value={parseStats.desc}
                        onChange={(e) => setParseStats({ ...parseStats, desc: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-250 bg-white rounded-xl focus:border-indigo-500 outline-none block"
                      />
                      <span className="text-[9px] text-slate-400 block">Assists accessible search indexation engines.</span>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => applyMetadataChanges(parseStats.title, parseStats.desc)}
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold rounded-xl text-xs transition cursor-pointer"
                      id="btn-apply-metadata"
                    >
                      Inject Metadata into Workspace
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>

      {/* Structured SEO Guide and FAQ Workspace block with high human value */}
      <div className="bg-white border rounded-2xl p-6 md:p-8 space-y-6 text-left" id="seo-informational-content">
        <div className="space-y-2 border-b pb-4">
          <h3 className="text-xl font-bold font-display text-slate-900">
            Professional Comprehensive Guide to Vector Asset Management
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Understand how SVG optimization, path grouping, aspect viewports, and semantic metadata parameters scale your digital design pipelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600 max-w-none">
          <div className="space-y-3">
            <h5 className="font-extrabold text-slate-800 text-sm">💡 Why and How to Optimize Vector Assets</h5>
            <p className="leading-relaxed">
              SVGs (Scalable Vector Graphics) are written in basic, structured XML text lines. This presents huge performance benefits but also runs risks of bloat: visual design software (such as inkscape, Adobe Illustrator, Figma, or sketch) exports proprietary parameters data like editor grids coordinates layers, historical editor versions data offsets, XML namespace headers, and bloated decimal float numbers.
            </p>
            <p className="leading-relaxed">
              Pruning these editor layers allows files to load and initialize over modern 5G/4G/3D web contexts up to 60% faster, improving your search result rankings.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="font-extrabold text-slate-800 text-sm">🧩 Leveraging Sprite Sheets for Assets Packing</h5>
            <p className="leading-relaxed">
              When launching modern web platforms, loading 40 separate vector coordinates icons creates 40 distinct HTTP request sequences. By packaging icons inside standard hidden symbols sprite files, pages can load everything inside a single unified request. You can then paint vectors dynamically across viewports instantly using their unique IDs.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

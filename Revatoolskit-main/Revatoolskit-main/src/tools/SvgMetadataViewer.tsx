import React, { useState, useMemo } from "react";
import {
  Sparkles,
  Info,
  Copy,
  Trash2,
  CheckCircle,
  ShieldCheck,
  Search,
  Upload
} from "lucide-react";
import { useI18n } from "../i18n";

const getSampleSvg = (title: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <title>${title}</title>
  <desc>A multi-layered protective vectors system designed for tech branding blueprints.</desc>
  <rect width="100" height="100" rx="15" fill="#0f172a"/>
  <circle cx="50" cy="50" r="35" stroke="#f43f5e" stroke-width="2" fill="none"/>
</svg>`;

export default function SvgMetadataViewer() {
  const { batch4Svg, batch9, batch15 } = useI18n();
  const [svgInput, setSvgInput] = useState<string>(() => getSampleSvg(batch15.cosmicPlanetaryShield));
  const [copiedLabel, setCopiedLabel] = useState<boolean>(false);

  const [titleVal, setTitleVal] = useState<string>(() => batch15.cosmicPlanetaryShield);
  const [descVal, setDescVal] = useState<string>("A multi-layered protective vectors system designed for tech branding blueprints.");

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

  // Count tag categories for structural audit
  const tagDistribution = useMemo(() => {
    if (!parsedDoc) return [];
    const counts: { [tag: string]: number } = {};
    const elements = parsedDoc.querySelectorAll("*");

    elements.forEach((el) => {
      const tag = el.tagName.toLowerCase();
      counts[tag] = (counts[tag] || 0) + 1;
    });

    const colors = [
      "border-indigo-100 bg-indigo-50/50 text-indigo-700",
      "border-emerald-100 bg-emerald-50/50 text-emerald-700",
      "border-amber-100 bg-amber-50/50 text-amber-700",
      "border-sky-100 bg-sky-50/50 text-sky-700",
      "border-rose-100 bg-rose-50/50 text-rose-700"
    ];

    return Object.entries(counts).map(([tag, count], i) => ({
      tag,
      count,
      style: colors[i % colors.length]
    }));
  }, [parsedDoc]);

  // Inject or update titles and description SEO tags
  const handleApplyMetadataSEO = () => {
    if (!parsedDoc) return;
    try {
      const clone = parsedDoc.cloneNode(true) as Document;
      const root = clone.documentElement;

      // 1. Title Node
      let titleEl = clone.querySelector("title") as Element | null;
      if (titleVal.trim()) {
        if (!titleEl) {
          titleEl = clone.createElementNS("http://www.w3.org/2000/svg", "title") as Element;
          root.insertBefore(titleEl, root.firstChild);
        }
        titleEl.textContent = titleVal.trim();
      } else if (titleEl) {
        titleEl.remove();
      }

      // 2. Desc Node
      let descEl = clone.querySelector("desc") as Element | null;
      if (descVal.trim()) {
        if (!descEl) {
          descEl = clone.createElementNS("http://www.w3.org/2000/svg", "desc") as Element;
          const firstPath = clone.querySelector("path, circle, rect") || root.firstChild;
          root.insertBefore(descEl, firstPath);
        }
        descEl.textContent = descVal.trim();
      } else if (descEl) {
        descEl.remove();
      }

      const updated = new XMLSerializer().serializeToString(clone);
      setSvgInput(updated);
    } catch {}
  };

  const handleCopy = () => {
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
    <div className="space-y-6" id="svg-metadata-workspace">
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800" id="metadata-title">
          {batch4Svg.metadataViewerTitle}
        </h3>
        <p className="text-xs text-slate-500 mt-1" id="metadata-desc">
          {batch4Svg.metadataViewerDesc}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* Inputs Section */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
              <span>{batch4Svg.sourceXml}</span>
              <label htmlFor="file-input-metadata" className="cursor-pointer hover:text-indigo-600 flex items-center space-x-1">
                <Upload className="w-3.5 h-3.5" />
                <span>{batch4Svg.uploadSvg}</span>
              </label>
              <input type="file" id="file-input-metadata" accept=".svg" onChange={handleFileUpload} className="hidden" />
            </div>

            <textarea
              id="metadata-textarea"
              value={svgInput}
              onChange={(e) => setSvgInput(e.target.value)}
              placeholder={batch9.pasteRawSvg}
              className="w-full h-80 p-3 bg-slate-50 border rounded-xl font-mono text-xs focus:bg-white focus:outline-none"
            />
          </div>

          {/* Tag Node distribution and inline updating Form parameters */}
          <div className="lg:col-span-7 space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block border-b pb-1">
              {batch4Svg.elementTree} ({tagDistribution.length})
            </span>

            <div className="flex flex-wrap gap-2.5">
              {tagDistribution.map((el, i) => (
                <div key={i} className={`px-3.5 py-1.5 border rounded-xl flex items-center space-x-2 text-xs font-bold ${el.style}`}>
                  <span className="font-mono">&lt;{el.tag}&gt;</span>
                  <span className="text-[10px] uppercase font-black tracking-widest pl-2 border-l border-slate-200/50">
                    {el.count}
                  </span>
                </div>
              ))}
            </div>

            {/* SEO Metadata form controls */}
            <div className="bg-slate-50 p-5 rounded-2xl border space-y-3">
              <span className="text-xs font-bold text-slate-700 block">{batch4Svg.applyMetadata}</span>
              
              <div className="space-y-1 text-xs">
                <label htmlFor="seo-title-field" className="font-semibold text-slate-600 block">{batch4Svg.svgTitle}</label>
                <input
                  type="text"
                  id="seo-title-field"
                  value={titleVal}
                  onChange={(e) => setTitleVal(e.target.value)}
                  placeholder={batch4Svg.titlePlaceholder}
                  className="w-full p-2.5 bg-white border rounded-xl text-xs focus:outline-none"
                />
              </div>

              <div className="space-y-1 text-xs">
                <label htmlFor="seo-desc-field" className="font-semibold text-slate-600 block">{batch4Svg.svgDescription}</label>
                <textarea
                  id="seo-desc-field"
                  value={descVal}
                  onChange={(e) => setDescVal(e.target.value)}
                  placeholder={batch4Svg.descPlaceholder}
                  className="w-full h-20 p-2.5 bg-white border rounded-xl text-xs focus:outline-none"
                />
              </div>

              <button
                onClick={handleApplyMetadataSEO}
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-md cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{batch4Svg.applyMetadata}</span>
              </button>
            </div>

            {/* Print out final updated code block */}
            <div className="space-y-2 pt-2 border-t">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-600 uppercase tracking-wider">{batch4Svg.decodedXmlMarkupOutput}</span>
                <button
                  onClick={handleCopy}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs cursor-pointer shadow-sm"
                  id="btn-copy-metadata-output"
                >
                  {copiedLabel ? batch4Svg.copied : batch4Svg.copyCode}
                </button>
              </div>
              <textarea
                readOnly
                value={svgInput}
                className="w-full h-32 bg-slate-100 p-2.5 text-xs font-mono border rounded-lg focus:outline-none select-all block"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

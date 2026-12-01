import React, { useState, useMemo } from "react";
import {
  FileCode,
  Sparkles,
  Copy,
  Trash2,
  ExternalLink,
  Code2
} from "lucide-react";
import { useI18n } from "../i18n";

const SAMPLES = [
  {
    name: "Golden Star Preset",
    value: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="#fbbf24">
  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
</svg>`
  }
];

export default function SvgToDataUri() {
  const { batch4Svg } = useI18n();
  const [svgInput, setSvgInput] = useState<string>(SAMPLES[0].value);
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  const formats = useMemo(() => {
    if (!svgInput.trim()) {
      return {
        base64: "",
        utf8: "",
        cssBg: "",
        reactJsx: ""
      };
    }

    try {
      // 1. Base64 encoding
      const utf8Encoder = new TextEncoder();
      const encodedData = utf8Encoder.encode(svgInput);
      const binaryString = Array.from(encodedData, (byte) => String.fromCharCode(byte)).join("");
      const base64Encoded = btoa(binaryString);
      const base64 = `data:image/svg+xml;base64,${base64Encoded}`;

      // 2. UTF-8 URI encoding (optimal for CSS embedded style)
      const utf8Encoded = encodeURIComponent(svgInput)
        .replace(/%20/g, " ")
        .replace(/%3D/g, "=")
        .replace(/%3A/g, ":")
        .replace(/%2F/g, "/");
      const utf8 = `data:image/svg+xml;utf-8,${utf8Encoded}`;

      // 3. CSS Background Image syntax
      const cssBg = `background-image: url("${utf8}");`;

      // 4. React JSX component wrapper
      const rawClean = svgInput.replace(/xml[\s\S]*?\?>/gi, "").trim();
      const reactJsx = `import React from 'react';\n\nexport const VectorIcon = (props: React.SVGProps<SVGSVGElement>) => (\n  ${rawClean.replace(/\n/g, "\n  ")}\n);`;

      return { base64, utf8, cssBg, reactJsx };
    } catch {
      return {
        base64: "Encoding Error",
        utf8: "Encoding Error",
        cssBg: "Encoding Error",
        reactJsx: "Encoding Error"
      };
    }
  }, [svgInput]);

  const triggerCopy = (formatName: string, textStr: string) => {
    navigator.clipboard.writeText(textStr).then(() => {
      setCopiedFormat(formatName);
      setTimeout(() => setCopiedFormat(null), 2000);
    });
  };

  return (
    <div className="space-y-6" id="svg-to-data-uri-workspace">
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800" id="codec-title">
          {batch4Svg.svgToDataUriTitle}
        </h3>
        <p className="text-xs text-slate-500 mt-1" id="codec-desc">
          {batch4Svg.svgToDataUriDesc}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* Paste source layout panel */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              {batch4Svg.sourceXml}
            </span>
            <textarea
              id="raw-xml-input"
              value={svgInput}
              onChange={(e) => setSvgInput(e.target.value)}
              placeholder={batch4Svg.pasteRawXmlPlaceholder}
              className="w-full h-80 p-3 bg-slate-50 border rounded-xl font-mono text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <button
              onClick={() => setSvgInput(SAMPLES[0].value)}
              className="px-3 py-1.5 text-xs bg-white hover:bg-slate-50 border rounded-lg font-bold text-slate-600 block cursor-pointer transition"
            >
              {batch4Svg.sampleVectors}
            </button>
          </div>

          {/* Formats array collection output panels */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Format 1: Base64 */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">{batch4Svg.base64DataUri}</span>
                <button
                  onClick={() => triggerCopy("base64", formats.base64)}
                  className="px-2 py-0.5 text-[10px] text-indigo-700 bg-indigo-50 hover:bg-indigo-100 font-bold rounded-md"
                  id="btn-copy-base64"
                >
                  {copiedFormat === "base64" ? batch4Svg.copied : batch4Svg.copyCode}
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={formats.base64}
                className="w-full p-2 bg-slate-50 text-xs font-mono border rounded-lg focus:outline-none select-all"
              />
            </div>

            {/* Format 2: UTF-8 */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">{batch4Svg.utf8DataUri}</span>
                <button
                  onClick={() => triggerCopy("utf8", formats.utf8)}
                  className="px-2 py-0.5 text-[10px] text-indigo-700 bg-indigo-50 hover:bg-indigo-100 font-bold rounded-md"
                  id="btn-copy-utf8"
                >
                  {copiedFormat === "utf8" ? batch4Svg.copied : batch4Svg.copyCode}
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={formats.utf8}
                className="w-full p-2 bg-slate-50 text-xs font-mono border rounded-lg focus:outline-none select-all"
              />
            </div>

            {/* Format 3: CSS Background Value */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">{batch4Svg.cssBackgroundUrl}</span>
                <button
                  onClick={() => triggerCopy("cssBg", formats.cssBg)}
                  className="px-2 py-0.5 text-[10px] text-indigo-700 bg-indigo-50 hover:bg-indigo-100 font-bold rounded-md"
                  id="btn-copy-cssbg"
                >
                  {copiedFormat === "cssBg" ? batch4Svg.copied : batch4Svg.copyCode}
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={formats.cssBg}
                className="w-full p-2 bg-slate-50 text-xs font-mono border rounded-lg focus:outline-none select-all"
              />
            </div>

            {/* Format 4: React JSX Component */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">{batch4Svg.reactJsxComponent}</span>
                <button
                  onClick={() => triggerCopy("reactJsx", formats.reactJsx)}
                  className="px-2 py-0.5 text-[10px] text-indigo-700 bg-indigo-50 hover:bg-indigo-100 font-bold rounded-md"
                  id="btn-copy-jsx"
                >
                  {copiedFormat === "reactJsx" ? batch4Svg.copied : batch4Svg.copyCode}
                </button>
              </div>
              <textarea
                readOnly
                value={formats.reactJsx}
                className="w-full h-32 p-2 bg-slate-50 text-xs font-mono border rounded-lg focus:outline-none select-all scrollbar-thin"
              />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

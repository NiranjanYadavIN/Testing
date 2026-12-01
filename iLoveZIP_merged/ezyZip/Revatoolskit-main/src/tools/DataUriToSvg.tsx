import React, { useState, useEffect } from "react";
import {
  FileCode,
  Sparkles,
  Copy,
  Trash2,
  Download,
  AlertTriangle,
  Code
} from "lucide-react";
import { useI18n } from "../i18n";
import { sanitizeSvgMarkup } from "../lib/sanitize-svg";

const SAMPLE_BASE64_URI = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiBmaWxsPSIjZWM0ODk5Ij48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIvPjwvc3ZnPg==";

export default function DataUriToSvg() {
  const { batch4Svg } = useI18n();
  const [uriInput, setUriInput] = useState<string>(SAMPLE_BASE64_URI);
  const [decodedSvg, setDecodedSvg] = useState<string>("");
  const [dataUriError, setDataUriError] = useState<string | null>(null);
  const [copiedLabel, setCopiedLabel] = useState<boolean>(false);

  // Instantly decode URI input
  useEffect(() => {
    if (!uriInput.trim()) {
      setDecodedSvg("");
      setDataUriError(null);
      return;
    }
    try {
      const cleanUri = uriInput.trim();
      let rawString = "";

      if (cleanUri.includes(";base64,")) {
        const parts = cleanUri.split(";base64,");
        if (parts[1]) {
          rawString = atob(parts[1].trim());
        } else {
          throw new Error("Invalid base64 Data URI coordinates sequence.");
        }
      } else if (cleanUri.includes("url(")) {
        // extract string from inside url("...")
        const urlMatch = cleanUri.match(/url\(['"]?([^'")]+)['"]?\)/i);
        if (urlMatch && urlMatch[1]) {
          const contents = urlMatch[1];
          if (contents.includes(";base64,")) {
            rawString = atob(contents.split(";base64,")[1].trim());
          } else if (contents.includes("utf-8,")) {
            rawString = decodeURIComponent(contents.split("utf-8,")[1]);
          } else if (contents.includes("utf8,")) {
            rawString = decodeURIComponent(contents.split("utf8,")[1]);
          } else if (contents.startsWith("data:image/svg+xml,")) {
            rawString = decodeURIComponent(contents.replace("data:image/svg+xml,", ""));
          } else {
            rawString = decodeURIComponent(contents);
          }
        } else {
          throw new Error("Specified url() wrapper format not found.");
        }
      } else if (cleanUri.includes("utf-8,")) {
        rawString = decodeURIComponent(cleanUri.split("utf-8,")[1]);
      } else if (cleanUri.includes("utf8,")) {
        rawString = decodeURIComponent(cleanUri.split("utf8,")[1]);
      } else if (cleanUri.startsWith("PHN2")) {
        // Naked base64 sequence starting with <svg prefix
        rawString = atob(cleanUri);
      } else if (cleanUri.startsWith("data:image/svg+xml,") || cleanUri.startsWith("data:image/svg+xml;utf8,")) {
        rawString = decodeURIComponent(cleanUri.replace(/^data:image\/svg\+xml(;utf8)?,/, ""));
      } else {
        // fallback to decoding url string
        rawString = decodeURIComponent(cleanUri);
      }

      // Quick syntax validation check
      if (rawString && !rawString.includes("<svg")) {
        throw new Error("Decoded payload does not contain standard <svg> root element tags.");
      }

      setDecodedSvg(rawString);
      setDataUriError(null);
    } catch (e: any) {
      setDecodedSvg("");
      setDataUriError(`Decode error logic: ${e.message}`);
    }
  }, [uriInput]);

  const handleCopy = () => {
    navigator.clipboard.writeText(decodedSvg).then(() => {
      setCopiedLabel(true);
      setTimeout(() => setCopiedLabel(false), 2000);
    });
  };

  const handleDownload = () => {
    const blob = new Blob([decodedSvg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "decoded_vector_studio.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6" id="data-uri-to-svg-workspace">
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800" id="inverse-codec-title">
          {batch4Svg.dataUriToSvgTitle}
        </h3>
        <p className="text-xs text-slate-500 mt-1" id="inverse-codec-desc">
          {batch4Svg.dataUriToSvgDesc}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* Left encoded inputs block */}
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
              {batch4Svg.encodedUriPayload}
            </span>
            
            <textarea
              id="raw-uri-input"
              value={uriInput}
              onChange={(e) => setUriInput(e.target.value)}
              placeholder={batch4Svg.pasteBase64UriPlaceholder}
              className="w-full h-80 p-3 bg-slate-50 border rounded-xl font-mono text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />

            {dataUriError && (
              <div className="flex items-start space-x-2 p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{dataUriError}</span>
              </div>
            )}
          </div>

          {/* Right Decoded elements block */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">{batch4Svg.decodedXmlMarkupOutput}</span>
              
              <div className="flex space-x-1.5">
                <button
                  onClick={handleCopy}
                  disabled={!decodedSvg}
                  className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-lg text-xs cursor-pointer shadow-sm"
                  id="btn-copy-decoded"
                >
                  {copiedLabel ? batch4Svg.copied : batch4Svg.copyCode}
                </button>
                <button
                  onClick={handleDownload}
                  disabled={!decodedSvg}
                  className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-lg text-xs cursor-pointer shadow-sm"
                  id="btn-download-decoded"
                >
                  {batch4Svg.downloadSvg}
                </button>
              </div>
            </div>

            <textarea
              readOnly
              value={decodedSvg}
              className="w-full h-44 p-3 bg-slate-100 font-mono text-xs border rounded-xl focus:outline-none select-all block"
              placeholder={batch4Svg.decodedXmlWillRender}
            />

            {/* Simulated mini visual preview canvas */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">{batch4Svg.symbolRenderPreview}</span>
              <div className="w-full h-28 bg-[linear-gradient(45deg,#ccc_25%,transparent_25%),linear-gradient(-45deg,#ccc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ccc_75%),linear-gradient(-45deg,transparent_75%,#ccc_75%)] bg-[size:12px_12px] bg-[position:0_0,0_6px,6px_-6px,6px_0px] bg-slate-50 rounded-xl border flex items-center justify-center">
                {decodedSvg ? (
                  <div dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(decodedSvg) }} className="max-w-full max-h-full flex items-center justify-center scale-125" />
                ) : (
                  <span className="text-[10px] text-slate-400 font-medium">{batch4Svg.awaitingValidDecoded}</span>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

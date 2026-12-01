import React, { useState } from "react";
import { 
  Copy, 
  Check, 
  RefreshCw, 
  Download, 
  Sliders
} from "lucide-react";
import { useI18n } from "../i18n";

function generateUUIDv4(): string {
  if (typeof crypto === "undefined" || typeof crypto.getRandomValues !== "function") {
    throw new Error("Secure random number generation is not available in this browser.");
  }

  const bytes = crypto.getRandomValues(new Uint8Array(16));
  // RFC 4122 version 4 and variant bits.
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, "0"));
  return [
    hex.slice(0, 4).join(""),
    hex.slice(4, 6).join(""),
    hex.slice(6, 8).join(""),
    hex.slice(8, 10).join(""),
    hex.slice(10, 16).join("")
  ].join("-");
}

export default function UuidGenerator() {
  const { ws } = useI18n();
  const [quantity, setQuantity] = useState<number>(5);
  const [uppercase, setUppercase] = useState(false);
  const [braces, setBraces] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [uuids, setUuids] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const list: string[] = [];
    const count = Math.min(Math.max(quantity, 1), 500); // cap at 500 safety
    for (let i = 0; i < count; i++) {
      let raw = generateUUIDv4();
      if (!hyphens) {
        raw = raw.replace(/-/g, "");
      }
      if (uppercase) {
        raw = raw.toUpperCase();
      } else {
        raw = raw.toLowerCase();
      }
      if (braces) {
        raw = `{${raw}}`;
      }
      list.push(raw);
    }
    setUuids(list);
  };

  // Generate automatically on mount
  React.useEffect(() => {
    handleGenerate();
  }, []);

  const getCombinedOutput = () => {
    return uuids.join("\n");
  };

  const handleCopy = () => {
    const text = getCombinedOutput();
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const text = getCombinedOutput();
    if (!text) return;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `uuid-guid-list-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="uuid-generator-app">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Left column configuration controls */}
        <div className="md:col-span-1 bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div className="space-y-5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center">
              <Sliders className="w-3.5 h-3.5 mr-1" /> {ws.options}
            </h3>

            {/* Quantity */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">{ws.quantity}:</label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm font-medium border border-slate-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Options switches */}
            <div className="space-y-3.5 pt-3 border-t border-slate-200/50">
              <label className="flex items-center space-x-2.5 cursor-pointer select-none text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(e) => setUppercase(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <span>{ws.uppercase}</span>
              </label>

              <label className="flex items-center space-x-2.5 cursor-pointer select-none text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={braces}
                  onChange={(e) => setBraces(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <span>{ws.includeBraces}</span>
              </label>

              <label className="flex items-center space-x-2.5 cursor-pointer select-none text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={hyphens}
                  onChange={(e) => setHyphens(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <span>{ws.includeHyphens}</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            className="w-full mt-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-extrabold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-md hover:shadow-indigo-500/15 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{ws.generate}</span>
          </button>
        </div>

        {/* Right column: list of generated UUIDS */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-bold text-slate-800">
                {ws.outputText} ({uuids.length}):
              </label>
              {uuids.length > 0 && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleDownload}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition-all cursor-pointer border border-slate-200"
                    title={ws.download}
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleCopy}
                    className="flex items-center space-x-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 active:scale-98 text-slate-950 font-bold rounded-lg text-xs transition-all cursor-pointer"
                  >
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? ws.copied : ws.copy}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="relative border border-slate-200 rounded-2xl bg-slate-900 overflow-hidden shadow-inner p-4">
              <div className="max-h-[340px] overflow-auto select-all">
                {uuids.length > 0 ? (
                  <pre className="text-emerald-400 font-mono text-sm leading-relaxed whitespace-pre font-normal break-all select-all">
                    {getCombinedOutput()}
                  </pre>
                ) : (
                  <div className="text-slate-500 font-mono text-xs text-center py-20 italic">
                    {ws.outputText}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

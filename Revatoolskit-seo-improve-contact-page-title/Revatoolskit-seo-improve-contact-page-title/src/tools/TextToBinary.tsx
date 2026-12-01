import React, { useState } from "react";
import { Copy, Trash2, Check, RefreshCw, Cpu } from "lucide-react";
import { useI18n } from "../i18n";

export default function TextToBinary() {
  const { textSeo } = useI18n();
  const [text, setText] = useState<string>("");
  const [delimiter, setDelimiter] = useState<"space" | "none" | "comma" | "dash">("space");
  const [copied, setCopied] = useState<boolean>(false);

  // Converts text to binary
  const convertTextToBinary = () => {
    if (!text) return "";
    const binParts: string[] = [];
    for (let i = 0; i < text.length; i++) {
      const charCode = text.charCodeAt(i);
      const binaryString = charCode.toString(2).padStart(8, "0");
      binParts.push(binaryString);
    }

    switch (delimiter) {
      case "none":
        return binParts.join("");
      case "comma":
        return binParts.join(",");
      case "dash":
        return binParts.join("-");
      case "space":
      default:
        return binParts.join(" ");
    }
  };

  const binaryResult = convertTextToBinary();

  const handleCopy = () => {
    if (!binaryResult) return;
    navigator.clipboard.writeText(binaryResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    setText("Hello");
  };

  const totalBits = binaryResult ? binaryResult.replace(/[^01]/g, "").length : 0;
  const totalBytes = text.length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="text-to-binary-tool">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side Options Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
              {textSeo.binaryConfigurations}
            </span>

            {/* Delimiter style options */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-500 uppercase">{textSeo.delimiterSeparator}</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "space", label: textSeo.spaceDelimiter },
                  { id: "none", label: textSeo.noneDelimiter },
                  { id: "comma", label: textSeo.commaDelimiter },
                  { id: "dash", label: textSeo.dashDelimiter }
                ].map((delim) => (
                  <button
                    key={delim.id}
                    onClick={() => setDelimiter(delim.id as any)}
                    className={`px-3 py-2 border rounded-xl font-bold text-xs cursor-pointer transition-all ${
                      delimiter === delim.id
                        ? "border-amber-500 bg-amber-50/40 text-amber-800 shadow-sm"
                        : "border-slate-200 bg-slate-50 text-slate-650 hover:bg-slate-100"
                    }`}
                  >
                    {delim.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Binary Statistics */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">{textSeo.totalCharacters}:</span>
                <span className="font-mono font-bold text-slate-800">{totalBytes} chars</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">{textSeo.metricsDataSize}:</span>
                <span className="font-mono font-bold text-slate-800">{totalBytes} bytes</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">{textSeo.totalBitsGenerated}:</span>
                <span className="font-mono font-bold text-slate-800">{totalBits} bits</span>
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={loadSample}
                className="w-full py-2.5 bg-slate-550 border border-slate-200 bg-slate-50 text-slate-650 hover:bg-slate-100 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                id="btn-sample-to-binary"
              >
                {textSeo.sampleText}
              </button>
            </div>
          </div>
        </div>

        {/* Input area & binary terminal */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            
            {/* Input textarea */}
            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                {textSeo.inputTextWords}
              </span>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={textSeo.typeOrPastePlaceholder}
                className="w-full h-32 bg-slate-50/70 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm font-medium leading-relaxed resize-none"
                id="text-binary-input-area"
              />
            </div>

            {/* Output binary terminal representation */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                  {textSeo.binaryOutputStream}
                </span>
                
                <button
                  disabled={!binaryResult}
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-900 disabled:opacity-45 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  id="btn-copy-binary"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{textSeo.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{textSeo.copyBinary}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="w-full min-h-[120px] bg-slate-950 rounded-xl p-4 border border-slate-900 text-amber-400 font-mono text-sm leading-relaxed tracking-wider select-all break-all whitespace-pre-wrap">
                {binaryResult || (
                  <span className="text-slate-500 italic font-sans font-normal tracking-normal">
                    {textSeo.waitingForInput}
                  </span>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

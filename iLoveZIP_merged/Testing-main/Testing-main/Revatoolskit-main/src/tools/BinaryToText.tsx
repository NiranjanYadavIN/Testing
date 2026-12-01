import React, { useState, useEffect } from "react";
import { Copy, Trash2, Check, RefreshCw, Cpu, AlertCircle } from "lucide-react";
import { useI18n } from "../i18n";

export default function BinaryToText() {
  const { textSeo } = useI18n();
  const [binary, setBinary] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Converts binary to text
  const convertBinaryToText = () => {
    if (!binary) return "";

    // Clean binary by stripping non-binary, non-delimiter letters
    // Delimiters can be space, comma, dash, or pipe
    const cleanBin = binary.replace(/[^01\s\-\,\|]/g, "");
    
    // Find binary segments by splitting on whitespace or common separator marks
    let segments = cleanBin.split(/[\s\-\,\|]+/);
    
    // If it's a giant unsegmented block, split into chunks of 8 characters
    if (segments.length === 1 && segments[0].length > 8) {
      const block = segments[0];
      const chunks: string[] = [];
      for (let i = 0; i < block.length; i += 8) {
        chunks.push(block.slice(i, i + 8));
      }
      segments = chunks;
    }

    const textArr: string[] = [];
    
    for (let segment of segments) {
      if (!segment) continue;
      // Pad if length is less than 8 bits for safe conversion (though normally it's at least 1-8 bits)
      try {
        const charCode = parseInt(segment, 2);
        if (!isNaN(charCode)) {
          textArr.push(String.fromCharCode(charCode));
        }
      } catch (err) {
        // Skip anomalies
      }
    }

    return textArr.join("");
  };

  const textResult = convertBinaryToText();

  // Validate inputs
  useEffect(() => {
    if (!binary) {
      setErrorMsg(null);
      return;
    }
    const invalidCharMatch = binary.match(/[^01\s\-\,\|]/g);
    if (invalidCharMatch) {
      setErrorMsg(`Warning: Found non-binary characters ("${invalidCharMatch.slice(0, 3).join(", ")}"). These will be automatically trimmed from conversion. Only 0, 1 and whitespace boundaries are decoded.`);
    } else {
      setErrorMsg(null);
    }
  }, [binary]);

  const handleCopy = () => {
    if (!textResult) return;
    navigator.clipboard.writeText(textResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    // Binary for "Hello"
    setBinary("01001000 01100101 01101100 01101100 01101111");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="binary-to-text-tool">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left configurations / validation panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
              {textSeo.binaryConfigurations}
            </span>

            {/* Error notifications or healthy feedback */}
            {errorMsg ? (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-850 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed font-medium">{errorMsg}</span>
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-xs text-emerald-800 flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed font-semibold">
                  {textSeo.nonBinaryWarning ? "0 & 1" : "Binary"}
                </span>
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={loadSample}
                className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-650 hover:text-slate-800 font-bold text-xs rounded-xl cursor-pointer transition-colors"
                id="btn-sample-to-text"
              >
                {textSeo.sampleText}
              </button>
            </div>
          </div>
        </div>

        {/* Input Textarea & Translated Content View */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            
            {/* Input binary list */}
            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                {textSeo.binaryInputStream}
              </span>
              <textarea
                value={binary}
                onChange={(e) => setBinary(e.target.value)}
                placeholder={textSeo.pasteBinaryPlaceholder}
                className="w-full h-32 bg-slate-50/70 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm font-mono leading-relaxed resize-none tracking-widest"
                id="binary-text-input-area"
              />
            </div>

            {/* Translated output */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                  {textSeo.decodedTextOutput}
                </span>
                
                <button
                  disabled={!textResult}
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-900 disabled:opacity-45 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  id="btn-copy-ascii"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{textSeo.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{textSeo.copyDecodedText}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="w-full min-h-[120px] bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-800 font-sans text-sm md:text-base leading-relaxed select-all break-all whitespace-pre-wrap">
                {textResult || (
                  <span className="text-slate-400 italic">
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

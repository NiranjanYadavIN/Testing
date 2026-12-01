import React, { useState } from "react";
import { 
  Copy, 
  Check, 
  Trash2, 
  Play, 
  CheckCircle,
  ShieldCheck,
  Zap
} from "lucide-react";
import { useI18n } from "../i18n";

export default function ShaHashGenerator() {
  const { ws, batch9 } = useI18n();
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [algo, setAlgo] = useState<"SHA-256" | "SHA-1">("SHA-256");
  const [uppercase, setUppercase] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const calculateHash = async () => {
    if (!inputText) {
      setOutputText("");
      return;
    }

    try {
      setIsProcessing(true);
      const encoder = new TextEncoder();
      const data = encoder.encode(inputText);
      const hashBuffer = await crypto.subtle.digest(algo, data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
      
      setOutputText(uppercase ? hashHex.toUpperCase() : hashHex.toLowerCase());
    } catch (err) {
      console.error("Cryptographic operation failed:", err);
      setOutputText(batch9.cryptoError);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="sha-hash-generator-app">
      {/* Short Description */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          {batch9.shaHashDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Input */}
        <div className="flex flex-col">
          <label className="block text-sm font-bold text-slate-800 mb-2">
            {batch9.inputData}:
          </label>
          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
            }}
            placeholder={batch9.inputPlaceholder}
            className="w-full h-52 p-4 font-mono text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-400 focus:bg-white transition-all resize-y"
          />
        </div>

        {/* Configurations Box */}
        <div className="flex flex-col justify-between bg-slate-50 border border-slate-200/60 rounded-2xl p-5">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-4 flex items-center">
              <ShieldCheck className="w-4 h-4 mr-1 text-slate-500" /> {batch9.hashAlgorithm}
            </h3>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                onClick={() => setAlgo("SHA-256")}
                className={`py-3 px-4 rounded-xl font-bold text-xs transition-all border cursor-pointer ${
                  algo === "SHA-256"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-650 border-slate-250 hover:bg-slate-100"
                }`}
              >
                {batch9.sha256HighSecurity}
              </button>
              <button
                onClick={() => setAlgo("SHA-1")}
                className={`py-3 px-4 rounded-xl font-bold text-xs transition-all border cursor-pointer ${
                  algo === "SHA-1"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-650 border-slate-250 hover:bg-slate-100"
                }`}
              >
                {batch9.sha1Legacy}
              </button>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-200/50">
              <label className="flex items-center space-x-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(e) => {
                    setUppercase(e.target.checked);
                    if (outputText) {
                      setOutputText(e.target.checked ? outputText.toUpperCase() : outputText.toLowerCase());
                    }
                  }}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
                <div>
                  <span className="text-sm font-bold text-slate-800 block">{batch9.uppercaseOutput}</span>
                  <span className="text-xs text-slate-500 block">{batch9.hexFormat}</span>
                </div>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200/60 pt-4 mt-6">
            <button
              onClick={handleClear}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 inline mr-1 text-rose-500" /> {ws.clear}
            </button>
            <button
              onClick={calculateHash}
              disabled={!inputText || isProcessing}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-slate-950 text-slate-950 animate-pulse" />
              <span>{ws.generate} {algo}</span>
            </button>
          </div>
        </div>
      </div>

      {outputText && (
        <div className="mt-6 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1 text-xs font-bold leading-none">
              <CheckCircle className="w-3.5 h-3.5 mr-1" />
              <span>{ws.outputResult}</span>
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? ws.copied : ws.copy}</span>
            </button>
          </div>

          <div className="relative border border-slate-200 rounded-2xl bg-slate-900 overflow-hidden shadow-inner p-5">
            <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700 pointer-events-none select-none">
              {algo} {ws.outputResult}
            </div>
            <pre className="text-emerald-400 font-mono text-base font-semibold leading-relaxed whitespace-pre-wrap break-all select-all">
              {outputText}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

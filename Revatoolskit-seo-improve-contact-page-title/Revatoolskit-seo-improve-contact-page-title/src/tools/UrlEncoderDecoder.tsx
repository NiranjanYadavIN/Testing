import React, { useState } from "react";
import { 
  Copy, 
  Check, 
  Trash2, 
  Play, 
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { useI18n } from "../i18n";

export default function UrlEncoderDecoder() {
  const { ws } = useI18n();
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [encodeMode, setEncodeMode] = useState<"all" | "component">("component");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleProcess = () => {
    setError(null);
    if (!inputText) {
      setOutputText("");
      return;
    }

    try {
      if (mode === "encode") {
        if (encodeMode === "component") {
          setOutputText(encodeURIComponent(inputText));
        } else {
          setOutputText(encodeURI(inputText));
        }
      } else {
        setOutputText(decodeURIComponent(inputText));
      }
    } catch (err: any) {
      setError(err.message || "Failed parsing string. Please check the character symbols.");
      setOutputText("");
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
    setError(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="url-encoder-decoder-app">
      {/* Short Description */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          {ws.secureIsolationDesc || "Convert URL query strings or special characters securely within your local browser."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Input */}
        <div className="flex flex-col">
          <label className="block text-sm font-bold text-slate-800 mb-2">
            {ws.inputText || "INPUT TEXT"}:
          </label>
          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setError(null);
            }}
            placeholder={
              mode === "encode"
                ? "e.g., hello world/test?key=value&id=1"
                : "e.g., hello%20world%2Ftest%3Fkey%3Dvalue"
            }
            className="w-full h-60 p-4 font-mono text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-400 focus:bg-white transition-all resize-y"
          />
        </div>

        {/* Configurations */}
        <div className="flex flex-col justify-between bg-slate-50 border border-slate-200/60 rounded-2xl p-5">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-4">
              {ws.options || "Operation Mode"}
            </h3>
            
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                onClick={() => {
                  setMode("encode");
                  setError(null);
                }}
                className={`py-3 px-4 rounded-xl font-bold text-xs transition-all border cursor-pointer ${
                  mode === "encode"
                    ? "bg-amber-500 text-slate-950 font-extrabold border-amber-500 shadow-sm"
                    : "bg-white text-slate-650 border-slate-250 hover:bg-slate-100"
                }`}
              >
                {ws.urlEncode || "URL Encode"}
              </button>
              <button
                onClick={() => {
                  setMode("decode");
                  setError(null);
                }}
                className={`py-3 px-4 rounded-xl font-bold text-xs transition-all border cursor-pointer ${
                  mode === "decode"
                    ? "bg-amber-500 text-slate-950 font-extrabold border-amber-500 shadow-sm"
                    : "bg-white text-slate-650 border-slate-250 hover:bg-slate-100"
                }`}
              >
                {ws.urlDecode || "URL Decode"}
              </button>
            </div>

            {mode === "encode" && (
              <div className="space-y-3 pt-3 border-t border-slate-200/50">
                <span className="block text-xs font-bold text-slate-700">{ws.encodingScheme || "Encoding Scheme"}:</span>
                <div className="flex flex-col space-y-2">
                  <label className="flex items-center space-x-2 text-xs font-semibold text-slate-600 cursor-pointer">
                    <input
                      type="radio"
                      name="encodeMode"
                      checked={encodeMode === "component"}
                      onChange={() => setEncodeMode("component")}
                      className="text-amber-500 focus:ring-amber-500"
                    />
                    <span>{ws.encodeComponent || "Encode Component (All characters including / ? = &)"}</span>
                  </label>
                  <label className="flex items-center space-x-2 text-xs font-semibold text-slate-600 cursor-pointer">
                    <input
                      type="radio"
                      name="encodeMode"
                      checked={encodeMode === "all"}
                      onChange={() => setEncodeMode("all")}
                      className="text-amber-500 focus:ring-amber-500"
                    />
                    <span>{ws.encodeEntireUrl || "Encode Entire URL (Keeps protocol valid)"}</span>
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-slate-200/60 pt-4 mt-6">
            <button
              onClick={handleClear}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 inline mr-1 text-rose-500" /> {ws.reset || "Reset"}
            </button>
            <button
              onClick={handleProcess}
              disabled={!inputText}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
              <span>{mode === "encode" ? (ws.encode || "Encode") : (ws.decode || "Decode")}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Outputs */}
      {outputText && !error && (
        <div className="mt-6 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1 text-xs font-bold leading-none">
              <CheckCircle className="w-3.5 h-3.5 mr-1" />
              <span>{ws.decodedSuccess || "Conversion Successful"}</span>
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (ws.copied || "Copied") : (ws.copy || "Copy Output")}</span>
            </button>
          </div>

          <div className="relative border border-slate-200 rounded-2xl bg-slate-900 overflow-hidden shadow-inner p-5">
            <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700 pointer-events-none select-none">
              {ws.outputText || "Converted Result"}
            </div>
            <pre className="text-amber-400 font-mono text-sm leading-relaxed whitespace-pre-wrap break-all select-all">
              {outputText}
            </pre>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-6 flex items-start space-x-3 p-4 bg-rose-50 text-rose-950 border border-rose-200 rounded-2xl animate-fadeIn">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <span className="text-sm font-extrabold block mb-0.5 uppercase">{ws.invalidJson || "MALFORMED URL STREAM"}</span>
            <p className="text-xs text-rose-700 font-medium">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
}

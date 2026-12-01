import React, { useState, useRef } from "react";
import { 
  Copy, 
  Check, 
  Trash2, 
  Download, 
  Upload, 
  CheckCircle,
  Binary,
  Play,
  XCircle
} from "lucide-react";
import { useI18n } from "../i18n";

export default function Base64Decoder() {
  const { ws } = useI18n();
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [encoding, setEncoding] = useState<"utf8" | "ascii">("utf8");
  const [errorHighlight, setErrorHighlight] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [hasProcessed, setHasProcessed] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const runDecoding = () => {
    if (!inputText) {
      setOutputText("");
      setErrorHighlight(null);
      setHasProcessed(false);
      return;
    }

    try {
      setErrorHighlight(null);
      
      // Pre-process Base64 safely to handle potential URL-safe modifications
      let candidate = inputText.trim();
      candidate = candidate
        .replace(/-/g, "+")
        .replace(/_/g, "/");

      // Attempt to check if padding is missing and restore it
      const mod = candidate.length % 4;
      if (mod > 0) {
        candidate += "=".repeat(4 - mod);
      }

      // Check for illegal non-base64 chars
      const base64Regex = /^[A-Za-z0-9+/=]+$/;
      const strippedClean = candidate.replace(/\s/g, "");
      if (!base64Regex.test(strippedClean)) {
        throw new Error("Input contains invalid characters that are not valid Base64 symbols.");
      }

      // Decode bytes
      let decoded = "";
      if (encoding === "ascii") {
        decoded = atob(strippedClean);
      } else {
        const rawBytes = atob(strippedClean);
        decoded = decodeURIComponent(
          Array.from(rawBytes)
            .map((char) => "%" + ("00" + char.charCodeAt(0).toString(16)).slice(-2))
            .join("")
        );
      }

      setOutputText(decoded);
      setHasProcessed(true);
    } catch (err: any) {
      setErrorHighlight(err.message || "Failed to decode input string. Make sure this is a valid Base64 string.");
      setOutputText("");
      setHasProcessed(true);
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
    setErrorHighlight(null);
    setHasProcessed(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        setInputText(result);
        setErrorHighlight(null);
        setHasProcessed(false);
      }
    };
    reader.readAsText(file);
  };

  const handleDownload = () => {
    if (!outputText) return;
    const blob = new Blob([outputText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `base64-decoded-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-100/50 p-6 md:p-8" id="base64-decoder-app">
      
      {/* Option top panel */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Binary className="w-5 h-5 text-indigo-500" />
          <span className="text-sm font-bold text-slate-800 tracking-tight">
            {ws.options || "Configurations"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center space-x-1.5 text-xs text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 active:scale-98 px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-slate-500" />
            <span>{ws.uploadBase64File || "Upload Base64 File"}</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".txt"
            className="hidden"
          />

          <div className="h-5 w-[1px] bg-slate-200 hidden sm:block"></div>

          {/* Decoding Type Choices */}
          <div className="inline-flex rounded-xl border border-slate-200 p-0.5 bg-slate-50">
            <button
              onClick={() => setEncoding("utf8")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                encoding === "utf8" 
                  ? "bg-amber-500 text-slate-950 font-extrabold shadow-sm" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {ws.utf8Mode || "UTF-8 (Standard)"}
            </button>
            <button
              onClick={() => setEncoding("ascii")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                encoding === "ascii" 
                  ? "bg-amber-500 text-slate-950 font-extrabold shadow-sm" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {ws.asciiMode || "ASCII / Byte Values"}
            </button>
          </div>
        </div>
      </div>

      {/* Main layout grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Source Base64 Text Input */}
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-bold text-slate-800">
              {ws.inputText || "INPUT TEXT"} (Base64):
            </label>
            <span className="text-[11px] font-mono font-semibold text-slate-400">
              {inputText.replace(/\s/g, "").length} {ws.characters || "symbols"}
            </span>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setHasProcessed(false);
            }}
            placeholder="Paste your base64-encoded payload (both standard format and URL-safe inputs containing '-' or '_' are supported)..."
            className="w-full h-64 p-4 font-mono text-sm leading-relaxed text-slate-850 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-450 focus:bg-white transition-all resize-y select-all block"
            id="decoder-input-textarea"
          />
        </div>

        {/* Decoder Controls/Heuristics */}
        <div className="flex flex-col justify-between bg-slate-50 border border-slate-200/70 rounded-2xl p-5">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wider">
              {ws.stats || "Verification Engine"}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              {ws.secureIsolationDesc || "Base64 encodes binary data into 64 distinct printable ASCII symbols (A-Z, a-z, 0-9, and + /). The decoder automatically normalizes typical modifications, repairs missing trailing padding anchors (=), and outputs safe readable plain strings."}
            </p>

            <div className="bg-white rounded-xl border border-slate-200/50 p-4 space-y-2">
              <span className="block text-xs font-bold text-slate-700">{ws.enterInput || "Inputs Status:"}</span>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${inputText ? "bg-amber-500 animate-pulse" : "bg-slate-300"}`}></div>
                <span className="text-xs text-slate-600 font-medium font-sans">
                  {inputText ? (ws.processing || "Ready to execute decoding...") : (ws.none || "No input content provided")}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200/60 pt-4 mt-4 flex items-center justify-between">
            <button
              onClick={handleClear}
              className="px-4 py-2 bg-white hover:bg-slate-150 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold rounded-xl text-xs transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              <span>{ws.clear || "Clear Text"}</span>
            </button>

            <button
              onClick={runDecoding}
              disabled={!inputText}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md shadow-amber-500/10 transition-all cursor-pointer flex items-center space-x-2"
            >
              <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
              <span>{ws.convertToPlainText || "Convert to Plain Text"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Outputs and Errors segmentation */}
      {hasProcessed && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="builder-decoder-response">
          <div className="space-y-4">
            
            {errorHighlight ? (
              <div className="flex items-start space-x-3 p-4 bg-rose-55 text-rose-950 border border-rose-200 rounded-2xl">
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-sm font-extrabold block mb-0.5 uppercase">{ws.invalidJson || "MALFORMED BASE64 ENCODING"}</span>
                  <p className="text-xs text-rose-700 font-medium">{errorHighlight}</p>
                </div>
              </div>
            ) : (
              <>
                {/* Decoding controls row */}
                <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1 text-xs font-bold leading-none">
                      <CheckCircle className="w-3.5 h-3.5 mr-1" />
                      <span>{ws.decodedSuccess || "Decoded Safely Inside Sandboxed Browser"}</span>
                    </span>
                    
                    <span className="text-xs text-slate-500 font-mono bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                      {ws.characters || "Characters"}: <strong className="text-slate-800">{outputText.length}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleDownload}
                      className="p-2 bg-white hover:bg-slate-50 active:scale-95 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 transition-all cursor-pointer mr-1"
                      title="Download text file Output"
                    >
                      <Download className="w-4 h-4" />
                    </button>

                    <button
                      onClick={handleCopy}
                      className="flex items-center space-x-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? (ws.copied || "Copied") : (ws.copy || "Copy Output")}</span>
                    </button>
                  </div>
                </div>

                {/* Output visual plain typography block */}
                <div className="relative border border-slate-200 rounded-2xl bg-slate-900 overflow-hidden shadow-inner p-5">
                  <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700 pointer-events-none select-none">
                    {ws.outputText || "PLAIN TEXT DECODED RESULT"}
                  </div>
                  
                  <div className="max-h-[300px] overflow-auto">
                    <pre className="text-amber-400 font-mono text-sm leading-relaxed whitespace-pre-wrap break-all overflow-x-auto select-all">
                      {outputText}
                    </pre>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

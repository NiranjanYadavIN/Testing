import React, { useState, useRef } from "react";
import { 
  Copy, 
  Check, 
  Trash2, 
  Download, 
  Upload, 
  CheckCircle,
  Binary,
  Play
} from "lucide-react";
import { useI18n } from "../i18n";

export default function Base64Encoder() {
  const { ws } = useI18n();
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [urlSafe, setUrlSafe] = useState(false);
  const [omitPadding, setOmitPadding] = useState(false);
  const [encoding, setEncoding] = useState<"utf8" | "ascii">("utf8");
  const [copied, setCopied] = useState(false);
  const [hasProcessed, setHasProcessed] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const runEncoding = () => {
    if (!inputText) {
      setOutputText("");
      setHasProcessed(false);
      return;
    }

    try {
      let encoded = "";
      
      if (encoding === "ascii") {
        encoded = btoa(inputText);
      } else {
        const utf8Text = unescape(encodeURIComponent(inputText));
        encoded = btoa(utf8Text);
      }

      if (urlSafe) {
        encoded = encoded
          .replace(/\+/g, "-")
          .replace(/\//g, "_");
      }

      if (omitPadding) {
        encoded = encoded.replace(/=+$/, "");
      }

      setOutputText(encoded);
      setHasProcessed(true);
    } catch (err: any) {
      setOutputText("Error: " + (err.message || "Invalid characters"));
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
    link.download = `base64-encoded-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const byteSize = (str: string) => {
    return new Blob([str]).size;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-100/50 p-6 md:p-8" id="base64-encoder-app">
      
      {/* Option top panel */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Binary className="w-5 h-5 text-indigo-500" />
          <span className="text-sm font-bold text-slate-800 tracking-tight">
            {ws.options}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center space-x-1.5 text-xs text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 active:scale-98 px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-slate-500" />
            <span>{ws.uploadFile}</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".txt,.xml,.json,.html,.css,.js,.md"
            className="hidden"
          />

          <div className="h-5 w-[1px] bg-slate-200 hidden sm:block"></div>

          {/* Encoding Choice */}
          <div className="inline-flex rounded-xl border border-slate-200 p-0.5 bg-slate-50">
            <button
              onClick={() => setEncoding("utf8")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                encoding === "utf8" 
                  ? "bg-amber-500 text-white shadow-sm" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {ws.utf8Mode}
            </button>
            <button
              onClick={() => setEncoding("ascii")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                encoding === "ascii" 
                  ? "bg-amber-500 text-white shadow-sm" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {ws.asciiMode}
            </button>
          </div>
        </div>
      </div>

      {/* Main grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Source Plain Text Input */}
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-bold text-slate-800">
              {ws.inputText}:
            </label>
            <span className="text-[11px] font-mono font-semibold text-slate-400">
              {inputText.length} {ws.characters} | {byteSize(inputText)} Bytes
            </span>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setHasProcessed(false);
            }}
            placeholder="Type or paste text content..."
            className="w-full h-64 p-4 font-mono text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 placeholder:text-slate-400 focus:bg-white transition-all resize-y select-all block"
            id="encoder-input-textarea"
          />
        </div>

        {/* Options box + controls preview */}
        <div className="flex flex-col justify-between bg-slate-50 border border-slate-200/70 rounded-2xl p-5">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wider">
              {ws.advancedOptions}
            </h3>
            
            <div className="space-y-4">
              <label className="flex items-center space-x-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={urlSafe}
                  onChange={(e) => {
                    setUrlSafe(e.target.checked);
                    setHasProcessed(false);
                  }}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <div>
                  <span className="text-sm font-bold text-slate-800 block">{ws.urlSafe}</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer select-none border-t border-slate-200/50 pt-3">
                <input
                  type="checkbox"
                  checked={omitPadding}
                  onChange={(e) => {
                    setOmitPadding(e.target.checked);
                    setHasProcessed(false);
                  }}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <div>
                  <span className="text-sm font-bold text-slate-800 block">{ws.omitPadding}</span>
                </div>
              </label>
            </div>
          </div>

          <div className="border-t border-slate-200/60 pt-4 mt-4 flex items-center justify-between">
            <button
              onClick={handleClear}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold rounded-xl text-xs transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              <span>{ws.clear}</span>
            </button>

            <button
              onClick={runEncoding}
              disabled={!inputText}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-md shadow-amber-500/10 transition-all cursor-pointer flex items-center space-x-2"
            >
              <Play className="w-4 h-4 fill-white text-white" />
              <span>{ws.encode}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Output Segment appearing on action */}
      {hasProcessed && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="builder-encoder-response">
          <div className="space-y-4">
            
            {/* Download/Copy controls row */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1 text-xs font-bold leading-none">
                  <CheckCircle className="w-3.5 h-3.5 mr-1" />
                  <span>{ws.secureIsolationTitle}</span>
                </span>
                
                <span className="text-xs text-slate-500 font-mono bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  {ws.sizeBytes}: <strong className="text-slate-800">{byteSize(outputText)} Bytes</strong>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleDownload}
                  className="p-2 bg-white hover:bg-slate-50 active:scale-95 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                  title={ws.download}
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? ws.copied : ws.copy}</span>
                </button>
              </div>
            </div>

            {/* Output view block */}
            <div className="relative border border-slate-200 rounded-2xl bg-slate-900 overflow-hidden shadow-inner p-5">
              <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700 pointer-events-none select-none">
                {ws.outputText}
              </div>
              
              <div className="max-h-[300px] overflow-auto">
                <pre className="text-emerald-400 font-mono text-sm leading-relaxed whitespace-pre-wrap break-all overflow-x-auto select-all">
                  {outputText}
                </pre>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

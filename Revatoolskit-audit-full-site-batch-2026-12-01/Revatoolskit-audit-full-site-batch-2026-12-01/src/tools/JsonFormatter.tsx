import React, { useState, useRef, useEffect } from "react";
import { 
  Copy, 
  Check, 
  Trash2, 
  Download, 
  Upload, 
  FileCode, 
  AlertCircle, 
  CheckCircle,
  Minimize2,
  Sparkles,
  Play,
  ArrowRight,
  RefreshCw,
  Code2
} from "lucide-react";
import { useI18n } from "../i18n";

export default function JsonFormatter() {
  const { ws } = useI18n();
  const [inputJson, setInputJson] = useState("");
  const [outputJson, setOutputJson] = useState("");
  const [indentSize, setIndentSize] = useState<"2" | "4" | "tab">("2");
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    isValid: false,
    sizeBytes: 0,
    lineCount: 0,
    charCount: 0,
    keyCount: 0,
  });
  const [copied, setCopied] = useState(false);
  const [isTreeView, setIsTreeView] = useState(false);
  const [parsedData, setParsedData] = useState<any>(null);
  const [hasProcessed, setHasProcessed] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Main JSON processing logic
  const handleProcess = (logError = true) => {
    const rawText = inputJson.trim();
    if (!rawText) {
      setOutputJson("");
      setParsedData(null);
      setError(null);
      setHasProcessed(false);
      setStats({ isValid: false, sizeBytes: 0, lineCount: 0, charCount: 0, keyCount: 0 });
      return;
    }

    try {
      const parsed = JSON.parse(rawText);
      setError(null);
      setParsedData(parsed);

      let formatted = "";
      if (indentSize === "tab") {
        formatted = JSON.stringify(parsed, null, "\t");
      } else {
        formatted = JSON.stringify(parsed, null, parseInt(indentSize));
      }
      
      setOutputJson(formatted);
      setHasProcessed(true);

      const countKeys = (obj: any): number => {
        if (!obj || typeof obj !== "object") return 0;
        let count = 0;
        if (Array.isArray(obj)) {
          obj.forEach(item => { count += countKeys(item); });
        } else {
          const keys = Object.keys(obj);
          count += keys.length;
          keys.forEach(key => { count += countKeys(obj[key]); });
        }
        return count;
      };

      const keysCnt = countKeys(parsed);
      const lines = formatted.split("\n").length;
      
      setStats({
        isValid: true,
        sizeBytes: new Blob([formatted]).size,
        lineCount: lines,
        charCount: formatted.length,
        keyCount: keysCnt,
      });

    } catch (err: any) {
      setParsedData(null);
      if (logError) {
        setError(err.message || "Invalid JSON syntax. Please verify trailing commas, double quotes, and braces.");
        setHasProcessed(true);
      }
      setStats((prev) => ({
        ...prev,
        isValid: false,
        sizeBytes: new Blob([rawText]).size,
        charCount: rawText.length,
        lineCount: rawText.split("\n").length,
      }));
    }
  };

  const handleMinify = () => {
    const rawText = inputJson.trim();
    if (!rawText) return;
    try {
      const parsed = JSON.parse(rawText);
      const minified = JSON.stringify(parsed);
      setOutputJson(minified);
      setError(null);
      setHasProcessed(true);
      setStats({
        isValid: true,
        sizeBytes: new Blob([minified]).size,
        lineCount: 1,
        charCount: minified.length,
        keyCount: stats.keyCount,
      });
    } catch (err: any) {
      setError("Cannot minify invalid JSON: " + (err.message || ""));
      setHasProcessed(true);
    }
  };

  const handleCopy = () => {
    if (!outputJson) return;
    navigator.clipboard.writeText(outputJson).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleClear = () => {
    setInputJson("");
    setOutputJson("");
    setError(null);
    setParsedData(null);
    setHasProcessed(false);
    setStats({
      isValid: false,
      sizeBytes: 0,
      lineCount: 0,
      charCount: 0,
      keyCount: 0,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        setInputJson(result);
        setError(null);
        setHasProcessed(false);
      }
    };
    reader.readAsText(file);
  };

  const handleDownload = () => {
    if (!outputJson) return;
    const blob = new Blob([outputJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `revatools-formatted-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderTreeView = (data: any, keyName?: string, depth = 0): React.ReactNode => {
    const indentStyles = { paddingLeft: `${depth * 16}px` };

    if (data === null) {
      return (
        <div style={indentStyles} className="text-xs font-mono py-1">
          {keyName && <span className="text-slate-400 font-semibold">"{keyName}": </span>}
          <span className="text-rose-400 italic">null</span>
        </div>
      );
    }

    if (typeof data !== "object") {
      let colorClass = "text-emerald-600";
      if (typeof data === "number") colorClass = "text-amber-600";
      if (typeof data === "boolean") colorClass = "text-indigo-600";

      return (
        <div style={indentStyles} className="text-xs font-mono py-1">
          {keyName && <span className="text-indigo-900 font-semibold">"{keyName}": </span>}
          <span className={colorClass}>
            {typeof data === "string" ? `"${data}"` : String(data)}
          </span>
        </div>
      );
    }

    const isArray = Array.isArray(data);
    const keys = Object.keys(data);

    return (
      <div style={indentStyles} className="text-xs font-mono py-1">
        <div className="font-semibold text-slate-800">
          {keyName ? <span className="text-indigo-900">"{keyName}": </span> : ""}
          <span>{isArray ? "[" : "{"}</span>
          <span className="text-slate-400 font-normal text-[10px] ml-1">({keys.length} elements)</span>
        </div>
        <div className="border-l border-slate-200 ml-2 pl-3 my-0.5 space-y-0.5">
          {keys.map((k) => (
            <React.Fragment key={k}>
              {renderTreeView(data[k], isArray ? undefined : k, depth + 1)}
            </React.Fragment>
          ))}
        </div>
        <div className="text-slate-800 font-semibold">
          {isArray ? "]" : "}"}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-100/50 p-6 md:p-8" id="json-format-app">
      
      {/* Upper Option Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Code2 className="w-5 h-5 text-amber-500" />
          <span className="text-sm font-bold text-slate-800 tracking-tight">
            {ws.options}
          </span>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center space-x-1.5 text-xs text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 active:scale-98 px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-slate-500" />
            <span>{ws.uploadFile}</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".json,application/json"
            className="hidden"
          />

          <div className="h-5 w-[1px] bg-slate-200 hidden sm:block"></div>

          {/* Indentation Selector */}
          <div className="inline-flex rounded-xl border border-slate-200 p-0.5 bg-slate-50">
            {["2", "4", "tab"].map((size) => (
              <button
                key={size}
                onClick={() => setIndentSize(size as any)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  indentSize === size 
                    ? "bg-amber-500 text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {size === "tab" ? ws.tabs : size === "2" ? ws.spaces2 : ws.spaces4}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Code Input Field */}
      <div className="mb-6">
        <label className="block text-sm font-bold text-slate-800 mb-2">
          {ws.inputJson}:
        </label>
        <div className="relative">
          <textarea
            value={inputJson}
            onChange={(e) => {
              setInputJson(e.target.value);
              if (error) setError(null);
            }}
            placeholder='e.g., {"product": "RevaTools", "rating": 5, "active": true}'
            className="w-full h-64 p-4 font-mono text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/25 focus:border-amber-500 placeholder:text-slate-400 focus:bg-white transition-all resize-y shadow-inner select-text block"
            id="json-input-textarea"
          />
        </div>
      </div>

      {/* Main Execution Button Block */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-white hover:bg-slate-100 active:scale-98 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold rounded-xl text-xs sm:text-xs transition-all cursor-pointer flex items-center space-x-1.5 shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
            <span>{ws.reset}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleMinify}
            disabled={!inputJson.trim()}
            className="px-4.5 py-2.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 font-bold rounded-xl text-xs sm:text-xs transition-all cursor-pointer flex items-center space-x-1.5 border border-slate-200"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>{ws.minify}</span>
          </button>

          <button
            onClick={() => handleProcess(true)}
            disabled={!inputJson.trim()}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-md shadow-amber-500/15 disabled:opacity-50 transition-all cursor-pointer flex items-center space-x-2"
          >
            <Play className="w-3.5 h-3.5 fill-white text-white" />
            <span>{ws.format}</span>
          </button>
        </div>
      </div>

      {/* Collapsible/Revealing Output Area */}
      {hasProcessed && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="formatted-response-block">
          
          {error ? (
            /* Error alert panel */
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 text-rose-800">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-sm uppercase tracking-wider text-rose-800">{ws.invalidJson}</h4>
                  <p className="mt-1.5 text-xs text-rose-700 leading-relaxed font-mono">{error}</p>
                </div>
              </div>
            </div>
          ) : (
            /* Compliant Output results */
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                
                {/* Stats */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1 text-xs font-bold leading-none">
                    <CheckCircle className="w-3.5 h-3.5 mr-1" />
                    <span>{ws.validJson}</span>
                  </span>
                  <span className="text-xs text-slate-500 font-mono bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                    {ws.sizeBytes}: <strong className="text-slate-800">{(stats.sizeBytes / 1024).toFixed(3)} KB</strong>
                  </span>
                  <span className="text-xs text-slate-500 font-mono bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                    {ws.lines}: <strong className="text-slate-800">{stats.lineCount}</strong>
                  </span>
                  <span className="text-xs text-slate-500 font-mono bg-white px-2.5 py-1 rounded-lg border border-slate-200 hidden sm:inline-block">
                    {ws.keysCount}: <strong className="text-slate-800">{stats.keyCount}</strong>
                  </span>
                </div>

                {/* Tree View Toggle & Downloads */}
                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-white mr-2">
                    <button
                      onClick={() => setIsTreeView(false)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                        !isTreeView ? "bg-slate-100 text-slate-800" : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {ws.rawView}
                    </button>
                    <button
                      onClick={() => setIsTreeView(true)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                        isTreeView ? "bg-slate-100 text-slate-800" : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {ws.treeView}
                    </button>
                  </div>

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

              {/* Monospace structured view section */}
              <div className="relative border border-slate-200/90 rounded-2xl bg-slate-900 overflow-hidden shadow-inner p-5">
                <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700 pointer-events-none select-none">
                  {ws.outputJson}
                </div>
                
                <div className="max-h-[460px] overflow-auto">
                  {isTreeView && parsedData ? (
                    <div className="bg-white rounded-xl p-4 text-slate-800 border border-slate-100">
                      {renderTreeView(parsedData)}
                    </div>
                  ) : (
                    <pre className="text-amber-400 font-mono text-sm leading-relaxed whitespace-pre overflow-x-auto select-all">
                      {outputJson}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

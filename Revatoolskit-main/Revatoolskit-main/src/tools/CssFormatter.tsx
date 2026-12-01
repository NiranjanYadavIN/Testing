import React, { useState, useRef } from "react";
import { 
  Copy, 
  Check, 
  Trash2, 
  Download, 
  Upload, 
  CheckCircle,
  Minimize2,
  Sparkles,
  Play,
  ArrowRight,
  Code2,
  AlertCircle
} from "lucide-react";
import { useI18n } from "../i18n";

export default function CssFormatter() {
  const { ws, textSeo } = useI18n();
  const [inputCss, setInputCss] = useState("");
  const [outputCss, setOutputCss] = useState("");
  const [indentSize, setIndentSize] = useState<"2" | "4" | "tab">("2");
  const [error, setError] = useState<string | null>(null);
  const [hasProcessed, setHasProcessed] = useState(false);
  const [stats, setStats] = useState({
    originalSize: 0,
    formattedSize: 0,
    lineCount: 0,
    charCount: 0,
    compressionRatio: 0,
  });
  const [copied, setCopied] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const runBeautification = async () => {
    if (!inputCss.trim()) {
      setOutputCss("");
      setError(null);
      setHasProcessed(false);
      setStats({ originalSize: 0, formattedSize: 0, lineCount: 0, charCount: 0, compressionRatio: 0 });
      return;
    }

    try {
      setError(null);
      setHasProcessed(true);
      const prettier = await import("prettier/standalone");
      const postcssPlugin = await import("prettier/plugins/postcss");
      const formatted = await prettier.format(inputCss, {
        parser: "css",
        plugins: [postcssPlugin],
        tabWidth: indentSize === "tab" ? 2 : parseInt(indentSize, 10),
        useTabs: indentSize === "tab",
      });
      setOutputCss(formatted);
      const originalBytes = new Blob([inputCss]).size;
      const formattedBytes = new Blob([formatted]).size;
      setStats({
        originalSize: originalBytes,
        formattedSize: formattedBytes,
        lineCount: formatted.split("\n").length,
        charCount: formatted.length,
        compressionRatio: 0,
      });
    } catch (err: any) {
      setOutputCss("");
      setError(err.message || "Unable to parse or format this CSS input.");
      setHasProcessed(true);
    }
  };

  const handleMinify = async () => {
    if (!inputCss.trim()) return;
    try {
      setError(null);
      setHasProcessed(true);
      const csso = await import("csso") as any;
      const minifyCss = csso.minify || (csso.default && csso.default.minify);
      if (!minifyCss) throw new Error("CSS minifier is unavailable in this browser.");
      const result = minifyCss(inputCss, { restructure: true, comments: false });
      if (!result.css) throw new Error("The CSS minifier returned no output.");
      setOutputCss(result.css);
      const originalBytes = new Blob([inputCss]).size;
      const minifiedBytes = new Blob([result.css]).size;
      const savings = originalBytes > 0
        ? Math.max(0, Math.round(((originalBytes - minifiedBytes) / originalBytes) * 100))
        : 0;
      setStats({
        originalSize: originalBytes,
        formattedSize: minifiedBytes,
        lineCount: 1,
        charCount: result.css.length,
        compressionRatio: savings,
      });
    } catch (err: any) {
      setOutputCss("");
      setError("Failed to minify CSS: " + (err.message || "Invalid stylesheet."));
      setHasProcessed(true);
    }
  };

  const handleCopy = () => {
    if (!outputCss) return;
    navigator.clipboard.writeText(outputCss).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleClear = () => {
    setInputCss("");
    setOutputCss("");
    setError(null);
    setHasProcessed(false);
    setStats({
      originalSize: 0,
      formattedSize: 0,
      lineCount: 0,
      charCount: 0,
      compressionRatio: 0
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("CSS files must be 5 MB or smaller.");
      setHasProcessed(true);
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        setInputCss(result);
        setError(null);
        setHasProcessed(false);
      }
    };
    reader.onerror = () => {
      setError("The selected CSS file could not be read.");
      setHasProcessed(true);
    };
    reader.onabort = () => {
      setError("CSS file reading was cancelled.");
      setHasProcessed(true);
    };
    reader.readAsText(file);
  };

  const handleDownload = () => {
    if (!outputCss) return;
    const blob = new Blob([outputCss], { type: "text/css" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `revatools-style-${Date.now()}.css`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-100/50 p-6 md:p-8" id="css-formatter-app">
      
      {/* Upper Option controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100 font-sans">
        <div className="flex items-center space-x-2">
          <Code2 className="w-5 h-5 text-indigo-500" />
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
            accept=".css"
            className="hidden"
          />

          <div className="h-5 w-[1px] bg-slate-200 hidden sm:block"></div>

          {/* Indent Config Row */}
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

      {/* Main text area block */}
      <div className="mb-6">
        <label className="block text-sm font-bold text-slate-800 mb-2">
          {ws.pasteCode}
        </label>
        <textarea
          value={inputCss}
          onChange={(e) => {
            setInputCss(e.target.value);
            if (error) setError(null);
          }}
          placeholder="e.g., body{background-color:#fff;color:#000;}h1{font-size:24px;line-height:1.2}"
          className="w-full h-64 p-4 font-mono text-sm leading-relaxed text-slate-850 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 focus:bg-white placeholder:text-slate-400 transition-all resize-y shadow-inner select-all block"
          id="css-input-textarea"
        />
      </div>

      {/* Action Button Row */}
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
            disabled={!inputCss.trim()}
            className="px-4.5 py-2.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 font-bold rounded-xl text-xs sm:text-xs transition-all cursor-pointer flex items-center space-x-1.5 border border-slate-200"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>{ws.minify}</span>
          </button>

          <button
            onClick={runBeautification}
            disabled={!inputCss.trim()}
            className="px-6 py-2.5 bg-indigo-650 bg-amber-500 hover:bg-amber-600 active:scale-98 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-600/15 disabled:opacity-50 transition-all cursor-pointer flex items-center space-x-2"
          >
            <Play className="w-3.5 h-3.5 fill-white text-white" />
            <span>{ws.format}</span>
          </button>
        </div>
      </div>

      {/* Collapsible/Revealing results section on submit formatting */}
      {hasProcessed && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn font-sans" id="css-response-block">
          
          {error ? (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 text-rose-800">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-sm uppercase tracking-wider">{ws.invalidJson || "Invalid CSS"}</h4>
                  <p className="mt-1.5 text-xs text-rose-700 leading-relaxed font-mono">{error}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 font-sans">
              
              <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-250 border-emerald-200 rounded-full px-3 py-1 text-xs font-bold leading-none">
                    <CheckCircle className="w-3.5 h-3.5 mr-1" />
                    <span>{ws.outputResult}</span>
                  </span>
                  
                  <span className="text-xs text-slate-500 font-mono bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                    {ws.sizeBytes}: <strong className="text-slate-800">{(stats.formattedSize / 1024).toFixed(3)} KB</strong>
                  </span>
                  
                  <span className="text-xs text-slate-500 font-mono bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                    {ws.lines}: <strong className="text-slate-800">{stats.lineCount}</strong>
                  </span>

                  {stats.compressionRatio > 0 && (
                    <span className="text-xs text-emerald-700 font-mono bg-emerald-50/50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      {ws.compressionReport}: <strong className="text-emerald-800">+{stats.compressionRatio}%</strong>
                    </span>
                  )}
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

              {/* Text Output Block */}
              <div className="relative border border-slate-200/90 rounded-2xl bg-slate-900 overflow-hidden shadow-inner p-5">
                <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-705 border-slate-700 pointer-events-none select-none">
                  {ws.preview}
                </div>
                
                <div className="max-h-[460px] overflow-auto">
                  <pre className="text-amber-400 font-mono text-sm leading-relaxed whitespace-pre overflow-x-auto select-all">
                    {outputCss}
                  </pre>
                </div>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}

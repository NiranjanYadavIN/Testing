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
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

export default function HtmlFormatter() {
  const { ws, textSeo, lang, batch14, batch15 } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [inputHtml, setInputHtml] = useState("");
  const [outputHtml, setOutputHtml] = useState("");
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

  // Parse HTML with the browser's standards-based parser. Never normalize text nodes:
  // whitespace can be meaningful in <pre>, <textarea>, inline text, scripts and styles.
  const parseHtml = (source: string): { document: Document; isFullDocument: boolean } => {
    const isFullDocument = /<!doctype\s+html|<html[\s>]/i.test(source);
    const document = new DOMParser().parseFromString(source, "text/html");
    return { document, isFullDocument };
  };

  const serializeNode = (node: Node, depth: number, indent: string, pretty: boolean): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent || "";
    if (node.nodeType === Node.COMMENT_NODE) return `<!--${(node as Comment).data}-->`;
    if (node.nodeType === Node.DOCUMENT_TYPE_NODE) return "<!doctype html>";
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return Array.from(node.childNodes).map(child => serializeNode(child, depth, indent, pretty)).join("");
    }

    const element = node as Element;
    const tag = element.tagName;
    const normalizedTag = tag.toLowerCase();
    const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
    const openingHtml = (element.cloneNode(false) as Element).outerHTML;
    const closingTagStart = openingHtml.lastIndexOf("</");
    const closeTag = closingTagStart >= 0 ? openingHtml.slice(closingTagStart) : `</${tag}>`;
    const openTag = voidTags.has(normalizedTag) ? openingHtml : openingHtml.slice(0, openingHtml.lastIndexOf(closeTag));
    if (voidTags.has(normalizedTag)) return openTag;

    // Keep raw-text and whitespace-sensitive element contents unchanged.
    if (["pre", "textarea", "script", "style"].includes(normalizedTag)) {
      return `${openTag}${element.innerHTML}${closeTag}`;
    }

    const children = Array.from(element.childNodes);
    const canIndentChildren = pretty && children.length > 0 &&
      children.every(child => child.nodeType === Node.ELEMENT_NODE || child.nodeType === Node.COMMENT_NODE);
    const content = canIndentChildren
      ? "\n" + children.map(child => indent.repeat(depth + 1) + serializeNode(child, depth + 1, indent, pretty)).join("\n") + "\n" + indent.repeat(depth)
      : children.map(child => serializeNode(child, depth + 1, indent, pretty)).join("");

    return `${openTag}${content}${closeTag}`;
  };

  const serializeHtml = (source: string, indent: string, removeComments = false, pretty = true): string => {
    const { document, isFullDocument } = parseHtml(source);
    if (removeComments) {
      const walker = document.createTreeWalker(document, NodeFilter.SHOW_COMMENT);
      const comments: Comment[] = [];
      while (walker.nextNode()) comments.push(walker.currentNode as Comment);
      comments.forEach(comment => comment.parentNode?.removeChild(comment));
    }

    if (isFullDocument) {
      return Array.from(document.childNodes)
        .map(node => serializeNode(node, 0, indent, pretty))
        .join("\n");
    }

    return Array.from(document.body.childNodes)
      .map(node => serializeNode(node, 0, indent, pretty))
      .join("");
  };

  const beautifyHTML = (htmlStr: string, indentStyle: string): string =>
    serializeHtml(htmlStr, indentStyle);

  // Run formatting compilation
  const runBeautification = () => {
    if (!inputHtml.trim()) {
      setOutputHtml("");
      setError(null);
      setHasProcessed(false);
      setStats({ originalSize: 0, formattedSize: 0, lineCount: 0, charCount: 0, compressionRatio: 0 });
      return;
    }

    try {
      setError(null);
      setHasProcessed(true);

      let spaces = "";
      if (indentSize === "tab") {
        spaces = "\t";
      } else {
        spaces = " ".repeat(parseInt(indentSize));
      }

      const formatted = beautifyHTML(inputHtml, spaces);
      setOutputHtml(formatted);

      const lines = formatted.split("\n").length;
      const originalBytes = new Blob([inputHtml]).size;
      const formattedBytes = new Blob([formatted]).size;

      setStats({
        originalSize: originalBytes,
        formattedSize: formattedBytes,
        lineCount: lines,
        charCount: formatted.length,
        compressionRatio: 0
      });
    } catch (err: any) {
      setError(err.message || et.htmlFormatError || "An error occurred formatting the HTML code.");
      setHasProcessed(true);
    }
  };

  const handleMinify = () => {
    if (!inputHtml.trim()) return;
    try {
      setError(null);
      setHasProcessed(true);

      // Remove HTML comment nodes only. Regex whitespace cleanup can change visible text,
      // preformatted blocks, textarea values, and JavaScript/CSS string literals.
      const minified = serializeHtml(inputHtml, "", true, false);

      setOutputHtml(minified);

      const origBytes = new Blob([inputHtml]).size;
      const minBytes = new Blob([minified]).size;
      const savings = origBytes > 0 ? Math.max(0, Math.round(((origBytes - minBytes) / origBytes) * 100)) : 0;

      setStats({
        originalSize: origBytes,
        formattedSize: minBytes,
        lineCount: 1,
        charCount: minified.length,
        compressionRatio: savings
      });
    } catch (err: any) {
      setError((et.htmlMinifyError || "Failed to minify HTML markup: ") + (err.message || et.invalidHtml || "Invalid structure"));
      setHasProcessed(true);
    }
  };

  const handleCopy = () => {
    if (!outputHtml) return;
    navigator.clipboard.writeText(outputHtml).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleClear = () => {
    setInputHtml("");
    setOutputHtml("");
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

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        setInputHtml(result);
        setError(null);
        setHasProcessed(false);
      }
    };
    reader.readAsText(file);
  };

  const handleDownload = () => {
    if (!outputHtml) return;
    const blob = new Blob([outputHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `revatools-html-${Date.now()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-100/50 p-6 md:p-8" id="html-formatter-app">
      
      {/* Upper Options Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Code2 className="w-5 h-5 text-orange-500" />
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
            accept=".html,.xml,.xhtml,.svg"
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
          value={inputHtml}
          onChange={(e) => {
            setInputHtml(e.target.value);
            if (error) setError(null);
          }}
          placeholder={et.htmlInputPlaceholder || `e.g., <div class='hero'>\n  <h1>${batch14.helloWorld}</h1>\n  <p>${batch15.formatOrMinifyBlock}</p>\n</div>`}
          className="w-full h-64 p-4 font-mono text-sm leading-relaxed text-slate-850 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/25 focus:border-amber-500 focus:bg-white placeholder:text-slate-400 transition-all resize-y shadow-inner select-all block"
          id="html-input-textarea"
        />
      </div>

      {/* Action Button Segment below first input */}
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

        <div className="flex items-gap gap-3">
          <button
            onClick={handleMinify}
            disabled={!inputHtml.trim()}
            className="px-4.5 py-2.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 font-bold rounded-xl text-xs sm:text-xs transition-all cursor-pointer flex items-center space-x-1.5 border border-slate-200"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>{ws.minify}</span>
          </button>

          <button
            onClick={runBeautification}
            disabled={!inputHtml.trim()}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-md shadow-amber-500/15 disabled:opacity-50 transition-all cursor-pointer flex items-center space-x-2"
          >
            <Play className="w-3.5 h-3.5 fill-white text-white" />
            <span>{ws.format}</span>
          </button>
        </div>
      </div>

      {/* Formatted Output Segment appearing below on execution */}
      {hasProcessed && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="formatted-html-response-block">
          
          {error ? (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 text-rose-800">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-sm uppercase tracking-wider">{ws.invalidJson || "Invalid HTML"}</h4>
                  <p className="mt-1.5 text-xs text-rose-700 leading-relaxed font-mono">{error}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Output statistics and download controls row */}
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

              {/* Monospace Code window panel display */}
              <div className="relative border border-slate-200/90 rounded-2xl bg-slate-900 overflow-hidden shadow-inner p-5">
                <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700 pointer-events-none select-none">
                  {ws.preview}
                </div>
                
                <div className="max-h-[460px] overflow-auto">
                  <pre className="text-amber-400 font-mono text-sm leading-relaxed whitespace-pre overflow-x-auto select-all">
                    {outputHtml}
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

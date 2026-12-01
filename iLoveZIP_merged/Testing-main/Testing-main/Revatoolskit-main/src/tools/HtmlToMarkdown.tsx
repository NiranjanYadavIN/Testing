import React, { useState, useEffect, useRef } from "react";
import { Upload, Download, Copy, Check, RefreshCw, AlertCircle, FileCode } from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

export default function HtmlToMarkdown() {
  const { lang, batch3Data, batch13 } = useI18n();
  const mdT = getExtraToolTranslations(lang);
  const [htmlInput, setHtmlInput] = useState<string>(() => `<h1>${batch13.deepSpaceLaunch}</h1>
<p>Our telemetry logs are operational. Markups can be managed securely.</p>

<blockquote>
  "All structures are in orbit state."
</blockquote>

<ul>
  <li><strong>${batch13.trajectory}</strong>: Mars Gravity assist</li>
  <li><em>${batch13.hardware}</em>: Solar panel shell</li>
</ul>

<pre><code>const missionCode = "SL-45";</code></pre>`);

  const [markdownOutput, setMarkdownOutput] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [bulletStyle, setBulletStyle] = useState<string>("-");
  const [strongStyle, setStrongStyle] = useState<string>("**");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    convertHtmlToMarkdown();
  }, [htmlInput, bulletStyle, strongStyle]);

  const convertHtmlToMarkdown = () => {
    if (!htmlInput.trim()) {
      setMarkdownOutput("");
      return;
    }

    try {
      setError(null);
      
      let md = htmlInput;

      // Strip doctype, html, body headers if they exist
      md = md.replace(/<!DOCTYPE[^>]*>/gi, "");
      md = md.replace(/<html[^>]*>([\s\S]*?)<\/html>/gi, "$1");
      md = md.replace(/<head[^>]*>([\s\S]*?)<\/head>/gi, "");
      md = md.replace(/<body[^>]*>([\s\S]*?)<\/body>/gi, "$1");

      // Replace headings
      md = md.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n");
      md = md.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n");
      md = md.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n");
      md = md.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, "\n#### $1\n");
      md = md.replace(/<h5[^>]*>([\s\S]*?)<\/h5>/gi, "\n##### $1\n");
      md = md.replace(/<h6[^>]*>([\s\S]*?)<\/h6>/gi, "\n###### $1\n");

      // Pre & Code blocks
      md = md.replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, "\n```\n$1\n```\n");
      md = md.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, "`$1`");

      // Blockquotes
      md = md.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (match, content) => {
        const cleaned = content.trim().split("\n").map((line: string) => `> ${line.trim()}`).join("\n");
        return `\n${cleaned}\n`;
      });

      // Unordered lists
      md = md.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, "$1\n");
      // Ordered lists
      md = md.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, "$1\n");

      // List Items (extract clean lists first)
      md = md.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, `${bulletStyle} $1\n`);

      // Bold & Strong
      const sRepl = `${strongStyle}$1${strongStyle}`;
      md = md.replace(/<(strong|b)[^>]*>([\s\S]*?)<\/(strong|b)>/gi, sRepl);

      // Italics & Em
      md = md.replace(/<(em|i)[^>]*>([\s\S]*?)<\/(em|i)>/gi, "*$2*");

      // Anchors (links)
      md = md.replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)");

      // Images
      md = md.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*>/gi, "![$2]($1)");
      md = md.replace(/<img[^>]*alt="([^"]*)"[^>]*src="([^"]*)"[^>]*>/gi, "![$1]($2)");

      // Paragraphs
      md = md.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, "\n$1\n");

      // Line breaks
      md = md.replace(/<br[^>]*>/gi, "\n");

      // Strip other remaining elements tag wrapper smoothly
      md = md.replace(/<[^>]+>/g, "");

      // Normalize multiple carriage lines
      md = md.replace(/\n{3,}/g, "\n\n").trim();

      setMarkdownOutput(md);

    } catch (err: any) {
      setError(err.message || "Failed to convert HTML string");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(markdownOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([markdownOutput], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "compiled_markup.md";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleHtmlInputChange = (value: string) => {
    if (value.length > 50000) {
      setError("HTML input is limited to 50,000 characters.");
      return;
    }
    setError(null);
    setHtmlInput(value);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("HTML files must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result;
      if (typeof text !== "string") {
        setError("The selected file could not be read as text.");
      } else if (text.length > 50000) {
        setError("HTML input is limited to 50,000 characters.");
      } else {
        setError(null);
        setHtmlInput(text);
      }
      e.target.value = "";
    };
    reader.onerror = () => {
      setError("The selected HTML file could not be read.");
      e.target.value = "";
    };
    reader.onabort = () => {
      setError("HTML file reading was cancelled.");
      e.target.value = "";
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="html-to-markdown-app">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start text-red-700" id="error-alert">
          <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Settings Box */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">{mdT.exportPreferences || batch3Data.exportPreferences}</span>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">{mdT.bulletStyle || batch3Data.bulletStyle}</label>
                <select
                  value={bulletStyle}
                  onChange={(e) => setBulletStyle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-medium"
                >
                  <option value="-">Hyphen (-)</option>
                  <option value="*">Asterisk (*)</option>
                  <option value="+">Plus (+)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">{mdT.strongTagHighlight || batch3Data.strongTagHighlight}</label>
                <select
                  value={strongStyle}
                  onChange={(e) => setStrongStyle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-medium"
                >
                  <option value="**">{mdT.doubleAsterisk || batch3Data.doubleAsterisk}</option>
                  <option value="__">{mdT.doubleUnderline || batch3Data.doubleUnderline}</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={convertHtmlToMarkdown}
                  className="w-full bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white py-3 rounded-xl font-bold transition-all text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  {mdT.decompileHtml || batch3Data.decompileHtml}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">{mdT.devNoteTitle}</span>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              {mdT.devNote || batch3Data.htmlDevNote}
            </p>
          </div>
        </div>

        {/* Content columns */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{mdT.pasteHtmlMarkup || batch3Data.pasteHtmlMarkup}</span>
              <div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {mdT.loadHtmlFile || batch3Data.loadHtmlFile}
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".html,.htm,.txt"
                  className="hidden"
                />
              </div>
            </div>

            <textarea
              value={htmlInput}
              onChange={(e) => {
                setHtmlInput(e.target.value);
                setError(null);
              }}
              className="w-full h-52 p-4 font-mono text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:focus:ring-amber-500 text-slate-800 placeholder-slate-400 resize-y"
              placeholder="<p>Some markup here...</p>"
            />
          </div>

          {markdownOutput && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm animate-fade-in animate-duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{mdT.cleanMarkdownOutput || batch3Data.cleanMarkdownOutput}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" />
                        <span>{mdT.copiedMarkdown || batch3Data.copiedMarkdown}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{mdT.copyCode || batch3Data.copyCode}</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold rounded-lg transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {mdT.downloadMarkdown || batch3Data.downloadMarkdown}
                  </button>
                </div>
              </div>

              <div className="bg-slate-900 rounded-xl p-4 max-h-80 overflow-y-auto border border-slate-800">
                <pre className="font-mono text-xs text-amber-200/90 whitespace-pre-wrap leading-relaxed">{markdownOutput}</pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

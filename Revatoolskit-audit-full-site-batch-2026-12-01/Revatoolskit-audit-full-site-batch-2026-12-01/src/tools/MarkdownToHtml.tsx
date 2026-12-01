import React, { useState, useEffect, useRef } from "react";
import { Upload, Download, Copy, Check, RefreshCw, AlertCircle, FileCode, Sparkles } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function MarkdownToHtml() {
  const { batch3Data, batch9 } = useI18n();
  const [markdown, setMarkdown] = useState<string>(`# DeepSpace Explorers

Welcome to the autonomous deepspace catalog.

- **Status**: Live Active Orbit
- **Launch System**: Space Launch SLS Block II
- **Destination**: Asteroid Psyche 16

\`\`\`json
{
  "mission": "DeepSpace Voyager",
  "trajectory": "Jupiter Gravity Assist",
  "hardware": ["X-band Transponder", "Holographic Sensor Shell"]
}
\`\`\`

> "Somewhere, something incredible is waiting to be known."
> — Carl Sagan`);

  const [htmlOutput, setHtmlOutput] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [minify, setMinify] = useState<boolean>(false);
  const [xhtmlCompact, setXhtmlCompact] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    convertMarkdown();
  }, [markdown, minify, xhtmlCompact]);

  const convertMarkdown = () => {
    if (markdown.length > 50000) {
      setError("Markdown input is limited to 50,000 characters.");
      setHtmlOutput("");
      return;
    }
    if (!markdown.trim()) {
      setHtmlOutput("");
      return;
    }

    try {
      setError(null);
      let html = markdown
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

      // Blockquotes
      html = html.replace(/^\s*>\s+(.+)$/gm, "<blockquote>$1</blockquote>");

      // Code Blocks
      html = html.replace(/```(\w*)\r?\n([\s\S]*?)```/gm, (match, lang, code) => {
        const codeContent = code.replace(/^\r?\n|\r?\n$/g, "");
        const className = lang ? ` class="language-${lang}"` : "";
        return `<pre><code${className}>${codeContent}</code></pre>`;
      });

      // Inline Code
      html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

      // Headings
      html = html.replace(/^#\s+(.+)$/gm, "<h1>$1</h1>");
      html = html.replace(/^##\s+(.+)$/gm, "<h2>$1</h2>");
      html = html.replace(/^###\s+(.+)$/gm, "<h3>$1</h3>");
      html = html.replace(/^####\s+(.+)$/gm, "<h4>$1</h4>");
      html = html.replace(/^#####\s+(.+)$/gm, "<h5>$1</h5>");
      html = html.replace(/^######\s+(.+)$/gm, "<h6>$1</h6>");

      // Unordered lists
      html = html.replace(/^\s*[-\*+]\s+(.+)$/gm, "<li>$1</li>");
      html = html.replace(/(<li>.*<\/li>)/gs, "<ul>$1</ul>");
      html = html.replace(/<\/ul>\s*<ul>/g, "");

      // Ordered lists
      html = html.replace(/^\s*\d+\.\s+(.+)$/gm, "<ol-item>$1</ol-item>");
      html = html.replace(/(<ol-item>.*<\/ol-item>)/gs, "<ol>$1</ol>");
      html = html.replace(/<\/ol-item>/g, "</li>").replace(/<ol-item>/g, "<li>");
      html = html.replace(/<\/ol>\s*<ol>/g, "");

      // Bold & Italics
      html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");

      // BR or HR
      const hrTag = xhtmlCompact ? "<hr />" : "<hr>";
      html = html.replace(/^\s*[-*_]{3,}\s*$/gm, hrTag);

      // Paragraph wrapper
      const BlockLevelTags = /^(?!<(h[1-6]|ul|ol|li|blockquote|pre|table|hr|code)).+$/gm;
      html = html.replace(BlockLevelTags, "<p>$&</p>");

      if (minify) {
        const preservedBlocks: string[] = [];
        const preservedTokens: string[] = [];
        html = html.replace(/<pre[\s\S]*?<\/pre>/g, (block) => {
          const token = `__REVA_PRESERVED_CODE_BLOCK_${crypto.randomUUID()}__`;
          preservedBlocks.push(block);
          preservedTokens.push(token);
          return token;
        });
        html = html.replace(/\s+/g, " ").replace(/>\s+</g, "><").trim();
        preservedBlocks.forEach((block, index) => {
          html = html.replace(preservedTokens[index], block);
        });
      }

      setHtmlOutput(html);

    } catch (err: any) {
      setError(err.message || "Compilation failed");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(htmlOutput);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy HTML. Check clipboard permissions and try again.");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([htmlOutput], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "compiled_markup.html";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleMarkdownChange = (value: string) => {
    if (value.length > 50000) {
      setError("Markdown input is limited to 50,000 characters.");
      return;
    }
    setError(null);
    setMarkdown(value);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Markdown files must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result;
      if (typeof text !== "string") {
        setError("The selected file could not be read as text.");
      } else if (text.length > 50000) {
        setError("Markdown input is limited to 50,000 characters.");
      } else {
        setError(null);
        setMarkdown(text);
      }
      e.target.value = "";
    };
    reader.onerror = () => {
      setError("The selected Markdown file could not be read.");
      e.target.value = "";
    };
    reader.onabort = () => {
      setError("Markdown file reading was cancelled.");
      e.target.value = "";
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="markdown-to-html-app">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start text-red-700" id="error-alert">
          <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Configurations column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">{batch3Data.markupSettings}</span>
            
            <div className="space-y-3.5">
              <label className="flex items-center space-x-3 text-slate-700 font-medium text-sm cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={minify}
                  onChange={(e) => setMinify(e.target.checked)}
                  className="w-4.5 h-4.5 rounded text-amber-600 border-slate-300 focus:ring-amber-500 transition-all cursor-pointer"
                />
                <span>{batch3Data.minifyHtml}</span>
              </label>

              <label className="flex items-center space-x-3 text-slate-700 font-medium text-sm cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={xhtmlCompact}
                  onChange={(e) => setXhtmlCompact(e.target.checked)}
                  className="w-4.5 h-4.5 rounded text-amber-600 border-slate-300 focus:ring-amber-500 transition-all cursor-pointer"
                />
                <span>{batch3Data.xhtmlStrict}</span>
              </label>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={convertMarkdown}
                  className="w-full bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white py-3 rounded-xl font-bold transition-all text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  {batch3Data.compileMarkup}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">{batch9.devNoteLabel}</span>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              {batch3Data.markdownDevNote}
            </p>
          </div>
        </div>

        {/* Workspace columns */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch3Data.pasteMarkdownDoc}</span>
              <div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {batch3Data.loadMdFile}
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".md,.txt"
                  className="hidden"
                />
              </div>
            </div>

            <textarea
              value={markdown}
              onChange={(e) => handleMarkdownChange(e.target.value)}
              className="w-full h-52 p-4 font-mono text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800 placeholder-slate-400 resize-y"
              placeholder={batch9.headingPlaceholder}
            />
          </div>

          {htmlOutput && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm animate-fade-in animate-duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch3Data.compiledHtmlDoc}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" />
                        <span>{batch3Data.copiedHtml}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{batch3Data.copyCode}</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold rounded-lg transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {batch3Data.downloadHtml}
                  </button>
                </div>
              </div>

              <div className="bg-slate-900 rounded-xl p-4 max-h-80 overflow-y-auto border border-slate-800">
                <pre className="font-mono text-xs text-amber-200/90 whitespace-pre-wrap leading-relaxed">{htmlOutput}</pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import createDOMPurify from "dompurify";
import { Eye, Code, Copy, Check, Sparkles, BookOpen, Layers } from "lucide-react";
import { useI18n } from "../i18n";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

const TEMPLATES: Record<string, string> = {
  readme: `# 🪐 Space Voyager README

An off-grid documentation standard for astronautical software systems. Done locally.

## Core Pillars
1. **Lightweight Parsing**: Highly performant and secure.
2. **Offline Resilience**: Runs completely inside browser storage without API calls.

### Mission Checklist
- [x] Configure solar panels
- [ ] Initialize telemetry streams
- [ ] Deploy robotic arms

\`\`\`javascript
function calculateOrbit() {
  const G = 6.6743e-11;
  console.log("Orbit calculated successfully! 🛸");
}
calculateOrbit();
\`\`\`

| System ID | Module Name | Fuel Status | Diagnostics |
| :--- | :--- | :--- | :--- |
| SL-42 | Propulsion | 89% | Nominal |
| SL-45 | Navigation | 94% | Syncing |
`,
  blog: `# Rhythms of Minimalist Writing

First-person text editing without server latency is elevating creative work. Writing in classical Markdown makes standard formatting effortless.

## 1. Why Local-First Tools?
By processing data locally inside the client runtime, users get a lightning-fast experience without risking privacy or security on foreign servers.

> "The details are not the details. They make the design."
> — *Charles Eames*

*No subscription fees. No tracking cookies. Simple, clean, robust.*
`,
  table: `# Financial Projections & Milestones

A simple layout of financial statistics and system properties.

### Quick Objectives
- [x] Q1 Revenue Projections Compiled
- [ ] Compound Interest Matrices
- [ ] Audit Tax Deductions

| Investment Profile | Expected Return | Risk Tier | Launch Status |
| :--- | :--- | :--- | :--- |
| Profile Alpha | 12.5% p.a. | Medium | Active |
| Profile Beta | 18.2% p.a. | High | Pending Review |
| Profile Gamma | 6.8% p.a. | Low | Active |
`
};

export default function MarkdownPreviewer() {
  const { ws, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [markdown, setMarkdown] = useState<string>("");
  const [lastRenderedMarkdown, setLastRenderedMarkdown] = useState<string>("");

  const [htmlOutput, setHtmlOutput] = useState<string>("");
  const [safeHtmlOutput, setSafeHtmlOutput] = useState<string>("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"split" | "editor" | "preview" | "html">("split");
  const [copied, setCopied] = useState<boolean>(false);

  const handleRender = () => {
    setHtmlOutput(parseMarkdown(markdown));
    setLastRenderedMarkdown(markdown);
  };

  useEffect(() => {
    setHtmlOutput(parseMarkdown(""));
    setLastRenderedMarkdown("");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const purifier = createDOMPurify(window);
    setSafeHtmlOutput(purifier.sanitize(htmlOutput, {
      USE_PROFILES: { html: true },
      FORBID_TAGS: ["script", "iframe", "object", "embed", "form", "input", "button"],
      FORBID_ATTR: ["srcdoc"],
    }));
  }, [htmlOutput]);

  const handleMarkdownChange = (value: string) => {
    if (value.length > 50000) {
      setInputError("Markdown input is limited to 50,000 characters.");
      return;
    }
    setInputError(null);
    setMarkdown(value);
  };

  const parseMarkdown = (raw: string): string => {
    let html = raw
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Blockquotes
    html = html.replace(/^\s*>\s+(.+)$/gm, "<blockquote>$1</blockquote>");

    // Code Blocks (nested inside ```)
    html = html.replace(/```(\w*)\r?\n([\s\S]*?)```/gm, (_match, lang, code) => {
      return `<pre><code class="language-${lang || "text"}">${code.trim()}</code></pre>`;
    });

    // Inline Code
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

    // Headings (H1 to H6)
    html = html.replace(/^#\s+(.+)$/gm, "<h1>$1</h1>");
    html = html.replace(/^##\s+(.+)$/gm, "<h2>$1</h2>");
    html = html.replace(/^###\s+(.+)$/gm, "<h3>$1</h3>");
    html = html.replace(/^####\s+(.+)$/gm, "<h4>$1</h4>");
    html = html.replace(/^#####\s+(.+)$/gm, "<h5>$1</h5>");
    html = html.replace(/^######\s+(.+)$/gm, "<h6>$1</h6>");

    // Checkboxes
    html = html.replace(/\[x\]\s+(.+)/gi, '<label class="flex items-center gap-2 mt-1"><input type="checkbox" checked disabled class="accent-amber-500 rounded" /> <span class="line-through text-slate-400">$1</span></label>');
    html = html.replace(/\[\s\]\s+(.+)/gi, '<label class="flex items-center gap-2 mt-1"><input type="checkbox" disabled class="rounded" /> <span>$1</span></label>');

    // Unordered list
    html = html.replace(/^\s*[-\*+]\s+(.+)$/gm, "<li>$1</li>");
    html = html.replace(/(<li>.*<\/li>)/gs, "<ul>$1</ul>");
    html = html.replace(/<\/ul>\s*<ul>/g, "");

    // Ordered lists
    html = html.replace(/^\s*\d+\.\s+(.+)$/gm, "<ol-item>$1</ol-item>");
    html = html.replace(/(<ol-item>.*<\/ol-item>)/gs, "<ol>$1</ol>");
    html = html.replace(/<\/ol-item>/g, "</li>").replace(/<ol-item>/g, "<li>");
    html = html.replace(/<\/ol>\s*<ol>/g, "");

    // Tables parsing
    const lines = html.split("\n");
    let inTable = false;
    let tableRows: string[] = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith("|") && line.endsWith("|")) {
        if (!inTable) {
          inTable = true;
          tableRows = [];
        }
        
        if (line.match(/^[|:\s-]+$/)) {
          continue;
        }

        const cells = line.split("|").slice(1, -1).map(c => c.trim());
        const isHeader = tableRows.length === 0;
        const cellTag = isHeader ? "th" : "td";
        
        const rowHtml = `<tr>${cells.map(cell => `<${cellTag}>${cell}</${cellTag}>`).join("")}</tr>`;
        tableRows.push(rowHtml);
        
        lines[i] = "";
      } else {
        if (inTable) {
          lines[i - 1] = `<table>${tableRows.join("")}</table>`;
          inTable = false;
        }
      }
    }
    html = lines.filter(l => l !== "").join("\n");

    // Bold & Italics
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");

    // Horizontal Rule
    html = html.replace(/^\s*[-*_]{3,}\s*$/gm, "<hr />");

    // Paragraph splits
    const ParagraphBlockRegex = /^(?!<(h[1-6]|ul|ol|li|blockquote|pre|table|hr)).+$/gm;
    html = html.replace(ParagraphBlockRegex, "<p>$&</p>");

    return html;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(htmlOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="markdown-previewer-app">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setViewMode("split")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              viewMode === "split" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {ws.splitView || "Split View"}
          </button>
          <button
            onClick={() => setViewMode("editor")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              viewMode === "editor" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            {ws.editorOnly || "Editor Only"}
          </button>
          <button
            onClick={() => setViewMode("preview")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              viewMode === "preview" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            {ws.livePreview || "Live Preview"}
          </button>
          <button
            onClick={() => setViewMode("html")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              viewMode === "html" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            {ws.htmlStream || "HTML Stream"}
          </button>
        </div>

        {viewMode === "html" && (
          <button
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-400" />
                <span>{ws.copied || "Copied Output!"}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{ws.copyHtml || "Copy Raw HTML"}</span>
              </>
            )}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor panel */}
        {(viewMode === "split" || viewMode === "editor") && (
          <div className={`${viewMode === "split" ? "lg:col-span-6" : "lg:col-span-12"} space-y-2`}>
            <div className="flex flex-wrap items-center justify-between gap-2 min-h-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  {ws.inputText || "INPUT TEXT"} (Markdown)
                </span>
                <span className="text-slate-300 text-[10px]">|</span>
                <span className="text-[10px] font-medium text-slate-400">{ws.options || "Templates"}:</span>
                <button
                  onClick={() => {
                    setInputError(null);
                    setMarkdown(TEMPLATES.readme);
                    setHtmlOutput(parseMarkdown(TEMPLATES.readme));
                    setLastRenderedMarkdown(TEMPLATES.readme);
                  }}
                  className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-100/50 rounded transition-all cursor-pointer"
                >
                  README
                </button>
                <button
                  onClick={() => {
                    setMarkdown(TEMPLATES.blog);
                    setHtmlOutput(parseMarkdown(TEMPLATES.blog));
                    setLastRenderedMarkdown(TEMPLATES.blog);
                  }}
                  className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-100/50 rounded transition-all cursor-pointer"
                >
                  Blog Post
                </button>
                <button
                  onClick={() => {
                    setMarkdown(TEMPLATES.table);
                    setHtmlOutput(parseMarkdown(TEMPLATES.table));
                    setLastRenderedMarkdown(TEMPLATES.table);
                  }}
                  className="px-2 py-0.5 text-[10px] font-semibold bg-pink-50 text-pink-600 border border-pink-100 hover:bg-pink-100/50 rounded transition-all cursor-pointer"
                >
                  Projections
                </button>
              </div>
              {markdown && (
                <button
                  onClick={() => {
                    setInputError(null);
                    setMarkdown("");
                    setHtmlOutput(parseMarkdown(""));
                    setLastRenderedMarkdown("");
                  }}
                  className="px-2 py-0.5 border border-red-200 hover:border-red-300 text-red-500 hover:bg-red-100/10 rounded-lg text-[10px] font-mono transition-all font-bold uppercase tracking-wider cursor-pointer"
                >
                  {ws.clear || "Clear"}
                </button>
              )}
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-[600px]">
              <textarea
                value={markdown}
                onChange={(e) => handleMarkdownChange(e.target.value)}
                className="w-full flex-grow p-5 font-mono text-xs text-slate-800 focus:outline-none focus:ring-0 bg-transparent resize-none leading-relaxed"
                placeholder={et.writeMarkdownPlaceholder}
              />
              {inputError && <p className="px-4 py-2 text-xs text-rose-600">{inputError}</p>}
              <div className="bg-slate-50 border-t border-slate-100 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[11px] font-medium text-slate-400 font-mono">
                <div className="flex items-center gap-4">
                  <span>{markdown.length} {ws.characters || "Characters"}</span>
                  <span>{markdown.trim() === "" ? 0 : markdown.split(/\s+/).filter(Boolean).length} {ws.words || "Words"}</span>
                  {markdown !== lastRenderedMarkdown && (
                    <span className="inline-flex items-center gap-1.5 text-[9px] text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider border border-amber-200/55">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                      {ws.pendingRender || "Pending Render"}
                    </span>
                  )}
                </div>
                <button
                  onClick={handleRender}
                  className={`px-4.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 shadow-sm active:scale-95 cursor-pointer flex items-center gap-2 ${
                    markdown !== lastRenderedMarkdown
                      ? "bg-amber-500 hover:bg-amber-600 text-slate-950 border border-amber-600 shadow-md shadow-amber-500/10 scale-[1.02]"
                      : "bg-slate-200 hover:bg-slate-300 text-slate-600 border border-slate-300/40"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {ws.renderCanvas || "Render Canvas"} 🚀
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Live Preview panel */}
        {(viewMode === "split" || viewMode === "preview") && (
          <div className={`${viewMode === "split" ? "lg:col-span-6" : "lg:col-span-12"} space-y-2`}>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              {ws.livePreview || "Rendered Visual Canvas"}
            </span>
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 overflow-y-auto h-[600px] prose prose-slate max-w-none prose-headings:text-slate-900 prose-p:text-slate-600 prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-amber-600 prose-pre:bg-slate-900 prose-pre:text-slate-100 prose-blockquote:border-l-4 prose-blockquote:border-amber-400 prose-blockquote:pl-4 prose-blockquote:italic select-text" id="markdown-visual-canvas">
              {safeHtmlOutput ? (
                <div className="space-y-4 markdown-rendered" dangerouslySetInnerHTML={{ __html: safeHtmlOutput }} />
              ) : (
                <p className="text-slate-400 italic font-medium">{et.writeMarkdownToView}</p>
              )}
              <style>{`
                .markdown-rendered h1 { font-size: 2rem; font-weight: 800; border-bottom: 2px solid #f1f5f9; padding-bottom: 0.5rem; margin-top: 1.5rem; margin-bottom: 1rem; color: #0f172a; }
                .markdown-rendered h2 { font-size: 1.5rem; font-weight: 700; margin-top: 1.5rem; margin-bottom: 0.75rem; color: #1e293b; }
                .markdown-rendered h3 { font-size: 1.25rem; font-weight: 600; margin-top: 1.25rem; margin-bottom: 0.5rem; color: #334155; }
                .markdown-rendered p { line-height: 1.625; color: #475569; margin-bottom: 1rem; }
                .markdown-rendered strong { font-weight: 700; color: #0f172a; }
                .markdown-rendered em { font-style: italic; color: #1e293b; }
                .markdown-rendered code { font-family: monospace; font-size: 0.85em; background: #e2e8f0; padding: 0.2rem 0.4rem; border-radius: 4px; color: #b45309; }
                .markdown-rendered pre { background: #0f172a; color: #e2e8f0; padding: 1rem; border-radius: 8px; overflow-x: auto; margin-bottom: 1rem; }
                .markdown-rendered pre code { background: none; color: inherit; padding: 0; }
                .markdown-rendered blockquote { border-left: 4px solid #f59e0b; padding-left: 1rem; font-style: italic; color: #475569; margin: 1rem 0; background: #fef3c733; padding-top: 0.25rem; padding-bottom: 0.25rem; }
                .markdown-rendered ul { list-style-type: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
                .markdown-rendered ol { list-style-type: decimal; padding-left: 1.5rem; margin-bottom: 1rem; }
                .markdown-rendered li { margin-bottom: 0.25rem; color: #475569; }
                .markdown-rendered hr { border: 0; border-top: 1.5px solid #cbd5e1; margin: 1.5rem 0; }
                .markdown-rendered table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; }
                .markdown-rendered th { background: #f8fafc; border: 1px solid #e2e8f0; padding: 0.5rem 0.75rem; text-align: left; font-weight: 600; font-size: 0.875rem; }
                .markdown-rendered td { border: 1px solid #e2e8f0; padding: 0.5rem 0.75rem; font-size: 0.875rem; color: #334155; }
                .markdown-rendered label { cursor: pointer; display: flex; align-items: center; gap: 0.5rem; }
              `}</style>
            </div>
          </div>
        )}

        {/* Raw HTML stream panel */}
        {viewMode === "html" && (
          <div className="lg:col-span-12 space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              {ws.outputText || "Raw HTML Document Structure"}
            </span>
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 shadow-inner overflow-auto h-[600px] font-mono text-xs text-amber-200 leading-relaxed whitespace-pre" id="html-stream-debugger">
              {htmlOutput}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { Copy, Trash2, Check, RefreshCw, Type, HelpCircle, ArrowDown } from "lucide-react";
import { useI18n } from "../i18n";

export default function CaseConverter() {
  const { textSeo, ws } = useI18n();
  const [text, setText] = useState<string>("");
  const [copiedMode, setCopiedMode] = useState<string | null>(null);

  const handleCopy = (convertedText: string, mode: string) => {
    if (!convertedText) return;
    navigator.clipboard.writeText(convertedText);
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 1800);
  };

  // Convertors strings generators
  const getUppercase = () => text.toUpperCase();
  const getLowercase = () => text.toLowerCase();
  
  const getTitleCase = () => {
    return text
      .toLowerCase()
      .split(/(\s+)/)
      .map(part => {
        if (part.trim().length === 0) return part;
        return part.charAt(0).toUpperCase() + part.slice(1);
      })
      .join("");
  };

  const getCamelCase = () => {
    const words = text
      .toLowerCase()
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .split(/\s+/)
      .filter(w => w.length > 0);

    if (words.length === 0) return "";
    return words[0] + words.slice(1).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join("");
  };

  const getKebabCase = () => {
    return text
      .toLowerCase()
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .trim()
      .split(/\s+/)
      .filter(w => w.length > 0)
      .join("-");
  };

  const getSnakeCase = () => {
    return text
      .toLowerCase()
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .trim()
      .split(/\s+/)
      .filter(w => w.length > 0)
      .join("_");
  };

  const getSentenceCase = () => {
    if (!text) return "";
    // Sentences splitter
    return text
      .toLowerCase()
      .replace(/(^\s*|[.!?]\s+)([a-z])/g, (match, separator, char) => separator + char.toUpperCase());
  };

  const loadSample = () => {
    setText("The DYNAMIC universe of CSS can be converted safely using client-side JavaScript. Tweak individual cases of words smoothly!");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="case-converter-tool">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-6">
        
        {/* Input Scope */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
              {textSeo.inputTextWords}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={loadSample}
                className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-650 hover:text-slate-850 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                id="case-sample-btn"
              >
                {textSeo.sampleText}
              </button>
              <button
                onClick={() => setText("")}
                className="px-3 py-1.5 bg-red-50 hover:bg-red-100 border border-red-100 text-red-650 hover:text-red-850 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                id="case-clear-btn"
              >
                {textSeo.clear}
              </button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={textSeo.typeOrPastePlaceholder}
            className="w-full h-36 bg-slate-50/50 border border-slate-200 rounded-xl p-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm md:text-base leading-relaxed resize-none font-sans"
            id="case-input-textarea"
          />
        </div>

        {/* Results grid list */}
        <div className="space-y-4">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
            {textSeo.transformedFormatsLive}
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* UPPERCASE */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col justify-between transition-colors hover:border-slate-350">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">{textSeo.uppercase}</span>
                <button
                  onClick={() => handleCopy(getUppercase(), "UPPERCASE")}
                  disabled={!text}
                  className="p-1 text-slate-500 hover:text-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Copy UPPERCASE"
                  id="btn-copy-uppercase"
                >
                  {copiedMode === "UPPERCASE" ? <span className="text-[10px] text-green-500 font-bold">{textSeo.copied}</span> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-sm font-semibold text-slate-800 break-all select-all min-h-[22px] font-mono leading-relaxed uppercase">
                {getUppercase() || <span className="text-slate-300 font-sans italic font-normal">{textSeo.waitingForInput}</span>}
              </div>
            </div>

            {/* lowercase */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col justify-between transition-colors hover:border-slate-350">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">{textSeo.lowercase}</span>
                <button
                  onClick={() => handleCopy(getLowercase(), "lowercase")}
                  disabled={!text}
                  className="p-1 text-slate-500 hover:text-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Copy lowercase"
                  id="btn-copy-lowercase"
                >
                  {copiedMode === "lowercase" ? <span className="text-[10px] text-green-500 font-bold">{textSeo.copied}</span> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-sm font-semibold text-slate-800 break-all select-all min-h-[22px] font-mono leading-relaxed lowercase">
                {getLowercase() || <span className="text-slate-300 font-sans italic font-normal">{textSeo.waitingForInput}</span>}
              </div>
            </div>

            {/* Title Case */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col justify-between transition-colors hover:border-slate-350">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">{textSeo.titleCase}</span>
                <button
                  onClick={() => handleCopy(getTitleCase(), "Title Case")}
                  disabled={!text}
                  className="p-1 text-slate-500 hover:text-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Copy Title Case"
                  id="btn-copy-title"
                >
                  {copiedMode === "Title Case" ? <span className="text-[10px] text-green-500 font-bold">{textSeo.copied}</span> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-sm font-semibold text-slate-800 break-all select-all min-h-[22px] font-mono leading-relaxed">
                {getTitleCase() || <span className="text-slate-300 font-sans italic font-normal">{textSeo.waitingForInput}</span>}
              </div>
            </div>

            {/* Sentence Case */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col justify-between transition-colors hover:border-slate-350">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">{textSeo.sentenceCase}</span>
                <button
                  onClick={() => handleCopy(getSentenceCase(), "Sentence Case")}
                  disabled={!text}
                  className="p-1 text-slate-500 hover:text-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Copy Sentence Case"
                  id="btn-copy-sentence"
                >
                  {copiedMode === "Sentence Case" ? <span className="text-[10px] text-green-500 font-bold">{textSeo.copied}</span> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-sm font-semibold text-slate-800 break-all select-all min-h-[22px] font-mono leading-relaxed">
                {getSentenceCase() || <span className="text-slate-300 font-sans italic font-normal">{textSeo.waitingForInput}</span>}
              </div>
            </div>

            {/* camelCase */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col justify-between transition-colors hover:border-slate-350">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">{textSeo.camelCase}</span>
                <button
                  onClick={() => handleCopy(getCamelCase(), "camelCase")}
                  disabled={!text}
                  className="p-1 text-slate-500 hover:text-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Copy camelCase"
                  id="btn-copy-camel"
                >
                  {copiedMode === "camelCase" ? <span className="text-[10px] text-green-500 font-bold">{textSeo.copied}</span> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-sm font-semibold text-slate-800 break-all select-all min-h-[22px] font-mono leading-relaxed">
                {getCamelCase() || <span className="text-slate-300 font-sans italic font-normal">{textSeo.waitingForInput}</span>}
              </div>
            </div>

            {/* kebab-case */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col justify-between transition-colors hover:border-slate-350">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">{textSeo.kebabCase}</span>
                <button
                  onClick={() => handleCopy(getKebabCase(), "kebab-case")}
                  disabled={!text}
                  className="p-1 text-slate-500 hover:text-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Copy kebab-case"
                  id="btn-copy-kebab"
                >
                  {copiedMode === "kebab-case" ? <span className="text-[10px] text-green-500 font-bold">{textSeo.copied}</span> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-sm font-semibold text-slate-800 break-all select-all min-h-[22px] font-mono leading-relaxed">
                {getKebabCase() || <span className="text-slate-300 font-sans italic font-normal">{textSeo.waitingForInput}</span>}
              </div>
            </div>

            {/* snake_case */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 md:col-span-2 flex flex-col justify-between transition-colors hover:border-slate-350">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">{textSeo.snakeCase}</span>
                <button
                  onClick={() => handleCopy(getSnakeCase(), "snake_case")}
                  disabled={!text}
                  className="p-1 text-slate-500 hover:text-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Copy snake_case"
                  id="btn-copy-snake"
                >
                  {copiedMode === "snake_case" ? <span className="text-[10px] text-green-500 font-bold">{textSeo.copied}</span> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-sm font-semibold text-slate-800 break-all select-all min-h-[22px] font-mono leading-relaxed">
                {getSnakeCase() || <span className="text-slate-300 font-sans italic font-normal">{textSeo.waitingForInput}</span>}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

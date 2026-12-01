import React, { useState, useEffect } from "react";
import { Search, Replace, Copy, Trash2, Check, RefreshCw, AlertCircle } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function FindAndReplace() {
  const { batch7SocialText: t } = useI18n();
  const [text, setText] = useState<string>("");
  const [findValue, setFindValue] = useState<string>("");
  const [replaceValue, setReplaceValue] = useState<string>("");
  const [matchCase, setMatchCase] = useState<boolean>(false);
  const [matchCount, setMatchCount] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate search matches list dynamically
  useEffect(() => {
    if (!text || !findValue) {
      setMatchCount(0);
      return;
    }

    try {
      // Escape special characters to prevent invalid regex crashes
      const escaped = findValue.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
      const flags = matchCase ? "g" : "gi";
      const regex = new RegExp(escaped, flags);
      const matches = text.match(regex);
      setMatchCount(matches ? matches.length : 0);
    } catch (e) {
      setMatchCount(0);
    }
  }, [text, findValue, matchCase]);

  const handleReplace = () => {
    if (!text || !findValue) return;

    try {
      const escaped = findValue.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
      const flags = matchCase ? "g" : "gi";
      const regex = new RegExp(escaped, flags);
      const newText = text.replace(regex, replaceValue);
      setText(newText);
    } catch (e) {
      // Silence edge crashes
    }
  };

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    setText(
      "The fast cat climbed up the tall tree because another fast cat was chasing it. Cat lovers always admire the natural agility of a cat."
    );
    setFindValue("cat");
    setReplaceValue("feline");
  };

  const handleClear = () => {
    setText("");
    setFindValue("");
    setReplaceValue("");
    setMatchCase(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="find-and-replace-tool">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
              {t.findReplaceTitle || "Find & Replace Controls"}
            </span>

            <div className="space-y-4">
              {/* Find Input Field */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 flex items-center gap-1">
                  <Search className="w-3 h-3 text-slate-400" />
                  <span>{t.findReplaceFindLabel || "Find Text"}</span>
                </label>
                <input
                  type="text"
                  value={findValue}
                  onChange={(e) => setFindValue(e.target.value)}
                  placeholder={t.findReplaceFindPlaceholder || "Enter characters to locate..."}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                  id="input-find-value"
                />
              </div>

              {/* Replace Input Field */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 flex items-center gap-1">
                  <Replace className="w-3 h-3 text-slate-400" />
                  <span>{t.findReplaceWithLabel || "Replace With"}</span>
                </label>
                <input
                  type="text"
                  value={replaceValue}
                  onChange={(e) => setReplaceValue(e.target.value)}
                  placeholder={t.findReplaceWithPlaceholder || "Enter replacement string..."}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                  id="input-replace-value"
                />
              </div>

              {/* Match Case Checkbox Toggle */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="match-case-checkbox"
                  checked={matchCase}
                  onChange={(e) => setMatchCase(e.target.checked)}
                  className="w-4 h-4 text-amber-500 border-slate-305 border-slate-300 rounded focus:ring-amber-500 cursor-pointer"
                />
                <label htmlFor="match-case-checkbox" className="text-xs font-bold text-slate-600 uppercase cursor-pointer select-none">
                  {t.findReplaceMatchCase || "Match Case precisely"}
                </label>
              </div>

              {/* Display occurrences count */}
              {findValue && (
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 text-xs flex items-center justify-between">
                  <span className="text-slate-500 font-medium">{t.result || "Found Matches"}:</span>
                  <span className={`font-mono font-bold px-2.5 py-0.5 rounded-full ${matchCount > 0 ? "bg-amber-100 text-amber-800" : "bg-slate-200 text-slate-600"}`}>
                    {matchCount > 0 ? (t.findReplaceCountMatches ? t.findReplaceCountMatches.replace("{count}", String(matchCount)) : `${matchCount} occurrences`) : (t.findReplaceNoMatches || "No matches found")}
                  </span>
                </div>
              )}

              {/* Action replace button */}
              <button
                disabled={!text || !findValue}
                onClick={handleReplace}
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-sm transition-colors cursor-pointer"
                id="btn-trigger-replace"
              >
                <Replace className="w-4 h-4" />
                <span>{t.findReplaceBtnReplace || "Execute Replace All"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Text View Content column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
                {t.findReplaceSourceLabel || "Input & Output Text Canvas"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={loadSample}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-650 hover:text-slate-850 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                >
                  {t.loadSample || "Load Sample Code"}
                </button>
                <button
                  onClick={handleClear}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-650 hover:text-slate-855 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                >
                  {t.reset || "Reset Defaults"}
                </button>
              </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.findReplaceSourcePlaceholder || "Start typing text or load samples to find and replace substrings instantly."}
              className="w-full h-80 bg-slate-50/50 border border-slate-200 rounded-xl p-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm md:text-base leading-relaxed resize-none font-sans"
              id="find-replace-textarea"
            />

            <div className="flex justify-between items-center pt-2">
              <p className="text-xs text-slate-450 text-slate-400 italic">
                {t.characters || "Characters"}: {text.length} | {t.words || "Words"}: {text.trim() ? text.trim().split(/\s+/).length : 0}
              </p>
              
              <button
                disabled={!text}
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-850 hover:bg-slate-900 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                id="btn-copy-find-replace"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    <span>{t.copied || "Copied!"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.copy || "Copy Text Result"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

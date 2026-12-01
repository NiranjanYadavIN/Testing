import React, { useState, useMemo } from "react";
import { Copy, Trash2, Clipboard, FileText, Clock, BarChart3, Check } from "lucide-react";
import { useI18n } from "../i18n";

export default function WordCharacterCounter() {
  const { ws } = useI18n();
  const [text, setText] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  // Memoized statistics calculation to avoid heavy regex parsing and sorted structures on every keystroke render
  const stats = useMemo(() => {
    const trimmed = text.trim();
    const charWithSpaces = text.length;
    const charWithoutSpaces = text.replace(/\s/g, "").length;
    
    const wordsArray = trimmed ? trimmed.split(/\s+/) : [];
    const wordCount = wordsArray.length;
    
    const sentenceCount = trimmed 
      ? (text.split(/[.!?]+/).filter(sentence => sentence.trim().length > 0).length || 0)
      : 0;

    const paragraphCount = trimmed
      ? (text.split(/\n+/).filter(p => p.trim().length > 0).length || 0)
      : 0;

    const totalSpaces = (text.match(/ /g) || []).length;

    // Reading time based on ~200 WPM
    const readingTimeMin = Math.ceil(wordCount / 200);
    const readingTimeText = wordCount > 0 ? `${readingTimeMin} min` : "0 min";

    // Speaking time based on ~130 WPM
    const speakingTimeMin = Math.ceil(wordCount / 130);
    const speakingTimeText = wordCount > 0 ? `${speakingTimeMin} min` : "0 min";

    // Top 5 word frequency counts
    let freqList: [string, number][] = [];
    if (wordsArray.length > 0) {
      const freq: Record<string, number> = {};
      wordsArray.forEach(w => {
        const cleanW = w.toLowerCase().replace(/[^a-zA-Z0-9' ]/g, "");
        if (cleanW) {
          freq[cleanW] = (freq[cleanW] || 0) + 1;
        }
      });
      freqList = Object.entries(freq)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    }

    return {
      charWithSpaces,
      charWithoutSpaces,
      wordCount,
      sentenceCount,
      paragraphCount,
      totalSpaces,
      readingTimeText,
      speakingTimeText,
      freqList,
    };
  }, [text]);

  const handleCopy = React.useCallback(() => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);

  const handlePaste = React.useCallback(async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch {
      // Fallback if permission rejected
    }
  }, []);

  const handleClear = React.useCallback(() => {
    setText("");
  }, []);

  const {
    charWithSpaces,
    charWithoutSpaces,
    wordCount,
    sentenceCount,
    paragraphCount,
    totalSpaces,
    readingTimeText,
    speakingTimeText,
    freqList,
  } = stats;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="word-char-counter-tool">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Editor column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
                {ws.inputText}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePaste}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 rounded-lg text-xs font-bold cursor-pointer transition-colors"
                >
                  <Clipboard className="w-3.5 h-3.5" />
                  <span>{ws.pasteText}</span>
                </button>
                <button
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-50 hover:bg-red-100 border border-red-100 text-red-700 hover:text-red-900 rounded-lg text-xs font-bold cursor-pointer transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{ws.clear}</span>
                </button>
              </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. Type or paste content here..."
              className="w-full h-80 bg-slate-50/50 border border-slate-200 rounded-xl p-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm md:text-base leading-relaxed resize-none font-sans"
              id="word-counter-textarea"
            />

            <div className="flex justify-between items-center pt-2">
              <div />
              <button
                disabled={!text}
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    <span>{ws.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{ws.copy}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Metrics Cards and Times */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
              <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{ws.words}</span>
              <span className="text-2xl md:text-3xl font-extrabold text-indigo-600 font-mono" id="stat-words">
                {wordCount}
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
              <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{ws.characters}</span>
              <span className="text-2xl md:text-3xl font-extrabold text-emerald-600 font-mono" id="stat-chars">
                {charWithSpaces}
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
              <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{ws.sentences}</span>
              <span className="text-2xl md:text-3xl font-extrabold text-amber-600 font-mono" id="stat-sentences">
                {sentenceCount}
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
              <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{ws.paragraphs}</span>
              <span className="text-2xl md:text-3xl font-extrabold text-rose-600 font-mono" id="stat-paragraphs">
                {paragraphCount}
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar statistics details */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-5">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{ws.stats}</span>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500 font-medium">{ws.charactersNoSpaces}</span>
                <span className="font-bold text-slate-800 font-mono">{charWithoutSpaces}</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500 font-medium">{ws.readingTime}</span>
                <div className="flex items-center gap-1 font-bold text-slate-800">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span className="font-mono">{readingTimeText}</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500 font-medium">{ws.speakingTime}</span>
                <div className="flex items-center gap-1 font-bold text-slate-800">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span className="font-mono">{speakingTimeText}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{ws.topKeywords}</span>
            </div>

            {freqList.length > 0 ? (
              <div className="space-y-3">
                {freqList.map(([word, freq]) => {
                  const percentage = Math.round((freq / wordCount) * 100);
                  return (
                    <div key={word} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-slate-700 truncate max-w-[150px] font-mono">"{word}"</span>
                        <span className="text-slate-500 font-mono font-bold">
                          {freq} ({percentage}%)
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 rounded-full" 
                          style={{ width: `${Math.min(100, percentage || 1)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-4 text-xs text-slate-400 italic">
                {ws.testString}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

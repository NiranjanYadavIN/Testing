import React, { useState, useEffect, useMemo, useRef } from "react";
import { 
  FileText, 
  Trash2, 
  Copy, 
  Check, 
  Download, 
  ArrowUpDown, 
  Filter, 
  Search, 
  Plus, 
  Info, 
  Sparkles, 
  RotateCcw,
  List,
  Hash,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { useI18n } from "../i18n/context";
import NumericInput from "../components/NumericInput";

// Predefined sample texts for user convenience
const getSampleTexts = (incrementStr: string) => ({
  shopping: `Milk - 2 Liters
Eggs - 12 Pack
Fresh Whole Grain Bread
Organic Chicken Breast (500g)
Broccoli Crowns
Greek Yogurt - Plain 1kg
Bananas (1 Bunch)
Ground Coffee - Medium Roast`,
  code: `import React, { useState } from "react";
import { Copy, Trash } from "lucide-react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 border rounded">
      <p>Current: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>${incrementStr}</button>
    </div>
  );
}`,
  contacts: `John Doe, john.doe@example.com, +1-555-0199
Jane Smith, smith.j@example.com, +1-555-0142
Michael Brown, mbrown@domain.org, +1-555-0177
Emily Davis, emily.davis@example.com, +1-555-0105
Robert Wilson, rwilson@techcorp.io, +1-555-0128`
});

export default function TextLineCounter() {
  const { batch7SocialText: t, batch9, batch12, batch15 } = useI18n();
  const sampleTexts = useMemo(() => getSampleTexts(batch15.increment), [batch15.increment]);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  
  // Custom prefix/suffix state
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [lineNumFormat, setLineNumFormat] = useState<"none" | "simple" | "bracket" | "padded">("none");
  const [lineNumStart, setLineNumStart] = useState(1);

  // Filter/Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"contains" | "not_contains" | "regex">("contains");
  const [filterCaseSensitive, setFilterCaseSensitive] = useState(false);

  // Sync textarea scrolling with line numbers gutter scrolling
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  // Split lines
  const lines = useMemo(() => {
    // If text is empty, count as 0 lines rather than 1 empty line
    if (text === "") return [];
    return text.split(/\r?\n/);
  }, [text]);

  // Statistics calculation
  const stats = useMemo(() => {
    const totalLines = lines.length;
    if (totalLines === 0) {
      return {
        total: 0,
        empty: 0,
        nonEmpty: 0,
        unique: 0,
        duplicates: 0,
        totalChars: 0,
        charsNoSpaces: 0,
        totalWords: 0,
        avgLineLengthChars: 0,
        avgLineLengthWords: 0,
        longestLine: { index: -1, length: 0, text: "" },
        shortestLine: { index: -1, length: Infinity, text: "" },
        whitespaceIssues: 0, // trailing/leading spaces
        indentedLines: 0
      };
    }

    let empty = 0;
    let nonEmpty = 0;
    const uniqueSet = new Set<string>();
    let totalChars = 0;
    let charsNoSpaces = 0;
    let totalWords = 0;
    let longestLine = { index: -1, length: -1, text: "" };
    let shortestLine = { index: -1, length: Infinity, text: "" };
    let whitespaceIssues = 0;
    let indentedLines = 0;

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      totalChars += line.length;
      charsNoSpaces += line.replace(/\s/g, "").length;

      // Empty line detection
      if (line === "" || trimmed === "") {
        empty++;
      } else {
        nonEmpty++;
        
        // Shortest line detection among non-empty lines
        if (line.length < shortestLine.length) {
          shortestLine = { index: idx + 1, length: line.length, text: line };
        }
      }

      // Longest line detection
      if (line.length > longestLine.length) {
        longestLine = { index: idx + 1, length: line.length, text: line };
      }

      // Word count for the line
      const lineWords = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
      totalWords += lineWords;

      // Unique line check
      uniqueSet.add(line);

      // Leading or trailing spaces
      if (line.startsWith(" ") || line.endsWith(" ") || line.startsWith("\t") || line.endsWith("\t")) {
        if (line.length > 0) {
          whitespaceIssues++;
        }
      }

      // Indented line detection (starts with space or tab, but is not fully empty)
      if ((line.startsWith(" ") || line.startsWith("\t")) && trimmed.length > 0) {
        indentedLines++;
      }
    });

    const uniqueCount = uniqueSet.size;
    const duplicatesCount = totalLines - uniqueCount;

    return {
      total: totalLines,
      empty,
      nonEmpty,
      unique: uniqueCount,
      duplicates: duplicatesCount,
      totalChars,
      charsNoSpaces,
      totalWords,
      avgLineLengthChars: Math.round((totalChars / totalLines) * 10) / 10,
      avgLineLengthWords: Math.round((totalWords / totalLines) * 10) / 10,
      longestLine,
      shortestLine: shortestLine.index === -1 ? { index: -1, length: 0, text: "" } : shortestLine,
      whitespaceIssues,
      indentedLines
    };
  }, [lines]);

  // Operations / Handlers
  const handleLoadSample = (key: keyof ReturnType<typeof getSampleTexts>) => {
    setText(sampleTexts[key]);
  };

  const handleClear = () => {
    setText("");
    setPrefix("");
    setSuffix("");
    setLineNumFormat("none");
    setSearchQuery("");
  };

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!text) return;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `text_lines_${stats.total}_lines.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  // Direct line manipulators
  const handleTrimLines = () => {
    if (lines.length === 0) return;
    const processed = lines.map(line => line.trim()).join("\n");
    setText(processed);
  };

  const handleRemoveEmptyLines = () => {
    if (lines.length === 0) return;
    const processed = lines.filter(line => line.trim() !== "").join("\n");
    setText(processed);
  };

  const handleRemoveDuplicateLines = () => {
    if (lines.length === 0) return;
    const seen = new Set<string>();
    const uniqueList: string[] = [];
    lines.forEach(line => {
      if (!seen.has(line)) {
        seen.add(line);
        uniqueList.push(line);
      }
    });
    setText(uniqueList.join("\n"));
  };

  const handleReverseLines = () => {
    if (lines.length === 0) return;
    const processed = [...lines].reverse().join("\n");
    setText(processed);
  };

  const handleSortLines = (order: "asc" | "desc" | "length_asc" | "length_desc") => {
    if (lines.length === 0) return;
    const sorted = [...lines];
    if (order === "asc") {
      sorted.sort((a, b) => a.localeCompare(b));
    } else if (order === "desc") {
      sorted.sort((a, b) => b.localeCompare(a));
    } else if (order === "length_asc") {
      sorted.sort((a, b) => a.length - b.length);
    } else if (order === "length_desc") {
      sorted.sort((a, b) => b.length - a.length);
    }
    setText(sorted.join("\n"));
  };

  // Prefix / Suffix & Numbering injection
  const handleApplyPrefixSuffix = () => {
    if (lines.length === 0) return;
    const processed = lines.map((line, idx) => {
      let lineNumStr = "";
      if (lineNumFormat !== "none") {
        const index = lineNumStart + idx;
        if (lineNumFormat === "simple") {
          lineNumStr = `${index} `;
        } else if (lineNumFormat === "bracket") {
          lineNumStr = `[${index}] `;
        } else if (lineNumFormat === "padded") {
          lineNumStr = `${String(index).padStart(3, "0")}: `;
        }
      }
      return `${lineNumStr}${prefix}${line}${suffix}`;
    });
    setText(processed.join("\n"));
    setPrefix("");
    setSuffix("");
    setLineNumFormat("none");
  };

  // Interactive filtering / finding operation (keeps or removes matching lines)
  const handleFilterExecute = (action: "keep" | "remove") => {
    if (lines.length === 0 || !searchQuery) return;
    
    let isMatch = (line: string): boolean => {
      if (filterType === "regex") {
        try {
          const flags = filterCaseSensitive ? "" : "i";
          const regex = new RegExp(searchQuery, flags);
          return regex.test(line);
        } catch (e) {
          return false; // Invalid regex
        }
      } else {
        const lineStr = filterCaseSensitive ? line : line.toLowerCase();
        const queryStr = filterCaseSensitive ? searchQuery : searchQuery.toLowerCase();
        return filterType === "contains" 
          ? lineStr.includes(queryStr) 
          : !lineStr.includes(queryStr);
      }
    };

    const filtered = lines.filter(line => {
      const matched = isMatch(line);
      return action === "keep" ? matched : !matched;
    });

    setText(filtered.join("\n"));
  };

  return (
    <div className="space-y-8" id="text-line-counter-root">
      
      {/* Editor & Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Editor Block (Left column, span 7) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Gutter Code Editor Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md overflow-hidden flex flex-col">
            
            {/* Toolbar Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 flex flex-wrap gap-2 justify-between items-center">
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => handleLoadSample("shopping")}
                  className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-[11px] font-semibold text-slate-600 dark:text-slate-300 rounded-lg cursor-pointer transition"
                >
                  {t.lineCounterSampleShopping || batch12.sampleShoppingList}
                </button>
                <button
                  onClick={() => handleLoadSample("code")}
                  className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-[11px] font-semibold text-slate-600 dark:text-slate-300 rounded-lg cursor-pointer transition"
                >
                  {t.lineCounterSampleCode || batch12.sampleReactCode}
                </button>
                <button
                  onClick={() => handleLoadSample("contacts")}
                  className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-[11px] font-semibold text-slate-600 dark:text-slate-300 rounded-lg cursor-pointer transition"
                >
                  {t.lineCounterSampleContacts || batch12.sampleContactsCsv}
                </button>
              </div>
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={handleClear}
                  disabled={!text}
                  className="p-1.5 text-slate-400 hover:text-rose-500 disabled:opacity-40 disabled:cursor-not-allowed rounded transition"
                  title={t.clear || "Clear text input"}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Simulated Line Gutter Textarea Layout */}
            <div className="flex relative bg-slate-50 dark:bg-slate-950 min-h-[350px]">
              
              {/* Gutter (Line Numbers) */}
              <div 
                ref={gutterRef}
                className="w-12 bg-slate-100/70 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-400 dark:text-slate-600 select-none text-right py-4 pr-2.5 overflow-hidden leading-[1.6] select-none"
              >
                {lines.length === 0 ? (
                  <div>1</div>
                ) : (
                  lines.map((_, idx) => (
                    <div key={idx} className="h-[17.6px]">{idx + 1}</div>
                  ))
                )}
              </div>

              {/* Editable area */}
              <textarea
                ref={textareaRef}
                onScroll={handleScroll}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t.lineCounterInputPlaceholder || "Paste your lines of text, logs, list configurations, database keys, or code snippets here to analyze line parameters in real time..."}
                className="flex-1 p-4 font-mono text-[12px] leading-[1.6] bg-transparent outline-none border-none text-slate-800 dark:text-slate-200 placeholder-slate-400/80 resize-none h-[420px] overflow-y-auto"
                id="text-line-textarea"
              />
            </div>

            {/* Quick Actions Footer */}
            <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900/40 flex flex-wrap gap-2 justify-between items-center text-xs">
              <span className="text-slate-400 font-medium">
                {lines.length} {t.lines || "Lines"}
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopy}
                  disabled={!text}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? (t.copied || "Copied") : (t.copy || "Copy Output")}</span>
                </button>
                <button
                  onClick={handleDownload}
                  disabled={!text}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-750 text-white font-semibold rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                  <span>{t.download || "Save .txt"}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Lines Sorting & Refactoring Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <ArrowUpDown className="w-4 h-4 text-emerald-500" />
              {t.lineCounterOperations || "Direct Line Sorting & Cleaners"}
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              {t.lineCounterDesc || "Perform structural sorting and cleansing routines across all lines instantly."}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
              <button
                onClick={handleTrimLines}
                disabled={lines.length === 0}
                className="px-3 py-2 text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition text-left flex flex-col justify-between"
              >
                <span className="font-bold text-[10px] text-slate-400 uppercase">{batch9.lineCounterSpaces}</span>
                <span className="mt-1">{t.lineCounterTrim || "Trim Whitespace"}</span>
              </button>
              <button
                onClick={handleRemoveEmptyLines}
                disabled={lines.length === 0}
                className="px-3 py-2 text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition text-left flex flex-col justify-between"
              >
                <span className="font-bold text-[10px] text-slate-400 uppercase">{batch9.lineCounterSpacers}</span>
                <span className="mt-1">{t.lineCounterRemoveEmpty || "Remove Empty Lines"}</span>
              </button>
              <button
                onClick={handleRemoveDuplicateLines}
                disabled={lines.length === 0}
                className="px-3 py-2 text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition text-left flex flex-col justify-between"
              >
                <span className="font-bold text-[10px] text-slate-400 uppercase">{batch9.lineCounterScrubber}</span>
                <span className="mt-1">{t.lineCounterRemoveDuplicates || "Remove Duplicates"}</span>
              </button>
              <button
                onClick={handleReverseLines}
                disabled={lines.length === 0}
                className="px-3 py-2 text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition text-left flex flex-col justify-between"
              >
                <span className="font-bold text-[10px] text-slate-400 uppercase">{batch9.lineCounterReverseLabel}</span>
                <span className="mt-1">{t.lineCounterReverse || "Flip Line Order"}</span>
              </button>
              <button
                onClick={() => handleSortLines("asc")}
                disabled={lines.length === 0}
                className="px-3 py-2 text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition text-left flex flex-col justify-between"
              >
                <span className="font-bold text-[10px] text-slate-400 uppercase">{batch9.lineCounterAZ}</span>
                <span className="mt-1">{t.lineCounterSortAZ || "Sort Alphabetically"}</span>
              </button>
              <button
                onClick={() => handleSortLines("desc")}
                disabled={lines.length === 0}
                className="px-3 py-2 text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition text-left flex flex-col justify-between"
              >
                <span className="font-bold text-[10px] text-slate-400 uppercase">{batch9.lineCounterZA}</span>
                <span className="mt-1">{t.lineCounterSortZA || "Sort Reverse A-Z"}</span>
              </button>
              <button
                onClick={() => handleSortLines("length_asc")}
                disabled={lines.length === 0}
                className="px-3 py-2 text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition text-left flex flex-col justify-between"
              >
                <span className="font-bold text-[10px] text-slate-400 uppercase">{batch9.lineCounterLength}</span>
                <span className="mt-1">{batch9.sortShortestFirst}</span>
              </button>
              <button
                onClick={() => handleSortLines("length_desc")}
                disabled={lines.length === 0}
                className="px-3 py-2 text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition text-left flex flex-col justify-between"
              >
                <span className="font-bold text-[10px] text-slate-400 uppercase">{batch9.lineCounterLength}</span>
                <span className="mt-1">{batch9.sortLongestFirst}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Heuristics & Analysis Column (Right side, span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Visual Stats Dashboard Card */}
          <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-850 p-6 text-white space-y-6">
            
            <div className="flex justify-between items-center">
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold tracking-wider px-2.5 py-1 rounded-full uppercase flex items-center gap-1.5">
                <FileText className="w-3 h-3" />
                {t.lineCounterStatsLines || "Line Heuristics"}
              </span>
              <span className="text-xs font-mono text-slate-400">{batch9.liveCounters}</span>
            </div>

            {/* Giant Big Counts */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-800 flex flex-col justify-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.lineCounterStatsLines || "Total Lines"}</span>
                <span className="text-3xl font-black font-mono text-emerald-400 mt-1">
                  {stats.total.toLocaleString()}
                </span>
              </div>
              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-800 flex flex-col justify-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.lineCounterStatsNonEmpty || "Non-Empty Lines"}</span>
                <span className="text-3xl font-black font-mono text-indigo-400 mt-1">
                  {stats.nonEmpty.toLocaleString()}
                </span>
              </div>
            </div>

            {/* In-depth breakdown stats */}
            <div className="space-y-2 text-xs">
              
              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">{t.lineCounterRemoveEmpty || "Empty / Blank Lines"}</span>
                <span className={`font-mono font-bold ${stats.empty > 0 ? "text-amber-400" : "text-slate-300"}`}>
                  {stats.empty}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">{batch9.uniqueLineRows}</span>
                <span className="font-mono font-bold text-slate-300">
                  {stats.unique}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">{t.lineCounterRemoveDuplicates || "Duplicate Lines Detected"}</span>
                <span className={`font-mono font-bold ${stats.duplicates > 0 ? "text-rose-400" : "text-slate-300"}`}>
                  {stats.duplicates}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">{batch9.whitespaceIssues}</span>
                <span className={`font-mono font-bold ${stats.whitespaceIssues > 0 ? "text-amber-400" : "text-slate-300"}`}>
                  {stats.whitespaceIssues}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">{t.lineCounterStatsParagraphs || "Indented Code/Data Lines"}</span>
                <span className="font-mono font-bold text-slate-300">
                  {stats.indentedLines}
                </span>
              </div>

            </div>

            {/* Secondary details (Chars / Words / Averages) */}
            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-850 space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">{t.characters || "Character"} & {t.words || "Word"} Metrics</span>
              
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block">{t.lineCounterStatsChars || "Total Chars"}</span>
                  <span className="font-mono font-bold text-slate-200 mt-0.5 block">{stats.totalChars.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">{t.lineCounterStatsWords || "Total Words"}</span>
                  <span className="font-mono font-bold text-slate-200 mt-0.5 block">{stats.totalWords.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">{t.lineCounterStatsAvgLine || "Avg Chars / Line"}</span>
                  <span className="font-mono font-bold text-indigo-400 mt-0.5 block">{stats.avgLineLengthChars}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">{batch9.avgWordsPerLine}</span>
                  <span className="font-mono font-bold text-indigo-400 mt-0.5 block">{stats.avgLineLengthWords}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Extreme Bounds (Longest/Shortest Lines) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-4">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              {batch9.extremeBounds}
            </h4>

            <div className="space-y-3">
              {/* Longest Line */}
              <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 uppercase">{batch9.longestLine}</span>
                  <span className="font-mono font-bold text-slate-500">
                    {stats.longestLine.index !== -1 ? `${batch9.row} ${stats.longestLine.index}` : "N/A"}
                  </span>
                </div>
                <div className="font-mono font-bold text-sm text-slate-800 dark:text-slate-200">
                  {stats.longestLine.length} {batch9.chars}
                </div>
                {stats.longestLine.text && (
                  <p className="text-[10px] text-slate-400 font-mono line-clamp-1 italic bg-white dark:bg-slate-900 px-2 py-1 border border-slate-100 dark:border-slate-855 rounded">
                    "{stats.longestLine.text}"
                  </p>
                )}
              </div>

              {/* Shortest Line */}
              <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 uppercase">{batch9.shortestLine}</span>
                  <span className="font-mono font-bold text-slate-500">
                    {stats.shortestLine.index !== -1 ? `${batch9.row} ${stats.shortestLine.index}` : "N/A"}
                  </span>
                </div>
                <div className="font-mono font-bold text-sm text-slate-800 dark:text-slate-200">
                  {stats.shortestLine.index !== -1 ? `${stats.shortestLine.length} ${batch9.chars}` : `0 ${batch9.chars}`}
                </div>
                {stats.shortestLine.text && (
                  <p className="text-[10px] text-slate-400 font-mono line-clamp-1 italic bg-white dark:bg-slate-900 px-2 py-1 border border-slate-100 dark:border-slate-855 rounded">
                    "{stats.shortestLine.text}"
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Refactoring operations: Prefix/Suffix & Line Numbering Injection */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-indigo-500" />
              {t.lineCounterPrefixSuffix || "Prefix, Suffix & Line Numbering"}
            </h3>
            <p className="text-xs text-slate-400">
              {batch9.prefixSuffixHelp}
            </p>

            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block">{batch9.linePrefix}</label>
                  <input
                    type="text"
                    value={prefix}
                    onChange={(e) => setPrefix(e.target.value)}
                    placeholder={t.lineCounterPrefixPlaceholder || "e.g. - [ ]"}
                    className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block">{batch9.lineSuffix}</label>
                  <input
                    type="text"
                    value={suffix}
                    onChange={(e) => setSuffix(e.target.value)}
                    placeholder={t.lineCounterSuffixPlaceholder || "e.g. ,"}
                    className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                  />
                </div>
              </div>

              {/* Numbering options */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block">{t.lineCounterAddNumbers || "Index Format"}</label>
                  <select
                    value={lineNumFormat}
                    onChange={(e: any) => setLineNumFormat(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                  >
                    <option value="none">{batch9.indexNoNumbers}</option>
                    <option value="simple">1, 2, 3...</option>
                    <option value="bracket">[1], [2]...</option>
                    <option value="padded">001:, 002:...</option>
                  </select>
                </div>
                {lineNumFormat !== "none" && (
                  <div className="space-y-1 animate-fade-in">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">{batch9.startIndex}</label>
                    <NumericInput
                      integer
                      fallback={1}
                      value={lineNumStart}
                      onValueChange={setLineNumStart}
                      className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg font-mono text-center"
                    />
                  </div>
                )}
              </div>

              <button
                onClick={handleApplyPrefixSuffix}
                disabled={lines.length === 0}
                className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/30 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400 font-bold text-xs rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                {t.lineCounterPrefixSuffix || "Inject Prefix / Suffix / Numbers"}
              </button>
            </div>
          </div>

          {/* Live Advanced Finding / Filtering panel */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-emerald-500" />
              {batch9.lineFilterModule}
            </h3>
            <p className="text-xs text-slate-400">
              {batch9.lineFilterDesc}
            </p>

            <div className="space-y-3 pt-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={batch9.filterQueryPlaceholder}
                  className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block">{batch9.searchMode}</label>
                  <select
                    value={filterType}
                    onChange={(e: any) => setFilterType(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                  >
                    <option value="contains">{batch9.lineContains}</option>
                    <option value="not_contains">{batch9.lineExcludes}</option>
                    <option value="regex">{batch9.regex}</option>
                  </select>
                </div>
                <div className="flex items-center space-x-2 pt-5">
                  <input
                    type="checkbox"
                    id="case-sensitive-chk"
                    checked={filterCaseSensitive}
                    onChange={(e) => setFilterCaseSensitive(e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                  <label htmlFor="case-sensitive-chk" className="text-[10px] font-bold text-slate-500 uppercase cursor-pointer">
                    {batch9.caseSensitive}
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => handleFilterExecute("keep")}
                  disabled={lines.length === 0 || !searchQuery}
                  className="py-2 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 font-bold text-xs rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  {batch9.keepMatching}
                </button>
                <button
                  onClick={() => handleFilterExecute("remove")}
                  disabled={lines.length === 0 || !searchQuery}
                  className="py-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-900/40 text-rose-700 dark:text-rose-400 font-bold text-xs rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  {batch9.removeMatching}
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

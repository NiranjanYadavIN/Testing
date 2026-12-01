import React, { useState, useEffect } from "react";
import { 
  Split, 
  Check, 
  Copy, 
  Trash2, 
  Sparkles, 
  Info, 
  Upload, 
  FileText, 
  Workflow,
  Sparkle
} from "lucide-react";
import { useI18n } from "../i18n";
import { getDiffCheckerTranslations } from "../i18n/diff-checker-translations";

const DEMO_TEXT_A = `function processUserProfile(user) {
  // Validate basic parameters
  if (!user || typeof user !== 'object') {
    throw new Error('Invalid user object provided');
  }

  const name = user.firstName + " " + user.lastName;
  const rank = user.score > 100 ? "Gold" : "Silver";

  console.log("Processing user: " + name);

  return {
    fullName: name,
    memberTier: rank,
    computedHash: user.id + "_" + Date.now()
  };
}
`;

const DEMO_TEXT_B = `function processUserProfile(user) {
  // Validate user and configuration
  if (!user || typeof user !== 'object') {
    throw new Error('Invalid configurations or user properties');
  }

  const name = \`\${user.firstName} \${user.lastName}\`.trim();
  const rank = user.score > 200 ? "Platinum" : "Gold";

  console.warn("Processing user: " + name);

  return {
    fullName: name,
    memberTier: rank,
    hashId: user.id + "_revatools"
  };
}
`;

interface LineDiff {
  type: "addition" | "deletion" | "matching" | "modified";
  originalLineNo?: number;
  modifiedLineNo?: number;
  text: string;
  // Inside modified lines, we can break them down into segments of modifications
  charSegments?: {
    type: "added" | "removed" | "normal";
    chars: string;
  }[];
}

export default function DiffChecker() {
  const { lang, ws } = useI18n();
  const dt = getDiffCheckerTranslations(lang);
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");
  const [diffError, setDiffError] = useState<string | null>(null);
  const [diffViewMode, setDiffViewMode] = useState<"split" | "unified">("split");
  const [calculatedDiffs, setCalculatedDiffs] = useState<{
    left: LineDiff[];
    right: LineDiff[];
    unified: LineDiff[];
  }>({ left: [], right: [], unified: [] });

  const [stats, setStats] = useState({
    additions: 0,
    deletions: 0,
    modifications: 0,
    matchRatio: 100
  });

  // Bound the quadratic LCS work so large inputs cannot exhaust browser memory.
  const MAX_DIFF_CELLS = 250000;
  const MAX_INPUT_CHARS = 50000;
  const MAX_CHAR_DIFF_CELLS = 40000;

  // Basic LCS Line Matching algorithm for calculating diffs
  const calculateLineDiff = (lines1: string[], lines2: string[]) => {
    const n = lines1.length;
    const m = lines2.length;
    if (n * m > MAX_DIFF_CELLS) {
      setDiffError("These texts are too large for a detailed diff. Reduce each input to 50,000 characters or fewer and keep the combined line comparison below 250,000 cells.");
      setCalculatedDiffs({ left: [], right: [], unified: [] });
      setStats({ additions: 0, deletions: 0, modifications: 0, matchRatio: 100 });
      return;
    }
    const dp: number[][] = Array(n + 1).fill(null).map(() => Array(m + 1).fill(0));

    // Fill LCS DP table
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        if (lines1[i - 1] === lines2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
      }
    }

    // Reconstruct alignment
    let i = n;
    let j = m;
    const diffList: { type: "add" | "del" | "match" | "change"; l1Idx?: number; l2Idx?: number }[] = [];

    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && lines1[i - 1] === lines2[j - 1]) {
        diffList.push({ type: "match", l1Idx: i - 1, l2Idx: j - 1 });
        i--;
        j--;
      } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
        diffList.push({ type: "add", l2Idx: j - 1 });
        j--;
      } else {
        diffList.push({ type: "del", l1Idx: i - 1 });
        i--;
      }
    }

    diffList.reverse();

    // Group adjacent deletion + addition into modification blocks to make it look clean
    const groupedList: { type: "add" | "del" | "match" | "change"; l1Idx?: number; l2Idx?: number }[] = [];
    let idx = 0;
    while (idx < diffList.length) {
      if (idx < diffList.length - 1 && diffList[idx].type === "del" && diffList[idx + 1].type === "add") {
        groupedList.push({ 
          type: "change", 
          l1Idx: diffList[idx].l1Idx, 
          l2Idx: diffList[idx + 1].l2Idx 
        });
        idx += 2;
      } else {
        groupedList.push(diffList[idx]);
        idx++;
      }
    }

    // Generate accurate diff lists for Split & Unified views
    const leftPane: LineDiff[] = [];
    const rightPane: LineDiff[] = [];
    const unifiedList: LineDiff[] = [];

    let addCount = 0;
    let delCount = 0;
    let modCount = 0;
    let totalLinesComputed = 0;

    groupedList.forEach((aligned, idx) => {
      totalLinesComputed++;
      if (aligned.type === "match" && aligned.l1Idx !== undefined && aligned.l2Idx !== undefined) {
        const textValue = lines1[aligned.l1Idx];
        const item: LineDiff = {
          type: "matching",
          originalLineNo: aligned.l1Idx + 1,
          modifiedLineNo: aligned.l2Idx + 1,
          text: textValue
        };
        leftPane.push(item);
        rightPane.push({ ...item });
        unifiedList.push(item);
      } else if (aligned.type === "change" && aligned.l1Idx !== undefined && aligned.l2Idx !== undefined) {
        modCount++;
        const originalText = lines1[aligned.l1Idx];
        const modifiedText = lines2[aligned.l2Idx];

        // Custom character-level diffing between the original and changed lines
        const charSegments = calculateCharDiff(originalText, modifiedText);

        const leftItem: LineDiff = {
          type: "modified",
          originalLineNo: aligned.l1Idx + 1,
          modifiedLineNo: aligned.l2Idx + 1,
          text: originalText,
          charSegments: charSegments.filter(seg => seg.type !== "added")
        };

        const rightItem: LineDiff = {
          type: "modified",
          originalLineNo: aligned.l1Idx + 1,
          modifiedLineNo: aligned.l2Idx + 1,
          text: modifiedText,
          charSegments: charSegments.filter(seg => seg.type !== "removed")
        };

        leftPane.push(leftItem);
        rightPane.push(rightItem);

        // Add both to unified listing to make it clear what changed
        unifiedList.push({
          type: "deletion",
          originalLineNo: aligned.l1Idx + 1,
          text: originalText
        });
        unifiedList.push({
          type: "addition",
          modifiedLineNo: aligned.l2Idx + 1,
          text: modifiedText
        });
      } else if (aligned.type === "add" && aligned.l2Idx !== undefined) {
        addCount++;
        const textValue = lines2[aligned.l2Idx];
        const rightItem: LineDiff = {
          type: "addition",
          modifiedLineNo: aligned.l2Idx + 1,
          text: textValue
        };
        // Add blank row on the left side to keep layout grid aligned
        leftPane.push({
          type: "matching",
          text: ""
        });
        rightPane.push(rightItem);
        unifiedList.push(rightItem);
      } else if (aligned.type === "del" && aligned.l1Idx !== undefined) {
        delCount++;
        const textValue = lines1[aligned.l1Idx];
        const leftItem: LineDiff = {
          type: "deletion",
          originalLineNo: aligned.l1Idx + 1,
          text: textValue
        };
        // Add blank row on right to keep layout grid aligned
        leftPane.push(leftItem);
        rightPane.push({
          type: "matching",
          text: ""
        });
        unifiedList.push(leftItem);
      }
    });

    const matchRatio = totalLinesComputed > 0 
      ? Math.round(((totalLinesComputed - (addCount + delCount + modCount * 2)) / totalLinesComputed) * 100) 
      : 100;

    setStats({
      additions: addCount,
      deletions: delCount,
      modifications: modCount,
      matchRatio: Math.max(0, matchRatio)
    });

    setCalculatedDiffs({
      left: leftPane,
      right: rightPane,
      unified: unifiedList
    });
  };

  // Helper characters comparison using LCS
  const calculateCharDiff = (txt1: string, txt2: string) => {
    const segments: { type: "added" | "removed" | "normal"; chars: string }[] = [];
    const n = txt1.length;
    const m = txt2.length;
    if (n * m > MAX_CHAR_DIFF_CELLS) {
      return [
        ...(txt1 ? [{ type: "removed" as const, chars: txt1 }] : []),
        ...(txt2 ? [{ type: "added" as const, chars: txt2 }] : []),
      ];
    }
    const dp = Array(n + 1).fill(null).map(() => Array(m + 1).fill(0));

    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        if (txt1[i - 1] === txt2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
      }
    }

    let i = n;
    let j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && txt1[i - 1] === txt2[j - 1]) {
        segments.push({ type: "normal", chars: txt1[i - 1] });
        i--;
        j--;
      } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
        segments.push({ type: "added", chars: txt2[j - 1] });
        j--;
      } else {
        segments.push({ type: "removed", chars: txt1[i - 1] });
        i--;
      }
    }

    segments.reverse();

    // Group neighboring segments of same type
    const collapsed: { type: "added" | "removed" | "normal"; chars: string }[] = [];
    segments.forEach(seg => {
      if (collapsed.length > 0 && collapsed[collapsed.length - 1].type === seg.type) {
        collapsed[collapsed.length - 1].chars += seg.chars;
      } else {
        collapsed.push(seg);
      }
    });

    return collapsed;
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (textA.length + textB.length > MAX_INPUT_CHARS) {
        setDiffError("The combined input limit is 50,000 characters. Shorten the texts to compare them.");
        setCalculatedDiffs({ left: [], right: [], unified: [] });
        setStats({ additions: 0, deletions: 0, modifications: 0, matchRatio: 100 });
        return;
      }
      setDiffError(null);
      const listA = textA.split(/\r?\n/);
      const listB = textB.split(/\r?\n/);
      calculateLineDiff(listA, listB);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [textA, textB]);

  const handleLoadDemo = () => {
    setTextA(DEMO_TEXT_A);
    setTextB(DEMO_TEXT_B);
  };

  const handleClear = () => {
    setTextA("");
    setTextB("");
    setDiffError(null);
    setCalculatedDiffs({ left: [], right: [], unified: [] });
  };

  const handleFileUpload = (pane: "A" | "B", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (txt) => {
      const content = txt.target?.result as string;
      if (content) {
        if (pane === "A") setTextA(content);
        else setTextB(content);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="diff-checker-parent">
      {/* Top Banner Description */}
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Split className="w-5 h-5 text-indigo-600" /> {dt.title}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {dt.description}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleLoadDemo}
            className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold text-[11px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            {dt.loadDemo || ws.loadDemoData}
          </button>
          
          {(textA || textB) && (
            <button
              onClick={handleClear}
              className="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold text-[11px] uppercase rounded-md tracking-wider transition-colors cursor-pointer flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> {dt.clear || ws.clear}
            </button>
          )}
        </div>
      </div>

      {diffError && (
        <div role="alert" className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {diffError}
        </div>
      )}

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-emerald-50/50 border border-emerald-250/50 rounded-xl p-3 text-center">
          <div className="text-[10px] font-black uppercase text-emerald-800 tracking-wider">{dt.additions || ws.additions}</div>
          <div className="text-2xl font-black text-emerald-950 mt-1">+{stats.additions}</div>
        </div>

        <div className="bg-rose-50/50 border border-rose-250/50 rounded-xl p-3 text-center">
          <div className="text-[10px] font-black uppercase text-rose-800 tracking-wider">{dt.deletions || ws.deletions}</div>
          <div className="text-2xl font-black text-rose-950 mt-1">-{stats.deletions}</div>
        </div>

        <div className="bg-blue-50/50 border border-blue-250/50 rounded-xl p-3 text-center">
          <div className="text-[10px] font-black uppercase text-blue-800 tracking-wider">{dt.modifications || ws.modifications}</div>
          <div className="text-2xl font-black text-blue-950 mt-1">~{stats.modifications}</div>
        </div>

        <div className="bg-amber-50/50 border border-amber-250/50 rounded-xl p-3 text-center">
          <div className="text-[10px] font-black uppercase text-amber-800 tracking-wider">{dt.matchPercentage}</div>
          <div className="text-2xl font-black text-amber-950 mt-1">{stats.matchRatio}%</div>
        </div>
      </div>

      {/* Editor & View Options toggling */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 bg-slate-50 border border-slate-200/60 p-4 rounded-xl">
        <span className="text-xs font-bold text-slate-700">{dt.options || ws.options}:</span>
        <div className="flex gap-1 bg-white border border-slate-200 p-1 rounded-lg">
          <button
            onClick={() => setDiffViewMode("split")}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
              diffViewMode === "split"
                ? "bg-indigo-650 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {dt.splitView || ws.splitView}
          </button>
          <button
            onClick={() => setDiffViewMode("unified")}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
              diffViewMode === "unified"
                ? "bg-indigo-650 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {dt.unifiedView || ws.unifiedView}
          </button>
        </div>
      </div>

      {/* Raw Inputs panel split */}
      {!textA && !textB && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
          {/* Box left */}
          <div className="border border-dashed border-slate-300 rounded-2xl p-6 text-center bg-slate-50/40">
            <FileText className="w-8 h-8 text-indigo-400 mx-auto mb-2.5 animate-pulse" />
            <p className="text-xs font-bold text-slate-700">{dt.originalText || ws.originalText} (A)</p>
            <p className="text-[11px] text-slate-400 mt-1">{dt.pasteText || ws.pasteText}</p>
            <label className="mt-3 inline-block cursor-pointer text-[11px] font-black bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded-lg transition-colors">
              {dt.uploadFile || ws.uploadFile} A
              <input type="file" onChange={(e) => handleFileUpload("A", e)} className="hidden" />
            </label>
          </div>

          {/* Box right */}
          <div className="border border-dashed border-slate-300 rounded-2xl p-6 text-center bg-slate-50/40">
            <Workflow className="w-8 h-8 text-teal-500 mx-auto mb-2.5 animate-pulse" />
            <p className="text-xs font-bold text-slate-700">{dt.modifiedText || ws.modifiedText} (B)</p>
            <p className="text-[11px] text-slate-400 mt-1">{dt.pasteText || ws.pasteText}</p>
            <label className="mt-3 inline-block cursor-pointer text-[11px] font-black bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 px-3 py-1.5 rounded-lg transition-colors">
              {dt.uploadFile || ws.uploadFile} B
              <input type="file" onChange={(e) => handleFileUpload("B", e)} className="hidden" />
            </label>
          </div>
        </div>
      )}

      {/* Interactive side-by-side editing textfields if files are being loaded or entered */}
      {(textA || textB) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="space-y-1.5">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>{dt.originalText || ws.originalText} (A)</span>
              <label className="cursor-pointer text-indigo-650 hover:underline">
                {dt.uploadFile || ws.uploadFile}
                <input type="file" onChange={(e) => handleFileUpload("A", e)} className="hidden" />
              </label>
            </label>
            <textarea
              value={textA}
              onChange={(e) => setTextA(e.target.value)}
              placeholder={dt.pasteOriginalPlaceholder}
              className="w-full h-40 p-3 font-mono text-xs border border-slate-200 bg-slate-50/50 focus:border-indigo-650 rounded-xl focus:ring-4 focus:ring-indigo-150 resize-y font-semibold"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>{dt.modifiedText || ws.modifiedText} (B)</span>
              <label className="cursor-pointer text-teal-600 hover:underline">
                {dt.uploadFile || ws.uploadFile}
                <input type="file" onChange={(e) => handleFileUpload("B", e)} className="hidden" />
              </label>
            </label>
            <textarea
              value={textB}
              onChange={(e) => setTextB(e.target.value)}
              placeholder={dt.pasteModifiedPlaceholder}
              className="w-full h-40 p-3 font-mono text-xs border border-slate-200 bg-slate-50/50 focus:border-indigo-650 rounded-xl focus:ring-4 focus:ring-indigo-150 resize-y font-semibold"
            />
          </div>
        </div>
      )}

      {/* Visual outputs renders */}
      <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-lg bg-slate-950 text-slate-100 flex flex-col">
        {/* Panel header controls */}
        <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-300">
          <span>{dt.comparativeDiagnostics}</span>
          <span className="text-[10px] font-mono bg-slate-800 px-2 py-0.5 rounded tracking-widest text-indigo-400">
            {dt.localEngine}
          </span>
        </div>

        {/* View render engine */}
        <div className="overflow-x-auto min-h-64 font-mono text-xs scroll-smooth max-h-[500px]">
          {!textA && !textB ? (
            <div className="p-12 text-center text-slate-400 font-sans text-xs flex flex-col items-center justify-center gap-2">
              <Info className="w-5 h-5 text-slate-500" />
              <span>{dt.waitingForInput}</span>
            </div>
          ) : textA === textB ? (
            <div className="p-12 text-center text-emerald-400 font-sans text-xs flex flex-col items-center justify-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <span className="font-bold">{dt.noDifferences}</span>
            </div>
          ) : diffViewMode === "split" ? (
            /* SPLIT SIDE BY SIDE RENDERING */
            <div className="min-w-[800px] grid grid-cols-2 divide-x divide-slate-800">
              
              {/* Left Column pane */}
              <div className="bg-slate-950 select-text overflow-hidden">
                <div className="bg-slate-900/60 border-b border-slate-800 px-3 py-1.5 text-[9px] text-slate-400 font-extrabold tracking-wider uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> {dt.originalDocumentA}
                </div>
                
                <div className="divide-y divide-slate-900/40">
                  {calculatedDiffs.left.map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`flex items-start min-h-[22px] group leading-relaxed ${
                        item.type === "deletion" 
                          ? "bg-rose-500/10 text-rose-200" 
                          : item.type === "modified"
                          ? "bg-amber-500/10 text-amber-100"
                          : item.text === "" && item.type === "matching"
                          ? "bg-slate-900/20 opacity-30 select-none cursor-not-allowed"
                          : "hover:bg-slate-900/40"
                      }`}
                    >
                      {/* Line Number rail */}
                      <span className="w-10 text-right pr-2 text-[10px] text-slate-500 select-none py-0.5 border-r border-slate-900 shrink-0 font-bold bg-slate-900/25">
                        {item.originalLineNo || "~"}
                      </span>
                      {/* Sign rail */}
                      <span className="w-5 text-center text-slate-500 select-none py-0.5 shrink-0 font-extrabold bg-slate-900/10 [text-shadow:_0_1px_5px_rgba(0,0,0,0.6)]">
                        {item.type === "deletion" ? "-" : item.type === "modified" ? "~" : " "}
                      </span>
                      {/* Source Text code line */}
                      <span className="px-2 py-0.5 whitespace-pre flex-1 font-semibold leading-relaxed overflow-x-auto">
                        {item.type === "modified" && item.charSegments ? (
                          item.charSegments.map((segment, charIdx) => (
                            <span 
                              key={charIdx} 
                              className={segment.type === "removed" ? "bg-rose-600/45 px-0.5 rounded border border-rose-500/20 font-black text-rose-100" : ""}
                            >
                              {segment.chars}
                            </span>
                          ))
                        ) : (
                          item.text
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column pane */}
              <div className="bg-slate-950 select-text overflow-hidden">
                <div className="bg-slate-900/60 border-b border-slate-800 px-3 py-1.5 text-[9px] text-slate-400 font-extrabold tracking-wider uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> {dt.modifiedDocumentB}
                </div>

                <div className="divide-y divide-slate-900/40">
                  {calculatedDiffs.right.map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`flex items-start min-h-[22px] group leading-relaxed ${
                        item.type === "addition" 
                          ? "bg-emerald-500/10 text-emerald-250" 
                          : item.type === "modified"
                          ? "bg-emerald-500/10 text-emerald-200"
                          : item.text === "" && item.type === "matching"
                          ? "bg-slate-900/20 opacity-30 select-none cursor-not-allowed"
                          : "hover:bg-slate-900/40"
                      }`}
                    >
                      {/* Line Number rail */}
                      <span className="w-10 text-right pr-2 text-[10px] text-slate-500 select-none py-0.5 border-r border-slate-900 shrink-0 font-bold bg-slate-900/25">
                        {item.modifiedLineNo || "~"}
                      </span>
                      {/* Sign rail */}
                      <span className="w-5 text-center text-slate-500 select-none py-0.5 shrink-0 font-extrabold bg-slate-900/10">
                        {item.type === "addition" ? "+" : item.type === "modified" ? "+" : " "}
                      </span>
                      {/* Target Text code line */}
                      <span className="px-2 py-0.5 whitespace-pre flex-1 font-semibold leading-relaxed overflow-x-auto">
                        {item.type === "modified" && item.charSegments ? (
                          item.charSegments.map((segment, charIdx) => (
                            <span 
                              key={charIdx} 
                              className={segment.type === "added" ? "bg-emerald-600/40 px-0.5 rounded border border-emerald-500/20 font-black text-emerald-100" : ""}
                            >
                              {segment.chars}
                            </span>
                          ))
                        ) : (
                          item.text
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            /* UNIFIED INLINE CHRONOLOGICAL EDITS LISTING */
            <div className="bg-slate-950 select-text divide-y divide-slate-900/50">
              {calculatedDiffs.unified.map((item, idx) => {
                const isAdd = item.type === "addition";
                const isDel = item.type === "deletion";
                return (
                  <div 
                    key={idx} 
                    className={`flex items-start min-h-[22px] group ${
                      isAdd 
                        ? "bg-emerald-500/10 text-emerald-300" 
                        : isDel 
                        ? "bg-rose-500/10 text-rose-300" 
                        : "hover:bg-slate-900/35"
                    }`}
                  >
                    {/* Source Line No */}
                    <span className="w-10 text-right pr-2 text-[10px] text-slate-500 select-none py-0.5 border-r border-slate-900 shrink-0 font-bold bg-slate-900/25">
                      {item.originalLineNo || ""}
                    </span>
                    {/* Destination Line No */}
                    <span className="w-10 text-right pr-2 text-[10px] text-slate-500 select-none py-0.5 border-r border-slate-900 shrink-0 font-bold bg-slate-900/25">
                      {item.modifiedLineNo || ""}
                    </span>
                    {/* Sign track */}
                    <span className="w-6 text-center text-slate-500 select-none py-0.5 shrink-0 font-extrabold bg-slate-900/10">
                      {isAdd ? "+" : isDel ? "-" : " "}
                    </span>
                    {/* Text row representation */}
                    <span className="px-2 py-0.5 whitespace-pre flex-1 font-semibold leading-relaxed overflow-x-auto">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

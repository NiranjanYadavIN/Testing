import { useState, useEffect } from "react";
import { 
  Copy, 
  Check, 
  Settings, 
  HelpCircle, 
  AlertCircle, 
  Replace, 
  Hash 
} from "lucide-react";
import { useI18n } from "../i18n";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

interface RegexMatch {
  index: number;
  length: number;
  value: string;
  groups: string[];
}

export default function RegexTester() {
  const { ws, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [pattern, setPattern] = useState("(\\w+)@(\\w+)\\.(\\w+)");
  const [flags, setFlags] = useState({
    g: true,
    i: false,
    m: false,
    s: false,
    u: false
  });
  const [testText, setTestText] = useState(
    "Hello developer! You can email me at dev.support@revatools.example, or contact sales at sales_department@revatools.example. Keep learning!"
  );
  
  // Substitution string
  const [substitution, setSubstitution] = useState("[$1 at domain $2]");
  const [replacedText, setReplacedText] = useState("");

  const [regexError, setRegexError] = useState<string | null>(null);
  const [matches, setMatches] = useState<RegexMatch[]>([]);
  const [matchesTruncated, setMatchesTruncated] = useState(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  // Compute active modifier flags string
  const getFlagsString = () => {
    return Object.entries(flags)
      .filter(([_, active]) => active)
      .map(([key]) => key)
      .join("");
  };

  // Run potentially expensive patterns in a worker so the page remains responsive.
  useEffect(() => {
    if (!pattern) {
      setMatches([]);
      setRegexError(null);
      setReplacedText("");
      setMatchesTruncated(false);
      return;
    }

    if (pattern.length > 256 || testText.length > 10000 || substitution.length > 1000) {
      setRegexError("Limit: 256 pattern characters, 10,000 test-text characters and 1,000 replacement characters.");
      setMatches([]);
      setReplacedText("");
      setMatchesTruncated(false);
      return;
    }

    let worker: Worker | null = null;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    let watchdogTimer: ReturnType<typeof setTimeout> | null = null;
    const activeFlags = getFlagsString();

    debounceTimer = setTimeout(() => {
      try {
        if (typeof Worker === "undefined") {
          throw new Error("This browser does not support isolated regex execution.");
        }
        worker = new Worker(new URL("../workers/regex-tester.worker.ts", import.meta.url), { type: "module" });
      } catch {
        setRegexError("Could not start the safe regex worker in this browser.");
        setMatches([]);
        setReplacedText("");
        return;
      }

      watchdogTimer = setTimeout(() => {
        worker?.terminate();
        worker = null;
        setRegexError("Regex execution timed out. Try a simpler pattern or shorter test text.");
        setMatches([]);
        setReplacedText("");
        setMatchesTruncated(false);
      }, 300);

      worker.onmessage = (event: MessageEvent) => {
        if (watchdogTimer) clearTimeout(watchdogTimer);
        worker?.terminate();
        worker = null;

        if (!event.data?.ok) {
          setRegexError(event.data?.error || "Invalid regular expression.");
          setMatches([]);
          setReplacedText("");
          setMatchesTruncated(false);
          return;
        }

        setRegexError(null);
        setMatches(event.data.matches || []);
        setReplacedText(event.data.replacedText || "");
        setMatchesTruncated(Boolean(event.data.truncated));
      };

      worker.onerror = () => {
        if (watchdogTimer) clearTimeout(watchdogTimer);
        worker?.terminate();
        worker = null;
        setRegexError("Regex worker failed. Check the pattern and try again.");
        setMatches([]);
        setReplacedText("");
        setMatchesTruncated(false);
      };

      worker.postMessage({ pattern, flags: activeFlags, testText, substitution });
    }, 100);

    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      if (watchdogTimer) clearTimeout(watchdogTimer);
      worker?.terminate();
    };
  }, [pattern, flags, testText, substitution]);

  const handleFlagToggle = (flag: "g" | "i" | "m" | "s" | "u") => {
    setFlags((prev) => ({
      ...prev,
      [flag]: !prev[flag]
    }));
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedSection(id);
      setTimeout(() => setCopiedSection(null), 1500);
    });
  };

  const renderHighlights = () => {
    if (!pattern || regexError) {
      return <span className="font-normal">{testText}</span>;
    }

    const elements: any[] = [];
    let lastIndex = 0;
    let keyCounter = 0;

    for (const item of matches) {
      if (item.length === 0 || item.index < lastIndex) continue;
      if (item.index > lastIndex) {
        elements.push(testText.substring(lastIndex, item.index));
      }
      elements.push(
        <span
          key={keyCounter++}
          className="bg-amber-100 text-amber-900 px-1 border border-amber-300 rounded font-bold transition-all shadow-sm"
          title={`Match Index ${item.index}`}
        >
          {item.value}
        </span>
      );
      lastIndex = item.index + item.length;
    }

    if (lastIndex < testText.length) {
      elements.push(testText.substring(lastIndex));
    }

    return elements.length > 0 ? elements : <span className="text-slate-400 italic">{ws.noMatchesFound}</span>;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="regex-tester-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Setup config column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-2 border-b border-slate-200/50">
              <Settings className="w-3.5 h-3.5" /> {ws.settings}
            </h3>

            {/* Pattern Input and Flags bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-3 space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">{ws.regexPattern}:</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 font-mono text-sm font-bold text-slate-400">/</span>
                  <input
                    type="text"
                    value={pattern}
                    onChange={(e) => setPattern(e.target.value)}
                    placeholder="[a-zA-Z0-9]+"
                    className="w-full pl-6 pr-6 py-2.5 font-mono text-sm border border-slate-200 bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                  <span className="absolute right-3.5 font-mono text-sm font-bold text-slate-400">/{getFlagsString()}</span>
                </div>
              </div>

              {/* Flags Selector Toggles */}
              <div className="md:col-span-1 space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">{ws.flags}:</label>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {(["g", "i", "m", "s", "u"] as const).map((flag) => (
                    <button
                      key={flag}
                      onClick={() => handleFlagToggle(flag)}
                      className={`w-8 h-8 rounded-md font-mono text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                        flags[flag]
                          ? "bg-amber-500 text-white shadow-sm"
                          : "bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-700 border border-slate-200/55"
                      }`}
                    >
                      {flag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {regexError && (
              <div className="flex items-start gap-2 p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-500" />
                <div className="font-mono font-bold leading-relaxed">{regexError}</div>
              </div>
            )}
          </div>

          {/* Source Test content */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {ws.testString}
              </label>
              {testText && (
                <button
                  onClick={() => setTestText("")}
                  className="text-xs text-slate-400 hover:text-slate-600 font-semibold cursor-pointer"
                >
                  {ws.clear}
                </button>
              )}
            </div>
            <textarea
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              placeholder="e.g. Test string..."
              className="w-full h-44 p-4 font-mono text-sm border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 rounded-xl leading-relaxed shadow-inner"
            />
          </div>

          {/* Render real-time highlighted match content */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {ws.matchesFound}
            </label>
            <div className="w-full min-h-24 p-4 border border-slate-200 bg-white rounded-xl leading-relaxed font-mono text-sm overflow-x-auto whitespace-pre-wrap">
              {renderHighlights()}
            </div>
          </div>

          {/* Substitution replacement panel */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-2 border-b border-slate-200/50">
              <Replace className="w-3.5 h-3.5" /> {ws.substitution}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">{ws.substitution}:</label>
                <input
                  type="text"
                  value={substitution}
                  onChange={(e) => setSubstitution(e.target.value)}
                  placeholder="[$1 domain]"
                  className="w-full px-3 py-2 font-mono text-xs border border-slate-200 bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 flex justify-between items-center">
                  <span>{ws.outputText}:</span>
                  {replacedText && (
                    <button
                      onClick={() => handleCopyText(replacedText, "substituted")}
                      className="text-amber-600 hover:text-amber-700 font-bold flex items-center gap-1 cursor-pointer text-xs"
                    >
                      {copiedSection === "substituted" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSection === "substituted" ? ws.copied : ws.copy}</span>
                    </button>
                  )}
                </label>
                <div className="w-full min-h-[40px] px-3 py-2 border border-slate-200 bg-white rounded-lg font-mono text-xs text-slate-700 overflow-x-auto select-all">
                  {replacedText || <span className="text-slate-400 italic">{ws.outputText}</span>}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Analysis & Cheat sheet sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Matches Capture Explorer Table */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-1 border-b border-slate-200/50">
              <Hash className="w-4 h-4" /> {ws.matchesFound} ({matches.length})
            </h3>

            {matchesTruncated && <p className="text-[10px] text-amber-700">Showing the first 1,000 matches.</p>}
            {matches.length > 0 ? (
              <div className="max-h-[300px] overflow-y-auto space-y-2.5 pr-1">
                {matches.map((item, idx) => (
                  <div key={idx} className="bg-white border border-slate-200/60 p-3 rounded-lg space-y-1.5 shadow-sm">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="px-1.5 py-0.5 bg-indigo-50 text-indigo-700 rounded font-bold">{ws.matchesFound} #{idx + 1}</span>
                      <span className="text-slate-400 font-mono">{et.regexIndexLabel || "Index:"} {item.index} ({et.regexLenLabel || "Len:"} {item.length})</span>
                    </div>
                    <div className="font-mono text-xs text-slate-800 bg-slate-50 py-1 px-2 rounded break-all border border-slate-100 font-semibold select-all">
                      {item.value}
                    </div>
                    
                    {item.groups.length > 0 && (
                      <div className="space-y-1 pt-1">
                        <div className="text-[9px] uppercase font-bold text-slate-400">{ws.capturedGroups}:</div>
                        <div className="space-y-1">
                          {item.groups.map((grp, gidx) => (
                            <div key={gidx} className="flex items-center gap-2 text-[11px] font-mono bg-amber-50/30 border border-amber-100 px-2 py-0.5 rounded leading-tight">
                              <span className="text-amber-700 font-bold">${gidx + 1}:</span>
                              <span className="text-slate-600 font-medium break-all select-all">{grp || <span className="italic text-slate-400">{et.regexEmptyGroup || "empty"}</span>}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-slate-400 font-mono text-xs text-center py-10 italic">
                {regexError ? (et.regexSyntaxWarning || "Regex syntax warning") : ws.noMatchesFound}
              </div>
            )}
          </div>

          {/* Regex Quick Reference Sheet */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-2 border-b border-slate-200/50">
              <HelpCircle className="w-3.5 h-3.5" /> {ws.cheatsheet}
            </h3>
            
            <div className="space-y-2.5 text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center bg-white border border-slate-200/50 px-2 py-1.5 rounded font-mono">
                  <span className="text-indigo-700 font-bold">.</span>
                  <span className="text-slate-500 text-[11px]">{et.regexCheatAnySingle || "Any single character"}</span>
                </div>
                <div className="flex justify-between items-center bg-white border border-slate-200/50 px-2 py-1.5 rounded font-mono">
                  <span className="text-indigo-700 font-bold">\d / \D</span>
                  <span className="text-slate-500 text-[11px]">{et.regexCheatDigit || "Digit / Non-Digit"}</span>
                </div>
                <div className="flex justify-between items-center bg-white border border-slate-200/50 px-2 py-1.5 rounded font-mono">
                  <span className="text-indigo-700 font-bold">\w / \W</span>
                  <span className="text-slate-500 text-[11px]">{et.regexCheatAlpha || "Alphanumeric / Non-Word"}</span>
                </div>
                <div className="flex justify-between items-center bg-white border border-slate-200/50 px-2 py-1.5 rounded font-mono">
                  <span className="text-indigo-700 font-bold">\s / \S</span>
                  <span className="text-slate-500 text-[11px]">{et.regexCheatSpace || "Space / Non-Space"}</span>
                </div>
                <div className="flex justify-between items-center bg-white border border-slate-200/50 px-2 py-1.5 rounded font-mono">
                  <span className="text-indigo-700 font-bold">^ / $</span>
                  <span className="text-slate-500 text-[11px]">{et.regexCheatLine || "Line begin / Line end"}</span>
                </div>
                <div className="flex justify-between items-center bg-white border border-slate-200/50 px-2 py-1.5 rounded font-mono">
                  <span className="text-indigo-700 font-bold">[a-z]</span>
                  <span className="text-slate-500 text-[11px]">{et.regexCheatRange || "Range matching set"}</span>
                </div>
                <div className="flex justify-between items-center bg-white border border-slate-200/50 px-2 py-1.5 rounded font-mono">
                  <span className="text-indigo-700 font-bold">? / * / +</span>
                  <span className="text-slate-500 text-[11px]">{et.regexCheatQuantifiers || "Quantifiers"}</span>
                </div>
                <div className="flex justify-between items-center bg-white border border-slate-200/50 px-2 py-1.5 rounded font-mono">
                  <span className="text-indigo-700 font-bold">(abc)</span>
                  <span className="text-slate-500 text-[11px]">{et.regexCheatGrouping || "Grouping brackets"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

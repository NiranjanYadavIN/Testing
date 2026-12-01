import React, { useState, useRef } from "react";
import { 
  Shuffle, 
  Trash2, 
  Copy, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Users, 
  Trophy, 
  Check, 
  FileText, 
  Settings, 
  RefreshCw,
  Plus
} from "lucide-react";
import { useI18n } from "../i18n";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";
import NumericInput from "../components/NumericInput";

export default function ListRandomizer() {
  const { ws, lang, batch15 } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [inputText, setInputText] = useState<string>(
    "Apple\nBanana\nCherry\nDate\nElderberry\nFig\nGrape\nHoneydew"
  );
  const [shuffledList, setShuffledList] = useState<string[]>([]);
  const [randomizedGroups, setRandomizedGroups] = useState<string[][]>([]);
  const [randomWinners, setRandomWinners] = useState<string[]>([]);
  
  // Settings
  const [cleanEmpty, setCleanEmpty] = useState<boolean>(true);
  const [cleanTrim, setCleanTrim] = useState<boolean>(true);
  const [cleanDuplicates, setCleanDuplicates] = useState<boolean>(false);
  const [outputSeparator, setOutputSeparator] = useState<"newline" | "comma" | "semicolon" | "numbered" | "custom">("newline");
  const [customSeparator, setCustomSeparator] = useState<string>(" | ");
  
  // Grouping settings
  const [groupCount, setGroupCount] = useState<number>(3);
  const [groupMode, setGroupMode] = useState<"num-groups" | "group-size">("num-groups");
  
  // Drawing settings
  const [drawCount, setDrawCount] = useState<number>(1);
  const [allowDuplicateWinners, setAllowDuplicateWinners] = useState<boolean>(false);

  // Status & states
  const [activeTab, setActiveTab] = useState<"shuffle" | "groups" | "draw">("shuffle");
  const [copiedText, setCopiedText] = useState<boolean>(false);

  const parseList = (): string[] => {
    if (!inputText) return [];
    let items = inputText.split(/\r?\n/);
    
    if (cleanTrim) {
      items = items.map(item => item.trim());
    }
    if (cleanEmpty) {
      items = items.filter(item => item !== "");
    }
    if (cleanDuplicates) {
      items = Array.from(new Set(items));
    }
    return items;
  };

  const handleShuffle = () => {
    const list = parseList();
    if (list.length === 0) return;

    // Fisher-Yates shuffle
    const shuffled = [...list];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    setShuffledList(shuffled);
    // Reset other results to avoid confusion
    setRandomizedGroups([]);
    setRandomWinners([]);
  };

  const handleGenerateGroups = () => {
    const list = parseList();
    if (list.length === 0) return;

    // First shuffle the items randomly
    const shuffled = [...list];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const groups: string[][] = [];
    if (groupMode === "num-groups") {
      const n = Math.max(1, groupCount);
      for (let i = 0; i < n; i++) {
        groups.push([]);
      }
      shuffled.forEach((item, index) => {
        groups[index % n].push(item);
      });
    } else {
      const size = Math.max(1, groupCount);
      for (let i = 0; i < shuffled.length; i += size) {
        groups.push(shuffled.slice(i, i + size));
      }
    }

    setRandomizedGroups(groups);
    // Reset other results
    setShuffledList([]);
    setRandomWinners([]);
  };

  const handleDrawWinners = () => {
    const list = parseList();
    if (list.length === 0) return;

    const count = Math.min(list.length, Math.max(1, drawCount));
    const winners: string[] = [];
    const pool = [...list];

    if (allowDuplicateWinners) {
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        winners.push(pool[randomIndex]);
      }
    } else {
      for (let i = 0; i < count; i++) {
        if (pool.length === 0) break;
        const randomIndex = Math.floor(Math.random() * pool.length);
        winners.push(pool.splice(randomIndex, 1)[0]);
      }
    }

    setRandomWinners(winners);
    // Reset other results
    setShuffledList([]);
    setRandomizedGroups([]);
  };

  const formatShuffledOutput = (): string => {
    if (shuffledList.length === 0) return "";
    switch (outputSeparator) {
      case "comma":
        return shuffledList.join(", ");
      case "semicolon":
        return shuffledList.join("; ");
      case "numbered":
        return shuffledList.map((item, idx) => `${idx + 1}. ${item}`).join("\n");
      case "custom":
        return shuffledList.join(customSeparator);
      case "newline":
      default:
        return shuffledList.join("\n");
    }
  };

  const handleCopyText = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleClearInput = () => {
    setInputText("");
    setShuffledList([]);
    setRandomizedGroups([]);
    setRandomWinners([]);
  };

  const loadDemoData = () => {
    setInputText(
      "Sophia Miller\nJackson Davis\nOlivia Garcia\nLiam Martinez\nEmma Rodriguez\nLucas Smith\nAva Hernandez\nNoah Williams\nIsabella Johnson\nOliver Brown"
    );
  };

  return (
    <div className="space-y-8" id="list-randomizer-root">
      
      {/* Editor & Main UI Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Input area & Settings (span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Input list panel */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-emerald-500" />
                {ws.rawItemList}
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={loadDemoData}
                  className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer"
                >
                  {ws.loadDemoData}
                </button>
                <span className="text-slate-300">|</span>
                <button
                  onClick={handleClearInput}
                  className="text-[10px] text-rose-500 font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  {ws.clear}
                </button>
              </div>
            </div>

            <div className="relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={et.enterOneItemPerLine}
                rows={10}
                className="w-full p-3 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition text-slate-700 dark:text-slate-300 leading-normal"
              />
              <div className="absolute bottom-3 right-3 text-[10px] text-slate-400 font-mono bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-800">
                {ws.lines}: {inputText.split("\n").length}
              </div>
            </div>

            {/* List cleaning adjustments */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              <label className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={cleanTrim}
                  onChange={(e) => setCleanTrim(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 accent-indigo-600"
                />
                <span>{ws.trimSpaces}</span>
              </label>
              <label className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={cleanEmpty}
                  onChange={(e) => setCleanEmpty(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 accent-indigo-600"
                />
                <span>{ws.skipEmpty}</span>
              </label>
              <label className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={cleanDuplicates}
                  onChange={(e) => setCleanDuplicates(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 accent-indigo-600"
                />
                <span>{ws.uniqueOnly}</span>
              </label>
            </div>
          </div>

          {/* Randomizer Mode configuration panel */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-5">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-indigo-500" />
              {ws.options}
            </h3>

            {/* Top operational switches tab selector */}
            <div className="flex p-1 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl">
              <button
                onClick={() => setActiveTab("shuffle")}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition flex items-center justify-center space-x-1 cursor-pointer ${activeTab === "shuffle" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{ws.shuffle}</span>
              </button>
              <button
                onClick={() => setActiveTab("groups")}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition flex items-center justify-center space-x-1 cursor-pointer ${activeTab === "groups" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>{ws.groups}</span>
              </button>
              <button
                onClick={() => setActiveTab("draw")}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition flex items-center justify-center space-x-1 cursor-pointer ${activeTab === "draw" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>{ws.drawWinners}</span>
              </button>
            </div>

            {/* TAB CONTENT 1: Shuffle parameters */}
            {activeTab === "shuffle" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block">{ws.outputFormat}</label>
                  <select
                    value={outputSeparator}
                    onChange={(e: any) => setOutputSeparator(e.target.value)}
                    className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                  >
                    <option value="newline">{et.newLineSeparated}</option>
                    <option value="comma">{et.commaSeparated}</option>
                    <option value="semicolon">{et.semicolonSeparated}</option>
                    <option value="numbered">{et.numberedList}</option>
                    <option value="custom">{et.customSeparatorSymbol}</option>
                  </select>
                </div>

                {outputSeparator === "custom" && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">{et.customSeparatorSymbol}</label>
                    <input
                      type="text"
                      value={customSeparator}
                      onChange={(e) => setCustomSeparator(e.target.value)}
                      className="w-full p-2 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                      placeholder="e.g. ' - ' or ' | '"
                    />
                  </div>
                )}

                <button
                  onClick={handleShuffle}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>{ws.randomize}</span>
                </button>
              </div>
            )}

            {/* TAB CONTENT 2: Groups parameters */}
            {activeTab === "groups" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">{ws.groupingStrategy}</label>
                    <select
                      value={groupMode}
                      onChange={(e: any) => setGroupMode(e.target.value)}
                      className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                    >
                      <option value="num-groups">{et.setNumGroups}</option>
                      <option value="group-size">{et.setGroupSize}</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">
                      {groupMode === "num-groups" ? ws.groups : ws.quantity}
                    </label>
                    <NumericInput
                      min={1}
                      max={100}
                      integer
                      value={groupCount}
                      onValueChange={setGroupCount}
                      className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerateGroups}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Users className="w-4 h-4" />
                  <span>{ws.groups}</span>
                </button>
              </div>
            )}

            {/* TAB CONTENT 3: Draw winners parameters */}
            {activeTab === "draw" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">{ws.itemsToDraw}</label>
                    <NumericInput
                      min={1}
                      max={50}
                      integer
                      value={drawCount}
                      onValueChange={setDrawCount}
                      className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">{et.allowRedrawing}</label>
                    <div className="flex h-9 items-center">
                      <label className="flex items-center space-x-1.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={allowDuplicateWinners}
                          onChange={(e) => setAllowDuplicateWinners(e.target.checked)}
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4 accent-indigo-600"
                        />
                        <span>{et.allowDuplicates}</span>
                      </label>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleDrawWinners}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Trophy className="w-4 h-4" />
                  <span>{ws.drawWinners}</span>
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Right Column - Outputs Display Area (span 7) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between h-full">
          
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 flex flex-col flex-1">
            
            {/* Display Viewport Header */}
            <div className="flex flex-wrap justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4 mb-4 gap-2">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Shuffle className="w-4 h-4 text-indigo-500" />
                {et.randomizationOutputDisplay}
              </h3>
            </div>

            {/* Display viewport results stage */}
            <div className="flex-1 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-150 dark:border-slate-850 min-h-[380px] flex flex-col p-4 relative justify-center">
              
              {/* No data state placeholder */}
              {shuffledList.length === 0 && randomizedGroups.length === 0 && randomWinners.length === 0 ? (
                <div className="text-center p-6 space-y-2">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center mx-auto text-slate-400">
                    <Shuffle className="w-5 h-5 animate-pulse" />
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{et.noRandomizedOutput}</span>
                  <span className="text-[10px] text-slate-400 block max-w-xs mx-auto">
                    {et.fillInputPrompt}
                  </span>
                </div>
              ) : null}

              {/* Mode 1: Shuffled Flat List View */}
              {shuffledList.length > 0 && (
                <div className="h-full flex flex-col justify-between space-y-4">
                  <div className="flex-1 overflow-y-auto max-h-[420px] bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-150 dark:border-slate-850">
                    <div className="text-xs font-mono space-y-1.5">
                      {shuffledList.map((item, index) => (
                        <div 
                          key={index} 
                          className="flex items-center space-x-2 py-1 px-2 hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded transition"
                        >
                          <span className="text-[10px] text-indigo-400 font-bold font-mono">
                            {(index + 1).toString().padStart(2, "0")}
                          </span>
                          <span className="text-slate-700 dark:text-slate-300 font-semibold">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-150 dark:border-slate-850">
                    <span className="text-xs text-slate-400">{ws.secureIsolationTitle}</span>
                    <button
                      onClick={() => handleCopyText(formatShuffledOutput())}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedText ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>{ws.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>{ws.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Mode 2: Shuffled Groups View */}
              {randomizedGroups.length > 0 && (
                <div className="h-full flex flex-col justify-between space-y-4">
                  <div className="flex-1 overflow-y-auto max-h-[420px] grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {randomizedGroups.map((group, groupIdx) => (
                      <div 
                        key={groupIdx} 
                        className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-150 dark:border-slate-850 space-y-2"
                      >
                        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-1.5">
                          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                            {ws.groups} {(groupIdx + 1).toString().padStart(2, "0")}
                          </span>
                          <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 dark:text-slate-400 font-bold">
                            {group.length} items
                          </span>
                        </div>
                        <div className="text-xs space-y-1 font-mono">
                          {group.length === 0 ? (
                            <span className="text-slate-400 italic">{batch15.noItemsAssigned}</span>
                          ) : (
                            group.map((item, idx) => (
                              <div key={idx} className="text-slate-700 dark:text-slate-300 py-0.5 font-semibold">
                                • {item}
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-150 dark:border-slate-850">
                    <span className="text-xs text-slate-400">{ws.secureIsolationTitle}</span>
                    <button
                      onClick={() => {
                        const groupedText = randomizedGroups
                          .map((group, idx) => `Group ${idx + 1}:\n${group.map(item => `  - ${item}`).join("\n")}`)
                          .join("\n\n");
                        handleCopyText(groupedText);
                      }}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedText ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>{ws.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>{ws.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Mode 3: Shuffled Draw Winners View */}
              {randomWinners.length > 0 && (
                <div className="h-full flex flex-col justify-between space-y-4">
                  <div className="flex-1 flex flex-col justify-center items-center py-6 space-y-4 max-h-[420px]">
                    <div className="flex justify-center flex-wrap gap-3">
                      {randomWinners.map((winner, index) => (
                        <div 
                          key={index}
                          className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border border-indigo-150 dark:border-indigo-900/50 rounded-2xl px-6 py-4 text-center shadow-sm relative overflow-hidden min-w-[140px]"
                        >
                          <div className="absolute top-0 right-0 p-1">
                            <Trophy className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                          </div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mb-1">
                            #{index + 1}
                          </span>
                          <span className="text-sm font-bold text-slate-800 dark:text-slate-100 block">
                            {winner}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-150 dark:border-slate-850">
                    <span className="text-xs text-slate-400">{ws.secureIsolationTitle}</span>
                    <button
                      onClick={() => handleCopyText(randomWinners.join(", "))}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedText ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>{ws.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>{ws.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

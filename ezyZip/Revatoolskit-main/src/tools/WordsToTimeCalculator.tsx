import React, { useState, useEffect, useMemo } from "react";
import { 
  Clock, 
  BookOpen, 
  Mic, 
  Volume2, 
  Tv, 
  Headphones, 
  Share2, 
  Copy, 
  Check, 
  RotateCcw, 
  FileText, 
  Sliders, 
  Info,
  Calendar,
  Sparkles,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Target
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

// Predefined Reading/Speaking modes with default WPM
interface ReadingMode {
  id: string;
  name: string;
  description: string;
  defaultWpm: number;
  icon: React.ComponentType<any>;
}

const READING_MODES: ReadingMode[] = [
  {
    id: "silent",
    name: "Silent Reading",
    description: "Average speed for quiet reading of articles, books, and documents.",
    defaultWpm: 230,
    icon: BookOpen,
  },
  {
    id: "aloud",
    name: "Reading Aloud",
    description: "Average speed for speaking, reading books aloud, or narration.",
    defaultWpm: 150,
    icon: Mic,
  },
  {
    id: "presentation",
    name: "Presentation / Speech",
    description: "Slower, deliberate pacing for public speaking, slide presentations, or keynotes.",
    defaultWpm: 130,
    icon: Tv,
  },
  {
    id: "podcast",
    name: "Podcast / Conversational",
    description: "Friendly, casual speaking style used by podcasters and chat show hosts.",
    defaultWpm: 160,
    icon: Headphones,
  },
  {
    id: "youtube",
    name: "YouTube Narration",
    description: "Engaging and rhythmic speaking speed suitable for online video voiceovers.",
    defaultWpm: 150,
    icon: Tv,
  },
  {
    id: "ai-voice",
    name: "AI Voice Narration",
    description: "Default target rate for synthetic speech-to-text voice models.",
    defaultWpm: 145,
    icon: Volume2,
  }
];

export default function WordsToTimeCalculator() {
  const { calc, batch1Calc, t, batch9, batch13 } = useI18n();
  const [inputTab, setInputTab] = useState<"paste" | "manual">("paste");
  const [inputText, setInputText] = useState("");
  const [manualWordCount, setManualWordCount] = useState<number>(300);
  const [selectedModeId, setSelectedModeId] = useState("aloud");
  const [customWpm, setCustomWpm] = useState<number>(150);

  const getModeName = (id: string, defaultName: string) => {
    switch (id) {
      case "silent": return batch9.silentReadingMode || defaultName;
      case "aloud": return batch9.readingAloudMode || defaultName;
      case "presentation": return batch9.presentationSpeechMode || defaultName;
      case "podcast": return batch9.podcastConversationalMode || defaultName;
      case "youtube": return batch9.youtubeNarrationMode || defaultName;
      case "ai-voice": return batch9.aiVoiceNarrationMode || defaultName;
      default: return defaultName;
    }
  };
  
  // Interactive Speech Budget Planner state
  const [targetDurationMinutes, setTargetDurationMinutes] = useState<number>(5);
  
  // Utility feedback states
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  // Reset custom WPM when the mode is changed
  const handleModeChange = (modeId: string) => {
    setSelectedModeId(modeId);
    const mode = READING_MODES.find(m => m.id === modeId);
    if (mode) {
      setCustomWpm(mode.defaultWpm);
    }
  };

  // Helper metrics calculated from input text
  const textStats = useMemo(() => {
    const text = inputText;
    if (!text || inputTab === "manual") {
      const words = inputTab === "manual" ? manualWordCount : 0;
      return {
        words,
        charsWithSpaces: Math.round(words * 5.5), // Approximations for manual mode
        charsNoSpaces: Math.round(words * 4.5),
        sentences: Math.max(1, Math.round(words / 15)),
        paragraphs: Math.max(1, Math.round(words / 80)),
        syllables: Math.round(words * 1.4),
        readabilityGrade: 7.0, // Default to 7th grade for placeholder
      };
    }

    const trimmed = text.trim();
    if (!trimmed) {
      return {
        words: 0,
        charsWithSpaces: 0,
        charsNoSpaces: 0,
        sentences: 0,
        paragraphs: 0,
        syllables: 0,
        readabilityGrade: 0,
      };
    }

    const wordsArray = trimmed.split(/\s+/).filter(Boolean);
    const wordsCount = wordsArray.length;
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;

    // Sentence count matching punctuation . ! ? followed by space/end
    const sentenceMatches = text.match(/[.!?]+(\s|$)/g);
    const sentencesCount = sentenceMatches ? sentenceMatches.length : Math.max(1, Math.round(wordsCount / 15));

    // Paragraph count by splits of double/single newlines
    const paragraphsCount = text.split(/\n+/).filter(p => p.trim().length > 0).length || 1;

    // Estimate syllables
    let syllablesCount = 0;
    wordsArray.forEach(word => {
      const cleanWord = word.toLowerCase().replace(/[^a-z]/g, "");
      if (cleanWord.length <= 3) {
        syllablesCount += 1;
      } else {
        const matches = cleanWord.match(/[aeiouy]+/g);
        let wordSyllables = matches ? matches.length : 1;
        if (cleanWord.endsWith("e") && !cleanWord.endsWith("le") && !cleanWord.endsWith("ee")) {
          wordSyllables = Math.max(1, wordSyllables - 1);
        }
        syllablesCount += wordSyllables;
      }
    });

    // Flesch-Kincaid Grade Level approximation
    // 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59
    let readabilityGrade = 0;
    if (wordsCount > 0 && sentencesCount > 0) {
      readabilityGrade = 0.39 * (wordsCount / sentencesCount) + 11.8 * (syllablesCount / wordsCount) - 15.59;
      readabilityGrade = Math.max(1, Math.min(18, Math.round(readabilityGrade * 10) / 10));
    }

    return {
      words: wordsCount,
      charsWithSpaces,
      charsNoSpaces,
      sentences: sentencesCount,
      paragraphs: paragraphsCount,
      syllables: syllablesCount,
      readabilityGrade,
    };
  }, [inputText, inputTab, manualWordCount]);

  // Duration in seconds for selected configuration
  const estimatedSeconds = useMemo(() => {
    if (textStats.words === 0 || customWpm <= 0) return 0;
    return Math.round((textStats.words / customWpm) * 60);
  }, [textStats.words, customWpm]);

  // Convert seconds to H / M / S
  const formattedDuration = useMemo(() => {
    const hours = Math.floor(estimatedSeconds / 3600);
    const minutes = Math.floor((estimatedSeconds % 3600) / 60);
    const seconds = estimatedSeconds % 60;

    return {
      hours,
      minutes,
      seconds,
      formattedText: `${hours > 0 ? `${hours}h ` : ""}${minutes > 0 ? `${minutes}m ` : ""}${seconds}s`,
      longText: `${hours > 0 ? `${hours} hour${hours > 1 ? "s" : ""}, ` : ""}${minutes > 0 ? `${minutes} minute${minutes > 1 ? "s" : ""} and ` : ""}${seconds} second${seconds !== 1 ? "s" : ""}`
    };
  }, [estimatedSeconds]);

  // Handle input text reset
  const handleReset = () => {
    setInputText("");
    setManualWordCount(300);
    handleModeChange("aloud");
    setTargetDurationMinutes(5);
    setCopied(false);
    setShared(false);
  };

  // Copy Results to Clipboard
  const handleCopyResults = () => {
    const reportText = `
=== WORDS TO TIME CALCULATOR REPORT ===
Word Count: ${textStats.words}
Character Count: ${textStats.charsWithSpaces}
Sentence Count: ${textStats.sentences}
Paragraph Count: ${textStats.paragraphs}

Selected Mode: ${READING_MODES.find(m => m.id === selectedModeId)?.name}
Selected Speed: ${customWpm} WPM

Estimated Duration:
- Hours: ${formattedDuration.hours}
- Minutes: ${formattedDuration.minutes}
- Seconds: ${formattedDuration.seconds}
- Summary: ${formattedDuration.formattedText} (${formattedDuration.longText})

--- OTHER ESTIMATES ---
- Silent Reading (230 WPM): ${Math.round((textStats.words / 230) * 60)} seconds
- Reading Aloud (150 WPM): ${Math.round((textStats.words / 150) * 60)} seconds
- Presentation (130 WPM): ${Math.round((textStats.words / 130) * 60)} seconds
- Podcast (160 WPM): ${Math.round((textStats.words / 160) * 60)} seconds

Calculated via RevaToolsKit.com
`;
    navigator.clipboard.writeText(reportText.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Share Results via URL or direct message
  const handleShare = () => {
    const shareMessage = `I estimated the speaking/reading time for my content (${textStats.words} words) using the RevaTools Kit Words to Time Calculator. It will take approx ${formattedDuration.formattedText} to read at ${customWpm} WPM! Check it out at: ${window.location.href}`;
    navigator.clipboard.writeText(shareMessage);
    setShared(true);
    setTimeout(() => setShared(false), 2500);
  };

  // Get readable label for Flesch-Kincaid readability index
  const readabilityLabel = (grade: number) => {
    if (grade <= 0) return "N/A";
    if (grade < 5) return "Very Easy (5th Grade or below)";
    if (grade < 7) return "Easy (6th-7th Grade)";
    if (grade < 9) return "Standard (8th-9th Grade)";
    if (grade < 11) return "Average (10th-11th Grade)";
    if (grade < 13) return "Fairly Difficult (High School)";
    if (grade < 16) return "Difficult (College Student)";
    return "Very Difficult (Academic/Post-Grad)";
  };

  // Speech Budget Planner analysis
  const plannerAnalysis = useMemo(() => {
    const targetWords = Math.round(targetDurationMinutes * customWpm);
    const diff = textStats.words - targetWords;
    const absDiff = Math.abs(diff);
    const diffSeconds = Math.round((absDiff / customWpm) * 60);
    const diffMin = Math.floor(diffSeconds / 60);
    const diffSec = diffSeconds % 60;
    const diffTimeStr = `${diffMin > 0 ? `${diffMin}m ` : ""}${diffSec}s`;

    return {
      targetWords,
      difference: diff,
      status: diff === 0 ? "perfect" : diff > 0 ? "too_long" : "too_short",
      message: diff === 0 
        ? "Your text length is a perfect match for your target duration!"
        : diff > 0 
        ? `Too long by ${absDiff} words. You need to trim or speed up by about ${diffTimeStr} to hit the target.`
        : `Too short by ${absDiff} words. You should add about ${diffTimeStr} of content to hit your target.`,
    };
  }, [targetDurationMinutes, customWpm, textStats.words]);

  // Common conversions dataset
  const commonConversions = [
    { words: 100, silent: "26s", aloud: "40s", speech: "46s" },
    { words: 250, silent: "1m 5s", aloud: "1m 40s", speech: "1m 55s" },
    { words: 500, silent: "2m 10s", aloud: "3m 20s", speech: "3m 50s" },
    { words: 750, silent: "3m 15s", aloud: "5m 0s", speech: "5m 46s" },
    { words: 1000, silent: "4m 20s", aloud: "6m 40s", speech: "7m 41s" },
    { words: 1500, silent: "6m 31s", aloud: "10m 0s", speech: "11m 32s" },
    { words: 2000, silent: "8m 41s", aloud: "13m 20s", speech: "15m 23s" },
    { words: 3000, silent: "13m 2s", aloud: "20m 0s", speech: "23m 4s" },
    { words: 5000, silent: "21m 44s", aloud: "33m 20s", speech: "38m 27s" },
    { words: 7500, silent: "32m 36s", aloud: "50m 0s", speech: "57m 41s" },
    { words: 10000, silent: "43m 28s", aloud: "1h 6m", speech: "1h 16m" }
  ];

  return (
    <div className="space-y-8" id="words-to-time-calculator-root">
      
      {/* Input Tab Navigation */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => { setInputTab("paste"); }}
          className={`flex items-center space-x-2 py-3 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            inputTab === "paste" 
              ? "border-indigo-500 text-indigo-600 dark:text-indigo-400" 
              : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 hover:border-slate-300"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{batch1Calc.pasteText}</span>
        </button>
        <button
          onClick={() => { setInputTab("manual"); }}
          className={`flex items-center space-x-2 py-3 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            inputTab === "manual" 
              ? "border-indigo-500 text-indigo-600 dark:text-indigo-400" 
              : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 hover:border-slate-300"
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>{batch1Calc.wordCountInput}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Inputs & Mode Selector */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Paste / Manual Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-4">
            {inputTab === "paste" ? (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-indigo-500" />
                    Input Document Text
                  </label>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-slate-800 dark:text-emerald-400 dark:border-slate-700 px-2 py-0.5 rounded-md font-bold uppercase">
                    Live Counts
                  </span>
                </div>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste your script, article draft, or presentation outlines here to evaluate accurate speaking and reading times instantly..."
                  className="w-full h-64 p-4 font-sans text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl outline-none text-slate-800 dark:text-slate-200 placeholder-slate-400 resize-y transition"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                    Manual Word Count Selection
                  </label>
                  <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {manualWordCount} Words
                  </span>
                </div>
                
                {/* Numeric input & Slider combination */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-1">
                    <NumericInput
                      min={0}
                      max={100000}
                      integer
                      value={manualWordCount}
                      onValueChange={setManualWordCount}
                      className="w-full p-3 font-mono font-bold text-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl text-center text-slate-800 dark:text-slate-100"
                      placeholder="e.g. 500"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col justify-center">
                    <input
                      type="range"
                      min={10}
                      max={10000}
                      step={10}
                      value={manualWordCount}
                      onChange={(e) => setManualWordCount(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-semibold font-mono mt-1 px-1">
                      <span>10 w</span>
                      <span>2,500 w</span>
                      <span>5,000 w</span>
                      <span>7,500 w</span>
                      <span>10,000 w</span>
                    </div>
                  </div>
                </div>

                {/* Direct quick values select button group */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {[100, 250, 500, 750, 1000, 1500, 2000, 3000, 5000].map((val) => (
                    <button
                      key={val}
                      onClick={() => setManualWordCount(val)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                        manualWordCount === val 
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      {val.toLocaleString()} words
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reading Mode Selector Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-6">
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-500" />
                {batch9.readingModesTitle || "Select Reading & Speaking Profile"}
              </h3>
              <p className="text-xs text-slate-400">
                Choose a preconfigured delivery format to load typical talking and silent reading speeds.
              </p>
            </div>

            {/* Reading Mode Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {READING_MODES.map((mode) => {
                const IconComponent = mode.icon;
                const isSelected = selectedModeId === mode.id;
                return (
                  <button
                    key={mode.id}
                    onClick={() => handleModeChange(mode.id)}
                    className={`p-4 rounded-xl text-left border cursor-pointer transition flex flex-col justify-between space-y-2 h-32 ${
                      isSelected 
                        ? "bg-indigo-50/70 border-indigo-300 dark:bg-indigo-950/20 dark:border-indigo-800 ring-2 ring-indigo-500/20"
                        : "bg-slate-50/50 border-slate-200 hover:bg-slate-50 hover:border-slate-300 dark:bg-slate-950/40 dark:border-slate-800 dark:hover:bg-slate-900"
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <div className={`p-2 rounded-lg ${
                        isSelected ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      }`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                        {mode.defaultWpm} WPM
                      </span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        {getModeName(mode.id, mode.name)}
                      </h4>
                      <p className="text-[10px] text-slate-400 line-clamp-2 leading-tight">
                        {mode.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom WPM Adjuster Slider */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Granular Speed Fine-Tuning
                </span>
                <div className="flex items-center space-x-1">
                  <NumericInput
                    min={1}
                    max={1000}
                    integer
                    value={customWpm}
                    onValueChange={setCustomWpm}
                    className="w-16 px-1.5 py-1 text-center font-mono text-xs font-bold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded text-slate-800 dark:text-slate-100 focus:outline-indigo-500"
                  />
                  <span className="text-[10px] font-bold text-slate-400">WPM</span>
                </div>
              </div>

              <div className="space-y-1">
                <input
                  type="range"
                  min={50}
                  max={600}
                  step={5}
                  value={customWpm}
                  onChange={(e) => setCustomWpm(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[9px] font-mono text-slate-400 font-semibold px-1">
                  <span>50 WPM (Slow)</span>
                  <span>150 (Conversational)</span>
                  <span>250 (Fast reading)</span>
                  <span>400+ (Speed reading)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Speech Word-Budget Planner Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Target className="w-4 h-4 text-rose-500 animate-bounce" />
              Interactive Speech Duration Planner
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Need your script to fit inside a precise speech slot or advertising slot? Input your target speaking limit, and we'll calculate your exact word budget!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
                  Target Speech Duration
                </label>
                <div className="flex items-center space-x-2">
                  <NumericInput
                    min={1}
                    max={120}
                    integer
                    value={targetDurationMinutes}
                    onValueChange={setTargetDurationMinutes}
                    className="w-24 p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-center text-sm font-bold text-slate-800 dark:text-slate-100"
                  />
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{batch13.minutesDuration}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 flex flex-col justify-center space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{batch13.estimatedWordBudget}</span>
                <span className="text-base font-bold text-indigo-600 dark:text-indigo-400">
                  {plannerAnalysis.targetWords} Words
                </span>
                <span className="text-[10px] text-slate-500">
                  Required at speed {customWpm} WPM
                </span>
              </div>
            </div>

            {/* Analysis Banner */}
            {textStats.words > 0 && (
              <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                plannerAnalysis.status === "perfect"
                  ? "bg-emerald-50 border-emerald-100 text-emerald-800 dark:bg-slate-800 dark:border-slate-700 dark:text-emerald-300"
                  : plannerAnalysis.status === "too_long"
                  ? "bg-rose-50 border-rose-100 text-rose-800 dark:bg-slate-800 dark:border-slate-700 dark:text-rose-300"
                  : "bg-amber-50 border-amber-100 text-amber-800 dark:bg-slate-800 dark:border-slate-700 dark:text-amber-300"
              }`}>
                <div className="font-bold flex items-center gap-1 mb-1">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>Duration Evaluation:</span>
                </div>
                <span>{plannerAnalysis.message}</span>
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Primary Results Display */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Stopwatch Countdown Display */}
          <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-850 p-6 text-white space-y-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 transform translate-x-10 -translate-y-6 pointer-events-none">
              <Clock className="w-56 h-56" />
            </div>

            <div className="flex justify-between items-center relative z-10">
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold tracking-wider px-2.5 py-1 rounded-full uppercase flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                Estimated Duration
              </span>
              <span className="text-xs font-mono text-slate-400 font-bold">
                {customWpm} WPM Pacing
              </span>
            </div>

            {/* Simulated Digital Counter */}
            <div className="py-6 flex justify-center items-center gap-4 relative z-10">
              <div className="flex flex-col items-center">
                <div className="bg-slate-800 px-4 py-3 rounded-xl font-mono text-4xl md:text-5xl font-black text-indigo-400 shadow-inner">
                  {String(formattedDuration.hours).padStart(2, "0")}
                </div>
                <span className="text-[10px] text-slate-400 font-bold font-mono mt-1 uppercase">{calc.hours}</span>
              </div>
              <span className="text-2xl font-bold font-mono text-slate-500">:</span>
              <div className="flex flex-col items-center">
                <div className="bg-slate-800 px-4 py-3 rounded-xl font-mono text-4xl md:text-5xl font-black text-indigo-400 shadow-inner">
                  {String(formattedDuration.minutes).padStart(2, "0")}
                </div>
                <span className="text-[10px] text-slate-400 font-bold font-mono mt-1 uppercase">{calc.minutes}</span>
              </div>
              <span className="text-2xl font-bold font-mono text-slate-500">:</span>
              <div className="flex flex-col items-center">
                <div className="bg-slate-800 px-4 py-3 rounded-xl font-mono text-4xl md:text-5xl font-black text-indigo-400 shadow-inner">
                  {String(formattedDuration.seconds).padStart(2, "0")}
                </div>
                <span className="text-[10px] text-slate-400 font-bold font-mono mt-1 uppercase">{calc.seconds}</span>
              </div>
            </div>

            {/* Interactive duration visualizer */}
            {estimatedSeconds > 0 && (
              <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 relative z-10 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    {calc.summary}:
                  </span>
                </div>
                <p className="text-xs text-indigo-200 leading-relaxed font-sans">
                  At this pace, delivering your <strong className="text-white font-black">{textStats.words} words</strong> will require <strong className="text-white font-black">{formattedDuration.longText}</strong> in absolute speaking/reading time.
                </p>
              </div>
            )}

            {/* Reset, Copy, and Share Utility Buttons */}
            <div className="grid grid-cols-3 gap-2 relative z-10 pt-2">
              <button
                onClick={handleCopyResults}
                disabled={textStats.words === 0}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition text-white px-3 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? calc.copied : calc.copy}</span>
              </button>
              <button
                onClick={handleShare}
                disabled={textStats.words === 0}
                className="bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition text-white px-3 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1 cursor-pointer"
              >
                {shared ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{shared ? "Shared!" : "Share Link"}</span>
              </button>
              <button
                onClick={handleReset}
                className="bg-slate-800 hover:bg-slate-700 transition text-slate-300 px-3 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{calc.reset}</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Statistics Grid */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-4">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              Live Text Analyzer Heuristics
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{batch13.wordsCount}</span>
                <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                  {textStats.words}
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{batch13.charactersCount}</span>
                <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                  {textStats.charsWithSpaces} <span className="text-[10px] font-normal text-slate-400">({textStats.charsNoSpaces} spaces excl.)</span>
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{batch13.sentencesCount}</span>
                <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                  {textStats.sentences}
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{batch13.paragraphsCount}</span>
                <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                  {textStats.paragraphs}
                </span>
              </div>
            </div>

            {/* Readability Score */}
            <div className="bg-slate-50 dark:bg-slate-950/50 rounded-xl p-3 border border-slate-100 dark:border-slate-800 space-y-1.5">
              <div className="flex justify-between items-center text-[10px]">
                <span className="font-bold text-slate-400 uppercase">Readability Index (Flesch-Kincaid)</span>
                {textStats.readabilityGrade > 0 && (
                  <span className="bg-indigo-50 text-indigo-700 dark:bg-slate-800 dark:text-indigo-400 font-mono font-bold px-1.5 py-0.2 rounded">
                    Grade {textStats.readabilityGrade}
                  </span>
                )}
              </div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {textStats.words === 0 ? "No text provided yet." : readabilityLabel(textStats.readabilityGrade)}
              </div>
              <p className="text-[10px] text-slate-400 leading-snug">
                Approximates educational standards needed to comprehend your content based on syllables density and sentence complexity lengths.
              </p>
            </div>
          </div>

          {/* Mode Comparisons List */}
          {textStats.words > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-3">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Delivery Duration Comparison
              </h4>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {READING_MODES.map((mode) => {
                  const modeSeconds = Math.round((textStats.words / mode.defaultWpm) * 60);
                  const modeMin = Math.floor(modeSeconds / 60);
                  const modeSec = modeSeconds % 60;
                  const timeString = `${modeMin > 0 ? `${modeMin}m ` : ""}${modeSec}s`;
                  return (
                    <div key={mode.id} className="flex justify-between items-center py-2.5">
                      <span className="text-slate-600 dark:text-slate-300 font-medium">
                        {getModeName(mode.id, mode.name)} ({mode.defaultWpm} WPM)
                      </span>
                      <span className="font-mono font-extrabold text-indigo-600 dark:text-indigo-400">
                        {timeString}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Common Conversions Lookup Section */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-4">
        <h3 className="text-lg font-bold font-display text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
          <Calendar className="text-amber-500 w-5 h-5" />
          Common Words-to-Time Lookup Chart
        </h3>
        <p className="text-xs text-slate-400">
          A handy lookup chart for standard length intervals. Times are calculated using default pacing parameters: Silent Reading at 230 WPM, Reading Aloud at 150 WPM, and Presentations at 130 WPM.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-500 dark:text-slate-400">
            <thead className="bg-slate-50 dark:bg-slate-950 font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider text-[10px] border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3.5">{batch13.wordCount}</th>
                <th className="p-3.5">Silent Reading (230 WPM)</th>
                <th className="p-3.5">Reading Aloud (150 WPM)</th>
                <th className="p-3.5">Presentation / Speech (130 WPM)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {commonConversions.map((conv, idx) => (
                <tr 
                  key={conv.words} 
                  className={`hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition ${
                    textStats.words >= conv.words && (idx === commonConversions.length - 1 || textStats.words < commonConversions[idx + 1].words)
                      ? "bg-indigo-50/25 dark:bg-indigo-950/10 font-medium" 
                      : ""
                  }`}
                >
                  <td className="p-3.5 font-bold text-slate-800 dark:text-slate-200">
                    {conv.words.toLocaleString()} words
                  </td>
                  <td className="p-3.5 font-mono text-emerald-600 dark:text-emerald-400 font-bold">{conv.silent}</td>
                  <td className="p-3.5 font-mono text-indigo-600 dark:text-indigo-400 font-bold">{conv.aloud}</td>
                  <td className="p-3.5 font-mono text-rose-600 dark:text-rose-400 font-bold">{conv.speech}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

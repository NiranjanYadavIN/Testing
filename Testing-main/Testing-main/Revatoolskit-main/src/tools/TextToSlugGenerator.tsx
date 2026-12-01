import React, { useState, useEffect } from "react";
import { 
  Link as LinkIcon, 
  Copy, 
  Check, 
  RotateCcw, 
  Settings, 
  Sparkles, 
  Layers, 
  List, 
  History, 
  Trash2, 
  Download, 
  FileText,
  HelpCircle,
  Hash,
  ArrowRight
} from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

// Common SEO stop words to optionally filter out
const DEFAULT_STOP_WORDS = [
  "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "arent", 
  "as", "at", "be", "because", "been", "before", "being", "below", "between", "both", "but", "by", 
  "cant", "cannot", "could", "couldnt", "did", "didnt", "do", "does", "doesnt", "doing", "dont", 
  "down", "during", "each", "few", "for", "from", "further", "had", "hadnt", "has", "hasnt", "have", 
  "havent", "having", "he", "hed", "hell", "hes", "her", "here", "heres", "hers", "herself", "him", 
  "himself", "his", "how", "hows", "i", "id", "ill", "im", "ive", "if", "in", "into", "is", "isnt", 
  "it", "its", "itself", "lets", "me", "more", "most", "mustnt", "my", "myself", "no", "nor", "not", 
  "of", "off", "on", "once", "only", "or", "other", "ought", "our", "ours", "ourselves", "out", "over", 
  "own", "same", "shant", "she", "shed", "shell", "shes", "should", "shouldnt", "so", "some", "such", 
  "than", "that", "thats", "the", "their", "theirs", "them", "themselves", "then", "there", "theres", 
  "these", "they", "theyd", "theyll", "theyre", "theyve", "this", "those", "through", "to", "too", 
  "under", "until", "up", "very", "was", "wasnt", "we", "wed", "well", "were", "weve", "werent", 
  "what", "whats", "when", "whens", "where", "wheres", "which", "while", "who", "whos", "whom", 
  "why", "whys", "with", "wont", "would", "wouldnt", "you", "youd", "youll", "youre", "youve", 
  "your", "yours", "yourself", "yourselves"
];

interface SlugHistoryItem {
  id: string;
  original: string;
  slug: string;
  timestamp: string;
}

export default function TextToSlugGenerator() {
  const { batch7SocialText: t, lang } = useI18n();
  const et = getExtraToolTranslations(lang);

  // Input settings
  const [inputText, setInputText] = useState("");
  const [activeTab, setActiveTab] = useState<"single" | "bulk">("single");

  // Single settings
  const [separator, setSeparator] = useState("-");
  const [casing, setCasing] = useState<"lower" | "upper" | "preserve">("lower");
  const [removeStopWords, setRemoveStopWords] = useState(false);
  const [stripNumbers, setStripNumbers] = useState(false);
  const [trimDuplicates, setTrimDuplicates] = useState(true);
  const [customDomain, setCustomDomain] = useState("mysite.com");
  const [customPrefix, setCustomPrefix] = useState("blog");

  // Bulk input settings
  const [bulkInput, setBulkInput] = useState("");
  const [bulkOutput, setBulkOutput] = useState<string[]>([]);

  // Clipboard copies
  const [copied, setCopied] = useState(false);
  const [bulkCopied, setBulkCopied] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // History list
  const [history, setHistory] = useState<SlugHistoryItem[]>([]);

  // Load history from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("text_to_slug_history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse slug generator history:", e);
    }
  }, []);

  // Save history helper
  const saveHistory = (items: SlugHistoryItem[]) => {
    setHistory(items);
    try {
      localStorage.setItem("text_to_slug_history", JSON.stringify(items));
    } catch (e) {
      console.error("Failed to write slug history to localStorage:", e);
    }
  };

  // Advanced unicode replacement map for standard European accented glyphs
  const transliterateAccents = (str: string): string => {
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Strip diacritics
      .replace(/[æÆ]/g, "ae")
      .replace(/[œŒ]/g, "oe")
      .replace(/[ß]/g, "ss")
      .replace(/[øØ]/g, "o")
      .replace(/[łŁ]/g, "l")
      .replace(/[ñÑ]/g, "n")
      .replace(/[çÇ]/g, "c");
  };

  // Master conversion function
  const generateSlug = (text: string): string => {
    if (!text) return "";

    // Step 1: Transliterate common diacritics
    let result = transliterateAccents(text);

    // Step 2: Handle casing preferences
    if (casing === "lower") {
      result = result.toLowerCase();
    } else if (casing === "upper") {
      result = result.toUpperCase();
    }

    // Step 3: Remove stop words if configured
    if (removeStopWords) {
      const words = result.split(/\s+/);
      const filteredWords = words.filter(word => {
        const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/g, "");
        return !DEFAULT_STOP_WORDS.includes(cleanWord);
      });
      // Fallback if filtering removes absolutely everything
      if (filteredWords.length > 0) {
        result = filteredWords.join(" ");
      }
    }

    // Step 4: Handle standard word extraction
    // Replace non-alphanumeric (except standard spaces and existing separator matches) with spaces
    if (stripNumbers) {
      result = result.replace(/[^a-zA-Z\s]/g, " ");
    } else {
      result = result.replace(/[^a-zA-Z0-9\s]/g, " ");
    }

    // Step 5: Replace spaces with selected separator
    const wordsArray = result.trim().split(/\s+/);
    let slugOutput = wordsArray.join(separator);

    // Step 6: Condense duplicate separators if requested
    if (trimDuplicates && separator !== "") {
      const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const sepEscaped = escapeRegExp(separator);
      const duplicateRegex = new RegExp(`${sepEscaped}+`, "g");
      slugOutput = slugOutput.replace(duplicateRegex, separator);
    }

    return slugOutput;
  };

  // Compiled single slug
  const activeSlug = generateSlug(inputText);

  // Trigger history save when user pauses or enters a stable final slug
  useEffect(() => {
    if (!inputText.trim() || activeTab === "bulk") return;

    const timer = setTimeout(() => {
      const currentSlug = activeSlug;
      if (!currentSlug) return;

      // Avoid writing duplicates as consecutive entries
      const alreadyExists = history.some(
        item => item.slug === currentSlug || item.original === inputText.trim()
      );
      if (alreadyExists) return;

      const newItem: SlugHistoryItem = {
        id: Math.random().toString(36).substring(2, 9),
        original: inputText.trim(),
        slug: currentSlug,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      const updated = [newItem, ...history.slice(0, 19)]; // limit to 20 logs
      saveHistory(updated);
    }, 1500); // Debounce history saves by 1.5 seconds

    return () => clearTimeout(timer);
  }, [inputText, activeSlug, casing, separator, removeStopWords, stripNumbers, trimDuplicates, activeTab]);

  // Handle bulk conversion
  useEffect(() => {
    if (activeTab !== "bulk") return;
    if (!bulkInput.trim()) {
      setBulkOutput([]);
      return;
    }

    const lines = bulkInput.split("\n");
    const outputs = lines.map(line => generateSlug(line));
    setBulkOutput(outputs);
  }, [bulkInput, casing, separator, removeStopWords, stripNumbers, trimDuplicates, activeTab]);

  const copySingleSlug = () => {
    if (!activeSlug) return;
    navigator.clipboard.writeText(activeSlug).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const copyBulkSlugs = () => {
    if (bulkOutput.length === 0) return;
    const allSlugsText = bulkOutput.join("\n");
    navigator.clipboard.writeText(allSlugsText).then(() => {
      setBulkCopied(true);
      setTimeout(() => setBulkCopied(false), 2000);
    });
  };

  const copyHistoryItem = (item: SlugHistoryItem) => {
    navigator.clipboard.writeText(item.slug).then(() => {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const filtered = history.filter(item => item.id !== id);
    saveHistory(filtered);
  };

  const clearHistory = () => {
    saveHistory([]);
  };

  const resetSingle = () => {
    setInputText("");
    setSeparator("-");
    setCasing("lower");
    setRemoveStopWords(false);
    setStripNumbers(false);
    setTrimDuplicates(true);
  };

  const downloadBulkTxt = () => {
    if (bulkOutput.length === 0) return;
    const element = document.createElement("a");
    const file = new Blob([bulkOutput.join("\n")], {type: "text/plain"});
    element.href = URL.createObjectURL(file);
    element.download = "slugs-export.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadBulkJson = () => {
    if (bulkOutput.length === 0) return;
    const lines = bulkInput.split("\n");
    const payload = lines.map((original, idx) => ({
      original: original.trim(),
      slug: bulkOutput[idx] || ""
    }));

    const element = document.createElement("a");
    const file = new Blob([JSON.stringify(payload, null, 2)], {type: "application/json"});
    element.href = URL.createObjectURL(file);
    element.download = "slugs-export.json";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Build the live sample URL
  const cleanDomain = customDomain.trim().replace(/^https?:\/\//i, "").replace(/\/$/, "") || "mysite.com";
  const cleanPrefix = customPrefix.trim().replace(/^\//, "").replace(/\/$/, "") || "";
  const fullSampleUrl = `https://${cleanDomain}${cleanPrefix ? "/" + cleanPrefix : ""}/${activeSlug || "your-slug-here"}`;

  return (
    <div className="space-y-8" id="text-to-slug-generator-root">
      
      {/* Navigation tabs */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("single")}
          className={`flex items-center space-x-2 py-3 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === "single" 
              ? "border-amber-500 text-amber-600" 
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{t.slugGenTabSingle || "Single Slug Generator"}</span>
        </button>
        <button
          onClick={() => setActiveTab("bulk")}
          className={`flex items-center space-x-2 py-3 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === "bulk" 
              ? "border-amber-500 text-amber-600" 
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{t.slugGenTabBulk || "Bulk Converter"}</span>
          <span className="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase">{et.slugMultiLine || "Multi-Line"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COMPONENT COLUMN (Inputs and settings) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Input Text Panel */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
                <LinkIcon className="w-4 h-4 text-amber-500" />
                <span>{activeTab === "single" ? (t.slugGenInputLabel || "Article / Post Title") : (et.slugMultiTitles || "Multiple Titles (One per line)")}</span>
              </h3>
              {activeTab === "single" && (
                <button
                  onClick={resetSingle}
                  className="text-xs text-slate-400 hover:text-slate-600 flex items-center space-x-1 cursor-pointer"
                  title={t.clear || "Clear"}
                >
                  <RotateCcw className="w-3" />
                  <span>{t.clear || "Clear"}</span>
                </button>
              )}
            </div>

            {activeTab === "single" ? (
              <div className="space-y-1">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={t.slugGenInputPlaceholder || "e.g. How to Build an Advanced SEO-Friendly URL Slug Generator 2026!"}
                  className="w-full h-28 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-medium transition-all text-sm placeholder:text-slate-400 resize-none"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono px-1">
                  <span>{t.characters || "Characters"}: {inputText.length}</span>
                  <span>{t.words || "Words"}: {inputText.trim() ? inputText.trim().split(/\s+/).length : 0}</span>
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <textarea
                  value={bulkInput}
                  onChange={(e) => setBulkInput(e.target.value)}
                  placeholder={t.slugGenBulkPlaceholder || "e.g.\nMy First Blog Post!\nLatest Gadget Review 2026\nPrivacy Policy & Terms of Service"}
                  className="w-full h-44 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 font-mono transition-all text-sm placeholder:text-slate-400"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono px-1">
                  <span>{et.slugLineCounts || "Lines:"} {bulkInput.trim() ? bulkInput.split("\n").length : 0} {et.slugItems || "items"}</span>
                  <span>{t.characters || "Characters"}: {bulkInput.length}</span>
                </div>
              </div>
            )}
          </div>

          {/* Advanced Configurations parameters */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-6">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5 border-b border-slate-100 pb-3">
              <Settings className="w-4 h-4 text-amber-500" />
              <span>{t.options || "Slug Rules & Transformation Filters"}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Separator Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.slugGenSeparator || "Word Separator"}
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { label: t.slugGenHyphen || "Hyphen (-)", val: "-", name: "-" },
                    { label: t.slugGenUnderscore || "Underscore (_)", val: "_", name: "_" },
                    { label: et.slugSlash || "Slash (/)", val: "/", name: "/" },
                    { label: et.slugSpace || "Space ( )", val: " ", name: "Space" },
                    { label: et.slugNone || "None", val: "", name: "None" }
                  ].map((item) => (
                    <button
                      key={item.val}
                      type="button"
                      onClick={() => setSeparator(item.val)}
                      className={`h-10 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                        separator === item.val
                          ? "bg-amber-500 border-amber-500 text-white shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}
                      title={item.label}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Casing Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {t.slugGenCasing || "Casing Style"}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: "lower", label: t.slugGenLowercase || "lowercase" },
                    { key: "upper", label: t.slugGenUppercase || "UPPERCASE" },
                    { key: "preserve", label: t.slugGenPreserve || "Preserve" }
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setCasing(opt.key as "lower" | "upper" | "preserve")}
                      className={`h-10 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                        casing === opt.key
                          ? "bg-amber-500 border-amber-500 text-white shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Checkboxes Settings list */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <label className="flex items-start space-x-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={removeStopWords}
                  onChange={(e) => setRemoveStopWords(e.target.checked)}
                  className="mt-1 w-4 h-4 text-amber-500 border-slate-300 rounded focus:ring-amber-500 accent-amber-500"
                />
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-slate-700 block">{t.slugGenRemoveStopWords || "Remove Stop Words"}</span>
                  <span className="text-[10px] text-slate-400 block leading-tight">{et.slugStopWordsDesc || "Strip common filler words (and, the, of, for, to)"}</span>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={stripNumbers}
                  onChange={(e) => setStripNumbers(e.target.checked)}
                  className="mt-1 w-4 h-4 text-amber-500 border-slate-300 rounded focus:ring-amber-500 accent-amber-500"
                />
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-slate-700 block">{t.slugGenStripNumbers || "Strip Numbers"}</span>
                  <span className="text-[10px] text-slate-400 block leading-tight">{et.slugStripNumsDesc || "Remove digit clusters (0-9) from final strings"}</span>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={trimDuplicates}
                  onChange={(e) => setTrimDuplicates(e.target.checked)}
                  className="mt-1 w-4 h-4 text-amber-500 border-slate-300 rounded focus:ring-amber-500 accent-amber-500"
                />
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-slate-700 block">{t.slugGenTrimDuplicates || "Condense Separators"}</span>
                  <span className="text-[10px] text-slate-400 block leading-tight">{et.slugCondenseDesc || "Clean up multiple separators (e.g. a---b to a-b)"}</span>
                </div>
              </label>

            </div>
          </div>

          {/* Bulk Downloads Action block (Visible only in bulk mode) */}
          {activeTab === "bulk" && bulkOutput.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-4 animate-fade-in">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5 border-b border-slate-100 pb-3">
                <Download className="w-4 h-4 text-amber-500" />
                <span>{t.slugGenBulkExport || "Export Multi-line Outputs"} ({bulkOutput.length} slugs)</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={downloadBulkTxt}
                  className="h-11 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{et.downloadTxt || "Download Plain text (.TXT)"}</span>
                </button>
                <button
                  onClick={downloadBulkJson}
                  className="h-11 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                  <span>{et.downloadJson || "Download Array JSON (.JSON)"}</span>
                </button>
              </div>
            </div>
          )}

          {/* Educational Guidelines Card */}
          <div className="bg-amber-50/50 border border-amber-200/60 rounded-2xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-amber-800 uppercase tracking-widest flex items-center space-x-1.5">
              <HelpCircle className="w-4 h-4" />
              <span>{et.slugBestPracticesTitle || "SEO Slug Best Practices"}</span>
            </h4>
            <ul className="list-disc pl-4 text-xs text-amber-700 space-y-1.5 leading-relaxed">
              <li>{et.slugTip1 || "Use hyphens as separators. Google specifically parses hyphens as word breaks, whereas underscores might blend them together."}</li>
              <li>{et.slugTip2 || "Keep URLs short and sweet. Shorter slugs are easier for users to type, share, and memorize."}</li>
              <li>{et.slugTip3 || "Enable Stop Word Filter to strip meaningless conjunctions (such as and, with, the) and increase the weight density of actual keyword content."}</li>
              <li>{et.slugTip4 || "Lowercased slugs are strongly recommended since web servers can sometimes be case-sensitive, creating duplicate content issues for mixed cases."}</li>
            </ul>
          </div>
        </div>

        {/* RIGHT PREVIEW COLUMN (Live results, Domains, History Logs) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Output Display Panel */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 flex flex-col sticky top-24 space-y-6">
            
            {activeTab === "single" ? (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest block text-center">
                  {t.result || "SEO Slug Output"}
                </h4>

                {/* Slug Highlighted Block */}
                <div className="relative bg-slate-900 rounded-2xl p-6 text-center shadow-inner group overflow-hidden border border-slate-800 min-h-[110px] flex flex-col justify-center">
                  {activeSlug ? (
                    <>
                      <div className="absolute top-2.5 right-3 bg-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                        {activeSlug.length} {t.characters || "Chars"}
                      </div>
                      <p className="text-xl font-bold text-amber-400 select-all break-all tracking-tight leading-snug font-mono px-2 py-2">
                        {activeSlug}
                      </p>
                      <button
                        onClick={copySingleSlug}
                        className="mt-3 mx-auto px-4 py-2 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 hover:bg-slate-750 transition-all cursor-pointer shadow-sm border border-slate-700"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">{t.copied || "Copied!"}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t.copy || "Copy Slug"}</span>
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <div className="py-4 text-center">
                      <Sparkles className="w-6 h-6 text-slate-600 mx-auto mb-2 animate-pulse" />
                      <p className="text-xs text-slate-500 font-medium">
                        {et.slugWaitingInput || "Waiting for title input on the left..."}
                      </p>
                    </div>
                  )}
                </div>

                {/* Domain Link Live Rendering Preview */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-1 border-b border-slate-100">
                    <span>{t.slugGenUrlPreview || "Live Domain Link Preview"}</span>
                    <span className="text-amber-600">{t.preview || "Sample URL"}</span>
                  </div>

                  {/* Customizable path parameters inputs */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">{t.slugGenDomain || "Domain"}</span>
                      <input
                        type="text"
                        value={customDomain}
                        onChange={(e) => setCustomDomain(e.target.value)}
                        placeholder="mysite.com"
                        className="w-full h-8 px-2.5 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-700 outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">{t.slugGenPrefix || "Path Category"}</span>
                      <input
                        type="text"
                        value={customPrefix}
                        onChange={(e) => setCustomPrefix(e.target.value)}
                        placeholder="blog"
                        className="w-full h-8 px-2.5 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-700 outline-none"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-150 rounded-lg overflow-x-auto text-[11px] font-mono select-all select-none flex items-center space-x-1.5 text-slate-500 whitespace-nowrap">
                    <span className="text-slate-400">{et.slugUrlPrefix || "URL:"}</span>
                    <span className="text-emerald-600 font-bold">https://</span>
                    <span className="text-slate-800 font-medium">{cleanDomain}</span>
                    {cleanPrefix && (
                      <>
                        <span className="text-slate-400">/</span>
                        <span className="text-slate-600">{cleanPrefix}</span>
                      </>
                    )}
                    <span className="text-slate-400">/</span>
                    <span className="text-amber-600 font-black truncate max-w-[200px]" title={activeSlug || "your-slug-here"}>
                      {activeSlug || "your-slug-here"}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest block text-center">
                  {et.slugBulkListOutput || "Bulk SEO Slugs List Output"}
                </h4>

                <div className="relative border border-slate-200 bg-slate-50 rounded-2xl p-4 max-h-72 overflow-y-auto">
                  {bulkOutput.length > 0 ? (
                    <div className="space-y-2">
                      {bulkOutput.map((slug, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-white border border-slate-150 rounded-lg text-xs font-mono">
                          <span className="truncate text-slate-500 font-medium max-w-[130px]" title={bulkInput.split("\n")[idx]}>
                            {bulkInput.split("\n")[idx] || `Item ${idx + 1}`}
                          </span>
                          <span className="text-slate-300 px-1">→</span>
                          <span className="truncate text-amber-600 font-black flex-grow pl-1" title={slug}>
                            {slug || "(empty)"}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center">
                      <Layers className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                      <p className="text-xs text-slate-400 font-medium">
                        {et.slugBulkWaiting || "Enter multiple lines of text to see bulk conversion output"}
                      </p>
                    </div>
                  )}
                </div>

                <button
                  onClick={copyBulkSlugs}
                  disabled={bulkOutput.length === 0}
                  className="w-full h-11 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 text-white font-medium text-xs rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-sm"
                >
                  {bulkCopied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>{t.copied || "All Slugs Copied!"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{t.copy || "Copy All Bulk Slugs"}</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* History Logs Panel */}
            {activeTab === "single" && (
              <div className="border-t border-slate-100 pt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
                    <History className="w-3.5 h-3.5 text-slate-400" />
                    <span>{t.slugGenHistory || "Recent Slugs"} ({history.length})</span>
                  </h5>
                  {history.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="text-[10px] font-bold text-red-500 hover:text-red-700 flex items-center space-x-0.5 cursor-pointer"
                    >
                      <Trash2 className="w-3" />
                      <span>{t.slugGenClearHistory || "Clear History"}</span>
                    </button>
                  )}
                </div>

                {history.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {history.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setInputText(item.original);
                        }}
                        className="group flex items-center justify-between p-2.5 bg-slate-50 hover:bg-amber-50/50 border border-slate-200 hover:border-amber-200/60 rounded-xl cursor-pointer transition-all text-left"
                        title={et.slugRestoreTooltip || "Click to restore this input title"}
                      >
                        <div className="space-y-0.5 truncate flex-grow pr-3">
                          <p className="text-[10px] text-slate-400 truncate max-w-[200px]">
                            {item.original}
                          </p>
                          <p className="text-xs font-bold font-mono text-slate-800 truncate">
                            {item.slug}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2 flex-shrink-0">
                          <span className="text-[9px] text-slate-400 font-mono">{item.timestamp}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              copyHistoryItem(item);
                            }}
                            className="p-1 hover:bg-white rounded border border-slate-200 text-slate-400 hover:text-amber-600 transition-colors cursor-pointer"
                            title={t.copy || "Copy"}
                          >
                            {copiedId === item.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            onClick={(e) => deleteHistoryItem(item.id, e)}
                            className="p-1 hover:bg-red-50 rounded border border-transparent hover:border-red-150 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                            title={et.delete || "Delete"}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                    <History className="w-5 h-5 text-slate-300 mx-auto mb-1" />
                    <p className="text-[10px] text-slate-400">{et.slugNoHistory || "No recent conversions found"}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

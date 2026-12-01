import React, { useState, useMemo } from "react";
import { Copy, Check, FileText, Sparkles, Sliders, Type, Percent, AlertCircle, CheckCircle, Info, RefreshCw, BarChart3, Search } from "lucide-react";
import { useI18n } from "../i18n/context";

interface DensityItem {
  phrase: string;
  count: number;
  density: number; // percentage
}

export default function KeywordDensity() {
  const { batch7SocialText: t } = useI18n();
  const [textVal, setTextVal] = useState(`Understanding Search Engine Optimizations is crucial for modern digital strategies. Standard search engine optimization relies heavily on crafting high quality readable articles. When writing search articles, optimize your content structures and place targeted keywords naturally to prevent search engine keyword penalties. 

Dynamic structures, clear layouts, and descriptive links offer readers high values. Remember, focus on organic searches content growth instead of artificial stuffing indices.`);

  const [excludeStopWords, setExcludeStopWords] = useState(true);
  const [phraseSize, setPhraseSize] = useState<1 | 2 | 3>(1);
  const [searchTerm, setSearchTerm] = useState("");

  const stopWordsSet = useMemo(() => new Set([
    "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "arent", "as", "at",
    "be", "because", "been", "before", "being", "below", "between", "both", "but", "by",
    "can", "cant", "cannot", "could", "couldnt",
    "did", "didnt", "do", "does", "doesnt", "doing", "dont", "down", "during",
    "each",
    "few", "for", "from", "further",
    "had", "hadnt", "has", "hasnt", "have", "havent", "having", "he", "hed", "hell", "hes", "her", "here", "heres", "hers", "herself", "him", "himself", "his", "how", "hows",
    "i", "id", "ill", "im", "ive", "if", "in", "into", "is", "isnt", "it", "its", "itself",
    "lets",
    "me", "more", "most", "mustnt", "my", "myself",
    "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other", "ought", "our", "ours", "ourselves", "out", "over", "own",
    "same", "shant", "she", "shed", "shell", "shes", "should", "shouldnt", "so", "some", "such",
    "than", "that", "thats", "the", "their", "theirs", "them", "themselves", "then", "there", "theres", "these", "they", "theyd", "theyll", "theyre", "theyve", "this", "those", "through", "to", "too",
    "under", "until", "up", "very",
    "was", "wasnt", "we", "wed", "well", "were", "weve", "werent", "what", "whats", "when", "whens", "where", "wheres", "which", "while", "who", "whos", "whom", "why", "whys", "with", "wont", "would", "wouldnt",
    "you", "youd", "youll", "youre", "youve", "your", "yours", "yourself", "yourselves"
  ]), []);

  // Compute text statistics
  const stats = useMemo(() => {
    const text = textVal.trim();
    if (!text) {
      return { words: 0, charsWithSpaces: 0, charsNoSpaces: 0, sentences: 0, readingDur: 0 };
    }

    // Split words correctly ignoring punctuations
    const cleaned = text.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’]/g, " ");
    const wordsArray = cleaned.split(/\s+/).filter(Boolean);

    // sentences estimatives
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;

    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s+/g, "").length;

    // Standard reading speed 200 wpm
    const readingDur = Math.max(1, Math.ceil(wordsArray.length / 200));

    return {
      words: wordsArray.length,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      readingDur
    };
  }, [textVal]);

  // Analyze densities
  const densityList = useMemo(() => {
    const text = textVal.trim().toLowerCase();
    if (!text) return [];

    // Strip out common punctuation, retain spacing
    const cleaned = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’]/g, " ");
    const words = cleaned.split(/\s+/).filter(Boolean);

    if (words.length === 0) return [];

    // Helper map to count occurrences
    const counts: { [key: string]: number } = {};
    let totalPhrasesCount = 0;

    if (phraseSize === 1) {
      words.forEach((w) => {
        if (excludeStopWords && stopWordsSet.has(w)) return;
        counts[w] = (counts[w] || 0) + 1;
        totalPhrasesCount++;
      });
    } else if (phraseSize === 2) {
      for (let i = 0; i < words.length - 1; i++) {
        const w1 = words[i];
        const w2 = words[i + 1];
        if (excludeStopWords && (stopWordsSet.has(w1) || stopWordsSet.has(w2))) continue;
        const phrase = `${w1} ${w2}`;
        counts[phrase] = (counts[phrase] || 0) + 1;
        totalPhrasesCount++;
      }
    } else if (phraseSize === 3) {
      for (let i = 0; i < words.length - 2; i++) {
        const w1 = words[i];
        const w2 = words[i + 1];
        const w3 = words[i + 2];
        if (excludeStopWords && (stopWordsSet.has(w1) || stopWordsSet.has(w2) || stopWordsSet.has(w3))) continue;
        const phrase = `${w1} ${w2} ${w3}`;
        counts[phrase] = (counts[phrase] || 0) + 1;
        totalPhrasesCount++;
      }
    }

    if (totalPhrasesCount === 0) return [];

    // Transform counts map to structured array lists
    const items: DensityItem[] = Object.keys(counts).map((key) => {
      const count = counts[key];
      const density = (count / totalPhrasesCount) * 100;
      return {
        phrase: key,
        count,
        density: parseFloat(density.toFixed(2))
      };
    });

    // Sort descending by count, then density percentage
    items.sort((a, b) => b.count - a.count);

    // Apply simple character lookups
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase().trim();
      return items.filter((item) => item.phrase.includes(searchLower));
    }

    return items;
  }, [textVal, excludeStopWords, phraseSize, searchTerm, stopWordsSet]);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-500 shrink-0">
          <Percent className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{t.keywordDensityTitle || "Keyword Density Checker"}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{t.keywordDensityDesc || "Inspect webpage text, identify repeated tags or phrases, and flag over-optimization keywords stuffing instantly."}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Editor column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">{t.keywordDensityInputLabel || "Article Copy Sandbox"}</span>
            <button
              onClick={() => setTextVal("")}
              className="text-[10px] text-red-500 hover:text-red-700 font-bold"
            >
              {t.clear || "Clear Canvas"}
            </button>
          </div>

          <textarea
            value={textVal}
            onChange={(e) => setTextVal(e.target.value)}
            placeholder={t.keywordDensityInputPlaceholder || "Paste your blog article, copy draft, or content segments here..."}
            className="w-full text-xs font-sans p-4 bg-slate-50 border border-slate-200 focus:outline-none focus:bg-white rounded-2xl h-[280px] resize-none focus:ring-1 focus:ring-indigo-500"
          />

          <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-center">
              <span className="block text-[10px] font-bold text-slate-400 uppercase font-mono">{t.keywordDensityTotalWords || "Words"}</span>
              <span className="text-xs font-bold text-slate-800">{stats.words}</span>
            </div>
            <div className="text-center border-x border-slate-200">
              <span className="block text-[10px] font-bold text-slate-400 uppercase font-mono">{t.keywordDensitySentences || "Sentences"}</span>
              <span className="text-xs font-bold text-slate-800">{stats.sentences}</span>
            </div>
            <div className="text-center">
              <span className="block text-[10px] font-bold text-slate-400 uppercase font-mono">{t.keywordDensityReadingTime || "Est. Read Time"}</span>
              <span className="text-xs font-bold text-slate-800">{stats.readingDur} Min</span>
            </div>
          </div>
        </div>

        {/* Densities analyze lists column */}
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono block">{t.keywordDensityColDensity || "Analyzed Keyword Densities"}</span>

          {/* Filtering control bar */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-slate-50 border border-slate-200 p-3 rounded-2xl">
            {/* Phrase sizing selection */}
            <div className="flex space-x-1.5 bg-slate-200/60 p-0.5 rounded-lg text-[10px] font-bold font-mono">
              {([1, 2, 3] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setPhraseSize(sz)}
                  className={`px-2 py-1 rounded transition-colors ${
                    phraseSize === sz ? "bg-white text-slate-900 shadow-sm" : "text-slate-450 hover:text-slate-800"
                  }`}
                >
                  {sz === 1 ? (t.keywordDensitySingleWords || "1-Word") : sz === 2 ? (t.keywordDensityTwoWords || "2-Word") : (t.keywordDensityThreeWords || "3-Word")}
                </button>
              ))}
            </div>

            {/* Stopword toggler */}
            <label className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-550 select-none cursor-pointer">
              <input
                type="checkbox"
                checked={excludeStopWords}
                onChange={(e) => setExcludeStopWords(e.target.checked)}
                className="rounded border-slate-200 text-indigo-505 focus:ring-0"
              />
              <span>{t.keywordDensityFilterStopWords || "Filter Stopwords"}</span>
            </label>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder={t.keywordDensitySearchPlaceholder || "Search keyword term..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-202 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Results table list */}
          <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white shadow-sm max-h-[220px] overflow-y-auto">
            {densityList.length === 0 ? (
              <p className="text-xs italic text-slate-400 text-center py-10 font-mono">No terms matches criteria found.</p>
            ) : (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">
                    <th className="py-2.5 px-4">{t.keywordDensityColKeyword || "Phrase / Term"}</th>
                    <th className="py-2.5 px-2 text-center">{t.keywordDensityColCount || "Freq"}</th>
                    <th className="py-2.5 px-4 text-right">{t.keywordDensityColDensity || "Density"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {densityList.slice(0, 50).map((item, idx) => {
                    return (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="py-2 px-4 text-slate-800 font-mono">{item.phrase}</td>
                        <td className="py-2 px-2 text-center text-slate-600 font-mono">{item.count}</td>
                        <td className="py-2 px-4 text-right">
                          <span className="font-mono text-slate-800">{item.density}%</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-2xl text-[10px] text-amber-800 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-500" />
            <span>
              {t.keywordDensityGuidance || "There is no universal ideal keyword density. Use these counts to review repetition in context. The stop-word list is English-only."}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

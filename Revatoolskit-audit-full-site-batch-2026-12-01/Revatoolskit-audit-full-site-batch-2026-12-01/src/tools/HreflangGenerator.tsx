import React, { useState } from "react";
import { Copy, Check, FileCode, Sliders, Play, Code, AlertCircle, CheckCircle, Info, RefreshCw, Sparkles, Plus, Trash2, Globe } from "lucide-react";
import { useI18n } from "../i18n/context";

interface HreflangEntry {
  id: string;
  lang: string;
  region: string;
  url: string;
}

export default function HreflangGenerator() {
  const { batch6PdfSeo: t } = useI18n();
  const [entries, setEntries] = useState<HreflangEntry[]>([
    { id: "1", lang: "x-default", region: "", url: "https://example.com/" },
    { id: "2", lang: "en", region: "us", url: "https://example.com/en/" },
    { id: "3", lang: "es", region: "es", url: "https://example.com/es/" }
  ]);

  const [inputUrl, setInputUrl] = useState("");
  const [langSelection, setLangSelection] = useState("en");
  const [regionSelection, setRegionSelection] = useState("");

  const [copied, setCopied] = useState(false);
  const [exportFormat, setExportFormat] = useState<"html" | "sitemap">("html");

  const languages = [
    { code: "x-default", name: "Default Fallback (x-default)" },
    { code: "en", name: "English (en)" },
    { code: "es", name: "Spanish (es)" },
    { code: "fr", name: "French (fr)" },
    { code: "de", name: "German (de)" },
    { code: "it", name: "Italian (it)" },
    { code: "pt", name: "Portuguese (pt)" },
    { code: "ru", name: "Russian (ru)" },
    { code: "hi", name: "Hindi (hi)" },
    { code: "zh", name: "Chinese (zh)" },
    { code: "ja", name: "Japanese (ja)" },
    { code: "ar", name: "Arabic (ar)" },
    { code: "nl", name: "Dutch (nl)" },
    { code: "ko", name: "Korean (ko)" }
  ];

  const regions = [
    { code: "", name: "Global / Entire World" },
    { code: "us", name: "United States (us)" },
    { code: "gb", name: "United Kingdom (gb)" },
    { code: "ca", name: "Canada (ca)" },
    { code: "au", name: "Australia (au)" },
    { code: "es", name: "Spain (es)" },
    { code: "fr", name: "France (fr)" },
    { code: "de", name: "Germany (de)" },
    { code: "in", name: "India (in)" },
    { code: "br", name: "Brazil (br)" },
    { code: "mx", name: "Mexico (mx)" },
    { code: "cn", name: "China (cn)" },
    { code: "jp", name: "Japan (jp)" }
  ];

  const addMapping = (e: React.FormEvent) => {
    e.preventDefault();
    let urlClean = inputUrl.trim();
    if (!urlClean) return;

    if (!urlClean.startsWith("http://") && !urlClean.startsWith("https://")) {
      urlClean = "https://" + urlClean;
    }

    try {
      new URL(urlClean);
    } catch (_) {
      alert(t.hreflangErrorInvalid);
      return;
    }

    const newEntry: HreflangEntry = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      lang: langSelection,
      region: regionSelection.toLowerCase(),
      url: urlClean
    };

    setEntries((prev) => [...prev, newEntry]);
    setInputUrl("");
  };

  const removeEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const clearAll = () => {
    setEntries([]);
  };

  // Compile final tag listings
  const hreflangCode = () => {
    if (entries.length === 0) return t.hreflangEmptyList;

    if (exportFormat === "html") {
      return entries
        .map((e) => {
          const value = e.lang === "x-default" ? "x-default" : e.region ? `${e.lang}-${e.region}` : e.lang;
          return `<link rel="alternate" hreflang="${value}" href="${e.url}" />`;
        })
        .join("\n");
    } else {
      // Sitemap XML format
      let lines: string[] = ["<!-- XML Sitemap hreflang annotations -->"];
      entries.forEach((e) => {
        const value = e.lang === "x-default" ? "x-default" : e.region ? `${e.lang}-${e.region}` : e.lang;
        lines.push(`<xhtml:link rel="alternate" hreflang="${value}" href="${e.url}" />`);
      });
      return lines.join("\n");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(hreflangCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-500 shrink-0">
          <Globe className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{t.hreflangTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{t.hreflangDesc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Mapping panel columns settings */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono block">{t.hreflangConsoleTitle}</span>

          <form onSubmit={addMapping} className="p-4 bg-slate-50 border border-slate-205 rounded-2xl space-y-3">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.hreflangTargetUrl}</label>
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="e.g. https://yoursite.com/es/about"
                className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.hreflangLanguageCode}</label>
                <select
                  value={langSelection}
                  onChange={(e) => setLangSelection(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-202 rounded-lg cursor-pointer"
                >
                  {languages.map((l) => (
                    <option key={l.code} value={l.code}>{l.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.hreflangRegionCountry}</label>
                <select
                  value={regionSelection}
                  onChange={(e) => setRegionSelection(e.target.value)}
                  disabled={langSelection === "x-default"}
                  className="w-full text-xs p-2 bg-white border border-slate-202 rounded-lg disabled:bg-slate-100 disabled:text-slate-400 cursor-pointer"
                >
                  {regions.map((r) => (
                    <option key={r.code} value={r.code}>{r.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={!inputUrl}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs rounded-lg transition cursor-pointer"
            >
              {t.hreflangAddButton}
            </button>
          </form>

          {/* Current Entries lists queues */}
          <div className="space-y-2">
            <div className="flex justify-between items-center border-b border-slate-100 pb-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">{t.hreflangMappedList} ({entries.length})</span>
              <button onClick={clearAll} className="text-[10px] text-red-500 hover:text-red-700 font-bold cursor-pointer">
                {t.hreflangClearAll}
              </button>
            </div>

            <div className="max-h-[170px] overflow-y-auto space-y-1.5 pr-1">
              {entries.length === 0 ? (
                <p className="text-[10px] text-slate-400 italic text-center py-4">{t.hreflangEmptyList}</p>
              ) : (
                entries.map((e) => (
                  <div
                    key={e.id}
                    className="flex justify-between items-center p-2 bg-slate-50 border border-slate-150 rounded-lg text-xs gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="bg-indigo-100 text-indigo-755 text-[9px] font-bold px-1.5 py-0.2 rounded uppercase font-mono shrink-0">
                          {e.lang === "x-default" ? "default" : e.region ? `${e.lang}-${e.region}` : e.lang}
                        </span>
                        <p className="font-mono text-[10px] text-slate-600 truncate">{e.url}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeEntry(e.id)}
                      className="p-1 text-slate-400 hover:text-red-500 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Dynamic code compiles view */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="space-y-4 flex-grow flex flex-col justify-start">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">{t.hreflangExportsTitle}</span>
              
              {/* Copy control codes */}
              <div className="flex items-center space-x-3">
                <div className="flex bg-slate-100 p-0.5 rounded-lg text-[9px] font-bold font-mono">
                  {(["html", "sitemap"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setExportFormat(fmt)}
                      className={`px-1.5 py-1 rounded capitalize cursor-pointer ${
                        exportFormat === fmt ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      {fmt === "html" ? t.hreflangFormatHtml : t.hreflangFormatSitemap}
                    </button>
                  ))}
                </div>
                <span className="text-slate-205">|</span>
                <button
                  onClick={handleCopy}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition cursor-pointer"
                >
                  {copied ? t.copied : t.hreflangCopyCode}
                </button>
              </div>
            </div>

            <pre className="w-full text-[10px] sm:text-xs font-mono p-4 bg-slate-900 border border-slate-800 text-teal-300 rounded-2xl overflow-auto h-[280px] shadow-inner leading-relaxed">
              {hreflangCode()}
            </pre>
          </div>

          <div className="mt-4 p-3.5 bg-slate-50 border border-slate-150 rounded-2xl text-[10px] text-slate-550 flex items-start gap-2 max-w-full">
            <Info className="w-3.5 h-3.5 mt-0.5 text-indigo-505 shrink-0" />
            <span>
              <strong>{t.hreflangInfoTitle}</strong> {t.hreflangInfoDesc}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

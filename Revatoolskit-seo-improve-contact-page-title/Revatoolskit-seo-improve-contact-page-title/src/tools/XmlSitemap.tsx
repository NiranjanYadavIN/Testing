import React, { useState } from "react";
import { Upload, X, Copy, Check, Download, AlertCircle, CheckCircle, FileCode, Plus, Trash2, List, Settings, Globe } from "lucide-react";
import { useI18n } from "../i18n/context";

interface SitemapUrl {
  id: string;
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

export default function XmlSitemap() {
  const { batch6PdfSeo: t } = useI18n();
  const [urls, setUrls] = useState<SitemapUrl[]>([
    { id: "1", loc: "https://example.com/", lastmod: new Date().toISOString().split("T")[0], changefreq: "daily", priority: "1.0" },
    { id: "2", loc: "https://example.com/about", lastmod: new Date().toISOString().split("T")[0], changefreq: "monthly", priority: "0.8" },
    { id: "3", loc: "https://example.com/contact", lastmod: new Date().toISOString().split("T")[0], changefreq: "monthly", priority: "0.5" }
  ]);

  const [locInput, setLocInput] = useState("");
  const [lastmodInput, setLastmodInput] = useState(new Date().toISOString().split("T")[0]);
  const [changefreqInput, setChangefreqInput] = useState("weekly");
  const [priorityInput, setPriorityInput] = useState("0.8");
  
  const [bulkInput, setBulkInput] = useState("");
  const [showBulk, setShowBulk] = useState(false);

  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleAddSingle = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    let trimmed = locInput.trim();
    if (!trimmed) {
      setErrorMsg(t.xmlSitemapErrorEmpty);
      return;
    }

    if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
      trimmed = "https://" + trimmed;
    }

    try {
      new URL(trimmed);
    } catch (_) {
      setErrorMsg(t.xmlSitemapErrorInvalid);
      return;
    }

    const newUrl: SitemapUrl = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      loc: trimmed,
      lastmod: lastmodInput,
      changefreq: changefreqInput,
      priority: priorityInput,
    };

    setUrls((prev) => [...prev, newUrl]);
    setLocInput("");
    setSuccessMsg(t.xmlSitemapSuccessSingle);
  };

  const handleAddBulk = () => {
    setErrorMsg(null);
    setSuccessMsg(null);

    const lines = bulkInput.split("\n");
    const validUrls: SitemapUrl[] = [];
    let countIgnored = 0;

    lines.forEach((line) => {
      let trimmed = line.trim();
      if (!trimmed) return;

      if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
        trimmed = "https://" + trimmed;
      }

      try {
        new URL(trimmed);
        validUrls.push({
          id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          loc: trimmed,
          lastmod: lastmodInput,
          changefreq: changefreqInput,
          priority: priorityInput,
        });
      } catch (_) {
        countIgnored++;
      }
    });

    if (validUrls.length === 0) {
      setErrorMsg(t.xmlSitemapErrorNoValidBulk);
      return;
    }

    setUrls((prev) => [...prev, ...validUrls]);
    setBulkInput("");
    setShowBulk(false);
    setSuccessMsg(
      t.xmlSitemapSuccessBulk.replace("{count}", validUrls.length.toString()) + (countIgnored > 0 ? ` (${countIgnored} ${t.xmlSitemapErrorInvalid})` : "")
    );
  };

  const removeUrl = (id: string) => {
    setUrls((prev) => prev.filter((u) => u.id !== id));
  };

  const clearAllUrls = () => {
    setUrls([]);
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  // Generate valid XML code
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  function escapeXml(unsafe: string): string {
    return unsafe.replace(/[<>&'"]/g, (c) => {
      switch (c) {
        case "<": return "&lt;";
        case ">": return "&gt;";
        case "&": return "&amp;";
        case "'": return "&apos;";
        case '"': return "&quot;";
        default: return c;
      }
    });
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(sitemapXml);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const downloadSitemapFile = () => {
    const blob = new Blob([sitemapXml], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sitemap.xml";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-500 shrink-0">
          <FileCode className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{t.xmlSitemapTitle}</h1>
          <p className="text-slate-500 text-xs sm:text-sm">{t.xmlSitemapDesc}</p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-xs font-semibold flex items-start gap-2.5 mb-6">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-700 text-xs font-semibold flex items-start gap-2.5 mb-6 animate-fade-in">
          <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Settings Column - Input URLs */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">{t.xmlSitemapConsoleTitle}</span>
            <button
              onClick={() => setShowBulk(!showBulk)}
              className="text-xs font-bold text-amber-600 hover:text-amber-800 transition cursor-pointer"
            >
              {showBulk ? t.xmlSitemapSwitchSingle : t.xmlSitemapSwitchBulk}
            </button>
          </div>

          {!showBulk ? (
            <form onSubmit={handleAddSingle} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.xmlSitemapTargetUrl}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={locInput}
                    onChange={(e) => setLocInput(e.target.value)}
                    placeholder="e.g. https://yoursite.com/blog/topic"
                    className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-xl"
                  />
                  <button
                    type="submit"
                    className="p-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Extra attributes */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.xmlSitemapFrequency}</label>
                  <select
                    value={changefreqInput}
                    onChange={(e) => setChangefreqInput(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-slate-205 rounded-lg focus:outline-none cursor-pointer"
                  >
                    <option value="always">{t.xmlSitemapFreqAlways}</option>
                    <option value="hourly">{t.xmlSitemapFreqHourly}</option>
                    <option value="daily">{t.xmlSitemapFreqDaily}</option>
                    <option value="weekly">{t.xmlSitemapFreqWeekly}</option>
                    <option value="monthly">{t.xmlSitemapFreqMonthly}</option>
                    <option value="yearly">{t.xmlSitemapFreqYearly}</option>
                    <option value="never">{t.xmlSitemapFreqNever}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.xmlSitemapPriority}</label>
                  <select
                    value={priorityInput}
                    onChange={(e) => setPriorityInput(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-slate-205 rounded-lg focus:outline-none cursor-pointer"
                  >
                    <option value="1.0">1.0 ({t.xmlSitemapPriorityHighest})</option>
                    <option value="0.9">0.9</option>
                    <option value="0.8">0.8 ({t.xmlSitemapPriorityHigh})</option>
                    <option value="0.7">0.7</option>
                    <option value="0.6">0.6</option>
                    <option value="0.5">0.5 ({t.xmlSitemapPriorityDefault})</option>
                    <option value="0.4">0.4</option>
                    <option value="0.3">0.3</option>
                    <option value="0.2">0.2</option>
                    <option value="0.1">0.1 ({t.xmlSitemapPriorityLowest})</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.xmlSitemapLastMod}</label>
                <input
                  type="date"
                  value={lastmodInput}
                  onChange={(e) => setLastmodInput(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-200 focus:outline-none rounded-lg cursor-pointer"
                />
              </div>
            </form>
          ) : (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3.5">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.xmlSitemapBulkLabel}</label>
                <textarea
                  value={bulkInput}
                  onChange={(e) => setBulkInput(e.target.value)}
                  placeholder="https://example.com/&#10;https://example.com/about&#10;https://example.com/pricing"
                  rows={4}
                  className="w-full text-xs font-mono p-3 bg-white border border-slate-200 focus:outline-none rounded-xl resize-none"
                />
              </div>

              {/* Extra attributes applied to bulk uploads */}
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.xmlSitemapFrequency}</label>
                  <select
                    value={changefreqInput}
                    onChange={(e) => setChangefreqInput(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-slate-205 rounded-lg focus:outline-none cursor-pointer"
                  >
                    <option value="always">{t.xmlSitemapFreqAlways}</option>
                    <option value="hourly">{t.xmlSitemapFreqHourly}</option>
                    <option value="daily">{t.xmlSitemapFreqDaily}</option>
                    <option value="weekly">{t.xmlSitemapFreqWeekly}</option>
                    <option value="monthly">{t.xmlSitemapFreqMonthly}</option>
                    <option value="yearly">{t.xmlSitemapFreqYearly}</option>
                    <option value="never">{t.xmlSitemapFreqNever}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.xmlSitemapPriority}</label>
                  <select
                    value={priorityInput}
                    onChange={(e) => setPriorityInput(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-slate-205 rounded-lg focus:outline-none cursor-pointer"
                  >
                    <option value="1.0">1.0</option>
                    <option value="0.8">0.8</option>
                    <option value="0.5">0.5</option>
                    <option value="0.3">0.3</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleAddBulk}
                className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition cursor-pointer"
              >
                {t.xmlSitemapBulkButton}
              </button>
            </div>
          )}

          {/* Sitemaps Current Queue List */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs border-b border-slate-100 pb-1.5">
              <span className="font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <List className="w-3.5 h-3.5" /> {t.xmlSitemapQueueTitle} ({urls.length})
              </span>
              <button onClick={clearAllUrls} className="text-[10px] text-red-500 hover:text-red-700 font-bold cursor-pointer">
                {t.xmlSitemapClearAll}
              </button>
            </div>

            <div className="max-h-[220px] overflow-y-auto space-y-1.5 pr-1">
              {urls.length === 0 ? (
                <p className="text-[11px] text-slate-400 italic py-4 text-center">{t.xmlSitemapEmptyQueue}</p>
              ) : (
                urls.map((u) => (
                  <div
                    key={u.id}
                    className="flex justify-between items-center p-2.5 bg-slate-50 border border-slate-150 rounded-xl gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-700 truncate font-mono font-medium">{u.loc}</p>
                      <div className="text-[9px] text-slate-400 font-mono flex gap-1.5 items-center mt-0.5">
                        <span>P: {u.priority}</span>
                        <span>•</span>
                        <span>{u.changefreq}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeUrl(u.id)}
                      className="p-1 text-slate-400 hover:text-red-500 rounded hover:bg-red-50 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Generated Live XML Code Column */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="space-y-2 flex-grow flex flex-col justify-start">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">{t.xmlSitemapOutputTitle}</span>
              <button
                onClick={handleCopy}
                className="text-xs font-bold text-amber-500 hover:text-amber-700 transition cursor-pointer"
              >
                {copied ? t.copied : t.xmlSitemapCopyCode}
              </button>
            </div>

            <pre className="w-full text-[10px] sm:text-xs font-mono p-4 bg-slate-900 border border-slate-800 text-teal-300 rounded-2xl overflow-auto max-h-[360px] flex-grow shadow-inner">
              {sitemapXml}
            </pre>
          </div>

          <button
            onClick={downloadSitemapFile}
            disabled={urls.length === 0}
            className="mt-4 w-full bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-450 text-white font-bold py-3 px-5 rounded-xl transition flex items-center justify-center space-x-2 text-xs sm:text-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{t.xmlSitemapDownloadBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

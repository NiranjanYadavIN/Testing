import React, { useState } from "react";
import { Copy, Check, Download, AlertCircle, CheckCircle, Shield, Plus, Trash2, Sliders, RefreshCw, Info, HelpCircle } from "lucide-react";
import { useI18n } from "../i18n/context";

interface RobRule {
  id: string;
  userAgent: string;
  disallow: string;
  allow: string;
}

export default function RobotsTxt() {
  const { batch6PdfSeo: t } = useI18n();
  const [userAgent, setUserAgent] = useState("*");
  const [disallowPath, setDisallowPath] = useState("");
  const [allowPath, setAllowPath] = useState("");
  const [crawlDelay, setCrawlDelay] = useState("");
  const [sitemapUrl, setSitemapUrl] = useState("https://example.com/sitemap.xml");

  const [rules, setRules] = useState<RobRule[]>([
    { id: "1", userAgent: "*", disallow: "/admin", allow: "" },
    { id: "2", userAgent: "*", disallow: "/config", allow: "" },
    { id: "3", userAgent: "*", disallow: "/temp", allow: "" }
  ]);

  const [copied, setCopied] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const applyPreset = (type: "allow-all" | "block-all" | "wordpress" | "joomla") => {
    setFeedbackMsg(null);
    if (type === "allow-all") {
      setRules([{ id: "p1", userAgent: "*", disallow: "", allow: "/" }]);
      setCrawlDelay("");
      setFeedbackMsg({ type: "success", text: t.robotsTxtSuccessAllowAll });
    } else if (type === "block-all") {
      setRules([{ id: "p2", userAgent: "*", disallow: "/", allow: "" }]);
      setCrawlDelay("");
      setFeedbackMsg({ type: "success", text: t.robotsTxtSuccessBlockAll });
    } else if (type === "wordpress") {
      setRules([
        { id: "wp1", userAgent: "*", disallow: "/wp-admin/", allow: "/wp-admin/admin-ajax.php" },
        { id: "wp2", userAgent: "*", disallow: "/wp-includes/", allow: "" },
        { id: "wp3", userAgent: "*", disallow: "/wp-content/plugins/", allow: "" }
      ]);
      setFeedbackMsg({ type: "success", text: t.robotsTxtSuccessWordpress });
    } else if (type === "joomla") {
      setRules([
        { id: "jm1", userAgent: "*", disallow: "/administrator/", allow: "" },
        { id: "jm2", userAgent: "*", disallow: "/cache/", allow: "" },
        { id: "jm3", userAgent: "*", disallow: "/components/", allow: "" }
      ]);
      setFeedbackMsg({ type: "success", text: t.robotsTxtSuccessJoomla });
    }
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMsg(null);

    const uAgent = userAgent.trim();
    const dPath = disallowPath.trim();
    const aPath = allowPath.trim();

    if (!uAgent) {
      setFeedbackMsg({ type: "error", text: t.robotsTxtErrorUserAgent });
      return;
    }

    if (!dPath && !aPath) {
      setFeedbackMsg({ type: "error", text: t.robotsTxtErrorPath });
      return;
    }

    const newRule: RobRule = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      userAgent: uAgent,
      disallow: dPath,
      allow: aPath,
    };

    setRules((prev) => [...prev, newRule]);
    setDisallowPath("");
    setAllowPath("");
    setFeedbackMsg({ type: "success", text: t.robotsTxtSuccessAdd });
  };

  const removeRule = (id: string) => {
    setRules((prev) => prev.filter((r) => r.id !== id));
  };

  const clearDirectives = () => {
    setRules([]);
    setFeedbackMsg(null);
  };

  // Compile final robots.txt plain code
  const buildRobotsTxt = (): string => {
    // Group rules by userAgent for cleaner output syntax
    const groups: { [key: string]: RobRule[] } = {};
    rules.forEach((r) => {
      if (!groups[r.userAgent]) {
        groups[r.userAgent] = [];
      }
      groups[r.userAgent].push(r);
    });

    let lines: string[] = ["# robots.txt generated locally", "# Private client-side compiler"];

    Object.keys(groups).forEach((agent) => {
      lines.push(`\nUser-agent: ${agent}`);
      if (crawlDelay) {
        lines.push(`Crawl-delay: ${crawlDelay}`);
      }
      groups[agent].forEach((r) => {
        if (r.disallow) lines.push(`Disallow: ${r.disallow}`);
        if (r.allow) lines.push(`Allow: ${r.allow}`);
      });
    });

    if (sitemapUrl.trim()) {
      lines.push(`\nSitemap: ${sitemapUrl.trim()}`);
    }

    return lines.join("\n");
  };

  const robotsOutput = buildRobotsTxt();

  const handleCopy = () => {
    navigator.clipboard.writeText(robotsOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const downloadRobotsFile = () => {
    const blob = new Blob([robotsOutput], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "robots.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-500 shrink-0">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{t.robotsTxtTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{t.robotsTxtDesc}</p>
        </div>
      </div>

      {feedbackMsg && (
        <div
          className={`p-4 border rounded-2xl text-xs font-semibold flex items-start gap-2.5 mb-6 animate-fade-in ${
            feedbackMsg.type === "error"
              ? "bg-red-50 border-red-100 text-red-700"
              : "bg-emerald-50 border-emerald-100 text-emerald-700"
          }`}
        >
          {feedbackMsg.type === "error" ? (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* Preset bar */}
      <div className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
        <div className="text-xs font-bold text-slate-550 uppercase tracking-wider mb-2.5 font-mono flex items-center justify-between">
          <span>{t.robotsTxtPresetsTitle}</span>
          <span className="text-[10px] text-emerald-600 uppercase font-bold bg-emerald-50 px-1 py-0.5 rounded">100% Client-Side</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => applyPreset("allow-all")}
            type="button"
            className="px-3 py-1.5 text-[11px] font-bold rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 transition cursor-pointer"
          >
            {t.robotsTxtPresetAllowAll}
          </button>
          <button
            onClick={() => applyPreset("block-all")}
            type="button"
            className="px-3 py-1.5 text-[11px] font-bold rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 transition cursor-pointer"
          >
            {t.robotsTxtPresetBlockAll}
          </button>
          <button
            onClick={() => applyPreset("wordpress")}
            type="button"
            className="px-3 py-1.5 text-[11px] font-bold rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-605 transition cursor-pointer"
          >
            {t.robotsTxtPresetWordpress}
          </button>
          <button
            onClick={() => applyPreset("joomla")}
            type="button"
            className="px-3 py-1.5 text-[11px] font-bold rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-605 transition cursor-pointer"
          >
            {t.robotsTxtPresetJoomla}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Settings parameters */}
        <div className="md:col-span-5 space-y-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono block">{t.robotsTxtDesignerTitle}</span>

          <form onSubmit={handleCreateRule} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3.5">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.robotsTxtUserAgentLabel}</label>
              <select
                value={userAgent}
                onChange={(e) => setUserAgent(e.target.value)}
                className="w-full text-xs p-2 bg-white border border-slate-200 focus:outline-none rounded-lg cursor-pointer"
              >
                <option value="*">* ({t.robotsTxtUserAgentAll})</option>
                <option value="Googlebot">Googlebot (Google)</option>
                <option value="Bingbot">Bingbot (Bing & Yahoo)</option>
                <option value="Baiduspider">Baiduspider (Baidu)</option>
                <option value="YandexBot">YandexBot (Yandex)</option>
                <option value="DuckDuckBot">DuckDuckBot (DuckDuckGo)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.robotsTxtDisallowLabel}</label>
              <input
                type="text"
                value={disallowPath}
                onChange={(e) => setDisallowPath(e.target.value)}
                placeholder="e.g. /wp-admin/ or /private"
                className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.robotsTxtAllowLabel}</label>
              <input
                type="text"
                value={allowPath}
                onChange={(e) => setAllowPath(e.target.value)}
                placeholder="e.g. /wp-admin/admin-ajax.php"
                className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-lg"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg transition cursor-pointer"
            >
              {t.robotsTxtAddDirective}
            </button>
          </form>

          {/* Additional Settings */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-550 uppercase">{t.robotsTxtSitemapLabel}</label>
              <input
                type="text"
                value={sitemapUrl}
                onChange={(e) => setSitemapUrl(e.target.value)}
                placeholder="e.g. https://example.com/sitemap.xml"
                className="w-full text-xs p-2 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono text-slate-700"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-550 uppercase">{t.robotsTxtCrawlDelayLabel}</label>
              <input
                type="number"
                min="1"
                max="30"
                value={crawlDelay}
                onChange={(e) => setCrawlDelay(e.target.value)}
                placeholder={t.robotsTxtCrawlDelayPlaceholder}
                className="w-full text-xs p-2 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono text-slate-700"
              />
            </div>
          </div>
        </div>

        {/* Live render code block */}
        <div className="md:col-span-7 flex flex-col justify-between">
          <div className="space-y-2 flex-grow flex flex-col justify-start">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">{t.robotsTxtLiveOutput}</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={clearDirectives}
                  className="text-[10px] text-red-500 hover:text-red-700 font-bold cursor-pointer"
                >
                  {t.robotsTxtClearQueue}
                </button>
                <span className="text-slate-200">|</span>
                <button
                  onClick={handleCopy}
                  className="text-xs font-bold text-emerald-500 hover:text-emerald-700 transition cursor-pointer"
                >
                  {copied ? t.copied : t.robotsTxtCopyFile}
                </button>
              </div>
            </div>

            <pre className="w-full text-xs font-mono p-4 bg-slate-900 border border-slate-800 text-teal-400 rounded-2xl overflow-auto h-[320px] flex-grow shadow-inner">
              {robotsOutput}
            </pre>
          </div>

          <button
            onClick={downloadRobotsFile}
            className="mt-4 w-full bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white font-bold py-3 px-5 rounded-xl transition flex items-center justify-center space-x-2 text-xs sm:text-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{t.robotsTxtDownloadFile}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

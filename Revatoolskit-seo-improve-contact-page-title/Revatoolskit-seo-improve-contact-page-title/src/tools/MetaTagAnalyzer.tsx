import React, { useState } from "react";
import { Copy, Check, FileSearch, HelpCircle, AlertCircle, CheckCircle, Search, Sliders, Code, Eye, RefreshCw, AlertTriangle, Lightbulb } from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

interface AnalysisResult {
  title: string;
  titleLen: number;
  titleStatus: "good" | "warning" | "error";
  titleMessage: string;

  description: string;
  descriptionLen: number;
  descriptionStatus: "good" | "warning" | "error";
  descriptionMessage: string;

  keywords: string;
  keywordsCount: number;
  keywordsStatus: "good" | "info";

  robots: string;
  robotsStatus: "good" | "info" | "warning";
  robotsMessage: string;

  canonical: string;
  canonicalStatus: "good" | "warning";
  canonicalMessage: string;

  viewport: string;
  viewportStatus: "good" | "warning";

  ogTitle: string;
  ogDesc: string;
  ogImage: string;
  ogUrl: string;
  ogStatus: "good" | "warning";

  twitterCard: string;
  twitterStatus: "good" | "warning";
}

export default function MetaTagAnalyzer() {
  const { batch7SocialText: t, lang, batch15 } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [htmlInput, setHtmlInput] = useState(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Acme Corporation | Best Industrial Tools and Dynamic Manufacturing</title>
  <meta name="description" content="Acme Corporate offers durable hand-forged tools, high-capacity machinery, and specialized industrial solutions designed to empower hardware craft and global manufacturing." />
  <meta name="keywords" content="anvil, rocket boots, hardware, acme, tools" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://acmeindustries.com/catalog" />
  <meta property="og:title" content="Heavy Machinery and Tools Catalog - Acme Corp" />
  <meta property="og:description" content="Explore hardware solutions for every builder crafted to withstand intensive use." />
  <meta property="og:image" content="https://acmeindustries.com/assets/anvil-banner.png" />
  <meta name="twitter:card" content="summary_large_image" />
</head>
<body>
</body>
</html>`);

  const [analyzed, setAnalyzed] = useState<AnalysisResult | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const analyzeMetaTags = () => {
    setSuccessMsg(null);
    const text = htmlInput;

    // Helper regex extractors
    const extractTag = (regex: RegExp): string => {
      const match = text.match(regex);
      return match && match[1] ? match[1].trim() : "";
    };

    const extractMetaContent = (nameOrProperty: string, isProperty = false): string => {
      const attr = isProperty ? "property" : "name";
      // Allow single quotes, double quotes, or unquoted attributes.
      const regex = new RegExp(
        `<meta\\s+[^>]*?${attr}=["']${escapeRegExp(nameOrProperty)}["'][^>]*?content=["']([^"']*)["']`,
        "i"
      );
      const regexInverse = new RegExp(
        `<meta\\s+[^>]*?content=["']([^"']*)["'][^>]*?${attr}=["']${escapeRegExp(nameOrProperty)}["']`,
        "i"
      );
      
      const m1 = text.match(regex);
      if (m1 && m1[1]) return m1[1].trim();

      const m2 = text.match(regexInverse);
      if (m2 && m2[1]) return m2[1].trim();

      return "";
    };

    function escapeRegExp(string: string) {
      return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    // Capture Title
    let title = "";
    const titleMatch = text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (titleMatch && titleMatch[1]) {
      title = titleMatch[1].trim();
    } else {
      // Look for title meta tag as fallback
      title = extractMetaContent("title") || extractMetaContent("og:title", true);
    }

    // Capture Description
    const description = extractMetaContent("description");

    // Capture Keywords
    const keywords = extractMetaContent("keywords");

    // Capture Robots
    const robots = extractMetaContent("robots");

    // Capture Canonical link
    let canonical = "";
    const canonicalMatch = text.match(/<link\s+[^>]*?rel=["']canonical["'][^>]*?href=["']([^"']*)["']/i);
    if (canonicalMatch && canonicalMatch[1]) {
      canonical = canonicalMatch[1].trim();
    }

    // Viewport
    const viewport = extractMetaContent("viewport");

    // OG Metadata
    const ogTitle = extractMetaContent("og:title", true);
    const ogDesc = extractMetaContent("og:description", true);
    const ogImage = extractMetaContent("og:image", true);
    const ogUrl = extractMetaContent("og:url", true);

    // Twitter Card
    const twitterCard = extractMetaContent("twitter:card");

    // Perform analysis limits validation
    const titleLen = title.length;
    let titleStatus: "good" | "warning" | "error" = "good";
    let titleMessage = "Your page title sits perfectly within the search safe-zone.";
    if (titleLen === 0) {
      titleStatus = "error";
      titleMessage = "No Page Title tag discovered. A title is essential for ranking.";
    } else if (titleLen < 40) {
      titleStatus = "warning";
      titleMessage = "Title is short. Consider adding highly rich descriptive terms to leverage ranking visibility.";
    } else if (titleLen > 60) {
      titleStatus = "warning";
      titleMessage = "Title exceeds 60 characters and may get cut off on mobile search screens.";
    }

    const descriptionLen = description.length;
    let descriptionStatus: "good" | "warning" | "error" = "good";
    let descriptionMessage = "Your meta description has been drafted inside the ideal character range.";
    if (descriptionLen === 0) {
      descriptionStatus = "error";
      descriptionMessage = "Meta description is missing. Search engines will generate placeholder snippets which decrease CTR.";
    } else if (descriptionLen < 110) {
      descriptionStatus = "warning";
      descriptionMessage = "Description is brief. Provide more details on service values to entice search clicks.";
    } else if (descriptionLen > 165) {
      descriptionStatus = "warning";
      descriptionMessage = "Description exceeds 165 characters. Trailing texts will be replaced with an ellipsis (...) in crawler views.";
    }

    const keywordsList = keywords ? keywords.split(",").map((k) => k.trim()).filter(Boolean) : [];
    const keywordsCount = keywordsList.length;
    const keywordsStatus = keywordsCount > 0 ? "good" : "info";

    let robotsStatus: "good" | "info" | "warning" = "good";
    let robotsMessage = "Robots instructions permit default page audits and user access paths.";
    if (!robots) {
      robotsStatus = "good";
      robotsMessage = "No custom robots meta found. Defaults to standard indexable rules (index, follow).";
    } else if (robots.toLowerCase().includes("noindex")) {
      robotsStatus = "warning";
      robotsMessage = "Explicitly blocked from index (noindex). Search engine crawlers will hide this page from search archives.";
    }

    let canonicalStatus: "good" | "warning" = "good";
    let canonicalMessage = "A valid self-pointing canonical link exists to protect from listing duplication.";
    if (!canonical) {
      canonicalStatus = "warning";
      canonicalMessage = "No canonical URL configured. Search crawlers might index parameterized folders as duplicate blocks.";
    }

    let ogStatus: "good" | "warning" = "good";
    if (!ogTitle || !ogImage) {
      ogStatus = "warning";
    }

    let twitterStatus: "good" | "warning" = "good";
    if (!twitterCard) {
      twitterStatus = "warning";
    }

    setAnalyzed({
      title,
      titleLen,
      titleStatus,
      titleMessage,
      description,
      descriptionLen,
      descriptionStatus,
      descriptionMessage,
      keywords,
      keywordsCount,
      keywordsStatus,
      robots,
      robotsStatus,
      robotsMessage,
      canonical,
      canonicalStatus,
      canonicalMessage,
      viewport,
      viewportStatus: viewport ? "good" : "warning",
      ogTitle,
      ogDesc,
      ogImage,
      ogUrl,
      ogStatus,
      twitterCard,
      twitterStatus
    });

    setSuccessMsg("Analyzed your pasted XML metadata layout successfully in-sandbox.");
  };

  const loadDemo = (type: "ecommerce" | "blog" | "empty") => {
    if (type === "ecommerce") {
      setHtmlInput(`<title>Acme Running Shoes | Cloud Comfort Lite Sports Gear</title>
<meta name="description" content="Buy the ultimate ultra lightweight Acme Cloud Cushion running sneakers. High shock absorption and breathable elements with free delivery worldwide." />
<meta name="keywords" content="shoes, running shoes, athletics, sports" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link rel="canonical" href="https://acmeshoe.store/products/cloud-lite" />
<meta name="robots" content="index, follow" />
<meta property="og:title" content="Shop Acme Comfort Lite Shoes - Outdoor Athletics Only" />
<meta property="og:description" content="The absolute responsive training shoe designed for modern athletes." />
<meta property="og:image" content="https://acmeshoe.store/images/shoe-product.jpg" />
<meta name="twitter:card" content="summary" />`);
    } else if (type === "blog") {
      setHtmlInput(`<title>10 Secrets to High Conversion Web Pages - Complete Design Mastery 2026</title>
<meta name="description" content="Learn how tweaking core typography systems, enhancing padding blocks, and structuring dynamic call to action workflows will immediately double landing page engagement rates." />
<meta name="robots" content="index, nofollow" />
<link rel="canonical" href="https://uxdesignblog.co/posts/10-conversion-secrets" />`);
    } else {
      setHtmlInput(`<title>${batch15.tinyTitle}</title>
<!-- Missing description and standard tags entirely! -->
<meta name="keywords" content="nothing" />`);
    }
    setAnalyzed(null);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-500 shrink-0">
          <Eye className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{t.metaTagAnalyzerTitle || "Meta Tag Analyzer"}</h1>
          <p className="text-slate-500 text-xs sm:text-sm">{t.metaTagAnalyzerDesc || "Audit your website's header meta structure, verify size guidelines, and identify critical search engine index boundaries in-browser."}</p>
        </div>
      </div>

      <div className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 font-mono flex items-center justify-between">
          <span>{t.metaAnalyzerBtnSample || "Load Quick Sandbox Demo HTML Templates"}</span>
          <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-1 py-0.5 rounded">{et.metaAnalyzerPreloadedCode || "Preloaded Code"}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => loadDemo("ecommerce")}
            type="button"
            className="px-3 py-1.5 text-[11px] font-bold rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 transition"
          >
            {et.metaAnalyzerEcommercePage || "E-Commerce Page"}
          </button>
          <button
            onClick={() => loadDemo("blog")}
            type="button"
            className="px-3 py-1.5 text-[11px] font-bold rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 transition"
          >
            {et.metaAnalyzerArticleBlog || "Article Blog"}
          </button>
          <button
            onClick={() => loadDemo("empty")}
            type="button"
            className="px-3 py-1.5 text-[11px] font-bold rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 transition"
          >
            {et.metaAnalyzerBadSnippet || "Bad/Unoptimized Snippet"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-6">
        {/* Editor block Input */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">{t.metaAnalyzerInputLabel || "Header Tag Raw HTML Block"}</span>
            <button
               onClick={() => setHtmlInput("")}
               className="text-[10px] text-red-500 hover:text-red-700 font-bold"
            >
              {t.clear || "Clear Editor"}
            </button>
          </div>

          <textarea
            value={htmlInput}
            onChange={(e) => setHtmlInput(e.target.value)}
            placeholder={t.metaAnalyzerInputPlaceholder || "Paste your webpage <head> sector, title elements, or XML code tags block here..."}
            className="w-full text-[11px] font-mono p-4 bg-slate-900 border border-slate-800 text-teal-300 rounded-2xl focus:outline-none resize-none h-[320px] shadow-inner"
          />

          <button
            onClick={analyzeMetaTags}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition text-xs flex items-center justify-center space-x-2"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{t.metaAnalyzerBtnAnalyze || "Examine & Analyze Metadata"}</span>
          </button>
        </div>

        {/* Audit reports results column */}
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono block">{t.metaAnalyzerScoreTitle || "Diagnostic Analysis Report"}</span>

          {!analyzed ? (
            <div className="border border-dashed border-slate-200 rounded-2xl p-12 text-center text-slate-400 text-xs flex flex-col items-center justify-center h-full">
              <span className="p-3 bg-slate-50 rounded-full mb-3 text-slate-500">
                <FileSearch className="w-6 h-6" />
              </span>
              <p className="font-semibold text-slate-500">{et.metaAnalyzerNoActiveLogs || "No active audit logs."}</p>
              <p className="text-[11px] text-slate-450 mt-1">{et.metaAnalyzerNoActiveLogsDesc || "Paste HTML tag lines or click examine parameters to generate an instant detailed diagnostics report."}</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
              {/* Report 1 : Title Tag */}
              <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50 space-y-1.5">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5 uppercase font-mono">
                    <span className={`w-2 h-2 rounded-full ${
                      analyzed.titleStatus === "good" ? "bg-emerald-500" : analyzed.titleStatus === "warning" ? "bg-amber-500" : "bg-red-500"
                    }`} />
                    <span>{t.metaAnalyzerTitleCheck || "Title Element"}</span>
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    {analyzed.titleLen} {t.characters || "Characters"}
                  </span>
                </div>
                <p className="font-semibold text-slate-950 font-mono text-xs">{analyzed.title || (t.metaAnalyzerMissingTag || "No title discovered")}</p>
                <div className="text-[10px] text-slate-500 flex gap-1.5 items-start">
                  <Lightbulb className="w-3.5 h-3.5 mt-0.5 text-amber-500 shrink-0" />
                  <span>{analyzed.titleMessage}</span>
                </div>
              </div>

              {/* Report 2 : Description */}
              <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50 space-y-1.5">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5 uppercase font-mono">
                    <span className={`w-2 h-2 rounded-full ${
                      analyzed.descriptionStatus === "good" ? "bg-emerald-500" : analyzed.descriptionStatus === "warning" ? "bg-amber-500" : "bg-red-500"
                    }`} />
                    <span>{t.metaAnalyzerDescCheck || "Meta Description"}</span>
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    {analyzed.descriptionLen} {t.characters || "Characters"}
                  </span>
                </div>
                <p className="text-xs text-slate-850 bg-white p-2.5 rounded-lg border border-slate-150 leading-relaxed font-sans">{analyzed.description || "N/A"}</p>
                <div className="text-[10px] text-slate-500 flex gap-1.5 items-start">
                  <Lightbulb className="w-3.5 h-3.5 mt-0.5 text-amber-500 shrink-0" />
                  <span>{analyzed.descriptionMessage}</span>
                </div>
              </div>

              {/* Grid 2x2 for parameters list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Canonical */}
                <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-slate-400 uppercase font-mono block">{t.metaAnalyzerCanonicalCheck || "Link canonical url"}</span>
                  <p className="text-xs font-mono font-semibold text-slate-900 truncate">{analyzed.canonical || (t.metaAnalyzerMissingTag || "Not Configured")}</p>
                  <p className="text-[9px] text-slate-400 leading-tight">{analyzed.canonicalMessage}</p>
                </div>

                {/* Robots */}
                <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-slate-400 uppercase font-mono block">{t.metaAnalyzerRobotsCheck || "Robots Crawler Rules"}</span>
                  <p className="text-xs font-mono font-semibold text-slate-900 truncate">{analyzed.robots || "default index, follow"}</p>
                  <p className="text-[9px] text-slate-400 leading-tight">{analyzed.robotsMessage}</p>
                </div>

                {/* Keywords parameters */}
                <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-slate-400 uppercase font-mono block">{t.metaAnalyzerKeywordsCheck || "Meta Keywords Count"}</span>
                  <p className="text-xs font-mono font-semibold text-slate-900 truncate">{analyzed.keywordsCount} {t.words || "keywords"}</p>
                  <p className="text-[9px] text-slate-400 leading-tight">{analyzed.keywords || (t.metaAnalyzerMissingTag || "No keywords meta tag")}</p>
                </div>

                {/* Viewport scaling */}
                <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-slate-400 uppercase font-mono block">{t.metaAnalyzerViewportCheck || "Viewport Meta Responsive Check"}</span>
                  <p className="text-xs font-mono font-semibold text-slate-900 truncate">
                    {analyzed.viewport ? (et.metaAnalyzerRespViewportDetected || "Responsive viewport detected") : (et.metaAnalyzerNoViewportSpecified || "No viewport specified")}
                  </p>
                  <p className="text-[9px] text-slate-400 leading-tight">
                    {analyzed.viewportStatus === "good" ? (et.metaAnalyzerViewportGoodDesc || "Page correctly adapts scale sizes dynamically.") : (et.metaAnalyzerViewportWarnDesc || "Without a viewport tag, pages suffer poor visual sizing indexes.")}
                  </p>
                </div>
              </div>

              {/* OG visual validation banner card */}
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2">
                <h4 className="text-xs font-extrabold text-slate-800 uppercase font-mono flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${analyzed.ogStatus === "good" ? "bg-emerald-500" : "bg-amber-500"}`} />
                  <span>{t.metaAnalyzerTabSocial || "Social Open Graph Structure Check"}</span>
                </h4>
                <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-550 pt-1">
                  <div>
                    <span className="font-mono font-bold block">{t.metaAnalyzerOgTitle || "OG Title"}:</span>
                    <span className="text-slate-800 line-clamp-1">{analyzed.ogTitle || "❌ Missing"}</span>
                  </div>
                  <div>
                    <span className="font-mono font-bold block">{t.metaAnalyzerOgImage || "OG Image Link"}:</span>
                    <span className="text-slate-800 line-clamp-1">{analyzed.ogImage || "❌ Missing"}</span>
                  </div>
                  <div>
                    <span className="font-mono font-bold block">{t.metaAnalyzerOgUrl || "OG Canonical Url"}:</span>
                    <span className="text-slate-800 line-clamp-1">{analyzed.ogUrl || "❌ Missing"}</span>
                  </div>
                  <div>
                    <span className="font-mono font-bold block">{t.metaAnalyzerTwitterCard || "Twitter/X card"}:</span>
                    <span className="text-slate-800 line-clamp-1">{analyzed.twitterCard || "❌ Missing"}</span>
                  </div>
                </div>
                {analyzed.ogStatus === "warning" && (
                  <p className="text-[9px] text-amber-600 font-semibold bg-amber-50/50 p-2 border border-amber-100 rounded-lg mt-2">
                    {et.metaAnalyzerSocialWarningNote || "Note: Complete your og:title and og:image properties to ensure social shares preview gracefully under high definition layouts."}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

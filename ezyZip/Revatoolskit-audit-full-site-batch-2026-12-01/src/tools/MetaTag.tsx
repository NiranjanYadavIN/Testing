import React, { useState } from "react";
import { Copy, Check, Info, FileText, Sparkles, Sliders, Code, AlertCircle, CheckCircle, Eye, Globe } from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

export default function MetaTag() {
  const { batch6PdfSeo: t, lang, batch14 } = useI18n();
  const et = getExtraToolTranslations(lang);
  // Standard Meta Tags state
  const [title, setTitle] = useState("My Awesome Website Title");
  const [description, setDescription] = useState("This is highly optimized metadata text detailing this premium online presence with premium features.");
  const [keywords, setKeywords] = useState("seo, optimizer, builder, fast, local");
  const [author, setAuthor] = useState("");
  const [robotsIndex, setRobotsIndex] = useState("index");
  const [robotsFollow, setRobotsFollow] = useState("follow");

  // Open Graph / Facebook state
  const [ogTitle, setOgTitle] = useState("");
  const [ogDescription, setOgDescription] = useState("");
  const [ogUrl, setOgUrl] = useState("https://yoursite.com");
  const [ogImage, setOgImage] = useState("https://yoursite.com/banner.png");
  const [ogType, setOgType] = useState("website");

  // Twitter cards state
  const [twitterCard, setTwitterCard] = useState("summary_large_image");
  const [twitterCreator, setTwitterCreator] = useState("@mybrand");
  const [twitterTitle, setTwitterTitle] = useState("");
  const [twitterDescription, setTwitterDescription] = useState("");
  const [twitterImage, setTwitterImage] = useState("");

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"standard" | "og" | "twitter" | "all">("all");

  const buildMetaTags = () => {
    let lines: string[] = [];
    lines.push(`<!-- Primary Search Engine Meta Tags -->`);
    lines.push(`<title>${title || "Untitled Document"}</title>`);
    if (description) lines.push(`<meta name="title" content="${title.replace(/"/g, "&quot;")}" />`);
    if (description) lines.push(`<meta name="description" content="${description.replace(/"/g, "&quot;")}" />`);
    if (keywords) lines.push(`<meta name="keywords" content="${keywords.replace(/"/g, "&quot;")}" />`);
    if (author) lines.push(`<meta name="author" content="${author.replace(/"/g, "&quot;")}" />`);
    lines.push(`<meta name="robots" content="${robotsIndex}, ${robotsFollow}" />`);

    // OG Tags
    const finalOgTitle = ogTitle || title;
    const finalOgDesc = ogDescription || description;
    lines.push(`\n<!-- Open Graph / Meta Properties for Facebook & LinkedIn -->`);
    lines.push(`<meta property="og:type" content="${ogType}" />`);
    lines.push(`<meta property="og:url" content="${ogUrl}" />`);
    lines.push(`<meta property="og:title" content="${finalOgTitle.replace(/"/g, "&quot;")}" />`);
    if (finalOgDesc) lines.push(`<meta property="og:description" content="${finalOgDesc.replace(/"/g, "&quot;")}" />`);
    if (ogImage) lines.push(`<meta property="og:image" content="${ogImage}" />`);

    // Twitter Card Tags
    const finalTwTitle = twitterTitle || ogTitle || title;
    const finalTwDesc = twitterDescription || ogDescription || description;
    const finalTwImg = twitterImage || ogImage;
    lines.push(`\n<!-- Meta Properties for Twitter / X -->`);
    lines.push(`<meta name="twitter:card" content="${twitterCard}" />`);
    lines.push(`<meta name="twitter:url" content="${ogUrl}" />`);
    lines.push(`<meta name="twitter:title" content="${finalTwTitle.replace(/"/g, "&quot;")}" />`);
    if (finalTwDesc) lines.push(`<meta name="twitter:description" content="${finalTwDesc.replace(/"/g, "&quot;")}" />`);
    if (finalTwImg) lines.push(`<meta name="twitter:image" content="${finalTwImg}" />`);
    if (twitterCreator) lines.push(`<meta name="twitter:creator" content="${twitterCreator.replace(/"/g, "&quot;")}" />`);

    return lines.join("\n");
  };

  const getFilteredTags = () => {
    let lines: string[] = [];
    
    if (activeTab === "standard" || activeTab === "all") {
      lines.push(`<!-- Primary Search Engine Meta Tags -->`);
      lines.push(`<title>${title || "Untitled Document"}</title>`);
      if (description) lines.push(`<meta name="description" content="${description.replace(/"/g, "&quot;")}" />`);
      if (keywords) lines.push(`<meta name="keywords" content="${keywords.replace(/"/g, "&quot;")}" />`);
      if (author) lines.push(`<meta name="author" content="${author.replace(/"/g, "&quot;")}" />`);
      lines.push(`<meta name="robots" content="${robotsIndex}, ${robotsFollow}" />`);
    }

    if (activeTab === "og" || activeTab === "all") {
      const finalOgTitle = ogTitle || title;
      const finalOgDesc = ogDescription || description;
      if (activeTab !== "all") lines.push(`<!-- Open Graph / Meta Properties for Facebook & LinkedIn -->`);
      lines.push(`<meta property="og:type" content="${ogType}" />`);
      lines.push(`<meta property="og:url" content="${ogUrl}" />`);
      lines.push(`<meta property="og:title" content="${finalOgTitle.replace(/"/g, "&quot;")}" />`);
      if (finalOgDesc) lines.push(`<meta property="og:description" content="${finalOgDesc.replace(/"/g, "&quot;")}" />`);
      if (ogImage) lines.push(`<meta property="og:image" content="${ogImage}" />`);
    }

    if (activeTab === "twitter" || activeTab === "all") {
      const finalTwTitle = twitterTitle || ogTitle || title;
      const finalTwDesc = twitterDescription || ogDescription || description;
      const finalTwImg = twitterImage || ogImage;
      if (activeTab !== "all") lines.push(`<!-- Meta Properties for Twitter / X -->`);
      lines.push(`<meta name="twitter:card" content="${twitterCard}" />`);
      lines.push(`<meta name="twitter:url" content="${ogUrl}" />`);
      lines.push(`<meta name="twitter:title" content="${finalTwTitle.replace(/"/g, "&quot;")}" />`);
      if (finalTwDesc) lines.push(`<meta name="twitter:description" content="${finalTwDesc.replace(/"/g, "&quot;")}" />`);
      if (finalTwImg) lines.push(`<meta name="twitter:image" content="${finalTwImg}" />`);
      if (twitterCreator) lines.push(`<meta name="twitter:creator" content="${twitterCreator.replace(/"/g, "&quot;")}" />`);
    }

    return lines.join("\n");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getFilteredTags());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const getTabLabel = (tab: "all" | "standard" | "og" | "twitter") => {
    switch (tab) {
      case "all": return t.metaTagTabAll;
      case "standard": return t.metaTagTabStandard;
      case "og": return t.metaTagTabOg;
      case "twitter": return t.metaTagTabTwitter;
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-500 shrink-0">
          <Code className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{t.metaTagTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{t.metaTagDesc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-6">
        {/* Form parameters Column */}
        <div className="lg:col-span-6 space-y-5 h-[520px] overflow-y-auto pr-1">
          {/* Section 1: Standard Meta Tags */}
          <div className="space-y-3 p-4 bg-slate-50 border border-slate-205 rounded-2xl">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono border-b border-slate-200/60 pb-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              <span>{t.metaTagStandardTitle}</span>
            </h3>

            <div className="space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagWebsiteTitle}</label>
                  <span className={`${title.length > 60 ? "text-red-500" : "text-slate-400"} text-[9px] font-mono font-bold`}>
                    {title.length}/60
                  </span>
                </div>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. My Website Home"
                  className="w-full text-xs p-2 bg-white border border-slate-200 focus:outline-none rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagMetaDescription}</label>
                  <span className={`${description.length > 160 ? "text-red-500" : "text-green-600"} text-[9px] font-mono font-bold`}>
                    {description.length}/160
                  </span>
                </div>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. High quality service offering premium tools completely offline..."
                  rows={2}
                  className="w-full text-xs p-2 bg-white border border-slate-200 focus:outline-none rounded-lg resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagRobotsIndex}</label>
                  <select
                    value={robotsIndex}
                    onChange={(e) => setRobotsIndex(e.target.value)}
                    className="w-full text-xs p-1.5 bg-white border border-slate-202 rounded-lg cursor-pointer"
                  >
                    <option value="index">{t.metaTagOptionIndex}</option>
                    <option value="noindex">{t.metaTagOptionNoindex}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagRobotsFollow}</label>
                  <select
                    value={robotsFollow}
                    onChange={(e) => setRobotsFollow(e.target.value)}
                    className="w-full text-xs p-1.5 bg-white border border-slate-202 rounded-lg cursor-pointer"
                  >
                    <option value="follow">{t.metaTagOptionFollow}</option>
                    <option value="nofollow">{t.metaTagOptionNofollow}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagKeywords}</label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="e.g. tools, fast, responsive"
                    className="w-full text-xs p-1.5 bg-white border border-slate-200 focus:outline-none rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagAuthorName}</label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Acme Corp"
                    className="w-full text-xs p-1.5 bg-white border border-slate-200 focus:outline-none rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Open Graph / Facebook */}
          <div className="space-y-3 p-4 bg-slate-50/80 border border-slate-205 rounded-2xl">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono border-b border-slate-200/60 pb-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span>{t.metaTagOgTitle}</span>
            </h3>

            <div className="space-y-2.5">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagOgUrl}</label>
                <input
                  type="text"
                  value={ogUrl}
                  onChange={(e) => setOgUrl(e.target.value)}
                  className="w-full text-xs p-1.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagOgTitle}</label>
                <input
                  type="text"
                  value={ogTitle}
                  onChange={(e) => setOgTitle(e.target.value)}
                  placeholder={batch14.defaultsToStandardTitleAbove}
                  className="w-full text-xs p-1.5 bg-white border border-slate-200 focus:outline-none rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagOgImage}</label>
                <input
                  type="text"
                  value={ogImage}
                  onChange={(e) => setOgImage(e.target.value)}
                  placeholder={batch14.linkToAbsoluteBannerPng}
                  className="w-full text-xs p-1.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono text-[10px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagOgType}</label>
                  <select
                    value={ogType}
                    onChange={(e) => setOgType(e.target.value)}
                    className="w-full text-xs p-1.5 bg-white border border-slate-202 rounded-lg cursor-pointer"
                  >
                    <option value="website">{t.metaTagTypeWebsite}</option>
                    <option value="article">{t.metaTagTypeArticle}</option>
                    <option value="book">{t.metaTagTypeBook}</option>
                    <option value="profile">{t.metaTagTypeProfile}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagOgCustomDesc}</label>
                  <input
                    type="text"
                    value={ogDescription}
                    onChange={(e) => setOgDescription(e.target.value)}
                    placeholder={batch14.defaultsToStandardDescription}
                    className="w-full text-xs p-1.5 bg-white border border-slate-200 focus:outline-none rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Twitter / X */}
          <div className="space-y-3 p-4 bg-slate-50/80 border border-slate-205 rounded-2xl">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono border-b border-slate-200/60 pb-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-900" />
              <span>{t.metaTagTwitterTitle}</span>
            </h3>

            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagTwitterCard}</label>
                  <select
                    value={twitterCard}
                    onChange={(e) => setTwitterCard(e.target.value)}
                    className="w-full text-xs p-1.5 bg-white border border-slate-202 rounded-lg cursor-pointer"
                  >
                    <option value="summary_large_image">{t.metaTagCardLarge}</option>
                    <option value="summary">{t.metaTagCardSummary}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.metaTagTwitterCreator}</label>
                  <input
                    type="text"
                    value={twitterCreator}
                    onChange={(e) => setTwitterCreator(e.target.value)}
                    placeholder="e.g. @brandname"
                    className="w-full text-xs p-1.5 bg-white border border-slate-200 focus:outline-none rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Previewer and Code export column */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          {/* Live search engines visualization renders list */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono block">{t.metaTagVisualSearch}</span>
            <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl">
              {/* Google block mockup */}
              <div className="space-y-1 max-w-md">
                <div className="flex items-center space-x-1.5 text-xs text-slate-600 font-sans">
                  <span className="bg-slate-200 rounded px-1 text-[9px] font-bold">{et.searchPreview || "Search Preview"}</span>
                  <span className="truncate text-slate-500 font-mono text-[10px]">{ogUrl}</span>
                </div>
                <h4 className="text-sm text-indigo-700 font-sans hover:underline cursor-pointer font-semibold truncate leading-tight">
                  {title || (et.pageTitlePreview || "Page Title Preview")}
                </h4>
                <p className="text-[11px] text-slate-600 font-sans leading-snug">
                  {description || (et.metaDescSnippetPreview || "Meta description snippet preview will display here dynamically.")}
                </p>
              </div>
            </div>
          </div>

          {/* Facebook/OG Social preview block */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono block">{t.metaTagSocialPreview}</span>
              <span className="text-[9px] text-amber-600 font-bold font-mono">{t.metaTagSimulatedCard}</span>
            </div>
            <div className="border border-slate-150 rounded-2xl overflow-hidden bg-slate-50">
              <div className="h-28 bg-slate-200 flex items-center justify-center relative overflow-hidden text-center text-[10px] text-slate-450 font-mono">
                {ogImage ? (
                  <img
                    src={ogImage}
                    alt="Social OpenGraph Asset"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback visual
                      (e.target as any).style.display = "none";
                    }}
                  />
                ) : null}
                <div className="absolute inset-0 bg-black/5 flex items-center justify-center font-bold font-display text-white drop-shadow">
                  {t.metaTagBannerPreview}
                </div>
              </div>
              <div className="p-3 space-y-1 bg-white">
                <span className="text-[9px] text-slate-400 font-bold tracking-wider uppercase font-mono">{new URL(ogUrl).hostname || "yoursite.com"}</span>
                <h5 className="text-[11px] font-bold text-slate-800 line-clamp-1">{ogTitle || title}</h5>
                <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">{ogDescription || description}</p>
              </div>
            </div>
          </div>

          {/* Generated Code segments */}
          <div className="space-y-2 flex-grow flex flex-col justify-end">
            <div className="flex justify-between items-center text-xs">
              {/* Category tabs */}
              <div className="flex space-x-1.5 bg-slate-100 p-0.5 rounded-lg font-mono font-bold text-[9px]">
                {(["all", "standard", "og", "twitter"] as const).map((tb) => (
                  <button
                    key={tb}
                    onClick={() => setActiveTab(tb)}
                    className={`px-1.5 py-1 rounded capitalize transition-colors cursor-pointer ${
                      activeTab === tb ? "bg-white text-slate-900 shadow-sm" : "text-slate-450 hover:text-slate-850"
                    }`}
                  >
                    {getTabLabel(tb)}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCopy}
                className="text-xs font-bold text-indigo-500 hover:text-indigo-700 transition cursor-pointer"
              >
                {copied ? t.copied : t.metaTagCopyCode}
              </button>
            </div>

            <pre className="w-full text-[9px] sm:text-[10px] font-mono p-3 bg-slate-900 border border-slate-800 text-teal-300 rounded-2xl overflow-auto h-[160px] shadow-inner leading-normal">
              {getFilteredTags()}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

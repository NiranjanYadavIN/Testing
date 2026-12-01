import React, { useState, useRef } from "react";
import { Upload, Copy, Check, RefreshCw, Eye, Sparkles, FileCode, Monitor, Share2, Globe, Heart } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function OpenGraphPreview() {
  const { batch7SocialText: t, batch9, batch15 } = useI18n();
  // Metadata states
  const [url, setUrl] = useState<string>("https://revatoolskit.com");
  const [title, setTitle] = useState<string>("RevaToolsKit - Free Web Developer Tools and Utilities");
  const [description, setDescription] = useState<string>("Free browser tools for formatting code, working with files, and creating developer resources. Check each tool for its data-handling details.");
  const [imageUrl, setImageUrl] = useState<string>("https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop");
  const [siteName, setSiteName] = useState<string>("RevaToolsKit");
  const [twitterUser, setTwitterUser] = useState<string>("@revatoolskit");

  // Tab control
  const [activePlatform, setActivePlatform] = useState<"google" | "facebook" | "twitter" | "linkedin">("google");
  const [copied, setCopied] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseHttpUrl = (value: string): string => {
    try {
      const parsed = new URL(value);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : "";
    } catch {
      return "";
    }
  };
  const safePageUrl = parseHttpUrl(url);
  const safeImageUrl = /^data:image\/(?:png|jpeg|webp|gif);base64,/i.test(imageUrl)
    ? imageUrl
    : parseHttpUrl(imageUrl);
  const safeMetaImageUrl = safeImageUrl.startsWith("data:") ? "" : safeImageUrl;
  const escapeHtmlAttribute = (value: string): string =>
    value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const safeDomain = safePageUrl ? new URL(safePageUrl).hostname : "";

  // Generate HTML meta tags
  const generateMetaString = () => {
    return [
      `<!-- Standard HTML Meta Tags -->`,
      `<title>${escapeHtmlAttribute(title)}</title>`,
      `<meta name="description" content="${escapeHtmlAttribute(description)}" />`,
      ``,
      `<!-- Facebook Open Graph Meta Tags -->`,
      `<meta property="og:url" content="${escapeHtmlAttribute(safePageUrl)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:title" content="${escapeHtmlAttribute(title)}" />`,
      `<meta property="og:description" content="${escapeHtmlAttribute(description)}" />`,
      `<meta property="og:image" content="${escapeHtmlAttribute(safeMetaImageUrl)}" />`,
      `<meta property="og:site_name" content="${escapeHtmlAttribute(siteName)}" />`,
      ``,
      `<!-- Twitter / X Meta Cards -->`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta property="twitter:domain" content="${escapeHtmlAttribute(safeDomain)}" />`,
      `<meta property="twitter:url" content="${escapeHtmlAttribute(safePageUrl)}" />`,
      `<meta name="twitter:title" content="${escapeHtmlAttribute(title)}" />`,
      `<meta name="twitter:description" content="${escapeHtmlAttribute(description)}" />`,
      `<meta name="twitter:image" content="${escapeHtmlAttribute(safeImageUrl)}" />`,
      twitterUser ? `<meta name="twitter:creator" content="${escapeHtmlAttribute(twitterUser)}" />` : ""
    ].filter(Boolean).join("\n");
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(generateMetaString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleLocalImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)) {
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === "string") setImageUrl(event.target.result);
      e.target.value = "";
    };
    reader.onerror = () => { e.target.value = ""; };
    reader.onabort = () => { e.target.value = ""; };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="opengraph-preview-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side Inputs Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">{t.settings || "Meta Properties Editor"}</span>
            
            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.ogPageUrl || "Target Page URL"}</label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  placeholder="https://example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.ogMetaTitle || "Meta Title (Max 60 chars optimal)"}</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  placeholder={batch15.siteTitleHeader}
                />
                <span className="text-[10px] font-semibold text-slate-400 mt-1 block text-right">{title.length} / 60 {t.characters || "Characters"}</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.ogMetaDesc || "Meta Description (Max 155 chars optimal)"}</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength={300}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium h-24 resize-none"
                  placeholder="Insert structured description lines..."
                />
                <span className="text-[10px] font-semibold text-slate-400 mt-1 block text-right">{description.length} / 155 {t.characters || "Characters"}</span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase">{t.ogImageUrl || "Og Image URL / Banner"}</label>
            <p className="text-[10px] text-slate-400 mt-1">Local uploads are for preview only. Use a public HTTPS image URL in the generated social tags.</p>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-[10px] text-amber-600 hover:text-amber-700 font-bold uppercase transition-colors"
                  >
                    {t.ogUploadImage || "Upload Local"}
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleLocalImageUpload}
                    className="hidden"
                  />
                </div>
                <input
                  type="text"
                  value={imageUrl.startsWith("data:") ? batch9.localFileDataLoaded : imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  disabled={imageUrl.startsWith("data:")}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  placeholder="https://example.com/banner.jpg"
                />
                {imageUrl.startsWith("data:") && (
                  <button
                    onClick={() => setImageUrl("https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop")}
                    className="text-[9px] text-red-500 hover:text-red-600 font-bold block mt-1"
                  >
                    {batch9.resetImageTemplate}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.ogSiteName || "Site Brand Name"}</label>
                  <input
                    type="text"
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.ogTwitterUser || "Twitter Handle"}</label>
                  <input
                    type="text"
                    value={twitterUser}
                    onChange={(e) => setTwitterUser(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                    placeholder="@company"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Preview visual blocks */}
        <div className="lg:col-span-7 space-y-6">
          {/* Tab selector */}
          <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200" id="platform-tabs">
            <button
              onClick={() => setActivePlatform("google")}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all ${
                activePlatform === "google" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.ogTabGoogle || "Google Search"}
            </button>
            <button
              onClick={() => setActivePlatform("facebook")}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all ${
                activePlatform === "facebook" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.ogTabFacebook || "Facebook Feed"}
            </button>
            <button
              onClick={() => setActivePlatform("twitter")}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all ${
                activePlatform === "twitter" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.ogTabTwitter || "Twitter / X"}
            </button>
            <button
              onClick={() => setActivePlatform("linkedin")}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all ${
                activePlatform === "linkedin" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.ogTabLinkedin || "LinkedIn"}
            </button>
          </div>

          {/* Visual Canvas Block */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[280px] flex flex-col justify-center animate-fade-in">
            {/* Google Preview */}
            {activePlatform === "google" && (
              <div className="space-y-1 font-sans">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-2 tracking-wider">{t.preview || "Estimated Search Result Block"}</span>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-slate-850 truncate">{url}</span>
                </div>
                <h3 className="text-amber-600 hover:underline font-bold text-lg leading-tight tracking-tight cursor-pointer">
                  {title || "Please enter a title"}
                </h3>
                <p className="text-sm text-slate-600 leading-normal max-w-full break-words">
                  {description || "Insert description of your target application to view real snippet data."}
                </p>
              </div>
            )}

            {/* Facebook Preview Card */}
            {activePlatform === "facebook" && (
              <div className="border border-slate-200 rounded-xl overflow-hidden font-sans shadow-sm bg-[#f2f3f5] max-w-[500px] mx-auto">
                <span className="text-[10px] uppercase font-bold text-slate-400 block px-4 py-2 bg-white border-b border-slate-100">{t.ogTabFacebook || "Estimated Facebook Shared Preview"}</span>
                <div className="relative aspect-video w-full bg-slate-900 flex items-center justify-center overflow-hidden">
                  <img
                    src={safeImageUrl || undefined}
                    alt="Meta visual"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 bg-white space-y-1 border-t border-slate-150">
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wide">
                    {url.replace(/^https?:\/\//i, "").split("/")[0]}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 leading-snug truncate">
                    {title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            )}

            {/* Twitter Preview Card */}
            {activePlatform === "twitter" && (
              <div className="border border-slate-200 rounded-2xl overflow-hidden font-sans shadow-sm max-w-[500px] mx-auto bg-white">
                <span className="text-[10px] uppercase font-bold text-slate-400 block px-4 py-2 bg-slate-50 border-b border-slate-150">{t.ogTabTwitter || "Estimated Twitter / X Meta Card"}</span>
                <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
                  <img
                    src={imageUrl || undefined}
                    alt="Meta Twitter"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md font-mono tracking-wide">
                    {url.replace(/^https?:\/\//i, "").split("/")[0].toUpperCase()}
                  </div>
                </div>
                <div className="p-4 space-y-1.5 border-t border-slate-100">
                  <h4 className="font-bold text-sm text-slate-900 leading-snug truncate">
                    {title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            )}

            {/* LinkedIn Preview Card */}
            {activePlatform === "linkedin" && (
              <div className="border border-slate-200 rounded-lg overflow-hidden font-sans shadow-sm max-w-[500px] mx-auto bg-slate-50">
                <span className="text-[10px] uppercase font-bold text-slate-400 block px-4 py-2 bg-white border-b border-slate-155">{t.ogTabLinkedin || "Estimated LinkedIn Shared Frame"}</span>
                <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                  <img
                    src={imageUrl || undefined}
                    alt="Meta LinkedIn"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 bg-white space-y-1 border-t border-slate-100 font-sans">
                  <h4 className="font-bold text-sm text-slate-800 leading-snug truncate">
                    {title}
                  </h4>
                  <span className="text-[11px] text-slate-400 block font-semibold truncate">
                    {url.replace(/^https?:\/\//i, "")}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Rendered HTML Code Block */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{t.ogTabCode || "Generated Social Meta Tags"}</span>
              <button
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    <span>{t.copied || "Copied tags!"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.ogCopyCode || "Copy Metadata Code"}</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-slate-950 rounded-xl p-4 overflow-y-auto max-h-56 border border-slate-900">
              <pre className="font-mono text-[11px] text-teal-300 leading-relaxed whitespace-pre-wrap">{generateMetaString()}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

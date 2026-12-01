import { useState, useMemo } from "react";
import { Copy, Check, RotateCcw, TrendingUp, Sparkles, QrCode, ClipboardCheck, ArrowUpRight, HelpCircle } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function UtmBuilder() {
  const { batch7SocialText: t } = useI18n();
  const [websiteUrl, setWebsiteUrl] = useState("https://mybrand.com/shop");
  const [utmSource, setUtmSource] = useState("newsletter");
  const [utmMedium, setUtmMedium] = useState("email");
  const [utmCampaign, setUtmCampaign] = useState("summer_promo");
  const [utmTerm, setUtmTerm] = useState("");
  const [utmContent, setUtmContent] = useState("");
  const [forceLowercase, setForceLowercase] = useState(true);
  const [copied, setCopied] = useState(false);

  const presetMarketingChannels = useMemo(() => [
    { name: t.utmPresetGoogleAds || "Google Ads (Paid)", source: "google", medium: "cpc" },
    { name: t.utmPresetFacebook || "Facebook (Organic)", source: "facebook", medium: "social" },
    { name: t.utmPresetLinkedin || "LinkedIn (Organic)", source: "linkedin", medium: "social" },
    { name: t.utmPresetEmail || "Email Newsletter", source: "newsletter", medium: "email" },
    { name: t.utmPresetTwitter || "Twitter / X Post", source: "twitter", medium: "social" },
    { name: t.utmPresetAffiliate || "Affiliate Link", source: "partner", medium: "affiliate" }
  ], [t]);

  // Marketer Preset Loader
  const loadPreset = (preset: { source: string; medium: string }) => {
    setUtmSource(preset.source);
    setUtmMedium(preset.medium);
  };

  // Compile final URL with advanced parsing checks (query strings, anchors, trailing slashes)
  const finalCampaignUrl = useMemo(() => {
    if (!websiteUrl) return "";

    try {
      let trimmedUrl = websiteUrl.trim();
      
      // Auto-prefix protocol if absent
      if (!/^https?:\/\//i.test(trimmedUrl)) {
        trimmedUrl = "https://" + trimmedUrl;
      }

      // Parse the url to safely separate fragment anchor hashes (#) from query parameters
      let baseUrl = trimmedUrl;
      let hashFragment = "";
      
      if (trimmedUrl.includes("#")) {
        const hashIdx = trimmedUrl.indexOf("#");
        baseUrl = trimmedUrl.substring(0, hashIdx);
        hashFragment = trimmedUrl.substring(hashIdx); // e.g. '#pricing'
      }

      // Build parameters list
      const paramsList: string[] = [];

      const formatValue = (str: string) => {
        const cleaned = str.trim();
        return forceLowercase ? cleaned.toLowerCase() : cleaned;
      };

      if (utmSource) paramsList.push(`utm_source=${encodeURIComponent(formatValue(utmSource))}`);
      if (utmMedium) paramsList.push(`utm_medium=${encodeURIComponent(formatValue(utmMedium))}`);
      if (utmCampaign) paramsList.push(`utm_campaign=${encodeURIComponent(formatValue(utmCampaign))}`);
      if (utmTerm) paramsList.push(`utm_term=${encodeURIComponent(formatValue(utmTerm))}`);
      if (utmContent) paramsList.push(`utm_content=${encodeURIComponent(formatValue(utmContent))}`);

      if (paramsList.length === 0) return trimmedUrl;

      // Check if base URL already has existing query parameters
      const hasQuery = baseUrl.includes("?");
      const joinSymbol = hasQuery ? "&" : "?";
      
      return `${baseUrl}${joinSymbol}${paramsList.join("&")}${hashFragment}`;
    } catch {
      return "Malformed Website URL Input";
    }
  }, [websiteUrl, utmSource, utmMedium, utmCampaign, utmTerm, utmContent, forceLowercase]);

  // Integrated QR code URL helper
  const qrCodeUrl = useMemo(() => {
    if (!finalCampaignUrl || finalCampaignUrl.startsWith("Malformed")) return "";
    return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(finalCampaignUrl)}&margin=10`;
  }, [finalCampaignUrl]);

  const handleCopy = () => {
    if (!finalCampaignUrl || finalCampaignUrl.startsWith("Malformed")) return;
    navigator.clipboard.writeText(finalCampaignUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleOpenLink = () => {
    if (!finalCampaignUrl || finalCampaignUrl.startsWith("Malformed")) return;
    window.open(finalCampaignUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-8" id="utm-builder-root">
      
      {/* Parameters Setup and Presets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Inputs panel */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <span>{t.options || "Campaign Parameter Configuration"}</span>
            </h3>
            <button
              onClick={() => {
                setWebsiteUrl("https://mybrand.com/shop");
                setUtmSource("newsletter");
                setUtmMedium("email");
                setUtmCampaign("summer_promo");
                setUtmTerm("");
                setUtmContent("");
                setForceLowercase(true);
              }}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center space-x-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.reset || "Reset"}</span>
            </button>
          </div>

          {/* Preset Buttons */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>{t.utmPresets || "Marketer Channel Presets"}</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {presetMarketingChannels.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => loadPreset(preset)}
                  className="py-2 px-2 text-xs border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded-xl text-left font-medium text-slate-700 transition flex flex-col justify-between cursor-pointer"
                >
                  <span className="text-[10px] text-slate-400 block tracking-wide font-mono truncate">
                    {preset.name}
                  </span>
                  <span className="text-[11px] text-slate-800 font-bold">
                    {preset.source} / {preset.medium}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Website URL */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {t.utmWebsiteUrl || "Website Landing Page URL"}
            </label>
            <input
              type="text"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="e.g. https://mybrand.com/landing-page#pricing"
              className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none text-slate-800 transition-all font-mono text-sm"
              id="utm-website-url"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Campaign Source */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.utmSource || "Campaign Source"} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={utmSource}
                onChange={(e) => setUtmSource(e.target.value)}
                placeholder={t.utmSourceHelp || "e.g. newsletter, google, facebook"}
                className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none text-slate-800 text-sm transition"
                required
              />
            </div>

            {/* Campaign Medium */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.utmMedium || "Campaign Medium"} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={utmMedium}
                onChange={(e) => setUtmMedium(e.target.value)}
                placeholder={t.utmMediumHelp || "e.g. email, cpc, banner, social"}
                className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none text-slate-800 text-sm transition"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Campaign Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.utmCampaign || "Campaign Name"} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={utmCampaign}
                onChange={(e) => setUtmCampaign(e.target.value)}
                placeholder={t.utmCampaignHelp || "e.g. black_friday_2026"}
                className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none text-slate-800 text-sm transition"
                required
              />
            </div>

            {/* Campaign Term */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.utmTerm || "Campaign Term"}
              </label>
              <input
                type="text"
                value={utmTerm}
                onChange={(e) => setUtmTerm(e.target.value)}
                placeholder={t.utmTermHelp || "e.g. targeted_running_shoes"}
                className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none text-slate-800 text-sm transition"
              />
            </div>

            {/* Campaign Content */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.utmContent || "Campaign Content"}
              </label>
              <input
                type="text"
                value={utmContent}
                onChange={(e) => setUtmContent(e.target.value)}
                placeholder={t.utmContentHelp || "e.g. blue_logo_banner"}
                className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none text-slate-800 text-sm transition"
              />
            </div>
          </div>

          {/* Capitalization Controls */}
          <div className="border-t border-slate-100 pt-4 flex items-center space-x-3">
            <input
              type="checkbox"
              id="lowercase-toggle"
              checked={forceLowercase}
              onChange={(e) => setForceLowercase(e.target.checked)}
              className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500 cursor-pointer"
            />
            <label htmlFor="lowercase-toggle" className="text-xs font-bold text-slate-600 tracking-wide select-none cursor-pointer">
              {t.utmForceLowercase || "Enforce standard lowercase format tags (Suggested best practice)"}
            </label>
          </div>

        </div>

        {/* Right Output results Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl border border-slate-800 shadow-xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-2 border-b border-white/[0.08] pb-3">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span>{t.utmGeneratedUrl || "Assembled UTM Campaign String"}</span>
            </h4>

            {websiteUrl ? (
              <div className="space-y-4">
                {/* QR Code vector card */}
                <div className="flex flex-col items-center justify-center bg-white p-4 rounded-xl border border-slate-800 max-w-[210px] mx-auto shadow-inner">
                  <img
                    src={qrCodeUrl || undefined}
                    alt="UTM Link Builder QR Campaign"
                    className="w-full aspect-square object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-[10px] text-slate-400 mt-2 font-mono tracking-wide">
                    QR Code with embedded UTMs
                  </span>
                </div>

                <div className="space-y-1 bg-slate-850 border border-slate-800 p-3.5 rounded-xl break-all">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-2">
                    {t.result || "Marketing link result"}
                  </span>
                  <p className="text-xs font-mono text-emerald-400 select-all leading-normal">
                    {finalCampaignUrl}
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500">
                <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-2" />
                <p className="text-xs">Provide a target Website URL to compile credentials parameters.</p>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-3 border-t border-white/[0.08]">
            <button
              onClick={handleCopy}
              disabled={!finalCampaignUrl || finalCampaignUrl.startsWith("Malformed")}
              className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center space-x-2 shadow hover:shadow-lg hover:shadow-emerald-600/10 transition-all disabled:bg-slate-800 disabled:text-slate-600 cursor-pointer"
            >
              {copied ? (
                <>
                  <ClipboardCheck className="w-4 h-4" />
                  <span>{t.copied || "Copied tracking URL!"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{t.copy || "Copy Complete URL"}</span>
                </>
              )}
            </button>

            <button
              onClick={handleOpenLink}
              disabled={!finalCampaignUrl || finalCampaignUrl.startsWith("Malformed")}
              className="w-full h-11 bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white font-bold rounded-xl flex items-center justify-center space-x-2 border border-white/[0.08] transition-all disabled:opacity-40 cursor-pointer"
            >
              <span>{t.utmTestLink || "Test Visit Website"}</span>
              <ArrowUpRight className="w-4 h-4 opacity-70" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

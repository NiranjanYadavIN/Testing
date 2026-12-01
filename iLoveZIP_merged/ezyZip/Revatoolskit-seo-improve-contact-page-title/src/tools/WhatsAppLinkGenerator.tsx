import React, { useState, useMemo } from "react";
import { Copy, Check, RotateCcw, MessageSquare, Send, QrCode, ClipboardCheck, ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

const COUNTRY_PRESETS = [
  { code: "91", name: "India (+91)" },
  { code: "1", name: "United States (+1)" },
  { code: "44", name: "United Kingdom (+44)" },
  { code: "971", name: "United Arab Emirates (+971)" },
  { code: "61", name: "Australia (+61)" },
  { code: "1-CA", name: "Canada (+1)" },
  { code: "65", name: "Singapore (+65)" },
  { code: "49", name: "Germany (+49)" },
  { code: "33", name: "France (+33)" },
  { code: "92", name: "Pakistan (+92)" },
  { code: "880", name: "Bangladesh (+880)" },
  { code: "55", name: "Brazil (+55)" },
  { code: "27", name: "South Africa (+27)" }
];

export default function WhatsAppLinkGenerator() {
  const { batch7SocialText: t, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [selectedCountry, setSelectedCountry] = useState("91");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [copied, setCopied] = useState(false);

  // Auto sanitize phone input: strip whitespace, hyphens, brackets, or leading zeros
  const sanitizedNumber = useMemo(() => {
    let num = phoneNumber.replace(/[^0-9]/g, ""); // Keep digits only
    if (num.startsWith("0")) {
      num = num.substring(1); // Strip leading zero widely used in local dial formats
    }
    const finalCountryCode = selectedCountry === "1-CA" ? "1" : selectedCountry;
    return finalCountryCode + num;
  }, [phoneNumber, selectedCountry]);

  // Generate target wa.me link
  const finalLink = useMemo(() => {
    if (!phoneNumber) return "";
    const cleanNum = phoneNumber.replace(/[^0-9]/g, "");
    let cleanTextNum = cleanNum;
    if (cleanTextNum.startsWith("0")) {
      cleanTextNum = cleanTextNum.substring(1);
    }
    const finalCountryCode = selectedCountry === "1-CA" ? "1" : selectedCountry;
    const baseNum = finalCountryCode + cleanTextNum;
    
    if (customMessage.trim()) {
      return `https://wa.me/${baseNum}?text=${encodeURIComponent(customMessage)}`;
    }
    return `https://wa.me/${baseNum}`;
  }, [phoneNumber, selectedCountry, customMessage]);

  // Generate public high contrast QR code server url for quick presentation
  const qrUrl = useMemo(() => {
    if (!finalLink) return "";
    return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(finalLink)}&margin=15`;
  }, [finalLink]);

  const handleCopyLink = () => {
    if (!finalLink) return;
    navigator.clipboard.writeText(finalLink).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleTestLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!finalLink) return;
    window.open(finalLink, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-8" id="wa-link-generator-root">
      {/* Workspace Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Parameters Panel */}
        <form onSubmit={handleTestLink} className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-emerald-500" />
              <span>{et.waContactSetup || "Contact Parameters & Text Setup"}</span>
            </h3>
            <button
              type="button"
              onClick={() => {
                setSelectedCountry("91");
                setPhoneNumber("");
                setCustomMessage("");
              }}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center space-x-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.reset || "Reset Entries"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            {/* Country Selector */}
            <div className="sm:col-span-5 space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.waCountrySelect || "Country Dial Code"}
              </label>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none text-slate-700 text-sm transition-all cursor-pointer"
              >
                {COUNTRY_PRESETS.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Local Telephone Number */}
            <div className="sm:col-span-7 space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.waPhoneLabel || "WhatsApp Phone Number"}
              </label>
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder={t.waPhonePlaceholder || "e.g. 9876543210 (without country prefix)"}
                className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none text-slate-800 transition-all font-mono text-sm"
                required
                id="wa-phone-input"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t.waMessageLabel || "Pre-filled Chat Message (Optional)"}
              </label>
              <span className="text-[10px] text-slate-400 font-mono">
                {et.waSupportsEmojis || "Supports emojis ⚡"}
              </span>
            </div>
            <textarea
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder={t.waMessagePlaceholder || "e.g. Hi! I'm interested in booking a project quote today."}
              className="w-full h-28 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none text-slate-800 transition-all text-sm leading-relaxed"
              maxLength={700}
              id="wa-message-textarea"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>{et.waUrlEncoding || "Automatic URL Character Encoding"}</span>
              <span>{customMessage.length}/700 {t.characters || "chars"}</span>
            </div>
          </div>

          {/* Verification Status */}
          {phoneNumber && (
            <div className="bg-emerald-50/50 rounded-xl border border-emerald-100 p-4 space-y-2">
              <div className="flex items-center space-x-2 text-emerald-800 text-xs font-bold">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                <span>{et.waSanitizerOutput || "Live Sanitizer Output:"}</span>
              </div>
              <p className="text-xs font-mono text-slate-600 break-all leading-normal">
                {et.waFormattedNumber || "Formatted API destination number:"} <strong className="text-emerald-700">{sanitizedNumber}</strong>
                <br />
                ({et.waSanitizerNotice || "Leading local zeros, bracket spaces, or hyphens are automatically removed before generation"})
              </p>
            </div>
          )}

          {/* Trigger */}
          <button
            type="submit"
            disabled={!finalLink}
            className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-md shadow-emerald-600/10 hover:shadow-lg hover:shadow-emerald-600/20 flex items-center justify-center space-x-2 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200 disabled:shadow-none cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{t.waOpenChat || "Test/Open WhatsApp Chat"}</span>
            <ArrowUpRight className="w-4 h-4 ml-1 opacity-70" />
          </button>
        </form>

        {/* Right Output/QR Code Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl border border-slate-800 shadow-xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-2">
              <QrCode className="w-4 h-4 text-emerald-500" />
              <span>{t.waQrScan || "Link Result & QR Code"}</span>
            </h4>

            {phoneNumber ? (
              <div className="space-y-4">
                {/* QR Display */}
                <div className="flex flex-col items-center justify-center bg-white p-4 rounded-xl border border-slate-800 max-w-[210px] mx-auto shadow-inner group transition-all duration-300">
                  <img
                    src={qrUrl || undefined}
                    alt="WhatsApp QR Code Link Generator"
                    className="w-full aspect-square object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-[10px] text-slate-400 mt-2 font-mono tracking-wide">
                    {et.waScannableQr || "Live scannable QR Code"}
                  </span>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                    {t.waGeneratedLink || "Copyable URL"}
                  </label>
                  <div className="flex items-center space-x-2 bg-slate-850 border border-slate-800 rounded-lg p-2.5 overflow-hidden">
                    <span className="text-xs font-mono select-all truncate text-emerald-400 grow">
                      {finalLink}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="shrink-0 p-1.5 hover:bg-slate-800 text-slate-300 rounded transition cursor-pointer"
                      title={t.copy || "Copy shortlink"}
                    >
                      {copied ? (
                        <ClipboardCheck className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-850 flex items-center justify-center border border-slate-800">
                  <MessageSquare className="w-6 h-6 text-slate-500" />
                </div>
                <div>
                  <h5 className="font-bold font-display text-sm text-slate-300">{et.waAwaitingPhone || "Awaiting Telephone Parameters"}</h5>
                  <p className="text-xs text-slate-500 max-w-xs mt-1">
                    {et.waAwaitingPhoneDesc || "Once you input an active WhatsApp telephone number on the left, the direct click-to-chat QR Code will populate here instantly."}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-850 pt-4 text-center">
            <span className="text-[10px] font-mono text-slate-500">
              {et.waSecurityProtocol || "Generated URLs utilize the official SSL wa.me standard security protocol"}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}

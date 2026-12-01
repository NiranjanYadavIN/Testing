import React, { useState, useMemo } from "react";
import { Copy, Check, RefreshCw, Layers, Sliders, Play, Code, AlertCircle, CheckCircle, Info, FileCode, CheckSquare, Square, ToggleLeft } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function CanonicalGenerator() {
  const { batch6PdfSeo: t } = useI18n();
  const [inputUrl, setInputUrl] = useState("https://www.example.com/blog/seo-practices/?utm_source=newsletter&utm_medium=email&session_id=abc123xyz");
  const [forceHttps, setForceHttps] = useState(true);
  const [forceWww, setForceWww] = useState("keep"); // 'keep' | 'add' | 'remove'
  const [stripSlash, setStripSlash] = useState("keep"); // 'keep' | 'add' | 'remove'
  const [stripParams, setStripParams] = useState(true);
  const [forceLowercase, setForceLowercase] = useState(true);

  const [copiedType, setCopiedType] = useState<string | null>(null);

  const canonicalUrl = useMemo(() => {
    let raw = inputUrl.trim();
    if (!raw) return "";

    // Add protocol prefix if missing to enable correct URL parsing.
    if (!raw.startsWith("http://") && !raw.startsWith("https://")) {
      raw = "https://" + raw;
    }

    try {
      const parsed = new URL(raw);

      // Force HTTPS
      if (forceHttps) {
        parsed.protocol = "https:";
      }

      // Handle www prefix
      let hostname = parsed.hostname;
      if (forceWww === "add") {
        if (!hostname.startsWith("www.")) {
          hostname = "www." + hostname;
        }
      } else if (forceWww === "remove") {
        if (hostname.startsWith("www.")) {
          hostname = hostname.substring(4);
        }
      }
      parsed.hostname = hostname;

      // Lowercase path
      let pathname = parsed.pathname;
      if (forceLowercase) {
        pathname = pathname.toLowerCase();
      }

      // Handle trailing slash
      if (stripSlash === "add") {
        if (!pathname.endsWith("/")) {
          pathname += "/";
        }
      } else if (stripSlash === "remove") {
        if (pathname.endsWith("/") && pathname.length > 1) {
          pathname = pathname.substring(0, pathname.length - 1);
        }
      }
      parsed.pathname = pathname;

      // Handle parameters
      if (stripParams) {
        const keptParams = new URLSearchParams();
        // optionally keep critical paginations or filters
        parsed.search = keptParams.toString();
      }

      return parsed.toString();
    } catch (_) {
      return "Invalid URL format parsed";
    }
  }, [inputUrl, forceHttps, forceWww, stripSlash, stripParams, forceLowercase]);

  // Code layout presets
  const htmlTag = useMemo(() => {
    return `<link rel="canonical" href="${canonicalUrl}" />`;
  }, [canonicalUrl]);

  const htaccessRedirect = useMemo(() => {
    try {
      if (canonicalUrl === "Invalid URL format parsed" || !canonicalUrl) return "";
      const parsed = new URL(canonicalUrl);
      const isWww = parsed.hostname.startsWith("www.");
      const domain = isWww ? parsed.hostname.substring(4) : parsed.hostname;

      return `# Force Canonical HTTPS & WWW Redirects
RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^${isWww ? "www\\." : ""}${domain.replace(/\./g, "\\.")}$ [NC]
RewriteRule ^(.*)$ ${canonicalUrl.replace(parsed.pathname, "")}%{REQUEST_URI} [L,R=301]`;
    } catch (_) {
      return "";
    }
  }, [canonicalUrl]);

  const phpTag = useMemo(() => {
    return `<?php 
// Dynamic self-referencing canonical security script
$canonical_url = "${canonicalUrl}";
echo '<link rel="canonical" href="' . htmlspecialchars($canonical_url, ENT_QUOTES, 'UTF-8') . '" />';
?>`;
  }, [canonicalUrl]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(label);
    setTimeout(() => setCopiedType(null), 1800);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-500 shrink-0">
          <RefreshCw className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{t.canonicalTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{t.canonicalDesc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-6">
        {/* Settings block configurations */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono block">{t.canonicalPanelTitle}</span>

          {/* Input URL */}
          <div className="p-4 bg-slate-50 border border-slate-205 rounded-2xl space-y-3.5">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.canonicalRawUrlLabel}</label>
              <textarea
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                rows={3}
                placeholder="e.g. http://site.com/Page/?utm_source=medium"
                className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded-xl resize-none font-mono text-slate-700"
              />
            </div>

            {/* Force HTTPS */}
            <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 select-none cursor-pointer">
              <input
                type="checkbox"
                checked={forceHttps}
                onChange={(e) => setForceHttps(e.target.checked)}
                className="rounded border-slate-350 text-indigo-505 focus:ring-0 cursor-pointer"
              />
              <span>{t.canonicalForceHttps}</span>
            </label>

            {/* Strip UTM and other parameters */}
            <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 select-none cursor-pointer">
              <input
                type="checkbox"
                checked={stripParams}
                onChange={(e) => setStripParams(e.target.checked)}
                className="rounded border-slate-350 text-indigo-505 focus:ring-0 cursor-pointer"
              />
              <span>{t.canonicalStripParams}</span>
            </label>

            {/* Force paths lowercase */}
            <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 select-none cursor-pointer">
              <input
                type="checkbox"
                checked={forceLowercase}
                onChange={(e) => setForceLowercase(e.target.checked)}
                className="rounded border-slate-350 text-indigo-505 focus:ring-0 cursor-pointer"
              />
              <span>{t.canonicalForceLowercase}</span>
            </label>
          </div>

          {/* Directory slash settings */}
          <div className="p-4 bg-slate-50 border border-slate-205 rounded-2xl space-y-3">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.canonicalWwwLabel}</label>
              <select
                value={forceWww}
                onChange={(e) => setForceWww(e.target.value)}
                className="w-full text-xs p-2 bg-white border border-slate-202 rounded-lg cursor-pointer"
              >
                <option value="keep">{t.canonicalWwwKeep}</option>
                <option value="add">{t.canonicalWwwAdd}</option>
                <option value="remove">{t.canonicalWwwRemove}</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">{t.canonicalSlashLabel}</label>
              <select
                value={stripSlash}
                onChange={(e) => setStripSlash(e.target.value)}
                className="w-full text-xs p-2 bg-white border border-slate-202 rounded-lg cursor-pointer"
              >
                <option value="keep">{t.canonicalSlashKeep}</option>
                <option value="add">{t.canonicalSlashAdd}</option>
                <option value="remove">{t.canonicalSlashRemove}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Generated templates render column */}
        <div className="lg:col-span-7 flex flex-col justify-start space-y-5">
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">{t.canonicalStandardUrl}</span>
            <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex justify-between items-center gap-2">
              <code className="text-xs font-bold font-mono text-emerald-800 break-all select-all">
                {canonicalUrl || t.canonicalPlaceholder}
              </code>
              <button
                disabled={!canonicalUrl || canonicalUrl === "Invalid URL format parsed"}
                onClick={() => handleCopy(canonicalUrl, "canon")}
                className="p-2 bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-100 rounded-xl transition shrink-0 cursor-pointer"
              >
                {copiedType === "canon" ? t.copied : t.copy}
              </button>
            </div>
          </div>

          {/* HTML Meta Code Block */}
          <div className="space-y-1.5 flex-grow">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">{t.canonicalHtmlTagTitle}</span>
              <button
                onClick={() => handleCopy(htmlTag, "html")}
                className="text-[11px] font-bold text-indigo-500 hover:text-indigo-700 cursor-pointer"
              >
                {copiedType === "html" ? t.canonicalCopiedTag : t.canonicalCopyTag}
              </button>
            </div>
            <pre className="p-3.5 bg-slate-900 border border-slate-800 text-teal-300 rounded-2xl font-mono text-xs overflow-auto">
              {htmlTag}
            </pre>
          </div>

          {/* Server redirect .htaccess config block */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">{t.canonicalHtaccessTitle}</span>
              <button
                disabled={!htaccessRedirect}
                onClick={() => handleCopy(htaccessRedirect, "htaccess")}
                className="text-[11px] font-bold text-indigo-500 hover:text-indigo-700 disabled:opacity-50 cursor-pointer"
              >
                {copiedType === "htaccess" ? t.canonicalCopiedHtaccess : t.canonicalCopyHtaccess}
              </button>
            </div>
            <pre className="p-3.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-2xl font-mono text-[10px] overflow-auto max-h-[130px]">
              {htaccessRedirect || t.canonicalHtaccessPlaceholder}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

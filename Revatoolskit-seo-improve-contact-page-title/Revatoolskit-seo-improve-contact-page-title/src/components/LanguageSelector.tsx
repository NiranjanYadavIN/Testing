"use client";

import { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useI18n } from "../i18n/context";
import { LanguageInfo } from "../i18n/config";

export default function LanguageSelector() {
  const { lang, setLanguage, availableLanguages, currentLangInfo, t, getLocalizedPath } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (langInfo: LanguageInfo) => {
    setLanguage(langInfo.code);
    setIsOpen(false);
  };

  const currentPathname = typeof window !== "undefined" ? window.location.pathname : "/";

  return (
    <div className="relative inline-block text-left" ref={dropdownRef} id="language-selector-wrapper">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        title={t("selectLanguage", "Select Language")}
        className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-100/90 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold border border-slate-200/80 transition-all cursor-pointer shadow-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
        id="language-selector-button"
      >
        <Globe className="w-3.5 h-3.5 text-amber-600" />
        <span className="text-sm">{currentLangInfo.flag}</span>
        <span className="hidden sm:inline font-medium">{currentLangInfo.nativeName}</span>
        <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform duration-200 ${isOpen ? "transform rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-slate-200/90 shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100 focus:outline-none"
          role="menu"
          aria-orientation="vertical"
          id="language-dropdown-menu"
        >
          <div className="px-3 py-1.5 border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {t("selectLanguage", "Select Language")}
          </div>

          <div className="py-1">
            {availableLanguages.map((langInfo) => {
              const isSelected = langInfo.code === lang;
              const targetUrl = getLocalizedPath(currentPathname, langInfo.code);
              return (
                <a
                  key={langInfo.code}
                  href={targetUrl}
                  hrefLang={langInfo.code}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(langInfo);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-amber-50 text-amber-900 font-bold"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium"
                  }`}
                  role="menuitem"
                  id={`lang-opt-${langInfo.code}`}
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="text-base leading-none">{langInfo.flag}</span>
                    <span>{langInfo.nativeName}</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-amber-600 font-bold" />}
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* Crawlable non-JS fallback links for Googlebot */}
      <noscript>
        <div className="hidden">
          {availableLanguages.map((l) => (
            <a key={l.code} href={getLocalizedPath(currentPathname, l.code)} hrefLang={l.code}>
              {l.nativeName}
            </a>
          ))}
        </div>
      </noscript>
    </div>
  );
}

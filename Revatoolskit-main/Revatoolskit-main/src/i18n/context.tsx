"use client";

import React, { createContext, useContext, useMemo, useCallback } from "react";
import { 
  LanguageCode, 
  LanguageInfo, 
  ALL_SUPPORTED_LANGUAGES, 
  ACTIVE_LANGUAGES, 
  parseLocalizedPath, 
  getLocalizedUrl, 
  getLanguageInfo 
} from "./config";
import { 
  Dictionary, 
  enDict, 
  loadDictionary, 
  getCachedDictionary 
} from "./dictionaries";
import { 
  enBundle, 
  loadLanguageBundle, 
  getCachedLanguageBundle, 
  createProxyBundle, 
  LanguageBundle 
} from "./bundles";
import type {
  WorkspaceTranslations,
  CalculatorTranslations,
  TextSeoTranslations,
  Batch1CalcUiTranslations,
  Batch2DesignUiTranslations,
  Batch3DataUiTranslations,
  Batch4SvgUiTranslations,
  Batch5ImageUiTranslations,
  Batch6PdfSeoUiTranslations,
  Batch7SocialTextUiTranslations,
  ToolsLocalizationBatch9,
  ToolsLocalizationBatch10,
  ToolsLocalizationBatch11,
  ToolsLocalizationBatch12,
  ToolsLocalizationBatch13,
  ToolsLocalizationBatch14,
  ToolsLocalizationBatch15
} from "./bundles";

export interface I18nContextType {
  lang: LanguageCode;
  bundle: LanguageBundle;
  dict: Dictionary;
  ws: WorkspaceTranslations;
  calc: CalculatorTranslations;
  textSeo: TextSeoTranslations;
  batch1Calc: Batch1CalcUiTranslations;
  batch2Design: Batch2DesignUiTranslations;
  batch3Data: Batch3DataUiTranslations;
  batch4Svg: Batch4SvgUiTranslations;
  batch5Image: Batch5ImageUiTranslations;
  batch6PdfSeo: Batch6PdfSeoUiTranslations;
  batch7SocialText: Batch7SocialTextUiTranslations;
  batch9: ToolsLocalizationBatch9;
  batch10: ToolsLocalizationBatch10;
  batch11: ToolsLocalizationBatch11;
  batch12: ToolsLocalizationBatch12;
  batch13: ToolsLocalizationBatch13;
  batch14: ToolsLocalizationBatch14;
  batch15: ToolsLocalizationBatch15;
  t: (key: keyof Dictionary, fallback?: string) => string;
  setLanguage: (targetLang: LanguageCode) => void;
  setLang: (targetLang: LanguageCode) => void;
  availableLanguages: LanguageInfo[];
  allLanguages: LanguageInfo[];
  currentLangInfo: LanguageInfo;
  getLocalizedPath: (path: string, targetLang?: LanguageCode) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({
  children,
  currentPath = "/",
  onNavigate,
  initialLang,
  initialDict,
}: {
  children: React.ReactNode;
  currentPath?: string;
  onNavigate?: (path: string) => void;
  initialLang?: LanguageCode;
  initialDict?: Dictionary;
}) {
  const { lang: parsedLang, cleanPath } = useMemo(() => parseLocalizedPath(currentPath), [currentPath]);
  const lang = initialLang || parsedLang;
  
  // Dynamic chunk loading + Zero Crash Synchronous Fallback Proxy
  const [dict, setDict] = React.useState<Dictionary>(() => {
    if (initialDict) return initialDict;
    if (lang === "en") return enDict;
    return getCachedDictionary(lang) || enDict;
  });

  const [bundle, setBundle] = React.useState<LanguageBundle>(() => {
    if (lang === "en") return enBundle;
    const cached = getCachedLanguageBundle(lang);
    if (cached) return cached;
    return createProxyBundle(null, enBundle);
  });

  // Dynamic language bundle and dictionary loading when lang is non-English or switches
  React.useEffect(() => {
    if (lang === "en") {
      setDict(enDict);
      setBundle(enBundle);
      return;
    }

    const cachedDict = getCachedDictionary(lang);
    if (cachedDict) setDict(cachedDict);
    const cachedBundle = getCachedLanguageBundle(lang);
    if (cachedBundle) setBundle(cachedBundle);

    let isSubscribed = true;
    Promise.all([
      loadDictionary(lang),
      loadLanguageBundle(lang)
    ]).then(([loadedDict, loadedBundle]) => {
      if (isSubscribed) {
        if (loadedDict) setDict(loadedDict);
        if (loadedBundle) setBundle(loadedBundle);
      }
    });

    return () => {
      isSubscribed = false;
    };
  }, [lang]);

  const currentLangInfo = useMemo(() => getLanguageInfo(lang), [lang]);

  // Sync document HTML lang and dir (e.g. rtl for Arabic)
  React.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = currentLangInfo.code;
      document.documentElement.dir = currentLangInfo.dir || "ltr";
    }
  }, [currentLangInfo]);

  const availableLanguages = useMemo(() => {
    return ALL_SUPPORTED_LANGUAGES.filter(l => ACTIVE_LANGUAGES.includes(l.code));
  }, []);

  const t = useCallback((key: keyof Dictionary, fallback?: string): string => {
    return dict[key] || enDict[key] || fallback || key;
  }, [dict]);

  const setLanguage = useCallback((targetLang: LanguageCode) => {
    const newUrl = getLocalizedUrl(cleanPath, targetLang);
    if (onNavigate) {
      onNavigate(newUrl);
    } else if (typeof window !== "undefined") {
      window.history.pushState({}, "", newUrl);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  }, [cleanPath, onNavigate]);

  const getLocalizedPathHelper = useCallback((path: string, targetLang?: LanguageCode) => {
    return getLocalizedUrl(path, targetLang || lang);
  }, [lang]);

  const value = useMemo<I18nContextType>(() => ({
    lang,
    bundle,
    dict,
    ws: bundle.ws,
    calc: bundle.calc,
    textSeo: bundle.textSeo,
    batch1Calc: bundle.batch1Calc,
    batch2Design: bundle.batch2Design,
    batch3Data: bundle.batch3Data,
    batch4Svg: bundle.batch4Svg,
    batch5Image: bundle.batch5Image,
    batch6PdfSeo: bundle.batch6PdfSeo,
    batch7SocialText: bundle.batch7SocialText,
    batch9: bundle.batch9,
    batch10: bundle.batch10,
    batch11: bundle.batch11,
    batch12: bundle.batch12,
    batch13: bundle.batch13,
    batch14: bundle.batch14,
    batch15: bundle.batch15,
    t,
    setLanguage,
    setLang: setLanguage,
    availableLanguages,
    allLanguages: ALL_SUPPORTED_LANGUAGES,
    currentLangInfo,
    getLocalizedPath: getLocalizedPathHelper
  }), [lang, bundle, dict, t, setLanguage, availableLanguages, currentLangInfo, getLocalizedPathHelper]);

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextType {
  const context = useContext(I18nContext);
  if (!context) {
    return {
      lang: "en" as LanguageCode,
      bundle: enBundle,
      dict: enDict,
      ws: enBundle.ws,
      calc: enBundle.calc,
      textSeo: enBundle.textSeo,
      batch1Calc: enBundle.batch1Calc,
      batch2Design: enBundle.batch2Design,
      batch3Data: enBundle.batch3Data,
      batch4Svg: enBundle.batch4Svg,
      batch5Image: enBundle.batch5Image,
      batch6PdfSeo: enBundle.batch6PdfSeo,
      batch7SocialText: enBundle.batch7SocialText,
      batch9: enBundle.batch9,
      batch10: enBundle.batch10,
      batch11: enBundle.batch11,
      batch12: enBundle.batch12,
      batch13: enBundle.batch13,
      batch14: enBundle.batch14,
      batch15: enBundle.batch15,
      t: (key: keyof Dictionary, fallback?: string) => enDict[key] || fallback || key,
      setLanguage: () => {},
      setLang: () => {},
      availableLanguages: ALL_SUPPORTED_LANGUAGES.filter(l => ACTIVE_LANGUAGES.includes(l.code)),
      allLanguages: ALL_SUPPORTED_LANGUAGES,
      currentLangInfo: ALL_SUPPORTED_LANGUAGES[0],
      getLocalizedPath: (p: string) => p,
    };
  }
  return context;
}

export const useTranslation = useI18n;

export type {
  WorkspaceTranslations,
  CalculatorTranslations,
  TextSeoTranslations,
  Batch1CalcUiTranslations,
  Batch2DesignUiTranslations,
  Batch3DataUiTranslations,
  Batch4SvgUiTranslations,
  Batch5ImageUiTranslations,
  Batch6PdfSeoUiTranslations,
  Batch7SocialTextUiTranslations,
  ToolsLocalizationBatch9,
  ToolsLocalizationBatch10,
  ToolsLocalizationBatch11,
  ToolsLocalizationBatch12,
  ToolsLocalizationBatch13,
  ToolsLocalizationBatch14,
  ToolsLocalizationBatch15
};

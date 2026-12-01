"use client";

import { useState, useEffect, useMemo, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Sparkles, 
  Compass, 
  Code, 
  FileText, 
  Calculator, 
  Sliders, 
  RefreshCw, 
  HelpCircle, 
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  CheckCircle,
  Share2,
  Copy,
  Link,
  Info,
  Binary,
  Hash,
  ShieldCheck,
  Paintbrush,
  Activity,
  TrendingUp,
  Percent,
  Tag,
  Calendar,
  GraduationCap,
  ShieldAlert,
  Zap,
  Crop,
  Eye,
  FileCode,
  Database,
  Columns,
  BookOpen,
  File,
  Grid,
  Layout,
  Palette,
  Layers,
  Scissors,
  Lock,
  Unlock,
  Minimize2,
  Image,
  Globe,
  Split,
  QrCode,
  Table,
  Terminal,
  Clock,
  LayoutList,
  Github
} from "lucide-react";
import { ToolItem, SeoData } from "./types";
import { TOOLS, CATEGORIES } from "./registry";
import { SEO_DATA } from "./registry-seo";
import { parseLocalizedPath, SupportedLang, DEFAULT_LANG, ALL_SUPPORTED_LANGUAGES, BASE_URL } from "./i18n/config";
import { I18nProvider, useI18n } from "./i18n/context";
import { getLocalizedTool, getLocalizedSeo, getLocalizedCategory } from "./i18n/seo";
import { matchToolWithSearch, sortToolsByRelevance } from "./i18n/search-helper";
import LanguageSelector from "./components/LanguageSelector";

// Direct imports for core pages to guarantee 100% static HTML pre-rendering for Googlebot and instant LCP
import Homepage from "./components/Homepage";
import ToolsDirectory from "./components/ToolsDirectory";
import DeveloperConsole from "./components/DeveloperConsole";

// Clean Modular Tool Renderer Component with Error Boundary & Dynamic Chunking
import ToolRenderer from "./components/ToolRenderer";

import MarkdownRenderer from "./components/MarkdownRenderer";
import About from "./components/About";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsAndConditions from "./components/TermsAndConditions";
import Disclaimer from "./components/Disclaimer";
import Contact from "./components/Contact";

function limitPageTitle(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= 70) return normalized;
  const brand = " | RevaTools Kit";
  const unbranded = normalized.replace(/\s*\|\s*RevaTools Kit$/i, "");
  const available = 70 - brand.length;
  const shortened = unbranded.slice(0, available - 1).replace(/\s+\S*$/, "").replace(/[|:, -]+$/, "");
  return `${shortened}${brand}`;
}

// Simple helper to handle navigation globally
export function navigate(path: string) {
  window.history.pushState(null, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function getCategoryDetails(catId: string) {
  const normalized = catId.toLowerCase();
  if (normalized === "social") {
    return {
      icon: <Sparkles className="w-5 h-5 text-indigo-600" />,
      bg: "bg-indigo-50/70 border-indigo-100 text-indigo-650",
      desc: "Optimized Instagram fonts, YouTube timestamp generators, click-to-chat links, and Twitter card layouts."
    };
  }
  if (normalized === "text") {
    return {
      icon: <FileText className="w-5 h-5 text-emerald-600" />,
      bg: "bg-emerald-50/70 border-emerald-110 text-emerald-650",
      desc: "Instant text transformations, find and replace words, binary codes, Morse translators, and aesthetic glitch designs."
    };
  }
  if (normalized === "developer") {
    return {
      icon: <Code className="w-5 h-5 text-blue-600" />,
      bg: "bg-blue-50/70 border-blue-100 text-blue-650",
      desc: "Nested JSON validator suites, CSS layout managers, Base64 engines, HTML formatters, and unique UUID arrays."
    };
  }
  if (normalized === "design") {
    return {
      icon: <Palette className="w-5 h-5 text-pink-600" />,
      bg: "bg-pink-50/70 border-pink-100 text-pink-650",
      desc: "Scalable SVG modifications, multi-stop gradients, neumorphic UI buttons, contrast checks, and WebP resizers."
    };
  }
  if (normalized === "calculators") {
    return {
      icon: <Calculator className="w-5 h-5 text-amber-600" />,
      bg: "bg-amber-50/70 border-amber-100 text-amber-650",
      desc: "EMI tracks, SIP compounding, financial percentage markups, academic CGPA calculators, and age counters."
    };
  }
  if (normalized === "converter") {
    return {
      icon: <RefreshCw className="w-5 h-5 text-purple-600" />,
      bg: "bg-purple-50/70 border-purple-100 text-purple-650",
      desc: "Bidirectional CSV to JSON sheets, structured HTML parsers, high-compression WebP converts, and raw Markdown previews."
    };
  }
  return {
    icon: <Compass className="w-5 h-5 text-slate-600" />,
    bg: "bg-slate-50 border-slate-100 text-slate-655",
    desc: "Interactive utility workstations local to your browser."
  };
}

export const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "file-text": return <FileText className="w-5 h-5 text-amber-500" />;
    case "code": return <Code className="w-5 h-5 text-indigo-500" />;
    case "file-check": return <CheckCircle className="w-5 h-5 text-emerald-500" />;
    case "calculator": return <Calculator className="w-5 h-5 text-teal-500" />;
    case "sliders": return <Sliders className="w-5 h-5 text-rose-500" />;
    case "refresh-cw": return <RefreshCw className="w-5 h-5 text-cyan-500" />;
    case "binary": return <Binary className="w-5 h-5 text-indigo-500" />;
    case "hash": return <Hash className="w-5 h-5 text-amber-500" />;
    case "shield-check": return <ShieldCheck className="w-5 h-5 text-emerald-500" />;
    case "paintbrush": return <Paintbrush className="w-5 h-5 text-indigo-500" />;
    case "activity": return <Activity className="w-5 h-5 text-sky-500" />;
    case "trending-up": return <TrendingUp className="w-5 h-5 text-indigo-600" />;
    case "percent": return <Percent className="w-5 h-5 text-rose-500" />;
    case "tag": return <Tag className="w-5 h-5 text-teal-600" />;
    case "calendar": return <Calendar className="w-5 h-5 text-amber-600" />;
    case "graduation-cap": return <GraduationCap className="w-5 h-5 text-emerald-600" />;
    case "shield-alert": return <ShieldAlert className="w-5 h-5 text-red-500" />;
    case "zap": return <Zap className="w-5 h-5 text-amber-500" />;
    case "crop": return <Crop className="w-5 h-5 text-indigo-500" />;
    case "eye": return <Eye className="w-5 h-5 text-sky-500" />;
    case "file-code": return <FileCode className="w-5 h-5 text-amber-500" />;
    case "database": return <Database className="w-5 h-5 text-indigo-500" />;
    case "columns": return <Columns className="w-5 h-5 text-blue-500" />;
    case "book-open": return <BookOpen className="w-5 h-5 text-emerald-500" />;
    case "file": return <File className="w-5 h-5 text-orange-500" />;
    case "share-2": return <Share2 className="w-5 h-5 text-cyan-500" />;
    case "grid": return <Grid className="w-5 h-5 text-indigo-500" />;
    case "layout": return <Layout className="w-5 h-5 text-rose-500" />;
    case "palette": return <Palette className="w-5 h-5 text-amber-500" />;
    case "layers": return <Layers className="w-5 h-5 text-blue-500" />;
    case "scissors": return <Scissors className="w-5 h-5 text-red-500" />;
    case "lock": return <Lock className="w-5 h-5 text-amber-500" />;
    case "unlock": return <Unlock className="w-5 h-5 text-teal-600" />;
    case "minimize-2": return <Minimize2 className="w-5 h-5 text-indigo-500" />;
    case "image": return <Image className="w-5 h-5 text-amber-500" />;
    case "globe": return <Globe className="w-5 h-5 text-teal-600" />;
    case "split": return <Split className="w-5 h-5 text-violet-650" />;
    case "qr-code": return <QrCode className="w-5 h-5 text-amber-500" />;
    case "link": return <Link className="w-5 h-5 text-amber-500" />;
    case "table": return <Table className="w-5 h-5 text-emerald-500" />;
    case "terminal": return <Terminal className="w-5 h-5 text-indigo-500" />;
    case "clock": return <Clock className="w-5 h-5 text-indigo-500" />;
    case "layout-list": return <LayoutList className="w-5 h-5 text-emerald-500" />;
    case "github": return <Github className="w-5 h-5 text-slate-900 dark:text-slate-100" />;
    default: return <Sparkles className="w-5 h-5 text-amber-500" />;
  }
};

function MainAppContent({
  currentPath,
  setCurrentPath,
  initialPath,
  initialLocalizedTool,
  initialSeoData,
}: {
  currentPath: string;
  setCurrentPath: (p: string) => void;
  initialPath?: string;
  initialLocalizedTool?: ToolItem;
  initialSeoData?: SeoData;
}) {
  const { t, lang, setLang, getLocalizedPath, bundle } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [expandedFooterCats, setExpandedFooterCats] = useState<Record<string, boolean>>({});
  const [expandedToolsCats, setExpandedToolsCats] = useState<Record<string, boolean>>({});

  // Parse path for localized subpath & slug
  const { lang: pathLang, slug, cleanPath } = useMemo(() => parseLocalizedPath(currentPath), [currentPath]);

  // Sync language with path if changed
  useEffect(() => {
    if (pathLang !== lang) {
      setLang(pathLang);
    }
  }, [pathLang, lang, setLang]);

  // Set page headers for SEO
  const activeTool = useMemo(() => {
    let cleanSlug = slug;
    if (cleanSlug === "css-clamp-generator") {
      cleanSlug = "css-clamp-calculator";
    }
    return TOOLS.find((t) => t.slug === cleanSlug || t.id === cleanSlug);
  }, [slug]);

  // Localized tool metadata
  const localizedTool = useMemo(() => {
    if (!activeTool) return null;
    if (initialPath === currentPath && initialLocalizedTool?.id === activeTool.id) {
      return initialLocalizedTool;
    }
    return getLocalizedTool(activeTool, lang, bundle);
  }, [activeTool, lang, bundle, currentPath, initialPath, initialLocalizedTool]);

  // Synchronous SEO details with localized fallbacks
  const seoDetails = useMemo(() => {
    if (!activeTool) return null;
    if (initialPath === currentPath && initialLocalizedTool?.id === activeTool.id && initialSeoData) {
      return initialSeoData;
    }
    return getLocalizedSeo(activeTool.id, activeTool, lang, bundle);
  }, [activeTool, lang, bundle, currentPath, initialPath, initialLocalizedTool, initialSeoData]);

  // Compute related tools for internal linking
  const relatedTools = useMemo(() => {
    if (!activeTool) return [];
    const sameCategory = TOOLS.filter(
      (t) => t.category === activeTool.category && t.id !== activeTool.id
    );
    const otherTools = TOOLS.filter(
      (t) => t.category !== activeTool.category && t.id !== activeTool.id
    );
    return [...sameCategory, ...otherTools].slice(0, 6);
  }, [activeTool]);

  useEffect(() => {
    // Dynamic Canonical URL
    const { lang: canonicalLang, cleanPath: rawCanonicalPath } = parseLocalizedPath(currentPath);
    const normalizedCanonicalPath = rawCanonicalPath.length > 1
      ? rawCanonicalPath.replace(/\/+$/, "")
      : "/";
    const canonicalAliases: Record<string, string> = {
      "/about-us": "/about",
      "/privacy": "/privacy-policy",
      "/terms": "/terms-and-conditions",
      "/contact-us": "/contact",
      "/tools-directory-list": "/tools",
      "/css-clamp-generator": "/css-clamp-calculator",
    };
    const canonicalPath = canonicalAliases[normalizedCanonicalPath] || normalizedCanonicalPath;
    const localizedCanonicalPath = canonicalLang === "en"
      ? canonicalPath
      : `/${canonicalLang}${canonicalPath === "/" ? "" : canonicalPath}`;
    const canonicalUrl = `${BASE_URL}${localizedCanonicalPath}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    // Dynamic JSON-LD WebApplication / SoftwareApplication Schema
    let scriptJsonLd = document.querySelector('script[id="json-ld-schema"]') as HTMLScriptElement | null;
    if (!scriptJsonLd) {
      scriptJsonLd = document.createElement("script");
      scriptJsonLd.setAttribute("id", "json-ld-schema");
      scriptJsonLd.setAttribute("type", "application/ld+json");
      document.head.appendChild(scriptJsonLd);
    }

    // Dynamic FAQ Schema
    let scriptFaqJsonLd = document.querySelector('script[id="faq-json-ld-schema"]') as HTMLScriptElement | null;

    if (activeTool && localizedTool) {
      const rawTitle = seoDetails?.seoTitle || `${localizedTool.name} - Free Online Tool`;
      document.title = limitPageTitle(rawTitle.includes("RevaTools") ? rawTitle : `${rawTitle} | RevaTools Kit`);
      // Update metadata description if possible
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute("content", seoDetails?.metaDescription || localizedTool.description);
      }

      // WebApplication Schema
      const schemaData = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": localizedTool.name,
        "description": seoDetails?.metaDescription || localizedTool.description,
        "url": canonicalUrl,
        "inLanguage": lang,
        "applicationCategory": activeTool.category || "Utility",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      };
      scriptJsonLd.textContent = JSON.stringify(schemaData);

      // FAQ Schema injection for Google Search Snippets
      if (seoDetails?.faqs && seoDetails.faqs.length > 0) {
        if (!scriptFaqJsonLd) {
          scriptFaqJsonLd = document.createElement("script");
          scriptFaqJsonLd.setAttribute("id", "faq-json-ld-schema");
          scriptFaqJsonLd.setAttribute("type", "application/ld+json");
          document.head.appendChild(scriptFaqJsonLd);
        }
        const faqSchema = {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": seoDetails.faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        };
        scriptFaqJsonLd.textContent = JSON.stringify(faqSchema);
      } else if (scriptFaqJsonLd) {
        scriptFaqJsonLd.remove();
      }

    } else {
      if (scriptFaqJsonLd) {
        scriptFaqJsonLd.remove();
      }
      if (cleanPath === "/about" || cleanPath === "/about-us") {
        document.title = limitPageTitle(lang === "en" ? "About RevaTools Kit | Free Online Tools" : `${t("navAbout")} | ${t("siteName")}`);
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute("content", lang === "en" ? "Learn about RevaTools Kit, a collection of browser-based tools for developers, creators, documents, images, text, and everyday tasks." : t("siteDescription"));
        scriptJsonLd.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": `${t("navAbout")} | ${t("siteName")}`,
          "url": canonicalUrl
        });
      } else if (cleanPath === "/tools-directory-list" || cleanPath === "/tools-directory-list/" || cleanPath === "/tools" || cleanPath === "/tools/") {
        document.title = limitPageTitle(`${t("directoryTitle")} | ${t("siteName")}`);
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute("content", t("directorySubtitle"));
        scriptJsonLd.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": t("directoryTitle"),
          "url": canonicalUrl
        });
      } else if (cleanPath === "/privacy-policy" || cleanPath === "/privacy") {
        document.title = limitPageTitle(`${t("navPrivacy")} | ${t("siteName")}`);
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute("content", t("siteDescription"));
        scriptJsonLd.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": t("navPrivacy"),
          "url": canonicalUrl
        });
      } else if (cleanPath === "/terms-and-conditions" || cleanPath === "/terms") {
        document.title = limitPageTitle(`${t("navTerms")} | ${t("siteName")}`);
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute("content", t("siteDescription"));
        scriptJsonLd.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": t("navTerms"),
          "url": canonicalUrl
        });
      } else if (cleanPath === "/disclaimer" || cleanPath === "/disclaimer/") {
        document.title = limitPageTitle(`${t("navDisclaimer")} | ${t("siteName")}`);
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute("content", t("siteDescription"));
        scriptJsonLd.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": t("navDisclaimer"),
          "url": canonicalUrl
        });
      } else if (cleanPath === "/contact" || cleanPath === "/contact-us") {
        document.title = limitPageTitle(lang === "en" ? "Contact RevaTools Kit | Help & Support" : `${t("navContact")} | ${t("siteName")}`);
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute("content", lang === "en" ? "Contact RevaTools Kit for help, bug reports, feedback, and suggestions for new browser-based tools." : t("siteDescription"));
        scriptJsonLd.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": t("navContact"),
          "url": canonicalUrl
        });
      } else if (cleanPath === "/") {
        document.title = limitPageTitle(lang === "en" ? "Free Online Tools for Developers & Creators | RevaTools Kit" : `${t("siteName")} - ${t("tagline")}`);
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute("content", t("siteDescription"));
        scriptJsonLd.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": t("siteName"),
          "url": canonicalUrl
        });
      }
    }

    // Google Analytics 4 (GA4) Dynamic Route & Tool View Tracking
    if (typeof window !== "undefined" && typeof (window as unknown as { gtag?: Function }).gtag === "function") {
      (window as unknown as { gtag: Function }).gtag("event", "page_view", {
        page_title: document.title,
        page_location: window.location.href,
        page_path: currentPath,
      });
    }
  }, [activeTool, localizedTool, currentPath, cleanPath, seoDetails, lang]);

  // Group and count tools
  const categoryWithCounts = useMemo(() => {
    return CATEGORIES.map((cat) => {
      if (cat.id === "all") {
        return { ...cat, count: TOOLS.length };
      }
      return {
        ...cat,
        count: TOOLS.filter((t) => t.category.toLowerCase() === cat.id).length,
      };
    });
  }, []);

  // Filter tools based on search and category on homepage with multilingual support
  const filteredTools = useMemo(() => {
    const matched = TOOLS.filter((tool) => {
      const matchQuery = matchToolWithSearch(tool, searchQuery, lang);
      const matchCategory =
        selectedCategory === "all" ||
        tool.category.toLowerCase() === selectedCategory;
      return matchQuery && matchCategory;
    });
    return sortToolsByRelevance(matched, searchQuery, lang);
  }, [searchQuery, selectedCategory, lang]);

  // Handler for sharing
  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  };

  const homeUrl = getLocalizedPath("/");
  const currentCategoryObj = activeTool ? getLocalizedCategory(activeTool.category, lang) : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-amber-100 selection:text-amber-900">
      {/* Top Professional Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            onClick={() => navigate(homeUrl)} 
            className="flex items-center space-x-2 cursor-pointer group"
            id="brand-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-md shadow-amber-500/10 group-hover:scale-105 transition-transform duration-200">
              <svg className="w-6 h-6 text-amber-500 group-hover:text-amber-400 transition-colors" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 10H18.5C21 10 21 14 18.5 14H12V22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M15 14L20 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="16" cy="16" r="1.5" fill="#f59e0b" />
              </svg>
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900 group-hover:text-amber-600 transition-colors">
                RevaTools<span className="text-amber-500">Kit</span>
              </span>
              <p className="text-[10px] font-mono text-slate-500 tracking-wider -mt-0.5 uppercase">
                {t("privacyBadge")}
              </p>
            </div>
          </div>

          {/* Right Header Navigation & Language Selector */}
          <div className="flex items-center space-x-3">
            <LanguageSelector />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow">
        {activeTool && localizedTool ? (
          /* DEDICATED TOOL PAGE RENDERER - Rendered directly in SSR for ultra-fast LCP <1s */
          <div
            key={activeTool.id}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10"
          >
            {/* Clean compact Tool Header Section */}
            <div className="mb-8 text-center max-w-3xl mx-auto animate-fade-in">
              <h1 className="text-3.5xl md:text-5xl font-display font-extrabold tracking-tight text-slate-900 leading-tight mb-4">
                {seoDetails?.h1Heading || localizedTool.name}
              </h1>
              <p className="text-base md:text-lg text-slate-600">
                {seoDetails?.shortIntro || localizedTool.description}
              </p>
            </div>

              {/* INTERACTIVE WORKSPACE */}
              <div id="tool-workspace" className="mb-16">
                <ToolRenderer toolId={activeTool.id} />
              </div>

              {/* Features Grid */}
              {seoDetails?.features && seoDetails.features.length > 0 && (
                <div className="mb-16 bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm">
                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-6 flex items-center space-x-2">
                    <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
                    <span>{t("featuresHeading")}</span>
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {seoDetails.features.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-start space-x-3 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                        <CheckCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <p className="text-slate-700 text-sm leading-relaxed">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Three Column Benefits, Use Cases, and Steps section */}
              {seoDetails && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                  {/* Step-by-Step Instructions */}
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
                    <h2 className="text-lg font-display font-bold text-slate-950 mb-4 flex items-center space-x-2">
                      <Compass className="w-5 h-5 text-amber-500" />
                      <span>{t("howToUseHeading")}</span>
                    </h2>
                    <ol className="space-y-4">
                      {seoDetails.howToUseSteps?.map((step: string, idx: number) => (
                        <li key={idx} className="flex space-x-3 text-sm">
                          <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold font-mono shrink-0">
                            {idx + 1}
                          </span>
                          <p className="text-slate-600 mt-0.5">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Practical Benefits */}
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
                    <h2 className="text-lg font-display font-bold text-slate-950 mb-4 flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                      <span>{t("benefitsHeading")}</span>
                    </h2>
                    <ul className="space-y-3">
                      {seoDetails.benefits?.map((benefit: string, idx: number) => (
                        <li key={idx} className="flex items-start space-x-2.5 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2"></div>
                          <p className="text-slate-600">{benefit}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Common Use Cases */}
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
                    <h2 className="text-lg font-display font-bold text-slate-950 mb-4 flex items-center space-x-2">
                      <Info className="w-5 h-5 text-amber-500" />
                      <span>{t("useCasesHeading")}</span>
                    </h2>
                    <ul className="space-y-3">
                      {seoDetails.useCases?.map((useCase: string, idx: number) => (
                        <li key={idx} className="flex items-start space-x-2.5 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-500 shrink-0 mt-2"></div>
                          <p className="text-slate-600">{useCase}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Complete Long Form SEO Optimized Editorial Content */}
              {seoDetails?.seoContentMarkdown && (
                <div className="mb-16 bg-white border border-slate-200/80 rounded-2xl p-8 md:p-10 shadow-sm">
                  <article className="prose max-w-none text-slate-700 leading-relaxed">
                    <h2 className="text-3xl font-display font-bold text-slate-900 mb-6 flex items-center space-x-2 border-b border-slate-100 pb-4">
                      <span>{t("technicalDocsHeading")}</span>
                    </h2>
                    <div>
                      <MarkdownRenderer content={seoDetails.seoContentMarkdown} />
                    </div>
                  </article>
                </div>
              )}

              {/* Rich Interactive FAQ Accordion */}
              {seoDetails?.faqs && seoDetails.faqs.length > 0 && (
                <div className="mb-12 bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm">
                  <div className="text-center max-w-2xl mx-auto mb-10">
                    <HelpCircle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
                    <h2 className="text-2.5xl font-display font-bold text-slate-900">
                      {t("faqsHeading")}
                    </h2>
                    <p className="text-slate-500 text-sm mt-2">
                      {t("faqsSubtitle")} {localizedTool.name}.
                    </p>
                  </div>

                  <div className="space-y-4 max-w-4xl mx-auto">
                    {seoDetails.faqs.map((faq: { question: string; answer: string }, idx: number) => (
                      <div key={idx} className="border border-slate-100 rounded-xl overflow-hidden transition-colors hover:border-slate-200">
                        <button
                          onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                          className="w-full flex justify-between items-center px-6 py-4 bg-slate-50/50 hover:bg-slate-50 text-left font-semibold text-slate-900 transition-colors"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${openFaq === idx ? "transform rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {openFaq === idx && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <div className="px-6 py-4 bg-white text-sm text-slate-600 border-t border-slate-50 leading-relaxed">
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Tools & Recommended Utilities (Internal SEO Interlinking) */}
              {relatedTools.length > 0 && (
                <div className="mb-12 bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-slate-100 gap-3">
                    <div>
                      <h2 className="text-2xl font-display font-bold text-slate-900 flex items-center space-x-2">
                        <Sparkles className="w-5 h-5 text-amber-500" />
                        <span>{t("relatedToolsHeading")}</span>
                      </h2>
                      <p className="text-slate-500 text-sm mt-1">
                        {t("relatedToolsSubtitle")}
                      </p>
                    </div>
                    <a
                      href={homeUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(homeUrl);
                      }}
                      className="inline-flex items-center space-x-1.5 text-xs font-semibold text-amber-600 hover:text-amber-700 bg-amber-50 hover:bg-amber-100/80 px-3 py-2 rounded-lg transition-colors self-start sm:self-auto"
                    >
                      <span>{t("exploreAllTools")}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {relatedTools.map((rTool) => {
                      const locRTool = getLocalizedTool(rTool, lang, bundle);
                      const rToolUrl = getLocalizedPath(`/${rTool.slug}`);
                      const locRCategory = getLocalizedCategory(rTool.category, lang);

                      return (
                        <a
                          key={rTool.id}
                          href={rToolUrl}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(rToolUrl);
                          }}
                          className="group border border-slate-100 hover:border-amber-300 hover:shadow-md p-5 rounded-xl bg-slate-50/50 hover:bg-white transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center group-hover:scale-105 transition-transform">
                                {getIconComponent(rTool.icon)}
                              </div>
                              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-200/60 text-slate-600 uppercase tracking-wider">
                                {locRCategory.name || rTool.category}
                              </span>
                            </div>
                            <h3 className="font-semibold text-slate-900 text-base group-hover:text-amber-600 transition-colors line-clamp-1 mb-1">
                              {locRTool.name}
                            </h3>
                            <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                              {locRTool.description}
                            </p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-medium text-amber-600 group-hover:translate-x-1 transition-transform">
                            <span>{t("openTool")}</span>
                            <ArrowRight className="w-3.5 h-3.5 ml-1" />
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {(cleanPath === "/about" || cleanPath === "/about-us") ? (
                <motion.div
                  key="about-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <About />
                </motion.div>
              ) : (cleanPath === "/privacy-policy" || cleanPath === "/privacy") ? (
                <motion.div
                  key="privacy-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <PrivacyPolicy />
                </motion.div>
              ) : (cleanPath === "/terms-and-conditions" || cleanPath === "/terms") ? (
                <motion.div
                  key="terms-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <TermsAndConditions />
                </motion.div>
              ) : (cleanPath === "/disclaimer" || cleanPath === "/disclaimer/") ? (
                <motion.div
                  key="disclaimer-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Disclaimer />
                </motion.div>
              ) : (cleanPath === "/contact" || cleanPath === "/contact-us") ? (
                <motion.div
                  key="contact-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Contact />
                </motion.div>
              ) : (cleanPath === "/tools-directory-list" || cleanPath === "/tools-directory-list/") ? (
                <DeveloperConsole
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  navigate={navigate}
                />
              ) : (cleanPath === "/tools" || cleanPath === "/tools/") ? (
                <ToolsDirectory
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  expandedToolsCats={expandedToolsCats}
                  setExpandedToolsCats={setExpandedToolsCats}
                  getCategoryDetails={getCategoryDetails}
                  getIconComponent={getIconComponent}
                  navigate={navigate}
                />
              ) : (
                <Homepage
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  filteredTools={filteredTools}
                  categoryWithCounts={categoryWithCounts}
                  getIconComponent={getIconComponent}
                  navigate={navigate}
                />
              )}
            </AnimatePresence>
          )}
      </main>

      {/* Professional Highly SEO-Optimized Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-20" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16 pb-12 border-b border-slate-850">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4" id="footer-logo">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shadow-md shadow-amber-500/5">
                  <svg className="w-6 h-6 text-amber-500" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 10H18.5C21 10 21 14 18.5 14H12V22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M15 14L20 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="16" cy="16" r="1.5" fill="#f59e0b" />
                  </svg>
                </div>
                <span className="font-display font-bold text-xl tracking-tight text-white">
                  RevaTools <span className="text-amber-500 font-extrabold">Kit</span>
                </span>
              </div>
              <p className="text-sm text-slate-400 max-w-md leading-relaxed">
                {t("footerDesc")}
              </p>
            </div>
            
            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-100 mb-4">
                {t("footerStandardsTitle")}
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-400">
                <li className="flex items-center space-x-1.5 font-sans">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{t("footerStandard1")}</span>
                </li>
                <li className="flex items-center space-x-1.5 font-sans">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{t("footerStandard2")}</span>
                </li>
                <li className="flex items-center space-x-1.5 font-sans">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{t("footerStandard3")}</span>
                </li>
                <li className="flex items-center space-x-1.5 font-sans">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{t("footerStandard4")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* High-Authority SEO Internal Linking Grid (Categories & Featured Tools) */}
          <div className="border-t border-slate-800/80 pt-10 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                  {t("directoryTitle", "Browse Free Web Utilities")}
                </h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xl">
                  {t("directorySubtitle", "100% private, client-side browser tools for developers, creators, and professionals.")}
                </p>
              </div>
              <a
                href={getLocalizedPath("/tools")}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(getLocalizedPath("/tools"));
                }}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-amber-400 hover:text-amber-300 text-xs font-bold border border-slate-700/80 transition-colors self-start md:self-auto"
              >
                <span>{t("exploreAllTools", "Explore All 125+ Tools")}</span>
                <span>→</span>
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
              {/* Category 1: Developer */}
              <div>
                <h5 className="font-bold text-slate-200 mb-3 uppercase tracking-wider text-[11px] flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  <span>{getLocalizedCategory("developer", lang).name || CATEGORIES.find(c => c.id === "developer")?.name || "Developer Utils"}</span>
                </h5>
                <ul className="space-y-2 text-slate-400">
                  {[
                    "json-formatter-beautifier",
                    "uuid-generator",
                    "javascript-minifier",
                    "base64-encoder",
                    "base64-decoder",
                    "sql-query-formatter"
                  ].map((slug) => {
                    const toolObj = TOOLS.find(t => t.slug === slug || t.id === slug);
                    const name = toolObj ? (getLocalizedTool(toolObj, lang, bundle)?.name || toolObj.name) : slug;
                    const url = getLocalizedPath(`/${slug}`);
                    return (
                      <li key={slug}>
                        <a href={url} onClick={(e) => { e.preventDefault(); navigate(url); }} className="hover:text-amber-400 transition-colors">
                          {name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Category 2: Calculators & Converters */}
              <div>
                <h5 className="font-bold text-slate-200 mb-3 uppercase tracking-wider text-[11px] flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                  <span>{getLocalizedCategory("calculators", lang).name || CATEGORIES.find(c => c.id === "calculators")?.name || "Calculators"}</span>
                </h5>
                <ul className="space-y-2 text-slate-400">
                  {[
                    "emi-calculator",
                    "sip-calculator",
                    "percentage-calculator",
                    "age-calculator",
                    "discount-calculator",
                    "unit-converter"
                  ].map((slug) => {
                    const toolObj = TOOLS.find(t => t.slug === slug || t.id === slug);
                    const name = toolObj ? (getLocalizedTool(toolObj, lang, bundle)?.name || toolObj.name) : slug;
                    const url = getLocalizedPath(`/${slug}`);
                    return (
                      <li key={slug}>
                        <a href={url} onClick={(e) => { e.preventDefault(); navigate(url); }} className="hover:text-amber-400 transition-colors">
                          {name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Category 3: Design & Media */}
              <div>
                <h5 className="font-bold text-slate-200 mb-3 uppercase tracking-wider text-[11px] flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                  <span>{getLocalizedCategory("design", lang).name || CATEGORIES.find(c => c.id === "design")?.name || "Design & Media"}</span>
                </h5>
                <ul className="space-y-2 text-slate-400">
                  {[
                    "image-compressor",
                    "webp-converter",
                    "svg-optimizer",
                    "color-converter",
                    "box-shadow-generator",
                    "css-gradient-generator"
                  ].map((slug) => {
                    const toolObj = TOOLS.find(t => t.slug === slug || t.id === slug);
                    const name = toolObj ? (getLocalizedTool(toolObj, lang, bundle)?.name || toolObj.name) : slug;
                    const url = getLocalizedPath(`/${slug}`);
                    return (
                      <li key={slug}>
                        <a href={url} onClick={(e) => { e.preventDefault(); navigate(url); }} className="hover:text-amber-400 transition-colors">
                          {name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Category 4: PDF, Text & Utilities */}
              <div>
                <h5 className="font-bold text-slate-200 mb-3 uppercase tracking-wider text-[11px] flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  <span>{getLocalizedCategory("pdf", lang).name || CATEGORIES.find(c => c.id === "pdf")?.name || "PDF Utilities"}</span>
                </h5>
                <ul className="space-y-2 text-slate-400">
                  {[
                    "html-to-pdf",
                    "pdf-merger",
                    "word-character-counter",
                    "utm-builder",
                    "whatsapp-link-generator",
                    "bmi-calculator"
                  ].map((slug) => {
                    const toolObj = TOOLS.find(t => t.slug === slug || t.id === slug);
                    const name = toolObj ? (getLocalizedTool(toolObj, lang, bundle)?.name || toolObj.name) : slug;
                    const url = getLocalizedPath(`/${slug}`);
                    return (
                      <li key={slug}>
                        <a href={url} onClick={(e) => { e.preventDefault(); navigate(url); }} className="hover:text-amber-400 transition-colors">
                          {name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Multilingual Regional Editions Bar (15 Global Locales) */}
          <div className="border-t border-slate-800/80 pt-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                {t("selectLanguage", "Global Editions (15 Languages)")}:
              </span>
              <span className="text-[11px] text-slate-500 font-mono">
                Canonical Hreflang Validated
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              {ALL_SUPPORTED_LANGUAGES.map((langInfo) => {
                const targetUrl = getLocalizedPath(currentPath, langInfo.code);
                const isActive = langInfo.code === lang;
                return (
                  <a
                    key={langInfo.code}
                    href={targetUrl}
                    hrefLang={langInfo.code}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(targetUrl);
                    }}
                    className={`inline-flex items-center space-x-1.5 py-1 px-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                    }`}
                  >
                    <span>{langInfo.flag}</span>
                    <span>{langInfo.nativeName}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs">
            <p>© {new Date().getFullYear()} RevaToolsKit.com. {t("copyrightNotice")}</p>
            <div className="flex space-x-4 mt-4 sm:mt-0 flex-wrap justify-center gap-y-2">
              <a href={getLocalizedPath("/")} onClick={(e) => { e.preventDefault(); navigate(getLocalizedPath("/")); }} className="hover:text-white">{t("navHome")}</a>
              <span className="text-slate-705">|</span>
              <a href={getLocalizedPath("/about")} onClick={(e) => { e.preventDefault(); navigate(getLocalizedPath("/about")); }} className="hover:text-white">{t("navAbout")}</a>
              <span className="text-slate-705">|</span>
              <a href={getLocalizedPath("/privacy-policy")} onClick={(e) => { e.preventDefault(); navigate(getLocalizedPath("/privacy-policy")); }} className="hover:text-white">{t("navPrivacy")}</a>
              <span className="text-slate-705">|</span>
              <a href={getLocalizedPath("/terms-and-conditions")} onClick={(e) => { e.preventDefault(); navigate(getLocalizedPath("/terms-and-conditions")); }} className="hover:text-white">{t("navTerms")}</a>
              <span className="text-slate-705">|</span>
              <a href={getLocalizedPath("/disclaimer")} onClick={(e) => { e.preventDefault(); navigate(getLocalizedPath("/disclaimer")); }} className="hover:text-white">{t("navDisclaimer")}</a>
              <span className="text-slate-705">|</span>
              <a href={getLocalizedPath("/contact")} onClick={(e) => { e.preventDefault(); navigate(getLocalizedPath("/contact")); }} className="hover:text-white">{t("navContact")}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App({
  initialPath,
  initialDict,
  initialLocalizedTool,
  initialSeoData,
}: {
  initialPath?: string;
  initialDict?: import("./i18n/dictionaries").Dictionary;
  initialLocalizedTool?: ToolItem;
  initialSeoData?: SeoData;
}) {
  const [currentPath, setCurrentPath] = useState(
    initialPath || (typeof window !== "undefined" ? window.location.pathname : "/")
  );

  // Sync state with back/forward browser buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (path: string) => {
    setCurrentPath(path);
    if (typeof window !== "undefined") {
      window.history.pushState({}, "", path);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <I18nProvider currentPath={currentPath} onNavigate={navigate} initialDict={initialDict}>
      <MainAppContent
        currentPath={currentPath}
        setCurrentPath={setCurrentPath}
        initialPath={initialPath}
        initialLocalizedTool={initialLocalizedTool}
        initialSeoData={initialSeoData}
      />
    </I18nProvider>
  );
}


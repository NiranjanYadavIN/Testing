import { TOOLS } from "../../../registry";
import { notFound } from "next/navigation";
import { 
  ACTIVE_SUBPATH_LANGUAGES, 
  getLanguageInfo, 
  getHreflangAlternates, 
  LanguageCode, 
  BASE_URL,
  DEFAULT_LANG
} from "../../../i18n/config";
import { getLocalizedTool, getLocalizedSeo, getLocalizedCategory } from "../../../i18n/seo";
import { getStaticDictionary } from "../../../i18n/dictionaries/static";
import { loadLanguageBundle } from "../../../i18n/bundles";
import ClientApp from "../../../components/ClientApp";
import type { Metadata } from "next";

export const dynamic = "force-static";
export const dynamicParams = false;
function limitPageTitle(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= 70) return normalized;
  const brand = " | RevaTools Kit";
  const unbranded = normalized.replace(/\s*\|\s*RevaTools Kit$/i, "");
  const available = 70 - brand.length;
  const shortened = unbranded.slice(0, available - 1).replace(/\s+\S*$/, "").replace(/[|:, -]+$/, "");
  return `${shortened}${brand}`;
}


export async function generateStaticParams() {
  const extraSlugs = [
    "about",
    "about-us",
    "privacy-policy",
    "privacy",
    "terms-and-conditions",
    "terms",
    "disclaimer",
    "contact",
    "contact-us",
    "tools-directory-list",
    "tools",
    "css-clamp-generator",
  ];
  const allSlugs = Array.from(new Set([...TOOLS.map((tool) => tool.slug), ...extraSlugs]));
  return ACTIVE_SUBPATH_LANGUAGES.flatMap((lang) =>
    allSlugs.map((subslug) => ({ slug: lang, subslug }))
  );
}

type Props = {
  params: Promise<{ slug: string; subslug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: lang, subslug } = await params;
  const langCode = (ACTIVE_SUBPATH_LANGUAGES.includes(lang as LanguageCode) ? lang : DEFAULT_LANG) as LanguageCode;
  const langInfo = getLanguageInfo(langCode);
  const dict = getStaticDictionary(langCode);
  const activeTool = TOOLS.find((t) => t.slug === subslug || t.id === subslug || (subslug === "css-clamp-generator" && t.id === "css-clamp-calculator"));

  if (!activeTool) {
    // Static pages localized metadata
    if (subslug === "about" || subslug === "about-us") {
      const canonicalUrl = `${BASE_URL}/${langCode}/about`;
      const hreflangs = getHreflangAlternates("/about");
      const title = limitPageTitle(`${dict.navAbout} | ${dict.siteName}`);
      const description = dict.siteDescription;
      return {
        title,
        description,
        alternates: { canonical: canonicalUrl, languages: hreflangs },
        openGraph: { title, description, url: canonicalUrl, siteName: dict.siteName, locale: langInfo.ogLocale, type: "website" }
      };
    }
    if (subslug === "privacy-policy" || subslug === "privacy") {
      const canonicalUrl = `${BASE_URL}/${langCode}/privacy-policy`;
      const hreflangs = getHreflangAlternates("/privacy-policy");
      const title = limitPageTitle(`${dict.navPrivacy} | ${dict.siteName}`);
      const description = dict.siteDescription;
      return {
        title,
        description,
        alternates: { canonical: canonicalUrl, languages: hreflangs },
      };
    }
    if (subslug === "terms-and-conditions" || subslug === "terms") {
      const canonicalUrl = `${BASE_URL}/${langCode}/terms-and-conditions`;
      const hreflangs = getHreflangAlternates("/terms-and-conditions");
      const title = limitPageTitle(`${dict.navTerms} | ${dict.siteName}`);
      const description = dict.footerDesc;
      return {
        title,
        description,
        alternates: { canonical: canonicalUrl, languages: hreflangs },
      };
    }
    if (subslug === "disclaimer") {
      const canonicalUrl = `${BASE_URL}/${langCode}/disclaimer`;
      const hreflangs = getHreflangAlternates("/disclaimer");
      const title = limitPageTitle(`${dict.navDisclaimer} | ${dict.siteName}`);
      const description = dict.footerDesc;
      return {
        title,
        description,
        alternates: { canonical: canonicalUrl, languages: hreflangs },
      };
    }
    if (subslug === "contact" || subslug === "contact-us") {
      const canonicalUrl = `${BASE_URL}/${langCode}/contact`;
      const hreflangs = getHreflangAlternates("/contact");
      const title = limitPageTitle(`${dict.navContact} ${dict.siteName} | ${dict.siteName}`);
      const description = dict.footerDesc;
      return {
        title,
        description,
        alternates: { canonical: canonicalUrl, languages: hreflangs },
      };
    }
    if (subslug === "tools-directory-list" || subslug === "tools") {
      const canonicalUrl = `${BASE_URL}/${langCode}/tools`;
      const hreflangs = getHreflangAlternates("/tools");
      const title = limitPageTitle(`${dict.directoryTitle} | ${dict.siteName}`);
      const description = dict.directorySubtitle;
      return {
        title,
        description,
        alternates: { canonical: canonicalUrl, languages: hreflangs },
      };
    }
    return {
      title: limitPageTitle(`${dict.siteName} - ${dict.tagline}`),
      alternates: { canonical: `${BASE_URL}/${langCode}/${subslug}`, languages: getHreflangAlternates(`/${subslug}`) }
    };
  }

  const canonicalUrl = `${BASE_URL}/${langCode}/${activeTool.slug}`;
  const hreflangs = getHreflangAlternates(`/${activeTool.slug}`);

  // Localized Tool Metadata
  const bundle = await loadLanguageBundle(langCode);
  const localizedTool = getLocalizedTool(activeTool, langCode, bundle);
  const localizedSeo = getLocalizedSeo(activeTool.id, localizedTool!, langCode, bundle);

  const rawTitle = localizedSeo?.seoTitle || `${localizedTool.name} - ${dict.badgeFree}`;
  const title = limitPageTitle(rawTitle.includes(dict.siteName) || rawTitle.includes("RevaTools")
    ? rawTitle
    : `${rawTitle} | ${dict.siteName}`);
  const description = localizedSeo?.metaDescription || localizedTool.description;

  return {
    title,
    description,
    keywords: [
      localizedTool.name,
      activeTool.name,
      `${localizedTool.name} online`,
      dict.siteName,
    ],
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    alternates: {
      canonical: canonicalUrl,
      languages: hreflangs,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: dict.siteName,
      type: "website",
      locale: langInfo.ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function LocalizedSubslugPage({ params }: Props) {
  const { slug: lang, subslug } = await params;
  const langCode = (ACTIVE_SUBPATH_LANGUAGES.includes(lang as LanguageCode) ? lang : DEFAULT_LANG) as LanguageCode;
  const dict = getStaticDictionary(langCode);
  const activeTool = TOOLS.find((t) => t.slug === subslug || t.id === subslug || (subslug === "css-clamp-generator" && t.id === "css-clamp-calculator"));
  const bundle = await loadLanguageBundle(langCode);
  const localizedTool = activeTool ? getLocalizedTool(activeTool, langCode, bundle) : null;
  const localizedSeo = activeTool ? getLocalizedSeo(activeTool.id, localizedTool!, langCode, bundle) : null;
  const localizedCategory = activeTool ? getLocalizedCategory(activeTool.category, langCode) : null;
  const staticCanonicalSlugs: Record<string, string> = {
    "about-us": "about",
    privacy: "privacy-policy",
    terms: "terms-and-conditions",
    "contact-us": "contact",
    "tools-directory-list": "tools",
  };
  const canonicalSlug = activeTool?.slug || staticCanonicalSlugs[subslug] || subslug;
  const canonicalUrl = `${BASE_URL}/${langCode}/${canonicalSlug}`;
  const staticPageNames: Record<string, string> = {
    about: dict.navAbout,
    "about-us": dict.navAbout,
    "privacy-policy": dict.navPrivacy,
    privacy: dict.navPrivacy,
    "terms-and-conditions": dict.navTerms,
    terms: dict.navTerms,
    disclaimer: dict.navDisclaimer,
    contact: dict.navContact,
    "contact-us": dict.navContact,
    tools: dict.directoryTitle,
    "tools-directory-list": dict.directoryTitle,
  };

  if (!activeTool && !["about","about-us","privacy-policy","privacy","terms-and-conditions","terms","disclaimer","contact","contact-us","tools-directory-list","tools"].includes(subslug)) notFound();

  const schemas: any[] = [];

  if (activeTool && localizedTool) {
    // 1. WebApplication Schema
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": localizedTool.name,
      "description": localizedSeo?.metaDescription || localizedTool.description,
      "url": canonicalUrl,
      "applicationCategory": ({
        developer: "DeveloperApplication",
        converter: "UtilitiesApplication",
        calculators: "CalculatorApplication",
        design: "MultimediaApplication",
        image: "MultimediaApplication",
        pdf: "UtilitiesApplication",
        seo: "BusinessApplication",
        social: "UtilitiesApplication",
        text: "UtilitiesApplication",
      } as Record<string, string>)[activeTool.category] || "UtilitiesApplication",
      "operatingSystem": "All",
      "browserRequirements": "HTML5 Web Browser",
      "inLanguage": langCode,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    });

    // 2. BreadcrumbList Schema
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": dict.home,
          "item": `${BASE_URL}/${langCode}`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": localizedCategory?.name || dict.directory,
          "item": `${BASE_URL}/${langCode}/tools`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": localizedTool.name,
          "item": canonicalUrl
        }
      ]
    });

    // 3. FAQPage Schema
    if (localizedSeo?.faqs && localizedSeo.faqs.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": localizedSeo.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      });
    }
  } else {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": staticPageNames[subslug] || subslug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
      "url": canonicalUrl
    });
  }

  return (
    <>
      {schemas.map((s, idx) => (
        <script
          key={idx}
          id={s["@type"] === "WebApplication" || s["@type"] === "WebPage" || s["@type"] === "AboutPage" || s["@type"] === "ContactPage" ? "json-ld-schema" : s["@type"] === "FAQPage" ? "faq-json-ld-schema" : undefined}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
      <ClientApp
        initialPath={`/${langCode}/${subslug}`}
        initialDict={dict}
        initialLocalizedTool={localizedTool || undefined}
        initialSeoData={localizedSeo || undefined}
      />
    </>
  );
}

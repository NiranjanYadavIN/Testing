import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("dist");
const publicDir = path.join(outDir, "sitemap.xml");
const errors = [];
const checks = [];
const fileCache = new Map();

function fail(message) {
  errors.push(message);
}
function decodeHtmlEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/gi, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}


function readRequired(file) {
  if (fileCache.has(file)) return fileCache.get(file);
  if (!fs.existsSync(file)) {
    fail(`Missing required export file: ${path.relative(process.cwd(), file)}`);
    fileCache.set(file, "");
    return "";
  }
  const content = fs.readFileSync(file, "utf8");
  fileCache.set(file, content);
  return content;
}

function sitemapUrls(file) {
  const xml = readRequired(path.join(outDir, file));
  return [...xml.matchAll(/<loc>(https:\/\/revatoolskit\.com[^<]*)<\/loc>/g)].map((m) => m[1]);
}

function getHreflangMap(html) {
  const map = new Map();
  for (const match of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = match[0];
    const code = tag.match(/\bhreflang=["']([^"']+)["']/i)?.[1]?.toLowerCase();
    const href = tag.match(/\bhref=["']([^"']+)["']/i)?.[1];
    if (!code || !href) continue;
    if (map.has(code)) fail('Duplicate hreflang="' + code + '" entry');
    map.set(code, href);
  }
  return map;
}

function htmlPathForUrl(url) {
  const pathname = new URL(url).pathname.replace(/^\/+|\/+$/g, "");
  if (!pathname) return path.join(outDir, "index.html");
  return path.join(outDir, `${pathname}.html`);
}

function listFilesRecursively(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFilesRecursively(fullPath) : [fullPath];
  });
}


const wasmAssets = listFilesRecursively(outDir).filter((file) => file.toLowerCase().endsWith(".wasm"));
if (wasmAssets.length === 0) fail("No WebAssembly asset was exported for the browser PDF tools.");
else checks.push(`Browser PDF WebAssembly assets: ${wasmAssets.length}`);

const firebaseConfig = JSON.parse(readRequired(path.resolve("firebase.json")));
const hostingRewrites = firebaseConfig.hosting?.rewrites || [];
if (hostingRewrites.some((rewrite) => rewrite.source === "**")) {
  fail('firebase.json still contains a catch-all rewrite that can turn unknown URLs into soft 404s');
}
const notFoundFiles = ["404.html", "404/index.html", "_not-found.html"].map((name) => path.join(outDir, name));
if (!notFoundFiles.some((file) => fs.existsSync(file))) fail("No exported 404 page was found");

const indexXml = readRequired(publicDir);
const childSitemaps = [...indexXml.matchAll(/<loc>(https:\/\/revatoolskit\.com\/[^<]+\.xml)<\/loc>/g)].map((m) => new URL(m[1]).pathname.slice(1));
if (childSitemaps.length !== 16) fail(`Expected 16 child sitemaps (English core/tools + 14 locales), found ${childSitemaps.length}`);

const allUrls = [];
for (const sitemap of childSitemaps) {
  const urls = sitemapUrls(sitemap);
  allUrls.push(...urls);
  checks.push(`${sitemap}: ${urls.length} URLs`);
}

const uniqueUrls = [...new Set(allUrls)];
if (uniqueUrls.length !== allUrls.length) fail(`Sitemap index contains duplicate URL entries: ${allUrls.length - uniqueUrls.length}`);

for (const url of uniqueUrls) {
  const file = htmlPathForUrl(url);
  const html = readRequired(file);
  if (!html) continue;

  const pathname = new URL(url).pathname;
  const firstSegment = pathname.split("/").filter(Boolean)[0] || "en";
  const supported = new Set(["es", "pt", "de", "fr", "it", "id", "nl", "pl", "tr", "vi", "ru", "ja", "ko", "ar"]);
  const expectedLang = supported.has(firstSegment) ? firstSegment : "en";
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] || "";
  const actualLang = htmlTag.match(/\blang=["']([^"']+)["']/i)?.[1]?.toLowerCase();
  if (actualLang !== expectedLang) {
    fail(`${url}: expected html lang="${expectedLang}", got ${actualLang || "missing"} in ${htmlTag || "no html tag"}`);
  }
  const canonicalTag = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i)?.[0] || "";
  const canonicalHref = canonicalTag.match(/\bhref=(["'])(.*?)\1/i)?.[2];
  if (!canonicalHref) {
    fail(url + ": canonical link missing");
  } else {
    const canonical = new URL(canonicalHref);
    const requested = new URL(url);
    const expectedPath = requested.pathname.replace(/\/$/, "") || "/";
    const actualPath = canonical.pathname.replace(/\/$/, "") || "/";
    if (canonical.origin !== "https://revatoolskit.com" || actualPath !== expectedPath) {
      fail(url + ": canonical must use the same host and path; got " + canonicalHref);
    }
  }

  const localeCodes = new Set(["es", "pt", "de", "fr", "it", "id", "nl", "pl", "tr", "vi", "ru", "ja", "ko", "ar"]);
  const hreflangs = getHreflangMap(html);
  if (hreflangs.size < 2 || !hreflangs.has("x-default") || !hreflangs.has("en") || !hreflangs.has(expectedLang)) {
    fail(url + ": missing required x-default, en, or self hreflang alternate");
  } else {
    const pathname = new URL(url).pathname.replace(/\/$/, "") || "/";
    const segments = pathname.split("/").filter(Boolean);
    const basePath = segments.length && localeCodes.has(segments[0]) ? "/" + segments.slice(1).join("/") : pathname;
    const normalizedBasePath = basePath || "/";
    for (const [code, alternateUrl] of hreflangs) {
      if (code !== "x-default" && code !== "en" && !localeCodes.has(code)) {
        fail(url + ": unsupported hreflang code " + code);
        continue;
      }
      const prefix = code === "x-default" || code === "en" ? "" : "/" + code;
      const expectedAlternatePath = (prefix + normalizedBasePath).replace(/\/$/, "") || "/";
      const alternate = new URL(alternateUrl);
      if (alternate.origin !== "https://revatoolskit.com" || (alternate.pathname.replace(/\/$/, "") || "/") !== expectedAlternatePath) {
        fail(url + ": hreflang " + code + " points to " + alternateUrl + " instead of " + expectedAlternatePath);
        continue;
      }
      const alternateHtml = readRequired(htmlPathForUrl(alternateUrl));
      if (/<meta[^>]+name=["'](?:robots|googlebot)["'][^>]+content=["'][^"']*noindex/i.test(alternateHtml)) {
        fail(url + ": hreflang " + code + " points to a noindex page");
      }
      const reciprocal = getHreflangMap(alternateHtml);
      if (reciprocal.get(expectedLang) !== url) {
        fail(url + ": hreflang " + code + " alternate does not link back to this page");
      }
    }
  }

  if (expectedLang === "ar" && !/\bdir="rtl"/i.test(htmlTag)) fail(`${url}: Arabic page is missing dir="rtl"`);
  if (!/<title>[^<]+<\/title>/i.test(html)) fail(`${url}: missing title`);
  const titleText = decodeHtmlEntities(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "").trim();
  if (titleText.length > 70) fail(`${url}: title is too long (${titleText.length} characters): ${titleText}`);
  const descriptionTag = html.match(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/i)?.[0] || "";
  const descriptionText = decodeHtmlEntities(descriptionTag.match(/\bcontent=(["'])(.*?)\1/i)?.[2] || "");
  if (descriptionText.length > 170) fail(`${url}: meta description is too long (${descriptionText.length} characters)`);
  if (descriptionText.trim().length < 20) {
    fail(`${url}: missing or very short meta description`);
  }
  if (!/<h1\b/i.test(html)) fail(`${url}: no server-rendered H1 found`);
  if (/<meta[^>]+name=["'](?:robots|googlebot)["'][^>]+content=["'][^"']*noindex/i.test(html)) {
    fail(url + ": sitemap URL contains a noindex directive");
  }

  const jsonLdScripts = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  let validJsonLd = 0;
  for (const script of jsonLdScripts) {
    try {
      JSON.parse(script[1]);
      validJsonLd++;
    } catch {
      fail(url + ": invalid JSON-LD structured data");
    }
  }
  if (validJsonLd === 0) fail(url + ": no valid server-rendered JSON-LD found");
}

const coreUrls = sitemapUrls("sitemap-core.xml");
if (coreUrls.length !== 7) fail(`Expected 7 English core URLs, found ${coreUrls.length}`);

const aliases = {
  "/about-us": "/about",
  "/privacy": "/privacy-policy",
  "/terms": "/terms-and-conditions",
  "/contact-us": "/contact",
  "/tools-directory-list": "/tools",
  "/css-clamp-generator": "/css-clamp-calculator",
};
const locales = ["", "/es", "/pt", "/de", "/fr", "/it", "/id", "/nl", "/pl", "/tr", "/vi", "/ru", "/ja", "/ko", "/ar"];
for (const locale of locales) {
  for (const [alias, preferred] of Object.entries(aliases)) {
    const aliasUrl = `https://revatoolskit.com${locale}${alias}`;
    const aliasHtml = readRequired(htmlPathForUrl(aliasUrl));
    const canonicalHref = aliasHtml.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1];
    const expectedCanonical = `https://revatoolskit.com${locale}${preferred}`;
    if (!canonicalHref || new URL(canonicalHref).pathname !== new URL(expectedCanonical).pathname) {
      fail(`${aliasUrl}: expected canonical ${expectedCanonical}, got ${canonicalHref || "missing"}`);
    }
  }
}

const enToolUrls = sitemapUrls("sitemap-tools-en.xml");
if (enToolUrls.length !== 130) fail(`Expected 130 English tool URLs, found ${enToolUrls.length}`);

const localeList = ["es","pt","de","fr","it","id","nl","pl","tr","vi","ru","ja","ko","ar"];
const languageSitemapCounts = new Map();
const coreSuffixes = ["/", "/tools", "/about", "/privacy-policy", "/terms-and-conditions", "/disclaimer", "/contact"];

for (const lang of localeList) {
  const urls = sitemapUrls("sitemap-" + lang + ".xml");
  const urlSet = new Set(urls);
  if (urls.length < 7 || urls.length > 137) {
    fail("sitemap-" + lang + ".xml: expected 7 to 137 URLs, found " + urls.length);
  }

  for (const suffix of coreSuffixes) {
    const coreUrl = "https://revatoolskit.com/" + lang + (suffix === "/" ? "" : suffix);
    if (!urlSet.has(coreUrl)) fail("sitemap-" + lang + ".xml is missing core URL " + coreUrl);
  }

  for (const englishUrl of enToolUrls) {
    const localizedUrl = "https://revatoolskit.com/" + lang + new URL(englishUrl).pathname;
    const listed = urlSet.has(localizedUrl);
    const localizedHtml = readRequired(htmlPathForUrl(localizedUrl));
    const hasNoindex = /<meta[^>]+name=["'](?:robots|googlebot)["'][^>]+content=["'][^"']*noindex/i.test(localizedHtml);

    if (listed && hasNoindex) {
      fail(localizedUrl + ": noindex page is included in the localized sitemap");
    }
    if (!listed && !hasNoindex) {
      fail(localizedUrl + ": page is excluded from sitemap but is not marked noindex");
    }
  }

  languageSitemapCounts.set(lang, urls.length);
}

const expectedTotalUrls = 7 + 130 + localeList.length * (7 + 130);
if (uniqueUrls.length !== expectedTotalUrls) {
  fail(`Expected ${expectedTotalUrls} unique canonical URLs across the 15 language editions, found ${uniqueUrls.length}`);
}

const robots = readRequired(path.join(outDir, "robots.txt"));
if (!robots.includes("https://revatoolskit.com/sitemap.xml")) fail("robots.txt does not reference sitemap.xml");
if (/User-agent:\s*\*[^]*?Disallow:\s*\/\s*(?:\r?\n|$)/i.test(robots)) {
  fail("robots.txt blocks all crawling for every user-agent");
}
for (const sitemap of childSitemaps) {
  const xml = readRequired(path.join(outDir, sitemap));
  if (/<(?:changefreq|priority)>/i.test(xml)) fail(sitemap + ": remove changefreq and priority hints that Google ignores");
}

if (errors.length) {
  console.error("SEO export verification FAILED:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("SEO export verification passed.");
console.log(`Checked ${uniqueUrls.length} unique sitemap URLs.`);
for (const check of checks) console.log(`- ${check}`);

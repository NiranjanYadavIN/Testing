const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const registryPath = path.join(root, "src/registry.ts");
const registry = fs.readFileSync(registryPath, "utf8");
const toolsStart = registry.indexOf("export const TOOLS");
if (toolsStart < 0) throw new Error("Could not find TOOLS in src/registry.ts");

const toolsSource = registry.slice(toolsStart);
const toolMatches = [...toolsSource.matchAll(/\{\s*"id":\s*"([^"]+)"/g)];
const tools = toolMatches.map((match, index) => {
  const start = match.index;
  const end = index + 1 < toolMatches.length ? toolMatches[index + 1].index : toolsSource.indexOf("];");
  const block = toolsSource.slice(start, end);
  const read = (key) => {
    const field = block.match(new RegExp(`"${key}"\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"`));
    return field ? JSON.parse(`"${field[1]}"`) : "";
  };
  return { id: read("id"), name: read("name"), category: read("category") };
});

const seoDir = path.join(root, "src/data/seo");
const seoFiles = fs.readdirSync(seoDir).filter((file) => file.endsWith(".ts") && file !== "index.ts");
const seoById = new Map();
for (const file of seoFiles) {
  const source = fs.readFileSync(path.join(seoDir, file), "utf8");
  const declaration = /export const [A-Z_]+:[^=]+=\s*\{/.exec(source);
  if (!declaration) throw new Error(`Could not parse SEO data declaration in ${file}`);
  const objectStart = declaration.index + declaration[0].lastIndexOf("{");
  const objectEnd = source.lastIndexOf(";");
  const data = JSON.parse(source.slice(objectStart, objectEnd).trim());
  for (const [id, profile] of Object.entries(data)) {
    if (seoById.has(id)) throw new Error(`Duplicate SEO profile for tool: ${id}`);
    seoById.set(id, profile);
  }
}

const categorySource = registry.slice(0, toolsStart);
const categoryEntries = [...categorySource.matchAll(/\{\s*"id":\s*"([^"]+)"[\s\S]*?"count":\s*(\d+)/g)].map((match) => ({ id: match[1], count: Number(match[2]) }));
const actualCategoryCounts = new Map();
for (const tool of tools) actualCategoryCounts.set(tool.category, (actualCategoryCounts.get(tool.category) || 0) + 1);
const categoryMismatches = categoryEntries.filter((entry) => entry.count !== (entry.id === "all" ? tools.length : actualCategoryCounts.get(entry.id) || 0));

const missing = tools.filter((tool) => !seoById.has(tool.id));
const incomplete = [];
const boilerplate = [];
const escapedLineBreaks = [];
const genericPattern = /High-Precision Bidirectional Conversion|Standards-Compliant Developer Engine|Search Engine Standards Compliant|Fast & Accurate Format Transformation|Technical SEO Optimization with|Developer Workflow & Architecture|100% Local Browser Execution|Interactive Visual Studio|Instant Marketing Asset Creation|Streamline Social & Marketing Workflows|Real-Time String Processing|Instant Browser Text Manipulation|Zero-Upload Local PDF Engine|Local Browser PDF Processing|High-Speed Client-Side Image Processing|HTML5 Canvas Pixel Processing|Precision Mathematical Engine|Accurate Formula & Instant Calculation|Main task:|Input guidance:|Review before use:|Copy or export:|A careful workflow|Check before publishing|Core operation:|Tool purpose:|Task-specific purpose:|Output review:|Publishing check:|Focused workflow:|Review before reuse:/;

for (const tool of tools) {
  const seo = seoById.get(tool.id);
  if (!seo) continue;
  for (const field of ["seoTitle", "metaDescription", "h1Heading", "shortIntro", "seoContentMarkdown"]) {
    if (typeof seo[field] !== "string" || !seo[field].trim()) incomplete.push(`${tool.id}: ${field}`);
  }
  if (typeof seo.metaDescription === "string" && seo.metaDescription.length > 160) incomplete.push(`${tool.id}: metaDescription exceeds 160 characters`);
  if ((seo.seoContentMarkdown || "").length < 500) incomplete.push(`${tool.id}: SEO body is too short`);
  if (!Array.isArray(seo.faqs) || seo.faqs.length < 2) incomplete.push(`${tool.id}: at least two relevant FAQs are required`);
  if (!Array.isArray(seo.features) || seo.features.length < 3) incomplete.push(`${tool.id}: at least three tool features are required`);
  if (!Array.isArray(seo.howToUseSteps) || seo.howToUseSteps.length < 3) incomplete.push(`${tool.id}: usage steps are missing`);
  if (genericPattern.test((seo.seoContentMarkdown || "") + " " + (seo.features || []).join(" "))) {
    boilerplate.push(tool.id);
  }
  if ((seo.seoContentMarkdown || "").includes("\\n")) escapedLineBreaks.push(tool.id);
}

if (missing.length || incomplete.length || boilerplate.length || escapedLineBreaks.length || categoryMismatches.length) {
  console.error("SEO data audit failed.");
  if (missing.length) console.error("Missing SEO profiles:", missing.map((x) => x.id).join(", "));
  if (incomplete.length) console.error("Incomplete profiles:", incomplete.join(", "));
  if (boilerplate.length) console.error("Repeated generic boilerplate:", boilerplate.join(", "));
  if (escapedLineBreaks.length) console.error("SEO content contains literal \\n sequences:", escapedLineBreaks.join(", "));
  if (categoryMismatches.length) console.error("Registry category counts do not match actual tools:", categoryMismatches.map((entry) => `${entry.id}: configured ${entry.count}, actual ${entry.id === "all" ? tools.length : actualCategoryCounts.get(entry.id) || 0}`).join(", "));
  process.exit(1);
}
console.log(`SEO data audit passed: ${tools.length} tools have complete, non-boilerplate SEO profiles.`);

const config = fs.readFileSync(path.join(root, "src/i18n/config.ts"), "utf8");
const languageMatch = config.match(/ACTIVE_SUBPATH_LANGUAGES:\s*LanguageCode\[\]\s*=\s*\[([^\]]+)\]/);
if (!languageMatch) throw new Error("Could not read ACTIVE_SUBPATH_LANGUAGES");
const languages = [...languageMatch[1].matchAll(/'([a-z]{2})'/g)].map((match) => match[1]);
if (languages.length !== 14 || new Set(languages).size !== 14) throw new Error(`Expected all 14 subpath languages, found ${languages.length}.`);
const activeStart = config.indexOf("export const ACTIVE_LANGUAGES");
const activeEnd = config.indexOf("];", activeStart);
const activeBlock = activeStart >= 0 && activeEnd >= 0 ? config.slice(activeStart, activeEnd + 2) : "";
const activeLanguages = [...activeBlock.matchAll(/'([a-z]{2})'/g)].map((match) => match[1]);
if (activeLanguages.length !== 15 || new Set(activeLanguages).size !== 15 || !activeLanguages.includes("en") || languages.some((lang) => !activeLanguages.includes(lang))) {
  throw new Error("All 15 supported languages (English plus 14 subpath languages) must remain active.");
}
if (!fs.existsSync(path.join(root, "src/app/[...slug]/page.tsx")) || fs.existsSync(path.join(root, "src/app/[slug]/page.tsx"))) throw new Error("The localized catch-all static route must exist and the old single-segment route must be removed.");
const localizedRoute = fs.readFileSync(path.join(root, "src/app/[...slug]/page.tsx"), "utf8");
const localizedSubroutePath = path.join(root, "src/app/[slug]/[subslug]/page.tsx");
if (!fs.existsSync(localizedSubroutePath)) throw new Error("Localized two-segment static route is missing.");
const localizedSubroute = fs.readFileSync(localizedSubroutePath, "utf8");
const duplicatedContactTitle = '${dict.navContact} ${dict.siteName} | ${dict.siteName}';
if (localizedRoute.includes(duplicatedContactTitle) || localizedSubroute.includes(duplicatedContactTitle)) throw new Error("Contact page titles must not repeat the site name.");
const appSource = fs.readFileSync(path.join(root, "src/App.tsx"), "utf8");
const clientApp = fs.readFileSync(path.join(root, "src/components/ClientApp.tsx"), "utf8");
const i18nContext = fs.readFileSync(path.join(root, "src/i18n/context.tsx"), "utf8");
const hasLocalizedToolProp = /initialLocalizedTool=\{localizedTool(?:\s*\|\|\s*undefined)?\}/.test(localizedSubroute);
if (localizedSubroute.includes("getLocalizedSeo(activeTool.id, activeTool,")) throw new Error("Localized subroute SEO must use the localized tool object, not the English registry object.");
const localizedAudit = fs.readFileSync(path.join(root, "scripts/seo-localized-audit.ts"), "utf8");
if (!localizedAudit.includes("getLocalizedSeo(tool.id, localizedTool, lang, bundle)")) throw new Error("Localized SEO audit must test SEO using the localized tool object.");
const hasLocalizedSeoProp = /initialSeoData=\{localizedSeo(?:\s*\|\|\s*undefined)?\}/.test(localizedSubroute);
if (!hasLocalizedToolProp || !hasLocalizedSeoProp || !localizedSubroute.includes("initialDict={dict}") || !localizedSubroute.includes("dynamicParams = false") || !localizedRoute.includes("initialDict={getStaticDictionary(lang)}") || !appSource.includes("initialSeoData?: SeoData") || !clientApp.includes("initialSeoData?: SeoData") || !i18nContext.includes("initialDict?: Dictionary")) {
  throw new Error("Localized dictionaries and tool SEO content must be passed into both static route types.");
}
for (const lang of languages) {
  const bundlePath = path.join(root, "src/i18n/bundles", `${lang}.ts`);
  const dictionaryPath = path.join(root, "src/i18n/dictionaries", `${lang}.ts`);
  if (!fs.existsSync(bundlePath) || !fs.existsSync(dictionaryPath)) throw new Error(`Missing language bundle or dictionary for ${lang}.`);
  const bundleSource = fs.readFileSync(bundlePath, "utf8");
  const overridesStart = bundleSource.indexOf('"toolOverrides"');
  const overrides = overridesStart >= 0 ? bundleSource.slice(overridesStart) : "";
  const translatedTools = tools.filter((tool) => new RegExp(`"${tool.id}"\\s*:\\s*\\{`).test(overrides));
  if (translatedTools.length / tools.length < 0.8) throw new Error(`Localized tool SEO coverage is below 80% for ${lang}: ${translatedTools.length}/${tools.length}.`);
}
const sitemapIndex = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
const indexedSitemaps = [...sitemapIndex.matchAll(/<loc>https:\/\/revatoolskit\.com\/([^<]+)<\/loc>/g)].map((match) => match[1]);
const expectedSitemaps = ["sitemap-core.xml", "sitemap-tools-en.xml", ...languages.map((lang) => `sitemap-${lang}.xml`)];
const missingSitemaps = expectedSitemaps.filter((file) => !indexedSitemaps.includes(file) || !fs.existsSync(path.join(root, "public", file)));
if (missingSitemaps.length) throw new Error(`Sitemap index is missing files: ${missingSitemaps.join(", ")}`);
if (indexedSitemaps.includes("sitemap-multilingual.xml")) throw new Error("Obsolete duplicate sitemap-multilingual.xml is still indexed");
if (fs.existsSync(path.join(root, "public/sitemap-multilingual.xml"))) throw new Error("Obsolete combined multilingual sitemap still exists");
const robots = fs.readFileSync(path.join(root, "public/robots.txt"), "utf8");
if (!robots.includes("Sitemap: https://revatoolskit.com/sitemap.xml")) throw new Error("robots.txt does not reference the sitemap index");
if (/Disallow:\s*\//i.test(robots)) throw new Error("robots.txt blocks the entire site");
const firebase = JSON.parse(fs.readFileSync(path.join(root, "firebase.json"), "utf8"));
if ((firebase.hosting?.rewrites || []).some((rule) => rule.source === "**")) {
  throw new Error("Firebase catch-all rewrite can turn missing URLs into homepage soft 404s");
}

const urlSitemaps = expectedSitemaps.map((file) => fs.readFileSync(path.join(root, "public", file), "utf8"));
const locations = urlSitemaps.flatMap((xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
const uniqueLocations = new Set(locations);
const expectedUrlCount = 7 + tools.length + languages.length * (7 + tools.length);
if (locations.length !== uniqueLocations.size) throw new Error("Duplicate canonical URLs exist across sitemap files");
if (locations.length !== expectedUrlCount) throw new Error(`Sitemap URL count mismatch: expected ${expectedUrlCount}, found ${locations.length}`);
const alternateLinks = urlSitemaps.reduce((total, xml) => total + (xml.match(/<xhtml:link /g) || []).length, 0);
const expectedAlternateLinks = expectedUrlCount * (2 + languages.length);
if (alternateLinks !== expectedAlternateLinks) throw new Error(`Hreflang link count mismatch: expected ${expectedAlternateLinks}, found ${alternateLinks}`);
if (urlSitemaps.some((xml) => xml.includes("<lastmod>"))) throw new Error("Sitemap contains build-time lastmod values that do not reflect page changes");
console.log(`Sitemap audit passed: ${locations.length} unique URLs across ${expectedSitemaps.length} child sitemaps.`);

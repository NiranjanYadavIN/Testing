import fs from "fs";
import path from "path";
import { TOOLS } from "../src/registry";
import { ACTIVE_SUBPATH_LANGUAGES } from "../src/i18n/config";

const BASE_URL = "https://revatoolskit.com";

function xmlEscape(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function urlEntry(url: string, alternates: Array<{ lang: string; url: string }>): string {
  const links = alternates
    .map(({ lang, url: alternateUrl }) => `    <xhtml:link rel="alternate" hreflang="${xmlEscape(lang)}" href="${xmlEscape(alternateUrl)}" />`)
    .join("\n");
  return `  <url>\n    <loc>${xmlEscape(url)}</loc>\n${links ? links + "\n" : ""}  </url>`;
}

function alternatesFor(slug: string): Array<{ lang: string; url: string }> {
  const suffix = slug ? `/${slug}` : "";
  return [
    { lang: "x-default", url: `${BASE_URL}${suffix}` },
    { lang: "en", url: `${BASE_URL}${suffix}` },
    ...ACTIVE_SUBPATH_LANGUAGES.map((lang) => ({
      lang,
      url: `${BASE_URL}/${lang}${suffix}`,
    })),
  ];
}

function writeUrlset(fileName: string, entries: string[]): void {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(process.cwd(), "public", fileName), xml, "utf8");
  console.log(`Generated ${fileName}: ${entries.length} URLs`);
}

function generateSitemap(): void {
  const publicDir = path.resolve(process.cwd(), "public");
  fs.mkdirSync(publicDir, { recursive: true });

  const coreSlugs = ["", "tools", "about", "privacy-policy", "terms-and-conditions", "disclaimer", "contact"];
  const coreEntries = coreSlugs.map((slug) =>
    urlEntry(`${BASE_URL}${slug ? `/${slug}` : ""}`, alternatesFor(slug))
  );
  writeUrlset("sitemap-core.xml", coreEntries);

  const englishToolEntries = TOOLS.map((tool) =>
    urlEntry(`${BASE_URL}/${tool.slug}`, alternatesFor(tool.slug))
  );
  writeUrlset("sitemap-tools-en.xml", englishToolEntries);

  const languageSitemapFiles: string[] = [];
  for (const lang of ACTIVE_SUBPATH_LANGUAGES) {
    const slugs = ["", "tools", "about", "privacy-policy", "terms-and-conditions", "disclaimer", "contact", ...TOOLS.map((tool) => tool.slug)];
    const entries = slugs.map((slug) => {
      const localizedPath = `/${lang}${slug ? `/${slug}` : ""}`;
      return urlEntry(`${BASE_URL}${localizedPath}`, alternatesFor(slug));
    });
    const fileName = `sitemap-${lang}.xml`;
    writeUrlset(fileName, entries);
    languageSitemapFiles.push(fileName);
  }

  // Each canonical URL is listed in exactly one sitemap. The old combined
  // multilingual sitemap duplicated every localized URL already present in
  // the language-specific files, so it is intentionally no longer indexed.
  const sitemapFiles = ["sitemap-core.xml", "sitemap-tools-en.xml", ...languageSitemapFiles];
  const indexEntries = sitemapFiles
    .map((fileName) => `  <sitemap>\n    <loc>${BASE_URL}/${fileName}</loc>\n  </sitemap>`)
    .join("\n");
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexEntries}\n</sitemapindex>\n`;
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapIndex, "utf8");

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${BASE_URL}/sitemap.xml\n`;
  fs.writeFileSync(path.join(publicDir, "robots.txt"), robots, "utf8");

  // Remove the obsolete combined sitemap from the generated public output so
  // it cannot accidentally be submitted or cached as a second URL inventory.
  const obsoletePath = path.join(publicDir, "sitemap-multilingual.xml");
  if (fs.existsSync(obsoletePath)) fs.unlinkSync(obsoletePath);

  const expectedUniqueUrls = coreSlugs.length + TOOLS.length +
    ACTIVE_SUBPATH_LANGUAGES.length * (7 + TOOLS.length);
  const urlFiles = ["sitemap-core.xml", "sitemap-tools-en.xml", ...languageSitemapFiles];
  const seenUrls = new Set<string>();
  let actualUrlCount = 0;

  for (const fileName of urlFiles) {
    const xml = fs.readFileSync(path.join(publicDir, fileName), "utf8");
    const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    if (locations.length === 0) {
      throw new Error(`Sitemap ${fileName} contains no URL locations.`);
    }
    for (const location of locations) {
      if (seenUrls.has(location)) {
        throw new Error(`Duplicate canonical URL across sitemap files: ${location}`);
      }
      seenUrls.add(location);
      actualUrlCount += 1;
    }
  }

  if (actualUrlCount !== expectedUniqueUrls) {
    throw new Error(`Sitemap URL count mismatch. Expected ${expectedUniqueUrls}, found ${actualUrlCount}.`);
  }
  console.log(`Sitemap validation passed: ${actualUrlCount} unique URLs across ${urlFiles.length} URL sitemaps.`);
  console.log(`Sitemap index generated with ${sitemapFiles.length} child sitemaps and ${expectedUniqueUrls} unique URLs.`);
}

generateSitemap();

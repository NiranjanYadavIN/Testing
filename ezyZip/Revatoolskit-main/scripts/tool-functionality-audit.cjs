const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const fail = (message) => {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
};
const pass = (message) => console.log(`PASS: ${message}`);

const pkg = JSON.parse(read("package.json"));
const compressor = read("src/tools/PdfCompressor.tsx");
const protector = read("src/tools/PdfPasswordProtector.tsx");
const unlocker = read("src/tools/PdfUnlockTool.tsx");
const pdfToolkit = read("src/lib/pdf-toolkit.ts");
const excel = read("src/tools/JsonToExcelConverter.tsx");
const keywordDensity = read("src/tools/KeywordDensity.tsx");
const exchangeTranslations = read("src/i18n/1031-exchange-translations.ts");

if (pkg.dependencies?.["qpdf-run"] !== "^0.2.1") fail("The browser qpdf worker dependency must use the published qpdf-run release.");
else pass("Browser-only qpdf worker dependency is present.");

if (!pdfToolkit.includes('from "qpdf-run"') || !pdfToolkit.includes("createQpdfRunner") || !pdfToolkit.includes('new URL("qpdf-run/worker"') || !pdfToolkit.includes('new URL("qpdf-run/qpdf.wasm"')) fail("PDF toolkit must load qpdf WASM through the browser worker and bundled assets.");
else pass("PDF engine runs in a browser Web Worker with bundled WASM assets.");

if (!compressor.includes("toolkit.compress") || !compressor.includes("objectStreams: true") || !compressor.includes("outputSize >= file.size")) fail("PDF compressor must use real lossless optimization and handle files with no size savings.");
if (/file\.buffer\.slice\(0,|buffer\.slice\(0,\s*file\.size\s*-/.test(compressor)) fail("PDF compressor must never fake compression by truncating PDF bytes.");
else pass("PDF compression uses the real engine and does not truncate files.");

if (!protector.includes("toolkit.lock") || !protector.includes("keyLength: 256") || !protector.includes("toolkit.isEncrypted") || !protector.includes("toolkit.requiresPassword") || !protector.includes("password.length < 8")) fail("PDF password protection must apply and verify AES-256 encryption with a minimum password length.");
else pass("PDF password protection applies and verifies encryption.");

if (!unlocker.includes("toolkit.unlock") || !unlocker.includes("toolkit.isEncrypted(output)")) fail("PDF unlocking must decrypt with the supplied password and verify the output.");
else pass("PDF unlocking verifies that the output is no longer encrypted.");

if (!excel.includes('import * as XLSX from "xlsx"') || /cdn\.sheetjs\.com|loadXLSX/.test(excel)) fail("JSON-to-Excel must use the installed local SheetJS module, not a runtime CDN loader.");
else pass("JSON-to-Excel uses the local SheetJS module.");

if (!keywordDensity.includes("keywordDensityGuidance") || /1\.0?\s*[-–]\s*2\.5\s*%|3\.5\s*%|(?:ideal|optimal) keyword density.{0,35}\b\d+(?:\.\d+)?\s*%/i.test(keywordDensity)) fail("Keyword-density guidance must not claim a fixed ideal ranking percentage.");
else pass("Keyword-density tool avoids unsupported fixed-percentage SEO claims.");

const enStart = exchangeTranslations.indexOf('"en": {');
const enEnd = exchangeTranslations.indexOf('\n  },', enStart);
const enBlock = enStart >= 0 && enEnd >= 0 ? exchangeTranslations.slice(enStart, enEnd) : "";
if (!/earlier of 180 days/i.test(enBlock) || !/due date.*tax return|tax return.*due date/i.test(enBlock)) fail("1031 exchange deadline must explain the earlier tax-return due date rule.");
else pass("1031 exchange deadline explains the earlier tax-return due date.");

// Verify that every tool listed in the public registry has a real workspace route.
const registry = read("src/registry.ts");
const renderer = read("src/components/ToolRenderer.tsx");
const toolsSection = registry.slice(registry.indexOf("export const TOOLS"));
const registryToolIds = [...toolsSection.matchAll(/"id":\s*"([^"]+)"/g)].map((match) => match[1]);
const uniqueToolIds = new Set(registryToolIds);
if (registryToolIds.length !== 130) fail(`Expected 130 registered tools, found ${registryToolIds.length}.`);
if (uniqueToolIds.size !== registryToolIds.length) fail("The tool registry contains duplicate tool IDs.");
const unroutedTools = registryToolIds.filter((id) => !renderer.includes(`case "${id}"`));
if (unroutedTools.length) fail(`Registered tools missing a ToolRenderer route: ${unroutedTools.join(", ")}`);
else pass(`All ${registryToolIds.length} registered tools have a ToolRenderer route.`);

const langs = ["en", "es", "pt", "de", "fr", "it", "id", "nl", "pl", "tr", "vi", "ru", "ja", "ko", "ar"];
for (const lang of langs) {
  const bundle = read(`src/i18n/bundles/${lang}.ts`);
  for (const key of ["pdfCompressorNoSavings", "pdfProtectorErrorLength", "keywordDensityGuidance"]) {
    if (!bundle.includes(`"${key}"`)) fail(`${lang}: missing translated key ${key}`);
  }
}
if (!process.exitCode) pass("PDF and keyword guidance keys exist in all 15 language bundles.");


// Security and regression guards for recently audited browser tools.
const svgSanitizer = read("src/lib/sanitize-svg.ts");
if (!svgSanitizer.includes("script, foreignObject") || !svgSanitizer.includes('name.startsWith("on")') || !svgSanitizer.includes("safeFragment") || !svgSanitizer.includes("safeRasterData")) {
  fail("SVG previews must remove executable elements, event handlers, and unsafe external references.");
} else {
  pass("SVG preview sanitizer blocks script elements, event handlers, and unsafe resource references.");
}

for (const file of [
  "src/tools/SvgViewer.tsx",
  "src/tools/SvgPathViewer.tsx",
  "src/tools/SvgColorEditor.tsx",
  "src/tools/DataUriToSvg.tsx",
  "src/tools/SvgVectorStudio.tsx",
  "src/tools/ImageVectorizer.tsx"
]) {
  const source = read(file);
  if (source.includes("dangerouslySetInnerHTML") && !source.includes("sanitizeSvgMarkup(")) {
    fail(`${file}: SVG markup must be sanitized before preview rendering.`);
  }
}
if (!process.exitCode) pass("All SVG preview components sanitize markup before rendering.");

const uuidSource = read("src/tools/UuidGenerator.tsx");
if (!uuidSource.includes("crypto.getRandomValues") || uuidSource.includes("Math.random")) {
  fail("UUID v4 generation must use cryptographically secure random bytes.");
} else {
  pass("UUID v4 generation uses cryptographically secure random bytes.");
}

const dataUriSvg = read("src/tools/DataUriToSvg.tsx");
if (!dataUriSvg.includes("useEffect(() => {") || dataUriSvg.includes("useMemo(() => {")) {
  fail("Data URI to SVG decoding must not perform state updates inside useMemo.");
} else {
  pass("Data URI to SVG decoding uses an effect for state updates.");
}

const scientificCalculator = read("src/tools/ScientificCalculator.tsx");
if (!scientificCalculator.includes("allowedIdentifiers") || !scientificCalculator.includes("hasOnlyMathCharacters") || !scientificCalculator.includes("parsedExpr.length > 256")) {
  fail("Scientific Calculator must validate allowed expression tokens and enforce an input length limit.");
} else {
  pass("Scientific Calculator validates expression tokens before evaluation.");
}


const htmlFormatter = read("src/tools/HtmlFormatter.tsx");
const beautifierSource = htmlFormatter.slice(htmlFormatter.indexOf("const beautifyHTML"), htmlFormatter.indexOf("const runBeautification"));
if (!htmlFormatter.includes("new DOMParser()") || !htmlFormatter.includes('["pre", "textarea", "script", "style"]') || beautifierSource.includes(".replace(")) {
  fail("HTML Formatter must parse markup without globally rewriting whitespace or raw-text contents.");
} else {
  pass("HTML Formatter preserves whitespace-sensitive and raw-text content.");
}

const minifierSource = htmlFormatter.slice(htmlFormatter.indexOf("const handleMinify"), htmlFormatter.indexOf("const handleCopy"));
if (!minifierSource.includes('serializeHtml(inputHtml, "", true, false)')) {
  fail("HTML minifier must remove comments without adding pretty-print whitespace.");
} else {
  pass("HTML minifier uses compact serialization while preserving text whitespace.");
}

const htmlToPdf = read("src/tools/HtmlToPdf.tsx");
if (!htmlToPdf.includes("if (!/\\.(html?|txt)$/i.test(file.name))")) {
  fail("HTML to PDF must validate .html, .htm, and .txt extensions case-insensitively.");
} else {
  pass("HTML to PDF validates supported file extensions case-insensitively.");
}
if (!htmlToPdf.includes("reader.onprogress") || !htmlToPdf.includes("sandboxForCleanup") || !htmlToPdf.includes("finally")) {
  fail("HTML to PDF must report real file-read progress and always clean up its temporary rendering sandbox.");
} else {
  pass("HTML to PDF reports actual upload progress and cleans up its rendering sandbox.");
}
if (!htmlToPdf.includes("file.size > maxFileSizeBytes") || !htmlToPdf.includes("5 * 1024 * 1024")) {
  fail("HTML to PDF must enforce the 5 MB upload limit shown in the interface.");
} else {
  pass("HTML to PDF enforces its displayed 5 MB upload limit.");
}
if (!htmlToPdf.includes("}, [pdfBlobUrl]);") || !htmlToPdf.includes("URL.revokeObjectURL(pdfBlobUrl)")) {
  fail("HTML to PDF must revoke each generated PDF object URL when replaced or unmounted.");
} else {
  pass("HTML to PDF revokes generated PDF object URLs without a stale unmount closure.");
}

// Upload, decode, and canvas resource limits for raster image tools.
const imageResizer = read("src/tools/ImageResizer.tsx");
if (!imageResizer.includes("20 * 1024 * 1024") || !imageResizer.includes("50 * 1024 * 1024") || !imageResizer.includes("20000000") || !imageResizer.includes("crypto.randomUUID()")) {
  fail("Image Resizer must cap file count/bytes, decoded pixels, and use unique secure IDs.");
} else pass("Image Resizer enforces upload and canvas processing limits.");

const blurImage = read("src/tools/BlurImage.tsx");
if (!blurImage.includes("20 * 1024 * 1024") || !blurImage.includes("20000000") || !blurImage.includes("reader.onerror") || !blurImage.includes("reader.onabort")) {
  fail("Blur Image must validate file size/pixels and handle failed or cancelled reads.");
} else pass("Blur Image validates uploads and handles FileReader failures.");

const base64ToImage = read("src/tools/Base64ToImage.tsx");
if (!base64ToImage.includes("20 * 1024 * 1024") || !base64ToImage.includes("20000000") || !base64ToImage.includes("allowedTypes") || !base64ToImage.includes("SVG is not accepted")) {
  fail("Base64 to Image must enforce decoded-size and pixel limits and reject SVG input.");
} else pass("Base64 to Image validates MIME type, payload size, and image dimensions.");

const imageToBase64 = read("src/tools/ImageToBase64.tsx");
if (!imageToBase64.includes("20 * 1024 * 1024") || !imageToBase64.includes("20000000") || !imageToBase64.includes("reader.onerror") || !imageToBase64.includes("reader.onabort")) {
  fail("Image to Base64 must validate raster uploads and handle FileReader failures.");
} else pass("Image to Base64 validates upload size and decoded dimensions.");

const svgOptimizer = read("src/tools/SvgOptimizer.tsx");
if (!svgOptimizer.includes("sanitizeSvgMarkup(svgInput)") || !svgOptimizer.includes("5 * 1024 * 1024") || !svgOptimizer.includes("reader.onerror")) {
  fail("SVG Optimizer must sanitize SVG input and enforce its file-size/read-error limits.");
} else pass("SVG Optimizer sanitizes input and validates uploaded SVG files.");

const markdownPreview = read("src/tools/MarkdownPreviewer.tsx");
if (!markdownPreview.includes("purifier.sanitize(htmlOutput") || !markdownPreview.includes("createDOMPurify(window)") || !markdownPreview.includes("useEffect(() => {") || !markdownPreview.includes("setSafeHtmlOutput")) {
  fail("Markdown Previewer must sanitize rendered HTML in a browser effect before injecting it.");
} else pass("Markdown Previewer sanitizes HTML without calling DOMPurify during server rendering.");

const diffChecker = read("src/tools/DiffChecker.tsx");
if (!diffChecker.includes("MAX_DIFF_CELLS = 250000") || !diffChecker.includes("MAX_INPUT_CHARS = 50000") || !diffChecker.includes("MAX_CHAR_DIFF_CELLS = 40000") || !diffChecker.includes("window.setTimeout")) {
  fail("Diff Checker must debounce input and cap quadratic line/character diff work.");
} else pass("Diff Checker debounces and bounds quadratic diff processing.");

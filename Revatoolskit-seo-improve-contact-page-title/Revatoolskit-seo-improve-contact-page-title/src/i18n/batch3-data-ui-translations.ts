import { LanguageCode } from "./config";
import { BATCH3_DATA_PART1 } from "./batch3-data/batch3-data-part1";
import { BATCH3_DATA_PART2 } from "./batch3-data/batch3-data-part2";
import { BATCH3_DATA_PART3 } from "./batch3-data/batch3-data-part3";
import { BATCH3_DATA_PART4 } from "./batch3-data/batch3-data-part4";

export interface Batch3DataUiTranslations {
  // CsvColumnExtractor
  parsingControls: string;
  delimiterSeparator: string;
  autoDetect: string;
  comma: string;
  semicolon: string;
  tab: string;
  pipe: string;
  firstRowHeader: string;
  selectedColumns: string;
  selectAll: string;
  clearAll: string;
  rawCsvSource: string;
  loadCsvFile: string;
  liveExtractedPreview: string;
  copiedCsv: string;
  copyFiltered: string;
  downloadCsv: string;
  showingFirstRows: string;
  column: string;

  // CsvToJson
  csvToJsonConfig: string;
  autoDetectSeparator: string;
  firstLineHeaders: string;
  smartParseValues: string;
  minifyOutputJson: string;
  convertToJson: string;
  conversionMetrics: string;
  rows: string;
  columns: string;
  fileWeight: string;
  pasteCsvOrUpload: string;
  parsedJsonDocument: string;
  copiedArray: string;
  copyCode: string;
  downloadJsonFile: string;
  csvInputPrompt: string;

  // JsonCompare
  jsonCompareTitle: string;
  jsonCompareSubtitle: string;
  loadDemoPayloads: string;
  clearBoth: string;
  sortObjectKeys: string;
  compareJsonNow: string;
  jsonSourceA: string;
  jsonSourceB: string;
  errorDocA: string;
  errorDocB: string;
  compareSummary: string;
  differencesFound: string;
  documentsIdentical: string;
  identicalSubtitle: string;

  // JsonToCsv
  jsonToCsvConfig: string;
  wrapAllQuotes: string;
  forceExcelBom: string;
  convertJsonToCsvBtn: string;
  structuredRows: string;
  extractedColumns: string;
  byteSizing: string;
  columnsIdentified: string;
  pasteJsonOrUpload: string;
  formattedCsvStream: string;
  downloadCsvFile: string;
  jsonInputPrompt: string;

  // JsonToExcelConverter
  jsonToExcelTitle: string;
  jsonToExcelSubtitle: string;
  sampleUsers: string;
  nestedSales: string;
  flatProducts: string;
  inputJsonSource: string;
  uploadFile: string;
  clearWorkspace: string;
  exportConfigurations: string;
  fileExportName: string;
  sheetName: string;
  exportFormat: string;
  flattenNested: string;
  flattenSeparator: string;
  autoBoldHeader: string;
  downloadSpreadsheet: string;
  liveTablePreview: string;
  filterColumns: string;
  selectColumns: string;
  rowsCount: string;

  // YamlJsonConverter
  yamlJsonTitle: string;
  yamlJsonSubtitle: string;
  loadYamlDemo: string;
  loadJsonDemo: string;
  conversionDirection: string;
  outputIndent: string;
  spaces: string;
  smartSettings: string;
  autoDetectInput: string;
  sourceInput: string;
  clearText: string;
  pasteOrDrop: string;
  supportsFormats: string;
  uploadLocalFile: string;
  convertedTarget: string;
  downloadFile: string;

  // HtmlToMarkdown
  exportPreferences: string;
  bulletStyle: string;
  strongTagHighlight: string;
  doubleAsterisk: string;
  doubleUnderline: string;
  decompileHtml: string;
  pasteHtmlMarkup: string;
  loadHtmlFile: string;
  cleanMarkdownOutput: string;
  copiedMarkdown: string;
  downloadMarkdown: string;
  htmlDevNote: string;

  // MarkdownToHtml
  markupSettings: string;
  minifyHtml: string;
  xhtmlStrict: string;
  compileMarkup: string;
  pasteMarkdownDoc: string;
  loadMdFile: string;
  compiledHtmlDoc: string;
  copiedHtml: string;
  downloadHtml: string;
  markdownDevNote: string;
}

export const BATCH3_DATA_EN: Batch3DataUiTranslations = {
  // CsvColumnExtractor
  parsingControls: "Parsing Controls",
  delimiterSeparator: "Delimiter Separator",
  autoDetect: "Auto-Detect",
  comma: "Comma ( , )",
  semicolon: "Semicolon ( ; )",
  tab: "Tab ( \\t )",
  pipe: "Pipe ( | )",
  firstRowHeader: "First Row is Table Header",
  selectedColumns: "Selected Columns",
  selectAll: "Select All",
  clearAll: "Clear All",
  rawCsvSource: "1. Raw CSV Source Input",
  loadCsvFile: "Load CSV File",
  liveExtractedPreview: "2. Live Extracted Columns Preview",
  copiedCsv: "Copied CSV!",
  copyFiltered: "Copy Filtered",
  downloadCsv: "Download CSV",
  showingFirstRows: "Showing first 5 preview rows. Total parsed rows remaining:",
  column: "Column",

  // CsvToJson
  csvToJsonConfig: "Configuration",
  autoDetectSeparator: "Auto-Detect Separator",
  firstLineHeaders: "First line contains table headers",
  smartParseValues: "Smart parse numbers & booleans",
  minifyOutputJson: "Minify output JSON size",
  convertToJson: "Convert to JSON",
  conversionMetrics: "Conversion Metrics",
  rows: "Rows",
  columns: "Columns",
  fileWeight: "File Weight",
  pasteCsvOrUpload: "1. Paste CSV Target or Upload File",
  parsedJsonDocument: "2. Parsed JSON Document Structure",
  copiedArray: "Copied array!",
  copyCode: "Copy Code",
  downloadJsonFile: "Download JSON File",
  csvInputPrompt: "Please input some CSV or upload a valid CSV file.",

  // JsonCompare
  jsonCompareTitle: "JSON Compare & Diff Analyzer",
  jsonCompareSubtitle: "Analyze, sort, and match duplicate or conflicting REST API response models side-by-side. Highlights value level alterations in real-time.",
  loadDemoPayloads: "Load Demo Payloads",
  clearBoth: "Clear Both",
  sortObjectKeys: "Sort Object Keys Alphabetically",
  compareJsonNow: "Compare JSON Now",
  jsonSourceA: "JSON Source Document A",
  jsonSourceB: "JSON Source Document B",
  errorDocA: "Error Document A:",
  errorDocB: "Error Document B:",
  compareSummary: "Compare Discrepancies Summary",
  differencesFound: "Differences Found",
  documentsIdentical: "Documents are Identical!",
  identicalSubtitle: "Excellent, both JSON models match perfectly. Keys structures and values datatypes are harmonized.",

  // JsonToCsv
  jsonToCsvConfig: "Configuration",
  wrapAllQuotes: "Wrap all items inside quotes",
  forceExcelBom: "Force Excel UTF-8 BOM Prefix",
  convertJsonToCsvBtn: "Convert JSON to CSV",
  structuredRows: "Structured Rows",
  extractedColumns: "Extracted Columns",
  byteSizing: "Byte Sizing Payload",
  columnsIdentified: "Columns Identified",
  pasteJsonOrUpload: "1. Paste JSON Object/Array or Upload File",
  formattedCsvStream: "2. Formatted CSV Text Stream",
  downloadCsvFile: "Download CSV File",
  jsonInputPrompt: "Please input some JSON content or upload a valid JSON array.",

  // JsonToExcelConverter
  jsonToExcelTitle: "JSON to Excel Converter",
  jsonToExcelSubtitle: "Transform JSON documents and arrays into formatted Excel spreadsheets, ODS, or CSV files.",
  sampleUsers: "Sample Users",
  nestedSales: "Nested Sales",
  flatProducts: "Flat Products",
  inputJsonSource: "1. Input JSON Source",
  uploadFile: "Upload File",
  clearWorkspace: "Clear Workspace",
  exportConfigurations: "Spreadsheet Export Configurations",
  fileExportName: "File Export Name",
  sheetName: "Sheet Name",
  exportFormat: "Export Format",
  flattenNested: "Flatten Nested Objects",
  flattenSeparator: "Nesting Separator",
  autoBoldHeader: "Bold Header Row",
  downloadSpreadsheet: "Download Spreadsheet",
  liveTablePreview: "Live Table Preview",
  filterColumns: "Filter Columns",
  selectColumns: "Select Columns to Include",
  rowsCount: "Total Rows",

  // YamlJsonConverter
  yamlJsonTitle: "Bidirectional YAML ↔ JSON Parser",
  yamlJsonSubtitle: "Convert records instantly inside your browser sandbox. We support auto file detection, custom nested loops, indentation controls, and secure local formats export.",
  loadYamlDemo: "Load YAML Demo",
  loadJsonDemo: "Load JSON Demo",
  conversionDirection: "Conversion Direction:",
  outputIndent: "Output Indent Spacing:",
  spaces: "Spaces",
  smartSettings: "Smart Settings:",
  autoDetectInput: "Auto-Detect Input",
  sourceInput: "Source Input",
  clearText: "Clear Text",
  pasteOrDrop: "Paste code, or drag & drop file here",
  supportsFormats: "Supports .json, .yaml, and .yml formats",
  uploadLocalFile: "Upload local file",
  convertedTarget: "Converted Target",
  downloadFile: "Download File",

  // HtmlToMarkdown
  exportPreferences: "Export Preferences",
  bulletStyle: "Unordered Bullet Style",
  strongTagHighlight: "Strong Tag Highlight",
  doubleAsterisk: "Double Asterisk ( **bold** )",
  doubleUnderline: "Double Underline ( __bold__ )",
  decompileHtml: "De-compile HTML markup",
  pasteHtmlMarkup: "1. Paste HTML markup",
  loadHtmlFile: "Load HTML File",
  cleanMarkdownOutput: "2. Clean Markdown Output",
  copiedMarkdown: "Copied Markdown!",
  downloadMarkdown: "Download Markdown",
  htmlDevNote: "Matches and cleans header tags, paragraph layouts, unordered bullet structures recursively on native web runtime engines.",

  // MarkdownToHtml
  markupSettings: "Markup Settings",
  minifyHtml: "Minify HTML code lines",
  xhtmlStrict: "Output Strict XHTML tags",
  compileMarkup: "Compile markup",
  pasteMarkdownDoc: "1. Paste Markdown Document",
  loadMdFile: "Load .md File",
  compiledHtmlDoc: "2. Compiled HTML Document",
  copiedHtml: "Copied HTML!",
  downloadHtml: "Download HTML",
  markdownDevNote: "Our markup converter uses standard structural regular expression sanitizers completely offline to strip out unsafe scripts while keeping elements intact."
};

export const BATCH3_DATA_UI_TRANSLATIONS: Record<LanguageCode, Batch3DataUiTranslations> = {
  en: BATCH3_DATA_EN,
  es: BATCH3_DATA_PART1.es,
  pt: BATCH3_DATA_PART1.pt,
  de: BATCH3_DATA_PART1.de,
  fr: BATCH3_DATA_PART1.fr,
  it: BATCH3_DATA_PART2.it,
  id: BATCH3_DATA_PART2.id,
  ru: BATCH3_DATA_PART2.ru,
  ja: BATCH3_DATA_PART2.ja,
  nl: BATCH3_DATA_PART3.nl,
  pl: BATCH3_DATA_PART3.pl,
  tr: BATCH3_DATA_PART3.tr,
  vi: BATCH3_DATA_PART4.vi,
  ko: BATCH3_DATA_PART4.ko,
  ar: BATCH3_DATA_PART4.ar,
};

export function getBatch3DataUiTranslations(lang: LanguageCode | string): Batch3DataUiTranslations {
  return BATCH3_DATA_UI_TRANSLATIONS[lang as LanguageCode] || BATCH3_DATA_EN;
}

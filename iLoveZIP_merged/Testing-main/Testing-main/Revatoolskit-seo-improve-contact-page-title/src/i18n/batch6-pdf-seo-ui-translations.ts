import { LanguageCode } from "./config";
import { BATCH6_PDF_SEO_PART1 } from "./batch6-pdf-seo/batch6-pdf-seo-part1";
import { BATCH6_PDF_SEO_PART2 } from "./batch6-pdf-seo/batch6-pdf-seo-part2";
import { BATCH6_PDF_SEO_PART3 } from "./batch6-pdf-seo/batch6-pdf-seo-part3";
import { BATCH6_PDF_SEO_PART4 } from "./batch6-pdf-seo/batch6-pdf-seo-part4";

export interface Batch6PdfSeoUiTranslations {
  [key: string]: any;
  // Common
  uploadPdf: string;
  dragDropPdf: string;
  dragDropPdfs: string;
  onlyPdfSupported: string;
  couldNotLoadPdf: string;
  removeFile: string;
  totalPages: string;
  totalPagesAvailable: string;
  fileSize: string;
  processing: string;
  cancel: string;
  clear: string;
  copy: string;
  copied: string;
  download: string;
  error: string;
  success: string;
  offlineSafe: string;

  // 1. PdfCompressor
  pdfCompressorTitle: string;
  pdfCompressorDesc: string;
  pdfCompressorDragDrop: string;
  pdfCompressorHelp: string;
  pdfCompressorTargetLabel: string;
  pdfCompressorRecommended: string;
  pdfCompressorLightTitle: string;
  pdfCompressorLightDesc: string;
  pdfCompressorBalancedTitle: string;
  pdfCompressorBalancedDesc: string;
  pdfCompressorExtremeTitle: string;
  pdfCompressorExtremeDesc: string;
  pdfCompressorButton: string;
  pdfCompressorOptimizing: string;
  pdfCompressorSuccess: string;
  pdfCompressorErrorLoad: string;
  pdfCompressorErrorGen: string;

  // 2. PdfMerger
  pdfMergerTitle: string;
  pdfMergerDesc: string;
  pdfMergerDragDrop: string;
  pdfMergerHelp: string;
  pdfMergerQueue: string;
  pdfMergerClearAll: string;
  pdfMergerAddMore: string;
  pdfMergerButton: string;
  pdfMergerProcessing: string;
  pdfMergerSuccess: string;
  pdfMergerErrorMin: string;
  pdfMergerErrorProcess: string;

  // 3. PdfPageExtractor
  pdfPageExtractorTitle: string;
  pdfPageExtractorDesc: string;
  pdfPageExtractorDragDrop: string;
  pdfPageExtractorHelp: string;
  pdfPageExtractorSelectPrompt: string;
  pdfPageExtractorSelectAll: string;
  pdfPageExtractorDeselectAll: string;
  pdfPageExtractorSelectedPages: string;
  pdfPageExtractorRangeLabel: string;
  pdfPageExtractorRangePlaceholder: string;
  pdfPageExtractorRangeHelp: string;
  pdfPageExtractorApplyRange: string;
  pdfPageExtractorButton: string;
  pdfPageExtractorProcessing: string;
  pdfPageExtractorSuccess: string;
  pdfPageExtractorErrorSelect: string;
  pdfPageExtractorErrorInvalidRange: string;
  pdfPageExtractorErrorCorrupt: string;

  // 4. PdfPasswordProtector
  pdfProtectorTitle: string;
  pdfProtectorDesc: string;
  pdfProtectorDragDrop: string;
  pdfProtectorHelp: string;
  pdfProtectorPasswordLabel: string;
  pdfProtectorPasswordPlaceholder: string;
  pdfProtectorConfirmLabel: string;
  pdfProtectorConfirmPlaceholder: string;
  pdfProtectorPermissionsLabel: string;
  pdfProtectorAllowPrinting: string;
  pdfProtectorAllowCopying: string;
  pdfProtectorAllowModifying: string;
  pdfProtectorButton: string;
  pdfProtectorProcessing: string;
  pdfProtectorSuccess: string;
  pdfProtectorErrorMismatch: string;
  pdfProtectorErrorEmpty: string;
  pdfProtectorErrorLength: string;

  // 5. PdfSplitter
  pdfSplitterTitle: string;
  pdfSplitterDesc: string;
  pdfSplitterDragDrop: string;
  pdfSplitterHelp: string;
  pdfSplitterExtractAll: string;
  pdfSplitterExtractAllDesc: string;
  pdfSplitterCustomRanges: string;
  pdfSplitterCustomRangesDesc: string;
  pdfSplitterDefineLabel: string;
  pdfSplitterDefinePlaceholder: string;
  pdfSplitterDefineHelp: string;
  pdfSplitterDownloadAllBtn: string;
  pdfSplitterDownloadCustomBtn: string;
  pdfSplitterExtracting: string;
  pdfSplitterSuccessAll: string;
  pdfSplitterSuccessLimit: string;
  pdfSplitterSuccessCustom: string;
  pdfSplitterErrorRange: string;
  pdfSplitterErrorCorrupt: string;

  // 6. PdfUnlockTool
  pdfUnlockTitle: string;
  pdfUnlockDesc: string;
  pdfUnlockDragDrop: string;
  pdfUnlockHelp: string;
  pdfUnlockNoRestrictions: string;
  pdfUnlockPasswordLabel: string;
  pdfUnlockPasswordPlaceholder: string;
  pdfUnlockPasswordHelp: string;
  pdfUnlockButton: string;
  pdfUnlockProcessing: string;
  pdfUnlockSuccess: string;
  pdfUnlockError: string;
  pdfUnlockErrorLoad: string;

  // 7. RobotsTxt
  robotsTxtTitle: string;
  robotsTxtDesc: string;
  robotsTxtPresetsTitle: string;
  robotsTxtPresetAllowAll: string;
  robotsTxtPresetBlockAll: string;
  robotsTxtPresetWordpress: string;
  robotsTxtPresetJoomla: string;
  robotsTxtSuccessAllowAll: string;
  robotsTxtSuccessBlockAll: string;
  robotsTxtSuccessWordpress: string;
  robotsTxtSuccessJoomla: string;
  robotsTxtDesignerTitle: string;
  robotsTxtUserAgentLabel: string;
  robotsTxtUserAgentAll: string;
  robotsTxtDisallowLabel: string;
  robotsTxtDisallowPlaceholder: string;
  robotsTxtAllowLabel: string;
  robotsTxtAllowPlaceholder: string;
  robotsTxtAddDirective: string;
  robotsTxtSitemapLabel: string;
  robotsTxtSitemapPlaceholder: string;
  robotsTxtCrawlDelayLabel: string;
  robotsTxtCrawlDelayPlaceholder: string;
  robotsTxtLiveOutput: string;
  robotsTxtClearQueue: string;
  robotsTxtCopyFile: string;
  robotsTxtDownloadFile: string;
  robotsTxtErrorUserAgent: string;
  robotsTxtErrorPath: string;
  robotsTxtSuccessAdd: string;

  // 8. XmlSitemap
  xmlSitemapTitle: string;
  xmlSitemapDesc: string;
  xmlSitemapConsoleTitle: string;
  xmlSitemapSwitchBulk: string;
  xmlSitemapSwitchSingle: string;
  xmlSitemapTargetUrl: string;
  xmlSitemapFrequency: string;
  xmlSitemapFreqAlways: string;
  xmlSitemapFreqHourly: string;
  xmlSitemapFreqDaily: string;
  xmlSitemapFreqWeekly: string;
  xmlSitemapFreqMonthly: string;
  xmlSitemapFreqYearly: string;
  xmlSitemapFreqNever: string;
  xmlSitemapPriority: string;
  xmlSitemapPriorityHighest: string;
  xmlSitemapPriorityHigh: string;
  xmlSitemapPriorityDefault: string;
  xmlSitemapPriorityLowest: string;
  xmlSitemapLastMod: string;
  xmlSitemapBulkLabel: string;
  xmlSitemapBulkButton: string;
  xmlSitemapQueueTitle: string;
  xmlSitemapClearAll: string;
  xmlSitemapEmptyQueue: string;
  xmlSitemapOutputTitle: string;
  xmlSitemapCopyCode: string;
  xmlSitemapDownloadBtn: string;
  xmlSitemapErrorEmpty: string;
  xmlSitemapErrorInvalid: string;
  xmlSitemapSuccessSingle: string;
  xmlSitemapErrorNoValidBulk: string;
  xmlSitemapSuccessBulk: string;

  // 9. CanonicalGenerator
  canonicalTitle: string;
  canonicalDesc: string;
  canonicalPanelTitle: string;
  canonicalRawUrlLabel: string;
  canonicalForceHttps: string;
  canonicalStripParams: string;
  canonicalForceLowercase: string;
  canonicalWwwLabel: string;
  canonicalWwwKeep: string;
  canonicalWwwAdd: string;
  canonicalWwwRemove: string;
  canonicalSlashLabel: string;
  canonicalSlashKeep: string;
  canonicalSlashAdd: string;
  canonicalSlashRemove: string;
  canonicalStandardUrl: string;
  canonicalPlaceholder: string;
  canonicalHtmlTagTitle: string;
  canonicalCopyTag: string;
  canonicalCopiedTag: string;
  canonicalHtaccessTitle: string;
  canonicalCopyHtaccess: string;
  canonicalCopiedHtaccess: string;
  canonicalHtaccessPlaceholder: string;

  // 10. HreflangGenerator
  hreflangTitle: string;
  hreflangDesc: string;
  hreflangConsoleTitle: string;
  hreflangTargetUrl: string;
  hreflangLanguageCode: string;
  hreflangRegionCountry: string;
  hreflangAddButton: string;
  hreflangMappedList: string;
  hreflangClearAll: string;
  hreflangEmptyList: string;
  hreflangExportsTitle: string;
  hreflangFormatHtml: string;
  hreflangFormatSitemap: string;
  hreflangCopyCode: string;
  hreflangInfoTitle: string;
  hreflangInfoDesc: string;
  hreflangErrorInvalid: string;

  // 11. MetaTag
  metaTagTitle: string;
  metaTagDesc: string;
  metaTagStandardTitle: string;
  metaTagWebsiteTitle: string;
  metaTagMetaDescription: string;
  metaTagRobotsIndex: string;
  metaTagRobotsFollow: string;
  metaTagOptionIndex: string;
  metaTagOptionNoindex: string;
  metaTagOptionFollow: string;
  metaTagOptionNofollow: string;
  metaTagKeywords: string;
  metaTagAuthorName: string;
  metaTagOgTitle: string;
  metaTagOgUrl: string;
  metaTagOgCustomTitle: string;
  metaTagOgImage: string;
  metaTagOgType: string;
  metaTagOgCustomDesc: string;
  metaTagTypeWebsite: string;
  metaTagTypeArticle: string;
  metaTagTypeBook: string;
  metaTagTypeProfile: string;
  metaTagTwitterTitle: string;
  metaTagTwitterCard: string;
  metaTagCardLarge: string;
  metaTagCardSummary: string;
  metaTagTwitterCreator: string;
  metaTagVisualSearch: string;
  metaTagSocialPreview: string;
  metaTagSimulatedCard: string;
  metaTagBannerPreview: string;
  metaTagTabAll: string;
  metaTagTabStandard: string;
  metaTagTabOg: string;
  metaTagTabTwitter: string;
  metaTagCopyCode: string;
}

export const BATCH6_PDF_SEO_EN: Batch6PdfSeoUiTranslations = {
  // Common
  uploadPdf: "Upload PDF File",
  dragDropPdf: "Click or drag & drop PDF file",
  dragDropPdfs: "Click or drag & drop multiple PDF files",
  onlyPdfSupported: "Only PDF documents are supported.",
  couldNotLoadPdf: "Could not load PDF document.",
  removeFile: "Remove file",
  totalPages: "total pages",
  totalPagesAvailable: "total pages available",
  fileSize: "File size",
  processing: "Processing...",
  cancel: "Cancel",
  clear: "Clear",
  copy: "Copy",
  copied: "Copied!",
  download: "Download",
  error: "Error",
  success: "Success",
  offlineSafe: "Offline Safe",

  // 1. PdfCompressor
  pdfCompressorTitle: "Compress PDF Document",
  pdfCompressorDesc: "Reduce PDF file sizes safely in browser memory without sending your files to external servers.",
  pdfCompressorDragDrop: "Click or drag & drop PDF file",
  pdfCompressorHelp: "Upload a document to reduce file weight while preserving visual fidelity.",
  pdfCompressorTargetLabel: "Select Compression Intensity",
  pdfCompressorRecommended: "Recommended",
  pdfCompressorLightTitle: "Light Optimization",
  pdfCompressorLightDesc: "Removes unused metadata and structural duplicates. Maximum visual fidelity.",
  pdfCompressorBalancedTitle: "Balanced Compression",
  pdfCompressorBalancedDesc: "Cleans embedded font subsets and compresses document data streams.",
  pdfCompressorExtremeTitle: "Aggressive Compression",
  pdfCompressorExtremeDesc: "Deep metadata stripping and stream consolidation for smallest file footprint.",
  pdfCompressorButton: "Compress & Download PDF",
  pdfCompressorOptimizing: "Optimizing document structures...",
  pdfCompressorSuccess: "PDF optimized successfully! Reduced size from {orig} to {comp} ({ratio}% smaller).",
  pdfCompressorErrorLoad: "Could not load PDF. The file might be corrupted or password-protected.",
  pdfCompressorErrorGen: "Failed to compress PDF.",

  // 2. PdfMerger
  pdfMergerTitle: "Merge PDF Documents",
  pdfMergerDesc: "Combine multiple PDF files into a single ordered document safely inside your browser.",
  pdfMergerDragDrop: "Click or drag & drop multiple PDF files",
  pdfMergerHelp: "Select multiple PDFs to merge their contents in the order listed below.",
  pdfMergerQueue: "Selected Documents",
  pdfMergerClearAll: "Clear All",
  pdfMergerAddMore: "Add more PDF files...",
  pdfMergerButton: "Merge & Download All PDFs",
  pdfMergerProcessing: "Merging documents...",
  pdfMergerSuccess: "Successfully merged {count} PDF documents into 1 file!",
  pdfMergerErrorMin: "Please upload at least 2 PDF documents to merge.",
  pdfMergerErrorProcess: "Could not combine all selected PDF files.",

  // 3. PdfPageExtractor
  pdfPageExtractorTitle: "Extract PDF Pages",
  pdfPageExtractorDesc: "Pick specific pages or page ranges to extract into a fresh standalone PDF.",
  pdfPageExtractorDragDrop: "Click or drag & drop PDF to extract pages",
  pdfPageExtractorHelp: "Upload a PDF to select and extract desired pages.",
  pdfPageExtractorSelectPrompt: "Click pages to select or deselect:",
  pdfPageExtractorSelectAll: "Select All",
  pdfPageExtractorDeselectAll: "Deselect All",
  pdfPageExtractorSelectedPages: "{count} of {total} pages selected",
  pdfPageExtractorRangeLabel: "Or specify custom page ranges:",
  pdfPageExtractorRangePlaceholder: "e.g. 1-3, 5, 7-9",
  pdfPageExtractorRangeHelp: "Comma-separated page numbers or ranges (e.g. 1-3, 5)",
  pdfPageExtractorApplyRange: "Apply Range",
  pdfPageExtractorButton: "Extract Selected Pages",
  pdfPageExtractorProcessing: "Extracting pages...",
  pdfPageExtractorSuccess: "Successfully extracted {count} pages and downloaded your new PDF!",
  pdfPageExtractorErrorSelect: "Please select at least one page to extract.",
  pdfPageExtractorErrorInvalidRange: "Invalid range format.",
  pdfPageExtractorErrorCorrupt: "Could not load PDF. The file may be corrupted or protected.",

  // 4. PdfPasswordProtector
  pdfProtectorTitle: "Protect PDF with Password",
  pdfProtectorDesc: "Lock confidential documents with secure browser-side encryption.",
  pdfProtectorDragDrop: "Click or drag & drop PDF file",
  pdfProtectorHelp: "Upload a PDF to apply password security and restrict access.",
  pdfProtectorPasswordLabel: "Set Open Password",
  pdfProtectorPasswordPlaceholder: "Enter secure password...",
  pdfProtectorConfirmLabel: "Confirm Open Password",
  pdfProtectorConfirmPlaceholder: "Re-enter password...",
  pdfProtectorPermissionsLabel: "Restrict Permissions",
  pdfProtectorAllowPrinting: "Allow Printing",
  pdfProtectorAllowCopying: "Allow Copying Content",
  pdfProtectorAllowModifying: "Allow Modifications",
  pdfProtectorButton: "Encrypt & Download PDF",
  pdfProtectorProcessing: "Encrypting document with password...",
  pdfProtectorSuccess: "PDF encrypted and downloaded! Password protection is active.",
  pdfProtectorErrorMismatch: "Passwords do not match. Please verify both fields.",
  pdfProtectorErrorEmpty: "Please provide an open password.",
  pdfProtectorErrorLength: "Password must be at least 4 characters long.",

  // 5. PdfSplitter
  pdfSplitterTitle: "Split PDF Pages",
  pdfSplitterDesc: "Extract custom pages or split entire documents into 1-page PDF files instantly.",
  pdfSplitterDragDrop: "Click or drag & drop PDF file",
  pdfSplitterHelp: "Upload a PDF to split pages into separate files.",
  pdfSplitterExtractAll: "Extract All Pages Individually",
  pdfSplitterExtractAllDesc: "Download every single page of this document as an individual 1-page PDF file.",
  pdfSplitterCustomRanges: "Custom Page Ranges",
  pdfSplitterCustomRangesDesc: "Specify pages or chunks (e.g. '1-3, 5, 8') to compile into a single target PDF.",
  pdfSplitterDefineLabel: "Define Target Pages or Intervals",
  pdfSplitterDefinePlaceholder: "e.g., 1-3, 5, 7-10",
  pdfSplitterDefineHelp: "Separate values with commas. Pages must not exceed total (1 to {count}).",
  pdfSplitterDownloadAllBtn: "Download All Pages Individually",
  pdfSplitterDownloadCustomBtn: "Extract & Download Selected Range",
  pdfSplitterExtracting: "Extracting and compiling pages...",
  pdfSplitterSuccessAll: "All {count} individual pages have been split and exported successfully!",
  pdfSplitterSuccessLimit: "First 15 pages have been separated and downloaded individually!",
  pdfSplitterSuccessCustom: "Pages [{range}] successfully extracted and downloaded!",
  pdfSplitterErrorRange: "Range parsing failed. Use formats like '1-3, 5' or '1, 3, 5'.",
  pdfSplitterErrorCorrupt: "Could not load PDF. The file may be corrupted or protected.",

  // 6. PdfUnlockTool
  pdfUnlockTitle: "Unlock PDF Document",
  pdfUnlockDesc: "Remove passwords and printing/copying restrictions from secured documents offline.",
  pdfUnlockDragDrop: "Click or drag & drop locked PDF",
  pdfUnlockHelp: "Upload password-protected PDF files to remove restrictions locally.",
  pdfUnlockNoRestrictions: "This PDF has no password restrictions! You can proceed or save it directly.",
  pdfUnlockPasswordLabel: "Enter Open Password (If Locked)",
  pdfUnlockPasswordPlaceholder: "Enter password...",
  pdfUnlockPasswordHelp: "If your PDF has copy/print limits or an open password, entering it decrypts the file.",
  pdfUnlockButton: "Unlock & Save Document",
  pdfUnlockProcessing: "Unlocking restrictions...",
  pdfUnlockSuccess: "Restrictions removed successfully! Unlocked PDF downloaded.",
  pdfUnlockError: "Incorrect password or invalid key. Please verify credentials and try again.",
  pdfUnlockErrorLoad: "Could not load PDF document.",

  // 7. RobotsTxt
  robotsTxtTitle: "Robots.txt Generator",
  robotsTxtDesc: "Create search-engine optimized robots.txt directives with easy offline presets.",
  robotsTxtPresetsTitle: "Apply Quick Presets",
  robotsTxtPresetAllowAll: "Allow All Crawlers",
  robotsTxtPresetBlockAll: "Block All Crawlers",
  robotsTxtPresetWordpress: "WordPress Standard Rules",
  robotsTxtPresetJoomla: "Joomla Standard Rules",
  robotsTxtSuccessAllowAll: "'Allow All' crawler permissions configured.",
  robotsTxtSuccessBlockAll: "'Block All' crawl restrictions configured successfully.",
  robotsTxtSuccessWordpress: "Standard WordPress robots.txt structure loaded.",
  robotsTxtSuccessJoomla: "Standard Joomla robots.txt structure loaded.",
  robotsTxtDesignerTitle: "Directive Designer",
  robotsTxtUserAgentLabel: "Target Search Bot (User-Agent)",
  robotsTxtUserAgentAll: "* (All Search Engines)",
  robotsTxtDisallowLabel: "Disallowed Path (Disallow)",
  robotsTxtDisallowPlaceholder: "e.g. /wp-admin/ or /private",
  robotsTxtAllowLabel: "Allowed Path (Allow)",
  robotsTxtAllowPlaceholder: "e.g. /wp-admin/admin-ajax.php",
  robotsTxtAddDirective: "Add Crawl Directive",
  robotsTxtSitemapLabel: "XML Sitemap URL",
  robotsTxtSitemapPlaceholder: "e.g. https://example.com/sitemap.xml",
  robotsTxtCrawlDelayLabel: "Crawl Delay (Seconds)",
  robotsTxtCrawlDelayPlaceholder: "None (recommended for Google)",
  robotsTxtLiveOutput: "Live robots.txt Output",
  robotsTxtClearQueue: "Clear List",
  robotsTxtCopyFile: "Copy File",
  robotsTxtDownloadFile: "Download robots.txt File",
  robotsTxtErrorUserAgent: "Please specify a User-Agent block.",
  robotsTxtErrorPath: "Configure at least one Allow or Disallow path parameter.",
  robotsTxtSuccessAdd: "Custom crawl directive added successfully.",

  // 8. XmlSitemap
  xmlSitemapTitle: "XML Sitemap Generator",
  xmlSitemapDesc: "Build search-engine compliant sitemaps with priorities, dates, and scan frequencies.",
  xmlSitemapConsoleTitle: "URL Ingestion Console",
  xmlSitemapSwitchBulk: "Switch to bulk entry",
  xmlSitemapSwitchSingle: "Switch to single entry",
  xmlSitemapTargetUrl: "Target Page URL",
  xmlSitemapFrequency: "Change Frequency",
  xmlSitemapFreqAlways: "Always",
  xmlSitemapFreqHourly: "Hourly",
  xmlSitemapFreqDaily: "Daily",
  xmlSitemapFreqWeekly: "Weekly",
  xmlSitemapFreqMonthly: "Monthly",
  xmlSitemapFreqYearly: "Yearly",
  xmlSitemapFreqNever: "Never",
  xmlSitemapPriority: "Priority Score",
  xmlSitemapPriorityHighest: "1.0 (Highest)",
  xmlSitemapPriorityHigh: "0.8 (High)",
  xmlSitemapPriorityDefault: "0.5 (Default)",
  xmlSitemapPriorityLowest: "0.1 (Lowest)",
  xmlSitemapLastMod: "Last Modified Date",
  xmlSitemapBulkLabel: "Bulk Pasted URLs (One per line)",
  xmlSitemapBulkButton: "Process & Ingest Bulk URLs ({count} lines)",
  xmlSitemapQueueTitle: "URL Queue",
  xmlSitemapClearAll: "Clear All",
  xmlSitemapEmptyQueue: "Your URL queue list is empty.",
  xmlSitemapOutputTitle: "Generated Structured XML Code",
  xmlSitemapCopyCode: "Copy Code",
  xmlSitemapDownloadBtn: "Download sitemap.xml File",
  xmlSitemapErrorEmpty: "Please type or paste a valid URL address.",
  xmlSitemapErrorInvalid: "The entered link is not a valid URL format.",
  xmlSitemapSuccessSingle: "URL successfully added to your XML sitemap roster.",
  xmlSitemapErrorNoValidBulk: "No valid URLs found within pasted lines.",
  xmlSitemapSuccessBulk: "{count} links parsed and added successfully.",

  // 9. CanonicalGenerator
  canonicalTitle: "Canonical URL Generator",
  canonicalDesc: "Generate uniform canonical URL tags, strip duplicate search parameters, and build redirection rules.",
  canonicalPanelTitle: "Normalization Panel",
  canonicalRawUrlLabel: "Primary Raw URL",
  canonicalForceHttps: "Force Secure Protocol (HTTPS)",
  canonicalStripParams: "Strip All Query Parameters (?utm, session)",
  canonicalForceLowercase: "Force Lowercase URL Paths",
  canonicalWwwLabel: "WWW Prefix Alignment",
  canonicalWwwKeep: "Preserve original style",
  canonicalWwwAdd: "Force www. (www.domain.com)",
  canonicalWwwRemove: "Strip www. (domain.com)",
  canonicalSlashLabel: "Trailing Slash Rule (/)",
  canonicalSlashKeep: "Preserve original style",
  canonicalSlashAdd: "Force trailing slash (e.g. /page/)",
  canonicalSlashRemove: "Strip trailing slash (e.g. /page)",
  canonicalStandardUrl: "Standardized Canonical URL",
  canonicalPlaceholder: "Type a URL to start...",
  canonicalHtmlTagTitle: "HTML Header Tag <link rel='canonical'>",
  canonicalCopyTag: "Copy HTML Tag",
  canonicalCopiedTag: "Tag Copied!",
  canonicalHtaccessTitle: "Apache Redirection Rule (.htaccess)",
  canonicalCopyHtaccess: "Copy .htaccess Rule",
  canonicalCopiedHtaccess: ".htaccess Copied!",
  canonicalHtaccessPlaceholder: "# Input valid URL above to compile server configuration rules",

  // 10. HreflangGenerator
  hreflangTitle: "Hreflang Tag Generator",
  hreflangDesc: "Generate compliant hreflang HTML metadata or XML sitemap tags for global audiences.",
  hreflangConsoleTitle: "Alternative Mapping Console",
  hreflangTargetUrl: "Target Alternative URL",
  hreflangLanguageCode: "Language Code",
  hreflangRegionCountry: "Region / Country",
  hreflangAddButton: "Add Language Link",
  hreflangMappedList: "Mapped Paths",
  hreflangClearAll: "Clear All",
  hreflangEmptyList: "No alternative paths mapped yet.",
  hreflangExportsTitle: "Compiled Export Artifacts",
  hreflangFormatHtml: "HTML <head> Code",
  hreflangFormatSitemap: "Tag for Sitemap",
  hreflangCopyCode: "Copy Code",
  hreflangInfoTitle: "When to use x-default:",
  hreflangInfoDesc: "Use `x-default` to declare your global fallback page. This tells Google which page to serve when a user's language does not match any other options.",
  hreflangErrorInvalid: "Please verify that the input path is a valid URL format.",

  // 11. MetaTag
  metaTagTitle: "SEO Meta Tag Generator",
  metaTagDesc: "Configure baseline SEO, Open Graph, and Twitter card tags with live visual preview.",
  metaTagStandardTitle: "Standard SEO Tags",
  metaTagWebsiteTitle: "Website Title",
  metaTagMetaDescription: "Meta Description",
  metaTagRobotsIndex: "Robots Indexing",
  metaTagRobotsFollow: "Follow Links",
  metaTagOptionIndex: "Index (Recommended)",
  metaTagOptionNoindex: "Noindex",
  metaTagOptionFollow: "Follow (Recommended)",
  metaTagOptionNofollow: "Nofollow",
  metaTagKeywords: "Keywords",
  metaTagAuthorName: "Author Name",
  metaTagOgTitle: "Facebook & Open Graph",
  metaTagOgUrl: "Open Graph URL",
  metaTagOgCustomTitle: "Custom OG Title",
  metaTagOgImage: "OG Banner Image URL",
  metaTagOgType: "OG Page Type",
  metaTagOgCustomDesc: "Custom OG Description",
  metaTagTypeWebsite: "Website",
  metaTagTypeArticle: "Article",
  metaTagTypeBook: "Book",
  metaTagTypeProfile: "Profile",
  metaTagTwitterTitle: "Twitter / X Parameters",
  metaTagTwitterCard: "Twitter Card Type",
  metaTagCardLarge: "Summary Large Image",
  metaTagCardSummary: "Summary Card",
  metaTagTwitterCreator: "Creator Handle (@handle)",
  metaTagVisualSearch: "Search Engine Results Visual Sample",
  metaTagSocialPreview: "Social Sharing Preview Card",
  metaTagSimulatedCard: "Simulated Card",
  metaTagBannerPreview: "Banner Image Preview",
  metaTagTabAll: "all",
  metaTagTabStandard: "standard",
  metaTagTabOg: "open graph",
  metaTagTabTwitter: "twitter",
  metaTagCopyCode: "Copy Code",
};

export const BATCH6_PDF_SEO_TRANSLATIONS: Record<LanguageCode, Batch6PdfSeoUiTranslations> = {
  en: BATCH6_PDF_SEO_EN,
  es: BATCH6_PDF_SEO_PART1.es,
  pt: BATCH6_PDF_SEO_PART1.pt,
  de: BATCH6_PDF_SEO_PART1.de,
  fr: BATCH6_PDF_SEO_PART1.fr,
  it: BATCH6_PDF_SEO_PART2.it,
  id: BATCH6_PDF_SEO_PART2.id,
  ru: BATCH6_PDF_SEO_PART2.ru,
  ja: BATCH6_PDF_SEO_PART2.ja,
  nl: BATCH6_PDF_SEO_PART3.nl,
  pl: BATCH6_PDF_SEO_PART3.pl,
  tr: BATCH6_PDF_SEO_PART3.tr,
  vi: BATCH6_PDF_SEO_PART4.vi,
  ko: BATCH6_PDF_SEO_PART4.ko,
  ar: BATCH6_PDF_SEO_PART4.ar,
};

export function getBatch6PdfSeoUiTranslations(lang: LanguageCode): Batch6PdfSeoUiTranslations {
  return BATCH6_PDF_SEO_TRANSLATIONS[lang] || BATCH6_PDF_SEO_EN;
}

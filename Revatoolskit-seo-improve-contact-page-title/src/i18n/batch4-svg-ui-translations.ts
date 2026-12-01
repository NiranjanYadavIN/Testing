import { LanguageCode } from "./config";
import { BATCH4_SVG_PART1 } from "./batch4-svg/batch4-svg-part1";
import { BATCH4_SVG_PART2 } from "./batch4-svg/batch4-svg-part2";
import { BATCH4_SVG_PART3 } from "./batch4-svg/batch4-svg-part3";
import { BATCH4_SVG_PART4 } from "./batch4-svg/batch4-svg-part4";

export interface Batch4SvgUiTranslations {
  // SvgColorEditor
  colorEditorTitle: string;
  colorEditorDesc: string;
  detectedColors: string;
  noColorsDetected: string;
  replaceColor: string;
  originalColor: string;
  newColor: string;
  applyColorChanges: string;
  resetColors: string;
  colorReplacements: string;

  // SvgDimensionExtractor
  dimensionExtractorTitle: string;
  dimensionExtractorDesc: string;
  viewBoxGeometry: string;
  widthAttribute: string;
  heightAttribute: string;
  aspectRatio: string;
  autoFixViewBox: string;
  makeResponsive: string;
  dimensionAudit: string;
  hasViewBox: string;
  missingViewBox: string;
  fixedDimensions: string;
  fluidDimensions: string;

  // SvgMetadataViewer
  metadataViewerTitle: string;
  metadataViewerDesc: string;
  svgTitle: string;
  svgDescription: string;
  titlePlaceholder: string;
  descPlaceholder: string;
  applyMetadata: string;
  elementTree: string;
  totalElements: string;
  pathElements: string;
  groupElements: string;
  shapeElements: string;
  textElements: string;

  // SvgPathViewer
  pathViewerTitle: string;
  pathViewerDesc: string;
  totalPaths: string;
  isolatedPath: string;
  viewAllPaths: string;
  isolate: string;
  pathCommands: string;
  copyPathData: string;
  copyPathElement: string;
  noPathsFound: string;

  // SvgSpriteGenerator
  spriteGeneratorTitle: string;
  spriteGeneratorDesc: string;
  iconList: string;
  addIcon: string;
  iconName: string;
  iconSvgCode: string;
  generateSprite: string;
  generatedSpriteOutput: string;
  howToUseSprite: string;
  removeIcon: string;
  clearAllIcons: string;
  symbolsCount: string;

  // SvgToDataUri
  svgToDataUriTitle: string;
  svgToDataUriDesc: string;
  base64DataUri: string;
  utf8DataUri: string;
  cssBackgroundUrl: string;
  reactJsxComponent: string;
  htmlImgTag: string;
  copyFormat: string;
  copiedFormat: string;

  // DataUriToSvg
  dataUriToSvgTitle: string;
  dataUriToSvgDesc: string;
  encodedUriPayload: string;
  pasteBase64UriPlaceholder: string;
  decodedXmlMarkupOutput: string;
  copyCode: string;
  downloadSvg: string;
  decodedXmlWillRender: string;
  symbolRenderPreview: string;
  awaitingValidDecoded: string;

  // SvgViewer
  svgViewerTitle: string;
  svgViewerDesc: string;
  rawSvgInput: string;
  uploadSvg: string;
  pasteRawXmlPlaceholder: string;
  preset: string;
  liveStageBoard: string;
  gridL: string;
  gridD: string;
  carbon: string;
  noActiveNodes: string;
  zoomLevelAdjustment: string;
  autoFitWidth: string;
  originalSize: string;
  viewBox: string;
  directPaths: string;

  // Shared / Studio
  sourceXml: string;
  copied: string;
  clear: string;
  nodes: string;
  paths: string;
  size: string;
  download: string;
  sampleVectors: string;
  canvasMagnification: string;
  syntaxError: string;
}

export const BATCH4_SVG_EN: Batch4SvgUiTranslations = {
  // SvgColorEditor
  colorEditorTitle: "Multi-layer SVG Color Palette Editor",
  colorEditorDesc: "Inspect, isolate, and replace specific color layers across complex vector illustrations in real time.",
  detectedColors: "Detected Color Layers",
  noColorsDetected: "No extractable fill or stroke color properties found in this SVG.",
  replaceColor: "Replace Color",
  originalColor: "Original",
  newColor: "New Color",
  applyColorChanges: "Apply Color Changes",
  resetColors: "Reset Colors",
  colorReplacements: "Active Replacements",

  // SvgDimensionExtractor
  dimensionExtractorTitle: "SVG Dimension & ViewBox Extractor",
  dimensionExtractorDesc: "Inspect viewBox geometry, fix static pixel measurements, and generate responsive boundary coordinates.",
  viewBoxGeometry: "ViewBox Geometry",
  widthAttribute: "Width Attribute",
  heightAttribute: "Height Attribute",
  aspectRatio: "Aspect Ratio",
  autoFixViewBox: "Auto-Generate ViewBox",
  makeResponsive: "Make Responsive (100% Fluid)",
  dimensionAudit: "Dimension Audit",
  hasViewBox: "Has ViewBox",
  missingViewBox: "Missing ViewBox",
  fixedDimensions: "Fixed Pixel Dimensions",
  fluidDimensions: "Fluid Responsive Dimensions",

  // SvgMetadataViewer
  metadataViewerTitle: "SVG Tree & Metadata Inspector",
  metadataViewerDesc: "Audit nested tag layers and inject SEO-optimized Title and Description metadata nodes inside your SVG code.",
  svgTitle: "SVG Title",
  svgDescription: "SVG Description",
  titlePlaceholder: "Enter title for accessibility and SEO...",
  descPlaceholder: "Enter detailed vector description...",
  applyMetadata: "Save Metadata to SVG",
  elementTree: "DOM Tag Breakdown",
  totalElements: "Total Tag Nodes",
  pathElements: "Path Elements",
  groupElements: "Group (<g>) Tags",
  shapeElements: "Geometric Shapes",
  textElements: "Text Tags",

  // SvgPathViewer
  pathViewerTitle: "SVG Path Node & Command Visualizer",
  pathViewerDesc: "Inspect individual path commands, isolate vector trajectories, and copy clean single-path definitions.",
  totalPaths: "Total Paths",
  isolatedPath: "Isolated Path",
  viewAllPaths: "View All Paths",
  isolate: "Isolate",
  pathCommands: "Commands Breakdown",
  copyPathData: "Copy Path 'd' Data",
  copyPathElement: "Copy Full <path>",
  noPathsFound: "No <path> tags found in the provided SVG markup.",

  // SvgSpriteGenerator
  spriteGeneratorTitle: "SVG Multi-Icon Sprite Generator",
  spriteGeneratorDesc: "Bundle multiple independent SVG icons into a single Symbol sprite sheet to drastically reduce HTTP requests.",
  iconList: "Sprite Icons List",
  addIcon: "Add New Icon",
  iconName: "Symbol ID / Icon Name",
  iconSvgCode: "SVG Markup",
  generateSprite: "Generate Sprite Sheet",
  generatedSpriteOutput: "Generated <svg> Sprite Sheet",
  howToUseSprite: "HTML Usage Example",
  removeIcon: "Remove Icon",
  clearAllIcons: "Clear All Icons",
  symbolsCount: "Packaged Symbols",

  // SvgToDataUri
  svgToDataUriTitle: "SVG to Data URI & Base64 Converter",
  svgToDataUriDesc: "Convert raw vector graphics into CSS url(), base64 strings, UTF-8 encoded formats, or React JSX components.",
  base64DataUri: "Base64 Data URI",
  utf8DataUri: "UTF-8 / URL-Encoded Data URI",
  cssBackgroundUrl: "CSS Background-Image",
  reactJsxComponent: "React JSX Snippet",
  htmlImgTag: "HTML <img> Tag",
  copyFormat: "Copy",
  copiedFormat: "Copied!",

  // DataUriToSvg
  dataUriToSvgTitle: "Data URI to SVG Decoder",
  dataUriToSvgDesc: "Translate compressed Base64 vectors, URL-encoded properties, CSS background gradients, or embedded assets back into clean XML tags.",
  encodedUriPayload: "Encoded URI / Base64 Payload",
  pasteBase64UriPlaceholder: "Paste base64 URI or CSS url('data:image/svg+xml...') here...",
  decodedXmlMarkupOutput: "Decoded XML Markup Output",
  copyCode: "Copy Code",
  downloadSvg: "Download SVG",
  decodedXmlWillRender: "Decoded XML will render here...",
  symbolRenderPreview: "Symbol Render Preview",
  awaitingValidDecoded: "Awaiting valid decoded coordinate feeds",

  // SvgViewer
  svgViewerTitle: "Interactive HD Canvas Vector Viewer",
  svgViewerDesc: "Inspect, diagnose, and preview vector layers in high precision on highly configurable sandbox boards.",
  rawSvgInput: "Raw SVG Input",
  uploadSvg: "Upload SVG",
  pasteRawXmlPlaceholder: "Paste your raw XML code mapping here...",
  preset: "Preset",
  liveStageBoard: "Live Stage Board",
  gridL: "Grid L",
  gridD: "Grid D",
  carbon: "Carbon",
  noActiveNodes: "No active nodes to preview or coordinates error.",
  zoomLevelAdjustment: "Zoom Level Adjustment:",
  autoFitWidth: "Auto Fit Width boundary (Percent fluid)",
  originalSize: "Original Size",
  viewBox: "ViewBox",
  directPaths: "Direct Paths",

  // Shared / Studio
  sourceXml: "Source XML",
  copied: "Copied!",
  clear: "Clear",
  nodes: "Nodes",
  paths: "Paths",
  size: "Size",
  download: "Download",
  sampleVectors: "Sample Vectors:",
  canvasMagnification: "Canvas Zoom Magnification:",
  syntaxError: "Cannot display vector preview due to syntax errors."
};

export const BATCH4_SVG_UI_TRANSLATIONS: Record<LanguageCode, Batch4SvgUiTranslations> = {
  en: BATCH4_SVG_EN,
  es: BATCH4_SVG_PART1.es,
  pt: BATCH4_SVG_PART1.pt,
  de: BATCH4_SVG_PART1.de,
  fr: BATCH4_SVG_PART1.fr,
  it: BATCH4_SVG_PART2.it,
  id: BATCH4_SVG_PART2.id,
  ru: BATCH4_SVG_PART2.ru,
  ja: BATCH4_SVG_PART2.ja,
  nl: BATCH4_SVG_PART3.nl,
  pl: BATCH4_SVG_PART3.pl,
  tr: BATCH4_SVG_PART3.tr,
  vi: BATCH4_SVG_PART4.vi,
  ko: BATCH4_SVG_PART4.ko,
  ar: BATCH4_SVG_PART4.ar,
};

export function getBatch4SvgUiTranslations(lang: LanguageCode | string): Batch4SvgUiTranslations {
  return BATCH4_SVG_UI_TRANSLATIONS[lang as LanguageCode] || BATCH4_SVG_EN;
}

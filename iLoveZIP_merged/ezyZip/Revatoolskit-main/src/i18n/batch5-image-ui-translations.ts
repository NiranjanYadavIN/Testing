import { LanguageCode } from "./config";
import { BATCH5_IMAGE_PART1 } from "./batch5-image/batch5-image-part1";
import { BATCH5_IMAGE_PART2 } from "./batch5-image/batch5-image-part2";
import { BATCH5_IMAGE_PART3 } from "./batch5-image/batch5-image-part3";
import { BATCH5_IMAGE_PART4 } from "./batch5-image/batch5-image-part4";

export interface Batch5ImageUiTranslations {
  // High Priority ImageWatermark Additions
  specificationDeck?: string;
  textClaims?: string;
  imageLogo?: string;
  stampClaimText?: string;
  colorHex?: string;
  font?: string;
  modernSans?: string;
  classicSerif?: string;
  techMono?: string;
  sizeRatio?: string;
  uploadLogo?: string;
  logoScale?: string;
  logoRotation?: string;
  logoOpacity?: string;
  coordinatePreset?: string;
  topLeft?: string;
  topRight?: string;
  center?: string;
  bottomLeft?: string;
  bottomRight?: string;
  tiledRepeat?: string;
  customDragCoordinates?: string;
  saveFormat?: string;
  qualityRatio?: string;
  stampingApplied?: string;
  stampingInProgress?: string;
  stampAllWatermarks?: string;
  batchExportImages?: string;

  // Common Image keys
  uploadImage: string;
  dragDropImage: string;
  dragDropOrClick: string;
  selectFile: string;
  selectFiles: string;
  supportsFormats: string;
  downloadImage: string;
  downloadResult: string;
  downloadAll: string;
  clear: string;
  reset: string;
  processing: string;
  converting: string;
  original: string;
  preview: string;
  width: string;
  height: string;
  dimensions: string;
  fileSize: string;
  quality: string;
  format: string;
  copied: string;
  copyCode: string;
  copyBase64: string;
  aspectRatio: string;
  lockAspectRatio: string;
  brightness: string;
  contrast: string;
  errorInvalidImage: string;

  // 1. Base64ToImage
  base64ToImageTitle: string;
  base64ToImageDesc: string;
  pasteBase64Placeholder: string;
  pasteBase64Label: string;
  pasteClipboard: string;
  clearArea: string;
  visualLiveRender: string;
  imageAssetParameters: string;
  renderedDimension: string;
  outputMimeType: string;
  computedFileSize: string;
  inputType: string;
  rawPayload: string;
  standardDataUri: string;
  downloadImageFile: string;
  errorInvalidBase64: string;
  errorRenderBase64: string;
  successExtractedImage: string;

  // 2. BlurImage
  blurImageTitle: string;
  blurImageDesc: string;
  blurRadius: string;
  previewMode: string;
  modeAfter: string;
  modeSideBySide: string;
  modeSplitSlider: string;
  downloadBlurredImage: string;
  cssBackdropFilter: string;
  copyCss: string;
  sourceImageAsset: string;
  removeAsset: string;
  sharp: string;
  heavy: string;
  toneAdjustments: string;
  pngLossless: string;
  jpegCompressed: string;
  webpModern: string;
  show: string;
  hide: string;
  cssBackdropHelp: string;
  noPreviewAvailable: string;
  uploadToConfigureBlur: string;
  renderingBlur: string;
  blurred: string;
  errorSelectValidImage: string;
  errorReadImage: string;
  errorGenerateBlurred: string;
  errorLoadImage: string;

  // 3. ExifRemover
  exifRemoverTitle: string;
  exifRemoverDesc: string;
  dirtyOriginal: string;
  cleanResult: string;
  sanitizedStatus: string;
  stripSuccessful: string;
  cleansingExif: string;
  downloadSanitized: string;
  sanitizeAnother: string;

  // 4. ImageConverter
  imageConverterTitle: string;
  imageConverterDesc: string;
  targetFormat: string;
  convertAll: string;
  backgroundColor: string;

  // 5. ImageCropper
  imageCropperTitle: string;
  imageCropperDesc: string;
  cropArea: string;
  applyCrop: string;
  aspectFree: string;
  aspectSquare: string;
  aspectLandscape: string;
  aspectStandard: string;
  aspectPortrait: string;
  cropPreview: string;

  // 6. ImageMetadataViewer
  metadataViewerTitle: string;
  metadataViewerDesc: string;
  dominantColor: string;
  avgBrightness: string;
  colorDepth: string;
  lastModified: string;
  visualMetrics: string;

  // 7. ImageResizer
  imageResizerTitle: string;
  imageResizerDesc: string;
  resizeBy: string;
  pixels: string;
  percentage: string;
  resizeImages: string;
  resizeScale: string;

  // 8. ImageToBase64
  imageToBase64Title: string;
  imageToBase64Desc: string;
  dataUriFormat: string;
  cssBgFormat: string;
  htmlImgFormat: string;
  copyDataUri: string;
  copyCssBg: string;
  copyHtmlTag: string;

  // 9. ImageToPdf
  imageToPdfTitle: string;
  imageToPdfDesc: string;
  pageSize: string;
  orientation: string;
  portrait: string;
  landscape: string;
  margins: string;
  marginNone: string;
  marginSmall: string;
  marginLarge: string;
  generatePdf: string;
  downloadPdf: string;
  moveUp: string;
  moveDown: string;
  addMoreImages: string;

  // 10. ImageVectorizer
  vectorizerTitle: string;
  vectorizerDesc: string;
  colorCount: string;
  traceFilter: string;
  vectorizeButton: string;
  downloadSvg: string;
  svgPathsCount: string;

  // 11. ImageWatermark
  watermarkTitle: string;
  watermarkDesc: string;
  watermarkType: string;
  textWatermark: string;
  imageWatermark: string;
  watermarkTextLabel: string;
  opacity: string;
  rotation: string;
  placement: string;
  applyWatermark: string;
  downloadWatermarked: string;

  // 12. InvertImageColor
  invertColorTitle: string;
  invertColorDesc: string;
  invertAmount: string;
  invertMode: string;
  fullRgb: string;
  redChannel: string;
  greenChannel: string;
  blueChannel: string;
  luminanceInvert: string;
  downloadInverted: string;

  // 13. JpgToPng
  jpgToPngTitle: string;
  jpgToPngDesc: string;
  convertJpgToPng: string;

  // 14. PngToJpg
  pngToJpgTitle: string;
  pngToJpgDesc: string;
  convertPngToJpg: string;
  flattenTransparency: string;

  // 15. WebpConverter
  webpConverterTitle: string;
  webpConverterDesc: string;
  compressionQuality: string;
  convertToWebp: string;
  savings: string;
}

export const BATCH5_IMAGE_EN: Batch5ImageUiTranslations = {
  // Common Image keys
  uploadImage: "Upload Image",
  dragDropImage: "Drag & drop your image here",
  dragDropOrClick: "Drag & drop image or browse files",
  selectFile: "Select File",
  selectFiles: "Select Files",
  supportsFormats: "Supports PNG, JPG, WebP, GIF, SVG",
  downloadImage: "Download Image",
  downloadResult: "Download Result",
  downloadAll: "Download All",
  clear: "Clear",
  reset: "Reset",
  processing: "Processing...",
  converting: "Converting...",
  original: "Original",
  preview: "Preview",
  width: "Width",
  height: "Height",
  dimensions: "Dimensions",
  fileSize: "File Size",
  quality: "Quality",
  format: "Format",
  copied: "Copied!",
  copyCode: "Copy Code",
  copyBase64: "Copy Base64",
  aspectRatio: "Aspect Ratio",
  lockAspectRatio: "Lock Aspect Ratio",
  brightness: "Brightness",
  contrast: "Contrast",
  errorInvalidImage: "Please upload a valid image file.",

  // 1. Base64ToImage
  base64ToImageTitle: "Base64 to Image",
  base64ToImageDesc: "Decode base64 hashes or structured data URIs into standard photographic outputs locally.",
  pasteBase64Placeholder: "Paste Base64 or Data URI string here (e.g. data:image/png;base64,...)...",
  pasteBase64Label: "Paste Base64 Code Content",
  pasteClipboard: "Paste Clipboard",
  clearArea: "Clear Area",
  visualLiveRender: "Visual Live Render",
  imageAssetParameters: "Image Asset Parameters",
  renderedDimension: "Rendered Dimension",
  outputMimeType: "Output MIME Type",
  computedFileSize: "Computed File Size",
  inputType: "Input Type",
  rawPayload: "Raw payload (automatically wrapped)",
  standardDataUri: "Standard data URI",
  downloadImageFile: "Download Image File",
  errorInvalidBase64: "The input content does not appear to be a valid Base64 string. Please verify there are no invalid symbols.",
  errorRenderBase64: "Failed to render visual image from Base64 source.",
  successExtractedImage: "Extracted image successfully. Ready for local saving.",

  // 2. BlurImage
  blurImageTitle: "Blur Image",
  blurImageDesc: "Apply smooth Gaussian blur, adjust contrast, and preview frosted glass effects.",
  blurRadius: "Blur Radius",
  previewMode: "Preview Mode",
  modeAfter: "After Only",
  modeSideBySide: "Side by Side",
  modeSplitSlider: "Split Slider",
  downloadBlurredImage: "Download Blurred Image",
  cssBackdropFilter: "CSS Backdrop Filter",
  copyCss: "Copy CSS",
  sourceImageAsset: "Source Image Asset",
  removeAsset: "Remove asset",
  sharp: "Sharp",
  heavy: "Heavy",
  toneAdjustments: "Tone Adjustments (Optional)",
  pngLossless: "PNG (Lossless)",
  jpegCompressed: "JPEG (Compressed)",
  webpModern: "WebP (Modern)",
  show: "Show",
  hide: "Hide",
  cssBackdropHelp: "Copy this Backdrop-Filter CSS properties block to build frosted glass elements using your current blur level.",
  noPreviewAvailable: "No preview available",
  uploadToConfigureBlur: "Upload an image in the left panel to configure blur overlays dynamically.",
  renderingBlur: "Rendering Blur...",
  blurred: "Blurred",
  errorSelectValidImage: "Please select a valid image file (JPEG, PNG, WebP, SVG, etc.).",
  errorReadImage: "Failed to read image file.",
  errorGenerateBlurred: "Failed to generate blurred image file.",
  errorLoadImage: "Failed to load image asset.",

  // 3. ExifRemover
  exifRemoverTitle: "EXIF Metadata Remover",
  exifRemoverDesc: "Strip geolocation GPS, camera hardware tags, and private EXIF data from photos.",
  dirtyOriginal: "Original (with EXIF)",
  cleanResult: "Clean Result (No EXIF)",
  sanitizedStatus: "Sanitized Files Status",
  stripSuccessful: "Stripping operations successful - 100% EXIF Cleaned",
  cleansingExif: "Cleansing EXIF...",
  downloadSanitized: "Download Sanitized Image",
  sanitizeAnother: "Sanitize Another Image",

  // 4. ImageConverter
  imageConverterTitle: "Multi-Format Image Converter",
  imageConverterDesc: "Convert images in batch between PNG, JPG, WebP, and BMP with quality settings.",
  targetFormat: "Target Format",
  convertAll: "Convert All Images",
  backgroundColor: "Background Color (Flatten Transparency)",

  // 5. ImageCropper
  imageCropperTitle: "Image Cropper",
  imageCropperDesc: "Crop photos to exact proportions (1:1, 16:9, 4:3, 9:16) or custom free selection.",
  cropArea: "Crop Selection",
  applyCrop: "Crop Image",
  aspectFree: "Free Crop",
  aspectSquare: "1:1 Square",
  aspectLandscape: "16:9 Landscape",
  aspectStandard: "4:3 Standard",
  aspectPortrait: "9:16 Portrait",
  cropPreview: "Crop Preview",

  // 6. ImageMetadataViewer
  metadataViewerTitle: "Image Metadata & Color Inspector",
  metadataViewerDesc: "Inspect file info, color depth, average brightness, and dominant color palette.",
  dominantColor: "Dominant Color",
  avgBrightness: "Average Brightness",
  colorDepth: "Color Depth",
  lastModified: "Last Modified",
  visualMetrics: "Visual Analysis",

  // 7. ImageResizer
  imageResizerTitle: "Image Resizer",
  imageResizerDesc: "Resize pictures by exact pixel dimensions or relative percentage scale.",
  resizeBy: "Resize By",
  pixels: "Pixels",
  percentage: "Percentage",
  resizeImages: "Resize Images",
  resizeScale: "Scale Factor",

  // 8. ImageToBase64
  imageToBase64Title: "Image to Base64",
  imageToBase64Desc: "Encode photos into raw Base64 string, CSS background, or HTML image element.",
  dataUriFormat: "Data URI Format",
  cssBgFormat: "CSS Background URL",
  htmlImgFormat: "HTML <img> Tag",
  copyDataUri: "Copy Data URI",
  copyCssBg: "Copy CSS URL",
  copyHtmlTag: "Copy HTML Tag",

  // 9. ImageToPdf
  imageToPdfTitle: "Image to PDF Converter",
  imageToPdfDesc: "Combine multiple images into a professional, printable PDF document.",
  pageSize: "Page Size",
  orientation: "Orientation",
  portrait: "Portrait",
  landscape: "Landscape",
  margins: "Margins",
  marginNone: "No Margin",
  marginSmall: "Small Margin",
  marginLarge: "Large Margin",
  generatePdf: "Generate PDF Document",
  downloadPdf: "Download PDF",
  moveUp: "Move Up",
  moveDown: "Move Down",
  addMoreImages: "Add More Images",

  // 10. ImageVectorizer
  vectorizerTitle: "Raster to SVG Vectorizer",
  vectorizerDesc: "Convert bitmap pixels and silhouettes into scalable SVG vector paths.",
  colorCount: "Number of Colors / Layers",
  traceFilter: "Path Smoothness",
  vectorizeButton: "Trace Vector SVG",
  downloadSvg: "Download SVG",
  svgPathsCount: "Generated Paths",

  // 11. ImageWatermark
  watermarkTitle: "Image Watermark Studio",
  watermarkDesc: "Protect your imagery with text stamps, copyright notices, or logo overlays.",
  watermarkType: "Watermark Type",
  textWatermark: "Text Watermark",
  imageWatermark: "Logo / Image Overlay",
  watermarkTextLabel: "Watermark Text",
  opacity: "Opacity",
  rotation: "Rotation Angle",
  placement: "Placement Position",
  applyWatermark: "Apply Watermark",
  downloadWatermarked: "Download Watermarked Image",

  // 12. InvertImageColor
  invertColorTitle: "Invert Image Colors",
  invertColorDesc: "Invert RGB channels, create photo negatives, or reverse color spectrums.",
  invertAmount: "Inversion Strength",
  invertMode: "Inversion Channel Mode",
  fullRgb: "Full RGB Negative",
  redChannel: "Red Invert",
  greenChannel: "Green Invert",
  blueChannel: "Blue Invert",
  luminanceInvert: "Luminance Only",
  downloadInverted: "Download Inverted Image",

  // 13. JpgToPng
  jpgToPngTitle: "JPG to PNG Converter",
  jpgToPngDesc: "Convert compressed JPEG images to lossless PNG with optional resizing.",
  convertJpgToPng: "Convert to PNG",

  // 14. PngToJpg
  pngToJpgTitle: "PNG to JPG Converter",
  pngToJpgDesc: "Convert PNG files with transparent backgrounds to high-quality JPG.",
  convertPngToJpg: "Convert to JPG",
  flattenTransparency: "Transparency Fill Color",

  // 15. WebpConverter
  webpConverterTitle: "WebP Image Converter",
  webpConverterDesc: "Convert pictures to lightweight WebP format for fast web page loading.",
  compressionQuality: "Compression Quality",
  convertToWebp: "Convert to WebP",
  savings: "Saved Size",
};

export const BATCH5_IMAGE_TRANSLATIONS: Record<LanguageCode, Batch5ImageUiTranslations> = {
  en: BATCH5_IMAGE_EN,
  es: BATCH5_IMAGE_PART1.es,
  pt: BATCH5_IMAGE_PART1.pt,
  de: BATCH5_IMAGE_PART1.de,
  fr: BATCH5_IMAGE_PART1.fr,
  it: BATCH5_IMAGE_PART2.it,
  id: BATCH5_IMAGE_PART2.id,
  ru: BATCH5_IMAGE_PART2.ru,
  ja: BATCH5_IMAGE_PART2.ja,
  nl: BATCH5_IMAGE_PART3.nl,
  pl: BATCH5_IMAGE_PART3.pl,
  tr: BATCH5_IMAGE_PART3.tr,
  vi: BATCH5_IMAGE_PART4.vi,
  ko: BATCH5_IMAGE_PART4.ko,
  ar: BATCH5_IMAGE_PART4.ar,
};

export function getBatch5ImageUiTranslations(lang: LanguageCode): Batch5ImageUiTranslations {
  return BATCH5_IMAGE_TRANSLATIONS[lang] || BATCH5_IMAGE_EN;
}

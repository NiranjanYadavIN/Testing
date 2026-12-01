"use client";

import React, { Component, ReactNode, lazy, Suspense } from "react";
import { Sliders, RefreshCw, AlertTriangle } from "lucide-react";

// ==========================================
// 125+ Lazy-Loaded High Performance Tool Components
// ==========================================
const HtmlToPdf = lazy(() => import("../tools/HtmlToPdf"));
const JsonFormatter = lazy(() => import("../tools/JsonFormatter"));
const JsonValidator = lazy(() => import("../tools/JsonValidator"));
const HtmlFormatter = lazy(() => import("../tools/HtmlFormatter"));
const CssFormatter = lazy(() => import("../tools/CssFormatter"));
const JsMinifier = lazy(() => import("../tools/JsMinifier"));
const Base64Encoder = lazy(() => import("../tools/Base64Encoder"));
const Base64Decoder = lazy(() => import("../tools/Base64Decoder"));
const UrlEncoderDecoder = lazy(() => import("../tools/UrlEncoderDecoder"));
const Md5HashGenerator = lazy(() => import("../tools/Md5HashGenerator"));
const ShaHashGenerator = lazy(() => import("../tools/ShaHashGenerator"));
const UuidGenerator = lazy(() => import("../tools/UuidGenerator"));
const GradientGenerator = lazy(() => import("../tools/GradientGenerator"));
const ColorConverter = lazy(() => import("../tools/ColorConverter"));
const AgeCalculator = lazy(() => import("../tools/AgeCalculator"));
const BmiCalculator = lazy(() => import("../tools/BmiCalculator"));
const EmiCalculator = lazy(() => import("../tools/EmiCalculator"));
const SipCalculator = lazy(() => import("../tools/SipCalculator"));
const PercentageCalculator = lazy(() => import("../tools/PercentageCalculator"));
const DiscountCalculator = lazy(() => import("../tools/DiscountCalculator"));
const GstCalculator = lazy(() => import("../tools/GstCalculator"));
const MarginMarkupCalculator = lazy(() => import("../tools/MarginMarkupCalculator"));
const DateDifferenceCalculator = lazy(() => import("../tools/DateDifferenceCalculator"));
const CgpaCalculator = lazy(() => import("../tools/CgpaCalculator"));
const InstagramFontGenerator = lazy(() => import("../tools/InstagramFontGenerator"));
const WhatsAppLinkGenerator = lazy(() => import("../tools/WhatsAppLinkGenerator"));
const YouTubeTimestamp = lazy(() => import("../tools/YouTubeTimestamp"));
const TweetMaker = lazy(() => import("../tools/TweetMaker"));
const UtmBuilder = lazy(() => import("../tools/UtmBuilder"));
const SvgOptimizer = lazy(() => import("../tools/SvgOptimizer"));
const SvgViewer = lazy(() => import("../tools/SvgViewer"));
const SvgPathViewer = lazy(() => import("../tools/SvgPathViewer"));
const SvgColorEditor = lazy(() => import("../tools/SvgColorEditor"));
const SvgSpriteGenerator = lazy(() => import("../tools/SvgSpriteGenerator"));
const SvgToDataUri = lazy(() => import("../tools/SvgToDataUri"));
const DataUriToSvg = lazy(() => import("../tools/DataUriToSvg"));
const SvgDimensionExtractor = lazy(() => import("../tools/SvgDimensionExtractor"));
const SvgMetadataViewer = lazy(() => import("../tools/SvgMetadataViewer"));
const ImageCompressor = lazy(() => import("../tools/ImageCompressor"));
const ImageMetadataViewer = lazy(() => import("../tools/ImageMetadataViewer"));
const ExifRemover = lazy(() => import("../tools/ExifRemover"));
const WebpConverter = lazy(() => import("../tools/WebpConverter"));
const ImageCropper = lazy(() => import("../tools/ImageCropper"));
const ColorContrastChecker = lazy(() => import("../tools/ColorContrastChecker"));
const ColorPaletteGenerator = lazy(() => import("../tools/ColorPaletteGenerator"));
const CsvToJson = lazy(() => import("../tools/CsvToJson"));
const JsonToCsv = lazy(() => import("../tools/JsonToCsv"));
const CsvColumnExtractor = lazy(() => import("../tools/CsvColumnExtractor"));
const MarkdownPreviewer = lazy(() => import("../tools/MarkdownPreviewer"));
const MarkdownToHtml = lazy(() => import("../tools/MarkdownToHtml"));
const HtmlToMarkdown = lazy(() => import("../tools/HtmlToMarkdown"));
const CssClampGenerator = lazy(() => import("../tools/CssClampGenerator"));
const OpenGraphPreview = lazy(() => import("../tools/OpenGraphPreview"));
const GlassmorphismGenerator = lazy(() => import("../tools/GlassmorphismGenerator"));
const NeumorphismGenerator = lazy(() => import("../tools/NeumorphismGenerator"));
const CssGridPlayground = lazy(() => import("../tools/CssGridPlayground"));
const FlexboxPlayground = lazy(() => import("../tools/FlexboxPlayground"));
const CssGradientGenerator = lazy(() => import("../tools/CssGradientGenerator"));
const BoxShadowGenerator = lazy(() => import("../tools/BoxShadowGenerator"));
const WordCharacterCounter = lazy(() => import("../tools/WordCharacterCounter"));
const CaseConverter = lazy(() => import("../tools/CaseConverter"));
const FindAndReplace = lazy(() => import("../tools/FindAndReplace"));
const ReverseTextGenerator = lazy(() => import("../tools/ReverseTextGenerator"));
const TextToBinary = lazy(() => import("../tools/TextToBinary"));
const BinaryToText = lazy(() => import("../tools/BinaryToText"));
const MorseCodeTranslator = lazy(() => import("../tools/MorseCodeTranslator"));
const ZalgoTextGenerator = lazy(() => import("../tools/ZalgoTextGenerator"));
const PdfMerger = lazy(() => import("../tools/PdfMerger"));
const PdfSplitter = lazy(() => import("../tools/PdfSplitter"));
const PdfCompressor = lazy(() => import("../tools/PdfCompressor"));
const PdfUnlockTool = lazy(() => import("../tools/PdfUnlockTool"));
const PdfPasswordProtector = lazy(() => import("../tools/PdfPasswordProtector"));
const PdfPageExtractor = lazy(() => import("../tools/PdfPageExtractor"));
const ImageToPdf = lazy(() => import("../tools/ImageToPdf"));
const JpgToPng = lazy(() => import("../tools/JpgToPng"));
const PngToJpg = lazy(() => import("../tools/PngToJpg"));
const ImageResizer = lazy(() => import("../tools/ImageResizer"));
const ImageWatermark = lazy(() => import("../tools/ImageWatermark"));
const ImageConverter = lazy(() => import("../tools/ImageConverter"));
const Base64ToImage = lazy(() => import("../tools/Base64ToImage"));
const ImageToBase64 = lazy(() => import("../tools/ImageToBase64"));
const XmlSitemap = lazy(() => import("../tools/XmlSitemap"));
const RobotsTxt = lazy(() => import("../tools/RobotsTxt"));
const MetaTag = lazy(() => import("../tools/MetaTag"));
const MetaTagAnalyzer = lazy(() => import("../tools/MetaTagAnalyzer"));
const KeywordDensity = lazy(() => import("../tools/KeywordDensity"));
const CanonicalGenerator = lazy(() => import("../tools/CanonicalGenerator"));
const HreflangGenerator = lazy(() => import("../tools/HreflangGenerator"));
const JwtDecoder = lazy(() => import("../tools/JwtDecoder"));
const JwtGenerator = lazy(() => import("../tools/JwtGenerator"));
const RegexTester = lazy(() => import("../tools/RegexTester"));
const EpochConverter = lazy(() => import("../tools/EpochConverter"));
const SqlFormatter = lazy(() => import("../tools/SqlFormatter"));
const XmlFormatter = lazy(() => import("../tools/XmlFormatter"));
const YamlFormatter = lazy(() => import("../tools/YamlFormatter"));
const YamlJsonConverter = lazy(() => import("../tools/YamlJsonConverter"));
const JsonCompare = lazy(() => import("../tools/JsonCompare"));
const DiffChecker = lazy(() => import("../tools/DiffChecker"));
const LoanCalculator = lazy(() => import("../tools/LoanCalculator"));
const CompoundInterestCalculator = lazy(() => import("../tools/CompoundInterestCalculator"));
const CurrencyConverter = lazy(() => import("../tools/CurrencyConverter"));
const ScientificCalculator = lazy(() => import("../tools/ScientificCalculator"));
const ProfitLossCalculator = lazy(() => import("../tools/ProfitLossCalculator"));
const FuelCostCalculator = lazy(() => import("../tools/FuelCostCalculator"));
const UnitConverter = lazy(() => import("../tools/UnitConverter"));
const TimeCalculator = lazy(() => import("../tools/TimeCalculator"));
const WifiQrGenerator = lazy(() => import("../tools/WifiQrGenerator"));
const VcardQrGenerator = lazy(() => import("../tools/VcardQrGenerator"));
const TextToSlugGenerator = lazy(() => import("../tools/TextToSlugGenerator"));
const JsonToExcelConverter = lazy(() => import("../tools/JsonToExcelConverter"));
const CurlToFetchConverter = lazy(() => import("../tools/CurlToFetchConverter"));
const WordsToTimeCalculator = lazy(() => import("../tools/WordsToTimeCalculator"));
const TextLineCounter = lazy(() => import("../tools/TextLineCounter"));
const TextToFile = lazy(() => import("../tools/TextToFile"));
const BlurImage = lazy(() => import("../tools/BlurImage"));
const InvertImageColor = lazy(() => import("../tools/InvertImageColor"));
const ListRandomizer = lazy(() => import("../tools/ListRandomizer"));
const ImageVectorizer = lazy(() => import("../tools/ImageVectorizer"));
const UnityCpmCalculator = lazy(() => import("../tools/UnityCpmCalculator"));
const MonetagCpmCalculator = lazy(() => import("../tools/MonetagCpmCalculator"));
const AdsterraCpmCalculator = lazy(() => import("../tools/AdsterraCpmCalculator"));
const ArpdauCalculator = lazy(() => import("../tools/ArpdauCalculator"));
const FirebasePricingCalculator = lazy(() => import("../tools/FirebasePricingCalculator"));
const SvgVectorStudio = lazy(() => import("../tools/SvgVectorStudio"));
const MonetizationCalculator = lazy(() => import("../tools/MonetizationCalculator"));
const EtsyFeeCalculator = lazy(() => import("../tools/EtsyFeeCalculator"));
const CssClipPathGenerator = lazy(() => import("../tools/CssClipPathGenerator"));
const CssTriangleGenerator = lazy(() => import("../tools/CssTriangleGenerator"));
const GithubZipUploader = lazy(() => import("../tools/GithubZipUploader"));
const Exchange1031Calculator = lazy(() => import("../tools/1031ExchangeCalculator"));

// Robust Error Boundary for Workspace Crash Prevention
interface ErrorBoundaryProps {
  children: ReactNode;
  toolId: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class ToolErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error?.message || "Unknown error" };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(`[Tool Error in ${this.props.toolId}]:`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-white rounded-2xl border border-red-200/80 shadow-lg p-8 text-center max-w-2xl mx-auto my-8">
          <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold font-display text-slate-900 mb-2">
            Tool Encountered a Temporary Issue
          </h3>
          <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
            A client-side initialization event occurred. You can reload this tool workspace instantly.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-slate-950 font-bold text-sm shadow-md transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reload Workspace</span>
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Semantic, Accessible Workspace Loading Fallback
function ToolSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 md:p-10" aria-busy="true" aria-live="polite">
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-12 h-12 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-center shrink-0">
          <div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
        </div>
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-slate-200 rounded w-1/3 animate-pulse" />
          <div className="h-3 bg-slate-100 rounded w-1/2 animate-pulse" />
        </div>
      </div>
      <div className="space-y-4">
        <div className="h-28 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-xs text-slate-400 font-mono">
          Interactive Browser Workspace
        </div>
        <div className="flex space-x-3">
          <div className="h-9 bg-slate-200 rounded-xl w-28 animate-pulse" />
          <div className="h-9 bg-slate-100 rounded-xl w-24 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function ToolRenderer({ toolId }: { toolId: string }) {
  const renderTool = () => {
    switch (toolId) {
      case "html-to-pdf":
        return <HtmlToPdf />;
      case "json-formatter":
        return <JsonFormatter />;
      case "json-validator":
        return <JsonValidator />;
      case "html-formatter":
        return <HtmlFormatter />;
      case "css-formatter":
        return <CssFormatter />;
      case "js-minifier":
        return <JsMinifier />;
      case "base64-encoder":
        return <Base64Encoder />;
      case "base64-decoder":
        return <Base64Decoder />;
      case "url-encoder-decoder":
        return <UrlEncoderDecoder />;
      case "md5-generator":
        return <Md5HashGenerator />;
      case "sha-generator":
        return <ShaHashGenerator />;
      case "uuid-generator":
        return <UuidGenerator />;
      case "gradient-generator":
        return <GradientGenerator />;
      case "color-converter":
        return <ColorConverter />;
      case "age-calculator":
        return <AgeCalculator />;
      case "bmi-calculator":
        return <BmiCalculator />;
      case "emi-calculator":
        return <EmiCalculator />;
      case "sip-calculator":
        return <SipCalculator />;
      case "percentage-calculator":
        return <PercentageCalculator />;
      case "discount-calculator":
        return <DiscountCalculator />;
      case "gst-calculator":
        return <GstCalculator />;
      case "margin-markup-calculator":
        return <MarginMarkupCalculator />;
      case "date-difference-calculator":
        return <DateDifferenceCalculator />;
      case "cgpa-calculator":
        return <CgpaCalculator />;
      case "instagram-font-generator":
        return <InstagramFontGenerator />;
      case "whatsapp-link-generator":
        return <WhatsAppLinkGenerator />;
      case "youtube-timestamp":
        return <YouTubeTimestamp />;
      case "tweet-maker":
        return <TweetMaker />;
      case "utm-builder":
        return <UtmBuilder />;
      case "svg-optimizer":
        return <SvgOptimizer />;
      case "svg-viewer":
        return <SvgViewer />;
      case "svg-path-viewer":
        return <SvgPathViewer />;
      case "svg-color-editor":
        return <SvgColorEditor />;
      case "svg-sprite-generator":
        return <SvgSpriteGenerator />;
      case "svg-to-data-uri":
        return <SvgToDataUri />;
      case "data-uri-to-svg":
        return <DataUriToSvg />;
      case "svg-dimension-extractor":
        return <SvgDimensionExtractor />;
      case "svg-metadata-viewer":
        return <SvgMetadataViewer />;
      case "image-compressor":
        return <ImageCompressor />;
      case "image-metadata-viewer":
        return <ImageMetadataViewer />;
      case "exif-remover":
        return <ExifRemover />;
      case "webp-converter":
        return <WebpConverter />;
      case "image-cropper":
        return <ImageCropper />;
      case "color-contrast-checker":
        return <ColorContrastChecker />;
      case "color-palette-generator":
        return <ColorPaletteGenerator />;
      case "csv-to-json":
        return <CsvToJson />;
      case "json-to-csv":
        return <JsonToCsv />;
      case "csv-column-extractor":
        return <CsvColumnExtractor />;
      case "markdown-previewer":
        return <MarkdownPreviewer />;
      case "markdown-to-html":
        return <MarkdownToHtml />;
      case "html-to-markdown":
        return <HtmlToMarkdown />;
      case "css-clamp-calculator":
        return <CssClampGenerator />;
      case "opengraph-preview":
        return <OpenGraphPreview />;
      case "glassmorphism-generator":
        return <GlassmorphismGenerator />;
      case "neumorphism-generator":
        return <NeumorphismGenerator />;
      case "css-grid-playground":
        return <CssGridPlayground />;
      case "flexbox-playground":
        return <FlexboxPlayground />;
      case "css-gradient-generator":
        return <CssGradientGenerator />;
      case "box-shadow-generator":
        return <BoxShadowGenerator />;
      case "word-character-counter":
        return <WordCharacterCounter />;
      case "case-converter":
        return <CaseConverter />;
      case "find-replace":
        return <FindAndReplace />;
      case "reverse-text":
        return <ReverseTextGenerator />;
      case "text-to-file":
      case "text-file-creator":
        return <TextToFile />;
      case "text-to-binary":
        return <TextToBinary />;
      case "binary-to-text":
        return <BinaryToText />;
      case "morse-translator":
        return <MorseCodeTranslator />;
      case "zalgo-generator":
        return <ZalgoTextGenerator />;
      case "pdf-merger":
        return <PdfMerger />;
      case "pdf-splitter":
        return <PdfSplitter />;
      case "pdf-compressor":
        return <PdfCompressor />;
      case "pdf-unlock-tool":
        return <PdfUnlockTool />;
      case "pdf-password-protector":
        return <PdfPasswordProtector />;
      case "pdf-page-extractor":
        return <PdfPageExtractor />;
      case "image-to-pdf":
        return <ImageToPdf />;
      case "jpg-to-png":
        return <JpgToPng />;
      case "png-to-jpg":
        return <PngToJpg />;
      case "image-resizer":
        return <ImageResizer />;
      case "image-watermark":
        return <ImageWatermark />;
      case "image-converter":
        return <ImageConverter />;
      case "base64-to-image":
        return <Base64ToImage />;
      case "image-to-base64":
        return <ImageToBase64 />;
      case "xml-sitemap":
        return <XmlSitemap />;
      case "robots-txt":
        return <RobotsTxt />;
      case "meta-tag":
        return <MetaTag />;
      case "meta-analyzer":
        return <MetaTagAnalyzer />;
      case "keyword-density":
        return <KeywordDensity />;
      case "canonical-generator":
        return <CanonicalGenerator />;
      case "hreflang-generator":
        return <HreflangGenerator />;
      case "jwt-decoder":
        return <JwtDecoder />;
      case "jwt-generator":
        return <JwtGenerator />;
      case "regex-tester":
        return <RegexTester />;
      case "epoch-converter":
        return <EpochConverter />;
      case "sql-formatter":
        return <SqlFormatter />;
      case "xml-formatter":
        return <XmlFormatter />;
      case "yaml-formatter":
        return <YamlFormatter />;
      case "yaml-json-converter":
        return <YamlJsonConverter />;
      case "json-compare":
        return <JsonCompare />;
      case "diff-checker":
        return <DiffChecker />;
      case "loan-calculator":
        return <LoanCalculator />;
      case "compound-interest-calculator":
        return <CompoundInterestCalculator />;
      case "currency-converter":
        return <CurrencyConverter />;
      case "scientific-calculator":
        return <ScientificCalculator />;
      case "profit-loss-calculator":
        return <ProfitLossCalculator />;
      case "fuel-cost-calculator":
        return <FuelCostCalculator />;
      case "unit-converter":
        return <UnitConverter />;
      case "time-calculator":
        return <TimeCalculator />;
      case "wifi-qr-generator":
        return <WifiQrGenerator />;
      case "vcard-qr-generator":
        return <VcardQrGenerator />;
      case "text-to-slug-generator":
        return <TextToSlugGenerator />;
      case "json-to-excel-converter":
        return <JsonToExcelConverter />;
      case "curl-to-fetch-converter":
        return <CurlToFetchConverter />;
      case "words-to-time-calculator":
        return <WordsToTimeCalculator />;
      case "text-line-counter":
        return <TextLineCounter />;
      case "blur-image":
        return <BlurImage />;
      case "invert-image-color":
        return <InvertImageColor />;
      case "list-randomizer":
        return <ListRandomizer />;
      case "image-to-vectorization":
        return <ImageVectorizer />;
      case "unity-cpm-calculator":
        return <UnityCpmCalculator />;
      case "monetag-cpm-calculator":
        return <MonetagCpmCalculator />;
      case "adsterra-cpm-calculator":
        return <AdsterraCpmCalculator />;
      case "arpdau-calculator":
        return <ArpdauCalculator />;
      case "firebase-pricing-calculator":
        return <FirebasePricingCalculator />;
      case "svg-vector-studio":
        return <SvgVectorStudio />;
      case "monetization-calculator":
        return <MonetizationCalculator />;
      case "etsy-fee-calculator":
        return <EtsyFeeCalculator />;
      case "css-clip-path-generator":
      case "css-clip-path":
        return <CssClipPathGenerator />;
      case "css-triangle-generator":
      case "css-triangle":
        return <CssTriangleGenerator />;
      case "github-zip-uploader":
      case "zip-to-github":
      case "zip2git":
        return <GithubZipUploader />;
      case "1031-exchange-calculator":
      case "1031-exchange":
        return <Exchange1031Calculator />;
      default:
        return (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8 text-center">
            <Sliders className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">Tool Workspace</h3>
            <p className="text-slate-500 text-sm mt-1">
              Select any tool from the navigation or directory to begin.
            </p>
          </div>
        );
    }
  };

  const [isClient, setIsClient] = React.useState(false);
  React.useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <ToolErrorBoundary key={toolId} toolId={toolId}>
      {isClient ? (
        <Suspense fallback={<ToolSkeleton />}>
          {renderTool()}
        </Suspense>
      ) : (
        renderTool()
      )}
    </ToolErrorBoundary>
  );
}

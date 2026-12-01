import React, { useState, useRef, useEffect } from "react";
import { 
  Upload, 
  X, 
  Check, 
  Download, 
  Image as ImageIcon, 
  Sliders, 
  Maximize2, 
  Copy, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Eye, 
  Layers 
} from "lucide-react";
import { useI18n } from "../i18n/context";

interface ImageAsset {
  id: string;
  name: string;
  size: number;
  dataUrl: string;
  originalWidth: number;
  originalHeight: number;
  blurredDataUrl: string | null;
  status: "idle" | "processing" | "success" | "error";
  error?: string;
}

export default function BlurImage() {
  const { batch5Image } = useI18n();
  const [image, setImage] = useState<ImageAsset | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  // Custom states for blurring
  const [blurRadius, setBlurRadius] = useState<number>(15); // 0px to 80px
  const [outputFormat, setOutputFormat] = useState<"png" | "jpeg" | "webp">("png");
  const [quality, setQuality] = useState<number>(90); // 10 to 100
  const [brightness, setBrightness] = useState<number>(100); // 50% to 150%
  const [contrast, setContrast] = useState<number>(100); // 50% to 150%
  const [previewMode, setPreviewMode] = useState<"after" | "side-by-side" | "split-slider">("split-slider");
  const [copiedCss, setCopiedCss] = useState(false);
  const [isCssSnippetOpen, setIsCssSnippetOpen] = useState(false);

  // Split-slider mouse control
  const [sliderPosition, setSliderPosition] = useState<number>(50); // 0% to 100%
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const isDraggingSlider = useRef<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getImageDimensions = (dataUrl: string): Promise<{ width: number; height: number }> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
      };
      img.onerror = () => {
        resolve({ width: 0, height: 0 });
      };
      img.src = dataUrl;
    });
  };

  // Process the image on blur radius or adjustments change
  useEffect(() => {
    if (!image) return;

    const timer = setTimeout(() => {
      applyBlurEffect();
    }, 150); // Debounce blur processing slightly for performance

    return () => clearTimeout(timer);
  }, [image?.dataUrl, blurRadius, brightness, contrast, outputFormat, quality]);

  const applyBlurEffect = () => {
    if (!image) return;
    setIsProcessing(true);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        setIsProcessing(false);
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setIsProcessing(false);
        return;
      }

      // Set canvas dimensions to match the image exactly
      if (!img.naturalWidth || !img.naturalHeight || img.naturalWidth * img.naturalHeight > 20000000) {
        setIsProcessing(false);
        setImage(prev => prev ? { ...prev, status: "error", error: "Image dimensions exceed the 20-megapixel processing limit." } : null);
        return;
      }
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      // Apply filter to canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Construct CSS-like canvas filters
      let filtersStr = `blur(${blurRadius}px)`;
      if (brightness !== 100) {
        filtersStr += ` brightness(${brightness}%)`;
      }
      if (contrast !== 100) {
        filtersStr += ` contrast(${contrast}%)`;
      }
      
      ctx.filter = filtersStr;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      try {
        const mimeType = outputFormat === "png" ? "image/png" : outputFormat === "webp" ? "image/webp" : "image/jpeg";
        const q = outputFormat === "png" ? undefined : quality / 100;
        const blurredDataUrl = canvas.toDataURL(mimeType, q);

        setImage(prev => {
          if (!prev) return null;
          return {
            ...prev,
            blurredDataUrl,
            status: "success"
          };
        });
      } catch (err) {
        console.error("Canvas export failed", err);
        setImage(prev => {
          if (!prev) return null;
          return {
            ...prev,
            status: "error",
            error: batch5Image.errorGenerateBlurred
          };
        });
      }
      setIsProcessing(false);
    };

    img.onerror = () => {
      setIsProcessing(false);
      setImage(prev => {
        if (!prev) return null;
        return {
          ...prev,
          status: "error",
          error: batch5Image.errorLoadImage
        };
      });
    };

    img.src = image.dataUrl;
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    const file = selectedFiles[0];
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setErrorMessage("Please select a JPG/JPEG, PNG or WebP image. SVG and animated formats are not supported.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setErrorMessage("Images must be 20 MB or smaller.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("The image file returned no readable data."));
        reader.onerror = () => reject(new Error("The image file could not be read."));
        reader.onabort = () => reject(new Error("Image file reading was cancelled."));
        reader.readAsDataURL(file);
      });

      const { width, height } = await getImageDimensions(dataUrl);
      if (!width || !height || width * height > 20000000) {
        throw new Error("Image dimensions are invalid or exceed the 20-megapixel limit.");
      }
      const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;

      setImage({
        id: crypto.randomUUID(),
        name: baseName,
        size: file.size,
        dataUrl,
        originalWidth: width,
        originalHeight: height,
        blurredDataUrl: null,
        status: "idle"
      });
    } catch (err) {
      console.error(err);
      setErrorMessage(batch5Image.errorReadImage);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDownload = () => {
    if (!image || !image.blurredDataUrl) return;
    const link = document.createElement("a");
    link.href = image.blurredDataUrl;
    link.download = `${image.name}_blurred_${blurRadius}px.${outputFormat}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearImage = () => {
    setImage(null);
    setErrorMessage(null);
    setBlurRadius(15);
    setBrightness(100);
    setContrast(100);
  };

  // Slider controls logic
  const handleSliderMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleStartDrag = (clientX: number) => {
    isDraggingSlider.current = true;
    handleSliderMove(clientX);
  };

  useEffect(() => {
    const handleMouseUpGlobal = () => {
      isDraggingSlider.current = false;
    };

    const handleMouseMoveGlobal = (e: MouseEvent) => {
      if (isDraggingSlider.current) {
        handleSliderMove(e.clientX);
      }
    };

    const handleTouchMoveGlobal = (e: TouchEvent) => {
      if (isDraggingSlider.current && e.touches.length > 0) {
        handleSliderMove(e.touches[0].clientX);
      }
    };

    window.addEventListener("mouseup", handleMouseUpGlobal);
    window.addEventListener("mousemove", handleMouseMoveGlobal);
    window.addEventListener("touchend", handleMouseUpGlobal);
    window.addEventListener("touchmove", handleTouchMoveGlobal, { passive: true });
    
    return () => {
      window.removeEventListener("mouseup", handleMouseUpGlobal);
      window.removeEventListener("mousemove", handleMouseMoveGlobal);
      window.removeEventListener("touchend", handleMouseUpGlobal);
      window.removeEventListener("touchmove", handleTouchMoveGlobal);
    };
  }, []);

  // Frosted Glass CSS generator helper
  const frostedGlassCss = `.frosted-card {
  backdrop-filter: blur(${blurRadius}px);
  background: rgba(255, 255, 255, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
  border-radius: 12px;
}`;

  const copyCssToClipboard = () => {
    navigator.clipboard.writeText(frostedGlassCss);
    setCopiedCss(true);
    setTimeout(() => setCopiedCss(false), 2000);
  };

  return (
    <div className="space-y-8" id="blur-image-root">
      
      {/* Hidden helper canvas */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Editor Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Controls Column (Left column: span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* File Upload Area or File Overview */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 mb-4">
              <ImageIcon className="w-4 h-4 text-emerald-500" />
              {batch5Image.sourceImageAsset}
            </h3>

            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/30 rounded-xl text-xs text-rose-600 dark:text-rose-400 font-semibold mb-4">
                {errorMessage}
              </div>
            )}

            {!image ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/80 rounded-2xl p-8 text-center cursor-pointer transition bg-slate-50/50 dark:bg-slate-950/20 flex flex-col items-center justify-center space-y-3"
              >
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl">
                  <Upload className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{batch5Image.dragDropImage}</span>
                  <span className="text-[10px] text-slate-400 block mt-1">{batch5Image.supportsFormats}</span>
                </div>
                <button
                  type="button"
                  className="px-3 py-1.5 bg-indigo-600 text-white font-bold text-[10px] rounded-lg shadow-sm hover:bg-indigo-500 transition cursor-pointer"
                >
                  {batch5Image.selectFile}
                </button>
                <input 
                  ref={fileInputRef}
                  type="file" 
                  accept="image/*" 
                  onChange={handleFileChange}
                  className="hidden" 
                />
              </div>
            ) : (
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 flex items-center justify-between">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0 border border-slate-200 dark:border-slate-800">
                    <img 
                      src={image.dataUrl} 
                      alt="Source thumbnail" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block truncate" title={image.name}>
                      {image.name}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                      {image.originalWidth}×{image.originalHeight} px • {formatSize(image.size)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={clearImage}
                  className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition"
                  title={batch5Image.removeAsset}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Interactive Blur Configuration Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 space-y-5">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-indigo-500" />
              {batch5Image.blurImageTitle}
            </h3>

            {/* Slider 1: Blur Radius */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-500 dark:text-slate-400">{batch5Image.blurRadius}</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{blurRadius}px</span>
              </div>
              <input 
                type="range"
                min="0"
                max="80"
                value={blurRadius}
                onChange={(e) => setBlurRadius(parseInt(e.target.value) || 0)}
                className="w-full accent-indigo-600 dark:accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0px ({batch5Image.sharp})</span>
                <span>40px</span>
                <span>80px ({batch5Image.heavy})</span>
              </div>
            </div>

            {/* Accordion / Foldable secondary details (Brightness & Contrast) */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {batch5Image.toneAdjustments}
              </div>
              
              {/* Brightness slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400">{batch5Image.brightness}</span>
                  <span className="font-mono text-slate-600 dark:text-slate-300 font-bold">{brightness}%</span>
                </div>
                <input 
                  type="range"
                  min="50"
                  max="150"
                  value={brightness}
                  onChange={(e) => setBrightness(parseInt(e.target.value) || 100)}
                  className="w-full accent-indigo-600 dark:accent-indigo-500 cursor-pointer"
                />
              </div>

              {/* Contrast slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400">{batch5Image.contrast}</span>
                  <span className="font-mono text-slate-600 dark:text-slate-300 font-bold">{contrast}%</span>
                </div>
                <input 
                  type="range"
                  min="50"
                  max="150"
                  value={contrast}
                  onChange={(e) => setContrast(parseInt(e.target.value) || 100)}
                  className="w-full accent-indigo-600 dark:accent-indigo-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Export options */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block">{batch5Image.format}</label>
                  <select
                    value={outputFormat}
                    onChange={(e: any) => setOutputFormat(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                  >
                    <option value="png">{batch5Image.pngLossless}</option>
                    <option value="jpeg">{batch5Image.jpegCompressed}</option>
                    <option value="webp">{batch5Image.webpModern}</option>
                  </select>
                </div>
                {outputFormat !== "png" && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
                      <span>{batch5Image.quality}</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{quality}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={quality}
                      onChange={(e) => setQuality(parseInt(e.target.value) || 90)}
                      className="w-full accent-indigo-600 dark:accent-indigo-500 cursor-pointer h-8"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              disabled={!image || !image.blurredDataUrl || isProcessing}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-100 dark:disabled:bg-slate-850 disabled:text-slate-400 dark:disabled:text-slate-600 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{batch5Image.downloadBlurredImage}</span>
            </button>
          </div>

          {/* Frosted Glass CSS Snippet Generator */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md overflow-hidden">
            <button
              onClick={() => setIsCssSnippetOpen(!isCssSnippetOpen)}
              className="w-full flex justify-between items-center p-6 text-left hover:bg-slate-50/50 dark:hover:bg-slate-855/50 transition cursor-pointer"
            >
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-500" />
                {batch5Image.cssBackdropFilter}
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase">
                  {isCssSnippetOpen ? batch5Image.hide : batch5Image.show}
                </span>
                {isCssSnippetOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </div>
            </button>
            
            {isCssSnippetOpen && (
              <div className="px-6 pb-6 pt-0 border-t border-slate-100 dark:border-slate-850/60 space-y-4">
                <div className="flex justify-between items-center pt-4">
                  <p className="text-xs text-slate-400 leading-normal max-w-[65%]">
                    {batch5Image.cssBackdropHelp}
                  </p>
                  <button
                    onClick={copyCssToClipboard}
                    className="text-[10px] bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 border border-slate-150 dark:border-slate-800 px-2.5 py-1 rounded font-bold text-slate-600 dark:text-slate-300 transition flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedCss ? batch5Image.copied : batch5Image.copyCss}</span>
                  </button>
                </div>
                <pre className="p-3 bg-slate-950 text-emerald-400 font-mono text-[10px] rounded-xl overflow-x-auto leading-normal">
                  {frostedGlassCss}
                </pre>
              </div>
            )}
          </div>

        </div>

        {/* Viewport/Preview Column (Right column: span 7) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between h-full">
          
          {/* Main Viewport Container */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-6 flex flex-col flex-1">
            
            {/* Viewport Top Header */}
            <div className="flex flex-wrap justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4 mb-4 gap-2">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-indigo-500" />
                {batch5Image.preview}
              </h3>
              
              {/* Controls switcher */}
              <div className="flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-150 dark:border-slate-850">
                <button
                  onClick={() => setPreviewMode("split-slider")}
                  disabled={!image}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg cursor-pointer transition ${previewMode === "split-slider" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
                >
                  {batch5Image.modeSplitSlider}
                </button>
                <button
                  onClick={() => setPreviewMode("after")}
                  disabled={!image}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg cursor-pointer transition ${previewMode === "after" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
                >
                  {batch5Image.modeAfter}
                </button>
                <button
                  onClick={() => setPreviewMode("side-by-side")}
                  disabled={!image}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg cursor-pointer transition ${previewMode === "side-by-side" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
                >
                  {batch5Image.modeSideBySide}
                </button>
              </div>
            </div>

            {/* Simulated Stage canvas rendering view */}
            <div className="flex-1 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-150 dark:border-slate-850 min-h-[380px] flex items-center justify-center p-4 relative overflow-hidden">
              
              {!image ? (
                <div className="text-center p-6 space-y-2">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center mx-auto text-slate-400">
                    <Eye className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{batch5Image.noPreviewAvailable}</span>
                  <span className="text-[10px] text-slate-400 block max-w-xs">{batch5Image.uploadToConfigureBlur}</span>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center max-h-[480px]">
                  
                  {isProcessing && (
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-30 rounded-2xl">
                      <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 px-4 py-2.5 rounded-xl border border-slate-150 dark:border-slate-850 shadow-md">
                        <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{batch5Image.renderingBlur}</span>
                      </div>
                    </div>
                  )}

                  {/* Mode 1: Slider Split */}
                  {previewMode === "split-slider" && (
                    <div 
                      ref={sliderContainerRef}
                      className="relative max-w-full max-h-[450px] select-none cursor-ew-resize overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center"
                      onMouseDown={(e) => handleStartDrag(e.clientX)}
                      onTouchStart={(e) => {
                        if (e.touches.length > 0) {
                          handleStartDrag(e.touches[0].clientX);
                        }
                      }}
                    >
                      {/* After (Blurred) Image Base Layer */}
                      <img 
                        src={image.blurredDataUrl || image.dataUrl} 
                        alt="Blurred state"
                        className="max-w-full max-h-[450px] block select-none pointer-events-none object-contain"
                      />

                      {/* Before (Sharp) Image Clipped Layer */}
                      <img 
                        src={image.dataUrl} 
                        alt="Original state"
                        className="absolute inset-0 w-full h-full object-contain select-none pointer-events-none"
                        style={{ 
                          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                          WebkitClipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
                        }}
                      />

                      {/* Slider Handle Divider line */}
                      <div 
                        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg flex items-center justify-center z-25 pointer-events-none"
                        style={{ left: `${sliderPosition}%` }}
                      >
                        <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center border-2 border-white shadow-md text-xs">
                          <Maximize2 className="w-3.5 h-3.5 rotate-45" />
                        </div>
                      </div>

                    </div>
                  )}

                  {/* Mode 2: Full Blurred after view */}
                  {previewMode === "after" && (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img 
                        src={image.blurredDataUrl || image.dataUrl} 
                        alt="Blurred preview"
                        className="max-w-full max-h-[450px] object-contain rounded-lg shadow-sm"
                      />
                    </div>
                  )}

                  {/* Mode 3: Side By Side layout */}
                  {previewMode === "side-by-side" && (
                    <div className="grid grid-cols-2 gap-3 w-full h-full items-center">
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block text-center">{batch5Image.original}</span>
                        <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-1 bg-white dark:bg-slate-900/50 flex items-center justify-center overflow-hidden">
                          <img src={image.dataUrl} alt="Original thumbnail" className="max-h-[220px] object-contain" />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider block text-center">{batch5Image.blurred}</span>
                        <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-1 bg-white dark:bg-slate-900/50 flex items-center justify-center overflow-hidden">
                          <img src={image.blurredDataUrl || image.dataUrl} alt="Blurred thumbnail" className="max-h-[220px] object-contain" />
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

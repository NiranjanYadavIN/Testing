import React, { useState, useRef, useEffect, useMemo } from "react";
import { Upload, Download, ImageIcon, Sliders, CheckCircle, RefreshCw, AlertCircle } from "lucide-react";
import { useI18n } from "../i18n";

interface CompressionSettings {
  quality: number;
  scale: number;
  format: "image/jpeg" | "image/webp" | "image/png";
}

// Global helper functions placed outside component to prevent recreation on every render
const formatSize = (bytes: number) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export default function ImageCompressor() {
  const { ws } = useI18n();
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>("");
  const [compressedUrl, setCompressedUrl] = useState<string>("");
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [compressedDimensions, setCompressedDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const [settings, setSettings] = useState<CompressionSettings>({
    quality: 0.8,
    scale: 1,
    format: "image/jpeg",
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const compressImage = React.useCallback((img: HTMLImageElement, currentSettings: CompressionSettings) => {
    setIsProcessing(true);
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Unable to create 2D canvas context");
      }

      const targetWidth = Math.round(img.width * currentSettings.scale);
      const targetHeight = Math.round(img.height * currentSettings.scale);
      
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      setCompressedDimensions({ width: targetWidth, height: targetHeight });

      // Draw and scale image
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      // Export using chosen mimeType and quality
      const compressedDataUri = canvas.toDataURL(currentSettings.format, currentSettings.quality);
      setCompressedUrl(compressedDataUri);

      // Estimate compressed size from Base64 Data URL length
      // Base64 is roughly 33% larger than raw data
      const base64Length = compressedDataUri.split(",")[1].length;
      const estimatedSize = Math.round((base64Length * 3) / 4);
      setCompressedSize(estimatedSize);
    } catch (err: any) {
      setError(err?.message || "Failed to compress image");
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const processFile = React.useCallback((file: File) => {
    if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
      setError("Please select a valid image file.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError("Images must be 20 MB or smaller.");
      return;
    }

    setError("");
    setOriginalFile(file);
    setOriginalSize(file.size);
    setCompressedUrl("");
    setCompressedSize(0);
    setOriginalUrl(URL.createObjectURL(file));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Revoke the previous object URL when the selected file changes or the tool unmounts.
  useEffect(() => {
    return () => {
      if (originalUrl) URL.revokeObjectURL(originalUrl);
    };
  }, [originalUrl]);

  // Load the source once per settings change and compress only after validating dimensions.
  useEffect(() => {
    if (!originalUrl) return;
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth * img.naturalHeight > 20000000) {
        setError("Image dimensions exceed the 20-megapixel processing limit.");
        setIsProcessing(false);
        return;
      }
      setDimensions({ width: img.width, height: img.height });
      compressImage(img, settings);
    };
    img.onerror = () => {
      setError("The selected image could not be decoded.");
      setIsProcessing(false);
    };
    img.src = originalUrl;
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [settings, originalUrl, compressImage]);

  const handleDragOver = React.useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = React.useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, [processFile]);

  const triggerFileInput = React.useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const savingsPercentage = useMemo(() => {
    return originalSize > 0 
      ? Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100))
      : 0;
  }, [originalSize, compressedSize]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="image-compressor-app">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start text-red-700" id="error-box">
          <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Main interaction workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column - Settings / Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-indigo-600" />
              {ws.options}
            </h2>

            {/* Quality Slider (only relevant for jpeg/webp) */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">{ws.imageQuality}</label>
                <span className="text-sm font-bold text-indigo-600">{Math.round(settings.quality * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={settings.quality}
                disabled={settings.format === "image/png"}
                onChange={(e) => setSettings({ ...settings, quality: parseFloat(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 disabled:opacity-50"
              />
              {settings.format === "image/png" && (
                <p className="text-xs text-amber-600 mt-1">PNG format uses lossless encoding. Quality compression applies to JPEG/WebP formats.</p>
              )}
            </div>

            {/* Scale Slider */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">{ws.scaleDimensions}</label>
                <span className="text-sm font-bold text-indigo-600">{settings.scale * 100}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={settings.scale}
                onChange={(e) => setSettings({ ...settings, scale: parseFloat(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              {originalFile && (
                <div className="text-xs text-gray-500 mt-1">
                  Resized: {compressedDimensions.width} × {compressedDimensions.height} px
                </div>
              )}
            </div>

            {/* Output Format Select */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">{ws.outputFormat}</label>
              <div className="grid grid-cols-3 gap-2">
                {(["image/jpeg", "image/webp", "image/png"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setSettings({ ...settings, format: fmt })}
                    className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                      settings.format === fmt
                        ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {fmt.split("/")[1].toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Metrics Dashboard */}
            {originalFile && (
              <div className="border-t border-gray-100 pt-6 mt-6 space-y-4">
                <h3 className="text-sm font-semibold text-gray-900">{ws.compressionReport}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="block text-xs text-gray-500 mb-1">{ws.originalSize}</span>
                    <span className="text-sm font-bold text-gray-800">{formatSize(originalSize)}</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="block text-xs text-gray-500 mb-1">{ws.compressedSize}</span>
                    <span className="text-sm font-bold text-gray-800">
                      {isProcessing ? (
                        <RefreshCw className="w-4 h-4 animate-spin text-indigo-600 inline-block" />
                      ) : (
                        formatSize(compressedSize)
                      )}
                    </span>
                  </div>
                </div>

                {savingsPercentage > 0 && (
                  <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <span className="text-xs font-semibold">{ws.secureIsolationTitle}</span>
                    </div>
                    <span className="text-lg font-extrabold text-emerald-700">-{savingsPercentage}%</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right column - Drag drop visual area */}
        <div className="lg:col-span-8">
          {!originalFile ? (
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center hover:border-indigo-400 cursor-pointer transition-all h-[400px] flex flex-col justify-center items-center group shadow-sm"
              id="drop-holder"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{ws.uploadImageFile}</h3>
              <p className="text-sm text-gray-500 max-w-sm mx-auto mb-4">
                {ws.selectOrDragFile}
              </p>
              <span className="text-xs font-semibold bg-gray-100 text-gray-600 py-1.5 px-3 rounded-full uppercase tracking-wider">
                {ws.secureIsolationTitle}
              </span>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Display Comparison views */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Original Graphic */}
                <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-gray-500 uppercase">{ws.originalViewport}</span>
                    <span className="text-xs font-semibold bg-gray-100 py-0.5 px-2 rounded-full text-gray-600">
                      {dimensions.width}x{dimensions.height} px
                    </span>
                  </div>
                  <div className="bg-gray-50 rounded-xl overflow-hidden flex-1 min-h-[250px] flex items-center justify-center p-2 border border-gray-100">
                    <img 
                      src={originalUrl || undefined} 
                      alt="Original draft" 
                      className="max-h-[300px] object-contain rounded-lg shadow-sm"
                    />
                  </div>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-xs text-gray-500">{ws.originalSize}</span>
                    <span className="text-sm font-semibold text-gray-900">{formatSize(originalSize)}</span>
                  </div>
                </div>

                {/* Optimised Result */}
                <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-gray-500 uppercase">{ws.optimizedResult}</span>
                    <span className="text-xs font-semibold bg-indigo-50 py-0.5 px-2 rounded-full text-indigo-700">
                      {compressedDimensions.width}x{compressedDimensions.height} px
                    </span>
                  </div>
                  <div className="bg-gray-50 rounded-xl overflow-hidden flex-1 min-h-[250px] flex items-center justify-center p-2 border border-gray-100">
                    {isProcessing ? (
                      <div className="flex flex-col items-center gap-2">
                        <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                        <span className="text-sm text-gray-500">{ws.processing}</span>
                      </div>
                    ) : (
                      <img 
                        src={compressedUrl || undefined} 
                        alt="Compressed draft" 
                        className="max-h-[300px] object-contain rounded-lg shadow-sm"
                      />
                    )}
                  </div>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-xs text-gray-500">{ws.compressedSize}</span>
                    <span className="text-sm font-bold text-indigo-600">{formatSize(compressedSize)}</span>
                  </div>
                </div>

              </div>

              {/* Action utilities bar */}
              <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setOriginalFile(null);
                    setOriginalUrl("");
                    setCompressedUrl("");
                    setOriginalSize(0);
                    setCompressedSize(0);
                  }}
                  className="w-full sm:w-auto py-2.5 px-5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                >
                  {ws.clear}
                </button>
                {isProcessing || !compressedUrl ? (
                  <button
                    disabled
                    className="w-full sm:w-auto inline-flex items-center justify-center py-2.5 px-6 bg-indigo-400 text-white text-sm font-semibold rounded-xl tracking-wide gap-2 cursor-not-allowed opacity-75"
                  >
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    {ws.processing}
                  </button>
                ) : (
                  <a
                    href={compressedUrl}
                    download={`optimized-image.${settings.format.split("/")[1]}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center py-2.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl tracking-wide gap-2 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    {ws.downloadOptimized}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

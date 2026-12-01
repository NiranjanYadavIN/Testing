import React, { useState, useRef, useEffect } from "react";
import { Upload, Download, RefreshCw, FileImage, Sliders, CheckSquare, Zap } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function WebpConverter() {
  const { batch5Image } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>("");
  const [webpUrl, setWebpUrl] = useState<string>("");
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [webpSize, setWebpSize] = useState<number>(0);
  const [quality, setQuality] = useState<number>(0.65);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
      setError("Please choose a raster image file.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError("Images must be 20 MB or smaller.");
      return;
    }
    setError("");
    setFile(file);
    setOriginalSize(file.size);
    setWebpUrl("");
    setWebpSize(0);
    setOriginalUrl(URL.createObjectURL(file));
  };

  const convertToWebp = (imgUrl: string, currentQuality: number) => {
    setIsProcessing(true);
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth * img.naturalHeight > 40000000) {
          throw new Error("Image dimensions exceed the 40-megapixel processing limit.");
        }
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          throw new Error("Canvas initialisation failed.");
        }

        ctx.drawImage(img, 0, 0);

        // Convert canvas image to WebP
        const convertedDataUri = canvas.toDataURL("image/webp", currentQuality);
        if (!convertedDataUri.startsWith("data:image/webp")) {
          throw new Error("This browser cannot encode WebP images.");
        }
        setWebpUrl(convertedDataUri);

        // Calculate size from Base64 Data URL length
        const base64Length = convertedDataUri.split(",")[1].length;
        const estimatedSize = Math.round((base64Length * 3) / 4);
        setWebpSize(estimatedSize);
      } catch (err: any) {
        setError(err?.message || "Failed to make WebP conversion.");
      } finally {
        setIsProcessing(false);
      }
    };
    img.onerror = () => {
      setError("The selected image could not be decoded.");
      setIsProcessing(false);
    };
    img.src = imgUrl;
  };

  useEffect(() => {
    if (originalUrl) convertToWebp(originalUrl, quality);
  }, [originalUrl, quality]);

  useEffect(() => {
    return () => {
      if (originalUrl) URL.revokeObjectURL(originalUrl);
    };
  }, [originalUrl]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const compressionRatio = originalSize > 0 
    ? Math.max(0, Math.round(((originalSize - webpSize) / originalSize) * 100))
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="webp-converter-app">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg text-red-700">
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Settings / stats column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Sliders className="text-indigo-600 w-5 h-5" />
              {batch5Image.webpConverterTitle}
            </h2>

            {/* Quality Factor */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">{batch5Image.quality}</label>
                <span className="text-sm font-bold text-indigo-600">{Math.round(quality * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="1.0"
                step="0.05"
                value={quality}
                onChange={(e) => setQuality(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <p className="text-xs text-gray-400 mt-2">{batch5Image.webpConverterDesc}</p>
            </div>

            {file && (
              <div className="border-t border-gray-100 pt-6 mt-6 space-y-4">
                <h3 className="text-sm font-semibold text-gray-900">{batch5Image.dimensions}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{batch5Image.original}</span>
                    <span className="font-bold text-gray-800">{formatSize(originalSize)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>WebP</span>
                    <span className="font-bold text-indigo-700">
                      {isProcessing ? batch5Image.processing : formatSize(webpSize)}
                    </span>
                  </div>

                  {compressionRatio > 0 && (
                    <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-center justify-between mt-2 text-emerald-800">
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-emerald-600 animate-bounce" />
                        <span className="text-xs font-semibold">{batch5Image.savings}</span>
                      </div>
                      <span className="text-lg font-extrabold">-{compressionRatio}%</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right workspace area */}
        <div className="lg:col-span-8">
          {!file ? (
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center hover:border-indigo-400 cursor-pointer transition-all h-[360px] flex flex-col justify-center items-center group shadow-sm animate-fade-in"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileImage className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{batch5Image.webpConverterTitle}</h3>
              <p className="text-sm text-gray-500 max-w-sm mx-auto mb-4">
                {batch5Image.webpConverterDesc}
              </p>
              <span className="text-xs font-semibold bg-gray-100 text-gray-600 py-1.5 px-3 rounded-full uppercase tracking-wider">
                {batch5Image.supportsFormats}
              </span>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase">{batch5Image.preview}</span>
                  <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 py-0.5 px-2 rounded-full">
                    WebP
                  </span>
                </div>

                <div className="bg-gray-50 rounded-xl overflow-hidden min-h-[250px] flex items-center justify-center p-3 border border-gray-100">
                  {isProcessing ? (
                    <div className="flex flex-col items-center gap-2">
                      <RefreshCw className="w-6 h-6 animate-spin text-indigo-600" />
                      <span className="text-xs text-gray-500">{batch5Image.processing}</span>
                    </div>
                  ) : (
                    <img 
                      src={webpUrl || undefined} 
                      alt="WebP conversion result" 
                      className="max-h-[300px] object-contain rounded-lg shadow-sm"
                    />
                  )}
                </div>
              </div>

              {/* Action buttons */}
              <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setOriginalUrl("");
                    setWebpUrl("");
                    setOriginalSize(0);
                    setWebpSize(0);
                  }}
                  className="w-full sm:w-auto py-2.5 px-5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  {batch5Image.clear}
                </button>
                {isProcessing || !webpUrl ? (
                  <button
                    disabled
                    className="w-full sm:w-auto inline-flex items-center justify-center py-2.5 px-6 bg-indigo-400 text-white text-sm font-semibold rounded-xl tracking-wide gap-2 cursor-not-allowed opacity-75"
                  >
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    {batch5Image.processing}
                  </button>
                ) : (
                  <a
                    href={webpUrl}
                    download={`${file.name.substring(0, file.name.lastIndexOf(".")) || file.name}.webp`}
                    className="w-full sm:w-auto inline-flex items-center justify-center py-2.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl tracking-wide gap-2 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    {batch5Image.downloadImage}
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

import React, { useState, useRef, useEffect } from "react";
import { Upload, Info, FileText, Image as ImageIcon, Layout, Calendar, AlertTriangle, Eye } from "lucide-react";
import { useI18n } from "../i18n/context";

interface ImageMeta {
  name: string;
  size: number;
  type: string;
  lastModified: string;
  width: number;
  height: number;
  aspectRatio: string;
  colorDepth: string;
  avgBrightness: string;
  dominantColor: string;
}

export default function ImageMetadataViewer() {
  const { batch5Image } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [meta, setMeta] = useState<ImageMeta | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const calculateAspectRatio = (width: number, height: number): string => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const divisor = gcd(width, height);
    return `${width / divisor}:${height / divisor}`;
  };

  const analyzeVisualMetrics = (img: HTMLImageElement): { avgBrightness: string; dominantColor: string } => {
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return { avgBrightness: "Unknown", dominantColor: "Unknown" };

      // Resize visual analysis canvas (highly downscaled to speed up calculations and protect main thread)
      canvas.width = 50;
      canvas.height = 50;
      ctx.drawImage(img, 0, 0, 50, 50);

      const imageData = ctx.getImageData(0, 0, 50, 50);
      const data = imageData.data;

      let rSum = 0, gSum = 0, bSum = 0;
      let count = 0;

      for (let i = 0; i < data.length; i += 4) {
        // Only gather colors from pixels that aren't fully transparent
        if (data[i + 3] > 10) {
          rSum += data[i];
          gSum += data[i + 1];
          bSum += data[i + 2];
          count++;
        }
      }

      if (count === 0) return { avgBrightness: "0 (Transparent)", dominantColor: "Transparent" };

      const rAvg = Math.round(rSum / count);
      const gAvg = Math.round(gSum / count);
      const bAvg = Math.round(bSum / count);

      // Relative luminance formula (Y = 0.299R + 0.587G + 0.114B)
      const luminance = 0.299 * rAvg + 0.587 * gAvg + 0.114 * bAvg;
      const brightnessDesc = luminance > 200 
        ? "Very Light (Reflective)" 
        : luminance > 130 
        ? "Midtone Light" 
        : luminance > 70 
        ? "Midtone Dark" 
        : "Very Dark (Absorbing)";

      const rgbToHex = (r: number, g: number, b: number) => {
        return "#" + [r, g, b].map(x => {
          const hex = x.toString(16);
          return hex.length === 1 ? "0" + hex : hex;
        }).join("");
      };

      const dominantHex = rgbToHex(rAvg, gAvg, bAvg);

      return {
        avgBrightness: `${Math.round((luminance / 255) * 100)}% - ${brightnessDesc}`,
        dominantColor: dominantHex
      };
    } catch {
      return { avgBrightness: "Analysis Failed", dominantColor: "Analysis Failed" };
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
      setError("Please select a raster image file to audit metadata indicators.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError("Images must be 20 MB or smaller.");
      setIsAnalyzing(false);
      return;
    }
    setError("");
    setIsAnalyzing(true);
    setFile(file);

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth * img.naturalHeight > 20000000) {
        setError("Image dimensions exceed the 20-megapixel processing limit.");
        setIsAnalyzing(false);
        setFile(null);
        setPreviewUrl("");
        return;
      }
      const visualAnalysis = analyzeVisualMetrics(img);
      
      const newMeta: ImageMeta = {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: new Date(file.lastModified).toLocaleString(),
        width: img.width,
        height: img.height,
        aspectRatio: calculateAspectRatio(img.width, img.height),
        colorDepth: "24-bit RGB (with custom transparency channels)",
        avgBrightness: visualAnalysis.avgBrightness,
        dominantColor: visualAnalysis.dominantColor,
      };

      setMeta(newMeta);
      setIsAnalyzing(false);
    };
    img.onerror = () => {
      setError("Failed to load image attributes accurately.");
      setIsAnalyzing(false);
    };
    img.src = url;
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="metadata-viewer-app">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start text-red-700">
          <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Drag field or active image preview */}
        <div className="lg:col-span-6 flex flex-col justify-start">
          {!previewUrl ? (
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center hover:border-indigo-400 cursor-pointer transition-all h-[350px] flex flex-col justify-center items-center group shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{batch5Image.uploadImage}</h3>
              <p className="text-sm text-gray-500 max-w-sm mx-auto mb-3">
                {batch5Image.dragDropOrClick}
              </p>
              <span className="text-xs bg-gray-100 text-gray-600 py-1.5 px-3 rounded-full font-semibold uppercase tracking-wider">
                {batch5Image.supportsFormats}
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
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col h-full justify-between gap-4">
              <div className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                <Eye className="w-4 h-4 text-indigo-600" /> {batch5Image.preview}
              </div>
              <div className="bg-gray-50 rounded-xl overflow-hidden min-h-[250px] flex items-center justify-center p-3 border border-gray-100">
                <img 
                  src={previewUrl || undefined} 
                  alt="Audit target preview" 
                  className="max-h-[350px] object-contain rounded-lg shadow-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setPreviewUrl("");
                  setMeta(null);
                }}
                className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                {batch5Image.clear}
              </button>
            </div>
          )}
        </div>

        {/* Right Details Panel */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm min-h-[350px] flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2 border-b border-gray-50 pb-3">
                <Info className="w-5 h-5 text-indigo-600" />
                {batch5Image.visualMetrics}
              </h2>

              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center py-12 gap-3">
                  <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm font-medium text-gray-600">{batch5Image.processing}</span>
                </div>
              ) : meta ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-6" id="metadata-grid">
                  
                  {/* File Metadata */}
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" /> {batch5Image.selectFile}
                    </span>
                    <p className="text-sm font-bold text-gray-800 break-words">{meta.name}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase">{batch5Image.fileSize}</span>
                    <p className="text-sm font-bold text-gray-800">{formatSize(meta.size)}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase">{batch5Image.format}</span>
                    <p className="text-sm font-bold text-gray-800">{meta.type}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {batch5Image.lastModified}
                    </span>
                    <p className="text-sm font-bold text-gray-800">{meta.lastModified}</p>
                  </div>

                  {/* Visual Layout Geometry */}
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase flex items-center gap-1">
                      <Layout className="w-3.5 h-3.5" /> {batch5Image.dimensions}
                    </span>
                    <p className="text-sm font-bold text-indigo-700">{meta.width} × {meta.height} px</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase">{batch5Image.aspectRatio}</span>
                    <p className="text-sm font-bold text-indigo-700">{meta.aspectRatio}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase">{batch5Image.colorDepth}</span>
                    <p className="text-sm font-bold text-gray-800">{meta.colorDepth}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase">{batch5Image.brightness}</span>
                    <p className="text-sm font-bold text-gray-800">{meta.avgBrightness}</p>
                  </div>

                  <div className="space-y-1 md:col-span-2">
                    <span className="text-xs font-semibold text-gray-400 uppercase">{batch5Image.dominantColor}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <div 
                        className="w-6 h-6 rounded-md shadow-inner border border-gray-100" 
                        style={{ backgroundColor: meta.dominantColor }}
                      />
                      <code className="text-sm font-bold bg-gray-50 py-0.5 px-1.5 rounded text-gray-700 border border-gray-100">
                        {meta.dominantColor}
                      </code>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <ImageIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">{batch5Image.selectFile}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

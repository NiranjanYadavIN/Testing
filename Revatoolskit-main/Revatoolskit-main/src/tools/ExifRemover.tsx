import React, { useState, useRef } from "react";
import { ShieldCheck, Upload, Download, Trash2, Camera, EyeOff, CheckCircle, RefreshCw } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function ExifRemover() {
  const { batch5Image } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [cleanedUrl, setCleanedUrl] = useState<string>("");
  const [cleanedSize, setCleanedSize] = useState<number>(0);
  const [isStripping, setIsStripping] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Upload a JPEG, PNG or WebP image.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError("Images must be 20 MB or smaller.");
      return;
    }
    setError("");
    setSuccess(false);
    setFile(file);
    setOriginalSize(file.size);
    setCleanedUrl("");

    setIsStripping(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        try {
          if (img.naturalWidth * img.naturalHeight > 20000000) {
            throw new Error("Image dimensions exceed the 20-megapixel processing limit.");
          }
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            throw new Error("Failed to initialize canvas logic.");
          }

          // Draw the loaded image on canvas. This drops all header/APP1 segments (EXIF metadata, GPS, make/model tags)
          ctx.drawImage(img, 0, 0);

          // Get clean data URI using identical format, default quality
          const extension = file.type || "image/jpeg";
          const dataUri = canvas.toDataURL(extension, 0.95);
          setCleanedUrl(dataUri);

          // Estimate file weight (base64 is ~4/3 larger than raw binary)
          const base64Bytes = dataUri.split(",")[1].length;
          const estimatedBytes = Math.round((base64Bytes * 3) / 4);
          setCleanedSize(estimatedBytes);
          setSuccess(true);
        } catch (err: any) {
          setError(err?.message || "An exception occurred while stripping data.");
        } finally {
          setIsStripping(false);
        }
      };
      img.onerror = () => {
        setError("The selected image could not be decoded.");
        setIsStripping(false);
      };
      img.src = e.target?.result as string;
    };
    reader.onerror = () => {
      setError("The selected image file could not be read.");
      setIsStripping(false);
    };
    reader.onabort = () => {
      setError("Image file reading was cancelled.");
      setIsStripping(false);
    };
    reader.readAsDataURL(file);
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
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="exif-remover-app">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start text-red-700">
          <Trash2 className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <ShieldCheck className="text-indigo-600 w-5 h-5" />
              {batch5Image.exifRemoverTitle}
            </h2>

            <div className="space-y-4">
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex items-start gap-3">
                <EyeOff className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-indigo-800 space-y-1">
                  <p className="font-bold">What is EXIF Data?</p>
                  <p>{batch5Image.exifRemoverDesc}</p>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-800 space-y-1">
                  <p className="font-bold">Client-Side Privacy</p>
                  <p>Our tool redraws your image pixels completely clean on a fresh computer canvas. No EXIF headers, metadata, serial lines, or location coordinate frames are exported.</p>
                </div>
              </div>
            </div>

            {/* Sizes Info */}
            {file && (
              <div className="mt-6 border-t border-gray-50 pt-6 space-y-3">
                <span className="text-xs font-bold text-gray-500 uppercase">{batch5Image.sanitizedStatus}</span>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 text-center">
                    <span className="block text-xs text-gray-400 font-medium">{batch5Image.dirtyOriginal}</span>
                    <span className="text-sm font-bold text-gray-700">{formatSize(originalSize)}</span>
                  </div>
                  <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 text-center">
                    <span className="block text-xs text-emerald-600 font-medium select-none">{batch5Image.cleanResult}</span>
                    <span className="text-sm font-extrabold text-emerald-700">
                      {isStripping ? "..." : formatSize(cleanedSize)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right workspace block */}
        <div className="lg:col-span-7">
          {!file ? (
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center hover:border-indigo-400 cursor-pointer transition-all h-[380px] flex flex-col justify-center items-center group shadow-sm"
              id="exif-dropper"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Camera className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{batch5Image.uploadImage}</h3>
              <p className="text-sm text-gray-500 max-w-sm mx-auto mb-4">
                {batch5Image.dragDropOrClick}
              </p>
              <span className="text-xs font-semibold bg-gray-100 text-gray-600 py-1.5 px-3 rounded-full uppercase tracking-wider">
                {batch5Image.supportsFormats}
              </span>
              <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => e.target.files && processFile(e.target.files[0])}
                accept="image/jpeg,image/png"
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Sanitization Board status view */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-50 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-emerald-500 w-5 h-5 animate-pulse" />
                    <span className="text-sm font-bold text-gray-800">{batch5Image.stripSuccessful}</span>
                  </div>
                  <span className="text-xs text-gray-400">100% Clean</span>
                </div>

                <div className="bg-gray-50 rounded-xl overflow-hidden min-h-[250px] flex items-center justify-center p-3 border border-gray-100">
                  {isStripping ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-xs text-gray-500">{batch5Image.cleansingExif}</span>
                    </div>
                  ) : (
                    <img 
                      src={cleanedUrl || undefined} 
                      alt="Sanitized file preview" 
                      className="max-h-[300px] object-contain rounded-lg shadow-sm"
                    />
                  )}
                </div>
              </div>

              {/* Action buttons bar */}
              <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setCleanedUrl("");
                    setOriginalSize(0);
                    setCleanedSize(0);
                    setSuccess(false);
                  }}
                  className="w-full sm:w-auto py-2.5 px-5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  {batch5Image.sanitizeAnother}
                </button>
                {isStripping || !cleanedUrl ? (
                  <button
                    disabled
                    className="w-full sm:w-auto inline-flex items-center justify-center py-2.5 px-6 bg-indigo-400 text-white text-sm font-semibold rounded-xl tracking-wide gap-2 cursor-not-allowed opacity-75"
                  >
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    {batch5Image.cleansingExif}
                  </button>
                ) : (
                  <a
                    href={cleanedUrl}
                    download={`clean_${file.name}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center py-2.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl tracking-wide gap-2 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    {batch5Image.downloadSanitized}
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

import React, { useState, useRef } from "react";
import { Upload, X, Check, CheckCircle, AlertCircle, Download, RefreshCw, FileImage, Sliders, ArrowRight, Eye, Trash2, Files, Palette, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

interface ConvertedFile {
  id: string;
  name: string;
  originalSize: number;
  originalFormat: string;
  originalDataUrl: string;
  width: number;
  height: number;
  convertedDataUrl: string | null;
  convertedSize: number | null;
  convertedFormat: "png" | "jpeg" | "webp" | "bmp";
  status: "idle" | "converting" | "success" | "error";
  error?: string;
}

export default function ImageConverter() {
  const { lang, batch5Image } = useI18n();
  const imgT = getExtraToolTranslations(lang);
  const [files, setFiles] = useState<ConvertedFile[]>([]);
  const [globalFormat, setGlobalFormat] = useState<"png" | "jpeg" | "webp" | "bmp">("webp");
  const [quality, setQuality] = useState<number>(90);
  const [bgColor, setBgColor] = useState<string>("#ffffff");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  
  const [previewFile, setPreviewFile] = useState<ConvertedFile | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getFormatFromType = (type: string, filename: string): string => {
    if (type) {
      const parts = type.split("/");
      if (parts.length > 1) return parts[1].toUpperCase();
    }
    const ext = filename.split(".").pop();
    return ext ? ext.toUpperCase() : "UNKNOWN";
  };

  const getImageDimensions = (dataUrl: string): Promise<{ width: number; height: number }> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
      img.onerror = () => reject(new Error("The image could not be decoded."));
      img.src = dataUrl;
    });
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    const newFiles: ConvertedFile[] = [];
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      const supportedByExtension = /\.(png|jpe?g|gif|webp|bmp|avif|tiff?)$/i.test(file.name);
      if (!file.type.startsWith("image/") && !supportedByExtension) {
        setErrorMessage("Please upload valid image files only.");
        continue;
      }
      if (file.size > 20 * 1024 * 1024) {
        setErrorMessage(file.name + " exceeds the 20 MB per-image limit.");
        continue;
      }
      const currentBytes = files.reduce((sum, item) => sum + item.originalSize, 0) +
        newFiles.reduce((sum, item) => sum + item.originalSize, 0);
      if (files.length + newFiles.length >= 20 || currentBytes + file.size > 50 * 1024 * 1024) {
        setErrorMessage("You can add up to 20 images and 50 MB in total.");
        break;
      }

      try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === "string") resolve(reader.result);
            else reject(new Error("The image file returned no readable data."));
          };
          reader.onerror = () => reject(new Error("The image file could not be read."));
          reader.onabort = () => reject(new Error("Image file reading was cancelled."));
          reader.readAsDataURL(file);
        });

        const { width, height } = await getImageDimensions(dataUrl);
        if (!width || !height || width * height > 20000000) {
          throw new Error("Image dimensions are invalid or exceed the 20-megapixel limit.");
        }
        const originalFormat = getFormatFromType(file.type, file.name);
        const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;

        newFiles.push({
          id: crypto.randomUUID(),
          name: baseName,
          originalSize: file.size,
          originalFormat,
          originalDataUrl: dataUrl,
          width,
          height,
          convertedDataUrl: null,
          convertedSize: null,
          convertedFormat: globalFormat,
          status: "idle",
        });
      } catch (err) {
        console.error(err);
        setErrorMessage(`Failed to read file: ${file.name}`);
      }
    }

    setFiles((prev) => [...prev, ...newFiles]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    if (previewFile?.id === id) {
      setPreviewFile(null);
    }
  };

  const clearQueue = () => {
    setFiles([]);
    setPreviewFile(null);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  const updateIndividualFormat = (id: string, format: "png" | "jpeg" | "webp" | "bmp") => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, convertedFormat: format, status: "idle" } : f))
    );
  };

  const applyGlobalFormat = (format: "png" | "jpeg" | "webp" | "bmp") => {
    setGlobalFormat(format);
    setFiles((prev) => prev.map((f) => ({ ...f, convertedFormat: format, status: "idle" })));
  };

  // Convert canvas output specifically to BMP format
  const convertToBMP = (ctx: CanvasRenderingContext2D, width: number, height: number): string => {
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;

    const fileHeaderSize = 14;
    const infoHeaderSize = 40;
    const pixelArrayOffset = fileHeaderSize + infoHeaderSize;
    
    // BMP lines are padded to multiples of 4 bytes
    const rowSize = Math.floor((24 * width + 31) / 32) * 4;
    const pixelArraySize = rowSize * height;
    const fileSize = pixelArrayOffset + pixelArraySize;

    const buffer = new ArrayBuffer(fileSize);
    const view = new DataView(buffer);

    // Bitmap File Header
    view.setUint16(0, 0x4D42, true); // Signature "BM"
    view.setUint32(2, fileSize, true); // Header size
    view.setUint16(6, 0, true);
    view.setUint16(8, 0, true);
    view.setUint32(10, pixelArrayOffset, true); // Offset to image pixel dataset

    // DIB Information Header
    view.setUint32(14, infoHeaderSize, true);
    view.setInt32(18, width, true);
    view.setInt32(22, height, true); // Positive height signifies bottom-up bitmap
    view.setUint16(26, 1, true); // Color planes
    view.setUint16(28, 24, true); // Bits per Pixel (24-bit RGB)
    view.setUint32(30, 0, true); // No compression (BI_RGB)
    view.setUint32(34, pixelArraySize, true); // Size of visual data array
    view.setInt32(38, 2835, true); // Horizontal resolution pixels/meter (~72 DPI)
    view.setInt32(42, 2835, true); // Vertical resolution pixels/meter (~72 DPI)
    view.setUint32(46, 0, true);
    view.setUint32(50, 0, true);

    // Populate BMP bytes bottom-up
    let dataOffset = pixelArrayOffset;
    for (let y = 0; y < height; y++) {
      const canvasRow = height - 1 - y;
      for (let x = 0; x < width; x++) {
        const canvasIdx = (canvasRow * width + x) * 4;
        const r = data[canvasIdx];
        const g = data[canvasIdx + 1];
        const b = data[canvasIdx + 2];

        view.setUint8(dataOffset, b);     // Blue
        view.setUint8(dataOffset + 1, g); // Green
        view.setUint8(dataOffset + 2, r); // Red
        dataOffset += 3;
      }
      // Add row padding zeroes
      const padding = rowSize - (width * 3);
      for (let p = 0; p < padding; p++) {
        view.setUint8(dataOffset, 0);
        dataOffset++;
      }
    }

    const blob = new Blob([buffer], { type: "image/bmp" });
    return URL.createObjectURL(blob);
  };

  const processSingleFile = (file: ConvertedFile): Promise<ConvertedFile> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve({ ...file, status: "error", error: "Canvas creation failed." });
            return;
          }

          // If converting to JPEG or BMP, we must draw background layer first to flatten alpha transparency
          if (file.convertedFormat === "jpeg" || file.convertedFormat === "bmp") {
            ctx.fillStyle = bgColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }

          ctx.drawImage(img, 0, 0);

          let outputUrl = "";
          let mime = `image/${file.convertedFormat === "jpeg" ? "jpeg" : file.convertedFormat}`;

          if (file.convertedFormat === "bmp") {
            outputUrl = convertToBMP(ctx, canvas.width, canvas.height);
          } else {
            const q = file.convertedFormat === "png" ? undefined : quality / 100;
            outputUrl = canvas.toDataURL(mime, q);
          }

          // Determine final computed file size approximately based on base64 lengths
          let approxSize = file.originalSize;
          if (outputUrl.startsWith("data:")) {
            const base64Str = outputUrl.split(",")[1];
            approxSize = Math.round((base64Str.length * 3) / 4);
          } else if (outputUrl.startsWith("blob:")) {
            // Fetch size dynamically for Blobs
            fetch(outputUrl)
              .then((res) => res.blob())
              .then((blob) => {
                resolve({
                  ...file,
                  status: "success",
                  convertedDataUrl: outputUrl,
                  convertedSize: blob.size,
                });
              })
              .catch(() => {
                resolve({
                  ...file,
                  status: "success",
                  convertedDataUrl: outputUrl,
                  convertedSize: Math.round(file.originalSize * 0.95),
                });
              });
            return;
          }

          resolve({
            ...file,
            status: "success",
            convertedDataUrl: outputUrl,
            convertedSize: approxSize,
          });
        } catch (err) {
          console.error(err);
          resolve({ ...file, status: "error", error: "Conversion drawing error." });
        }
      };

      img.onerror = () => {
        resolve({ ...file, status: "error", error: "Failed to parse original image source." });
      };

      img.src = file.originalDataUrl;
    });
  };

  const handleConvertAll = async () => {
    if (files.length === 0) {
      setErrorMessage("Please load at least one file into your conversion queue first.");
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    setFiles((prev) =>
      prev.map((f) => (f.status === "idle" || f.status === "error" ? { ...f, status: "converting" } : f))
    );

    try {
      const completed: ConvertedFile[] = [];
      for (const item of files) {
        if (item.status === "success" && item.convertedDataUrl) {
          completed.push(item);
          continue;
        }
        const updated = await processSingleFile(item);
        completed.push(updated);
      }
      setFiles(completed);
      
      const successCount = completed.filter((f) => f.status === "success").length;
      setSuccessMessage(`Successfully converted ${successCount} file(s) into high-fidelity format output.`);
    } catch (err) {
      console.error(err);
      setErrorMessage("An unexpected rendering crash occurred during batch queue conversions.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (file: ConvertedFile) => {
    if (!file.convertedDataUrl) return;
    const link = document.createElement("a");
    link.href = file.convertedDataUrl;
    link.download = `${file.name}.${file.convertedFormat}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAll = () => {
    const matches = files.filter((f) => f.status === "success" && f.convertedDataUrl);
    if (matches.length === 0) return;

    matches.forEach((file, index) => {
      setTimeout(() => {
        downloadFile(file);
      }, index * 200);
    });
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title block */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-500 shrink-0">
          <RefreshCw className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{imgT.title || batch5Image.imageConverterTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{imgT.desc || batch5Image.imageConverterDesc}</p>
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-xs font-semibold flex items-start gap-2.5 mb-6">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-700 text-xs font-semibold flex items-start gap-2.5 mb-6">
          <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Main Drag-Drop Box */}
      <div className="border-2 border-dashed border-slate-200 hover:border-amber-400 rounded-2xl p-8 text-center transition-all relative group bg-slate-50/50 mb-6">
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleUpload}
          ref={fileInputRef}
          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
        />
        <div className="space-y-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
            <Upload className="w-5 h-5 text-slate-400 group-hover:text-amber-500" />
          </div>
          <div className="text-sm font-semibold text-slate-700">
            {imgT.dragDropOrClick || batch5Image.dragDropOrClick}
          </div>
          <p className="text-slate-400 text-xs">
            {imgT.supportsFormats || batch5Image.supportsFormats}
          </p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-6">
          {/* Settings Console Bar */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
            <div className="flex items-center space-x-2 text-slate-700 pb-2 border-b border-slate-200/60">
              <Sliders className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-widest font-mono text-slate-500">{imgT.targetFormat || batch5Image.targetFormat}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {/* Universal Target Format */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-500">{imgT.targetFormat || batch5Image.targetFormat}</label>
                <div className="grid grid-cols-4 gap-1 bg-slate-200 p-0.5 rounded-lg text-xs font-semibold">
                  {(["png", "jpeg", "webp", "bmp"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => applyGlobalFormat(fmt)}
                      className={`py-1.5 rounded-md transition-all uppercase text-[10px] font-bold cursor-pointer ${
                        globalFormat === fmt
                          ? "bg-white text-slate-800 shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Compression Quality */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-slate-500">{imgT.quality || batch5Image.quality} (JPEG/WebP)</label>
                  <span className="font-mono text-amber-600 font-bold">{quality}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value) || 90)}
                  disabled={globalFormat === "png" || globalFormat === "bmp"}
                  className="w-full accent-amber-500 cursor-pointer disabled:opacity-40"
                />
              </div>

              {/* Background Color Flattener */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-500">{imgT.backgroundColor || batch5Image.backgroundColor}</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    disabled={globalFormat === "png" || globalFormat === "webp"}
                    className="w-8 h-8 rounded border border-slate-300 cursor-pointer bg-transparent shrink-0 disabled:opacity-40"
                  />
                  <input
                    type="text"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    disabled={globalFormat === "png" || globalFormat === "webp"}
                    className="w-full text-xs p-2 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono disabled:opacity-40"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Table List of converting files */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Files className="w-4 h-4 text-slate-400" /> {imgT.filesQueue || "Files Queue"} ({files.length})
              </span>
              <button
                onClick={clearQueue}
                className="text-xs font-bold text-red-500 hover:text-red-700 transition cursor-pointer"
              >
                {imgT.clear || batch5Image.clear}
              </button>
            </div>

            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
              {files.map((file) => {
                const calculatedRatio =
                  file.convertedSize && file.originalSize
                    ? Math.round(((file.convertedSize - file.originalSize) / file.originalSize) * 100)
                    : 0;

                return (
                  <div
                    key={file.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-150 transition-colors gap-3"
                  >
                    {/* File left side */}
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src={file.originalDataUrl}
                          alt={file.name}
                          className="w-12 h-12 rounded-lg border border-slate-200 object-cover bg-neutral-100"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute -top-1.5 -left-1.5 bg-slate-800 text-white text-[8px] font-bold px-1 py-0.5 rounded uppercase">
                          {file.originalFormat}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-705 truncate max-w-sm">
                          {file.name}.{file.convertedFormat}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono mt-0.5">
                          <span>{formatSize(file.originalSize)}</span>
                          <ArrowRight className="w-3 h-3 text-slate-300" />
                          {file.convertedSize ? (
                            <span className="text-slate-600 font-bold">
                              {formatSize(file.convertedSize)}
                            </span>
                          ) : (
                            <span>{imgT.pending || "Pending"}</span>
                          )}
                          
                          {file.convertedSize && (
                            <>
                              <span>•</span>
                              <span
                                className={`font-bold px-1 py-0.5 rounded ${
                                  calculatedRatio < 0
                                    ? "bg-emerald-50 text-emerald-600"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                {calculatedRatio > 0 ? `+${calculatedRatio}%` : `${calculatedRatio}%`}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* File right side settings and controls */}
                    <div className="flex items-center justify-between sm:justify-end space-x-2 shrink-0">
                      {/* Format toggle per file */}
                      <select
                        value={file.convertedFormat}
                        onChange={(e) => updateIndividualFormat(file.id, e.target.value as any)}
                        disabled={file.status === "converting"}
                        className="text-[10px] font-bold p-1 bg-white border border-slate-205 rounded focus:outline-none uppercase"
                      >
                        <option value="png">PNG</option>
                        <option value="jpeg">JPEG</option>
                        <option value="webp">WebP</option>
                        <option value="bmp">BMP</option>
                      </select>

                      {/* Status indicator badge */}
                      <div className="text-[10px] font-bold min-w-[70px] text-right">
                        {file.status === "converting" && (
                          <span className="text-amber-500 flex items-center gap-1 justify-end">
                            <RefreshCw className="w-3 h-3 animate-spin" /> {imgT.converting ? imgT.converting.slice(0, 6) + "..." : "Conv..."}
                          </span>
                        )}
                        {file.status === "error" && (
                          <span className="text-red-500">{file.error || imgT.error || "Error"}</span>
                        )}
                        {file.status === "success" && (
                          <span className="text-emerald-500 font-bold bg-emerald-50 px-1 py-0.5 rounded">
                            {imgT.done || "Done"}
                          </span>
                        )}
                      </div>

                      {/* Quick action controls */}
                      <div className="flex items-center space-x-1">
                        {file.status === "success" && file.convertedDataUrl ? (
                          <>
                            <button
                              onClick={() => setPreviewFile(file)}
                              className="p-1 text-slate-500 hover:text-amber-500 rounded bg-white border border-slate-200"
                              title="Compare original & converted"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => downloadFile(file)}
                              className="p-1 text-emerald-600 hover:text-white hover:bg-emerald-600 rounded bg-emerald-50 border border-emerald-200"
                              title="Download processed file"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={async () => {
                              updateIndividualFormat(file.id, file.convertedFormat);
                              setFiles((prev) =>
                                prev.map((f) => (f.id === file.id ? { ...f, status: "converting" } : f))
                              );
                              const res = await processSingleFile(file);
                              setFiles((prev) => prev.map((f) => (f.id === file.id ? res : f)));
                            }}
                            className="text-[10px] py-1 px-2 font-bold text-slate-600 bg-white hover:bg-slate-100 rounded border border-slate-200"
                          >
                            {imgT.singleConvert || "Convert"}
                          </button>
                        )}
                        <button
                          onClick={() => removeFile(file.id)}
                          className="p-1 text-slate-400 hover:text-red-500 rounded bg-white hover:bg-red-50"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Launch Buttons bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <button
              onClick={handleConvertAll}
              disabled={files.length === 0 || isProcessing}
              className="bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-bold py-3 px-5 rounded-xl transition shadow hover:shadow-md flex items-center justify-center space-x-2 text-xs sm:text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{imgT.converting || batch5Image.converting}</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>{imgT.convertAll || batch5Image.convertAll} ({files.length})</span>
                </>
              )}
            </button>

            <button
              onClick={downloadAll}
              disabled={files.filter((f) => f.status === "success").length === 0}
              className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 font-bold py-3 px-5 rounded-xl transition text-white border border-slate-800 flex items-center justify-center space-x-2 text-xs sm:text-sm disabled:opacity-50 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{imgT.downloadAll || batch5Image.downloadAll}</span>
            </button>
          </div>
        </div>
      )}

      {/* Visual Side-by-Side Comparison Modal */}
      {previewFile && (
        <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-4xl w-full border border-slate-100 shadow-2xl relative space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-base">{imgT.comparisonPreview || "Visual Comparison Preview"}</h3>
                <p className="text-slate-500 text-xs">{imgT.comparisonDesc || "Compare transparency flattening and file compression savings side-by-side."}</p>
              </div>
              <button
                onClick={() => setPreviewFile(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Original ({previewFile.originalFormat}) • {formatSize(previewFile.originalSize)}
                </span>
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 h-64 flex items-center justify-center shadow-inner border border-slate-850">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
                  <img
                    src={previewFile.originalDataUrl}
                    alt="Original layer"
                    className="max-h-full max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="space-y-2 text-center">
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">
                  Converted ({previewFile.convertedFormat.toUpperCase()}) • {previewFile.convertedSize ? formatSize(previewFile.convertedSize) : "calculating"}
                </span>
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 h-64 flex items-center justify-center shadow-inner border border-slate-850">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
                  {previewFile.convertedDataUrl && (
                    <img
                      src={previewFile.convertedDataUrl}
                      alt="Converted dataset file"
                      className="max-h-full max-w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2.5 pt-2">
              <button
                onClick={() => setPreviewFile(null)}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                {imgT.closeComparison || "Close Comparison"}
              </button>
              {previewFile.convertedDataUrl && (
                <button
                  onClick={() => downloadFile(previewFile)}
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white flex items-center gap-1 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" /> {imgT.downloadConverted || "Download Converted File"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

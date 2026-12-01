import React, { useState, useRef } from "react";
import { Upload, X, Check, CheckCircle, AlertCircle, Download, RefreshCw, FileImage, Sliders, ArrowRight, Palette } from "lucide-react";
import { useI18n } from "../i18n/context";
import NumericInput from "../components/NumericInput";

interface PngFile {
  id: string;
  name: string;
  size: number;
  dataUrl: string;
  width: number;
  height: number;
  convertedDataUrl: string | null;
  status: "idle" | "converting" | "success" | "error";
  error?: string;
}

export default function PngToJpg() {
  const { batch5Image, batch9 } = useI18n();
  const [files, setFiles] = useState<PngFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Conversion options
  const [quality, setQuality] = useState<number>(90); // 0-100 JPEG Quality
  const [resizeMode, setResizeMode] = useState<"none" | "width" | "height" | "percentage">("none");
  const [resizeValue, setResizeValue] = useState<number>(100);
  const [backgroundColor, setBackgroundColor] = useState<string>("#ffffff"); // To flatten transparency

  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    const loadedFiles: PngFile[] = [];
    for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        
        // Accept only PNG files
        if (file.type !== "image/png" && !file.name.toLowerCase().endsWith(".png")) {
          setErrorMessage(batch9.selectPngOnly);
          continue;
        }

        if (file.size > 20 * 1024 * 1024) {
          setErrorMessage(file.name + " exceeds the 20 MB per-image limit.");
          continue;
        }
        const totalBytes = files.reduce((sum, item) => sum + item.size, 0) +
          loadedFiles.reduce((sum, item) => sum + item.size, 0);
        if (files.length + loadedFiles.length >= 20 || totalBytes + file.size > 50 * 1024 * 1024) {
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

          // Get base name without extension
          const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;

          loadedFiles.push({
            id: crypto.randomUUID(),
            name: baseName,
            size: file.size,
            dataUrl,
            width,
            height,
            convertedDataUrl: null,
            status: "idle"
          });
        } catch (err) {
          console.error(err);
          setErrorMessage(`${batch9.failedToDecode} "${file.name}".`);
        }
    }

    setFiles((prev) => [...prev, ...loadedFiles]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    setSuccessMessage(null);
  };

  const clearAll = () => {
    setFiles([]);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  const convertSingleFile = (file: PngFile): Promise<PngFile> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          let targetWidth = img.naturalWidth;
          let targetHeight = img.naturalHeight;

          // Process resize calculations
          if (resizeMode === "width") {
            const ratio = resizeValue / targetWidth;
            targetWidth = resizeValue;
            targetHeight = Math.round(targetHeight * ratio);
          } else if (resizeMode === "height") {
            const ratio = resizeValue / targetHeight;
            targetHeight = resizeValue;
            targetWidth = Math.round(targetWidth * ratio);
          } else if (resizeMode === "percentage") {
            const factor = resizeValue / 100;
            targetWidth = Math.round(targetWidth * factor);
            targetHeight = Math.round(targetHeight * factor);
          }

          // Bound dimension safety checks
          targetWidth = Math.max(1, targetWidth);
          targetHeight = Math.max(1, targetHeight);

          canvas.width = targetWidth;
          canvas.height = targetHeight;
          
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve({ ...file, status: "error", error: batch9.canvasError });
            return;
          }

          // JPG format does not support transparency!
          // We must paint the selected background color (e.g. solid white) first,
          // then render the transparent PNG on top.
          ctx.fillStyle = backgroundColor || "#ffffff";
          ctx.fillRect(0, 0, targetWidth, targetHeight);
          ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

          // Quality is between 0 to 1
          const normalizedQuality = Math.min(100, Math.max(10, quality)) / 100;
          const jpgDataUrl = canvas.toDataURL("image/jpeg", normalizedQuality);

          resolve({
            ...file,
            status: "success",
            convertedDataUrl: jpgDataUrl,
            width: targetWidth,
            height: targetHeight
          });
        } catch (err) {
          console.error(err);
          resolve({ ...file, status: "error", error: batch9.compressionError });
        }
      };

      img.onerror = () => {
        resolve({ ...file, status: "error", error: batch9.decodeAborted });
      };

      img.src = file.dataUrl;
    });
  };

  const handleConvertAll = async () => {
    if (files.length === 0) {
      setErrorMessage(batch9.loadOnePng);
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    setFiles((prev) => prev.map((f) => f.status === "idle" || f.status === "error" ? { ...f, status: "converting" } : f));

    try {
      const updatedFiles: PngFile[] = [];
      for (const file of files) {
        if (file.status === "success" && file.convertedDataUrl) {
          updatedFiles.push(file);
          continue;
        }

        const updated = await convertSingleFile(file);
        updatedFiles.push(updated);
      }

      setFiles(updatedFiles);
      setSuccessMessage(`${batch9.convertSuccess} (${updatedFiles.filter(f => f.status === "success").length})`);
    } catch (err) {
      console.error(err);
      setErrorMessage(batch9.batchError);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (file: PngFile) => {
    if (!file.convertedDataUrl) return;
    const link = document.createElement("a");
    link.href = file.convertedDataUrl;
    link.download = `${file.name}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAll = () => {
    const successFiles = files.filter(f => f.status === "success" && f.convertedDataUrl);
    if (successFiles.length === 0) return;

    successFiles.forEach((file, index) => {
      setTimeout(() => {
        downloadFile(file);
      }, index * 250);
    });
  };

  const backgroundPresets = [
    { name: "White", value: "#ffffff" },
    { name: "Black", value: "#000000" },
    { name: "Solid Light Gray", value: "#f1f5f9" },
    { name: "Cream Warm", value: "#fef3c7" },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title block */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-500 shrink-0">
          <FileImage className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{batch5Image.pngToJpgTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{batch5Image.pngToJpgDesc}</p>
        </div>
      </div>

      {/* Notifications */}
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

      {/* File Upload Zone */}
      <div className="border-2 border-dashed border-slate-200 hover:border-amber-400 rounded-2xl p-8 text-center transition-all relative group bg-slate-50/50 mb-6">
        <input
          type="file"
          multiple
          accept="image/png"
          onChange={handleFileChange}
          ref={fileInputRef}
          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
        />
        <div className="space-y-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
            <Upload className="w-5 h-5 text-slate-400 group-hover:text-amber-500" />
          </div>
          <div className="text-sm font-semibold text-slate-700">
            {batch5Image.dragDropOrClick}
          </div>
          <p className="text-slate-400 text-xs">
            {batch5Image.supportsFormats}
          </p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-6">
          {/* Advanced Configurations panel */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-5">
            <div className="flex items-center space-x-2 text-slate-700 pb-1 border-b border-slate-200">
              <Sliders className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-widest font-mono">
                {batch5Image.dimensions}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Quality adjustment slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-slate-500">{batch5Image.quality}</label>
                  <span className="font-mono font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">{quality}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="5"
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value) || 90)}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <p className="text-[10px] text-slate-400 font-medium">90% quality ensures brilliant compression margins with zero visual artifacting.</p>
              </div>

              {/* Dimensional resampling */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500">{batch5Image.resizeBy}</label>
                <select
                  value={resizeMode}
                  onChange={(e) => {
                    const mode = e.target.value as any;
                    setResizeMode(mode);
                    setResizeValue(mode === "percentage" ? 100 : mode === "none" ? 100 : 800);
                  }}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 hover:border-slate-350 focus:outline-none rounded-lg font-medium"
                >
                  <option value="none">{batch5Image.original}</option>
                  <option value="width">{batch5Image.width} (px)</option>
                  <option value="height">{batch5Image.height} (px)</option>
                  <option value="percentage">{batch5Image.percentage} (%)</option>
                </select>
                {resizeMode !== "none" && (
                  <div className="flex items-center space-x-2 mt-2">
                    <NumericInput
                      min={resizeMode === "percentage" ? 5 : 50}
                      max={resizeMode === "percentage" ? 200 : 8000}
                      integer
                      fallback={100}
                      value={resizeValue}
                      onValueChange={setResizeValue}
                      className="w-full text-xs p-1.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono"
                    />
                    <span className="text-xs text-slate-400 font-bold">
                      {resizeMode === "percentage" ? "%" : "px"}
                    </span>
                  </div>
                )}
              </div>

              {/* Backing flat fill */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-slate-500">{batch5Image.flattenTransparency}</label>
                  <Palette className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-10 h-10 border border-slate-250 rounded-lg cursor-pointer bg-transparent py-0 px-0"
                  />
                  <input
                    type="text"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    placeholder="#ffffff"
                    className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono font-medium"
                  />
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {backgroundPresets.map((preset) => (
                    <button
                      key={preset.value}
                      onClick={() => setBackgroundColor(preset.value)}
                      title={preset.name}
                      className={`w-4 h-4 rounded-full border border-slate-300 transition hover:scale-110`}
                      style={{ backgroundColor: preset.value }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                {batch5Image.selectFiles} ({files.length})
              </span>
              <button
                onClick={clearAll}
                className="text-xs font-bold text-red-500 hover:text-red-700 transition cursor-pointer"
              >
                {batch5Image.clear}
              </button>
            </div>

            {/* List entries */}
            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-150 transition-colors gap-3"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img
                      src={file.dataUrl}
                      alt="PNG source thumbnail"
                      className="w-12 h-12 rounded-lg border border-slate-200 object-cover shrink-0 bg-neutral-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-700 truncate max-w-sm">
                        {file.name}.png
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono mt-0.5">
                        <span>{formatSize(file.size)}</span>
                        <span>•</span>
                        <span>{file.width} × {file.height} px</span>
                        {file.status === "success" && (
                          <>
                            <span className="text-slate-300">•</span>
                            <span className="text-amber-500 font-bold bg-amber-50 px-1 py-0.5 rounded">{batch9.jpgCompiled}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end space-x-2 shrink-0">
                    {/* Progress tracking badge */}
                    <div className="text-xs font-semibold mr-1">
                      {file.status === "converting" && (
                        <span className="text-amber-500 flex items-center gap-1">
                          <RefreshCw className="w-3 h-3 animate-spin" /> {batch5Image.processing}
                        </span>
                      )}
                      {file.status === "error" && (
                        <span className="text-red-500 font-bold">{file.error || "Aborted"}</span>
                      )}
                      {file.status === "success" && (
                        <span className="text-emerald-600 flex items-center gap-1 font-bold">
                          <Check className="w-3.5 h-3.5" /> {batch9.ready}
                        </span>
                      )}
                    </div>

                      <div className="flex items-center space-x-1.5">
                      {file.status === "success" && file.convertedDataUrl ? (
                        <button
                          onClick={() => downloadFile(file)}
                          className="p-1 px-2.5 text-xs font-bold rounded-lg bg-emerald-500 hover:bg-emerald-600 border border-emerald-505 text-white flex items-center gap-1 shadow-sm cursor-pointer"
                        >
                          <Download className="w-3 h-3" /> {batch5Image.downloadImage}
                        </button>
                      ) : (
                        <button
                          onClick={async () => {
                            setFiles(prev => prev.map(f => f.id === file.id ? { ...f, status: "converting" } : f));
                            const updated = await convertSingleFile(file);
                            setFiles(prev => prev.map(f => f.id === file.id ? updated : f));
                          }}
                          disabled={file.status === "converting" || isProcessing}
                          className="p-1 px-2 text-xs font-semibold rounded-lg bg-white hover:bg-slate-100 border border-slate-205 text-slate-600 disabled:opacity-40 cursor-pointer"
                        >
                          {batch5Image.convertPngToJpg}
                        </button>
                      )}

                      <button
                        onClick={() => removeFile(file.id)}
                        disabled={file.status === "converting" || isProcessing}
                        className="p-1.5 rounded-lg bg-white hover:bg-red-50 hover:text-red-650 border border-slate-200 text-slate-400 disabled:opacity-40 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Batch convert / download buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3">
              <button
                onClick={handleConvertAll}
                disabled={files.length === 0 || isProcessing}
                className="bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-bold py-3 px-5 rounded-xl transition shadow hover:shadow-md flex items-center justify-center space-x-2 text-xs sm:text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{batch5Image.processing}</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    <span>{batch5Image.convertPngToJpg} ({files.length})</span>
                  </>
                )}
              </button>

              <button
                onClick={downloadAll}
                disabled={files.filter(f => f.status === "success").length === 0}
                className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 font-bold py-3 px-5 rounded-xl transition text-white border border-slate-850 flex items-center justify-center space-x-2 text-xs sm:text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                <span>{batch5Image.downloadAll}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

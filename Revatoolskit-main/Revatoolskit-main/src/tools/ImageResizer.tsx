import React, { useState, useRef, useEffect } from "react";
import { Upload, X, Check, CheckCircle, AlertCircle, Download, RefreshCw, FileImage, Sliders, ArrowRight, Maximize, Palette } from "lucide-react";
import { useI18n } from "../i18n/context";

interface ImageAsset {
  id: string;
  name: string;
  size: number;
  dataUrl: string;
  originalWidth: number;
  originalHeight: number;
  resizedWidth: number;
  resizedHeight: number;
  convertedDataUrl: string | null;
  status: "idle" | "converting" | "success" | "error";
  error?: string;
}

export default function ImageResizer() {
  const { batch5Image } = useI18n();
  const [files, setFiles] = useState<ImageAsset[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // General controls configuration
  const [resizeType, setResizeType] = useState<"pixels" | "percentage">("pixels");
  const [percentageValue, setPercentageValue] = useState<number>(50); // percentage value
  
  // Custom global dimensions
  const [targetWidth, setTargetWidth] = useState<string>("800");
  const [targetHeight, setTargetHeight] = useState<string>("600");
  const [lockAspectRatio, setLockAspectRatio] = useState<boolean>(true);
  const [outputFormat, setOutputFormat] = useState<"jpeg" | "png" | "webp">("jpeg");
  const [quality, setQuality] = useState<number>(90); // 10 - 100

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

    const loadedFiles: ImageAsset[] = [];
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        setErrorMessage("Please select JPG/JPEG, PNG or WebP images. SVG and animated formats are not supported.");
        continue;
      }
      if (file.size > 20 * 1024 * 1024) {
        setErrorMessage(file.name + " exceeds the 20 MB per-image limit.");
        continue;
      }
      const currentBytes = files.reduce((sum, item) => sum + item.size, 0) +
        loadedFiles.reduce((sum, item) => sum + item.size, 0);
      if (files.length + loadedFiles.length >= 20 || currentBytes + file.size > 50 * 1024 * 1024) {
        setErrorMessage("You can add up to 20 images and 50 MB in total.");
        break;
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

        // Sensible defaults
        let initialResizedWidth = width;
        let initialResizedHeight = height;

        if (resizeType === "pixels") {
          const tw = parseInt(targetWidth) || width;
          const th = parseInt(targetHeight) || height;
          initialResizedWidth = tw;
          initialResizedHeight = th;
        } else {
          initialResizedWidth = Math.round(width * (percentageValue / 100));
          initialResizedHeight = Math.round(height * (percentageValue / 100));
        }

        loadedFiles.push({
          id: crypto.randomUUID(),
          name: baseName,
          size: file.size,
          dataUrl,
          originalWidth: width,
          originalHeight: height,
          resizedWidth: initialResizedWidth,
          resizedHeight: initialResizedHeight,
          convertedDataUrl: null,
          status: "idle"
        });
      } catch (err) {
        console.error(err);
        setErrorMessage(`Failed to parse "${file.name}".`);
      }
    }

    setFiles((prev) => [...prev, ...loadedFiles]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Adjust aspect ratio locks globally when modifying general fields
  const handleWidthChange = (val: string) => {
    setTargetWidth(val);
    const numWidth = parseInt(val);
    if (!numWidth || numWidth <= 0 || !lockAspectRatio || files.length === 0) return;

    // Estimate based on the first loaded file's aspect ratio
    const master = files[0];
    const ratio = master.originalHeight / master.originalWidth;
    setTargetHeight(Math.round(numWidth * ratio).toString());
  };

  const handleHeightChange = (val: string) => {
    setTargetHeight(val);
    const numHeight = parseInt(val);
    if (!numHeight || numHeight <= 0 || !lockAspectRatio || files.length === 0) return;

    const master = files[0];
    const ratio = master.originalWidth / master.originalHeight;
    setTargetWidth(Math.round(numHeight * ratio).toString());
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

  const renderResizedImage = (file: ImageAsset): Promise<ImageAsset> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          let finalW = file.originalWidth;
          let finalH = file.originalHeight;

          if (resizeType === "percentage") {
            const factor = percentageValue / 100;
            finalW = Math.round(file.originalWidth * factor);
            finalH = Math.round(file.originalHeight * factor);
          } else {
            const tw = parseInt(targetWidth);
            const th = parseInt(targetHeight);
            
            if (tw && th) {
              if (lockAspectRatio) {
                const ratio = Math.min(tw / file.originalWidth, th / file.originalHeight);
                finalW = Math.round(file.originalWidth * ratio);
                finalH = Math.round(file.originalHeight * ratio);
              } else {
                finalW = tw;
                finalH = th;
              }
            }
          }

          // Safety bounds
          finalW = Math.max(1, finalW);
          finalH = Math.max(1, finalH);
          if (finalW * finalH > 20000000) {
            resolve({ ...file, status: "error", error: "The resized image exceeds the 20-megapixel processing limit." });
            return;
          }

          canvas.width = finalW;
          canvas.height = finalH;

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve({ ...file, status: "error", error: "Canvas rendering context mismatch." });
            return;
          }

          // For JPG conversions, flatten alpha to white, webp and png support transparency
          if (outputFormat === "jpeg") {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, finalW, finalH);
          } else {
            ctx.clearRect(0, 0, finalW, finalH);
          }

          ctx.drawImage(img, 0, 0, finalW, finalH);

          const mimeType = `image/${outputFormat}`;
          const qFactor = Math.min(100, Math.max(10, quality)) / 100;
          const resizedUrl = canvas.toDataURL(mimeType, outputFormat === "png" ? undefined : qFactor);

          resolve({
            ...file,
            status: "success",
            convertedDataUrl: resizedUrl,
            resizedWidth: finalW,
            resizedHeight: finalH
          });
        } catch (err) {
          console.error(err);
          resolve({ ...file, status: "error", error: "Re-sampling computation execution failure." });
        }
      };

      img.onerror = () => {
        resolve({ ...file, status: "error", error: "Failed to parse master asset streams." });
      };

      img.src = file.dataUrl;
    });
  };

  const handleResizeAll = async () => {
    if (files.length === 0) {
      setErrorMessage("Please choose at least 1 image file in the queue area.");
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    setFiles((prev) => prev.map((f) => f.status === "idle" || f.status === "error" ? { ...f, status: "converting" } : f));

    try {
      const updatedFiles: ImageAsset[] = [];
      for (const file of files) {
        const updated = await renderResizedImage(file);
        updatedFiles.push(updated);
      }

      setFiles(updatedFiles);
      setSuccessMessage(`Successfully resized ${updatedFiles.filter(f => f.status === "success").length} image files to selected dimensions!`);
    } catch (err) {
      console.error(err);
      setErrorMessage("An unexpected error occurred during bulk image resizing.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (file: ImageAsset) => {
    if (!file.convertedDataUrl) return;
    const link = document.createElement("a");
    link.href = file.convertedDataUrl;
    link.download = `${file.name}_resized.${outputFormat}`;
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

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title block */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-500 shrink-0">
          <Maximize className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{batch5Image.imageResizerTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{batch5Image.imageResizerDesc}</p>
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
          accept="image/*"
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
          {/* Advanced config workspace */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div className="flex items-center space-x-2 text-slate-700">
                <Sliders className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold uppercase tracking-widest font-mono">
                  {batch5Image.resizeBy}
                </span>
              </div>
              <div className="flex bg-slate-200 rounded-lg p-0.5 text-xs font-semibold shrink-0">
                <button
                  type="button"
                  onClick={() => setResizeType("pixels")}
                  className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${resizeType === "pixels" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
                >
                  {batch5Image.pixels}
                </button>
                <button
                  type="button"
                  onClick={() => setResizeType("percentage")}
                  className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${resizeType === "percentage" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
                >
                  {batch5Image.percentage}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {resizeType === "pixels" ? (
                <>
                  {/* Width field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">{batch5Image.width} (px)</label>
                    <input
                      type="number"
                      min="10"
                      max="10000"
                      value={targetWidth}
                      onChange={(e) => handleWidthChange(e.target.value)}
                      className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono font-semibold text-slate-800"
                    />
                  </div>

                  {/* Height field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">{batch5Image.height} (px)</label>
                    <input
                      type="number"
                      min="10"
                      max="10000"
                      value={targetHeight}
                      onChange={(e) => handleHeightChange(e.target.value)}
                      className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-mono font-semibold text-slate-800"
                    />
                  </div>

                  {/* Aspect ratio checkbox */}
                  <div className="flex items-center space-x-2 md:pt-6">
                    <input
                      type="checkbox"
                      id="ratioLock"
                      checked={lockAspectRatio}
                      onChange={(e) => {
                        setLockAspectRatio(e.target.checked);
                        if (e.target.checked && files.length > 0) {
                          // Force recalculation based on current targetWidth
                          handleWidthChange(targetWidth);
                        }
                      }}
                      className="rounded border-slate-300 text-amber-500 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                    />
                    <label htmlFor="ratioLock" className="text-xs font-bold text-slate-600 cursor-pointer select-none">
                      {batch5Image.lockAspectRatio}
                    </label>
                  </div>
                </>
              ) : (
                /* Percentage scale sliders */
                <div className="col-span-1 md:col-span-2 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold text-slate-500">{batch5Image.percentage}</label>
                    <span className="font-mono font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">{percentageValue}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="150"
                    step="5"
                    value={percentageValue}
                    onChange={(e) => setPercentageValue(parseInt(e.target.value) || 50)}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              )}

              {/* Output encoding selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-500">{batch5Image.targetFormat}</label>
                <select
                  value={outputFormat}
                  onChange={(e) => setOutputFormat(e.target.value as any)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 focus:outline-none rounded-lg font-semibold text-slate-800"
                >
                  <option value="jpeg">JPEG (.jpg)</option>
                  <option value="png">PNG (.png)</option>
                  <option value="webp">WebP (.webp)</option>
                </select>
              </div>
            </div>

            {/* Quality compression slider (Only for jpeg and webp) */}
            {outputFormat !== "png" && (
              <div className="pt-2 border-t border-slate-150">
                <div className="flex justify-between items-center text-xs mb-1.5">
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
                <p className="text-[10px] text-slate-400 font-medium">{batch5Image.supportsFormats}</p>
              </div>
            )}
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

            {/* Assets List */}
            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-150 transition-colors gap-3"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img
                      src={file.dataUrl}
                      alt="Mini preview thumbnail"
                      className="w-12 h-12 rounded-lg border border-slate-150 object-cover shrink-0 bg-white"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-700 truncate max-w-sm">
                        {file.name}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono mt-0.5">
                        <span>{formatSize(file.size)}</span>
                        <span>•</span>
                        <span>Original: {file.originalWidth} × {file.originalHeight} px</span>
                        {file.status === "success" && (
                          <>
                            <span className="text-slate-300">•</span>
                            <span className="text-emerald-500 font-bold bg-emerald-50 px-1 py-0.5 rounded">
                              Scaled: {file.resizedWidth} × {file.resizedHeight} px
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end space-x-2 shrink-0">
                    {/* Convert status monitoring flags */}
                    <div className="text-xs font-semibold mr-1">
                      {file.status === "converting" && (
                        <span className="text-amber-500 flex items-center gap-1">
                          <RefreshCw className="w-3 h-3 animate-spin" /> Scaling...
                        </span>
                      )}
                      {file.status === "error" && (
                        <span className="text-red-500 font-bold">{file.error || "Failed"}</span>
                      )}
                      {file.status === "success" && (
                        <span className="text-emerald-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> High-Res Resized
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-1.5">
                      {file.status === "success" && file.convertedDataUrl ? (
                        <button
                          onClick={() => downloadFile(file)}
                          className="p-1 px-2.5 text-xs font-bold rounded-lg bg-emerald-500 hover:bg-emerald-600 border border-emerald-505 text-white flex items-center gap-1 shadow-sm"
                        >
                          <Download className="w-3 h-3" /> Save Image
                        </button>
                      ) : (
                        <button
                          onClick={async () => {
                            setFiles(prev => prev.map(f => f.id === file.id ? { ...f, status: "converting" } : f));
                            const updated = await renderResizedImage(file);
                            setFiles(prev => prev.map(f => f.id === file.id ? updated : f));
                          }}
                          disabled={file.status === "converting" || isProcessing}
                          className="p-1 px-2 text-xs font-semibold rounded-lg bg-white hover:bg-slate-100 border border-slate-205 text-slate-600 disabled:opacity-40"
                        >
                          Resize
                        </button>
                      )}

                      <button
                        onClick={() => removeFile(file.id)}
                        disabled={file.status === "converting" || isProcessing}
                        className="p-1.5 rounded-lg bg-white hover:bg-red-50 hover:text-red-650 border border-slate-200 text-slate-400 disabled:opacity-40"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Batch actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3">
              <button
                onClick={handleResizeAll}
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
                    <span>{batch5Image.resizeImages} ({files.length})</span>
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

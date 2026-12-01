import React, { useState, useRef } from "react";
import { Upload, X, Check, CheckCircle, AlertCircle, Download, RefreshCw, FileImage, Sliders, ArrowRight } from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";
import NumericInput from "../components/NumericInput";

interface JpgFile {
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

export default function JpgToPng() {
  const { batch5Image, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [files, setFiles] = useState<JpgFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Conversion options
  const [resizeMode, setResizeMode] = useState<"none" | "width" | "height" | "percentage">("none");
  const [resizeValue, setResizeValue] = useState<number>(100);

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

    const loadedFiles: JpgFile[] = [];
    for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        
        // Accept common variations of JPEG and other common target images
        if (!file.type.match(/image\/(jpeg|jpg|webp)/) && !/\.(jpg|jpeg|webp)$/i.test(file.name)) {
          setErrorMessage("Please select JPG, JPEG or WebP image assets.");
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

          // Remove the extension from name to append .png later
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
          setErrorMessage(`Failed to read "${file.name}".`);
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

  const convertSingleFile = (file: JpgFile): Promise<JpgFile> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          let targetWidth = img.naturalWidth;
          let targetHeight = img.naturalHeight;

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

          // Bound dimension safety
          targetWidth = Math.max(1, targetWidth);
          targetHeight = Math.max(1, targetHeight);

          canvas.width = targetWidth;
          canvas.height = targetHeight;
          
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve({ ...file, status: "error", error: "Could not initialize rendering sandbox." });
            return;
          }

          // Clear with transparent backing (characteristic of PNG)
          ctx.clearRect(0, 0, targetWidth, targetHeight);
          ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

          const pngDataUrl = canvas.toDataURL("image/png");
          resolve({
            ...file,
            status: "success",
            convertedDataUrl: pngDataUrl,
            width: targetWidth,
            height: targetHeight
          });
        } catch (err) {
          console.error(err);
          resolve({ ...file, status: "error", error: "Reflow render operation aborted." });
        }
      };

      img.onerror = () => {
        resolve({ ...file, status: "error", error: "Image load decoding error." });
      };

      img.src = file.dataUrl;
    });
  };

  const handleConvertAll = async () => {
    if (files.length === 0) {
      setErrorMessage(et.selectAtLeastOneImage);
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    // Update state to "converting"
    setFiles((prev) => prev.map((f) => f.status === "idle" || f.status === "error" ? { ...f, status: "converting" } : f));

    try {
      const updatedFiles: JpgFile[] = [];
      for (const file of files) {
        if (file.status === "success" && file.convertedDataUrl) {
          // Keep successful outputs
          updatedFiles.push(file);
          continue;
        }

        const updated = await convertSingleFile(file);
        updatedFiles.push(updated);
      }

      setFiles(updatedFiles);
      setSuccessMessage(`${et.jpgConvertedSuccess} (${updatedFiles.filter(f => f.status === "success").length})`);
    } catch (err) {
      console.error(err);
      setErrorMessage(et.jpgBatchError);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (file: JpgFile) => {
    if (!file.convertedDataUrl) return;
    const link = document.createElement("a");
    link.href = file.convertedDataUrl;
    link.download = `${file.name}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAll = () => {
    const successFiles = files.filter(f => f.status === "success" && f.convertedDataUrl);
    if (successFiles.length === 0) return;

    successFiles.forEach((file, index) => {
      // Small delayed loop to trigger sequential prompt downloads smoothly
      setTimeout(() => {
        downloadFile(file);
      }, index * 250);
    });
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title block */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-655 shrink-0">
          <FileImage className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{batch5Image.jpgToPngTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{batch5Image.jpgToPngDesc}</p>
        </div>
      </div>

      {/* Standard alerts */}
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

      {/* Drag & drop or click file selection layout */}
      <div className="border-2 border-dashed border-slate-200 hover:border-amber-400 rounded-2xl p-8 text-center transition-all relative group bg-slate-50/50 mb-6">
        <input
          type="file"
          multiple
          accept="image/jpeg,image/jpg,image/webp"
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
          {/* Advanced config layout box */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
            <div className="flex items-center space-x-2 text-amber-700">
              <Sliders className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest font-mono">
                {batch5Image.dimensions}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">{batch5Image.resizeBy}</label>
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
              </div>

              {resizeMode !== "none" && (
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5">
                    {resizeMode === "width" && batch5Image.width}
                    {resizeMode === "height" && batch5Image.height}
                    {resizeMode === "percentage" && batch5Image.percentage}
                  </label>
                  <div className="flex items-center space-x-2">
                    <NumericInput
                      min={resizeMode === "percentage" ? 5 : 50}
                      max={resizeMode === "percentage" ? 200 : 8000}
                      integer
                      fallback={100}
                      value={resizeValue}
                      onValueChange={setResizeValue}
                      className="w-full text-xs p-2.5 bg-white border border-slate-200 hover:border-slate-350 focus:outline-none rounded-lg font-mono font-medium"
                    />
                    <span className="text-xs font-semibold text-slate-400 shrink-0">
                      {resizeMode === "percentage" ? "%" : "px"}
                    </span>
                  </div>
                </div>
              )}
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

            {/* List columns */}
            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-150 transition-colors gap-3"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img
                      src={file.dataUrl}
                      alt="Local thumbnail preview"
                      className="w-12 h-12 rounded-lg border border-slate-200 object-cover shrink-0 bg-white"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-700 truncate max-w-sm">
                        {file.name}.jpg
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono mt-0.5">
                        <span>{formatSize(file.size)}</span>
                        <span>•</span>
                        <span>{file.width} × {file.height} px</span>
                        {file.status === "success" && (
                          <>
                            <span className="text-slate-300">•</span>
                            <span className="text-emerald-500 font-bold bg-emerald-50 px-1 py-0.5 rounded">{et.pngConvertedBadge}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end space-x-2 shrink-0">
                    {/* File conversion status indicator badge */}
                    <div className="text-xs font-semibold mr-1">
                      {file.status === "converting" && (
                        <span className="text-amber-500 flex items-center gap-1">
                          <RefreshCw className="w-3 h-3 animate-spin" /> {batch5Image.processing}
                        </span>
                      )}
                      {file.status === "error" && (
                        <span className="text-red-500 font-bold">{file.error || et.aborted}</span>
                      )}
                      {file.status === "success" && (
                        <span className="text-emerald-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> {et.ready}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-1.5">
                      {file.status === "success" && file.convertedDataUrl ? (
                        <button
                          onClick={() => downloadFile(file)}
                          className="p-1 px-2 text-xs font-bold rounded-lg bg-emerald-500 hover:bg-emerald-600 border border-emerald-505 text-white flex items-center gap-1 shadow-sm cursor-pointer"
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
                          {batch5Image.convertJpgToPng}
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

            {/* Main call to actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3">
              <button
                onClick={handleConvertAll}
                disabled={files.length === 0 || isProcessing}
                className="bg-amber-500 hover:bg-amber-550 active:bg-amber-600 text-white font-bold py-3 px-5 rounded-xl transition shadow hover:shadow-md flex items-center justify-center space-x-2 text-xs sm:text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{batch5Image.processing}</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    <span>{batch5Image.convertJpgToPng} ({files.length})</span>
                  </>
                )}
              </button>

              <button
                onClick={downloadAll}
                disabled={files.filter(f => f.status === "success").length === 0}
                className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 font-bold py-3 px-5 rounded-xl transition text-white border border-slate-800 flex items-center justify-center space-x-2 text-xs sm:text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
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

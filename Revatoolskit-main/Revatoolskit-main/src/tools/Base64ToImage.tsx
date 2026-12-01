import React, { useState, useEffect } from "react";
import { Clipboard, Download, Eye, AlertCircle, RefreshCw, FileImage, Trash2, CheckCircle, Image as ImageIcon } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function Base64ToImage() {
  const { batch5Image } = useI18n();
  const [base64Input, setBase64Input] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const [metadata, setMetadata] = useState<{
    mimeType: string;
    ext: string;
    sizeBytes: number;
    dimensions: { width: number; height: number } | null;
    isRaw: boolean;
    dataUrl: string;
  } | null>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const parseBase64 = async (inputStr: string) => {
    setErrorMsg(null);
    setMetadata(null);
    setIsSuccess(false);

    let trimmed = inputStr.trim();
    if (!trimmed) return;

    let isRaw = true;
    let mimeType = "image/png"; // Default to PNG if raw
    let encodingData = trimmed;

    // Detect if input has standard Data URI structure
    const dataUriMatch = trimmed.match(/^data:([^;]+);base64,(.+)$/s);
    if (dataUriMatch) {
      mimeType = dataUriMatch[1];
      encodingData = dataUriMatch[2].trim();
      isRaw = false;
    }

    // Accept only browser-safe raster image types. SVG is excluded because it can contain
    // active content and external references when saved or opened outside an image context.
    const allowedTypes = ["image/png", "image/jpeg", "image/webp", "image/gif"];
    if (!allowedTypes.includes(mimeType)) {
      setErrorMsg("Only PNG, JPG/JPEG, WebP and GIF image data is supported. SVG is not accepted.");
      return;
    }

    const cleanedBase64Payload = encodingData.replace(/\s/g, "");
    const base64Regex = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
    if (!cleanedBase64Payload || !base64Regex.test(cleanedBase64Payload)) {
      setErrorMsg("The input content does not appear to be a valid Base64 string. Please verify its padding and characters.");
      return;
    }

    const padLength = (cleanedBase64Payload.match(/=/g) || []).length;
    const sizeBytes = Math.floor((cleanedBase64Payload.length * 3) / 4) - padLength;
    if (sizeBytes <= 0 || sizeBytes > 20 * 1024 * 1024) {
      setErrorMsg("Decoded image data must be greater than 0 bytes and no larger than 20 MB.");
      return;
    }

    const resolvedDataUrl = isRaw ? `data:${mimeType};base64,${cleanedBase64Payload}` : `data:${mimeType};base64,${cleanedBase64Payload}`;

    // Build dimensions and test image loading
    try {
      const img = new Image();
      const loadPromise = new Promise<{ width: number; height: number }>((resolve, reject) => {
        img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
        img.onerror = () => reject(new Error("Unable to parse base64 payload into a visual image."));
      });
      img.src = resolvedDataUrl;
      const dimensions = await loadPromise;
      if (!dimensions.width || !dimensions.height || dimensions.width * dimensions.height > 20000000) {
        throw new Error("Image dimensions are invalid or exceed the 20-megapixel limit.");
      }

      let ext = mimeType.split("/")[1] || "png";
      if (ext === "svg+xml") ext = "svg";

      setMetadata({
        mimeType,
        ext,
        sizeBytes,
        dimensions,
        isRaw,
        dataUrl: resolvedDataUrl,
      });
      setIsSuccess(true);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to render visual image from Base64 source.");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (base64Input.trim()) {
        parseBase64(base64Input);
      } else {
        setMetadata(null);
        setErrorMsg(null);
        setIsSuccess(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [base64Input]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setBase64Input(text);
    } catch (err) {
      setErrorMsg("Please paste the Base64 string directly into the text editor box.");
    }
  };

  const handleClear = () => {
    setBase64Input("");
    setMetadata(null);
    setErrorMsg(null);
    setIsSuccess(false);
  };

  const downloadImageFile = () => {
    if (!metadata) return;
    const link = document.createElement("a");
    link.href = metadata.dataUrl;
    link.download = `decoded_image_${Date.now()}.${metadata.ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-500 shrink-0">
          <ImageIcon className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{batch5Image.base64ToImageTitle}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{batch5Image.base64ToImageDesc}</p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-xs font-semibold flex items-start gap-2.5 mb-6 animate-fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {isSuccess && metadata && (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-700 text-xs font-semibold flex items-start gap-2.5 mb-6 animate-fade-in">
          <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>Extracted {metadata.mimeType.toUpperCase()} image. Calculated file weight: {formatSize(metadata.sizeBytes)}. Ready for local saving.</span>
        </div>
      )}

      {/* Input area */}
      <div className="space-y-2 mb-6">
        <div className="flex justify-between items-center">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{batch5Image.pasteBase64Label}</label>
          <div className="flex space-x-2">
            <button
              onClick={handlePaste}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition cursor-pointer"
            >
              {batch5Image.pasteClipboard}
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={handleClear}
              className="text-xs font-bold text-red-500 hover:text-red-700 transition cursor-pointer"
            >
              {batch5Image.clearArea}
            </button>
          </div>
        </div>

        <textarea
          value={base64Input}
          onChange={(e) => setBase64Input(e.target.value)}
          placeholder={batch5Image.pasteBase64Placeholder}
          rows={7}
          className="w-full text-xs font-mono p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white resize-y transition-all"
        />
      </div>

      {metadata && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {/* Visual representation */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">{batch5Image.visualLiveRender}</span>
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 h-72 flex items-center justify-center p-4">
              <div 
                className="absolute inset-0 opacity-10" 
                style={{ 
                  backgroundImage: "radial-gradient(#000000 1px, transparent 1px)", 
                  backgroundSize: "16px 16px" 
                }} 
              />
              <img
                src={metadata.dataUrl}
                alt="Decoded Visual Output"
                className="max-h-full max-w-full object-contain z-10 shadow-lg rounded-lg border border-slate-100"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Properties & Save Console */}
          <div className="flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">{batch5Image.imageAssetParameters}</span>
              
              <div className="bg-slate-50 border border-slate-150 rounded-2xl p-5 space-y-3.5">
                <div className="flex justify-between text-xs pb-2 border-b border-slate-200">
                  <span className="text-slate-500 font-medium">{batch5Image.renderedDimension}</span>
                  <span className="font-mono font-bold text-slate-700">
                    {metadata.dimensions ? `${metadata.dimensions.width} × ${metadata.dimensions.height} px` : "Unknown"}
                  </span>
                </div>
                <div className="flex justify-between text-xs pb-2 border-b border-slate-200">
                  <span className="text-slate-500 font-medium">{batch5Image.outputMimeType}</span>
                  <span className="font-mono font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded uppercase text-[10px]">
                    {metadata.mimeType}
                  </span>
                </div>
                <div className="flex justify-between text-xs pb-2 border-b border-slate-200">
                  <span className="text-slate-500 font-medium">{batch5Image.computedFileSize}</span>
                  <span className="font-mono font-bold text-slate-700">{formatSize(metadata.sizeBytes)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 font-medium">{batch5Image.inputType}</span>
                  <span className="font-mono font-bold text-slate-700">
                    {metadata.isRaw ? batch5Image.rawPayload : batch5Image.standardDataUri}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={downloadImageFile}
              className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-5 rounded-xl transition shadow hover:shadow-md flex items-center justify-center space-x-2 text-xs sm:text-sm cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{batch5Image.downloadImageFile} (.{(metadata.ext || "png").toLowerCase()})</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

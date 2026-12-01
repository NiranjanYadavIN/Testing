import React, { useState, useRef, useEffect } from "react";
import { Upload, X, Copy, Check, Info, FileText, Image as ImageIcon, Sparkles, Sliders, ArrowRight } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function ImageToBase64() {
  const { batch5Image } = useI18n();
  const [imageFile, setImageFile] = useState<{
    name: string;
    originalSize: number;
    originalWidth: number;
    originalHeight: number;
    previewUrl: string;
  } | null>(null);

  const [scale, setScale] = useState<number>(100);
  const [base64Output, setBase64Output] = useState<string>("");
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("image/png");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
    if (!allowedTypes.includes(selectedFile.type)) {
      setErrorMsg("Please select a PNG, JPG/JPEG or WebP image. SVG and animated formats are not supported.");
      e.target.value = "";
      return;
    }
    if (selectedFile.size > 20 * 1024 * 1024) {
      setErrorMsg("The image exceeds the 20 MB file-size limit.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setErrorMsg("The image file returned no readable data.");
        return;
      }
      const img = new Image();
      img.onload = () => {
        const width = img.naturalWidth;
        const height = img.naturalHeight;
        if (!width || !height || width * height > 20000000) {
          setErrorMsg("Image dimensions are invalid or exceed the 20-megapixel limit.");
          return;
        }
        setMimeType(selectedFile.type);
        setImageFile({
          name: selectedFile.name,
          originalSize: selectedFile.size,
          originalWidth: width,
          originalHeight: height,
          previewUrl: reader.result as string,
        });
      };
      img.onerror = () => setErrorMsg("Failed to decode the selected image.");
      img.src = reader.result;
    };
    reader.onerror = () => setErrorMsg("The image file could not be read.");
    reader.onabort = () => setErrorMsg("Image file reading was cancelled.");
    reader.readAsDataURL(selectedFile);
    e.target.value = "";
  };

  // Regeneration of base64 when file, scale, or layout options change
  useEffect(() => {
    if (!imageFile) {
      setBase64Output("");
      return;
    }

    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          setBase64Output(imageFile.previewUrl);
          return;
        }

        const width = Math.max(1, Math.round(img.naturalWidth * (scale / 100)));
        const height = Math.max(1, Math.round(img.naturalHeight * (scale / 100)));
        if (width * height > 20000000) {
          setErrorMsg("The resized image exceeds the 20-megapixel processing limit.");
          return;
        }
        canvas.width = width;
        canvas.height = height;

        ctx.drawImage(img, 0, 0, width, height);
        const dataUrlOutput = canvas.toDataURL(mimeType);
        setBase64Output(dataUrlOutput);
      } catch (err) {
        // Fall back to original file base64 if canvas drawing fails due to security
        setBase64Output(imageFile.previewUrl);
      }
    };
    img.onerror = () => setErrorMsg("Failed to decode the image for Base64 conversion.");
    img.src = imageFile.previewUrl;
  }, [imageFile, scale, mimeType]);

  const removeFile = () => {
    setImageFile(null);
    setBase64Output("");
    setErrorMsg(null);
    setScale(100);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 1800);
  };

  // Formats to select
  const getRawBase64 = () => {
    if (!base64Output) return "";
    const index = base64Output.indexOf(",");
    return index !== -1 ? base64Output.substring(index + 1) : base64Output;
  };

  const getHTMLImgTag = () => {
    return `<img src="${base64Output}" alt="${imageFile ? imageFile.name.split(".")[0] : "image"}" />`;
  };

  const getCSSBackground = () => {
    return `.custom-bg {\n  background-image: url("${base64Output}");\n}`;
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      {/* Title block */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-rose-50 rounded-2xl text-rose-500 shrink-0">
          <FileText className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">{batch5Image.imageToBase64Title}</h2>
          <p className="text-slate-500 text-xs sm:text-sm">{batch5Image.imageToBase64Desc}</p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-xs font-semibold flex items-start gap-2.5 mb-6">
          <X className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Drag & Drop or Click */}
      {!imageFile ? (
        <div className="border-2 border-dashed border-slate-200 hover:border-rose-400 rounded-2xl p-8 text-center transition-all relative group bg-slate-50/50">
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            ref={fileInputRef}
            className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
          />
          <div className="space-y-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
              <Upload className="w-5 h-5 text-slate-400 group-hover:text-rose-500" />
            </div>
            <div className="text-sm font-semibold text-slate-700 font-display">
              {batch5Image.dragDropOrClick}
            </div>
            <p className="text-slate-400 text-xs">
              {batch5Image.supportsFormats}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Layout control and scaling options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/80 border border-slate-200 p-5 rounded-2xl">
            {/* Visual preview */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold text-slate-500 font-mono">
                <span>{batch5Image.preview}</span>
                <button
                  onClick={removeFile}
                  className="text-red-500 hover:text-red-700 flex items-center gap-1 font-bold transition cursor-pointer"
                >
                  <X className="w-3 h-3" /> {batch5Image.clear}
                </button>
              </div>
              <div className="relative rounded-xl overflow-hidden bg-white border border-slate-200 h-44 flex items-center justify-center p-2 shadow-inner">
                <img
                  src={imageFile.previewUrl}
                  alt={imageFile.name}
                  className="max-h-full max-w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-[10px] text-slate-500 font-mono flex flex-wrap justify-between">
                <span>{imageFile.name}</span>
                <span>{imageFile.originalWidth} × {imageFile.originalHeight} px • {formatSize(imageFile.originalSize)}</span>
              </div>
            </div>

            {/* Scale optimizer slider */}
            <div className="flex flex-col justify-center space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-600 font-display flex items-center gap-1.5 mb-1">
                  <Sliders className="w-4 h-4 text-rose-500" />
                  <span>{batch5Image.percentage}</span>
                </h4>
                <p className="text-[11px] text-slate-500">
                  {batch5Image.supportsFormats}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono font-bold text-slate-600">
                  <span>{batch5Image.percentage}</span>
                  <span className="text-rose-600">{scale}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={scale}
                  onChange={(e) => setScale(parseInt(e.target.value) || 100)}
                  className="w-full accent-rose-500 cursor-pointer"
                />
                {scale < 100 && (
                  <p className="text-[9px] text-emerald-600 font-bold font-mono">
                    ✓ Optimized length to approx. {formatSize(Math.round(base64Output.length * 0.75))}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Outputs layout */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold text-slate-450 uppercase tracking-wider">{batch5Image.preview}</h3>

            {/* Standard Data URI */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-650 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                  <span>{batch5Image.dataUriFormat}</span>
                </span>
                <button
                  onClick={() => handleCopy(base64Output, "datauri")}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded transition-all border flex items-center gap-1 cursor-pointer ${
                    copiedType === "datauri"
                      ? "bg-emerald-50 border-emerald-300 text-emerald-600"
                      : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600"
                  }`}
                >
                  {copiedType === "datauri" ? (
                    <>
                      <Check className="w-3 h-3" /> {batch5Image.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> {batch5Image.copyDataUri}
                    </>
                  )}
                </button>
              </div>
              <textarea
                readOnly
                value={base64Output}
                className="w-full h-16 font-mono text-[10px] p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none select-all resize-none"
              />
            </div>

            {/* Raw String */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-650 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                  <span>{batch5Image.copyBase64}</span>
                </span>
                <button
                  onClick={() => handleCopy(getRawBase64(), "raw")}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded transition-all border flex items-center gap-1 cursor-pointer ${
                    copiedType === "raw"
                      ? "bg-emerald-50 border-emerald-300 text-emerald-600"
                      : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600"
                  }`}
                >
                  {copiedType === "raw" ? (
                    <>
                      <Check className="w-3 h-3" /> {batch5Image.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> {batch5Image.copyBase64}
                    </>
                  )}
                </button>
              </div>
              <textarea
                readOnly
                value={getRawBase64()}
                className="w-full h-16 font-mono text-[10px] p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none select-all resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* HTML Tag */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-600">{batch5Image.htmlImgFormat}</span>
                  <button
                    onClick={() => handleCopy(getHTMLImgTag(), "html")}
                    className="text-[10px] font-bold text-indigo-500 hover:text-indigo-700 transition cursor-pointer"
                  >
                    {copiedType === "html" ? `✓ ${batch5Image.copied}` : batch5Image.copyHtmlTag}
                  </button>
                </div>
                <pre className="p-3 bg-slate-900 border border-slate-800 text-teal-400 font-mono text-[9px] rounded-lg overflow-x-auto h-20 shadow-inner">
                  {getHTMLImgTag()}
                </pre>
              </div>

              {/* CSS Rule */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-600">{batch5Image.cssBgFormat}</span>
                  <button
                    onClick={() => handleCopy(getCSSBackground(), "css")}
                    className="text-[10px] font-bold text-indigo-500 hover:text-indigo-700 transition cursor-pointer"
                  >
                    {copiedType === "css" ? `✓ ${batch5Image.copied}` : batch5Image.copyCssBg}
                  </button>
                </div>
                <pre className="p-3 bg-slate-900 border border-slate-800 text-fuchsia-400 font-mono text-[9px] rounded-lg overflow-x-auto h-20 shadow-inner">
                  {getCSSBackground()}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

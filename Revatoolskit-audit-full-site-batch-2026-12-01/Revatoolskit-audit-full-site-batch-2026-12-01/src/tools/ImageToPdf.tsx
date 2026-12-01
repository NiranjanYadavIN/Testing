import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, X, ArrowUp, ArrowDown, Image as ImageIcon, CheckCircle, AlertCircle, Download, RefreshCw, FileText } from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

interface ImageFile {
  id: string;
  name: string;
  size: number;
  dataUrl: string;
  type: string;
}

export default function ImageToPdf() {
  const { batch5Image, lang, batch14 } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [images, setImages] = useState<ImageFile[]>([]);
  const [pageSize, setPageSize] = useState<"A4" | "LETTER">("A4");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [margin, setMargin] = useState<"none" | "small" | "large">("small");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const loadedImages: ImageFile[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
        setErrorMessage(et.selectOnlyImages);
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setErrorMessage(file.name + " exceeds the 10 MB per-image limit.");
        continue;
      }
      const currentBytes = images.reduce((sum, image) => sum + image.size, 0) +
        loadedImages.reduce((sum, image) => sum + image.size, 0);
      if (images.length + loadedImages.length >= 20 || currentBytes + file.size > 50 * 1024 * 1024) {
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

        loadedImages.push({
          id: crypto.randomUUID(),
          name: file.name,
          size: file.size,
          dataUrl,
          type: file.type
        });
      } catch (err) {
        console.error(err);
        setErrorMessage(`${et.couldNotReadFile} "${file.name}".`);
      }
    }

    setImages((prev) => [...prev, ...loadedImages]);
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
    setSuccessMessage(null);
  };

  const moveImage = (index: number, direction: "up" | "down") => {
    const newImages = [...images];
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newImages.length) return;

    const temp = newImages[index];
    newImages[index] = newImages[targetIdx];
    newImages[targetIdx] = temp;
    setImages(newImages);
    setSuccessMessage(null);
  };

  const convertImageToJpegBuffer = (dataUrl: string): Promise<ArrayBuffer> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = async () => {
        try {
          if (img.naturalWidth * img.naturalHeight > 20000000) {
            throw new Error("Image dimensions exceed the 20-megapixel processing limit.");
          }
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Could not construct 2D surface.");
          
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);

          const jpegBlob = await new Promise<Blob>((resolveBlob, rejectBlob) => {
            canvas.toBlob((blob) => {
              if (blob) resolveBlob(blob);
              else rejectBlob(new Error("Could not encode the image as JPEG."));
            }, "image/jpeg", 0.92);
          });
          resolve(await jpegBlob.arrayBuffer());
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error("Could not decode image stream."));
      img.src = dataUrl;
    });
  };

  const handleConvert = async () => {
    if (images.length === 0) {
      setErrorMessage(et.selectAtLeastOneImage);
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const pdfDoc = await PDFDocument.create();

      // Page dimensions
      // A4: 595.27 x 841.89 points. US Letter: 612 x 792 points.
      let pWidth = pageSize === "A4" ? 595.27 : 612;
      let pHeight = pageSize === "A4" ? 841.89 : 792;

      if (orientation === "landscape") {
        const temp = pWidth;
        pWidth = pHeight;
        pHeight = temp;
      }

      // Margins
      let marginVal = 20;
      if (margin === "none") marginVal = 0;
      if (margin === "large") marginVal = 45;

      const innerWidth = pWidth - marginVal * 2;
      const innerHeight = pHeight - marginVal * 2;

      for (const image of images) {
        // Embed image safely by converting to standardized JPEG buffer
        const jpegBuffer = await convertImageToJpegBuffer(image.dataUrl);
        const embeddedImg = await pdfDoc.embedJpg(jpegBuffer);

        const imgWidth = embeddedImg.width;
        const imgHeight = embeddedImg.height;

        // Proportional scale to fit in workspace margins
        const scaleFactor = Math.min(innerWidth / imgWidth, innerHeight / imgHeight);
        const finalWidth = imgWidth * scaleFactor;
        const finalHeight = imgHeight * scaleFactor;

        // Centering math coordinates
        const xOffset = marginVal + (innerWidth - finalWidth) / 2;
        const yOffset = marginVal + (innerHeight - finalHeight) / 2;

        const page = pdfDoc.addPage([pWidth, pHeight]);
        page.drawImage(embeddedImg, {
          x: xOffset,
          y: yOffset,
          width: finalWidth,
          height: finalHeight
        });
      }

      const pdfBytes = await pdfDoc.save();

      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Images_Compiled_${Date.now().toString().slice(-6)}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setSuccessMessage(`${et.pdfSuccessConvert} (${images.length})`);
    } catch (err) {
      console.error(err);
      setErrorMessage(et.pdfPackError);
    } finally {
      setIsProcessing(false);
    }
  };

  const clearAll = () => {
    setImages([]);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-600">
          <ImageIcon className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-display font-extrabold text-slate-900">{batch5Image.imageToPdfTitle}</h2>
          <p className="text-slate-500 text-xs">{batch5Image.imageToPdfDesc}</p>
        </div>
      </div>

      {/* Notifications */}
      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-xs font-medium flex items-start gap-2.5 mb-6">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-700 text-xs font-medium flex items-start gap-2.5 mb-6">
          <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Drag & drop or click selection zone */}
      <div className="border-2 border-dashed border-slate-200 hover:border-amber-400 rounded-2xl p-8 text-center transition-all relative group bg-slate-50/50 mb-6">
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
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

      {images.length > 0 && (
        <div className="space-y-6">
          {/* Image layout configurations */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
            <span className="block text-xs font-bold text-slate-600 uppercase tracking-widest font-mono">
              {batch5Image.pageSize}
            </span>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Page Format */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-500">{batch5Image.pageSize}</label>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(e.target.value as "A4" | "LETTER")}
                  className="w-full text-xs p-2.5 bg-white border border-slate-250 focus:outline-none rounded-lg"
                >
                  <option value="A4">A4</option>
                  <option value="LETTER">{batch14.letterPaperSize}</option>
                </select>
              </div>

              {/* Orientation */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-500">{batch5Image.orientation}</label>
                <select
                  value={orientation}
                  onChange={(e) => setOrientation(e.target.value as "portrait" | "landscape")}
                  className="w-full text-xs p-2.5 bg-white border border-slate-250 focus:outline-none rounded-lg"
                >
                  <option value="portrait">{batch5Image.portrait}</option>
                  <option value="landscape">{batch5Image.landscape}</option>
                </select>
              </div>

              {/* Margins */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-500">{batch5Image.margins}</label>
                <select
                  value={margin}
                  onChange={(e) => setMargin(e.target.value as "none" | "small" | "large")}
                  className="w-full text-xs p-2.5 bg-white border border-slate-250 focus:outline-none rounded-lg"
                >
                  <option value="none">{batch5Image.marginNone}</option>
                  <option value="small">{batch5Image.marginSmall}</option>
                  <option value="large">{batch5Image.marginLarge}</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                {batch5Image.selectFiles} ({images.length})
              </span>
              <button
                onClick={clearAll}
                className="text-xs font-bold text-red-500 hover:text-red-700 transition cursor-pointer"
              >
                {batch5Image.clear}
              </button>
            </div>

            {/* List columns */}
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {images.map((img, index) => (
                <div
                  key={img.id}
                  className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-150 transition-colors"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img
                      src={img.dataUrl}
                      alt="Thumbnail preview"
                      className="w-12 h-12 rounded-lg border border-slate-205 object-cover shrink-0 bg-white"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-700 truncate max-w-sm">
                        {img.name}
                      </p>
                      <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-mono mt-0.5">
                        <span>{formatSize(img.size)}</span>
                        <span>•</span>
                        <span>{et.pageLabel} {index + 1}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 shrink-0">
                    <button
                      disabled={index === 0}
                      onClick={() => moveImage(index, "up")}
                      className="p-1 px-1.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-500 disabled:opacity-40 disabled:hover:bg-white cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      disabled={index === images.length - 1}
                      onClick={() => moveImage(index, "down")}
                      className="p-1 px-1.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-500 disabled:opacity-40 disabled:hover:bg-white cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeImage(img.id)}
                      className="p-1 px-1.5 rounded bg-white hover:bg-red-50 border border-slate-200 hover:border-red-200 text-slate-400 hover:text-red-650 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleConvert}
              disabled={images.length === 0 || isProcessing}
              className="w-full mt-4 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2 text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{batch5Image.processing}</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>{batch5Image.generatePdf} ({images.length})</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

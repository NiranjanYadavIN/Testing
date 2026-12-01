import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, FileText, X, ArrowUp, ArrowDown, Layers, CheckCircle, AlertCircle, Download, RefreshCw } from "lucide-react";
import { useI18n } from "../i18n/context";

interface OriginalFile {
  id: string;
  name: string;
  size: number;
  buffer: ArrayBuffer;
  pageCount: number;
}

export default function PdfMerger() {
  const { batch6PdfSeo: t } = useI18n();
  const [files, setFiles] = useState<OriginalFile[]>([]);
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

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    const loadedFiles: OriginalFile[] = [];
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) {
        setErrorMessage(t.onlyPdfSupported);
        continue;
      }
      if (file.size > 50 * 1024 * 1024) {
        setErrorMessage(file.name + " is larger than the 50 MB per-file limit.");
        continue;
      }

      try {
        const buffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(buffer);
        const pageCount = pdfDoc.getPageCount();
        if (pageCount > 500) {
          setErrorMessage(file.name + " has more than 500 pages.");
          continue;
        }

        loadedFiles.push({
          id: `${Date.now()}-${i}-${crypto.randomUUID()}`,
          name: file.name,
          size: file.size,
          buffer,
          pageCount
        });
      } catch (err) {
        console.error(err);
        setErrorMessage(t.couldNotLoadPdf);
      }
    }

    const totalBytes =
      files.reduce((sum, file) => sum + file.size, 0) +
      loadedFiles.reduce((sum, file) => sum + file.size, 0);
    if (totalBytes > 100 * 1024 * 1024) {
      setErrorMessage("The combined PDF files must be 100 MB or smaller.");
      return;
    }
    setFiles([...files, ...loadedFiles]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    setSuccessMessage(null);
  };

  const moveFile = (index: number, direction: "up" | "down") => {
    const newFiles = [...files];
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newFiles.length) return;

    // Swap
    const temp = newFiles[index];
    newFiles[index] = newFiles[targetIdx];
    newFiles[targetIdx] = temp;
    setFiles(newFiles);
    setSuccessMessage(null);
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setErrorMessage(t.pdfMergerErrorMin);
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        // Load file to extract pages
        const srcPdf = await PDFDocument.load(file.buffer);
        const pages = await mergedPdf.copyPages(srcPdf, srcPdf.getPageIndices());
        pages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      
      // Trigger browser download
      const blob = new Blob([mergedPdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Merged_Document_${Date.now().toString().slice(-6)}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setSuccessMessage(t.pdfMergerSuccess.replace("{count}", files.length.toString()));
    } catch (err) {
      console.error(err);
      setErrorMessage(t.pdfMergerErrorProcess);
    } finally {
      setIsProcessing(false);
    }
  };

  const clearAll = () => {
    setFiles([]);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-600">
          <Layers className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-display font-extrabold text-slate-900">{t.pdfMergerTitle}</h2>
          <p className="text-slate-500 text-xs">{t.pdfMergerDesc}</p>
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
          accept=".pdf"
          onChange={handleFileChange}
          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
        />
        <div className="space-y-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
            <Upload className="w-5 h-5 text-slate-400 group-hover:text-amber-500" />
          </div>
          <div className="text-sm font-semibold text-slate-700">
            {t.pdfMergerDragDrop}
          </div>
          <p className="text-slate-400 text-xs">
            {t.pdfMergerHelp}
          </p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              {t.pdfMergerQueue} ({files.length})
            </span>
            <button
              onClick={clearAll}
              className="text-xs font-bold text-red-500 hover:text-red-700 transition"
            >
              {t.pdfMergerClearAll}
            </button>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {files.map((file, index) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-150 transition-colors"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="p-2 bg-white rounded-lg border border-slate-200 shrink-0">
                    <FileText className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-700 truncate max-w-sm sm:max-w-md">
                      {file.name}
                    </p>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-mono mt-0.5">
                      <span>{formatSize(file.size)}</span>
                      <span>•</span>
                      <span>{file.pageCount} {t.totalPages}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-1 shrink-0">
                  <button
                    disabled={index === 0}
                    onClick={() => moveFile(index, "up")}
                    className="p-1 px-1.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-500 disabled:opacity-40 disabled:hover:bg-white"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    disabled={index === files.length - 1}
                    onClick={() => moveFile(index, "down")}
                    className="p-1 px-1.5 rounded bg-white hover:bg-slate-200 border border-slate-200 text-slate-500 disabled:opacity-40 disabled:hover:bg-white"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => removeFile(file.id)}
                    className="p-1 px-1.5 rounded bg-white hover:bg-red-50 border border-slate-200 hover:border-red-200 text-slate-400 hover:text-red-650"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleMerge}
            disabled={files.length < 2 || isProcessing}
            className="w-full mt-4 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2 text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{t.pdfMergerProcessing}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>{t.pdfMergerButton} ({files.length})</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

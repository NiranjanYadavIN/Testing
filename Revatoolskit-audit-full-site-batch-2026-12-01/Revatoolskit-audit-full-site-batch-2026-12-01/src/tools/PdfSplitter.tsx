import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import { getPdfBaseName, parsePdfPageRanges } from "../lib/pdf-utils";
import { Upload, FileText, CheckCircle, AlertCircle, Download, RefreshCw, Scissors, Grid } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function PdfSplitter() {
  const { batch6PdfSeo: t } = useI18n();
  const [file, setFile] = useState<{ name: string; size: number; buffer: ArrayBuffer; pageCount: number } | null>(null);
  const [splitMode, setSplitMode] = useState<"all" | "custom">("all");
  const [customRange, setCustomRange] = useState<string>("1-2");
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
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const selectedFile = files[0];
    setFile(null);
    if (selectedFile.size > 50 * 1024 * 1024) {
      setErrorMessage("PDF files must be 50 MB or smaller.");
      return;
    }
    if (selectedFile.type !== "application/pdf" && !/\.pdf$/i.test(selectedFile.name)) {
      setErrorMessage(t.onlyPdfSupported);
      return;
    }

    try {
      const buffer = await selectedFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(buffer);
      const pageCount = pdfDoc.getPageCount();
      if (pageCount > 500) {
        setErrorMessage("This tool supports PDFs with up to 500 pages.");
        return;
      }

      setFile({
        name: selectedFile.name,
        size: selectedFile.size,
        buffer,
        pageCount
      });
      // prefill custom range suggestion if there are pages
      setCustomRange(pageCount > 1 ? `1-${Math.min(2, pageCount)}` : "1");
    } catch (err) {
      console.error(err);
      setErrorMessage(t.couldNotLoadPdf);
    }
  };

  const handleSplitAll = async () => {
    if (!file) return;
    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const srcPdf = await PDFDocument.load(file.buffer);
      const zip = new JSZip();
      const baseName = getPdfBaseName(file.name);

      for (let index = 0; index < file.pageCount; index += 1) {
        const pagePdf = await PDFDocument.create();
        const [copiedPage] = await pagePdf.copyPages(srcPdf, [index]);
        pagePdf.addPage(copiedPage);
        const pageBytes = await pagePdf.save();
        zip.file(baseName + "_page_" + (index + 1) + ".pdf", pageBytes);
      }

      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });
      const url = URL.createObjectURL(zipBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = baseName + "_pages.zip";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setSuccessMessage(t.pdfSplitterSuccessAll.replace("{count}", file.pageCount.toString()));
    } catch (err) {
      console.error(err);
      setErrorMessage(t.pdfSplitterErrorGen);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSplitCustom = async () => {
    if (!file) return;
    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const targetPages = parsePdfPageRanges(customRange, file.pageCount);
      const srcPdf = await PDFDocument.load(file.buffer);
      const splitPdf = await PDFDocument.create();
      const copiedPages = await splitPdf.copyPages(srcPdf, targetPages.map((page) => page - 1));
      copiedPages.forEach((page) => splitPdf.addPage(page));

      const splitBytes = await splitPdf.save();
      const blob = new Blob([splitBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = getPdfBaseName(file.name) + "_split_extract.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setSuccessMessage(t.pdfSplitterSuccessCustom.replace("{range}", customRange));
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || t.pdfSplitterRangeHelp);
    } finally {
      setIsProcessing(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setErrorMessage(null);
    setSuccessMessage(null);
    setCustomRange("1-2");
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-red-50 rounded-2xl text-red-650">
          <Scissors className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-display font-extrabold text-slate-900">{t.pdfSplitterTitle}</h2>
          <p className="text-slate-500 text-xs text-left">{t.pdfSplitterDesc}</p>
        </div>
      </div>

      {/* Warnings */}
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

      {!file ? (
        <div className="border-2 border-dashed border-slate-200 hover:border-red-400 rounded-2xl p-8 text-center transition-all relative group bg-slate-50/50 mb-6">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
          />
          <div className="space-y-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
              <Upload className="w-5 h-5 text-slate-400 group-hover:text-red-500" />
            </div>
            <div className="text-sm font-semibold text-slate-700">
              {t.pdfSplitterDragDrop}
            </div>
            <p className="text-slate-400 text-xs">
              {t.pdfSplitterHelp}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* File details panel */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 shrink-0">
                <FileText className="w-5 h-5 text-red-500" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate max-w-sm">
                  {file.name}
                </p>
                <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono mt-0.5">
                  <span>{formatSize(file.size)}</span>
                  <span>•</span>
                  <span>{file.pageCount} {t.totalPages}</span>
                </div>
              </div>
            </div>
            <button
              onClick={clearFile}
              className="text-xs font-bold text-red-500 hover:text-red-700 transition px-3 py-1.5 bg-white hover:bg-slate-100 rounded-lg border border-slate-250 cursor-pointer"
            >
              {t.cancel}
            </button>
          </div>

          {/* Setting options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              onClick={() => setSplitMode("all")}
              className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                splitMode === "all"
                  ? "border-red-500 bg-red-50/20"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center space-x-2.5 mb-2">
                <div className={`p-1.5 rounded-lg ${splitMode === "all" ? "bg-red-100 text-red-650" : "bg-slate-150 text-slate-500"}`}>
                  <FileText className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">{t.pdfSplitterExtractAll}</h3>
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                {t.pdfSplitterExtractAllDesc}
              </p>
            </div>

            <div
              onClick={() => setSplitMode("custom")}
              className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                splitMode === "custom"
                  ? "border-indigo-500 bg-indigo-50/20"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center space-x-2.5 mb-2">
                <div className={`p-1.5 rounded-lg ${splitMode === "custom" ? "bg-indigo-150 text-indigo-650" : "bg-slate-150 text-slate-500"}`}>
                  <Scissors className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">{t.pdfSplitterCustomRanges}</h3>
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                {t.pdfSplitterCustomRangesDesc}
              </p>
            </div>
          </div>

          {/* Configuration Forms */}
          {splitMode === "custom" && (
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest font-mono">
                {t.pdfSplitterDefineLabel}
              </label>
              <input
                type="text"
                value={customRange}
                onChange={(e) => setCustomRange(e.target.value)}
                placeholder={t.pdfSplitterDefinePlaceholder}
                className="w-full text-xs font-mono p-3 bg-white border border-slate-250 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded-xl"
              />
              <p className="text-slate-400 text-[10px]">
                {t.pdfSplitterDefineHelp}
              </p>
            </div>
          )}

          <button
            onClick={splitMode === "all" ? handleSplitAll : handleSplitCustom}
            disabled={isProcessing}
            className={`w-full bg-slate-900 border border-slate-800 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2 text-sm cursor-pointer disabled:opacity-50`}
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{t.pdfSplitterExtracting}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>
                  {splitMode === "all" ? t.pdfSplitterDownloadAllBtn : t.pdfSplitterDownloadCustomBtn}
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

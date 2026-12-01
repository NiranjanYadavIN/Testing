import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, FileText, CheckCircle, AlertCircle, Download, RefreshCw, Layers } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function PdfPageExtractor() {
  const { batch6PdfSeo: t } = useI18n();
  const [file, setFile] = useState<{ name: string; size: number; buffer: ArrayBuffer; pageCount: number } | null>(null);
  const [selectedPages, setSelectedPages] = useState<number[]>([]);
  const [rangeInput, setRangeInput] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1014;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setSelectedPages([]);
    setRangeInput("");
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const selectedFile = files[0];
    if (selectedFile.type !== "application/pdf" && !selectedFile.name.endsWith(".pdf")) {
      setErrorMessage(t.onlyPdfSupported);
      return;
    }

    try {
      const buffer = await selectedFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(buffer, { ignoreEncryption: true });
      const pageCount = pdfDoc.getPageCount();

      setFile({
        name: selectedFile.name,
        size: selectedFile.size,
        buffer,
        pageCount
      });

      // Default select page 1
      setSelectedPages([1]);
    } catch (err) {
      console.error(err);
      setErrorMessage(t.couldNotLoadPdf);
    }
  };

  const handleCheckboxToggle = (pageNum: number) => {
    setSuccessMessage(null);
    setErrorMessage(null);
    if (selectedPages.includes(pageNum)) {
      setSelectedPages((prev) => prev.filter((p) => p !== pageNum));
    } else {
      setSelectedPages((prev) => [...prev, pageNum].sort((a, b) => a - b));
    }
  };

  const selectAll = () => {
    if (!file) return;
    setSuccessMessage(null);
    const all = Array.from({ length: file.pageCount }, (_, i) => i + 1);
    setSelectedPages(all);
  };

  const selectNone = () => {
    setSuccessMessage(null);
    setSelectedPages([]);
  };

  const handleApplyRangeInput = () => {
    if (!file) return;
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const parsed: number[] = [];
      const parts = rangeInput.split(",");

      for (const part of parts) {
        const cleaned = part.trim();
        if (!cleaned) continue;

        if (cleaned.includes("-")) {
          const rangeParts = cleaned.split("-");
          const start = parseInt(rangeParts[0], 10);
          const end = parseInt(rangeParts[1], 10);
          if (isNaN(start) || isNaN(end) || start < 1 || end > file.pageCount || start > end) {
            throw new Error(`Invalid range sequence: "${cleaned}"`);
          }
          for (let i = start; i <= end; i++) {
            if (!parsed.includes(i)) parsed.push(i);
          }
        } else {
          const num = parseInt(cleaned, 10);
          if (isNaN(num) || num < 1 || num > file.pageCount) {
            throw new Error(`Invalid page element: "${cleaned}"`);
          }
          if (!parsed.includes(num)) parsed.push(num);
        }
      }

      if (parsed.length === 0) {
        throw new Error("No valid pages identified from range.");
      }

      setSelectedPages(parsed.sort((a, b) => a - b));
      setSuccessMessage(`Applied range! Selected ${parsed.length} pages.`);
    } catch (err: any) {
      setErrorMessage(err.message || t.pdfPageExtractorRangeHelp);
    }
  };

  const handleExtract = async () => {
    if (!file) return;
    if (selectedPages.length === 0) {
      setErrorMessage(t.pdfPageExtractorErrorSelect);
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    setTimeout(async () => {
      try {
        const srcPdf = await PDFDocument.load(file.buffer);
        const subPdf = await PDFDocument.create();

        // pdf-lib page indices are 0-indexed
        const indices = selectedPages.map((p) => p - 1);
        const copiedPages = await subPdf.copyPages(srcPdf, indices);
        copiedPages.forEach((page) => subPdf.addPage(page));

        const subBytes = await subPdf.save();

        const blob = new Blob([subBytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${file.name.replace(".pdf", "")}_extracted_pages.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setSuccessMessage(t.pdfPageExtractorSuccess.replace("{count}", selectedPages.length.toString()));
      } catch (err) {
        console.error(err);
        setErrorMessage(t.pdfPageExtractorErrorCorrupt);
      } finally {
        setIsProcessing(false);
      }
    }, 600);
  };

  const clearAll = () => {
    setFile(null);
    setSelectedPages([]);
    setRangeInput("");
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
          <h2 className="text-xl font-display font-extrabold text-slate-900">{t.pdfPageExtractorTitle}</h2>
          <p className="text-slate-500 text-xs text-left">{t.pdfPageExtractorDesc}</p>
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
        <div className="border-2 border-dashed border-slate-200 hover:border-amber-400 rounded-2xl p-8 text-center transition-all relative group bg-slate-50/50 mb-6">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
          />
          <div className="space-y-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
              <Upload className="w-5 h-5 text-slate-400 group-hover:text-amber-500" />
            </div>
            <div className="text-sm font-semibold text-slate-700">
              {t.pdfPageExtractorDragDrop}
            </div>
            <p className="text-slate-400 text-xs">
              {t.pdfPageExtractorHelp}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* File details */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 shrink-0">
                <FileText className="w-5 h-5 text-amber-500" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate max-w-sm">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  {t.fileSize}: {formatSize(file.size)} • {file.pageCount} {t.totalPages}
                </p>
              </div>
            </div>
            <button
              onClick={clearAll}
              className="text-xs font-bold text-red-500 hover:text-red-700 transition px-3 py-1.5 bg-white hover:bg-slate-100 rounded-lg border border-slate-250 cursor-pointer"
            >
              {t.cancel}
            </button>
          </div>

          {/* Range selection */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
              {t.pdfPageExtractorRangeLabel}
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={rangeInput}
                onChange={(e) => setRangeInput(e.target.value)}
                placeholder="e.g. 1-4, 6"
                className="flex-1 text-xs font-mono p-3 bg-white border border-slate-250 focus:outline-none focus:ring-1 focus:ring-amber-500 rounded-xl"
              />
              <button
                type="button"
                onClick={handleApplyRangeInput}
                className="bg-slate-900 border border-slate-800 text-white hover:bg-slate-800 active:bg-slate-950 px-4 text-xs font-bold rounded-xl whitespace-nowrap cursor-pointer transition"
              >
                {t.pdfPageExtractorApplyRange}
              </button>
            </div>
            <p className="text-[10px] text-slate-400">
              {t.pdfPageExtractorRangeHelp}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                {t.pdfPageExtractorSelectedPages}: {selectedPages.length}
              </span>
              <div className="flex space-x-3 text-xs">
                <button type="button" onClick={selectAll} className="text-blue-500 font-semibold hover:underline">{t.pdfPageExtractorSelectAll}</button>
                <button type="button" onClick={selectNone} className="text-red-500 font-semibold hover:underline">{t.pdfPageExtractorDeselectAll}</button>
              </div>
            </div>

            {/* Toggle checkboxes */}
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 max-h-48 overflow-y-auto p-1.5 border border-slate-200 rounded-2xl bg-slate-50/30">
              {Array.from({ length: file.pageCount }, (_, i) => i + 1).map((pageNum) => {
                const isChecked = selectedPages.includes(pageNum);
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handleCheckboxToggle(pageNum)}
                    className={`p-3 text-xs font-semibold font-mono rounded-xl border text-center transition ${
                      isChecked
                        ? "bg-amber-500 border-amber-500 text-white"
                        : "bg-white border-slate-200 text-slate-650 hover:bg-slate-55 flex-1"
                    }`}
                  >
                    Pg {pageNum}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleExtract}
            disabled={isProcessing}
            className="w-full bg-slate-900 border border-slate-800 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2 text-sm cursor-pointer"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{t.pdfPageExtractorProcessing}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>{t.pdfPageExtractorButton}</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

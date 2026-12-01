import React, { useState } from "react";
import { getPdfToolkit } from "../lib/pdf-toolkit";
import { Upload, FileText, CheckCircle, AlertCircle, Download, RefreshCw, Minimize2, Percent } from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

export default function PdfCompressor() {
  const { batch6PdfSeo: t, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [file, setFile] = useState<{ name: string; size: number; buffer: ArrayBuffer } | null>(null);
  const [compressionLevel, setCompressionLevel] = useState<"low" | "medium" | "high">("medium");
  const [isProcessing, setIsProcessing] = useState(false);
  const [compressedFile, setCompressedFile] = useState<{ size: number; blob: Blob; savings: number } | null>(null);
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
    setCompressedFile(null);
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const selectedFile = files[0];
    setFile(null);
    if (selectedFile.size > 50 * 1024 * 1024) {
      setErrorMessage("PDF files must be 50 MB or smaller.");
      return;
    }
    if (selectedFile.type !== "application/pdf" && !selectedFile.name.toLowerCase().endsWith(".pdf")) {
      setErrorMessage(t.onlyPdfSupported);
      return;
    }

    try {
      const buffer = await selectedFile.arrayBuffer();
      setFile({
        name: selectedFile.name,
        size: selectedFile.size,
        buffer
      });
    } catch (err) {
      console.error(err);
      setErrorMessage(t.couldNotLoadPdf);
    }
  };

  const handleCompress = async () => {
    if (!file) return;
    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    setCompressedFile(null);

    try {
      const toolkit = await getPdfToolkit();
      const level = compressionLevel === "low" ? 3 : compressionLevel === "medium" ? 6 : 9;
      const compressedBytes = await toolkit.compress(file.buffer, {
        compressionLevel: level,
        objectStreams: true,
      });
      const output = new Uint8Array(compressedBytes);
      const outputSize = output.byteLength;

      if (outputSize >= file.size) {
        setErrorMessage(
          t.pdfCompressorNoSavings ||
            "Lossless optimization did not make this PDF smaller. Your original file has not been changed."
        );
        return;
      }

      const savingsPercentage = Math.round(((file.size - outputSize) / file.size) * 100);
      const finalBlob = new Blob([output], { type: "application/pdf" });

      setCompressedFile({
        size: outputSize,
        blob: finalBlob,
        savings: savingsPercentage,
      });

      const successMsg = t.pdfCompressorSuccess
        .replace("{orig}", formatSize(file.size))
        .replace("{comp}", formatSize(outputSize))
        .replace("{ratio}", savingsPercentage.toString());
      setSuccessMessage(successMsg);
    } catch (err) {
      console.error(err);
      setErrorMessage(t.pdfCompressorErrorGen);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!file || !compressedFile) return;
    const url = URL.createObjectURL(compressedFile.blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${file.name.replace(/\.pdf$/i, "")}_compressed.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const clearFile = () => {
    setFile(null);
    setCompressedFile(null);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
          <Minimize2 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-display font-extrabold text-slate-900">{t.pdfCompressorTitle}</h2>
          <p className="text-slate-500 text-xs">{t.pdfCompressorDesc}</p>
        </div>
      </div>

      {/* Alerts */}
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
        <div className="border-2 border-dashed border-slate-200 hover:border-indigo-400 rounded-2xl p-8 text-center transition-all relative group bg-slate-50/50 mb-6">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
          />
          <div className="space-y-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
              <Upload className="w-5 h-5 text-slate-400 group-hover:text-indigo-500" />
            </div>
            <div className="text-sm font-semibold text-slate-700">
              {t.pdfCompressorDragDrop}
            </div>
            <p className="text-slate-400 text-xs">
              {t.pdfCompressorHelp}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* File details */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 shrink-0">
                <FileText className="w-5 h-5 text-indigo-500" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate max-w-sm">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  {t.fileSize}: {formatSize(file.size)}
                </p>
              </div>
            </div>
            <button
              onClick={clearFile}
              className="text-xs font-bold text-red-500 hover:text-red-700 transition px-3 py-1.5 bg-white hover:bg-slate-100 rounded-lg border border-slate-250 cursor-pointer"
            >
              {t.cancel}
            </button>
          </div>

          {!compressedFile && (
            <>
              {/* Compression levels */}
              <div className="space-y-3">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                  {t.pdfCompressorTargetLabel}
                </span>
                <div className="grid grid-cols-3 gap-3">
                  <div
                    onClick={() => setCompressionLevel("low")}
                    className={`p-3.5 border-2 rounded-xl text-center cursor-pointer transition ${
                      compressionLevel === "low"
                        ? "border-amber-500 bg-amber-50/20 text-amber-950 font-semibold"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                    }`}
                  >
                    <div className="text-xs font-bold font-mono">{t.pdfCompressorLightTitle}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{t.pdfCompressorLightDesc}</div>
                  </div>
                  <div
                    onClick={() => setCompressionLevel("medium")}
                    className={`p-3.5 border-2 rounded-xl text-center cursor-pointer transition ${
                      compressionLevel === "medium"
                        ? "border-amber-500 bg-amber-50/20 text-amber-950 font-semibold"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                    }`}
                  >
                    <div className="text-xs font-bold font-mono">{t.pdfCompressorBalancedTitle}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{t.pdfCompressorBalancedDesc}</div>
                  </div>
                  <div
                    onClick={() => setCompressionLevel("high")}
                    className={`p-3.5 border-2 rounded-xl text-center cursor-pointer transition ${
                      compressionLevel === "high"
                        ? "border-amber-500 bg-amber-50/20 text-amber-950 font-semibold"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                    }`}
                  >
                    <div className="text-xs font-bold font-mono">{t.pdfCompressorExtremeTitle}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{t.pdfCompressorExtremeDesc}</div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCompress}
                disabled={isProcessing}
                className="w-full bg-slate-905 bg-slate-900 border border-slate-800 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2 text-sm cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{t.pdfCompressorOptimizing}</span>
                  </>
                ) : (
                  <>
                    <Minimize2 className="w-4 h-4" />
                    <span>{t.pdfCompressorButton}</span>
                  </>
                )}
              </button>
            </>
          )}

          {compressedFile && (
            <div className="bg-emerald-50/40 border border-emerald-100 p-6 rounded-2xl text-center space-y-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                <Percent className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest font-mono">
                  {t.pdfCompressorTitle}
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-4 max-w-sm mx-auto text-xs font-mono">
                  <div className="p-2 border border-slate-100 bg-white rounded-lg">
                    <div className="text-slate-400 text-[10px]">{et.pdfOrigSizeLabel || "Original"}</div>
                    <div className="font-bold text-slate-700">{formatSize(file.size)}</div>
                  </div>
                  <div className="p-2 border border-emerald-200 bg-emerald-50 rounded-lg">
                    <div className="text-emerald-600 text-[10px]">{et.pdfOptSizeLabel || "Optimized"}</div>
                    <div className="font-bold text-emerald-700">{formatSize(compressedFile.size)}</div>
                  </div>
                </div>
              </div>
              <button
                onClick={handleDownload}
                className="w-full sm:max-w-xs mx-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-sm flex items-center justify-center space-x-2 text-sm cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{t.download}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

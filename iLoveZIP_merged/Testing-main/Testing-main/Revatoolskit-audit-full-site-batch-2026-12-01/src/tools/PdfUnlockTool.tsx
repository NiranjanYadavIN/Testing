import React, { useState } from "react";
import { getPdfToolkit } from "../lib/pdf-toolkit";
import { Upload, FileText, CheckCircle, AlertCircle, Download, RefreshCw, Unlock, Eye, EyeOff } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function PdfUnlockTool() {
  const { batch6PdfSeo: t } = useI18n();
  const [file, setFile] = useState<{ name: string; size: number; buffer: ArrayBuffer } | null>(null);
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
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
    setPassword("");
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
      const toolkit = await getPdfToolkit();
      const isEncrypted = await toolkit.isEncrypted(buffer);

      setFile({
        name: selectedFile.name,
        size: selectedFile.size,
        buffer,
      });

      if (!isEncrypted) {
        setSuccessMessage(t.pdfUnlockNoRestrictions);
      }
    } catch (err) {
      console.error(err);
      setErrorMessage(t.pdfUnlockErrorLoad);
    }
  };

  const handleUnlock = async () => {
    if (!file) return;
    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const toolkit = await getPdfToolkit();
      const isEncrypted = await toolkit.isEncrypted(file.buffer);
      const unlockedBytes = isEncrypted
        ? await toolkit.unlock(file.buffer, { password })
        : new Uint8Array(file.buffer);

      const output = new Uint8Array(unlockedBytes);
      if (await toolkit.isEncrypted(output)) {
        throw new Error("The PDF is still encrypted after the unlock operation.");
      }

      const blob = new Blob([output], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${file.name.replace(/\.pdf$/i, "")}_unlocked.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setSuccessMessage(t.pdfUnlockSuccess);
    } catch (err) {
      console.error(err);
      setErrorMessage(t.pdfUnlockError);
    } finally {
      setIsProcessing(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPassword("");
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-teal-50 rounded-2xl text-teal-650">
          <Unlock className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-display font-extrabold text-slate-900">{t.pdfUnlockTitle}</h2>
          <p className="text-slate-500 text-xs text-left">{t.pdfUnlockDesc}</p>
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
        <div className="border-2 border-dashed border-slate-200 hover:border-teal-400 rounded-2xl p-8 text-center transition-all relative group bg-slate-50/50 mb-6">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
          />
          <div className="space-y-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
              <Upload className="w-5 h-5 text-slate-400 group-hover:text-teal-500" />
            </div>
            <div className="text-sm font-semibold text-slate-700">
              {t.pdfUnlockDragDrop}
            </div>
            <p className="text-slate-400 text-xs">
              {t.pdfUnlockHelp}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* File details */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 shrink-0">
                <FileText className="w-5 h-5 text-teal-500" />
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

          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest font-mono">
              {t.pdfUnlockPasswordLabel}
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.pdfUnlockPasswordPlaceholder}
                className="w-full text-xs font-mono p-3 bg-white border border-slate-250 focus:outline-none focus:ring-1 focus:ring-teal-500 rounded-xl pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              {t.pdfUnlockPasswordHelp}
            </p>
          </div>

          <button
            onClick={handleUnlock}
            disabled={isProcessing}
            className="w-full bg-slate-900 border border-slate-800 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2 text-sm cursor-pointer"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{t.pdfUnlockProcessing}</span>
              </>
            ) : (
              <>
                <Unlock className="w-4 h-4" />
                <span>{t.pdfUnlockButton}</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

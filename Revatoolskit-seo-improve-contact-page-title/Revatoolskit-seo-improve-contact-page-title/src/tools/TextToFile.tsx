import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { 
  Download, 
  Copy, 
  Check, 
  Trash2, 
  FileText, 
  AlertCircle
} from "lucide-react";
import { useI18n } from "../i18n/context";
import { TEXT_TO_FILE_TRANSLATIONS } from "../i18n/text-to-file-translations";

export default function TextToFile() {
  const { lang } = useI18n();
  const t = useMemo(() => TEXT_TO_FILE_TRANSLATIONS[lang] || TEXT_TO_FILE_TRANSLATIONS.en, [lang]);

  const [text, setText] = useState("");
  const [fileName, setFileName] = useState(t.defaultFileName || "document");
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load auto-saved draft from localStorage on mount
  useEffect(() => {
    try {
      const savedText = localStorage.getItem("revatools_text_to_file_draft");
      if (savedText) {
        setText(savedText);
      }
      const savedName = localStorage.getItem("revatools_text_to_file_filename");
      if (savedName) {
        setFileName(savedName);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  // Update default file name if language changed and user hasn't typed a custom name
  useEffect(() => {
    try {
      if (!localStorage.getItem("revatools_text_to_file_filename")) {
        setFileName(t.defaultFileName || "document");
      }
    } catch {
      setFileName(t.defaultFileName || "document");
    }
  }, [t.defaultFileName]);

  // Auto-save draft changes
  useEffect(() => {
    try {
      localStorage.setItem("revatools_text_to_file_draft", text);
    } catch {
      // Ignore storage errors
    }
  }, [text]);

  const handleFileNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFileName(val);
    try {
      localStorage.setItem("revatools_text_to_file_filename", val);
    } catch {
      // Ignore storage errors
    }
  };

  // Metrics calculation
  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed.length > 0 ? trimmed.split(/\s+/).length : 0;
    const characters = text.length;
    const lines = text.length > 0 ? text.split(/\r?\n/).length : 0;
    const bytes = new Blob([text]).size;

    let formattedSize = "0 B";
    if (bytes >= 1048576) {
      formattedSize = `${(bytes / 1048576).toFixed(2)} MB`;
    } else if (bytes >= 1024) {
      formattedSize = `${(bytes / 1024).toFixed(1)} KB`;
    } else {
      formattedSize = `${bytes} B`;
    }

    return { words, characters, lines, formattedSize };
  }, [text]);

  // Flash temporary status message
  const flashStatus = useCallback((msg: string) => {
    setStatusMessage(msg);
    const timer = setTimeout(() => {
      setStatusMessage(null);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  // One-click Copy
  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      flashStatus(t.copied);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      flashStatus(t.copied);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // One-click Download as .txt file
  const handleDownload = () => {
    const cleanName = (fileName.trim() || t.defaultFileName || "document").replace(/\.txt$/i, "");
    const finalFileName = `${cleanName}.txt`;
    
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = finalFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    flashStatus(t.downloadedMessage);
    setTimeout(() => setDownloaded(false), 2000);
  };

  // Clear text
  const handleClear = () => {
    setText("");
    setShowClearConfirm(false);
    try {
      localStorage.removeItem("revatools_text_to_file_draft");
    } catch {
      // Ignore storage errors
    }
    flashStatus(t.clearedMessage);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4">
      {/* Top File Name and Primary Actions */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 p-3.5 md:p-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          
          {/* File Name Input */}
          <div className="flex items-center gap-2 flex-1 max-w-sm">
            <label 
              htmlFor="txt-filename-input" 
              className="text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap"
            >
              {t.fileNameLabel}:
            </label>
            <div className="relative flex-1 flex items-center">
              <input
                id="txt-filename-input"
                type="text"
                value={fileName}
                onChange={handleFileNameChange}
                placeholder={t.defaultFileName}
                className="w-full px-3 py-1.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800 dark:text-slate-200 pr-11"
              />
              <span className="absolute right-3 text-xs font-medium text-slate-400 select-none">
                .txt
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              disabled={!text}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                copied 
                  ? "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800" 
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700"
              }`}
              title={t.copyText}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t.copied : t.copyText}</span>
            </button>

            {/* Clear Button */}
            <button
              onClick={() => setShowClearConfirm(true)}
              disabled={!text}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              title={t.clear}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.clear}</span>
            </button>

            {/* Save as .TXT Download Button */}
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
              <span>{t.saveAsTxt}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editor Container */}
      <div className="relative bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Editor Top Bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
          <div className="flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-indigo-500" />
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {fileName.trim() || t.defaultFileName}.txt
            </span>
          </div>

          {text.length > 0 && (
            <span className="text-[11px] text-slate-400">
              {t.autoSaved}
            </span>
          )}
        </div>

        {/* Text Area */}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.placeholder}
          rows={16}
          className="w-full p-4 md:p-5 bg-transparent border-0 resize-y focus:outline-hidden text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-mono text-sm leading-relaxed min-h-[350px]"
          spellCheck="false"
        />

        {/* Localized Clear Confirmation Overlay */}
        {showClearConfirm && (
          <div className="absolute inset-0 z-30 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl rounded-xl p-4 max-w-sm w-full space-y-3 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {t.clearConfirm}
                </p>
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                >
                  {t.confirmCancel}
                </button>
                <button
                  onClick={handleClear}
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg transition-colors cursor-pointer"
                >
                  {t.confirmYes}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Metrics Footer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 text-xs text-slate-600 dark:text-slate-300 font-mono">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 dark:text-slate-500">{t.words}:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{stats.words.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 dark:text-slate-500">{t.characters}:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{stats.characters.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 dark:text-slate-500">{t.lines}:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{stats.lines.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 dark:text-slate-500">{t.fileSize}:</span>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">{stats.formattedSize}</span>
            </div>
          </div>

          {/* Flash Status Notification */}
          {statusMessage && (
            <div className="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
              <Check className="w-3 h-3" />
              <span>{statusMessage}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

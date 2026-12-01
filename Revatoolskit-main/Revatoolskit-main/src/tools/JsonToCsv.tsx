import React, { useState, useRef } from "react";
import { Upload, Download, Copy, RefreshCw, FileCode, Check, AlertCircle, Eye } from "lucide-react";
import { useI18n } from "../i18n/context";
import { escapeCsvCell, safeSpreadsheetCell } from "../lib/csv-utils";

export default function JsonToCsv() {
  const { batch3Data } = useI18n();
  const [jsonInput, setJsonInput] = useState<string>("");
  const [csvOutput, setCsvOutput] = useState<string>("");
  const [delimiter, setDelimiter] = useState<string>(",");
  const [hasHeader, setHasHeader] = useState<boolean>(true);
  const [allQuotes, setAllQuotes] = useState<boolean>(false);
  const [excelBom, setExcelBom] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<{ columns: string[]; rowsCount: number; size: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopy = () => {
    if (!csvOutput) return;
    navigator.clipboard.writeText(csvOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!csvOutput) return;
    const content = excelBom ? "\ufeff" + csvOutput : csvOutput;
    const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "converted_data.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const convertJsonToCsv = (text: string) => {
    if (!text.trim()) {
      setError("Please input some JSON content or upload a valid JSON array.");
      setCsvOutput("");
      setStats(null);
      return;
    }

    try {
      setError(null);
      let parsedData: any;
      try {
        parsedData = JSON.parse(text);
      } catch (parseErr: any) {
        throw new Error(`Invalid JSON syntax: ${parseErr.message}`);
      }

      let dataArray: any[] = [];
      if (Array.isArray(parsedData)) {
        dataArray = parsedData;
      } else if (typeof parsedData === "object" && parsedData !== null) {
        // If single object, put search indicators inside array
        dataArray = [parsedData];
      } else {
        throw new Error("Input payload must be a JSON Array [ {...}, {...} ] or a raw single JSON Object.");
      }

      // Collect all keys sequentially
      const keysSet = new Set<string>();
      dataArray.forEach(obj => {
        if (typeof obj === "object" && obj !== null) {
          Object.keys(obj).forEach(k => keysSet.add(k));
        }
      });

      const headers = Array.from(keysSet);
      if (headers.length === 0) {
        throw new Error("No structure keys detected in source JSON object dictionary.");
      }

      const csvRows: string[] = [];

      // Append header row
      if (hasHeader) {
        const headerRow = headers
          .map((header) => escapeCsvCell(safeSpreadsheetCell(header), delimiter, allQuotes))
          .join(delimiter);
        csvRows.push(headerRow);
      }

      // Append rows
      dataArray.forEach(row => {
        const rowValues = headers.map(key => {
          let value = row[key];
          if (value === undefined || value === null) {
            value = "";
          } else if (typeof value === "object") {
            // Stringify nested arrays/objects safely
            value = JSON.stringify(value);
          } else {
            value = String(value);
          }

          return escapeCsvCell(safeSpreadsheetCell(value), delimiter, allQuotes);
        });
        csvRows.push(rowValues.join(delimiter));
      });

      const finalCsv = csvRows.join("\n");
      setCsvOutput(finalCsv);

      // Sizing Info
      const sizeBytes = new Blob([finalCsv]).size;
      const sizeFormatted = sizeBytes < 1024 ? `${sizeBytes} B` : `${(sizeBytes / 1024).toFixed(2)} KB`;

      setStats({
        columns: headers,
        rowsCount: dataArray.length,
        size: sizeFormatted
      });

    } catch (err: any) {
      setError(err.message || "Conversion failed.");
      setCsvOutput("");
      setStats(null);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError("JSON files must be 10 MB or smaller.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setJsonInput(text);
      convertJsonToCsv(text);
    };
    reader.onerror = () => setError("The selected JSON file could not be read.");
    reader.onabort = () => setError("JSON file reading was cancelled.");
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError("JSON files must be 10 MB or smaller.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setJsonInput(text);
        convertJsonToCsv(text);
      };
      reader.onerror = () => setError("The selected JSON file could not be read.");
      reader.onabort = () => setError("JSON file reading was cancelled.");
      reader.readAsText(file);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="json-to-csv-app">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start text-red-700" id="error-alert">
          <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Settings Block */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">{batch3Data.jsonToCsvConfig}</span>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">{batch3Data.delimiterSeparator}</label>
                <select
                  value={delimiter}
                  onChange={(e) => setDelimiter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-medium"
                >
                  <option value=",">{batch3Data.comma}</option>
                  <option value=";">{batch3Data.semicolon}</option>
                  <option value="&#9;">{batch3Data.tab}</option>
                  <option value="|">{batch3Data.pipe}</option>
                </select>
              </div>

              <div className="pt-2 space-y-3">
                <label className="flex items-center space-x-3 text-slate-700 font-medium text-sm cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hasHeader}
                    onChange={(e) => setHasHeader(e.target.checked)}
                    className="w-4.5 h-4.5 rounded text-amber-600 border-slate-300 focus:ring-amber-500 transition-all"
                  />
                  <span>{batch3Data.firstRowHeader}</span>
                </label>

                <label className="flex items-center space-x-3 text-slate-700 font-medium text-sm cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={allQuotes}
                    onChange={(e) => setAllQuotes(e.target.checked)}
                    className="w-4.5 h-4.5 rounded text-amber-600 border-slate-300 focus:ring-amber-500 transition-all"
                  />
                  <span>{batch3Data.wrapAllQuotes}</span>
                </label>

                <label className="flex items-center space-x-3 text-slate-700 font-medium text-sm cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={excelBom}
                    onChange={(e) => setExcelBom(e.target.checked)}
                    className="w-4.5 h-4.5 rounded text-amber-600 border-slate-300 focus:ring-amber-500 transition-all"
                  />
                  <span>{batch3Data.forceExcelBom}</span>
                </label>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => convertJsonToCsv(jsonInput)}
                  className="w-full bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white py-3 rounded-xl font-bold transition-all text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  {batch3Data.convertJsonToCsvBtn}
                </button>
              </div>
            </div>
          </div>

          {stats && (
            <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-5 space-y-3">
              <span className="text-xs font-bold text-amber-800/80 uppercase tracking-wider block">{batch3Data.conversionMetrics}</span>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium text-slate-500 border-b border-amber-200/30 pb-1.5">
                  <span>{batch3Data.structuredRows}</span>
                  <span className="font-bold text-slate-800">{stats.rowsCount}</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-slate-500 border-b border-amber-200/30 pb-1.5">
                  <span>{batch3Data.extractedColumns}</span>
                  <span className="font-bold text-slate-800">{stats.columns.length}</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-slate-500 border-b border-amber-200/30 pb-1.5">
                  <span>{batch3Data.byteSizing}</span>
                  <span className="font-bold text-slate-800">{stats.size}</span>
                </div>
                <div className="pt-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">{batch3Data.columnsIdentified}</span>
                  <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
                    {stats.columns.map((c, i) => (
                      <span key={i} className="text-[10px] bg-white border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-mono">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content Box */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch3Data.pasteJsonOrUpload}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {batch3Data.uploadFile}
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".json,.txt"
                  className="hidden"
                />
              </div>
            </div>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="relative rounded-xl border-2 border-dashed border-slate-200 hover:border-amber-400 transition-colors bg-slate-50/50 p-2"
            >
              <textarea
                value={jsonInput}
                onChange={(e) => {
                  setJsonInput(e.target.value);
                  setError(null);
                }}
                placeholder={`[\n  {\n    "id": 1,\n    "name": "Alex Mercer",\n    "email": "alex@prototype.com",\n    "active": true\n  },\n  {\n    "id": 2,\n    "name": "Sgt. Heller",\n    "email": "heller@redzone.com",\n    "active": false\n  }\n]`}
                className="w-full h-56 p-4 font-mono text-xs bg-transparent border-0 focus:ring-0 focus:outline-none resize-y text-slate-800 placeholder-slate-400"
              />
            </div>
          </div>

          {csvOutput && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm animate-fade-in animate-duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch3Data.formattedCsvStream}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" />
                        <span>{batch3Data.copiedCsv}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{batch3Data.copyCode}</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold rounded-lg transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {batch3Data.downloadCsvFile}
                  </button>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl max-h-96 overflow-y-auto p-4 border border-slate-200">
                <pre className="font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">{csvOutput}</pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useState, useRef } from "react";
import { Upload, Download, Copy, RefreshCw, FileCode, Check, AlertCircle, Eye, Columns } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function CsvToJson() {
  const { batch3Data } = useI18n();
  const [csvInput, setCsvInput] = useState<string>("");
  const [jsonOutput, setJsonOutput] = useState<string>("");
  const [delimiter, setDelimiter] = useState<string>("auto");
  const [hasHeader, setHasHeader] = useState<boolean>(true);
  const [parseValues, setParseValues] = useState<boolean>(true);
  const [minify, setMinify] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<{ rows: number; cols: number; size: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopy = React.useCallback(() => {
    if (!jsonOutput) return;
    navigator.clipboard.writeText(jsonOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [jsonOutput]);

  const handleDownload = React.useCallback(() => {
    if (!jsonOutput) return;
    const blob = new Blob([jsonOutput], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "converted_data.json";
    link.click();
    URL.revokeObjectURL(url);
  }, [jsonOutput]);

  const parseCSV = React.useCallback((text: string) => {
    if (!text.trim()) {
      setError("Please input some CSV or upload a valid CSV file.");
      setJsonOutput("");
      setStats(null);
      return;
    }

    try {
      setError(null);
      
      // Determine separator
      let sep = delimiter;
      if (delimiter === "auto") {
        const firstLine = text.split("\n")[0];
        const commas = (firstLine.match(/,/g) || []).length;
        const tabs = (firstLine.match(/\t/g) || []).length;
        const semis = (firstLine.match(/;/g) || []).length;
        const pipes = (firstLine.match(/\|/g) || []).length;
        
        const max = Math.max(commas, tabs, semis, pipes);
        if (max === 0) sep = ",";
        else if (max === commas) sep = ",";
        else if (max === tabs) sep = "\t";
        else if (max === semis) sep = ";";
        else sep = "|";
      }

      // Robust CSV parsing regex to handle quoted boundaries
      const lines: string[][] = [];
      const rawLines = text.split(/\r?\n/);
      let colCount = 0;

      for (let i = 0; i < rawLines.length; i++) {
        const line = rawLines[i].trim();
        if (!line && i === rawLines.length - 1) continue; // skip last trailing blank line
        
        const lineCols = line.split(sep);
        const resolvedCols = lineCols.map(col => {
          let trimmed = col.trim();
          if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
            trimmed = trimmed.substring(1, trimmed.length - 1).replace(/""/g, '"');
          }
          return trimmed;
        });
        
        colCount = Math.max(colCount, resolvedCols.length);
        lines.push(resolvedCols);
      }

      if (lines.length === 0) {
        throw new Error("No data values found in file.");
      }

      let resultArr: any[] = [];
      
      if (hasHeader) {
        const headers = lines[0].map((h, index) => h || `column_${index + 1}`);
        const dataRows = lines.slice(1);
        
        for (const row of dataRows) {
          // skip completely empty rows
          if (row.length === 1 && !row[0]) continue;
          
          const obj: any = {};
          for (let colIdx = 0; colIdx < headers.length; colIdx++) {
            const key = headers[colIdx];
            let val: any = row[colIdx] !== undefined ? row[colIdx] : null;
            
            if (val !== null && parseValues) {
              const lower = val.toLowerCase();
              if (lower === "true") val = true;
              else if (lower === "false") val = false;
              else if (lower === "null" || lower === "nil") val = null;
              else if (!isNaN(Number(val)) && val !== "") val = Number(val);
            }
            
            obj[key] = val;
          }
          resultArr.push(obj);
        }
      } else {
        // Output array of arrays
        for (const row of lines) {
          if (row.length === 1 && !row[0]) continue;
          
          const parsedRow = row.map(val => {
            let parsedVal: any = val;
            if (parseValues) {
              const lower = val.toLowerCase();
              if (lower === "true") parsedVal = true;
              else if (lower === "false") parsedVal = false;
              else if (lower === "null" || lower === "nil") parsedVal = null;
              else if (!isNaN(Number(val)) && val !== "") parsedVal = Number(val);
            }
            return parsedVal;
          });
          resultArr.push(parsedRow);
        }
      }

      const formattedJson = minify
        ? JSON.stringify(resultArr)
        : JSON.stringify(resultArr, null, 2);

      setJsonOutput(formattedJson);
      
      // Calculate Stats
      const actualSize = new Blob([formattedJson]).size;
      const sizeStr = (actualSize < 1024) 
        ? `${actualSize} B` 
        : `${(actualSize / 1024).toFixed(2)} KB`;

      setStats({
        rows: hasHeader ? Math.max(0, lines.length - 1) : lines.length,
        cols: colCount,
        size: sizeStr
      });

    } catch (err: any) {
      setError(err.message || "An error occurred during parsing.");
      setJsonOutput("");
      setStats(null);
    }
  }, [delimiter, hasHeader, parseValues, minify]);

  const handleFileUpload = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setCsvInput(text);
      parseCSV(text);
    };
    reader.readAsText(file);
  }, [parseCSV]);

  const handleDrop = React.useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setCsvInput(text);
        parseCSV(text);
      };
      reader.readAsText(file);
    }
  }, [parseCSV]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="csv-to-json-app">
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
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">{batch3Data.csvToJsonConfig}</span>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">{batch3Data.delimiterSeparator}</label>
                <select
                  value={delimiter}
                  onChange={(e) => setDelimiter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-medium"
                >
                  <option value="auto">{batch3Data.autoDetectSeparator}</option>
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
                  <span>{batch3Data.firstLineHeaders}</span>
                </label>

                <label className="flex items-center space-x-3 text-slate-700 font-medium text-sm cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={parseValues}
                    onChange={(e) => setParseValues(e.target.checked)}
                    className="w-4.5 h-4.5 rounded text-amber-600 border-slate-300 focus:ring-amber-500 transition-all"
                  />
                  <span>{batch3Data.smartParseValues}</span>
                </label>

                <label className="flex items-center space-x-3 text-slate-700 font-medium text-sm cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={minify}
                    onChange={(e) => setMinify(e.target.checked)}
                    className="w-4.5 h-4.5 rounded text-amber-600 border-slate-300 focus:ring-amber-500 transition-all"
                  />
                  <span>{batch3Data.minifyOutputJson}</span>
                </label>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => parseCSV(csvInput)}
                  className="w-full bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white py-3 rounded-xl font-bold transition-all text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  {batch3Data.convertToJson}
                </button>
              </div>
            </div>
          </div>

          {stats && (
            <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-5 space-y-3">
              <span className="text-xs font-bold text-amber-800/80 uppercase tracking-wider block">{batch3Data.conversionMetrics}</span>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white px-3 py-2 rounded-xl border border-amber-100/30">
                  <span className="block text-[11px] font-semibold text-slate-400 uppercase">{batch3Data.rows}</span>
                  <span className="text-lg font-bold text-slate-800">{stats.rows}</span>
                </div>
                <div className="bg-white px-3 py-2 rounded-xl border border-amber-100/30">
                  <span className="block text-[11px] font-semibold text-slate-400 uppercase">{batch3Data.columns}</span>
                  <span className="text-lg font-bold text-slate-800">{stats.cols}</span>
                </div>
                <div className="bg-white px-3 py-2 rounded-xl border border-amber-100/30">
                  <span className="block text-[11px] font-semibold text-slate-400 uppercase">{batch3Data.fileWeight}</span>
                  <span className="text-lg font-bold text-slate-800">{stats.size}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content Panel */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch3Data.pasteCsvOrUpload}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {batch3Data.loadCsvFile}
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".csv,.txt"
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
                value={csvInput}
                onChange={(e) => {
                  setCsvInput(e.target.value);
                  setError(null);
                }}
                placeholder='id,name,email,active&#10;1,"John Doe",john@example.com,true&#10;2,"Jane Watson",jane@school.org,false'
                className="w-full h-56 p-4 font-mono text-xs bg-transparent border-0 focus:ring-0 focus:outline-none resize-y text-slate-800 placeholder-slate-400"
              />
            </div>
          </div>

          {jsonOutput && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch3Data.parsedJsonDocument}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" />
                        <span>{batch3Data.copiedArray}</span>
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
                    {batch3Data.downloadJsonFile}
                  </button>
                </div>
              </div>

              <div className="bg-slate-900 rounded-xl max-h-96 overflow-y-auto p-4 border border-slate-800">
                <pre className="font-mono text-xs text-amber-200/90 whitespace-pre-wrap leading-relaxed">{jsonOutput}</pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

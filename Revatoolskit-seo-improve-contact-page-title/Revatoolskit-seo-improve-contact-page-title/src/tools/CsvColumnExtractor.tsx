import React, { useState, useRef, useEffect } from "react";
import { Upload, Download, Copy, RefreshCw, Check, AlertCircle, Columns, Filter, CheckSquare, Square } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function CsvColumnExtractor() {
  const { batch3Data } = useI18n();
  const [csvInput, setCsvInput] = useState<string>("");
  const [delimiter, setDelimiter] = useState<string>("auto");
  const [hasHeader, setHasHeader] = useState<boolean>(true);
  const [allHeaders, setAllHeaders] = useState<string[]>([]);
  const [selectedCols, setSelectedCols] = useState<boolean[]>([]);
  const [parsedRows, setParsedRows] = useState<string[][]>([]);
  const [extractedCsv, setExtractedCsv] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Parse columns automatically when input CSV or delimiter config changes
  useEffect(() => {
    analyzeCsv();
  }, [csvInput, delimiter, hasHeader]);

  // Recalculate output CSV whenever selected columns change
  useEffect(() => {
    generateOutput();
  }, [selectedCols, parsedRows]);

  const analyzeCsv = () => {
    if (!csvInput.trim()) {
      setAllHeaders([]);
      setSelectedCols([]);
      setParsedRows([]);
      setExtractedCsv("");
      setError(null);
      return;
    }

    try {
      setError(null);
      
      // Determine separator
      let sep = delimiter;
      if (delimiter === "auto") {
        const firstLine = csvInput.split("\n")[0];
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

      // Read rows
      const lines = csvInput.split(/\r?\n/);
      const rows: string[][] = [];
      let colMax = 0;

      lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) return;

        // Custom simple splitter keeping quotes intact
        const cols = trimmed.split(sep).map(col => {
          let c = col.trim();
          if (c.startsWith('"') && c.endsWith('"')) {
            c = c.substring(1, c.length - 1).replace(/""/g, '"');
          }
          return c;
        });

        colMax = Math.max(colMax, cols.length);
        rows.push(cols);
      });

      if (rows.length === 0) {
        throw new Error("No readable row arrays discovered inside target.");
      }

      // Generate Header Labels
      let headings: string[] = [];
      if (hasHeader) {
        headings = rows[0].map((h, i) => h || `Column ${i + 1}`);
        setParsedRows(rows.slice(1));
      } else {
        for (let i = 0; i < colMax; i++) {
          headings.push(`Column ${i + 1}`);
        }
        setParsedRows(rows);
      }

      setAllHeaders(headings);
      // Select all columns by default on load
      setSelectedCols(new Array(headings.length).fill(true));

    } catch (err: any) {
      setError(err.message || "Unable to parse CSV structure.");
      setAllHeaders([]);
      setSelectedCols([]);
      setParsedRows([]);
      setExtractedCsv("");
    }
  };

  const generateOutput = () => {
    if (allHeaders.length === 0) {
      setExtractedCsv("");
      return;
    }

    const activeIndexes: number[] = [];
    selectedCols.forEach((isSelected, idx) => {
      if (isSelected) activeIndexes.push(idx);
    });

    if (activeIndexes.length === 0) {
      setExtractedCsv("");
      return;
    }

    const sep = delimiter === "auto" ? "," : delimiter;
    const outputRows: string[] = [];

    // Header row
    if (hasHeader) {
      const activeHeaders = activeIndexes.map(idx => {
        const val = allHeaders[idx] || "";
        return val.includes(sep) || val.includes('"') ? `"${val.replace(/"/g, '""')}"` : val;
      });
      outputRows.push(activeHeaders.join(sep));
    }

    // Data rows
    parsedRows.forEach(row => {
      const activeVals = activeIndexes.map(idx => {
        const val = row[idx] || "";
        return val.includes(sep) || val.includes('"') ? `"${val.replace(/"/g, '""')}"` : val;
      });
      outputRows.push(activeVals.join(sep));
    });

    setExtractedCsv(outputRows.join("\n"));
  };

  const toggleColumn = (index: number) => {
    const updated = [...selectedCols];
    updated[index] = !updated[index];
    setSelectedCols(updated);
  };

  const selectAll = (status: boolean) => {
    setSelectedCols(new Array(allHeaders.length).fill(status));
  };

  const handleCopy = () => {
    if (!extractedCsv) return;
    navigator.clipboard.writeText(extractedCsv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!extractedCsv) return;
    const blob = new Blob([extractedCsv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "extracted_columns.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setCsvInput(event.target?.result as string);
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="csv-column-extractor-app">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start text-red-700" id="error-box">
          <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Options panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">{batch3Data.parsingControls}</span>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">{batch3Data.delimiterSeparator}</label>
                <select
                  value={delimiter}
                  onChange={(e) => setDelimiter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-medium"
                >
                  <option value="auto">{batch3Data.autoDetect}</option>
                  <option value=",">{batch3Data.comma}</option>
                  <option value=";">{batch3Data.semicolon}</option>
                  <option value="&#9;">{batch3Data.tab}</option>
                  <option value="|">{batch3Data.pipe}</option>
                </select>
              </div>

              <div>
                <label className="flex items-center space-x-3 text-slate-700 font-medium text-sm cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hasHeader}
                    onChange={(e) => setHasHeader(e.target.checked)}
                    className="w-4.5 h-4.5 rounded text-amber-600 border-slate-300 focus:ring-amber-500 transition-all"
                  />
                  <span>{batch3Data.firstRowHeader}</span>
                </label>
              </div>
            </div>
          </div>

          {allHeaders.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" /> {batch3Data.selectedColumns}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => selectAll(true)}
                    className="text-[10px] text-amber-600 hover:text-amber-700 font-bold transition-colors cursor-pointer"
                  >
                    {batch3Data.selectAll}
                  </button>
                  <span className="text-slate-300 text-xs">|</span>
                  <button
                    onClick={() => selectAll(false)}
                    className="text-[10px] text-slate-500 hover:text-slate-600 font-bold transition-colors cursor-pointer"
                  >
                    {batch3Data.clearAll}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                {allHeaders.map((header, index) => (
                  <label
                    key={index}
                    className={`flex items-center space-x-3 p-2 rounded-xl border text-sm font-medium cursor-pointer transition-all ${
                      selectedCols[index]
                        ? "bg-amber-50/50 border-amber-200 text-slate-900"
                        : "bg-white border-slate-100 text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={!!selectedCols[index]}
                      onChange={() => toggleColumn(index)}
                      className="hidden"
                    />
                    {selectedCols[index] ? (
                      <CheckSquare className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-300 flex-shrink-0" />
                    )}
                    <span className="truncate font-mono text-xs">{header}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right workspace panel */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch3Data.rawCsvSource}</span>
              <div>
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

            <textarea
              value={csvInput}
              onChange={(e) => {
                setCsvInput(e.target.value);
                setError(null);
              }}
              placeholder='company,location,employees,revenue_m,public&#10;"Google","Mountain View",182000,307.4,true&#10;"Apple","Cupertino",164000,383.2,true&#10;"Stripe","San Francisco",8000,14.3,false'
              className="w-full h-44 p-4 font-mono text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:focus:ring-amber-500 text-slate-800 placeholder-slate-400 resize-y"
            />
          </div>

          {/* Extracted preview list */}
          {extractedCsv && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 animate-fade-in animate-duration-300">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch3Data.liveExtractedPreview}</span>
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
                        <span>{batch3Data.copyFiltered}</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold rounded-lg transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {batch3Data.downloadCsv}
                  </button>
                </div>
              </div>

              {/* Small grid table layout of first 5 items to show correctness */}
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      {allHeaders.map((head, i) => selectedCols[i] && (
                        <th key={i} className="p-3 text-xs font-bold text-slate-600 font-mono tracking-wider">{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {parsedRows.slice(0, 5).map((row, rI) => (
                      <tr key={rI} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
                        {allHeaders.map((_, cI) => selectedCols[cI] && (
                          <td key={cI} className="p-3 text-xs text-slate-600 font-mono whitespace-nowrap overflow-hidden max-w-[150px] truncate">
                            {row[cI] === undefined ? <span className="text-slate-300">null</span> : row[cI]}
                          </td>
                        ))}
                      </tr>
                    ))}
                    {parsedRows.length > 5 && (
                      <tr>
                        <td colSpan={selectedCols.filter(Boolean).length} className="p-2.5 text-center bg-slate-100/30 text-[10px] text-slate-400 font-medium">
                          {batch3Data.showingFirstRows} {parsedRows.length}.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="bg-slate-900 rounded-xl p-4 max-h-52 overflow-y-auto border border-slate-800">
                <pre className="font-mono text-xs text-amber-200/90 whitespace-pre leading-relaxed">{extractedCsv}</pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

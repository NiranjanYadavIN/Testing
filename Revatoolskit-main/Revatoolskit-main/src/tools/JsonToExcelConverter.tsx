import React, { useState, useRef, useEffect } from "react";
import { 
  FileSpreadsheet, 
  Upload, 
  Download, 
  RefreshCw, 
  Copy, 
  Check, 
  Trash2, 
  Layers, 
  Grid, 
  AlertCircle, 
  Info, 
  Settings, 
  Sparkles, 
  Sliders, 
  FileDown, 
  ChevronRight,
  ChevronLeft,
  Search
} from "lucide-react";
import * as XLSX from "xlsx";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

// Interfaces
interface PreviewStats {
  rowCount: number;
  colCount: number;
  keys: string[];
  approxSize: string;
}

export default function JsonToExcelConverter() {
  const { batch3Data, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [jsonInput, setJsonInput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [sheetName, setSheetName] = useState<string>("Sheet1");
  const [fileName, setFileName] = useState<string>("converted_data");
  const [fileFormat, setFileFormat] = useState<string>("xlsx"); // xlsx, xls, ods, csv
  const [flattenNested, setFlattenNested] = useState<boolean>(true);
  const [flattenSeparator, setFlattenSeparator] = useState<string>(".");
  const [nullValueRepresentation, setNullValueRepresentation] = useState<string>("");
  const [autoBoldHeaders, setAutoBoldHeaders] = useState<boolean>(true);
  
  // Column Selection & Custom Headings mapping
  const [availableColumns, setAvailableColumns] = useState<string[]>([]);
  const [selectedColumns, setSelectedColumns] = useState<Record<string, boolean>>({});
  const [columnRenames, setColumnRenames] = useState<Record<string, string>>({});
  const [searchColumnFilter, setSearchColumnFilter] = useState<string>("");

  // Grid Preview and pagination
  const [convertedDataList, setConvertedDataList] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  const [copied, setCopied] = useState<boolean>(false);
  const [stats, setStats] = useState<PreviewStats | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Helper sample payloads
  const samples = {
    users: [
      {
        "id": 101,
        "name": "Jane Doe",
        "username": "janedoe",
        "email": "jane@example.com",
        "address": {
          "street": "123 Main St",
          "city": "San Francisco",
          "zipcode": "94111"
        },
        "company": "Tech Solutions Inc",
        "role": "Lead Architect",
        "salary": 125000,
        "joiningDate": "2024-03-15"
      },
      {
        "id": 102,
        "name": "John Smith",
        "username": "johnsmith",
        "email": "john@example.com",
        "address": {
          "street": "456 Oak Ave",
          "city": "New York",
          "zipcode": "10001"
        },
        "company": "Creative Agency Co",
        "role": "Senior Designer",
        "salary": 98000,
        "joiningDate": "2025-01-10"
      },
      {
        "id": 103,
        "name": "Raj Patel",
        "username": "rajpatel",
        "email": "raj@example.com",
        "address": {
          "street": "789 Lotus Blvd",
          "city": "Bengaluru",
          "zipcode": "560001"
        },
        "company": "Innovation Labs",
        "role": "Manager",
        "salary": 140000,
        "joiningDate": "2023-11-01"
      }
    ],
    sales: [
      {
        "orderId": "TXN-90812",
        "date": "2026-07-15",
        "customer": {
          "name": "Alice Johnson",
          "tier": "Premium"
        },
        "items": [
          {"name": "UltraBook 15", "qty": 1, "price": 1200},
          {"name": "USB-C Adapter", "qty": 2, "price": 25}
        ],
        "subtotal": 1250,
        "tax": 100,
        "total": 1350,
        "status": "Completed"
      },
      {
        "orderId": "TXN-90813",
        "date": "2026-07-16",
        "customer": {
          "name": "Bob Miller",
          "tier": "Standard"
        },
        "items": [
          {"name": "Wireless Mouse", "qty": 1, "price": 45}
        ],
        "subtotal": 45,
        "tax": 3.6,
        "total": 48.6,
        "status": "Pending"
      },
      {
        "orderId": "TXN-90814",
        "date": "2026-07-17",
        "customer": {
          "name": "Charlie Rose",
          "tier": "VIP"
        },
        "items": [
          {"name": "Noise Cancelling Headphones", "qty": 1, "price": 299},
          {"name": "Premium Leather Case", "qty": 1, "price": 49}
        ],
        "subtotal": 348,
        "tax": 27.84,
        "total": 375.84,
        "status": "Shipped"
      }
    ],
    simple: [
      { "Product ID": "P100", "Name": "Mechanical Keyboard", "Category": "Accessories", "Stock": 45, "Price": 89.99, "Rating": 4.8 },
      { "Product ID": "P101", "Name": "Ergonomic Office Chair", "Category": "Furniture", "Stock": 12, "Price": 249.50, "Rating": 4.6 },
      { "Product ID": "P102", "Name": "Lightweight Backpack", "Category": "Luggage", "Stock": 80, "Price": 59.00, "Rating": 4.3 },
      { "Product ID": "P103", "Name": "USB Microphone", "Category": "Audio", "Stock": 28, "Price": 129.99, "Rating": 4.7 },
      { "Product ID": "P104", "Name": "Portable SSD 2TB", "Category": "Storage", "Stock": 60, "Price": 179.00, "Rating": 4.9 }
    ]
  };

  // Safe object flattener
  const flattenObject = (obj: any, prefix = '', res: Record<string, any> = {}): Record<string, any> => {
    if (obj === null || typeof obj !== 'object') {
      res[prefix] = obj;
      return res;
    }

    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const propName = prefix ? `${prefix}${flattenSeparator}${key}` : key;
        const val = obj[key];

        if (val !== null && typeof val === 'object') {
          if (Array.isArray(val)) {
            // Check if it's an array of objects or primitives
            if (val.length > 0 && typeof val[0] === 'object' && val[0] !== null) {
              // Stringify arrays of objects to prevent bad rendering
              res[propName] = JSON.stringify(val);
            } else {
              // Simple array of primitives
              res[propName] = val.join(', ');
            }
          } else {
            flattenObject(val, propName, res);
          }
        } else {
          res[propName] = val;
        }
      }
    }
    return res;
  };

  // Convert raw pasted string or loaded file content
  const handleProcessAndPreview = (text: string) => {
    if (!text.trim()) {
      setError("Please paste valid JSON or drag in a JSON file to start conversion.");
      setConvertedDataList([]);
      setStats(null);
      return;
    }

    try {
      setError(null);
      let parsed: any;
      try {
        parsed = JSON.parse(text);
      } catch (parseErr: any) {
        throw new Error(`Syntax Error: ${parseErr.message}`);
      }

      let items: any[] = [];
      if (Array.isArray(parsed)) {
        items = parsed;
      } else if (typeof parsed === "object" && parsed !== null) {
        items = [parsed];
      } else {
        throw new Error("JSON payload must be a list (Array) or a structured Key-Value Object.");
      }

      // Process items (Flatten if toggled)
      const processedItems = items.map(item => {
        if (flattenNested) {
          return flattenObject(item);
        } else {
          // If not flattening, shallow copy with JSON stringification for nested objects
          const shallow: Record<string, any> = {};
          Object.keys(item).forEach(key => {
            if (item[key] !== null && typeof item[key] === 'object') {
              shallow[key] = JSON.stringify(item[key]);
            } else {
              shallow[key] = item[key];
            }
          });
          return shallow;
        }
      });

      // Extract unique columns in order
      const colSet = new Set<string>();
      processedItems.forEach(item => {
        Object.keys(item).forEach(k => colSet.add(k));
      });
      const columnsList = Array.from(colSet);

      if (columnsList.length === 0) {
        throw new Error("Could not find any structural property keys inside the JSON.");
      }

      setAvailableColumns(columnsList);
      
      // Keep column selection synchronized (default all to true on first conversion, otherwise preserve)
      const updatedSelection: Record<string, boolean> = {};
      columnsList.forEach(col => {
        updatedSelection[col] = selectedColumns[col] !== undefined ? selectedColumns[col] : true;
      });
      setSelectedColumns(updatedSelection);

      setConvertedDataList(processedItems);
      setCurrentPage(1);

      // Estimate byte size
      const byteLen = new Blob([text]).size;
      const sizeStr = byteLen < 1024 ? `${byteLen} B` : `${(byteLen / 1024).toFixed(2)} KB`;

      setStats({
        rowCount: processedItems.length,
        colCount: columnsList.length,
        keys: columnsList,
        approxSize: sizeStr
      });

    } catch (err: any) {
      setError(err.message || "Failed to process JSON stream.");
      setConvertedDataList([]);
      setStats(null);
    }
  };

  // Convert on input modifications
  useEffect(() => {
    if (jsonInput) {
      const timer = setTimeout(() => {
        handleProcessAndPreview(jsonInput);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [jsonInput, flattenNested, flattenSeparator]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Autofill filename from input file name (sans extension)
    const rawName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
    setFileName(rawName.replace(/\s+/g, '_'));

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setJsonInput(text);
      handleProcessAndPreview(text);
      setSuccess(`Loaded ${file.name} successfully!`);
      setTimeout(() => setSuccess(null), 3000);
    };
    reader.readAsText(file);
  };

  const handleDragDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const rawName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      setFileName(rawName.replace(/\s+/g, '_'));

      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setJsonInput(text);
        handleProcessAndPreview(text);
        setSuccess(`Loaded dropped file: ${file.name}`);
        setTimeout(() => setSuccess(null), 3000);
      };
      reader.readAsText(file);
    }
  };

  const loadSample = (type: "users" | "sales" | "simple") => {
    const sampleStr = JSON.stringify(samples[type], null, 2);
    setJsonInput(sampleStr);
    setFileName(`sample_${type}_report`);
    handleProcessAndPreview(sampleStr);
  };

  const clearAll = () => {
    setJsonInput("");
    setConvertedDataList([]);
    setAvailableColumns([]);
    setSelectedColumns({});
    setColumnRenames({});
    setStats(null);
    setError(null);
    setSuccess(null);
  };

  const handleColumnSelectionToggle = (col: string) => {
    setSelectedColumns(prev => ({
      ...prev,
      [col]: !prev[col]
    }));
  };

  const selectAllColumns = (val: boolean) => {
    const updated: Record<string, boolean> = {};
    availableColumns.forEach(c => {
      updated[c] = val;
    });
    setSelectedColumns(updated);
  };

  const handleRenameChange = (col: string, val: string) => {
    setColumnRenames(prev => ({
      ...prev,
      [col]: val
    }));
  };

  const handleDownloadExcel = async () => {
    if (convertedDataList.length === 0) {
      setError("No converted table data found. Please parse some valid JSON first.");
      return;
    }

    // Filter columns that are checked
    const activeCols = availableColumns.filter(c => selectedColumns[c]);
    if (activeCols.length === 0) {
      setError("Please select at least one column to include in the output spreadsheet.");
      return;
    }

    // Map rows to final key-values with optional renames
    const finalExportRows = convertedDataList.map(row => {
      const finalObj: Record<string, any> = {};
      activeCols.forEach(col => {
        const finalKeyName = columnRenames[col]?.trim() || col;
        let cellVal = row[col];
        if (cellVal === undefined || cellVal === null) {
          cellVal = nullValueRepresentation;
        }
        finalObj[finalKeyName] = cellVal;
      });
      return finalObj;
    });

    try {
      // Use the pinned local SheetJS package; do not load an outdated CDN copy.
      
      // Create SheetJS Worksheet
      const ws = XLSX.utils.json_to_sheet(finalExportRows);

      // Auto styling headers if requested
      if (autoBoldHeaders && ws["!ref"]) {
        // SheetJS basic cells range
        const range = XLSX.utils.decode_range(ws["!ref"]);
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const address = XLSX.utils.encode_cell({ r: range.s.r, c: C });
          if (!ws[address]) continue;
          // Set explicit cell metadata / font weight can be supported inside sheetjs but requires pro. 
          // For standard free version, we can write headers manually or add empty/bold settings where compatible.
        }
      }

      // Create workbook
      const wb = XLSX.utils.book_new();
      const sanitizedSheetName = sheetName.trim().substring(0, 31) || "Sheet1";
      XLSX.utils.book_append_sheet(wb, ws, sanitizedSheetName);

      // Determine book output type mapping
      let fileExt = fileFormat;
      let writeType: any = "xlsx";
      
      switch (fileFormat) {
        case "xlsx":
          writeType = "xlsx";
          break;
        case "xls":
          writeType = "biff8";
          break;
        case "ods":
          writeType = "ods";
          break;
        case "csv":
          writeType = "csv";
          break;
        default:
          writeType = "xlsx";
      }

      const rawBuffer = XLSX.write(wb, { bookType: writeType, type: "array" });
      const mimeType = fileFormat === "csv" 
        ? "text/csv;charset=utf-8;" 
        : fileFormat === "ods" 
          ? "application/vnd.oasis.opendocument.spreadsheet" 
          : fileFormat === "xls" 
            ? "application/vnd.ms-excel" 
            : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

      const blob = new Blob([rawBuffer], { type: mimeType });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      const finalSafeFileName = (fileName.trim() || "converted_data").replace(/[^a-zA-Z0-9_\-]/g, '_');
      link.href = url;
      link.download = `${finalSafeFileName}.${fileExt}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setSuccess(`Exported spreadsheet: ${finalSafeFileName}.${fileExt} successfully!`);
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(`Failed to compile Excel file: ${err.message}`);
    }
  };

  // Pagination bounds
  const totalPages = Math.max(1, Math.ceil(convertedDataList.length / itemsPerPage));
  const activePageRows = convertedDataList.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  
  const activeCols = availableColumns.filter(c => selectedColumns[c]);

  const handleCopyClipboard = () => {
    if (convertedDataList.length === 0) return;
    const filterCols = availableColumns.filter(c => selectedColumns[c]);
    
    // Copy as formatted TSV (tab separated) suitable for direct pasting into real Excel or Google Sheets
    const headerRow = filterCols.map(c => columnRenames[c] || c).join("\t");
    const dataRows = convertedDataList.map(row => {
      return filterCols.map(col => {
        const val = row[col];
        return val === undefined || val === null ? nullValueRepresentation : String(val).replace(/\t/g, " ");
      }).join("\t");
    });

    const fullTsvText = [headerRow, ...dataRows].join("\n");
    navigator.clipboard.writeText(fullTsvText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const filteredColumns = availableColumns.filter(c => 
    c.toLowerCase().includes(searchColumnFilter.toLowerCase()) ||
    (columnRenames[c] || "").toLowerCase().includes(searchColumnFilter.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-1 py-1" id="json-excel-converter">
      
      {/* Visual Alerts blocks */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-2xl flex items-start text-red-700 shadow-sm animate-fade-in" id="error-box">
          <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
          <div className="text-sm font-semibold">{error}</div>
        </div>
      )}

      {success && (
        <div className="mb-6 p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-2xl flex items-start text-emerald-800 shadow-sm animate-fade-in" id="success-box">
          <Check className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5 text-emerald-600" />
          <div className="text-sm font-semibold">{success}</div>
        </div>
      )}

      {/* Hero Header instructions section */}
      <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 mb-8 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="bg-amber-150 text-amber-800 text-[10px] uppercase font-black px-2 py-0.5 rounded-md border border-amber-250">{et.spreadsheetEngine}</span>
            <span className="text-slate-400 font-mono text-xs">v4.2.0</span>
          </div>
          <h2 className="text-slate-800 font-bold text-lg">{batch3Data.jsonToExcelTitle}</h2>
          <p className="text-slate-500 text-xs leading-relaxed max-w-3xl">
            {batch3Data.jsonToExcelSubtitle}
          </p>
        </div>

        {/* Rapid paste templates shortcuts */}
        <div className="flex flex-wrap gap-2 flex-shrink-0">
          <button 
            onClick={() => loadSample("users")}
            className="px-3 py-2 bg-white hover:bg-slate-100 border border-slate-250 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{batch3Data.sampleUsers}</span>
          </button>
          <button 
            onClick={() => loadSample("sales")}
            className="px-3 py-2 bg-white hover:bg-slate-100 border border-slate-250 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-500" />
            <span>{batch3Data.nestedSales}</span>
          </button>
          <button 
            onClick={() => loadSample("simple")}
            className="px-3 py-2 bg-white hover:bg-slate-100 border border-slate-250 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
          >
            <Grid className="w-3.5 h-3.5 text-emerald-500" />
            <span>{batch3Data.flatProducts}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Input, settings, customization */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* 1. Raw Textarea Paste Container */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
                {batch3Data.inputJsonSource}
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{batch3Data.uploadFile}</span>
                </button>
                <button
                  onClick={clearAll}
                  className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                  title="Clear Workspace"
                >
                  <Trash2 className="w-4 h-4" />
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

            {/* Drag Drop wrapping container */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDragDrop}
              className="relative rounded-xl border-2 border-dashed border-slate-200 focus-within:border-amber-400 hover:border-slate-350 transition-colors bg-slate-50/50 p-2"
            >
              <textarea
                value={jsonInput}
                onChange={(e) => {
                  setJsonInput(e.target.value);
                  setError(null);
                }}
                placeholder={`Paste your JSON array or object here...\n\nExample:\n[\n  { "Product": "Laptop", "Sales": 120 },\n  { "Product": "Monitor", "Sales": 80 }\n]`}
                className="w-full h-64 p-3 font-mono text-xs bg-transparent border-0 focus:ring-0 focus:outline-none resize-y text-slate-800 placeholder-slate-400"
              />
              <div className="absolute bottom-2 right-2 text-[9px] font-mono text-slate-400 bg-white/80 border border-slate-200 px-2 py-0.5 rounded">
                JSON
              </div>
            </div>
          </div>

          {/* 2. File and Sheet Options parameters */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-5">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5 border-b border-slate-100 pb-3">
              <Settings className="w-4 h-4 text-amber-500" />
              <span>{batch3Data.exportConfigurations}</span>
            </h3>

            <div className="space-y-4">
              
              {/* Filename and workbook sheet name */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {batch3Data.fileExportName}
                  </label>
                  <input
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder="converted_data"
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/15 focus:border-amber-500 outline-none text-slate-800 text-xs font-semibold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {batch3Data.sheetName}
                  </label>
                  <input
                    type="text"
                    value={sheetName}
                    onChange={(e) => setSheetName(e.target.value.substring(0, 31))}
                    maxLength={31}
                    placeholder="Sheet1"
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/15 focus:border-amber-500 outline-none text-slate-800 text-xs font-semibold"
                  />
                </div>
              </div>

              {/* Format selection and Null value options */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {batch3Data.exportFormat}
                  </label>
                  <select
                    value={fileFormat}
                    onChange={(e) => setFileFormat(e.target.value)}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/15 focus:border-amber-500 outline-none text-slate-800 text-xs font-semibold"
                  >
                    <option value="xlsx">Excel Workbook (.xlsx)</option>
                    <option value="xls">Excel 97-2003 (.xls)</option>
                    <option value="ods">OpenDocument Sheet (.ods)</option>
                    <option value="csv">Standard CSV File (.csv)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    {et.nullValue}
                  </label>
                  <input
                    type="text"
                    value={nullValueRepresentation}
                    onChange={(e) => setNullValueRepresentation(e.target.value)}
                    placeholder={et.emptyStringPlaceholder}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/15 focus:border-amber-500 outline-none text-slate-800 text-xs font-semibold"
                  />
                </div>
              </div>

              {/* Flatten Options parameters toggle */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-3 text-slate-700 font-bold text-xs cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={flattenNested}
                      onChange={(e) => setFlattenNested(e.target.checked)}
                      className="w-4 h-4 rounded text-amber-500 border-slate-350 focus:ring-amber-500 accent-amber-500"
                    />
                    <span>{batch3Data.flattenNested}</span>
                  </label>
                  
                  {flattenNested && (
                    <div className="flex items-center space-x-1 bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200">
                      <span className="text-[10px] text-slate-500">Sep:</span>
                      <input
                        type="text"
                        value={flattenSeparator}
                        onChange={(e) => setFlattenSeparator(e.target.value.substring(0, 3))}
                        className="w-8 h-5 text-center text-xs font-mono font-bold bg-transparent border-0 focus:ring-0 outline-none"
                        maxLength={3}
                      />
                    </div>
                  )}
                </div>

                <label className="flex items-center space-x-3 text-slate-700 font-bold text-xs cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={autoBoldHeaders}
                    onChange={(e) => setAutoBoldHeaders(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-500 border-slate-350 focus:ring-amber-500 accent-amber-500"
                  />
                  <span>{batch3Data.autoBoldHeader}</span>
                </label>
              </div>

            </div>
          </div>

          {/* Quick Metrics stats visual */}
          {stats && (
            <div className="bg-amber-50/40 border border-amber-200/50 rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-bold text-amber-800 uppercase tracking-widest flex items-center space-x-1.5">
                <Info className="w-4 h-4 text-amber-600" />
                <span>{batch3Data.conversionMetrics}</span>
              </h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-white p-2.5 rounded-xl border border-amber-200/30">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">{batch3Data.rows}</span>
                  <span className="text-lg font-black text-slate-800 font-mono">{stats.rowCount}</span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-200/30">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">{batch3Data.columns}</span>
                  <span className="text-lg font-black text-slate-800 font-mono">{stats.colCount}</span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-200/30">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">{batch3Data.fileWeight}</span>
                  <span className="text-lg font-black text-slate-800 font-mono">{stats.approxSize}</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Column - Table Preview & Active Columns layout editor */}
        <div className="lg:col-span-7 space-y-6">
          
          {convertedDataList.length > 0 ? (
            <div className="space-y-6">
              
              {/* Columns Editor Selector block */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
                      {batch3Data.selectColumns}
                    </span>
                    <span className="text-[11px] text-slate-400 block leading-tight">
                      {batch3Data.filterColumns}
                    </span>
                  </div>

                  {/* Bulk columns actions */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => selectAllColumns(true)}
                      className="px-2 py-1 text-[10px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md transition-colors cursor-pointer"
                    >
                      {batch3Data.selectAll}
                    </button>
                    <button
                      onClick={() => selectAllColumns(false)}
                      className="px-2 py-1 text-[10px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md transition-colors cursor-pointer"
                    >
                      {batch3Data.clearAll}
                    </button>
                  </div>
                </div>

                {/* Search columns filter */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Search className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="text"
                    value={searchColumnFilter}
                    onChange={(e) => setSearchColumnFilter(e.target.value)}
                    placeholder={batch3Data.filterColumns}
                    className="w-full h-8 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>

                {/* Columns Checklist Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-48 overflow-y-auto pr-1">
                  {filteredColumns.map((col) => {
                    const isChecked = !!selectedColumns[col];
                    return (
                      <div 
                        key={col} 
                        className={`p-2 rounded-xl border flex items-center justify-between transition-colors ${
                          isChecked 
                            ? "bg-amber-50/30 border-amber-200/50" 
                            : "bg-slate-50 border-slate-100 opacity-60"
                        }`}
                      >
                        <label className="flex items-center space-x-2.5 cursor-pointer flex-grow select-none pr-2">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleColumnSelectionToggle(col)}
                            className="w-3.5 h-3.5 rounded text-amber-500 border-slate-350 focus:ring-amber-500 accent-amber-500"
                          />
                          <span className="text-xs font-mono font-bold text-slate-700 truncate max-w-[120px]" title={col}>
                            {col}
                          </span>
                        </label>

                        {isChecked && (
                          <input
                            type="text"
                            value={columnRenames[col] || ""}
                            onChange={(e) => handleRenameChange(col, e.target.value)}
                            placeholder={et.renameCol}
                            className="w-[110px] h-7 px-2 bg-white border border-slate-200 rounded text-[11px] font-semibold text-slate-700 focus:ring-1 focus:ring-amber-500 outline-none"
                            title="Write dynamic Excel header text for this column"
                          />
                        )}
                      </div>
                    );
                  })}
                  {filteredColumns.length === 0 && (
                    <div className="col-span-2 text-center py-4 text-xs text-slate-400">
                      {et.noMatchingColumns}
                    </div>
                  )}
                </div>
              </div>

              {/* 3. Live Excel Sheet Preview Grid */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
                      {batch3Data.liveTablePreview}
                    </span>
                    <span className="bg-amber-100 text-amber-800 text-[9px] px-2 py-0.5 rounded-full font-bold">
                      {batch3Data.rowsCount}: {convertedDataList.length}
                    </span>
                  </div>

                  {/* Download and copy buttons actions */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleCopyClipboard}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors flex items-center space-x-1 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{et.copiedTsv}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-500" />
                          <span>{batch3Data.copyCode}</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleDownloadExcel}
                      className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg transition-all shadow-md hover:shadow-amber-500/10 flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{batch3Data.downloadSpreadsheet}</span>
                    </button>
                  </div>
                </div>

                {/* Custom Spreadsheet Grid style table */}
                <div className="border border-slate-250 rounded-xl overflow-x-auto bg-slate-50/50 shadow-inner max-w-full">
                  <table className="w-full text-left border-collapse font-mono text-[11px] text-slate-700 min-w-[500px]">
                    
                    {/* Header Columns Alphabet identifiers in Excel A, B, C style */}
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-250 text-center select-none text-slate-400 font-bold">
                        <th className="w-10 border-r border-slate-250 bg-slate-150 p-1 font-mono text-[10px]"></th>
                        {activeCols.map((col, idx) => {
                          // Generate spreadsheet col naming A, B, C ... Z, AA, AB
                          let letter = "";
                          let temp = idx;
                          while (temp >= 0) {
                            letter = String.fromCharCode((temp % 26) + 65) + letter;
                            temp = Math.floor(temp / 26) - 1;
                          }
                          return (
                            <th key={col} className="border-r border-slate-200 p-1 font-mono text-[10px] min-w-[120px] max-w-[180px] bg-slate-150">
                              {letter}
                            </th>
                          );
                        })}
                      </tr>

                      {/* Actual headers names (Original or Custom renames) */}
                      <tr className="bg-slate-50 border-b border-slate-250 text-slate-800 font-bold select-none">
                        <th className="w-10 text-center border-r border-slate-250 bg-slate-100 p-2 font-mono text-[10px] text-slate-400">1</th>
                        {activeCols.map((col) => (
                          <th key={col} className="border-r border-slate-200 px-3 py-2 text-left truncate font-bold text-slate-900 bg-amber-50/10" title={col}>
                            {columnRenames[col]?.trim() || col}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    {/* Spreadsheet Cells rows content */}
                    <tbody>
                      {activePageRows.map((row, rowIdx) => {
                        const globalRowNumber = (currentPage - 1) * itemsPerPage + rowIdx + 2; // Excel row numbering starts at 1, header is row 1
                        return (
                          <tr key={rowIdx} className="border-b border-slate-150 hover:bg-amber-500/5 bg-white transition-colors">
                            {/* Row index number in Excel */}
                            <td className="w-10 text-center border-r border-slate-250 bg-slate-100 p-1.5 font-mono text-[10px] font-bold text-slate-400 select-none">
                              {globalRowNumber}
                            </td>
                            {/* Cell Values */}
                            {activeCols.map((col) => {
                              const val = row[col];
                              const isNull = val === undefined || val === null;
                              return (
                                <td key={col} className="border-r border-slate-150 px-3 py-2 truncate max-w-[180px]" title={isNull ? "" : String(val)}>
                                  {isNull ? (
                                    <span className="text-slate-350 italic">{nullValueRepresentation || "(null)"}</span>
                                  ) : (
                                    String(val)
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls bar */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 select-none">
                    <span className="text-xs text-slate-400">
                      Showing {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, convertedDataList.length)} of {convertedDataList.length} rows
                    </span>

                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="p-1.5 rounded-lg border border-slate-250 hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-bold text-slate-600 px-2">
                        Page {currentPage} / {totalPages}
                      </span>
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="p-1.5 rounded-lg border border-slate-250 hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Blank empty preview visual state */
            <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-12 text-center flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center">
                <FileSpreadsheet className="w-8 h-8 text-amber-500" />
              </div>
              <div className="space-y-1 max-w-[280px]">
                <h4 className="text-sm font-bold text-slate-700">{batch3Data.jsonToExcelTitle}</h4>
                <p className="text-xs text-slate-400">
                  {batch3Data.jsonToExcelSubtitle}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <button
                  onClick={() => loadSample("users")}
                  className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-slate-950/10 cursor-pointer"
                >
                  {batch3Data.sampleUsers}
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-250 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  {batch3Data.uploadFile}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import yaml from "js-yaml";
import { useI18n } from "../i18n/context";
import { 
  FileCode, 
  ArrowLeftRight, 
  Copy, 
  Check, 
  Download, 
  Trash2, 
  Upload, 
  Info, 
  AlertCircle,
  FileDown,
  Sparkles,
  RefreshCw
} from "lucide-react";

const DEMO_YAML_CONFIG = `# Simple Kubernetes Deployment Manifest
apiVersion: apps/v1
kind: Deployment
metadata:
  name: dynamic-web-app
  labels:
    tier: frontend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web-server
  template:
    metadata:
      labels:
        app: web-server
    spec:
      containers:
        - name: nginx-ingress
          image: nginx:1.25-alpine
          ports:
            - containerPort: 80
`;

const DEMO_JSON_CONFIG = `{
  "projectName": "RevaTools Dev Suite",
  "version": "4.2.0",
  "private": true,
  "theme": "dark-solarized",
  "features": [
    "Side-by-side diffing",
    "Offline converters",
    "JSON Tree comparisons"
  ],
  "serverDetails": {
    "host": "0.0.0.0",
    "port": 3000,
    "sslEnabled": false
  }
}
`;

export default function YamlJsonConverter() {
  const { batch3Data, batch9 } = useI18n();
  const [sourceCode, setSourceCode] = useState("");
  const [targetCode, setTargetCode] = useState("");
  const [convertMode, setConvertMode] = useState<"yaml-to-json" | "json-to-yaml">("yaml-to-json");
  const [indentSize, setIndentSize] = useState<number>(2);
  const [isCopied, setIsCopied] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [autoDetect, setAutoDetect] = useState(true);

  // Perform translation
  const translateCode = (input: string, mode: "yaml-to-json" | "json-to-yaml") => {
    const trimmedInput = input.trim();
    if (!trimmedInput) {
      setTargetCode("");
      setParseError(null);
      return;
    }

    try {
      if (mode === "yaml-to-json") {
        // Parse YAML and print as JSON
        const parsed = yaml.load(trimmedInput);
        setTargetCode(JSON.stringify(parsed === undefined ? null : parsed, null, indentSize));
        setParseError(null);
      } else {
        // Parse JSON and print as YAML
        const parsedObj = JSON.parse(trimmedInput);
        const yamlOutput = yaml.dump(parsedObj, {
          indent: indentSize,
          noRefs: true,
          lineWidth: -1
        });
        setTargetCode(yamlOutput);
        setParseError(null);
      }
    } catch (err: any) {
      setParseError(err.message || batch9.failedSyntaxGrammar);
      setTargetCode("");
    }
  };

  // Run translation on state changes
  useEffect(() => {
    translateCode(sourceCode, convertMode);
  }, [sourceCode, convertMode, indentSize]);

  // Handle auto detect
  const handleSourceChange = (val: string) => {
    setSourceCode(val);
    
    if (!autoDetect || !val.trim()) return;

    const trimmed = val.trim();
    // Simple heuristic to check if JSON
    const isJson = trimmed.startsWith("{") && trimmed.endsWith("}") || trimmed.startsWith("[") && trimmed.endsWith("]");
    
    if (isJson && convertMode !== "json-to-yaml") {
      setConvertMode("json-to-yaml");
    } else if (!isJson && convertMode !== "yaml-to-json") {
      setConvertMode("yaml-to-json");
    }
  };

  // Copy output
  const handleCopy = () => {
    if (!targetCode) return;
    navigator.clipboard.writeText(targetCode).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  // Download output
  const handleDownload = () => {
    if (!targetCode) return;
    const isJsonMode = convertMode === "yaml-to-json";
    const extension = isJsonMode ? ".json" : ".yaml";
    const mimeType = isJsonMode ? "application/json" : "text/yaml";
    const blob = new Blob([targetCode], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `converted_file${extension}`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // Import local file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!/\.(json|yaml|yml)$/i.test(file.name)) {
      setParseError("Choose a .json, .yaml or .yml file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setParseError("Files must be 10 MB or smaller.");
      return;
    }
    setParseError(null);
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (txt) => {
      const content = txt.target?.result as string;
      if (typeof content === "string") {
        if (file.name.toLowerCase().endsWith(".json")) {
          setConvertMode("json-to-yaml");
        } else if (file.name.toLowerCase().endsWith(".yaml") || file.name.toLowerCase().endsWith(".yml")) {
          setConvertMode("yaml-to-json");
        }
        setSourceCode(content);
      }
    };
    reader.onerror = () => setParseError("The selected file could not be read.");
    reader.onabort = () => setParseError("File reading was cancelled.");
    reader.readAsText(file);
  };

  // Drag and Drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    if (!/\.(json|yaml|yml)$/i.test(file.name)) {
      setParseError("Choose a .json, .yaml or .yml file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setParseError("Files must be 10 MB or smaller.");
      return;
    }

    setParseError(null);
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (txt) => {
      const content = txt.target?.result as string;
      if (content) {
        if (file.name.toLowerCase().endsWith(".json")) {
          setConvertMode("json-to-yaml");
        } else if (file.name.toLowerCase().endsWith(".yaml") || file.name.toLowerCase().endsWith(".yml")) {
          setConvertMode("yaml-to-json");
        }
        setSourceCode(content);
      }
    };
    reader.onerror = () => setParseError("The selected file could not be read.");
    reader.onabort = () => setParseError("File reading was cancelled.");
    reader.readAsText(file);
  };

  // Reset inputs
  const handleClear = () => {
    setSourceCode("");
    setTargetCode("");
    setParseError(null);
    setFileName(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="yaml-json-converter-parent" onDragOver={handleDragOver} onDrop={handleDrop}>
      {/* Top Banner Description */}
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-650" /> {batch3Data.yamlJsonTitle}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {batch3Data.yamlJsonSubtitle}
          </p>
        </div>

        {/* Demo Fast Preset buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => {
              setConvertMode("yaml-to-json");
              handleSourceChange(DEMO_YAML_CONFIG);
            }}
            className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold text-[11px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            {batch3Data.loadYamlDemo}
          </button>
          <button
            onClick={() => {
              setConvertMode("json-to-yaml");
              handleSourceChange(DEMO_JSON_CONFIG);
            }}
            className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 font-extrabold text-[11px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            {batch3Data.loadJsonDemo}
          </button>
        </div>
      </div>

      {/* Settings Options panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-slate-50 border border-slate-200/60 rounded-2xl p-4">
        {/* Toggle Conversion orientation */}
        <div className="flex flex-col justify-center space-y-1">
          <label className="text-xs font-bold text-slate-600 block">{batch3Data.conversionDirection}</label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setConvertMode(convertMode === "yaml-to-json" ? "json-to-yaml" : "yaml-to-json")}
              className="flex items-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer w-full text-center justify-center.5"
            >
              <ArrowLeftRight className="w-4 h-4 shrink-0" />
              <span>{convertMode === "yaml-to-json" ? "YAML ➔ JSON" : "JSON ➔ YAML"}</span>
            </button>
          </div>
        </div>

        {/* Indent configuration options */}
        <div className="flex flex-col justify-center space-y-1">
          <label className="text-xs font-bold text-slate-600 block">{batch3Data.outputIndent}</label>
          <div className="grid grid-cols-3 gap-1">
            {[2, 4, 8].map((size) => (
              <button
                key={size}
                onClick={() => setIndentSize(size)}
                type="button"
                className={`py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                  indentSize === size
                    ? "bg-slate-800 text-white border-slate-800 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {size} {batch3Data.spaces}
              </button>
            ))}
          </div>
        </div>

        {/* File Drag status & Smart Auto detect flag */}
        <div className="flex flex-col justify-center space-y-1">
          <label className="text-xs font-bold text-slate-600 block">{batch3Data.smartSettings}</label>
          <div className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-3 py-2">
            <span className="text-xs font-semibold text-slate-600">{batch3Data.autoDetectInput}</span>
            <button
              type="button"
              onClick={() => setAutoDetect(!autoDetect)}
              className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                autoDetect ? "bg-emerald-500 flex justify-end" : "bg-slate-300 flex justify-start"
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-sm block"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Dual editor boxes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-6">
        {/* Source panel */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <FileCode className="w-4 h-4 text-indigo-650" />
              {batch3Data.sourceInput} ({convertMode === "yaml-to-json" ? "YAML" : "JSON"})
            </span>

            {sourceCode && (
              <button
                onClick={handleClear}
                className="text-xs text-rose-500 hover:text-rose-700 font-bold flex items-center gap-0.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> {batch3Data.clearText}
              </button>
            )}
          </div>

          <div className="relative">
            <textarea
              value={sourceCode}
              onChange={(e) => handleSourceChange(e.target.value)}
              placeholder={convertMode === "yaml-to-json" ? "apiVersion: apps/v1\nkind: Service\nmetadata:\n  name: billing-svc" : '{\n  "serviceName": "billing-svc",\n  "replicas": 3\n}'}
              className="w-full h-[380px] p-4 font-mono text-sm border border-slate-200 bg-slate-50/50 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-150 focus:border-indigo-600 resize-none leading-relaxed shadow-inner font-semibold"
            />
            
            {/* Visual drag overlay if empty file */}
            {!sourceCode && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-slate-50/50 border border-dashed border-slate-300 rounded-xl pointer-events-none">
                <Upload className="w-8 h-8 text-indigo-400 mb-2 animate-bounce" />
                <p className="text-xs font-bold text-slate-700">{batch3Data.pasteOrDrop}</p>
                <p className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">{batch3Data.supportsFormats}</p>
                
                <label className="mt-3.5 pointer-events-auto cursor-pointer text-xs font-black bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded-lg transition-colors">
                  {batch3Data.uploadLocalFile}
                  <input
                    type="file"
                    accept=".json,.yaml,.yml"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </div>

          {fileName && (
            <p className="text-xs text-emerald-700 font-bold flex items-center gap-1 bg-emerald-50 border border-emerald-100 px-2.5 py-1.5 rounded-lg">
              <Check className="w-4 h-4 text-emerald-500" /> {batch3Data.uploadLocalFile}: <span className="font-mono">{fileName}</span>
            </p>
          )}

          {parseError && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-xs text-rose-800 font-semibold shadow-sm">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 mt-0.5" />
              <div>
                <p className="font-bold">{batch9.syntaxError}</p>
                <p className="font-mono text-[11px] opacity-90 mt-1 whitespace-pre-wrap leading-relaxed">
                  {parseError}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Parsed Output panel */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-teal-600" />
              {batch3Data.convertedTarget} ({convertMode === "yaml-to-json" ? "JSON" : "YAML"})
            </span>

            <div className="flex items-center gap-1.5">
              {targetCode && (
                <button
                  onClick={handleDownload}
                  className="p-1 px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                  title="Download File"
                >
                  <FileDown className="w-3.5 h-3.5" /> {batch3Data.downloadFile}
                </button>
              )}
              {targetCode && (
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1 px-3 py-1 bg-amber-500 hover:bg-amber-600 font-bold rounded-lg text-xs text-slate-950 transition-colors cursor-pointer"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? batch3Data.copiedArray : batch3Data.copyCode}</span>
                </button>
              )}
            </div>
          </div>

          <div className="relative">
            {targetCode ? (
              <div className="border border-slate-250 bg-slate-950 shadow-inner p-4 rounded-xl min-h-[380px] max-h-[380px] overflow-y-auto">
                <pre className="font-mono text-xs leading-relaxed select-all text-slate-100 whitespace-pre">
                  {targetCode}
                </pre>
              </div>
            ) : (
              <div className="h-[380px] border border-slate-200 rounded-xl bg-slate-50/40 flex flex-col items-center justify-center text-center p-6">
                <Info className="w-8 h-8 text-slate-300 mb-2" />
                <p className="text-xs font-bold text-slate-400">{batch3Data.convertedTarget}</p>
                <p className="text-[11px] text-slate-400 max-w-xs mt-1">{batch3Data.supportsFormats}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Guide details help box */}
      <div className="bg-slate-50/50 border border-slate-200/60 rounded-xl p-4 flex items-start gap-2.5 text-xs text-slate-500">
        <Info className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
        <div className="leading-relaxed">
          <p className="font-bold text-slate-700">{batch9.syntaxTips}</p>
          <ul className="list-disc pl-4 mt-1.5 space-y-1 font-medium">
            <li>{batch9.yamlCommentsTip}</li>
            <li>{batch9.useSpacesTip}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

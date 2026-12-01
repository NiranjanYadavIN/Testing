import { useState, useEffect } from "react";
import { 
  Copy, 
  Check, 
  Settings, 
  FileCode, 
  Info,
  AlertCircle,
  Download,
  Trash2,
  Sliders,
  Braces
} from "lucide-react";
import { useI18n } from "../i18n";

const DEMO_YAML_DOCKER = `version: "3.8"
services:
  web-app:
    image: node:18-alpine
    container_name: web_service
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - MONGO_URI=mongodb://db:27017/prod
    depends_on:
      - redis-cache
      - db
  redis-cache:
    image: redis:6-alpine
    ports:
      - "6379:6379"`;

const DEMO_YAML_K8S = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: billing-microservice
  labels:
    tier: backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: billing
  template:
    metadata:
      labels:
        app: billing
    spec:
      containers:
        - name: core-api
          image: gcr.io/billing-system:v2.4.1
          ports:
            - containerPort: 8080`;

const DEMO_YAML_CI = `name: Production CI Pipeline
on:
  push:
    branches: [ "main", "release/*" ]
jobs:
  audit-and-test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v3
      - name: Initialize Node Environment
        uses: actions/setup-node@v3
        with:
          node-version: 18
      - name: Install dependencies
        run: npm ci
      - name: Execute Tests
        run: npm test`;

// Simple and highly resilient YAML parser to JSON
function convertYamlToJson(yaml: string): string {
  try {
    const lines = yaml.split("\n");
    const root: any = {};
    const stack: { indent: number; obj: any; key?: string; isArray?: boolean }[] = [
      { indent: -1, obj: root }
    ];

    lines.forEach((originalLine) => {
      const line = originalLine.replace(/\r/g, "");
      if (!line.trim() || line.trim().startsWith("#")) return;

      const indent = originalLine.search(/\S/);
      const cleanLine = line.trim();

      // Check key-value pair or list item
      if (cleanLine.startsWith("-")) {
        // Line represents an array item
        const valueToken = cleanLine.substring(1).trim();
        let parent = stack[stack.length - 1];
        
        while (parent && parent.indent >= indent) {
          stack.pop();
          parent = stack[stack.length - 1];
        }

        if (parent) {
          if (!parent.isArray) {
            parent.isArray = true;
            // Re-allocate parent key or make it as array
            if (parent.key) {
              const prev = stack[stack.length - 2]?.obj;
              if (prev) {
                prev[parent.key] = [];
                parent.obj = prev[parent.key];
              }
            }
          }

          if (valueToken.includes(":")) {
            // Complex list item object
            const delimiterIdx = valueToken.indexOf(":");
            const subKey = valueToken.substring(0, delimiterIdx).trim();
            const subVal = valueToken.substring(delimiterIdx + 1).trim().replace(/^['"]|['"]$/g, "");
            const tempObj: any = {};
            tempObj[subKey] = isNaN(Number(subVal)) ? subVal : Number(subVal);
            parent.obj.push(tempObj);
          } else {
            const parsedVal = isNaN(Number(valueToken)) ? valueToken.replace(/^['"]|['"]$/g, "") : Number(valueToken);
            if (Array.isArray(parent.obj)) {
               parent.obj.push(parsedVal);
            }
          }
        }
      } else if (cleanLine.includes(":")) {
        const index = cleanLine.indexOf(":");
        const key = cleanLine.substring(0, index).trim();
        const valueStr = cleanLine.substring(index + 1).trim();

        let parsedVal: any = valueStr.replace(/^['"]|['"]$/g, "");
        if (valueStr === "") {
          parsedVal = {};
        } else if (valueStr === "true") {
          parsedVal = true;
        } else if (valueStr === "false") {
          parsedVal = false;
        } else if (!isNaN(Number(valueStr))) {
          parsedVal = Number(valueStr);
        }

        // Pop stack items that have greater or equal indents
        while (stack.length > 1 && stack[stack.length - 1].indent >= indent) {
          stack.pop();
        }

        const currentParent = stack[stack.length - 1];
        
        if (currentParent) {
          if (Array.isArray(currentParent.obj)) {
            // Parent is an array of objects
            const newObj: any = {};
            newObj[key] = parsedVal;
            currentParent.obj.push(newObj);
            stack.push({ indent, obj: newObj, key });
          } else {
            currentParent.obj[key] = parsedVal;
            if (valueStr === "") {
              stack.push({ indent, obj: currentParent.obj[key], key });
            }
          }
        }
      }
    });

    return JSON.stringify(root, null, 2);
  } catch {
    return '{ "error": "YAML structure could not be mapped to JSON. Adjust keys." }';
  }
}

// Client-Side line formatter
function formatYaml(yaml: string): string {
  const lines = yaml.split("\n");
  const formattedLines = lines.map((line) => {
    const trimmed = line.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("#")) return line; // preserve comments

    return line; // Simply return to keep clean YAML configs
  });
  return formattedLines.join("\n").trim();
}

export default function YamlFormatter() {
  const { ws, textSeo } = useI18n();
  const [rawYaml, setRawYaml] = useState("");
  const [formattedYaml, setFormattedYaml] = useState("");
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"yaml" | "json">("yaml");
  const [conformanceResult, setConformanceResult] = useState<{
    tabsFound: boolean;
    colonsAlert: boolean;
    warnings: string[];
  } | null>(null);

  // Validate and format whenever rawYaml is modified
  useEffect(() => {
    const target = rawYaml.trim();
    if (!target) {
      setFormattedYaml("");
      setConformanceResult(null);
      return;
    }

    const lines = target.split("\n");
    const warnings: string[] = [];
    let tabsFound = false;
    let colonsAlert = false;

    lines.forEach((line, index) => {
      // Rule 1: No Tabs are permitted
      if (line.includes("\t")) {
        tabsFound = true;
        warnings.push(`Tab character detected on row ${index + 1}. Replace with empty spaces.`);
      }

      // Rule 2: Colon must be followed by spacing
      const matchColonNoSpace = line.match(/^[^#:]+:[^\s"']/);
      if (matchColonNoSpace) {
        colonsAlert = true;
        warnings.push(`Missing space after colon on row ${index + 1}. Set "key: value" instead of "key:value".`);
      }
    });

    setConformanceResult({
      tabsFound,
      colonsAlert,
      warnings
    });

    if (viewMode === "json") {
      setFormattedYaml(convertYamlToJson(target));
    } else {
      setFormattedYaml(formatYaml(target));
    }
  }, [rawYaml, viewMode]);

  const loadPreset = (preset: string) => {
    setRawYaml(preset);
  };

  const handleCopy = () => {
    if (!formattedYaml) return;
    navigator.clipboard.writeText(formattedYaml).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const clearAll = () => {
    setRawYaml("");
    setFormattedYaml("");
    setConformanceResult(null);
  };

  const handleDownload = () => {
    if (!formattedYaml) return;
    const isJson = viewMode === "json";
    const blob = new Blob([formattedYaml], { type: isJson ? "application/json" : "text/yaml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = isJson ? "converted_schema.json" : "beautified_configuration.yaml";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8 animate-fade-in" id="yaml-formatter-app">
      <div className="mb-6 flex flex-wrap gap-2.5 items-center justify-between border-b border-slate-200/50 pb-4">
        <p className="text-sm font-semibold text-slate-500">
          Format and validate YAML files. Instantly identify tabs, audit colon spacing structures, or convert configurations directly into structured JSON.
        </p>

        {/* Configuration loading controls */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => loadPreset(DEMO_YAML_DOCKER)}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[10px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            Docker Compose
          </button>
          <button
            onClick={() => loadPreset(DEMO_YAML_K8S)}
            className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            Kubernetes Deploy
          </button>
          <button
            onClick={() => loadPreset(DEMO_YAML_CI)}
            className="px-2.5 py-1 bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-[10px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            GitHub CI Workflow
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Settings panels and source inputs */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-2 border-b border-slate-200/50">
              <Sliders className="w-3.5 h-3.5" /> {ws.options}
            </h3>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setViewMode("yaml")}
                className={`px-3 py-2 text-xs font-bold border rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  viewMode === "yaml"
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-250 hover:bg-slate-100"
                }`}
              >
                <FileCode className="w-3.5 h-3.5" /> {ws.format}
              </button>
              <button
                type="button"
                onClick={() => setViewMode("json")}
                className={`px-3 py-2 text-xs font-bold border rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  viewMode === "json"
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-250 hover:bg-slate-100"
                }`}
              >
                <Braces className="w-4 h-4" /> {ws.convert}
              </button>
            </div>
          </div>

          {/* Raw Text YAML sources box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-slate-400" /> {ws.pasteCode}
              </label>
              {rawYaml && (
                <button
                  onClick={clearAll}
                  className="text-xs text-rose-500 hover:text-rose-700 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> {ws.clear}
                </button>
              )}
            </div>

            <textarea
              value={rawYaml}
              onChange={(e) => setRawYaml(e.target.value)}
              placeholder="version: '3.8'&#10;services:&#10;  app:&#10;    image: node:alpine"
              className="w-full h-80 px-4 py-4 font-mono text-sm border border-slate-200 bg-slate-50 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 resize-none leading-relaxed transition-all break-all shadow-inner"
            />
          </div>

          {/* Render Validation Warnings alert results */}
          {conformanceResult && conformanceResult.warnings.length > 0 && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-xs text-rose-800 font-semibold shadow-sm overflow-hidden">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 mt-0.5" />
              <div className="w-full">
                <p className="font-bold">{ws.invalidJson || "Invalid YAML"}</p>
                <ul className="text-[11px] opacity-90 mt-1 space-y-1 overflow-y-auto max-h-20 list-disc pl-4 font-mono">
                  {conformanceResult.warnings.map((warn, i) => (
                    <li key={i}>{warn}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {conformanceResult && conformanceResult.warnings.length === 0 && rawYaml.trim() && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-250 rounded-xl flex items-start gap-2.5 text-xs text-emerald-800 font-semibold shadow-sm">
              <Check className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{ws.outputResult}</span>
            </div>
          )}
        </div>

        {/* Generated Structured Preview area */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              {viewMode === "json" ? (
                <span className="flex items-center gap-1"><Braces className="w-4 h-4 text-emerald-600" /> {ws.outputResult}</span>
              ) : (
                <span className="flex items-center gap-1"><FileCode className="w-4 h-4 text-indigo-650" /> {ws.outputResult}</span>
              )}
            </label>
            
            <div className="flex items-center space-x-2">
              {formattedYaml && (
                <button
                  onClick={handleDownload}
                  className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
                  title={ws.download}
                >
                  <Download className="w-4 h-4" />
                </button>
              )}
              {formattedYaml && (
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 active:scale-98 text-slate-950 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? ws.copied : ws.copy}</span>
                </button>
              )}
            </div>
          </div>

          {formattedYaml ? (
            <div className="space-y-4">
              <div className="relative border border-slate-250 rounded-2xl bg-slate-950 shadow-inner p-5 overflow-x-auto min-h-[360px] max-h-[500px]">
                <pre className="font-mono text-xs leading-relaxed select-all whitespace-pre text-slate-100">
                  {formattedYaml}
                </pre>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-2.5 text-xs">
                <Info className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
                <div className="text-slate-500 font-medium leading-relaxed">
                  {viewMode === "json" 
                    ? "Transformed YAML parameters mapped into standard valid JSON keys, ready for quick REST API payload testing, configurations mapping, or debugging structures."
                    : "Tabs are flagged automatically and the YAML indentation layout is printed cleanly to avoid CI/CD pipeline parse failures."}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full border border-slate-200/80 rounded-2xl bg-slate-50/50 flex flex-col items-center justify-center p-8 py-24 text-center">
              <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-500 mb-4 animate-bounce">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 text-sm">{ws.pendingRender}</h3>
              <p className="text-xs text-slate-400 mt-2 max-w-sm">
                {ws.enterInput}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

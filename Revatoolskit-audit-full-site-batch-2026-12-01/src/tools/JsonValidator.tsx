import React, { useState, useRef } from "react";
import Ajv from "ajv";
import addFormats from "ajv-formats";
import { 
  CheckCircle, 
  XCircle, 
  Trash2, 
  Upload, 
  Sparkles, 
  AlertTriangle, 
  Copy,
  Check,
  Play,
  ArrowRight,
  ShieldAlert,
  Code2
} from "lucide-react";
import { useI18n } from "../i18n";

const schemaValidator = new Ajv({ allErrors: true, strict: false, allowUnionTypes: true });
addFormats(schemaValidator);

export default function JsonValidator() {
  const { ws, textSeo } = useI18n();
  const [inputJson, setInputJson] = useState("");
  const [schemaJson, setSchemaJson] = useState("");
  const [enableSchema, setEnableSchema] = useState(false);
  const [hasValidated, setHasValidated] = useState(false);
  
  // Validation Results state
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [syntaxErrors, setSyntaxErrors] = useState<Array<{ line?: number; message: string; severity: "error" | "warning" }>>([]);
  const [schemaErrors, setSchemaErrors] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Parse lines to estimate error coordinates
  const findErrorLocation = React.useCallback((message: string, text: string): number | undefined => {
    const match = message.match(/position\s+(\d+)/i) || message.match(/line\s+(\d+)/i);
    if (match) {
      const idx = parseInt(match[1]);
      if (idx && idx < text.length) {
        return text.substring(0, idx).split("\n").length;
      }
    }
    return undefined;
  }, []);

  // Perform full JSON syntax and schema validation
  const runValidation = React.useCallback(() => {
    setHasValidated(true);
    setSyntaxErrors([]);
    setSchemaErrors([]);

    if (!inputJson.trim()) {
      setIsValid(null);
      return;
    }

    let parsedPayload: any;
    try {
      parsedPayload = JSON.parse(inputJson);
    } catch (err: any) {
      setIsValid(false);
      const errMsg = err.message || "Invalid JSON syntax.";
      setSyntaxErrors([{
        line: findErrorLocation(errMsg, inputJson),
        message: errMsg,
        severity: "error",
      }]);
      return;
    }

    if (!enableSchema) {
      setIsValid(true);
      return;
    }

    if (!schemaJson.trim()) {
      setIsValid(false);
      setSchemaErrors(["Enter a JSON Schema (Draft 7) to validate this value."]);
      return;
    }

    try {
      const schema = JSON.parse(schemaJson);
      if (!schema || typeof schema !== "object" || Array.isArray(schema)) {
        throw new Error("A JSON Schema must be a JSON object.");
      }

      const validate = schemaValidator.compile(schema);
      const valid = validate(parsedPayload) === true;
      setIsValid(valid);
      setSchemaErrors(valid ? [] : (validate.errors || []).map((error) => {
        const path = error.instancePath || "/";
        return path + ": " + (error.message || "does not match the schema");
      }));
    } catch (schemaErr: any) {
      setIsValid(false);
      setSyntaxErrors([{
        message: "Invalid JSON Schema: " + (schemaErr.message || "Unable to compile schema."),
        severity: "error",
      }]);
    }
  }, [inputJson, schemaJson, enableSchema, findErrorLocation]);

  const handleCopy = React.useCallback(() => {
    if (!inputJson) return;
    navigator.clipboard.writeText(inputJson).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [inputJson]);

  const handleClear = React.useCallback(() => {
    setInputJson("");
    setSchemaJson("");
    setHasValidated(false);
    setIsValid(null);
    setSyntaxErrors([]);
    setSchemaErrors([]);
  }, []);

  const handleFileUpload = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setSyntaxErrors([{ message: "JSON files must be 10 MB or smaller.", severity: "error" }]);
      setIsValid(false);
      setHasValidated(true);
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        setInputJson(result);
        setIsValid(null);
        setHasValidated(false);
      }
    };
    reader.onerror = () => {
      setSyntaxErrors([{ message: "The selected JSON file could not be read.", severity: "error" }]);
      setIsValid(false);
      setHasValidated(true);
    };
    reader.onabort = () => {
      setSyntaxErrors([{ message: "JSON file reading was cancelled.", severity: "warning" }]);
      setIsValid(false);
      setHasValidated(true);
    };
    reader.readAsText(file);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-100/50 p-6 md:p-8" id="json-validator-app">
      
      {/* Option top panel */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-secondary-100 border-slate-100">
        <div className="flex items-center space-x-2">
          <Code2 className="w-5 h-5 text-indigo-500" />
          <span className="text-sm font-bold text-slate-800 tracking-tight">
            {ws.options}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center space-x-1.5 text-xs text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 active:scale-98 px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-slate-500" />
            <span>{ws.uploadFile}</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".json,application/json"
            className="hidden"
          />

          <div className="h-5 w-[1px] bg-slate-200 hidden sm:block font-bold"></div>

          {/* Validation Mode Toggle Switch */}
          <label className="inline-flex items-center space-x-2.5 cursor-pointer text-xs font-semibold text-slate-650 tracking-wide select-none">
            <input
              type="checkbox"
              checked={enableSchema}
              onChange={(e) => {
                setEnableSchema(e.target.checked);
                setIsValid(null);
                setHasValidated(false);
              }}
              className="sr-only peer"
            />
            <div className="relative w-9.5 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
            <span className={enableSchema ? "text-indigo-650 font-bold" : "text-slate-500"}>
              JSON Schema Validation
            </span>
          </label>
        </div>
      </div>

      {/* Main dual or single textareas based on configuration chosen */}
      <div className={`grid grid-cols-1 ${enableSchema ? "lg:grid-cols-2" : ""} gap-6 mb-6 transition-all duration-300`}>
        
        {/* Code Input card segment */}
        <div className="flex flex-col">
          <label className="block text-sm font-bold text-slate-800 mb-2">
            {ws.pasteCode}
          </label>
          <textarea
            value={inputJson}
            onChange={(e) => {
              setInputJson(e.target.value);
              setIsValid(null);
              setHasValidated(false);
            }}
            placeholder='e.g., {"product": "App Engine", "operational": true}'
            className="w-full h-72 p-4 font-mono text-sm leading-relaxed text-slate-850 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-505 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-400 focus:bg-white transition-all resize-y select-all block"
            id="validator-payload-textarea"
          />
        </div>

        {/* Schema Specification Input card segment */}
        {enableSchema && (
          <div className="flex flex-col animate-slideDown">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-bold text-slate-800">
                JSON Validation Schema:
              </label>
            </div>
            <textarea
              value={schemaJson}
              onChange={(e) => {
                setSchemaJson(e.target.value);
                setIsValid(null);
                setHasValidated(false);
              }}
              placeholder='e.g., {"type": "object", "required": ["product"]}'
              className="w-full h-72 p-4 font-mono text-sm leading-relaxed text-slate-850 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-505 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-400 focus:bg-white transition-all resize-y select-all block"
              id="validator-schema-textarea"
            />
          </div>
        )}
      </div>

      {/* Actions footer row segment */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-105 border-slate-100">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-white hover:bg-slate-100 active:scale-98 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold rounded-xl text-xs sm:text-xs transition-all cursor-pointer flex items-center space-x-1.5 shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
            <span>{ws.reset}</span>
          </button>
        </div>

        <button
          onClick={runValidation}
          disabled={!inputJson.trim()}
          className="px-7 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-600/15 transition-all cursor-pointer flex items-center space-x-2 disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-white text-white" />
          <span>{ws.validate || "Validate JSON"}</span>
        </button>
      </div>

      {/* Validation diagnostic results panel visible beautifully below */}
      {hasValidated && isValid !== null && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="validator-response-block">
          
          {isValid ? (
            /* Successful validation */
            <div className="bg-emerald-50 border border-emerald-250 border-emerald-200 rounded-2xl p-6 text-emerald-900 shadow-sm">
              <div className="flex items-start space-x-3.5">
                <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-base uppercase tracking-tight text-emerald-800">{ws.validJson || "VALIDATION PASSED"}</h4>
                  <p className="mt-2 text-sm text-emerald-700/95 leading-relaxed">
                    {ws.outputResult}
                  </p>
                  
                  <div className="mt-4">
                    <button
                      onClick={handleCopy}
                      className="inline-flex items-center space-x-1.5 px-3.5 py-1.8 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copied ? ws.copied : ws.copy}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Failed Validation */
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-rose-900 shadow-sm">
              <div className="flex items-start space-x-3.5">
                <ShieldAlert className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
                <div className="flex-grow">
                  <h4 className="font-extrabold text-base uppercase tracking-wide text-rose-850 text-rose-800">{ws.invalidJson}</h4>
                  <p className="mt-2 text-sm text-rose-700/90">
                    {ws.invalidJson}
                  </p>

                  {/* Syntax Errors List */}
                  {syntaxErrors.length > 0 && (
                    <div className="mt-4 space-y-2.5">
                      <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Syntax Errors ({syntaxErrors.length}):</h5>
                      {syntaxErrors.map((err, i) => (
                        <div key={i} className="bg-white border border-rose-100 rounded-xl p-3.5 font-mono text-xs text-rose-800">
                          <span className="font-extrabold text-[10px] bg-rose-100 text-rose-850 px-2 py-0.5 rounded-md mr-2">
                            {err.line ? `Line ${err.line}` : "Syntax"}
                          </span>
                          <span>{err.message}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Schema Errors List */}
                  {schemaErrors.length > 0 && (
                    <div className="mt-4 space-y-2.5">
                      <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Schema Errors ({schemaErrors.length}):</h5>
                      {schemaErrors.map((err, i) => (
                        <div key={i} className="bg-white border border-rose-100 rounded-xl p-3.5 font-mono text-xs text-amber-900 flex items-start space-x-2">
                          <AlertTriangle className="w-4 h-4 text-xs mr-2 shrink-0 text-amber-500 mt-0.5" />
                          <span>{err}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

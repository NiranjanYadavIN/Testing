import React, { useState, useEffect } from "react";

const encodeBase64Utf8 = (value: string): string => {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary);
};
import { 
  Terminal, 
  Copy, 
  Check, 
  RotateCcw, 
  Settings, 
  Sparkles, 
  Code2, 
  Cpu,
  Trash2, 
  ArrowRight,
  HelpCircle,
  FileText,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { useI18n } from "../i18n";

// Predefined cURL sample templates
const SAMPLES = {
  simpleGet: `curl "https://api.example.com/v1/users?limit=10"`,
  getWithHeaders: `curl -X GET "https://api.example.com/v1/profile" \\
  -H "Accept: application/json" \\
  -H "Authorization: Bearer token123xyz" \\
  -H "X-Client-Version: 2.1.0"`,
  postJson: `curl -X POST "https://api.example.com/v1/users" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer secret_api_key_456" \\
  -d '{"name": "Alice Johnson", "email": "alice@example.com", "role": "developer"}'`,
  postForm: `curl https://api.example.com/v1/upload \\
  -F "title=Profile Picture" \\
  -F "image=@/path/to/avatar.png"`,
  basicAuth: `curl -u "admin:secretPassword123" "https://api.example.com/v1/admin/dashboard"`
};

interface ParsedCurl {
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string | null;
  formData: Record<string, string> | null;
  basicAuth: string | null;
}

export default function CurlToFetchConverter() {
  const { ws, batch9, batch12, batch15 } = useI18n();
  const [curlInput, setCurlInput] = useState<string>(SAMPLES.postJson);
  const [outputType, setOutputType] = useState<"async" | "promise">("async");
  const [includeErrorHandling, setIncludeErrorHandling] = useState<boolean>(true);
  const [useConstHeaders, setUseConstHeaders] = useState<boolean>(true);
  const [outputCode, setOutputCode] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [parseError, setParseError] = useState<string | null>(null);

  // Parse cURL command line into structured components
  const parseCurl = (cmd: string): ParsedCurl => {
    // 1. Clean up backslashes and split by line / space
    // Standardize line continuations
    let cleanCmd = cmd.replace(/\\\n/g, " ").replace(/\\\r\n/g, " ").trim();

    // Remove leading "curl " if present
    if (cleanCmd.startsWith("curl ")) {
      cleanCmd = cleanCmd.substring(5).trim();
    }

    const headers: Record<string, string> = {};
    let method = "GET";
    let url = "";
    let body: string | null = null;
    let formData: Record<string, string> | null = null;
    let basicAuth: string | null = null;

    // Tokenize arguments while respecting quotes (single/double) and escaped characters
    const tokens: string[] = [];
    let currentToken = "";
    let inDoubleQuotes = false;
    let inSingleQuotes = false;

    for (let i = 0; i < cleanCmd.length; i++) {
      const char = cleanCmd[i];

      if (char === '"' && !inSingleQuotes) {
        inDoubleQuotes = !inDoubleQuotes;
        // Keep quote in token if we want to preserve, but let's exclude it for raw arguments
        continue;
      }
      if (char === "'" && !inDoubleQuotes) {
        inSingleQuotes = !inSingleQuotes;
        continue;
      }

      if (char === " " && !inDoubleQuotes && !inSingleQuotes) {
        if (currentToken) {
          tokens.push(currentToken);
          currentToken = "";
        }
      } else {
        currentToken += char;
      }
    }
    if (currentToken) {
      tokens.push(currentToken);
    }

    // Parse tokens sequentially
    let i = 0;
    while (i < tokens.length) {
      const token = tokens[i];

      if (token === "-X" || token === "--request") {
        method = tokens[i + 1]?.toUpperCase() || "GET";
        i += 2;
      } else if (token === "-H" || token === "--header") {
        const headerVal = tokens[i + 1] || "";
        const separatorIndex = headerVal.indexOf(":");
        if (separatorIndex !== -1) {
          const key = headerVal.substring(0, separatorIndex).trim();
          const val = headerVal.substring(separatorIndex + 1).trim();
          headers[key] = val;
        }
        i += 2;
      } else if (
        token === "-d" || 
        token === "--data" || 
        token === "--data-raw" || 
        token === "--data-binary" || 
        token === "--data-ascii"
      ) {
        body = tokens[i + 1] || "";
        // If method is still GET, switch to POST on presence of data body
        if (method === "GET") {
          method = "POST";
        }
        i += 2;
      } else if (token === "-F" || token === "--form") {
        const formVal = tokens[i + 1] || "";
        const eqIdx = formVal.indexOf("=");
        if (eqIdx !== -1) {
          if (!formData) formData = {};
          const fKey = formVal.substring(0, eqIdx).trim();
          const fVal = formVal.substring(eqIdx + 1).trim();
          formData[fKey] = fVal;
        }
        if (method === "GET") {
          method = "POST";
        }
        i += 2;
      } else if (token === "-u" || token === "--user") {
        basicAuth = tokens[i + 1] || "";
        i += 2;
      } else if (token.startsWith("http://") || token.startsWith("https://") || token.includes(".") || token.includes("localhost")) {
        // Assume this is the target URL if it's not a flag value
        url = token;
        i += 1;
      } else {
        // Check for shorthand combined flags (e.g., -H"Content-Type: ...")
        if (token.startsWith("-H")) {
          const headerVal = token.substring(2).trim();
          const separatorIndex = headerVal.indexOf(":");
          if (separatorIndex !== -1) {
            const key = headerVal.substring(0, separatorIndex).trim();
            const val = headerVal.substring(separatorIndex + 1).trim();
            headers[key] = val;
          }
        } else if (token.startsWith("-d")) {
          body = token.substring(2).trim();
          if (method === "GET") method = "POST";
        } else if (token.startsWith("-u")) {
          basicAuth = token.substring(2).trim();
        }
        i += 1;
      }
    }

    // If we didn't find any protocol URL but have a remaining token that looks like a path/URL, take it
    if (!url && tokens.length > 0) {
      const lastToken = tokens[tokens.length - 1];
      if (!lastToken.startsWith("-")) {
        url = lastToken;
      }
    }

    return {
      url: url || "https://api.example.com/endpoint",
      method,
      headers,
      body,
      formData,
      basicAuth
    };
  };

  // Convert parsed structure into beautiful fetch string representation
  const compileFetch = (parsed: ParsedCurl) => {
    let codeLines: string[] = [];

    // Helper functions
    const formatHeaders = (headersObj: Record<string, string>) => {
      const keys = Object.keys(headersObj);
      if (keys.length === 0) return "{}";
      
      let lines = "{\n";
      keys.forEach((key, idx) => {
        lines += `    "${key}": "${headersObj[key].replace(/"/g, '\\"')}"${idx < keys.length - 1 ? "," : ""}\n`;
      });
      lines += "  }";
      return lines;
    };

    // Prepare auth headers if Basic Auth is specified
    const finalHeaders = { ...parsed.headers };
    if (parsed.basicAuth) {
      try {
        const encoded = encodeBase64Utf8(parsed.basicAuth);
        finalHeaders["Authorization"] = `Basic ${encoded}`;
      } catch (e) {
        finalHeaders["Authorization"] = `Basic \${btoa("${parsed.basicAuth}")}`;
      }
    }

    // Build options object
    const optionsLines: string[] = [];
    
    // Method option
    if (parsed.method !== "GET") {
      optionsLines.push(`  method: "${parsed.method}"`);
    }

    // Headers option
    const hasHeaders = Object.keys(finalHeaders).length > 0;
    if (hasHeaders) {
      if (useConstHeaders) {
        optionsLines.push(`  headers`);
      } else {
        const inlineHeaders = formatHeaders(finalHeaders).replace(/\n/g, "\n  ");
        optionsLines.push(`  headers: ${inlineHeaders}`);
      }
    }

    // Body option
    if (parsed.formData) {
      optionsLines.push(`  body: formData`);
    } else if (parsed.body) {
      // Check if body is valid JSON
      try {
        JSON.parse(parsed.body);
        optionsLines.push(`  body: JSON.stringify(${parsed.body.trim()})`);
      } catch (e) {
        // Regular plain string body
        optionsLines.push(`  body: "${parsed.body.replace(/"/g, '\\"').replace(/\n/g, "\\n")}"`);
      }
    }

    // Generate option wrapper
    const hasOptions = optionsLines.length > 0;

    if (outputType === "async") {
      // Modern async await snippet
      codeLines.push(`async function makeRequest() {`);
      
      // If we have form data, declare it first
      if (parsed.formData) {
        codeLines.push(`  const formData = new FormData();`);
        Object.keys(parsed.formData).forEach(key => {
          codeLines.push(`  formData.append("${key}", "${parsed.formData![key]}");`);
        });
        codeLines.push(``);
      }

      // If we declare headers as separate const
      if (hasHeaders && useConstHeaders) {
        codeLines.push(`  const headers = ${formatHeaders(finalHeaders).replace(/\n/g, "\n  ")};`);
        codeLines.push(``);
      }

      const fetchCall = hasOptions 
        ? `const response = await fetch("${parsed.url}", {\n  ${optionsLines.join(",\n  ")}\n  });`
        : `const response = await fetch("${parsed.url}");`;

      codeLines.push(`  try {`);
      codeLines.push(`    ${fetchCall.replace(/\n/g, "\n    ")}`);
      
      if (includeErrorHandling) {
        codeLines.push(`    if (!response.ok) {`);
        codeLines.push(`      throw new Error(\`HTTP error! status: \${response.status}\`);`);
        codeLines.push(`    }`);
      }

      // Check content-type to see if we parse as JSON or text
      const isJson = finalHeaders["Content-Type"]?.includes("json") || finalHeaders["Accept"]?.includes("json");
      if (isJson) {
        codeLines.push(`    const data = await response.json();`);
      } else {
        codeLines.push(`    const data = await response.text();`);
      }
      codeLines.push(`    console.log(data);`);
      codeLines.push(`    return data;`);
      codeLines.push(`  } catch (error) {`);
      codeLines.push(`    console.error("Fetch request failed:", error);`);
      codeLines.push(`  }`);
      codeLines.push(`}`);
    } else {
      // Simple Promise Promise chains .then format
      if (parsed.formData) {
        codeLines.push(`const formData = new FormData();`);
        Object.keys(parsed.formData).forEach(key => {
          codeLines.push(`formData.append("${key}", "${parsed.formData![key]}");`);
        });
        codeLines.push(``);
      }

      if (hasHeaders && useConstHeaders) {
        codeLines.push(`const headers = ${formatHeaders(finalHeaders)};`);
        codeLines.push(``);
      }

      const optionsBlock = hasOptions 
        ? `, {\n  ${optionsLines.join(",\n  ")}\n}`
        : ``;

      codeLines.push(`fetch("${parsed.url}"${optionsBlock})`);
      
      if (includeErrorHandling) {
        codeLines.push(`  .then(response => {`);
        codeLines.push(`    if (!response.ok) {`);
        codeLines.push(`      throw new Error(\`HTTP error! status: \${response.status}\`);`);
        codeLines.push(`    }`);
        const isJson = finalHeaders["Content-Type"]?.includes("json") || finalHeaders["Accept"]?.includes("json");
        codeLines.push(`    return response.${isJson ? "json" : "text"}();`);
        codeLines.push(`  })`);
      } else {
        const isJson = finalHeaders["Content-Type"]?.includes("json") || finalHeaders["Accept"]?.includes("json");
        codeLines.push(`  .then(response => response.${isJson ? "json" : "text"}())`);
      }

      codeLines.push(`  .then(data => console.log(data))`);
      codeLines.push(`  .catch(error => console.error("Fetch request failed:", error));`);
    }

    return codeLines.join("\n");
  };

  // Run parser and compiler whenever configuration options or input changes
  useEffect(() => {
    if (!curlInput.trim()) {
      setOutputCode("");
      setParseError(null);
      return;
    }

    try {
      setParseError(null);
      const parsed = parseCurl(curlInput);
      const code = compileFetch(parsed);
      setOutputCode(code);
    } catch (e: any) {
      setParseError(e.message || "Could not parse cURL string format.");
      setOutputCode("");
    }
  }, [curlInput, outputType, includeErrorHandling, useConstHeaders]);

  const loadSample = (key: keyof typeof SAMPLES) => {
    setCurlInput(SAMPLES[key]);
  };

  const copyToClipboard = () => {
    if (!outputCode) return;
    navigator.clipboard.writeText(outputCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const clearInput = () => {
    setCurlInput("");
    setParseError(null);
    setOutputCode("");
  };

  return (
    <div className="max-w-7xl mx-auto px-1 py-1" id="curl-fetch-converter">
      
      {/* Informational header block */}
      <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 mb-8 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="bg-amber-150 text-amber-800 text-[10px] uppercase font-black px-2 py-0.5 rounded-md border border-amber-250">{batch15.apiConverterBadge}</span>
            <span className="text-slate-400 font-mono text-xs">v1.1.0</span>
          </div>
          <h2 className="text-slate-800 font-bold text-lg">Convert cURL Commands directly into modern Javascript fetch()</h2>
          <p className="text-slate-500 text-xs leading-relaxed max-w-3xl">
            Quickly convert command-line cURL client requests into fully clean, responsive Javascript `fetch()` snippets. Supports headers mapping, body serialization, Form Data, and Basic Auth wrappers.
          </p>
        </div>

        {/* Quick templates presets */}
        <div className="flex flex-wrap gap-2 flex-shrink-0">
          <button 
            onClick={() => loadSample("simpleGet")}
            className="px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-250 text-slate-700 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>{batch9.curlSampleSimpleGet}</span>
          </button>
          <button 
            onClick={() => loadSample("postJson")}
            className="px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-250 text-slate-700 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
          >
            <Code2 className="w-3 h-3 text-indigo-500" />
            <span>{batch9.curlSamplePostJson}</span>
          </button>
          <button 
            onClick={() => loadSample("postForm")}
            className="px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-250 text-slate-700 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
          >
            <FileText className="w-3 h-3 text-emerald-500" />
            <span>{batch9.curlSampleFormData}</span>
          </button>
          <button 
            onClick={() => loadSample("basicAuth")}
            className="px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-250 text-slate-700 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
          >
            <Cpu className="w-3 h-3 text-pink-500" />
            <span>{batch9.curlSampleBasicAuth}</span>
          </button>
        </div>
      </div>

      {parseError && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-2xl flex items-start text-red-700 shadow-sm animate-fade-in" id="error-alert">
          <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
          <div className="text-sm font-semibold">{parseError}</div>
        </div>
      )}

      {/* Primary columns grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Input and options */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Input Panel */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
                {batch9.curlInputHeading}
              </span>
              <button
                onClick={clearInput}
                className="p-1 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                title={batch9.curlClear}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="relative">
              <textarea
                value={curlInput}
                onChange={(e) => setCurlInput(e.target.value)}
                placeholder="Paste your bash curl command here..."
                className="w-full h-80 p-4 font-mono text-xs bg-slate-900 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl outline-none text-amber-400 placeholder-slate-600 resize-y"
                id="curl-textarea"
              />
              <div className="absolute bottom-3 right-3 text-[9px] font-mono text-slate-500 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                Bash command syntax
              </div>
            </div>
          </div>

          {/* Configuration and settings Panel */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-5">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5 border-b border-slate-100 pb-3">
              <Settings className="w-4 h-4 text-amber-500" />
              <span>{batch12.outputFormattingConfigurations}</span>
            </h3>

            <div className="space-y-4">
              
              {/* Output structure wrapper preference */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {batch12.javascriptExecutionPattern}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setOutputType("async")}
                    className={`h-11 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      outputType === "async"
                        ? "bg-amber-500 border-amber-500 text-white shadow-sm"
                        : "bg-slate-50 border-slate-250 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {batch12.standardAsyncAwait}
                  </button>
                  <button
                    onClick={() => setOutputType("promise")}
                    className={`h-11 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      outputType === "promise"
                        ? "bg-amber-500 border-amber-500 text-white shadow-sm"
                        : "bg-slate-50 border-slate-250 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {batch12.traditionalPromiseChaining}
                  </button>
                </div>
              </div>

              {/* Toggles parameters checklist */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <label className="flex items-start space-x-3 text-slate-700 font-bold text-xs cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeErrorHandling}
                    onChange={(e) => setIncludeErrorHandling(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-amber-500 border-slate-350 focus:ring-amber-500 accent-amber-500"
                  />
                  <div className="space-y-0.5">
                    <span>{batch12.robustErrorHandlingBlock}</span>
                    <p className="text-[10px] text-slate-400 font-normal">{batch12.checkResponseOkDesc}</p>
                  </div>
                </label>

                <label className="flex items-start space-x-3 text-slate-700 font-bold text-xs cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={useConstHeaders}
                    onChange={(e) => setUseConstHeaders(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-amber-500 border-slate-350 focus:ring-amber-500 accent-amber-500"
                  />
                  <div className="space-y-0.5">
                    <span>{batch12.isolateHeadersObject}</span>
                    <p className="text-[10px] text-slate-400 font-normal">{batch12.isolateHeadersDesc}</p>
                  </div>
                </label>
              </div>

            </div>
          </div>

          {/* Educational Best Practices guide */}
          <div className="bg-amber-50/50 border border-amber-200/60 rounded-2xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-amber-800 uppercase tracking-widest flex items-center space-x-1.5">
              <HelpCircle className="w-4 h-4 text-amber-600" />
              <span>{batch12.fetchApiCoreDifferences}</span>
            </h4>
            <ul className="list-disc pl-4 text-xs text-amber-700 space-y-1.5 leading-relaxed">
              <li>**JSON Body Stringification**: Standard browser fetch doesn't automatically serialize request bodies to JSON; you must run `JSON.stringify(data)` and include correct headers.</li>
              <li>**Non-throwing Bad Statuses**: The Promise returned from fetch() **does not reject** on HTTP error status (like 404 or 500). To properly catch errors, you must manually assert `if (!response.ok)`.</li>
              <li>**Multi-part Requests**: When appending multipart file payloads using `FormData`, do not set the `Content-Type` header manually; the browser must append boundary parameters.</li>
            </ul>
          </div>

        </div>

        {/* Right Column: Output code display */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Compiled Output displays */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-4 flex flex-col sticky top-24 min-h-[500px]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
                {batch9.curlOutputHeading}
              </span>
              
              {outputCode && (
                <button
                  onClick={copyToClipboard}
                  className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-lg transition-all shadow-md hover:shadow-amber-500/10 flex items-center space-x-1.5 cursor-pointer"
                  id="copy-fetch-button"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{batch9.curlCopied || ws.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{batch9.curlCopyCode || ws.copy}</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {outputCode ? (
              <div className="flex-grow flex flex-col relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-1">
                <pre className="flex-grow overflow-auto p-4 font-mono text-xs text-slate-200 leading-relaxed max-h-[480px]">
                  <code>{outputCode}</code>
                </pre>
                <div className="absolute top-3 right-3 bg-slate-800/80 text-slate-400 text-[9px] px-2.5 py-0.5 rounded font-mono select-none">
                  Javascript ES6+
                </div>
              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center p-12 border border-dashed border-slate-200 rounded-xl text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center">
                  <Terminal className="w-8 h-8 text-slate-300" />
                </div>
                <div className="space-y-1 max-w-[280px]">
                  <h4 className="text-sm font-bold text-slate-700">{ws.pendingRender}</h4>
                  <p className="text-xs text-slate-400">
                    {ws.enterInput}
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}

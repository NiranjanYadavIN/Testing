import { useState, useEffect } from "react";
import { 
  Copy, 
  Check, 
  Code, 
  Settings, 
  FileCode, 
  Info,
  AlertCircle,
  Download,
  Trash2
} from "lucide-react";
import { useI18n } from "../i18n";

const DEMO_XML_CONFIG = `<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system-properties>
    <property name="env" value="production"/>
    <property name="timeout_ms" value="15000"/>
  </system-properties>
  <database-pool max-connections="50" min-idle="10">
    <connection-url>jdbc:postgresql://db.service.internal:5432/orders</connection-url>
    <credentials-provider type="Vault">
      <secret-path>/secrets/database/postgres</secret-path>
    </credentials-provider>
  </database-pool>
</configuration>`;

const DEMO_XML_SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://revatools.com/</loc>
    <lastmod>2026-06-17</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://revatools.com/developer/epoch-converter</loc>
    <lastmod>2026-06-17</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

const DEMO_XML_SVG = `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" stroke="indigo" stroke-width="4" fill="teal" />
  <text x="50" y="55" font-size="12" text-anchor="middle" fill="white" font-weight="extrabold">XML</text>
</svg>`;

// Advanced XML formatting engine
function formatXml(xml: string, indentSize: number): string {
  let cleaned = xml.trim();
  if (!cleaned) return "";

  // Strip initial redundant line breaks
  cleaned = cleaned.replace(/>\s*</g, "><");

  let formatted = "";
  let padLevel = 0;
  const padStr = " ".repeat(indentSize);

  // Simple token separator based on tags
  const tokens = cleaned.split(/(?=<)/);

  for (let i = 0; i < tokens.length; i++) {
    const rawToken = tokens[i].trim();
    if (!rawToken) continue;

    // Check characteristics of this tag token
    const isClosing = rawToken.startsWith("</");
    const isSelfClosing = rawToken.endsWith("/>") || rawToken.startsWith("<?") || rawToken.startsWith("<!");
    const hasChildNodes = i < tokens.length - 1 && tokens[i + 1].startsWith("</");

    if (isClosing) {
      padLevel = Math.max(0, padLevel - 1);
    }

    formatted += padStr.repeat(padLevel) + rawToken + "\n";

    if (!isClosing && !isSelfClosing && !hasChildNodes) {
      padLevel += 1;
    }
  }

  return formatted.trim();
}

export default function XmlFormatter() {
  const { ws, textSeo } = useI18n();
  const [rawXml, setRawXml] = useState("");
  const [formattedXml, setFormattedXml] = useState("");
  const [indentSize, setIndentSize] = useState(2);
  const [copied, setCopied] = useState(false);
  const [xmlError, setXmlError] = useState<string | null>(null);

  // Parse and check XML validation in real time
  useEffect(() => {
    const target = rawXml.trim();
    if (!target) {
      setFormattedXml("");
      setXmlError(null);
      return;
    }

    // Interactive parser audit
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(target, "application/xml");
      const parseErrorNode = doc.querySelector("parsererror");
      
      if (parseErrorNode) {
        setXmlError(parseErrorNode.textContent || "XML syntax errors identified. Verify closing brackets.");
      } else {
        setXmlError(null);
      }
    } catch {
      setXmlError("XML tag validation runtime error. Verify tag symbols.");
    }

    const result = formatXml(target, indentSize);
    setFormattedXml(result);
  }, [rawXml, indentSize]);

  const loadPreset = (preset: string) => {
    setRawXml(preset);
  };

  const handleCopy = () => {
    if (!formattedXml) return;
    navigator.clipboard.writeText(formattedXml).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const clearAll = () => {
    setRawXml("");
    setFormattedXml("");
    setXmlError(null);
  };

  const handleDownload = () => {
    if (!formattedXml) return;
    const blob = new Blob([formattedXml], { type: "text/xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "beautified_document.xml";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleMinify = () => {
    if (!rawXml.trim()) return;
    const minified = rawXml
      .replace(/>\s*</g, "><")
      .replace(/\s+/g, " ")
      .trim();
    setFormattedXml(minified);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8 animate-fade-in" id="xml-formatter-app">
      <div className="mb-6 flex flex-wrap gap-2.5 items-center justify-between border-b border-slate-200/50 pb-4">
        <p className="text-sm font-semibold text-slate-500">
          Clean, format, and audit XML data instantly. Identify matching closing tags and download beautifully structured files.
        </p>

        {/* Preset loaders buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => loadPreset(DEMO_XML_CONFIG)}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[10px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            App config XML
          </button>
          <button
            onClick={() => loadPreset(DEMO_XML_SITEMAP)}
            className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            SEO Sitemap XML
          </button>
          <button
            onClick={() => loadPreset(DEMO_XML_SVG)}
            className="px-2.5 py-1 bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-[10px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            SVG Graphics tag
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Config and Input panels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-2 border-b border-slate-200/50">
              <Settings className="w-3.5 h-3.5" /> {ws.indentation}
            </h3>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 font-sans">{ws.indentation}:</label>
              <div className="grid grid-cols-3 gap-2">
                {[2, 4, 8].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setIndentSize(size)}
                    className={`px-2.5 py-2 text-xs font-bold border rounded-lg transition-all cursor-pointer ${
                      indentSize === size
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                        : "bg-white text-slate-600 border-slate-250 hover:bg-slate-55"
                    }`}
                  >
                    {size === 2 ? ws.spaces2 : size === 4 ? ws.spaces4 : `${size} spaces`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Raw Textarea area */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Code className="w-3.5 h-3.5 text-slate-400" /> {ws.pasteCode}
              </label>
              {rawXml && (
                <button
                  onClick={clearAll}
                  className="text-xs text-rose-500 hover:text-rose-700 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> {ws.clear}
                </button>
              )}
            </div>

            <textarea
              value={rawXml}
              onChange={(e) => setRawXml(e.target.value)}
              placeholder="<configuration><appSettings>...</appSettings></configuration>"
              className="w-full h-80 px-4 py-4 font-mono text-sm border border-slate-200 bg-slate-50 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 resize-none leading-relaxed transition-all break-all shadow-inner"
            />
          </div>

          {/* Syntax check errors banner */}
          {xmlError && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-xs text-rose-800 font-semibold shadow-sm">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 mt-0.5" />
              <div>
                <p className="font-bold">{ws.invalidJson || "Invalid XML"}</p>
                <div className="text-[11px] opacity-90 mt-1 scrollbar-hidden overflow-y-auto max-h-20 leading-relaxed font-mono">
                  {xmlError}
                </div>
              </div>
            </div>
          )}

          {!xmlError && rawXml.trim() && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5 text-xs text-emerald-800 font-semibold shadow-sm">
              <Check className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{ws.outputResult}</span>
            </div>
          )}
        </div>

        {/* Output Panel preview */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <FileCode className="w-4 h-4 text-indigo-600" /> {ws.outputResult}
            </label>
            
            <div className="flex items-center space-x-2">
              {formattedXml && (
                <button
                  onClick={handleMinify}
                  className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs transition-all cursor-pointer"
                >
                  {ws.minify}
                </button>
              )}
              {formattedXml && (
                <button
                  onClick={handleDownload}
                  className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
                  title={ws.download}
                >
                  <Download className="w-4 h-4" />
                </button>
              )}
              {formattedXml && (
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

          {formattedXml ? (
            <div className="space-y-4">
              <div className="relative border border-slate-250 rounded-2xl bg-slate-950 shadow-inner p-5 overflow-x-auto min-h-[360px] max-h-[500px]">
                <pre className="font-mono text-xs leading-relaxed select-all whitespace-pre text-slate-100">
                  {formattedXml}
                </pre>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-2.5 text-xs">
                <Info className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
                <div className="text-slate-500 font-medium leading-relaxed">
                  XML nesting nodes are auto-indented proportionally, keeping files like XML Sitemaps or SOAP API records highly readable for teams.
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full border border-slate-200/80 rounded-2xl bg-slate-50/50 flex flex-col items-center justify-center p-8 py-24 text-center">
              <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-500 mb-4 animate-bounce">
                <Code className="w-5 h-5" />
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

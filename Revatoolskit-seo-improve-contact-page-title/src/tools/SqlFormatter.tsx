import { useState, useEffect } from "react";
import { 
  Copy, 
  Check, 
  Database, 
  RefreshCw, 
  FileCode, 
  Info,
  AlertCircle,
  Download,
  Trash2,
  Settings
} from "lucide-react";
import { useI18n } from "../i18n";

const DEMO_SQL_SIMPLE = "select id, name, email, phone_number, created_at from users where status = 'active' and roles in ('admin', 'developer') order by created_at desc limit 50;";
const DEMO_SQL_JOIN = "select orders.id as order_id, users.name as customer, sum(order_items.price * order_items.quantity) as grand_total from orders inner join users on orders.user_id = users.id left join order_items on order_items.order_id = orders.id group by orders.id, users.name having sum(order_items.price * order_items.quantity) >= 500 order by grand_total desc;";
const DEMO_SQL_SCHEMA = "create table microservice_logs (id uuid primary key default gen_random_uuid(), service_name varchar(100) not null, log_level varchar(15) default 'INFO', payload jsonb, response_time_ms integer check(response_time_ms >= 0), initiated_at timestamp with time zone default now());";

// SQL formatting keywords lists
const KEYWORDS = [
  "SELECT", "FROM", "WHERE", "AND", "OR", "INNER", "JOIN", "LEFT", "RIGHT", "OUTER", "ON",
  "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", "UNION", "ALL", "VALUES", "INSERT",
  "INTO", "UPDATE", "SET", "DELETE", "CREATE", "TABLE", "ALTER", "DROP", "INDEX", "VIEW",
  "PRIMARY KEY", "FOREIGN KEY", "DEFAULT", "CHECK", "CASE", "WHEN", "THEN", "ELSE", "END",
  "NOT", "NULL", "IN", "LIKE", "EXISTS", "BETWEEN", "AS", "INTO"
];

// Formatting Engine
function formatSql(rawSql: string, indentSize: number, useUppercase: boolean): string {
  let sql = rawSql.trim();
  if (!sql) return "";

  // Replace multiples spaces/newlines with single space
  sql = sql.replace(/\s+/g, " ");

  // Standardize keyword casings
  KEYWORDS.forEach((keyword) => {
    const rx = new RegExp(`\\b${keyword}\\b`, "gi");
    sql = sql.replace(rx, useUppercase ? keyword.toUpperCase() : keyword.toLowerCase());
  });

  // Separate block separators for clean formatting
  const newlineKeywords = [
    "SELECT", "FROM", "WHERE", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", 
    "INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "OUTER JOIN", "JOIN", "SET", "VALUES", "UNION"
  ];

  // We loop to add strategic split lines
  newlineKeywords.forEach((kw) => {
    const kwText = useUppercase ? kw.toUpperCase() : kw.toLowerCase();
    const rx = new RegExp(`\\s+(?=${kwText}\\b)`, "g");
    sql = sql.replace(rx, "\n");
  });

  // Split on newlines and build indentation increments
  const lines = sql.split("\n");
  let currentIndent = 0;
  const paddingChars = " ".repeat(indentSize);

  const finalLines = lines.map((line) => {
    let cleanLine = line.trim();
    if (!cleanLine) return "";

    // Adjust indent for brackets
    let openCount = (cleanLine.match(/\(/g) || []).length;
    let closeCount = (cleanLine.match(/\)/g) || []).length;

    // If starting with closing bracket, reduce indent
    if (cleanLine.startsWith(")")) {
      currentIndent = Math.max(0, currentIndent - 1);
    }

    const currentLineWithIndent = paddingChars.repeat(currentIndent) + cleanLine;

    // Compute next line indent factor
    currentIndent += (openCount - closeCount);
    currentIndent = Math.max(0, currentIndent); // prevent negative levels

    return currentLineWithIndent;
  });

  return finalLines.filter(line => line).join("\n");
}

export default function SqlFormatter() {
  const { ws } = useI18n();
  const [rawSql, setRawSql] = useState("");
  const [formattedSql, setFormattedSql] = useState("");
  const [indentSize, setIndentSize] = useState(2);
  const [caseMode, setCaseMode] = useState<"upper" | "lower">("upper");
  const [copied, setCopied] = useState(false);

  // Parenthesis auditing checks
  const [bracketAudits, setBracketAudits] = useState<{
    balanced: boolean;
    openCount: number;
    closeCount: number;
  } | null>(null);

  // Sync / format code as changes occur
  useEffect(() => {
    const backupSql = rawSql.trim();
    if (!backupSql) {
      setFormattedSql("");
      setBracketAudits(null);
      return;
    }

    // Bracket balancing audit checks
    const openBrackets = (backupSql.match(/\(/g) || []).length;
    const closeBrackets = (backupSql.match(/\)/g) || []).length;
    setBracketAudits({
      balanced: openBrackets === closeBrackets,
      openCount: openBrackets,
      closeCount: closeBrackets
    });

    const result = formatSql(rawSql, indentSize, caseMode === "upper");
    setFormattedSql(result);
  }, [rawSql, indentSize, caseMode]);

  const handleCopy = () => {
    if (!formattedSql) return;
    navigator.clipboard.writeText(formattedSql).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const loadPreset = (preset: string) => {
    setRawSql(preset);
  };

  const clearAll = () => {
    setRawSql("");
    setFormattedSql("");
    setBracketAudits(null);
  };

  const handleDownload = () => {
    if (!formattedSql) return;
    const blob = new Blob([formattedSql], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "beautified_query.sql";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleMinify = () => {
    if (!rawSql.trim()) return;
    // Strip redundant backspaces and join into a single row line
    const minified = rawSql
      .replace(/\s+/g, " ")
      .replace(/\s*(\(|\)|,|=|<|>|\+|-)\s*/g, "$1")
      .trim();
    setFormattedSql(minified);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8 animate-fade-in" id="sql-formatter-app">
      <div className="mb-6 flex flex-wrap gap-2.5 items-center justify-between border-b border-slate-200/50 pb-4">
        <p className="text-sm font-semibold text-slate-500">
          Beautify, format, and align complex SQL statements in real-time. Choose indentation depth and capitalization modes.
        </p>
        
        {/* Presets ribbon */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => loadPreset(DEMO_SQL_SIMPLE)}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[10px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            Simple SELECT
          </button>
          <button
            onClick={() => loadPreset(DEMO_SQL_JOIN)}
            className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            Multi Joins query
          </button>
          <button
            onClick={() => loadPreset(DEMO_SQL_SCHEMA)}
            className="px-2.5 py-1 bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-[10px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            Create schema logic
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Configurations parameters and input panel */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-2 border-b border-slate-200/50">
              <Settings className="w-3.5 h-3.5" /> {ws.options}
            </h3>

            {/* Keyword case selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">{ws.keywordsCasing}:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCaseMode("upper")}
                  className={`px-3 py-2 text-xs font-bold border rounded-lg transition-all cursor-pointer ${
                    caseMode === "upper"
                      ? "bg-indigo-650 text-white border-indigo-650 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  UPPERCASE
                </button>
                <button
                  type="button"
                  onClick={() => setCaseMode("lower")}
                  className={`px-3 py-2 text-xs font-bold border rounded-lg transition-all cursor-pointer ${
                    caseMode === "lower"
                      ? "bg-indigo-650 text-white border-indigo-650 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  lowercase
                </button>
              </div>
            </div>

            {/* Indent sizes selection dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">{ws.indentDepth}:</label>
              <select
                value={indentSize}
                onChange={(e) => setIndentSize(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-250 bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 font-semibold"
              >
                <option value={2}>2 {ws.spaces2}</option>
                <option value={4}>4 {ws.spaces4}</option>
                <option value={8}>8 spaces</option>
              </select>
            </div>
          </div>

          {/* Raw Input Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Database className="w-3.5 h-3.5 text-slate-400" /> {ws.sourceQueryInput}
              </label>
              {rawSql && (
                <button
                  onClick={clearAll}
                  className="text-xs text-rose-500 hover:text-rose-700 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> {ws.clear}
                </button>
              )}
            </div>
            
            <textarea
              value={rawSql}
              onChange={(e) => setRawSql(e.target.value)}
              placeholder="SELECT id, name from table WHERE status = 'active'..."
              className="w-full h-80 px-4 py-4 font-mono text-sm border border-slate-200 bg-slate-50 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 resize-none leading-relaxed transition-all break-all shadow-inner"
            />
          </div>

          {/* Render Parenthesis audits */}
          {bracketAudits && (
            <div className={`p-4 border rounded-xl flex items-start gap-2.5 text-xs font-semibold ${
              bracketAudits.balanced 
                ? "bg-emerald-50 border-emerald-250 text-emerald-800" 
                : "bg-amber-50 border-amber-200 text-amber-900"
            }`}>
              <AlertCircle className={`w-5 h-5 shrink-0 mt-0.5 ${bracketAudits.balanced ? "text-emerald-600" : "text-amber-600"}`} />
              <div className="space-y-0.5">
                <p className="font-bold">
                  {bracketAudits.balanced ? "Parenthesis check Passed!" : "Parenthesis Mismatch alert!"}
                </p>
                <p className="text-[11px] opacity-90 leading-relaxed font-medium">
                  {bracketAudits.balanced 
                    ? `Matching pairs are perfectly balanced containing exactly ${bracketAudits.openCount} parentheses sets.` 
                    : `Your query has ${bracketAudits.openCount} open brackets '(' versus ${bracketAudits.closeCount} closed brackets ')'. Correct spacing manually.`}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right / Generated Database Query Preview Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <FileCode className="w-4 h-4 text-indigo-600" /> {ws.outputResult}
            </label>
            
            <div className="flex items-center space-x-2">
              {formattedSql && (
                <button
                  onClick={handleMinify}
                  className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs transition-all cursor-pointer"
                  title="Remove all empty break-spaces"
                >
                  {ws.minify}
                </button>
              )}
              {formattedSql && (
                <button
                  onClick={handleDownload}
                  className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
                  title="Download SQL File"
                >
                  <Download className="w-4 h-4" />
                </button>
              )}
              {formattedSql && (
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

          {formattedSql ? (
            <div className="space-y-4">
              <div className="relative border border-slate-250 rounded-2xl bg-slate-950 shadow-inner p-5 overflow-x-auto min-h-[360px] max-h-[500px]">
                <pre className="font-mono text-xs leading-relaxed select-all whitespace-pre text-slate-100">
                  {formattedSql}
                </pre>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-2.5 text-xs">
                <Info className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
                <div className="text-slate-500 font-medium leading-relaxed">
                  {ws.secureIsolationTitle}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full border border-slate-200/80 rounded-2xl bg-slate-50/50 flex flex-col items-center justify-center p-8 py-24 text-center">
              <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-500 mb-4 animate-bounce">
                <Database className="w-5 h-5" />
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

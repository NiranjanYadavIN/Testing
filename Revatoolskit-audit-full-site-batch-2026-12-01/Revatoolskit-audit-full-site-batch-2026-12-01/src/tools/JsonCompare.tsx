import { useState, useEffect } from "react";
import { 
  Columns, 
  Check, 
  Copy, 
  Trash2, 
  Sparkles, 
  Info, 
  AlertCircle,
  FileCode,
  ArrowRightLeft,
  ChevronRight,
  ListFilter
} from "lucide-react";
import { useI18n } from "../i18n/context";

const DEMO_JSON_A = `{
  "appName": "RevaTools Stack",
  "version": "4.1.0",
  "port": 3000,
  "isActive": true,
  "supportedMethods": ["GET", "POST", "DELETE"],
  "database": {
    "dialect": "postgres",
    "poolSize": 10,
    "credentials": {
      "username": "admin-reva"
    }
  },
  "tags": ["developer", "seo-optimized"]
}
`;

const DEMO_JSON_B = `{
  "appName": "RevaTools Stack",
  "version": "4.2.0",
  "isActive": false,
  "supportedMethods": ["GET", "POST", "PUT", "PATCH"],
  "database": {
    "dialect": "postgres",
    "ssl": true,
    "credentials": {
      "username": "admin-reva",
      "token": "secret-token-active"
    }
  },
  "tags": ["developer", "seo"]
}
`;

interface DiffItem {
  path: string;
  type: "addition" | "deletion" | "modification" | "type-mismatch";
  message: string;
  oldValue: any;
  newValue: any;
}

export default function JsonCompare() {
  const { batch3Data } = useI18n();
  const [jsonA, setJsonA] = useState("");
  const [jsonB, setJsonB] = useState("");
  
  const [parsedObjA, setParsedObjA] = useState<any>(null);
  const [parsedObjB, setParsedObjB] = useState<any>(null);
  
  const [errA, setErrA] = useState<string | null>(null);
  const [errB, setErrB] = useState<string | null>(null);
  
  const [diffs, setDiffs] = useState<DiffItem[]>([]);
  const [hasCompared, setHasCompared] = useState(false);
  const [sortKeys, setSortKeys] = useState(false);

  // Sorting function for canonical JSON comparison
  const sortJsonObject = (obj: any): any => {
    if (obj === null || typeof obj !== "object") {
      return obj;
    }
    if (Array.isArray(obj)) {
      return obj.map(sortJsonObject);
    }
    const sortedKeys = Object.keys(obj).sort();
    const result: any = {};
    for (const key of sortedKeys) {
      result[key] = sortJsonObject(obj[key]);
    }
    return result;
  };

  // Pre-validate JSON A
  const validateA = (val: string) => {
    if (!val.trim()) {
      setParsedObjA(null);
      setErrA(null);
      return;
    }
    try {
      const parsed = JSON.parse(val);
      setParsedObjA(parsed);
      setErrA(null);
    } catch (e: any) {
      setErrA(e.message || "Invalid JSON syntax.");
      setParsedObjA(null);
    }
  };

  // Pre-validate JSON B
  const validateB = (val: string) => {
    if (!val.trim()) {
      setParsedObjB(null);
      setErrB(null);
      return;
    }
    try {
      const parsed = JSON.parse(val);
      setParsedObjB(parsed);
      setErrB(null);
    } catch (e: any) {
      setErrB(e.message || "Invalid JSON syntax.");
      setParsedObjB(null);
    }
  };

  // Perform full visual comparison
  const performCompare = () => {
    if (errA || errB) return;
    if (!jsonA.trim() || !jsonB.trim()) {
      setDiffs([]);
      setHasCompared(false);
      return;
    }

    const collectedDiffs: DiffItem[] = [];

    const deepCompareObj = (obj1: any, obj2: any, currentPath: string) => {
      // 1. If typeof is different, type mismatch
      if (typeof obj1 !== typeof obj2) {
        collectedDiffs.push({
          path: currentPath || "root",
          type: "type-mismatch",
          message: `Type mismatch: expected ${typeof obj1}, found ${typeof obj2}`,
          oldValue: obj1,
          newValue: obj2
        });
        return;
      }

      // 2. Simple flat types check
      if (typeof obj1 !== "object" || obj1 === null || obj2 === null) {
        if (obj1 !== obj2) {
          collectedDiffs.push({
            path: currentPath,
            type: "modification",
            message: `Value updated: ${JSON.stringify(obj1)} ➔ ${JSON.stringify(obj2)}`,
            oldValue: obj1,
            newValue: obj2
          });
        }
        return;
      }

      // 3. Array check
      if (Array.isArray(obj1)) {
        if (!Array.isArray(obj2)) {
          collectedDiffs.push({
            path: currentPath,
            type: "type-mismatch",
            message: `Type mismatch: expected array, found object`,
            oldValue: obj1,
            newValue: obj2
          });
          return;
        }

        // Check index items
        const maxLen = Math.max(obj1.length, obj2.length);
        for (let i = 0; i < maxLen; i++) {
          const itemPath = `${currentPath}[${i}]`;
          if (i >= obj1.length) {
            collectedDiffs.push({
              path: itemPath,
              type: "addition",
              message: `Item inserted at index [${i}]`,
              oldValue: undefined,
              newValue: obj2[i]
            });
          } else if (i >= obj2.length) {
            collectedDiffs.push({
              path: itemPath,
              type: "deletion",
              message: `Item deleted at index [${i}]`,
              oldValue: obj1[i],
              newValue: undefined
            });
          } else {
            deepCompareObj(obj1[i], obj2[i], itemPath);
          }
        }
        return;
      }

      // Array check on obj2 if obj1 is object
      if (Array.isArray(obj2)) {
        collectedDiffs.push({
          path: currentPath,
          type: "type-mismatch",
          message: `Type mismatch: expected object, found array`,
          oldValue: obj1,
          newValue: obj2
        });
        return;
      }

      // 4. Standard dictionaries object matching
      const keys1 = Object.keys(obj1);
      const keys2 = Object.keys(obj2);
      
      const allKeys = Array.from(new Set([...keys1, ...keys2]));

      for (const key of allKeys) {
        const itemPath = currentPath ? `${currentPath}.${key}` : key;
        
        if (!(key in obj2)) {
          // Deletion
          collectedDiffs.push({
            path: itemPath,
            type: "deletion",
            message: `Key deleted from document B`,
            oldValue: obj1[key],
            newValue: undefined
          });
        } else if (!(key in obj1)) {
          // Addition
          collectedDiffs.push({
            path: itemPath,
            type: "addition",
            message: `Key added in document B`,
            oldValue: undefined,
            newValue: obj2[key]
          });
        } else {
          // Recurse
          deepCompareObj(obj1[key], obj2[key], itemPath);
        }
      }
    };

    deepCompareObj(parsedObjA, parsedObjB, "");
    setDiffs(collectedDiffs);
    setHasCompared(true);
  };

  useEffect(() => {
    validateA(jsonA);
  }, [jsonA]);

  useEffect(() => {
    validateB(jsonB);
  }, [jsonB]);

  // Handle Sort keys toggling
  const formatAndSort = () => {
    if (jsonA.trim() && !errA) {
      const sortedObjA = sortKeys ? sortJsonObject(parsedObjA) : parsedObjA;
      setJsonA(JSON.stringify(sortedObjA, null, 2));
    }
    if (jsonB.trim() && !errB) {
      const sortedObjB = sortKeys ? sortJsonObject(parsedObjB) : parsedObjB;
      setJsonB(JSON.stringify(sortedObjB, null, 2));
    }
  };

  useEffect(() => {
    formatAndSort();
  }, [sortKeys]);

  // Load demo presets
  const handleLoadDemo = () => {
    setJsonA(DEMO_JSON_A.trim());
    setJsonB(DEMO_JSON_B.trim());
    setHasCompared(false);
  };

  const handleClear = () => {
    setJsonA("");
    setJsonB("");
    setDiffs([]);
    setHasCompared(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="json-compare-parent">
      {/* Top Title Banner */}
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Columns className="w-5 h-5 text-indigo-650" /> {batch3Data.jsonCompareTitle}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {batch3Data.jsonCompareSubtitle}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleLoadDemo}
            className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold text-[11px] uppercase rounded-md tracking-wider transition-colors cursor-pointer"
          >
            {batch3Data.loadDemoPayloads}
          </button>
          
          {(jsonA || jsonB) && (
            <button
              onClick={handleClear}
              className="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold text-[11px] uppercase rounded-md tracking-wider transition-colors cursor-pointer flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" /> {batch3Data.clearBoth}
            </button>
          )}
        </div>
      </div>

      {/* Sorting & Audit options */}
      <div className="mb-6 flex flex-wrap items-center gap-4 bg-slate-50 border border-slate-200/60 p-4 rounded-xl justify-between">
        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={sortKeys}
            onChange={(e) => setSortKeys(e.target.checked)}
            className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
          />
          <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <ListFilter className="w-3.5 h-3.5" /> {batch3Data.sortObjectKeys}
          </span>
        </label>

        <button
          onClick={performCompare}
          disabled={!jsonA.trim() || !jsonB.trim() || !!errA || !!errB}
          className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all shadow-sm flex items-center gap-1.5 cursor-pointer ${
            jsonA.trim() && jsonB.trim() && !errA && !errB
              ? "bg-indigo-600 hover:bg-indigo-700 text-white"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          }`}
        >
          <ArrowRightLeft className="w-4 h-4" /> {batch3Data.compareJsonNow}
        </button>
      </div>

      {/* Dual Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start mb-6">
        {/* Editor A */}
        <div className="space-y-2">
          <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <FileCode className="w-3.5 h-3.5 text-indigo-500" />
            {batch3Data.jsonSourceA}
          </label>
          <textarea
            value={jsonA}
            onChange={(e) => setJsonA(e.target.value)}
            placeholder={`{\n  "name": "Production Endpoint",\n  "version": "1.0.0"\n}`}
            className={`w-full h-80 p-4 font-mono text-xs border bg-slate-50/50 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-150 resize-none font-semibold ${
              errA ? "border-rose-300 focus:border-rose-500" : "border-slate-200 focus:border-indigo-600"
            }`}
          />
          {errA && (
            <p className="text-[11px] text-rose-700 font-bold flex items-center gap-1 bg-rose-50 border border-rose-100 px-2.5 py-1.5 rounded-lg">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {batch3Data.errorDocA}: {errA}
            </p>
          )}
        </div>

        {/* Editor B */}
        <div className="space-y-2">
          <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <FileCode className="w-3.5 h-3.5 text-teal-600" />
            {batch3Data.jsonSourceB}
          </label>
          <textarea
            value={jsonB}
            onChange={(e) => setJsonB(e.target.value)}
            placeholder={`{\n  "name": "Staging Endpoint",\n  "version": "1.1.0"\n}`}
            className={`w-full h-80 p-4 font-mono text-xs border bg-slate-50/50 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-150 resize-none font-semibold ${
              errB ? "border-rose-300 focus:border-rose-500" : "border-slate-200 focus:border-indigo-600"
            }`}
          />
          {errB && (
            <p className="text-[11px] text-rose-700 font-bold flex items-center gap-1 bg-rose-50 border border-rose-100 px-2.5 py-1.5 rounded-lg">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {batch3Data.errorDocB}: {errB}
            </p>
          )}
        </div>
      </div>

      {/* Comparisons Status Results */}
      {hasCompared && (
        <div className="space-y-6">
          <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-lg shadow-slate-100/50 bg-white">
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-200 uppercase tracking-wider">
                {batch3Data.compareSummary}
              </span>
              <span className="text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-400 px-2.5 py-1 border border-indigo-500/20 rounded-full uppercase">
                {diffs.length} {batch3Data.differencesFound}
              </span>
            </div>

            {diffs.length === 0 ? (
              <div className="p-8 text-center bg-emerald-50/30">
                <Check className="w-10 h-10 text-emerald-500 mx-auto mb-2.5 bg-emerald-100 p-2 rounded-full" />
                <h3 className="text-sm font-extrabold text-emerald-950 uppercase tracking-wide">
                  {batch3Data.documentsIdentical}
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 leading-relaxed">
                  {batch3Data.identicalSubtitle}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                {diffs.map((diff, index) => (
                  <div key={index} className="p-4 hover:bg-slate-50/60 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      {/* Key path visualizer */}
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono bg-slate-100 border border-slate-200/60 text-slate-700 px-2.5 py-0.5 rounded font-black text-[11px]">
                          {diff.path}
                        </span>
                        
                        {/* Tag */}
                        <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                          diff.type === "addition" 
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200/50" 
                            : diff.type === "deletion"
                            ? "bg-rose-50 text-rose-700 border border-rose-200/50"
                            : "bg-amber-50 text-amber-950 border border-amber-250/50"
                        }`}>
                          {diff.type}
                        </span>
                      </div>
                      <p className="text-slate-500 font-semibold text-[11px] leading-normal">{diff.message}</p>
                    </div>

                    {/* Old vs New values */}
                    <div className="flex items-center gap-2 font-mono text-[11px] shrink-0 bg-slate-50 border border-slate-100 p-2 rounded-lg">
                      {diff.type !== "addition" && (
                        <span className="text-rose-600 line-through bg-rose-50 px-1.5 py-0.5 rounded">
                          {JSON.stringify(diff.oldValue)}
                        </span>
                      )}
                      {diff.type !== "addition" && diff.type !== "deletion" && (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      {diff.type !== "deletion" && (
                        <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                          {JSON.stringify(diff.newValue)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Usage context tips info box */}
      <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex gap-2.5 text-xs text-slate-500 mt-6">
        <Info className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
        <div className="leading-relaxed">
          <p className="font-bold text-slate-700">Comparison Tips:</p>
          <ul className="list-disc pl-4 mt-1.5 space-y-1 font-medium">
            <li>Key ordering does not affect value equality unless strict sorting is enabled.</li>
            <li>Nested arrays are matched by item index.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { 
  Calculator, 
  Settings, 
  HelpCircle, 
  ChevronRight, 
  Trash2, 
  Clock, 
  Activity,
  History,
  RotateCcw
} from "lucide-react";
import { useI18n } from "../i18n";

export default function ScientificCalculator() {
  const { calc, batch1Calc, t } = useI18n();
  const [expression, setExpression] = useState<string>("");
  const [result, setResult] = useState<string>("");
  const [isRadMode, setIsRadMode] = useState<boolean>(true);
  const [memory, setMemory] = useState<number>(0);
  const [equationHistory, setEquationHistory] = useState<{ equation: string; answer: string; id: string }[]>([]);

  // Math action helper
  const handleKeyClick = (token: string) => {
    setExpression((prev) => prev + token);
  };

  const handleBackspace = () => {
    setExpression((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setExpression("");
    setResult("");
  };

  // Safe parse match evaluation
  const handleEqual = () => {
    if (!expression.trim()) return;

    try {
      // 1. Convert mathematical syntax representation to JS-safe math syntax
      let parsedExpr = expression;

      // Replace constants
      parsedExpr = parsedExpr.replace(/π/g, "Math.PI");
      parsedExpr = parsedExpr.replace(/e/g, "Math.E");

      // Replace trigonometries (factor in Radians vs Degrees)
      const degMultiplier = isRadMode ? "" : " * (Math.PI / 180)";
      
      parsedExpr = parsedExpr.replace(/sin\(/g, `Math.sin(${degMultiplier}`);
      parsedExpr = parsedExpr.replace(/cos\(/g, `Math.cos(${degMultiplier}`);
      parsedExpr = parsedExpr.replace(/tan\(/g, `Math.tan(${degMultiplier}`);
      
      parsedExpr = parsedExpr.replace(/asin\(/g, `Math.asin(`);
      parsedExpr = parsedExpr.replace(/acos\(/g, `Math.acos(`);
      parsedExpr = parsedExpr.replace(/atan\(/g, `Math.atan(`);

      // Support log layers
      parsedExpr = parsedExpr.replace(/ln\(/g, "Math.log(");
      parsedExpr = parsedExpr.replace(/log\(/g, "Math.log10(");

      // Root modifications
      parsedExpr = parsedExpr.replace(/√\(/g, "Math.sqrt(");

      // Caret power translation
      // Note: A simpler but reliable way for simple powers: replace base^exponent with custom parsing,
      // Or we can support standard operators. Let's replace ^ with **
      parsedExpr = parsedExpr.replace(/\^/g, "**");

      // Validate every token before evaluation. The previous sanitizer was ineffective:
      // it created an unused string and evaluated the original user-controlled expression.
      const allowedIdentifiers = new Set([
        "Math", "PI", "E", "sin", "cos", "tan", "asin", "acos", "atan",
        "log", "log10", "sqrt", "pow", "abs"
      ]);
      const identifiers = parsedExpr.match(/[A-Za-z_$][A-Za-z0-9_$]*/g) || [];
      const hasOnlyAllowedIdentifiers = identifiers.every((name) => allowedIdentifiers.has(name));
      const hasOnlyMathCharacters = /^[0-9A-Za-z_$+*/().,\s-]+$/.test(parsedExpr);

      if (!hasOnlyAllowedIdentifiers || !hasOnlyMathCharacters || !parsedExpr.trim() || parsedExpr.length > 256) {
        throw new Error("Unsupported mathematical expression");
      }

      // The allowlist prevents property access, statements, constructors, and global names.
      const evalFn = new Function(`"use strict"; return (${parsedExpr});`);
      const evalOutput = evalFn();

      if (evalOutput === undefined || isNaN(evalOutput) || !isFinite(evalOutput)) {
        setResult("Error");
      } else {
        const strResult = Number(evalOutput.toFixed(8)).toString();
        setResult(strResult);
        
        // Add to history list
        setEquationHistory((prev) => [
          { equation: expression, answer: strResult, id: Math.random().toString() },
          ...prev.slice(0, 9)
        ]);
      }
    } catch (err) {
      setResult("Syntax Error");
    }
  };

  const useHistoryItem = (eq: string, ans: string) => {
    setExpression(ans);
  };

  const handleMemoryStore = () => {
    try {
      const num = parseFloat(result || expression);
      if (!isNaN(num)) {
        setMemory(num);
      }
    } catch {}
  };

  const handleMemoryAdd = () => {
    try {
      const num = parseFloat(result || expression);
      if (!isNaN(num)) {
        setMemory((prev) => prev + num);
      }
    } catch {}
  };

  const handleMemorySubtract = () => {
    try {
      const num = parseFloat(result || expression);
      if (!isNaN(num)) {
        setMemory((prev) => prev - num);
      }
    } catch {}
  };

  const applyMemoryRecall = () => {
    setExpression((prev) => prev + memory.toString());
  };

  const clearMemory = () => {
    setMemory(0);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="scientific-calculator-tool">
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-indigo-650" /> Scientific Calculator Pro-Plus
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Execute professional engineering formula compositions with custom memory chips, log metrics, and full physical touch layouts offline.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Keyboard Grid */}
        <div className="lg:col-span-8 bg-slate-900 border-4 border-slate-950 p-5 rounded-3xl shadow-xl space-y-4">
          
          {/* LCD Screen Display */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-right min-h-24 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold font-mono">
              <span className="bg-slate-900 border border-slate-850 px-2 py-0.5 rounded text-indigo-400">
                {isRadMode ? "RAD" : "DEG"}
              </span>
              {memory !== 0 && (
                <span className="text-amber-500 bg-amber-950/40 px-1.5 py-0.5 rounded tracking-widest font-extrabold text-[9px]">
                  M = {memory.toFixed(2)}
                </span>
              )}
            </div>

            {/* Formula Input Box */}
            <input
              type="text"
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              placeholder="0"
              className="bg-transparent text-slate-300 text-lg font-mono outline-none text-right w-full mt-1 font-bold border-b border-slate-900/50 pb-1"
            />

            {/* Eval Result Output Display */}
            <div className="text-3xl font-mono font-bold text-emerald-400 select-all overflow-x-auto whitespace-nowrap mt-1 leading-none">
              {result || "0"}
            </div>
          </div>

          {/* Mode Swapper & Operations Header */}
          <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded-xl border border-slate-900">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsRadMode(true)}
                className={`cursor-pointer px-3 py-1 rounded text-[10px] font-bold font-mono transition-colors ${isRadMode ? "bg-indigo-650 text-white" : "bg-slate-850 text-slate-400 hover:bg-slate-800"}`}
              >
                RAD
              </button>
              <button
                type="button"
                onClick={() => setIsRadMode(false)}
                className={`cursor-pointer px-3 py-1 rounded text-[10px] font-bold font-mono transition-colors ${!isRadMode ? "bg-indigo-650 text-white" : "bg-slate-850 text-slate-400 hover:bg-slate-800"}`}
              >
                DEG
              </button>
            </div>

            <div className="flex gap-1.5">
              <button onClick={clearMemory} className="cursor-pointer text-[10px] uppercase font-bold text-slate-500 hover:text-slate-300 font-mono">MC</button>
              <span className="text-slate-800">|</span>
              <button onClick={applyMemoryRecall} className="cursor-pointer text-[10px] uppercase font-bold text-slate-400 hover:text-slate-200 font-mono">MR</button>
              <span className="text-slate-800">|</span>
              <button onClick={handleMemoryAdd} className="cursor-pointer text-[10px] uppercase font-bold text-emerald-500 hover:text-emerald-400 font-mono">M+</button>
              <span className="text-slate-800">|</span>
              <button onClick={handleMemorySubtract} className="cursor-pointer text-[10px] uppercase font-bold text-red-400 hover:text-red-300 font-mono">M-</button>
              <span className="text-slate-800">|</span>
              <button onClick={handleMemoryStore} className="cursor-pointer text-[10px] uppercase font-bold text-amber-500 hover:text-amber-400 font-mono">MS</button>
            </div>
          </div>

          {/* Buttons Matrix Grid */}
          <div className="grid grid-cols-5 md:grid-cols-6 gap-2">
            
            {/* Row Trigonometries */}
            <button onClick={() => handleKeyClick("sin(")} className="cursor-pointer py-2.5 bg-slate-800 hover:bg-indigo-900 border border-slate-750 font-mono text-[11px] font-bold text-indigo-300 rounded-lg">sin</button>
            <button onClick={() => handleKeyClick("cos(")} className="cursor-pointer py-2.5 bg-slate-800 hover:bg-indigo-900 border border-slate-750 font-mono text-[11px] font-bold text-indigo-300 rounded-lg">cos</button>
            <button onClick={() => handleKeyClick("tan(")} className="cursor-pointer py-2.5 bg-slate-800 hover:bg-indigo-900 border border-slate-750 font-mono text-[11px] font-bold text-indigo-300 rounded-lg">tan</button>
            <button onClick={() => handleKeyClick("asin(")} className="cursor-pointer py-2.5 bg-slate-850 hover:bg-slate-800 border border-slate-750 font-mono text-[10px] font-bold text-slate-400 rounded-lg">asin</button>
            <button onClick={() => handleKeyClick("acos(")} className="cursor-pointer py-2.5 bg-slate-850 hover:bg-slate-800 border border-slate-750 font-mono text-[10px] font-bold text-slate-400 rounded-lg">acos</button>
            <button onClick={() => handleKeyClick("atan(")} className="cursor-pointer py-2.5 bg-slate-850 hover:bg-slate-800 border border-slate-750 hidden md:block font-mono text-[10px] font-bold text-slate-400 rounded-lg">atan</button>

            {/* Row Scientific Math Logials */}
            <button onClick={() => handleKeyClick("ln(")} className="cursor-pointer py-2.5 bg-slate-800 hover:bg-indigo-900 border border-slate-750 font-mono text-[11px] font-bold text-indigo-300 rounded-lg">ln</button>
            <button onClick={() => handleKeyClick("log(")} className="cursor-pointer py-2.5 bg-slate-800 hover:bg-indigo-900 border border-slate-750 font-mono text-[11px] font-bold text-indigo-300 rounded-lg">log</button>
            <button onClick={() => handleKeyClick("√(")} className="cursor-pointer py-2.5 bg-slate-850 hover:bg-slate-800 border border-slate-750 font-mono text-[11px] font-bold text-indigo-400 rounded-lg">√</button>
            <button onClick={() => handleKeyClick("^2")} className="cursor-pointer py-2.5 bg-slate-850 hover:bg-slate-800 border border-slate-750 font-mono text-[11px] font-bold text-indigo-400 rounded-lg">x²</button>
            <button onClick={() => handleKeyClick("^")} className="cursor-pointer py-2.5 bg-slate-850 hover:bg-slate-800 border border-slate-750 font-mono text-[11px] font-bold text-indigo-400 rounded-lg">xʸ</button>
            <button onClick={() => handleKeyClick("e")} className="cursor-pointer py-2.5 bg-slate-850 hover:bg-slate-800 border border-slate-750 hidden md:block font-mono text-sm font-semibold text-amber-500 rounded-lg">e</button>

            {/* Row Brackets & System Clears */}
            <button onClick={() => handleKeyClick("(")} className="cursor-pointer py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-bold rounded-lg font-mono text-sm">(</button>
            <button onClick={() => handleKeyClick(")")} className="cursor-pointer py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-bold rounded-lg font-mono text-sm">)</button>
            <button onClick={() => handleKeyClick("π")} className="cursor-pointer py-2.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-amber-500 font-bold rounded-lg font-mono text-sm">π</button>
            <button onClick={handleBackspace} className="cursor-pointer py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-100 font-bold rounded-lg text-sm font-mono">DEL</button>
            <button onClick={handleClear} className="cursor-pointer py-2.5 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-lg text-sm font-mono">C</button>
            <button onClick={() => handleKeyClick("%")} className="cursor-pointer py-2.5 bg-slate-850 hover:bg-slate-800 border border-slate-750 hidden md:block font-mono text-[11px] font-bold text-indigo-450 rounded-lg">%</button>

            {/* Row Number 7 8 9 and Multipliers */}
            <button onClick={() => handleKeyClick("7")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">7</button>
            <button onClick={() => handleKeyClick("8")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">8</button>
            <button onClick={() => handleKeyClick("9")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">9</button>
            <button onClick={() => handleKeyClick("/")} className="cursor-pointer py-3 bg-indigo-950 hover:bg-indigo-900 border border-indigo-900 text-indigo-400 font-semibold text-lg rounded-xl font-mono">÷</button>
            <button onClick={() => handleKeyClick("abs(")} className="cursor-pointer py-3 bg-slate-850 hover:bg-slate-800 border border-slate-750 text-xs font-semibold text-slate-400 rounded-xl font-mono">abs</button>
            <button onClick={() => handleKeyClick("Math.exp(")} className="cursor-pointer py-3 bg-slate-850 hover:bg-slate-800 border border-slate-750 hidden md:block text-xs font-semibold text-slate-400 rounded-xl font-mono">exp</button>

            {/* Row Number 4 5 6 and operations */}
            <button onClick={() => handleKeyClick("4")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">4</button>
            <button onClick={() => handleKeyClick("5")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">5</button>
            <button onClick={() => handleKeyClick("6")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">6</button>
            <button onClick={() => handleKeyClick("*")} className="cursor-pointer py-3 bg-indigo-950 hover:bg-indigo-900 border border-indigo-900 text-indigo-400 font-semibold text-lg rounded-xl font-mono">×</button>
            <button onClick={() => handleKeyClick("*0.01")} className="cursor-pointer py-3 bg-slate-850 hover:bg-slate-800 border border-slate-750 text-xs font-semibold text-slate-400 rounded-xl font-mono">%fac</button>
            <button onClick={() => handleKeyClick("10^")} className="cursor-pointer py-3 bg-slate-850 hover:bg-slate-800 border border-slate-750 hidden md:block text-[11px] font-semibold text-slate-400 rounded-xl font-mono">10ˣ</button>

            {/* Row Number 1 2 3 and minus */}
            <button onClick={() => handleKeyClick("1")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">1</button>
            <button onClick={() => handleKeyClick("2")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">2</button>
            <button onClick={() => handleKeyClick("3")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">3</button>
            <button onClick={() => handleKeyClick("-")} className="cursor-pointer py-3 bg-indigo-950 hover:bg-indigo-900 border border-indigo-900 text-indigo-400 font-semibold text-lg rounded-xl font-mono">−</button>
            <button onClick={() => handleKeyClick("-1*")} className="cursor-pointer py-3 bg-slate-850 hover:bg-slate-800 border border-slate-750 text-xs font-semibold text-slate-450 rounded-xl font-mono">±</button>
            <button onClick={() => handleKeyClick("e")} className="cursor-pointer py-3 bg-slate-850 hover:bg-slate-800 border border-slate-750 hidden md:block text-xs font-semibold text-slate-400 rounded-xl font-mono">e</button>

            {/* Row Number 0 Dot Equal plus */}
            <button onClick={() => handleKeyClick("0")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 col-span-2 text-white font-mono text-lg font-bold rounded-xl">0</button>
            <button onClick={() => handleKeyClick(".")} className="cursor-pointer py-3 bg-slate-800 hover:bg-slate-700 text-white font-mono text-lg font-bold rounded-xl">.</button>
            <button onClick={() => handleKeyClick("+")} className="cursor-pointer py-3 bg-indigo-950 hover:bg-indigo-900 border border-indigo-900 text-indigo-400 font-semibold text-lg rounded-xl font-mono">+</button>
            <button onClick={handleEqual} className="cursor-pointer py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xl rounded-xl col-span-1 md:col-span-2 shadow-lg shadow-emerald-950/40">=</button>
          
          </div>
        </div>

        {/* Right Audit Trail Timeline */}
        <div className="lg:col-span-4 border border-slate-200 rounded-2xl bg-slate-50/25 p-4.5 space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 flex items-center justify-between border-b border-slate-200/50 pb-2">
            <span className="flex items-center gap-1.5"><History className="w-4 h-4 text-slate-400" /> Equations History</span>
            {equationHistory.length > 0 && (
              <button
                type="button"
                onClick={() => setEquationHistory([])}
                className="cursor-pointer text-[9px] text-red-500 font-bold hover:underline"
              >
                Clear
              </button>
            )}
          </h3>

          {equationHistory.length === 0 ? (
            <div className="text-center py-20 text-xs text-slate-400 font-semibold">
              No scientific inputs logged yet. Evaluate expressions list.
            </div>
          ) : (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {equationHistory.map((h) => (
                <div
                  key={h.id}
                  onClick={() => useHistoryItem(h.equation, h.answer)}
                  className="cursor-pointer bg-white border border-slate-200 rounded-xl p-3 hover:border-indigo-400 shadow-sm transition-all group font-mono text-xs text-right space-y-1 block relative"
                  title="Click to load result"
                >
                  <div className="text-slate-450 group-hover:text-indigo-650 font-bold truncate text-[11px] select-none text-left">
                    {h.equation}
                  </div>
                  <div className="text-slate-850 group-hover:text-slate-950 font-extrabold text-sm truncate pl-6">
                    = {h.answer}
                  </div>
                  <ChevronRight className="absolute left-2.5 bottom-2.5 w-3.5 h-3.5 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

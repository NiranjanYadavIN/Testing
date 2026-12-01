import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, Percent } from "lucide-react";
import { useI18n } from "../i18n";

export default function PercentageCalculator() {
  const { calc } = useI18n();

  // Mode 1: What is X% of Y?
  const [percent1, setPercent1] = useState("");
  const [total1, setTotal1] = useState("");
  const [result1, setResult1] = useState<string | null>(null);

  // Mode 2: X what % of Y?
  const [part2, setPart2] = useState("");
  const [total2, setTotal2] = useState("");
  const [result2, setResult2] = useState<string | null>(null);

  // Mode 3: Percentage Increase/Decrease (X to Y)
  const [from3, setFrom3] = useState("");
  const [to3, setTo3] = useState("");
  const [result3, setResult3] = useState<{ change: string; isIncrease: boolean } | null>(null);

  const calcMode1 = () => {
    const p = parseFloat(percent1);
    const t = parseFloat(total1);
    if (!isNaN(p) && !isNaN(t)) {
      setResult1(((p / 100) * t).toFixed(4));
    }
  };

  const calcMode2 = () => {
    const p = parseFloat(part2);
    const t = parseFloat(total2);
    if (!isNaN(p) && !isNaN(t) && t !== 0) {
      setResult2(((p / t) * 100).toFixed(2));
    }
  };

  const calcMode3 = () => {
    const f = parseFloat(from3);
    const t = parseFloat(to3);
    if (!isNaN(f) && !isNaN(t) && f !== 0) {
      const diff = t - f;
      const change = ((diff / f) * 100).toFixed(2);
      setResult3({
        change: Math.abs(parseFloat(change)).toFixed(2),
        isIncrease: diff >= 0
      });
    }
  };

  const clearAll = () => {
    setPercent1("");
    setTotal1("");
    setResult1(null);
    setPart2("");
    setTotal2("");
    setResult2(null);
    setFrom3("");
    setTo3("");
    setResult3(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="percentage-calculator-app">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        
        {/* Module 1 */}
        <div className="bg-slate-50 border border-slate-200/65 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-indigo-600 mb-3 block">
              {calc.percentOf}
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">{calc.percentValue}:</label>
                <input
                  type="number"
                  value={percent1}
                  onChange={(e) => setPercent1(e.target.value)}
                  placeholder="e.g., 15"
                  className="w-full px-3 py-2 text-xs border border-slate-200 bg-white rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">{calc.totalBase}:</label>
                <input
                  type="number"
                  value={total1}
                  onChange={(e) => setTotal1(e.target.value)}
                  placeholder="e.g., 200"
                  className="w-full px-3 py-2 text-xs border border-slate-200 bg-white rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200/50">
            <button
              onClick={calcMode1}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>{calc.calculate}</span>
            </button>
            {result1 && (
              <div className="mt-3 p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100 text-xs font-semibold text-center font-mono">
                {calc.result} = <span className="font-bold text-sm text-emerald-700">{result1}</span>
              </div>
            )}
          </div>
        </div>

        {/* Module 2 */}
        <div className="bg-slate-50 border border-slate-200/65 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-indigo-600 mb-3 block">
              {calc.percentRatio}
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">{calc.partValue}:</label>
                <input
                  type="number"
                  value={part2}
                  onChange={(e) => setPart2(e.target.value)}
                  placeholder="e.g., 40"
                  className="w-full px-3 py-2 text-xs border border-slate-200 bg-white rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">{calc.totalBase}:</label>
                <input
                  type="number"
                  value={total2}
                  onChange={(e) => setTotal2(e.target.value)}
                  placeholder="e.g., 200"
                  className="w-full px-3 py-2 text-xs border border-slate-200 bg-white rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200/50">
            <button
              onClick={calcMode2}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>{calc.calculate}</span>
            </button>
            {result2 && (
              <div className="mt-3 p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100 text-xs font-semibold text-center font-mono">
                {calc.result} = <span className="font-bold text-sm text-emerald-750">{result2}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Module 3 */}
        <div className="bg-slate-50 border border-slate-200/65 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-indigo-600 mb-3 block">
              {calc.percentChange}
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">{calc.fromValue}:</label>
                <input
                  type="number"
                  value={from3}
                  onChange={(e) => setFrom3(e.target.value)}
                  placeholder="e.g., 100"
                  className="w-full px-3 py-2 text-xs border border-slate-200 bg-white rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">{calc.toValue}:</label>
                <input
                  type="number"
                  value={to3}
                  onChange={(e) => setTo3(e.target.value)}
                  placeholder="e.g., 130"
                  className="w-full px-3 py-2 text-xs border border-slate-200 bg-white rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200/50">
            <button
              onClick={calcMode3}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>{calc.calculate}</span>
            </button>
            {result3 && (
              <div className="mt-3 p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100 text-xs font-semibold text-center font-mono">
                {calc.result} = <span className="font-bold text-sm text-emerald-700">
                  {result3.isIncrease ? calc.increase : calc.decrease} {result3.change}%
                </span>
              </div>
            )}
          </div>
        </div>

      </div>

      <div className="flex justify-end">
        <button
          onClick={clearAll}
          className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-950 border border-slate-200 font-bold rounded-xl text-xs transition-all cursor-pointer flex items-center space-x-1"
        >
          <Trash2 className="w-3.5 h-3.5 text-rose-500" />
          <span>{calc.reset}</span>
        </button>
      </div>
    </div>
  );
}

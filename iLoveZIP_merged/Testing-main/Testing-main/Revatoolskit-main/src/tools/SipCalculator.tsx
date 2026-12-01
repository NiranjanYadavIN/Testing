import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, CheckCircle, Percent } from "lucide-react";
import { useI18n } from "../i18n";

export default function SipCalculator() {
  const { calc } = useI18n();
  const [monthlyInvestment, setMonthlyInvestment] = useState("");
  const [expectedRate, setExpectedRate] = useState("");
  const [years, setYears] = useState("");

  const [sipResult, setSipResult] = useState<{
    investedAmount: string;
    estReturns: string;
    totalValue: string;
    increasePercentage: string;
  } | null>(null);

  const calculateSip = () => {
    const P = parseFloat(monthlyInvestment);
    const i = parseFloat(expectedRate) / 12 / 100; // monthly rate
    const n = parseFloat(years) * 12; // total months

    if (isNaN(P) || isNaN(i) || isNaN(n) || P <= 0 || i < 0 || n <= 0) return;

    // Formula: M = P * [ ( (1 + i)^n - 1 ) / i ] * (1 + i)
    const multiplier = i === 0 ? n : (Math.pow(1 + i, n) - 1) / i;
    const totalValue = P * multiplier * (i === 0 ? 1 : 1 + i);
    const investedAmount = P * n;
    const estReturns = totalValue - investedAmount;
    const increasePercentage = ((estReturns / investedAmount) * 100).toFixed(1);

    setSipResult({
      investedAmount: investedAmount.toFixed(2),
      estReturns: estReturns.toFixed(2),
      totalValue: totalValue.toFixed(2),
      increasePercentage
    });
  };

  const handleClear = () => {
    setMonthlyInvestment("");
    setExpectedRate("");
    setYears("");
    setSipResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="sip-calculator-app">
      {/* Short description under 15-20 words */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          Determine future valuation, invested cash capital totals, and projected compound interest of Systematic Investment Plans.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Input sliders/boxes */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 font-sans">
            {calc.inputs}
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.monthlyInvestment}:
            </label>
            <input
              type="number"
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(e.target.value)}
              placeholder="5000"
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.expectedReturn} (%):
            </label>
            <input
              type="number"
              step="0.1"
              value={expectedRate}
              onChange={(e) => setExpectedRate(e.target.value)}
              placeholder="12.0"
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.tenureYears}:
            </label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="10"
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200/50">
            <button
              onClick={handleClear}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 inline mr-1 text-rose-500" />
              <span>{calc.reset}</span>
            </button>
            <button
              onClick={calculateSip}
              disabled={!monthlyInvestment || !expectedRate || !years}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Calculator className="w-4 h-4" />
              <span>{calc.calculate}</span>
            </button>
          </div>
        </div>

        {/* SIP compound information notes */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3 flex items-center">
              <Percent className="w-3.5 h-3.5 mr-1" /> {calc.summary}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Systematic investment plans exploit rupee cost averaging, letting you buy more mutual fund units when index values drops and lesser units during surges. Continuous discipline maximizes compound interest over long horizons.
            </p>

            <ul className="text-xs space-y-2 mt-4 text-slate-600 font-semibold list-decimal list-inside border-l-2 border-indigo-500 pl-3">
              <li>Punctual consistent regular compounding values.</li>
              <li>Compounding benefits increase over 10+ year timelines.</li>
              <li>Rebalance periodically according to global cycles.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Output valuation results */}
      {sipResult && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="sip-calculator-results">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{calc.investedAmount}</span>
              <span className="text-2xl font-black text-slate-800 font-mono">{sipResult.investedAmount}</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{calc.estimatedReturns}</span>
              <span className="text-2xl font-black text-emerald-600 font-mono">+{sipResult.estReturns}</span>
            </div>
            <div className="bg-indigo-50/75 border border-indigo-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-widest block">{calc.futureValue}</span>
              <span className="text-3xl font-black text-indigo-900 font-mono">{sipResult.totalValue}</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 font-mono text-xs">
            <div className="flex justify-between items-center text-slate-300">
              <span>{calc.details}:</span>
              <span className="text-amber-400 font-black text-sm">+{sipResult.increasePercentage}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

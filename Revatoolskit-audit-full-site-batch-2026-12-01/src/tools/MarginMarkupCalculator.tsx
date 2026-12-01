import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, CheckCircle, Percent } from "lucide-react";
import { useI18n } from "../i18n";

export default function MarginMarkupCalculator() {
  const { calc } = useI18n();
  const [costPrice, setCostPrice] = useState("");
  const [marginPercent, setMarginPercent] = useState("");
  const [markupPercent, setMarkupPercent] = useState("");

  const [result, setResult] = useState<{
    cost: string;
    sellingPrice: string;
    profit: string;
    grossMargin: string;
    markup: string;
  } | null>(null);

  const calculateFromMargin = () => {
    const cost = parseFloat(costPrice);
    const margin = parseFloat(marginPercent);

    if (isNaN(cost) || isNaN(margin) || cost <= 0 || margin >= 100 || margin <= 0) return;

    // Selling Price = Cost / (1 - Margin/100)
    const sellingPrice = cost / (1 - margin / 100);
    const profit = sellingPrice - cost;
    const markup = (profit / cost) * 100;

    setResult({
      cost: cost.toFixed(2),
      sellingPrice: sellingPrice.toFixed(2),
      profit: profit.toFixed(2),
      grossMargin: margin.toFixed(2),
      markup: markup.toFixed(2)
    });
  };

  const calculateFromMarkup = () => {
    const cost = parseFloat(costPrice);
    const markup = parseFloat(markupPercent);

    if (isNaN(cost) || isNaN(markup) || cost <= 0 || markup <= 0) return;

    // Selling Price = Cost * (1 + Markup/100)
    const sellingPrice = cost * (1 + markup / 100);
    const profit = sellingPrice - cost;
    const margin = (profit / sellingPrice) * 100;

    setResult({
      cost: cost.toFixed(2),
      sellingPrice: sellingPrice.toFixed(2),
      profit: profit.toFixed(2),
      grossMargin: margin.toFixed(2),
      markup: markup.toFixed(2)
    });
  };

  const handleClear = () => {
    setCostPrice("");
    setMarginPercent("");
    setMarkupPercent("");
    setResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="margin-markup-calculator-app">
      {/* Subtitle Under 20 words */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          Determine gross profit margins, markup ratios, selling price markdowns, and raw profit margins dynamically.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* Input variables block */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            {calc.inputs}
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.costPrice}:
            </label>
            <input
              type="number"
              value={costPrice}
              onChange={(e) => setCostPrice(e.target.value)}
              placeholder="50"
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
            />
          </div>

          <div className="border-t border-slate-200/60 pt-3 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {calc.profitMargin} (%):
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={marginPercent}
                  onChange={(e) => {
                    setMarginPercent(e.target.value);
                    setMarkupPercent("");
                  }}
                  placeholder="30"
                  className="w-2/3 px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-semibold"
                />
                <button
                  type="button"
                  onClick={calculateFromMargin}
                  disabled={!costPrice || !marginPercent}
                  className="w-1/3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl cursor-pointer disabled:opacity-40"
                >
                  {calc.calculate}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {calc.markupPercentage} (%):
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={markupPercent}
                  onChange={(e) => {
                    setMarkupPercent(e.target.value);
                    setMarginPercent("");
                  }}
                  placeholder="42"
                  className="w-2/3 px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none"
                />
                <button
                  type="button"
                  onClick={calculateFromMarkup}
                  disabled={!costPrice || !markupPercent}
                  className="w-1/3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl cursor-pointer disabled:opacity-40"
                >
                  {calc.calculate}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button
              onClick={handleClear}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 font-bold rounded-xl text-xs transition-all cursor-pointer flex items-center space-x-1"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              <span>{calc.reset}</span>
            </button>
          </div>
        </div>

        {/* Math definition Side Note */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center">
              <Percent className="w-3.5 h-3.5 mr-1 text-slate-500" /> {calc.summary}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              • Gross Margin is the ratio of unit profit to selling price.
              • Markup is the ratio of unit profit to cost price.
            </p>

            <div className="bg-white rounded-xl border p-4 text-xs font-semibold text-slate-600 space-y-1">
              <span className="block font-bold text-slate-700">{calc.details}:</span>
              <p>• Markup = Profit / Cost Price * 100</p>
              <p>• Margin = Profit / Selling Price * 100</p>
            </div>
          </div>
        </div>
      </div>

      {/* Output Results Table */}
      {result && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="margin-markup-results">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{calc.costPrice}</span>
              <span className="text-2xl font-black text-slate-800 font-mono">{result.cost}</span>
            </div>
            
            <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-emerald-500 uppercase tracking-widest block">{calc.profit}</span>
              <span className="text-2xl font-black text-emerald-700 font-mono">+{result.profit}</span>
            </div>

            <div className="bg-indigo-50/75 border border-indigo-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-indigo-550 uppercase tracking-widest block">{calc.sellingPrice}</span>
              <span className="text-3xl font-black text-indigo-900 font-mono">{result.sellingPrice}</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 divide-y divide-slate-800 font-mono text-xs">
            <div className="flex justify-between py-2 text-slate-300">
              <span>{calc.profitMargin}:</span>
              <span className="text-emerald-400 font-bold">{result.grossMargin}%</span>
            </div>
            <div className="flex justify-between py-2 text-slate-300">
              <span>{calc.markupPercentage}:</span>
              <span className="text-emerald-400 font-bold">{result.markup}%</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

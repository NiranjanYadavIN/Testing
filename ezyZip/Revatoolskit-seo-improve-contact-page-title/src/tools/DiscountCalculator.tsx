import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, CheckCircle, Tag } from "lucide-react";
import { useI18n } from "../i18n";

export default function DiscountCalculator() {
  const { calc } = useI18n();
  const [originalPrice, setOriginalPrice] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [taxPercent, setTaxPercent] = useState("");

  const [discountResult, setDiscountResult] = useState<{
    savings: string;
    finalPriceWithoutTax: string;
    taxAmount: string;
    finalPriceWithTax: string;
  } | null>(null);

  const calculateDiscount = () => {
    const original = parseFloat(originalPrice);
    const disc = parseFloat(discountPercent);
    let tax = parseFloat(taxPercent);

    if (isNaN(original) || isNaN(disc) || original <= 0 || disc < 0) return;
    if (isNaN(tax)) tax = 0;

    const savings = (original * disc) / 100;
    const finalPriceWithoutTax = original - savings;
    const taxAmount = (finalPriceWithoutTax * tax) / 100;
    const finalPriceWithTax = finalPriceWithoutTax + taxAmount;

    setDiscountResult({
      savings: savings.toFixed(2),
      finalPriceWithoutTax: finalPriceWithoutTax.toFixed(2),
      taxAmount: taxAmount.toFixed(2),
      finalPriceWithTax: finalPriceWithTax.toFixed(2)
    });
  };

  const handleClear = () => {
    setOriginalPrice("");
    setDiscountPercent("");
    setTaxPercent("");
    setDiscountResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="discount-calculator-app">
      {/* Subtitle Under 20 words */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          Calculate net savings values, absolute cash markdown ratios, and final post-tax bills accurately in one click.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* Discount inputs */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            {calc.inputs}
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.originalPrice}:
            </label>
            <input
              type="number"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              placeholder="1500"
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.discountPercent} (%):
            </label>
            <input
              type="number"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              placeholder="25"
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.totalTax} (%):
            </label>
            <input
              type="number"
              value={taxPercent}
              onChange={(e) => setTaxPercent(e.target.value)}
              placeholder="8.0"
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
              onClick={calculateDiscount}
              disabled={!originalPrice || !discountPercent}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Calculator className="w-4 h-4" />
              <span>{calc.calculate}</span>
            </button>
          </div>
        </div>

        {/* Informative Side Card */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center">
              <Tag className="w-3.5 h-3.5 mr-1" /> {calc.summary}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Our real discount calculator maps the baseline original value parameter down to exact relative proportions, adjusting the final payment fields while appending local dynamic sales taxes where necessary.
            </p>

            <div className="bg-white rounded-xl border p-4 space-y-1.5 text-xs text-slate-600 font-semibold">
              <p>✔ Avoid impulse spends strictly because items are tagged 70% off.</p>
              <p>✔ Deduct and verify cashback bonuses at settlement.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Output discount result */}
      {discountResult && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="discount-calculator-results">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-emerald-500 uppercase tracking-widest block">{calc.youSave}</span>
              <span className="text-2xl font-black text-emerald-700 font-mono">{discountResult.savings}</span>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{calc.netPrice}</span>
              <span className="text-2xl font-black text-slate-800 font-mono">{discountResult.finalPriceWithoutTax}</span>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{calc.totalTax}</span>
              <span className="text-2xl font-black text-slate-800 font-mono">{discountResult.taxAmount}</span>
            </div>

            <div className="bg-indigo-50/75 border border-indigo-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-widest block">{calc.finalPrice}</span>
              <span className="text-3xl font-black text-indigo-900 font-mono">{discountResult.finalPriceWithTax}</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

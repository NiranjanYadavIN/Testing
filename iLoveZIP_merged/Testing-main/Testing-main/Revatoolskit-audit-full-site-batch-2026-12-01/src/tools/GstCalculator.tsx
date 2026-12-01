import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, CheckCircle, Percent } from "lucide-react";
import { useI18n } from "../i18n";

export default function GstCalculator() {
  const { calc } = useI18n();
  const [baseAmount, setBaseAmount] = useState("");
  const [gstRate, setGstRate] = useState("18"); // standard rate
  const [gstType, setGstType] = useState<"inclusive" | "exclusive">("exclusive");
  const [supplyType, setSupplyType] = useState<"intra" | "inter">("intra");

  const [gstResult, setGstResult] = useState<{
    originalAmount: string;
    gstAmount: string;
    finalAmount: string;
    cgstAmount: string;
    sgstAmount: string;
    igstAmount: string;
  } | null>(null);

  const calculateGst = () => {
    const base = parseFloat(baseAmount);
    const rate = parseFloat(gstRate);

    if (isNaN(base) || isNaN(rate) || base <= 0 || rate < 0) return;

    let originalAmount = 0;
    let gstAmount = 0;
    let finalAmount = 0;

    if (gstType === "exclusive") {
      // GST Exclusive: base * rate / 100
      gstAmount = (base * rate) / 100;
      finalAmount = base + gstAmount;
      originalAmount = base;
    } else {
      // GST Inclusive: base - [base * (100 / (100 + rate))]
      const baseFraction = 100 / (100 + rate);
      originalAmount = base * baseFraction;
      gstAmount = base - originalAmount;
      finalAmount = base;
    }

    setGstResult({
      originalAmount: originalAmount.toFixed(2),
      gstAmount: gstAmount.toFixed(2),
      finalAmount: finalAmount.toFixed(2),
      cgstAmount: (supplyType === "intra" ? gstAmount / 2 : 0).toFixed(2),
      sgstAmount: (supplyType === "intra" ? gstAmount / 2 : 0).toFixed(2),
      igstAmount: (supplyType === "inter" ? gstAmount : 0).toFixed(2)
    });
  };

  const handleClear = () => {
    setBaseAmount("");
    setGstResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="gst-calculator-app">
      {/* Subtitle space - Under 20 words */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          Calculate inclusive or exclusive GST and choose CGST/SGST for intra-state or IGST for inter-state supplies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* Input area */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            {calc.inputs}
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.netPrice}:
            </label>
            <input
              type="number"
              value={baseAmount}
              onChange={(e) => { setBaseAmount(e.target.value); setGstResult(null); }}
              placeholder="10000"
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-bold"
            />
          </div>

          {/* GST selection */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {calc.gstRate} (%):
              </label>
              <select
                value={gstRate}
                onChange={(e) => { setGstRate(e.target.value); setGstResult(null); }}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none font-bold"
              >
                <option value="0">0% GST (exempt)</option>
                    <option value="5">5% GST</option>
                <option value="12">12% GST</option>
                <option value="18">18% GST</option>
                <option value="28">28% GST</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {calc.details}:
              </label>
              <div className="inline-flex rounded-xl border border-slate-200 p-0.5 bg-slate-100 w-full">
                <button
                  type="button"
                  onClick={() => { setGstType("exclusive"); setGstResult(null); }}
                  className={`w-1/2 py-2 text-[10px] font-bold rounded-lg transition-all ${
                    gstType === "exclusive" 
                      ? "bg-indigo-600 text-white shadow" 
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Exclusive
                </button>
                <button
                  type="button"
                  onClick={() => { setGstType("inclusive"); setGstResult(null); }}
                  className={`w-1/2 py-2 text-[10px] font-bold rounded-lg transition-all ${
                    gstType === "inclusive" 
                      ? "bg-indigo-600 text-white shadow" 
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Inclusive
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Supply type:</label>
            <div className="inline-flex rounded-xl border border-slate-200 p-0.5 bg-slate-100 w-full">
              <button
                type="button"
                onClick={() => { setSupplyType("intra"); setGstResult(null); }}
                className={supplyType === "intra" ? "w-1/2 py-2 text-[10px] font-bold rounded-lg transition-all bg-indigo-600 text-white shadow" : "w-1/2 py-2 text-[10px] font-bold rounded-lg transition-all text-slate-500 hover:text-slate-800"}
              >
                {calc.cgst} + {calc.sgst}
              </button>
              <button
                type="button"
                onClick={() => { setSupplyType("inter"); setGstResult(null); }}
                className={supplyType === "inter" ? "w-1/2 py-2 text-[10px] font-bold rounded-lg transition-all bg-indigo-600 text-white shadow" : "w-1/2 py-2 text-[10px] font-bold rounded-lg transition-all text-slate-500 hover:text-slate-800"}
              >
                {calc.igst}
              </button>
            </div>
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
              onClick={calculateGst}
              disabled={!baseAmount}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Calculator className="w-4 h-4" />
              <span>{calc.calculate}</span>
            </button>
          </div>
        </div>

        {/* GST Rule Guide Card */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center">
              <Percent className="w-3.5 h-3.5 mr-1" /> {calc.summary}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Intra-state supplies split GST equally into CGST and SGST. Inter-state supplies use IGST.
            </p>

            <div className="bg-white rounded-xl border p-4 space-y-1 text-xs text-slate-600 font-mono">
              <span className="block font-bold font-sans text-slate-700 mb-1">{calc.details}:</span>
              <p>• 18% Exclusive: 9% CGST + 9% SGST</p>
              <p>• 5% Exclusive: 2.5% CGST + 2.5% SGST</p>
              <p>• Inter-state supply: full GST is IGST</p>
            </div>
          </div>
        </div>
      </div>

      {/* Output GST Results */}
      {gstResult && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="gst-calculator-results">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{calc.netPrice}</span>
              <span className="text-2xl font-black text-slate-800 font-mono">{gstResult.originalAmount}</span>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{calc.totalTax}</span>
              <span className="text-2xl font-black text-rose-600 font-mono">+{gstResult.gstAmount}</span>
            </div>

            <div className="bg-indigo-50/75 border border-indigo-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-indigo-550 uppercase tracking-widest block">{calc.grossPrice}</span>
              <span className="text-3xl font-black text-indigo-900 font-mono">{gstResult.finalAmount}</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 divide-y divide-slate-800 font-mono text-xs">
            {supplyType === "intra" ? (
              <>
                <div className="flex justify-between py-2 text-slate-300">
                  <span>{calc.cgst} (50%):</span>
                  <span className="text-emerald-400 font-bold">{gstResult.cgstAmount}</span>
                </div>
                <div className="flex justify-between py-2 text-slate-300">
                  <span>{calc.sgst} (50%):</span>
                  <span className="text-emerald-400 font-bold">{gstResult.sgstAmount}</span>
                </div>
              </>
            ) : (
              <div className="flex justify-between py-2 text-slate-300">
                <span>{calc.igst}:</span>
                <span className="text-emerald-400 font-bold">{gstResult.igstAmount}</span>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}

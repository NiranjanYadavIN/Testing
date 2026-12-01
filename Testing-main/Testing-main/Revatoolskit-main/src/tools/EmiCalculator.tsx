import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, CheckCircle, TrendingUp } from "lucide-react";
import { useI18n } from "../i18n";

export default function EmiCalculator() {
  const { calc } = useI18n();
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");
  
  const [emiResult, setEmiResult] = useState<{
    emi: string;
    totalInterest: string;
    totalAmount: string;
    interestPercentage: number;
    principalPercentage: number;
  } | null>(null);

  const calculateEmi = () => {
    const P = parseFloat(loanAmount);
    const R = parseFloat(interestRate) / 12 / 100; // monthly rate
    let N = parseFloat(tenure);

    if (isNaN(P) || isNaN(R) || isNaN(N) || P <= 0 || R < 0 || N <= 0) return;

    if (tenureUnit === "years") {
      N = N * 12; // convert years to months
    }

    // Formula: EMI = [P x R x (1+R)^N]/[((1+R)^N)-1]
    const onePlusRToN = Math.pow(1 + R, N);
    const emi = R === 0 ? P / N : (P * R * onePlusRToN) / (onePlusRToN - 1);

    const totalAmount = emi * N;
    const totalInterest = Math.max(0, totalAmount - P);

    const principalPercentage = (P / totalAmount) * 100;
    const interestPercentage = (totalInterest / totalAmount) * 100;

    setEmiResult({
      emi: emi.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
      principalPercentage: parseFloat(principalPercentage.toFixed(1)),
      interestPercentage: parseFloat(interestPercentage.toFixed(1))
    });
  };

  const handleClear = () => {
    setLoanAmount("");
    setInterestRate("");
    setTenure("");
    setEmiResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="emi-calculator-app">
      {/* Short subtitle under 20 words */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          Calculate your monthly EMI loan payments, total payable finance charges, and Principal ratios instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Box inputs */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            {calc.inputs}
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.loanAmount}:
            </label>
            <input
              type="number"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              placeholder="500000"
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.interestRate} (%):
            </label>
            <input
              type="number"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder="8.5"
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-semibold"
            />
          </div>

          {/* Tenure */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.tenure}:
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                placeholder={tenureUnit === "years" ? "5" : "60"}
                className="w-3/5 px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-semibold"
              />
              <div className="w-2/5 inline-flex rounded-xl border border-slate-200 p-0.5 bg-slate-100">
                <button
                  onClick={() => setTenureUnit("years")}
                  className={`w-1/2 py-2 text-[10px] font-bold rounded-lg transition-all ${
                    tenureUnit === "years" 
                      ? "bg-indigo-600 text-white shadow" 
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {calc.years}
                </button>
                <button
                  onClick={() => setTenureUnit("months")}
                  className={`w-1/2 py-2 text-[10px] font-bold rounded-lg transition-all ${
                    tenureUnit === "months" 
                      ? "bg-indigo-600 text-white shadow" 
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {calc.months}
                </button>
              </div>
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
              onClick={calculateEmi}
              disabled={!loanAmount || !interestRate || !tenure}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Calculator className="w-4 h-4" />
              <span>{calc.calculate}</span>
            </button>
          </div>
        </div>

        {/* Informative Side-guide */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1 text-slate-500" /> {calc.summary}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Equated Monthly Installment (EMI) represents the monthly cash payment made to pay down your loans at structured intervals. Selecting a longer tenure reduces your monthly EMI payments but increases cumulative interest charges.
            </p>

            <div className="bg-white border rounded-xl p-4 text-xs space-y-2">
              <span className="block font-bold text-slate-700">{calc.details}:</span>
              <ul className="list-disc list-inside space-y-1 text-slate-500">
                <li>Prepaying principal offsets compound interest rates.</li>
                <li>EMIs should ideally consume less than 40% of home income.</li>
                <li>Ensure zero additional hidden origination charges exist.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Output Results */}
      {emiResult && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="emi-calculator-results">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-indigo-50/75 border border-indigo-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-widest block">{calc.monthlyEmi}</span>
              <span className="text-3xl font-black text-indigo-900 font-mono">{emiResult.emi}</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{calc.totalInterest}</span>
              <span className="text-2xl font-black text-rose-600 font-mono">{emiResult.totalInterest}</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block font-sans">{calc.totalPayment}</span>
              <span className="text-2xl font-black text-slate-800 font-mono">{emiResult.totalAmount}</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 divide-y divide-slate-800 font-mono text-xs">
            <div className="flex justify-between py-2 text-slate-300">
              <span className="uppercase">{calc.principal}:</span>
              <span className="text-emerald-400 font-bold">{emiResult.principalPercentage}%</span>
            </div>
            <div className="flex justify-between py-2 text-slate-300">
              <span className="uppercase">{calc.totalInterest}:</span>
              <span className="text-amber-400 font-bold">{emiResult.interestPercentage}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

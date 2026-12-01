import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, Calendar } from "lucide-react";
import { useI18n } from "../i18n";

export default function DateDifferenceCalculator() {
  const { calc } = useI18n();
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  const [diffResult, setDiffResult] = useState<{
    totalDays: number;
    weeks: number;
    remainingDays: number;
    months: number;
    years: number;
    hours: number;
  } | null>(null);

  const calculateDiff = () => {
    if (!startDate || !endDate) return;

    const start = new Date(startDate);
    const end = new Date(endDate);

    const diffTime = Math.abs(end.getTime() - start.getTime());
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    const weeks = Math.floor(totalDays / 7);
    const remainingDays = totalDays % 7;
    const hours = totalDays * 24;

    // Approximate Years & Months
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
      months--;
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    setDiffResult({
      totalDays,
      weeks,
      remainingDays,
      months: Math.abs(years * 12 + months),
      years: Math.abs(years),
      hours
    });
  };

  const handleClear = () => {
    setStartDate("");
    setEndDate("");
    setDiffResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="date-difference-app">
      {/* Subtitle Under 20 words */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          Determine total calendar days, elapsed business weeks, hours, and chronological age spans between target dates instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* Date inputs block */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            {calc.inputs}:
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.startDate}:
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.endDate}:
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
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
              onClick={calculateDiff}
              disabled={!startDate || !endDate}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Calculator className="w-4 h-4" />
              <span>{calc.calculate}</span>
            </button>
          </div>
        </div>

        {/* Date system information note */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1" /> Calendar Timeline Parsing
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Our date comparison calculator utilizes modern native UTC tracking protocols to correctly compute historical offsets, ignoring zone variations to maintain pure integer calculations.
            </p>

            <div className="bg-white rounded-xl border p-4 text-xs font-mono text-slate-600 space-y-1">
              <span className="block font-sans font-bold text-slate-700">Elapsed Metrics:</span>
              <p>• 1 Year = Exactly 365 Days (or 366 in leap cycles)</p>
              <p>• 1 Week = Exactly 7 discrete Calendar Days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Output Duration results block */}
      {diffResult && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="date-difference-results">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-indigo-50/75 border border-indigo-100 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-widest block font-sans">{calc.totalDays}</span>
              <span className="text-3xl font-black text-indigo-900 font-mono">{diffResult.totalDays} {calc.days}</span>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block">{calc.breakdown}</span>
              <span className="text-2xl font-black text-slate-800 font-mono">
                {diffResult.weeks} w, {diffResult.remainingDays} d
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block font-sans">{calc.totalHours}</span>
              <span className="text-2xl font-black text-slate-800 font-mono">{diffResult.hours} {calc.hours}</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 divide-y divide-slate-800 font-mono text-xs">
            <div className="flex justify-between py-2 text-slate-300">
              <span className="uppercase">{calc.totalMonths}:</span>
              <span className="text-emerald-400 font-bold">{diffResult.months} {calc.months}</span>
            </div>
            <div className="flex justify-between py-2 text-slate-300">
              <span className="uppercase">{calc.years}:</span>
              <span className="text-emerald-400 font-bold">{diffResult.years} {calc.years}</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

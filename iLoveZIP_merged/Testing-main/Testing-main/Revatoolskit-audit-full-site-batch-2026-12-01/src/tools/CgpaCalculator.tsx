import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, CheckCircle, GraduationCap } from "lucide-react";
import { useI18n } from "../i18n";

export default function CgpaCalculator() {
  const { calc } = useI18n();
  const [cgpa, setCgpa] = useState("");
  const [scale, setScale] = useState("10"); // default scale out of 10
  const [percentageResult, setPercentageResult] = useState<{
    percentage: string;
    classGrade: string;
    descriptor: string;
  } | null>(null);

  const calculatePercentage = () => {
    const val = parseFloat(cgpa);
    const maxScale = parseFloat(scale);

    if (isNaN(val) || isNaN(maxScale) || val <= 0 || maxScale <= 0 || val > maxScale) {
      alert("Invalid inputs! Cumulative grade point average cannot exceed the scale limit.");
      return;
    }

    let percentage = 0;
    let classGrade = "";
    let descriptor = "";

    if (maxScale === 10) {
      // Standard CBSE scaling metric: CGPA * 9.5
      percentage = val * 9.5;
    } else if (maxScale === 4) {
      // US standard scale percent conversion: (CGPA / 4) * 100
      percentage = (val / 4) * 100;
    } else {
      // Direct proportion scaling: (CGPA / Scale) * 100
      percentage = (val / maxScale) * 100;
    }

    if (percentage >= 90) {
      classGrade = "First Class with Distinction (A+)";
      descriptor = "Outstanding student performance. Demonstrates peak mastery over course concepts.";
    } else if (percentage >= 75) {
      classGrade = "First Class (A)";
      descriptor = "Excellent performance. Above standard class parameters.";
    } else if (percentage >= 60) {
      classGrade = "Second Class (B)";
      descriptor = "Good student performance. Met and exceeded central curriculum criteria.";
    } else if (percentage >= 50) {
      classGrade = "Pass Class (C)";
      descriptor = "Satisfies minimal educational parameters.";
    } else {
      classGrade = "Unsatisfactory (F / Fail)";
      descriptor = "Inadequate performance levels. Retake recommended.";
    }

    setPercentageResult({
      percentage: percentage.toFixed(2),
      classGrade,
      descriptor
    });
  };

  const handleClear = () => {
    setCgpa("");
    setPercentageResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="cgpa-calculator-app">
      {/* Subtitle Under 20 words */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          Convert academic cumulative grade point averages (CGPA) directly into percentage percentages with official class grades.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* Input variables */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            {calc.inputs}:
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.scale}:
            </label>
            <select
              value={scale}
              onChange={(e) => {
                setScale(e.target.value);
                setPercentageResult(null);
              }}
              className="w-full px-3 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none font-bold"
            >
              <option value="10">10 Point Scale system (e.g., CBSE/India)</option>
              <option value="4">4 Point Scale system (e.g., US GPA / WES)</option>
              <option value="5">5 Point Scale system (e.g., Australia)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.cgpa}:
            </label>
            <input
              type="number"
              step="0.01"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              placeholder={scale === "10" ? "e.g., 8.5" : "e.g., 3.6"}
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
              onClick={calculatePercentage}
              disabled={!cgpa}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Calculator className="w-4 h-4" />
              <span>{calc.calculate}</span>
            </button>
          </div>
        </div>

        {/* Dynamic educational reference chart card */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center">
              <GraduationCap className="w-4 h-4 mr-1 text-slate-500" /> Educational Scoring Standards
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Academic institutions globally compute percentages from GPA models depending on local parameters. Specifically, Indian CBSE utilizes a standard **9.5 multiplier**, whereas US benchmarks scale directly in percentage ratio divisions.
            </p>

            <div className="bg-white rounded-xl border p-4 text-[11px] text-slate-600 font-mono space-y-1">
              <span className="block font-sans font-bold text-slate-700">Conversion standards:</span>
              <p>• 10 Point Scale: CGPA × 9.5 </p>
              <p>• 4 Point Scale: (GPA ÷ 4) × 100</p>
            </div>
          </div>
        </div>
      </div>

      {/* Output converter result */}
      {percentageResult && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="cgpa-calculator-results">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-indigo-50/75 border border-indigo-100 p-5 rounded-2xl text-center flex flex-col justify-center">
              <span className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-widest block">{calc.percentageEquivalent}</span>
              <span className="text-4xl font-black text-indigo-900 font-mono">{percentageResult.percentage}%</span>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl flex flex-col justify-center">
              <span className="text-[10px] font-extrabold text-emerald-500 uppercase tracking-widest block mb-1">{calc.summary}</span>
              <span className="text-xl font-bold text-emerald-900 mb-1">{percentageResult.classGrade}</span>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">{percentageResult.descriptor}</p>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

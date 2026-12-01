import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, CheckCircle, Activity } from "lucide-react";
import { useI18n } from "../i18n";

export default function BmiCalculator() {
  const { calc } = useI18n();
  const [unitSystem, setUnitSystem] = useState<"metric" | "imperial">("metric");
  const [weight, setWeight] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [bmiResult, setBmiResult] = useState<{
    bmi: number;
    category: string;
    range: string;
    colorClass: string;
    idealWeightRange: string;
  } | null>(null);

  const calculateBmi = () => {
    let bmi = 0;
    let w = parseFloat(weight);

    if (isNaN(w) || w <= 0) return;

    if (unitSystem === "metric") {
      let h = parseFloat(heightCm) / 100; // to meters
      if (isNaN(h) || h <= 0) return;
      bmi = w / (h * h);
    } else {
      let ft = parseFloat(heightFt);
      let inch = parseFloat(heightIn);
      if (isNaN(ft)) ft = 0;
      if (isNaN(inch)) inch = 0;
      let totalInches = (ft * 12) + inch;
      if (totalInches <= 0) return;
      bmi = (w / (totalInches * totalInches)) * 703;
    }

    let category = "";
    let colorClass = "";
    let range = "";
    let idealWeightRange = "";

    if (bmi < 18.5) {
      category = calc.underweight;
      colorClass = "text-sky-600 bg-sky-50 border-sky-100";
      range = "< 18.5";
    } else if (bmi >= 18.5 && bmi < 25) {
      category = calc.normalWeight;
      colorClass = "text-emerald-700 bg-emerald-50 border-emerald-100";
      range = "18.5 - 24.9";
    } else if (bmi >= 25 && bmi < 30) {
      category = calc.overweight;
      colorClass = "text-amber-600 bg-amber-50 border-amber-100";
      range = "25.0 - 29.9";
    } else {
      category = calc.obese;
      colorClass = "text-rose-600 bg-rose-50 border-rose-100";
      range = ">= 30.0";
    }

    // Ideal Weight Calculations based on Devine formula or simple healthy BMI range (18.5 - 24.9)
    if (unitSystem === "metric") {
      const hMeters = parseFloat(heightCm) / 100;
      const minIdeal = (18.5 * hMeters * hMeters).toFixed(1);
      const maxIdeal = (24.9 * hMeters * hMeters).toFixed(1);
      idealWeightRange = `${minIdeal} kg - ${maxIdeal} kg`;
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      const totalInches = (ft * 12) + inch;
      const minIdeal = ((18.5 * totalInches * totalInches) / 703).toFixed(1);
      const maxIdeal = ((24.9 * totalInches * totalInches) / 703).toFixed(1);
      idealWeightRange = `${minIdeal} lbs - ${maxIdeal} lbs`;
    }

    setBmiResult({
      bmi: parseFloat(bmi.toFixed(1)),
      category,
      range,
      colorClass,
      idealWeightRange
    });
  };

  const handleClear = () => {
    setWeight("");
    setHeightCm("");
    setHeightFt("");
    setHeightIn("");
    setBmiResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-6 md:p-8" id="bmi-calculator-app">
      {/* Subtitle Under 20 words */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          Calculate your Body Mass Index (BMI) instantly using standard metric or US imperial models.
        </p>
      </div>

      {/* Choice Header tab */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex rounded-xl border border-slate-200 p-0.5 bg-slate-50">
          <button
            onClick={() => {
              setUnitSystem("metric");
              handleClear();
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              unitSystem === "metric" 
                ? "bg-indigo-600 text-white shadow" 
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {calc.metric}
          </button>
          <button
            onClick={() => {
              setUnitSystem("imperial");
              handleClear();
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              unitSystem === "imperial" 
                ? "bg-indigo-600 text-white shadow" 
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {calc.imperial}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* Input variables */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            {calc.inputs}
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {calc.weight} ({unitSystem === "metric" ? "kg" : "lbs"}):
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={unitSystem === "metric" ? "70" : "154"}
              className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-semibold"
            />
          </div>

          {unitSystem === "metric" ? (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {calc.height} (cm):
              </label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="175"
                className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-semibold"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {calc.height} (ft):
                </label>
                <input
                  type="number"
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  placeholder="5"
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-semibold text-center"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {calc.height} (in):
                </label>
                <input
                  type="number"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  placeholder="9"
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-semibold text-center"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-slate-200/50">
            <button
              onClick={handleClear}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 inline mr-1 text-rose-500" />
              <span>{calc.reset}</span>
            </button>
            <button
              onClick={calculateBmi}
              disabled={!weight}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Calculator className="w-4 h-4" />
              <span>{calc.calculate}</span>
            </button>
          </div>
        </div>

        {/* Dynamic Reference chart table */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3 flex items-center">
              <Activity className="w-3.5 h-3.5 mr-1" /> {calc.bmiCategory}
            </h3>
            
            <div className="text-xs space-y-2 border border-slate-200 bg-white p-3 rounded-xl">
              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold text-slate-700">{calc.details}</span>
                <span className="font-semibold text-slate-700">BMI</span>
              </div>
              <div className="flex justify-between text-sky-600 font-medium">
                <span>{calc.underweight}</span>
                <span>&lt; 18.5</span>
              </div>
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>{calc.normalWeight}</span>
                <span>18.5 – 24.9</span>
              </div>
              <div className="flex justify-between text-amber-600 font-medium">
                <span>{calc.overweight}</span>
                <span>25.0 – 29.9</span>
              </div>
              <div className="flex justify-between text-rose-600 font-bold">
                <span>{calc.obese}</span>
                <span>&ge; 30.0</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 font-medium italic mt-3">
            WHO BMI Standards
          </div>
        </div>
      </div>

      {/* Numerical Results Grid */}
      {bmiResult && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="bmi-calculator-results">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Color banner indicator */}
            <div className={`p-6 border rounded-2xl text-center flex flex-col justify-center items-center ${bmiResult.colorClass}`}>
              <span className="text-[11px] font-black tracking-widest uppercase block mb-1 opacity-70">
                {calc.bmiScore}
              </span>
              <span className="text-5xl font-black mb-2">{bmiResult.bmi}</span>
              <span className="text-base font-bold uppercase">{bmiResult.category}</span>
            </div>

            {/* General ideal ranges details */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-center text-slate-200 space-y-3 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">{calc.normalWeight}:</span>
                <span className="text-emerald-400 font-semibold">18.5 – 24.9</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{calc.healthyWeightRange}:</span>
                <span className="text-emerald-400 font-extrabold">{bmiResult.idealWeightRange}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{calc.bmiCategory}:</span>
                <span className="text-emerald-400 font-bold font-sans uppercase">{bmiResult.category}</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

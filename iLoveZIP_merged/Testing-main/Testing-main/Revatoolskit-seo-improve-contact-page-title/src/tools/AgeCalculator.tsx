import React, { useState } from "react";
import { Copy, Check, Trash2, Calculator, CheckCircle, CalendarDays } from "lucide-react";
import { useI18n } from "../i18n";

export default function AgeCalculator() {
  const { calc } = useI18n();
  const [birthdate, setBirthdate] = useState("");
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split("T")[0]);
  const [ageResult, setAgeResult] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
    totalWeeks: number;
    totalMonths: number;
    totalHours: number;
    nextBirthdayDays: number;
  } | null>(null);

  const calculateAge = () => {
    if (!birthdate) return;

    const birth = new Date(birthdate);
    const target = new Date(targetDate);

    if (birth > target) {
      alert("Birthdate cannot be in the future of the target date!");
      return;
    }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      // Get days in the previous month
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Cumulative stats
    const diffMs = target.getTime() - birth.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = (years * 12) + months;
    const totalHours = totalDays * 24;

    // Days until next birthday
    const nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < target) {
      nextBday.setFullYear(target.getFullYear() + 1);
    }
    const nextBdayDiff = nextBday.getTime() - target.getTime();
    const nextBirthdayDays = Math.ceil(nextBdayDiff / (1000 * 60 * 60 * 24));

    setAgeResult({
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths,
      totalHours,
      nextBirthdayDays: nextBirthdayDays === 365 || nextBirthdayDays === 366 ? 0 : nextBirthdayDays
    });
  };

  const handleClear = () => {
    setBirthdate("");
    setAgeResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-6 md:p-8" id="age-calculator-app">
      {/* Target Word Count for subtitle: Under 15-20 words */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          Calculate your exact age in years, months, and days with detailed cumulative timeframe breakdowns.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Date input section */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              {calc.birthDate}
            </label>
            <input
              type="date"
              value={birthdate}
              onChange={(e) => {
                setBirthdate(e.target.value);
                setAgeResult(null);
              }}
              className="w-full px-4 py-3 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              {calc.targetDate}
            </label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => {
                setTargetDate(e.target.value);
                setAgeResult(null);
              }}
              className="w-full px-4 py-3 text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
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
              onClick={calculateAge}
              disabled={!birthdate}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Calculator className="w-4 h-4" />
              <span>{calc.calculate}</span>
            </button>
          </div>
        </div>

        {/* Informational Guidelines Card */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3 flex items-center">
              <CalendarDays className="w-3.5 h-3.5 mr-1" /> {calc.details}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed space-y-2">
              {calc.timeTrackingInfo}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/55 p-4 space-y-2 mt-4">
            <span className="block text-xs font-bold text-slate-700">{calc.inputs}:</span>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${birthdate ? "bg-emerald-500" : "bg-amber-500"}`}></div>
              <span className="text-xs text-slate-600 font-medium">
                {birthdate ? birthdate : "—"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Numerical Age Output */}
      {ageResult && (
        <div className="mt-8 pt-8 border-t border-slate-100 animate-fadeIn" id="age-calculator-results">
          <div className="space-y-6">
            
            <div className="flex items-center space-x-2 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full py-1 px-4 self-start text-xs font-bold max-w-max">
              <CheckCircle className="w-4 h-4 mr-1 text-emerald-600" />
              <span>{calc.results}</span>
            </div>

            {/* Accent Highlight Big Screen Metric cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl text-center">
                <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-widest block">{calc.years}</span>
                <span className="text-3xl font-extrabold text-indigo-900">{ageResult.years}</span>
              </div>
              <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl text-center">
                <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-widest block">{calc.months}</span>
                <span className="text-3xl font-extrabold text-indigo-900">{ageResult.months}</span>
              </div>
              <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl text-center">
                <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-widest block font-sans">{calc.days}</span>
                <span className="text-3xl font-extrabold text-indigo-900">{ageResult.days}</span>
              </div>
            </div>

            {/* Minor Stats Area */}
            <div className="border border-slate-200 rounded-2xl bg-slate-900 p-5 divide-y divide-slate-800 font-mono">
              <div className="flex justify-between py-2 text-xs">
                <span className="text-slate-400 uppercase">{calc.totalMonths}:</span>
                <span className="text-emerald-400 font-bold">{ageResult.totalMonths}</span>
              </div>
              <div className="flex justify-between py-2 text-xs">
                <span className="text-slate-400 uppercase">{calc.totalWeeks}:</span>
                <span className="text-emerald-400 font-bold">{ageResult.totalWeeks}</span>
              </div>
              <div className="flex justify-between py-2 text-xs">
                <span className="text-slate-400 uppercase">{calc.totalDays}:</span>
                <span className="text-emerald-400 font-bold">{ageResult.totalDays}</span>
              </div>
              <div className="flex justify-between py-2 text-xs">
                <span className="text-slate-400 uppercase">{calc.totalHours}:</span>
                <span className="text-emerald-400 font-bold">{ageResult.totalHours}</span>
              </div>
              <div className="flex justify-between py-2 text-xs pt-3">
                <span className="text-slate-400 uppercase font-sans font-bold">{calc.nextBirthday}</span>
                <span className="text-amber-400 font-sans font-bold text-sm">
                  {ageResult.nextBirthdayDays === 0 ? calc.birthdayToday : `${ageResult.nextBirthdayDays} ${calc.days}`}
                </span>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

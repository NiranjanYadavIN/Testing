"use client";

import React, { useState, useMemo } from "react";
import { useTranslation } from "../i18n/context";
import { formatLocalDateInput, parseLocalDateInput, calendarDaysBetween } from "../lib/date-utils";
import { EXCHANGE_1031_TRANSLATIONS } from "../i18n/1031-exchange-translations";
import {
  Calculator,
  ShieldCheck,
  Calendar,
  Layers,
  Copy,
  Check,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Building,
  Scale,
  Clock,
  ArrowRight
} from "lucide-react";

interface USStateConfig {
  name: string;
  rate: number;
  noTax?: boolean;
  isCustom?: boolean;
}

const US_STATES: USStateConfig[] = [
  { name: "California (CA)", rate: 13.3 },
  { name: "New York (NY)", rate: 8.82 },
  { name: "New Jersey (NJ)", rate: 10.75 },
  { name: "Hawaii (HI)", rate: 7.25 },
  { name: "Washington (WA)", rate: 0.0, noTax: true },
  { name: "Massachusetts (MA)", rate: 5.0 },
  { name: "Illinois (IL)", rate: 4.95 },
  { name: "Pennsylvania (PA)", rate: 3.07 },
  { name: "Texas (TX)", rate: 0.0, noTax: true },
  { name: "Florida (FL)", rate: 0.0, noTax: true },
  { name: "Nevada (NV)", rate: 0.0, noTax: true },
  { name: "Tennessee (TN)", rate: 0.0, noTax: true },
  { name: "Custom", rate: 5.0, isCustom: true },
];

export default function Exchange1031Calculator() {
  const { lang } = useTranslation();
  const t = EXCHANGE_1031_TRANSLATIONS[lang] || EXCHANGE_1031_TRANSLATIONS.en;
  const isRtl = lang === "ar";

  // Active Tab
  const [activeTab, setActiveTab] = useState<"calc" | "boot" | "deadlines" | "comparison">("calc");

  // Relinquished Property Inputs
  const [originalPrice, setOriginalPrice] = useState<number>(500000);
  const [capitalImprovements, setCapitalImprovements] = useState<number>(60000);
  const [depreciationTaken, setDepreciationTaken] = useState<number>(140000);
  const [salePrice, setSalePrice] = useState<number>(950000);
  const [closingCosts, setClosingCosts] = useState<number>(55000);
  const [existingMortgage, setExistingMortgage] = useState<number>(320000);

  // Tax Rates
  const [fedCapGainRate, setFedCapGainRate] = useState<number>(20.0);
  const [deprecRecaptureRate, setDeprecRecaptureRate] = useState<number>(25.0);
  const [applyNiit, setApplyNiit] = useState<boolean>(false);
  const [selectedStateIdx, setSelectedStateIdx] = useState<number>(0);
  const [customStateRate, setCustomStateRate] = useState<number>(5.0);

  // Replacement Property Inputs
  const [replacementPrice, setReplacementPrice] = useState<number>(1200000);
  const [replacementMortgage, setReplacementMortgage] = useState<number>(625000);
  const [replacementCash, setReplacementCash] = useState<number>(575000);

  // Deadlines
  const [saleDate, setSaleDate] = useState<string>(() => formatLocalDateInput(new Date()));
  const [taxReturnDueDate, setTaxReturnDueDate] = useState<string>("");

  // UI helpers
  const [copied, setCopied] = useState<boolean>(false);

  // Current State Rate
  const stateTaxRate = useMemo(() => {
    if (selectedStateIdx === US_STATES.length - 1) {
      return customStateRate;
    }
    return US_STATES[selectedStateIdx]?.rate ?? 0;
  }, [selectedStateIdx, customStateRate]);

  // Relinquished Calculations
  const calculations = useMemo(() => {
    const orig = Math.max(0, originalPrice);
    const imp = Math.max(0, capitalImprovements);
    const dep = Math.max(0, depreciationTaken);
    const adjustedBasis = Math.max(0, orig + imp - dep);

    const gross = Math.max(0, salePrice);
    const closing = Math.max(0, closingCosts);
    const netSalesPrice = Math.max(0, gross - closing);

    const realizedGain = Math.max(0, netSalesPrice - adjustedBasis);
    const netCashProceeds = Math.max(0, netSalesPrice - existingMortgage);

    // Depreciation recapture portion vs capital gain
    const depreciationRecaptureGain = Math.min(dep, realizedGain);
    const longTermCapGain = Math.max(0, realizedGain - depreciationRecaptureGain);

    // Taxes without 1031
    const fedCapGainTax = longTermCapGain * (fedCapGainRate / 100);
    const deprecRecaptureTax = depreciationRecaptureGain * (deprecRecaptureRate / 100);
    const niitTaxAmount = applyNiit ? realizedGain * 0.038 : 0;
    const stateTaxAmount = realizedGain * (stateTaxRate / 100);
    const totalTaxWithout1031 = fedCapGainTax + deprecRecaptureTax + niitTaxAmount + stateTaxAmount;
    const effectiveTaxRate = realizedGain > 0 ? (totalTaxWithout1031 / realizedGain) * 100 : 0;

    // Boot & Replacement Analysis
    const repPrice = Math.max(0, replacementPrice);
    const repCash = Math.max(0, replacementCash);
    const repDebt = Math.max(0, replacementMortgage);

    // Cash Boot: cash pulled out of escrow
    const cashBoot = Math.max(0, netCashProceeds - repCash);

    // Mortgage Boot: debt relief not offset by new debt or new cash
    const cashSurplusInjected = Math.max(0, repCash - netCashProceeds);
    const debtRelief = Math.max(0, existingMortgage - repDebt);
    const netMortgageBoot = Math.max(0, debtRelief - cashSurplusInjected);

    // Total Boot
    const totalBoot = Math.min(realizedGain, cashBoot + netMortgageBoot);

    // Recognized vs Deferred Gain
    const recognizedGain = Math.min(realizedGain, totalBoot);
    const deferredGain = Math.max(0, realizedGain - recognizedGain);

    // Pro-rata or direct tax payable today
    const taxDueToday = realizedGain > 0 ? totalTaxWithout1031 * (recognizedGain / realizedGain) : 0;
    const totalTaxDeferred = Math.max(0, totalTaxWithout1031 - taxDueToday);

    // Replacement Property Tax Basis
    const newPropertyBasis = Math.max(0, repPrice - deferredGain);

    return {
      adjustedBasis,
      netSalesPrice,
      realizedGain,
      netCashProceeds,
      depreciationRecaptureGain,
      longTermCapGain,
      fedCapGainTax,
      deprecRecaptureTax,
      niitTaxAmount,
      stateTaxAmount,
      totalTaxWithout1031,
      effectiveTaxRate,
      cashBoot,
      netMortgageBoot,
      totalBoot,
      recognizedGain,
      deferredGain,
      taxDueToday,
      totalTaxDeferred,
      newPropertyBasis,
    };
  }, [
    originalPrice,
    capitalImprovements,
    depreciationTaken,
    salePrice,
    closingCosts,
    existingMortgage,
    fedCapGainRate,
    deprecRecaptureRate,
    applyNiit,
    stateTaxRate,
    replacementPrice,
    replacementCash,
    replacementMortgage,
  ]);

  // Deadline dates are calendar references. The controlling deadline may be earlier
  // if the tax return due date (including extensions) falls before day 180.
  const deadlines = useMemo(() => {
    const sale = parseLocalDateInput(saleDate);
    if (!sale) return { day45Formatted: 'Invalid date', day180Formatted: 'Invalid date', controllingDeadlineFormatted: 'Invalid date', deadlineSource: 'Enter a valid transfer date', daysLeft45: 0, daysLeft180: 0, daysLeftControlling: 0 };

    const day45 = new Date(sale);
    day45.setDate(day45.getDate() + 45);

    const day180 = new Date(sale);
    day180.setDate(day180.getDate() + 180);

    const returnDue = taxReturnDueDate ? parseLocalDateInput(taxReturnDueDate) : null;
    const controllingDeadline =
      returnDue && returnDue.getTime() < day180.getTime() ? returnDue : day180;
    const deadlineSource =
      returnDue && returnDue.getTime() < day180.getTime()
        ? "Tax-return due date (including extensions)"
        : "180-day reference date";

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const signedDaysFromToday = (target: Date) =>
      (target.getTime() >= today.getTime() ? 1 : -1) * calendarDaysBetween(today, target);
    const daysLeft45 = signedDaysFromToday(day45);
    const daysLeft180 = signedDaysFromToday(day180);
    const daysLeftControlling = signedDaysFromToday(controllingDeadline);

    const formatDate = (date: Date) => date.toLocaleDateString(undefined, {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    return {
      day45Formatted: formatDate(day45),
      day180Formatted: formatDate(day180),
      controllingDeadlineFormatted: formatDate(controllingDeadline),
      deadlineSource,
      daysLeft45,
      daysLeft180,
      daysLeftControlling,
    };
  }, [saleDate, taxReturnDueDate]);

  // Presets Handlers
  const handleApplyPreset = (type: "residential" | "commercial" | "highState") => {
    if (type === "residential") {
      setOriginalPrice(500000);
      setCapitalImprovements(50000);
      setDepreciationTaken(120000);
      setSalePrice(900000);
      setClosingCosts(50000);
      setExistingMortgage(300000);
      setSelectedStateIdx(0); // CA
      setReplacementPrice(1200000);
      setReplacementMortgage(650000);
      setReplacementCash(550000);
    } else if (type === "commercial") {
      setOriginalPrice(2000000);
      setCapitalImprovements(300000);
      setDepreciationTaken(600000);
      setSalePrice(4500000);
      setClosingCosts(250000);
      setExistingMortgage(1500000);
      setSelectedStateIdx(1); // NY
      setReplacementPrice(5000000);
      setReplacementMortgage(2250000);
      setReplacementCash(2750000);
    } else if (type === "highState") {
      setOriginalPrice(1200000);
      setCapitalImprovements(100000);
      setDepreciationTaken(350000);
      setSalePrice(2800000);
      setClosingCosts(150000);
      setExistingMortgage(800000);
      setSelectedStateIdx(0); // CA 13.3%
      setReplacementPrice(3200000);
      setReplacementMortgage(1350000);
      setReplacementCash(1850000);
    }
  };

  const handleReset = () => {
    setOriginalPrice(500000);
    setCapitalImprovements(60000);
    setDepreciationTaken(140000);
    setSalePrice(950000);
    setClosingCosts(55000);
    setExistingMortgage(320000);
    setFedCapGainRate(20.0);
    setDeprecRecaptureRate(25.0);
    setApplyNiit(true);
    setSelectedStateIdx(0);
    setCustomStateRate(5.0);
    setReplacementPrice(1200000);
    setReplacementMortgage(625000);
    setReplacementCash(575000);
  };

  const handleCopyReport = async () => {
    const reportText = `
=== 1031 EXCHANGE SUMMARY REPORT (IRC §1031) ===
Relinquished Property Sale Price: $${salePrice.toLocaleString()}
Net Sales Price: $${calculations.netSalesPrice.toLocaleString()}
Adjusted Basis: $${calculations.adjustedBasis.toLocaleString()}
Realized Capital Gain: $${calculations.realizedGain.toLocaleString()}
Net Cash Proceeds: $${calculations.netCashProceeds.toLocaleString()}

--- Tax Impact ---
Taxes Without 1031 Exchange: $${calculations.totalTaxWithout1031.toLocaleString(undefined, { maximumFractionDigits: 0 })}
- Federal Capital Gains (${fedCapGainRate}%): $${calculations.fedCapGainTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}
- Depreciation Recapture (25%): $${calculations.deprecRecaptureTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}
- NIIT (3.8%): $${calculations.niitTaxAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
- State Tax (${stateTaxRate}%): $${calculations.stateTaxAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}

--- 1031 Exchange Reinvestment ---
Replacement Target: $${replacementPrice.toLocaleString()}
Total Boot (Taxable Disqualification): $${calculations.totalBoot.toLocaleString()}
Estimated Tax on Recognized Gain: ${calculations.taxDueToday.toLocaleString(undefined, { maximumFractionDigits: 0 })}
ESTIMATED TAX DEFERRED: ${calculations.totalTaxDeferred.toLocaleString(undefined, { maximumFractionDigits: 0 })}
New Property Tax Basis: $${calculations.newPropertyBasis.toLocaleString(undefined, { maximumFractionDigits: 0 })}

--- IRS §1031 Deadlines (Sale Date: ${saleDate}) ---
45-Day Identification Deadline: ${deadlines.day45Formatted} (${deadlines.daysLeft45} days)
180-Day Reference Date (check earlier tax-return due date): ${deadlines.day180Formatted} (${deadlines.daysLeft180} days)
Generated via RevaTools Kit (https://revatoolskit.com/1031-exchange-calculator)
    `.trim();

    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className={`w-full max-w-7xl mx-auto px-4 py-8 space-y-8 ${isRtl ? "rtl text-right" : "ltr text-left"}`}>
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-800/40 rounded-2xl p-6 sm:p-8 shadow-xl text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Scale className="w-3.5 h-3.5" />
              {t.badgeLikeKind}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              {t.title}
            </h2>
            <p className="text-slate-300 max-w-3xl text-sm sm:text-base leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleCopyReport}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-medium text-sm transition-all shadow-lg shadow-emerald-900/40 active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-200" /> : <Copy className="w-4 h-4" />}
              {copied ? t.copied : t.copyReport}
            </button>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-medium text-sm transition-all border border-slate-700 active:scale-95"
            >
              <RotateCcw className="w-4 h-4" />
              {t.resetAll}
            </button>
          </div>
        </div>

        {/* Quick Presets */}
        <div className="mt-6 pt-6 border-t border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">
            {t.presetsTitle}
          </span>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <button
              onClick={() => handleApplyPreset("residential")}
              className="px-3.5 py-1.5 bg-slate-800/80 hover:bg-emerald-900/40 hover:border-emerald-500/50 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 transition-colors"
            >
              {t.presetResidential}
            </button>
            <button
              onClick={() => handleApplyPreset("commercial")}
              className="px-3.5 py-1.5 bg-slate-800/80 hover:bg-emerald-900/40 hover:border-emerald-500/50 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 transition-colors"
            >
              {t.presetCommercial}
            </button>
            <button
              onClick={() => handleApplyPreset("highState")}
              className="px-3.5 py-1.5 bg-slate-800/80 hover:bg-emerald-900/40 hover:border-emerald-500/50 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 transition-colors"
            >
              {t.presetHighState}
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-amber-900/40 bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-100">
        Educational estimate only, not tax or legal advice. 1031 eligibility, recognized gain, depreciation recapture and deadlines depend on your facts. Confirm the exchange with a qualified intermediary and tax professional.
      </div>

      {/* Primary KPI Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-emerald-500/40 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none" />
          <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider block mb-1">
            {t.totalTaxDeferred}
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
            {formatCurrency(calculations.totalTaxDeferred)}
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider block mb-1">
            {t.taxWithout1031}
          </span>
          <div className="text-2xl sm:text-3xl font-bold text-red-400">
            {formatCurrency(calculations.totalTaxWithout1031)}
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider block mb-1">
            {t.taxDueToday}
          </span>
          <div className={`text-2xl sm:text-3xl font-bold ${calculations.taxDueToday > 0 ? "text-amber-400" : "text-emerald-400"}`}>
            {formatCurrency(calculations.taxDueToday)}
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Rough pro-rata estimate. Actual tax on recognized gain depends on depreciation recapture, gain character and your tax situation.</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider block mb-1">
            {t.newPropertyBasis}
          </span>
          <div className="text-2xl sm:text-3xl font-bold text-indigo-300">
            {formatCurrency(calculations.newPropertyBasis)}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 space-x-2 sm:space-x-4 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab("calc")}
          className={`inline-flex items-center gap-2 px-4 py-3 font-semibold text-sm rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
            activeTab === "calc"
              ? "border-emerald-500 text-emerald-400 bg-slate-900/90"
              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
          }`}
        >
          <Calculator className="w-4 h-4" />
          {t.tabCalculator}
        </button>

        <button
          onClick={() => setActiveTab("boot")}
          className={`inline-flex items-center gap-2 px-4 py-3 font-semibold text-sm rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
            activeTab === "boot"
              ? "border-emerald-500 text-emerald-400 bg-slate-900/90"
              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
          }`}
        >
          <Layers className="w-4 h-4" />
          {t.tabBootBasis}
        </button>

        <button
          onClick={() => setActiveTab("deadlines")}
          className={`inline-flex items-center gap-2 px-4 py-3 font-semibold text-sm rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
            activeTab === "deadlines"
              ? "border-emerald-500 text-emerald-400 bg-slate-900/90"
              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
          }`}
        >
          <Calendar className="w-4 h-4" />
          {t.tabDeadlines}
        </button>

        <button
          onClick={() => setActiveTab("comparison")}
          className={`inline-flex items-center gap-2 px-4 py-3 font-semibold text-sm rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
            activeTab === "comparison"
              ? "border-emerald-500 text-emerald-400 bg-slate-900/90"
              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          {t.tabComparison}
        </button>
      </div>

      {/* TAB 1: 1031 CALCULATOR */}
      {activeTab === "calc" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Relinquished Section */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-md space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{t.relinquishedTitle}</h3>
                  <p className="text-xs text-slate-400">{t.relinquishedSubtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.originalPrice}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="5000"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.capitalImprovements}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1000"
                    value={capitalImprovements}
                    onChange={(e) => setCapitalImprovements(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.depreciationTaken}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1000"
                    value={depreciationTaken}
                    onChange={(e) => setDepreciationTaken(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.salePrice}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="10000"
                    value={salePrice}
                    onChange={(e) => setSalePrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.closingCosts}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1000"
                    value={closingCosts}
                    onChange={(e) => setClosingCosts(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.existingMortgage}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="5000"
                    value={existingMortgage}
                    onChange={(e) => setExistingMortgage(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>
              </div>

              {/* Calculated Relinquished Sub-bar */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div>
                  <span className="text-[11px] text-slate-400 block">{t.adjustedBasis}</span>
                  <span className="text-sm font-bold text-slate-200">{formatCurrency(calculations.adjustedBasis)}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">{t.netSalesPrice}</span>
                  <span className="text-sm font-bold text-slate-200">{formatCurrency(calculations.netSalesPrice)}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">{t.realizedGain}</span>
                  <span className="text-sm font-bold text-emerald-400">{formatCurrency(calculations.realizedGain)}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">{t.netCashProceeds}</span>
                  <span className="text-sm font-bold text-indigo-300">{formatCurrency(calculations.netCashProceeds)}</span>
                </div>
              </div>
            </div>

            {/* Tax Rates Configuration */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-md space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{t.taxRatesTitle}</h3>
                  <p className="text-xs text-slate-400">{t.taxRatesSubtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.fedCapGainRate} ({fedCapGainRate}%)
                  </label>
                  <select
                    value={fedCapGainRate}
                    onChange={(e) => setFedCapGainRate(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  >
                    <option value={15}>{t.fedStandard15}</option>
                    <option value={20}>{t.fedHigh20}</option>
                    <option value={0}>{t.fedZero}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.deprecRecaptureRate}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="40"
                    step="0.5"
                    value={deprecRecaptureRate}
                    onChange={(e) => setDeprecRecaptureRate(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.selectState}
                  </label>
                  <select
                    value={selectedStateIdx}
                    onChange={(e) => setSelectedStateIdx(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  >
                    {US_STATES.map((st, i) => (
                      <option key={st.name} value={i}>
                        {st.isCustom
                          ? t.customOther
                          : st.noTax
                          ? `${st.name} (${t.stateNoTax})`
                          : `${st.name} (${st.rate}%)`}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedStateIdx === US_STATES.length - 1 ? (
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {t.customRate} (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="0.1"
                      value={customStateRate}
                      onChange={(e) => setCustomStateRate(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {t.stateTaxRate}
                    </label>
                    <div className="w-full bg-slate-950/60 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-300 text-sm font-medium">
                      {stateTaxRate}%
                    </div>
                  </div>
                )}
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">State-rate presets are illustrative, not personalized state tax rates. Washington’s capital-gains tax exempts real-estate sales; confirm your state’s treatment before relying on this estimate.</p>

              {/* NIIT Checkbox */}
              <div className="pt-2">
                <label className="inline-flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyNiit}
                    onChange={(e) => setApplyNiit(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 bg-slate-950 border-slate-700 rounded focus:ring-emerald-500"
                  />
                  <span className="text-sm text-slate-200 font-medium">
                    {t.niitLabel}
                  </span>
                </label>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">The 3.8% Net Investment Income Tax depends on filing status and modified adjusted gross income thresholds. Leave this unchecked unless it applies to your tax situation.</p>
            </div>

            {/* Replacement Target Section */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-md space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{t.replacementTitle}</h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.replacementPrice}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="10000"
                    value={replacementPrice}
                    onChange={(e) => setReplacementPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.replacementCash}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="5000"
                    value={replacementCash}
                    onChange={(e) => setReplacementCash(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.replacementMortgage}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="5000"
                    value={replacementMortgage}
                    onChange={(e) => setReplacementMortgage(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Results Summary Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
                {t.summaryTitle}
              </h3>

              {/* Breakdown comparison bars */}
              <div className="space-y-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 space-y-2">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-slate-300">{t.totalGainRealized}</span>
                    <span className="text-white">{formatCurrency(calculations.realizedGain)}</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden flex">
                    <div
                      style={{
                        width: `${calculations.realizedGain > 0 ? (calculations.depreciationRecaptureGain / calculations.realizedGain) * 100 : 0}%`,
                      }}
                      className="bg-amber-500 h-full"
                      title="Recapture"
                    />
                    <div
                      style={{
                        width: `${calculations.realizedGain > 0 ? (calculations.longTermCapGain / calculations.realizedGain) * 100 : 0}%`,
                      }}
                      className="bg-emerald-500 h-full"
                      title="Cap Gain"
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 pt-1">
                    <span>{t.recapturePortion}: {formatCurrency(calculations.depreciationRecaptureGain)}</span>
                    <span>{t.capGainPortion}: {formatCurrency(calculations.longTermCapGain)}</span>
                  </div>
                </div>

                {/* Tax Breakdown Rows */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60 text-slate-300">
                    <span>{t.fedCapGainLabel} ({fedCapGainRate}%)</span>
                    <span className="font-medium text-slate-200">{formatCurrency(calculations.fedCapGainTax)}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60 text-slate-300">
                    <span>{t.recaptureLabel} ({deprecRecaptureRate}%)</span>
                    <span className="font-medium text-amber-300">{formatCurrency(calculations.deprecRecaptureTax)}</span>
                  </div>
                  {applyNiit && (
                    <div className="flex justify-between py-1.5 border-b border-slate-800/60 text-slate-300">
                      <span>{t.niitSurchargeLabel}</span>
                      <span className="font-medium text-slate-200">{formatCurrency(calculations.niitTaxAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60 text-slate-300">
                    <span>{t.stateCapGainLabel} ({stateTaxRate}%)</span>
                    <span className="font-medium text-slate-200">{formatCurrency(calculations.stateTaxAmount)}</span>
                  </div>
                  <div className="flex justify-between py-2 font-bold text-sm text-red-400 bg-red-950/20 px-3 rounded-lg border border-red-900/40">
                    <span>{t.taxWithout1031}</span>
                    <span>{formatCurrency(calculations.totalTaxWithout1031)}</span>
                  </div>
                </div>

                {/* 1031 Benefit Hero */}
                <div className="p-5 bg-gradient-to-br from-emerald-950/50 to-slate-900 rounded-xl border border-emerald-500/50 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                      {t.totalTaxDeferred}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/40">
                      IRC §1031
                    </span>
                  </div>
                  <div className="text-3xl font-extrabold text-emerald-400">
                    {formatCurrency(calculations.totalTaxDeferred)}
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-300 pt-2 border-t border-emerald-800/40">
                    <span>{t.taxDueToday}</span>
                    <span className="font-bold text-white">{formatCurrency(calculations.taxDueToday)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-300">
                    <span>{t.deferredGain}</span>
                    <span className="font-bold text-emerald-400">{formatCurrency(calculations.deferredGain)}</span>
                  </div>
                </div>

                {/* Replacement Basis Hero */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-300">
                    <span>{t.newPropertyBasis}</span>
                    <span className="font-bold text-indigo-300">{formatCurrency(calculations.newPropertyBasis)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer box */}
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl text-[11px] text-slate-400 leading-relaxed">
              <strong>{t.noticeIrs}</strong> {t.disclaimer}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BOOT & BASIS ANALYSIS */}
      {activeTab === "boot" && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-xl font-bold text-white">{t.bootExplanation}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t.bootDescDetailed}
              </p>
            </div>

            {/* Boot Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.cashBootTitle}</span>
                  <DollarSign className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-amber-400">
                  {formatCurrency(calculations.cashBoot)}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {t.cashBootDesc}
                </p>
              </div>

              <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.mortgageBootTitle}</span>
                  <Scale className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-amber-400">
                  {formatCurrency(calculations.netMortgageBoot)}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {t.mortgageBootDesc}
                </p>
              </div>

              <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.totalBoot}</span>
                  <AlertCircle className={`w-4 h-4 ${calculations.totalBoot > 0 ? "text-red-400" : "text-emerald-400"}`} />
                </div>
                <div className={`text-2xl font-bold ${calculations.totalBoot > 0 ? "text-red-400" : "text-emerald-400"}`}>
                  {formatCurrency(calculations.totalBoot)}
                </div>
              </div>
            </div>

            {/* Formula Walkthrough */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
              <h4 className="text-sm font-bold text-slate-200">{t.basisDerivationTitle}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block mb-1">{t.step1ReplacementPrice}</span>
                  <span className="text-base font-bold text-white">{formatCurrency(replacementPrice)}</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block mb-1">{t.step2LessDeferredGain}</span>
                  <span className="text-base font-bold text-emerald-400">- {formatCurrency(calculations.deferredGain)}</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg border border-indigo-900/60 bg-indigo-950/20">
                  <span className="text-indigo-300 block mb-1">{t.step3NewBasis}</span>
                  <span className="text-base font-bold text-indigo-200">= {formatCurrency(calculations.newPropertyBasis)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DEADLINES & TIMELINE */}
      {activeTab === "deadlines" && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-white">{t.deadlinesTitle}</h2>
                <p className="text-sm text-slate-300">{t.deadlinesSubtitle}</p>
                <p className="text-[11px] text-slate-400 mt-1">The actual replacement deadline is the earlier of 180 days after transfer or the tax-return due date, including extensions. Enter that due date to compare.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-300">{t.saleDateLabel}:</label>
                  <input type="date" value={saleDate} onChange={(e) => setSaleDate(e.target.value)} className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-300">Tax return due date (including extensions):</label>
                  <input type="date" value={taxReturnDueDate} onChange={(e) => setTaxReturnDueDate(e.target.value)} className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
              </div>
            </div>

            {/* Two Key Deadlines */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 45-day */}
              <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-amber-500/10 text-amber-300 border border-amber-500/30 rounded-full text-xs font-bold uppercase">
                    {t.stage1Identification}
                  </span>
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-white">{t.day45Deadline}</h3>
                <div className="text-2xl font-extrabold text-amber-400">
                  {deadlines.day45Formatted}
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className={`px-2.5 py-1 rounded-md ${
                    deadlines.daysLeft45 >= 0
                      ? "bg-amber-950/60 text-amber-200 border border-amber-800/50"
                      : "bg-red-950/60 text-red-200 border border-red-800/50"
                  }`}>
                    {deadlines.daysLeft45 >= 0
                      ? `${deadlines.daysLeft45} ${t.daysRemaining}`
                      : `${Math.abs(deadlines.daysLeft45)} ${t.daysAgo}`}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {t.day45Desc}
                </p>
              </div>

              {/* 180-day */}
              <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-bold uppercase">
                    {t.stage2Closing}
                  </span>
                  <Clock className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white">{t.day180Deadline}</h3>
                <div className="text-2xl font-extrabold text-emerald-400">
                  {deadlines.day180Formatted}
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className={`px-2.5 py-1 rounded-md ${
                    deadlines.daysLeft180 >= 0
                      ? "bg-emerald-950/60 text-emerald-200 border border-emerald-800/50"
                      : "bg-red-950/60 text-red-200 border border-red-800/50"
                  }`}>
                    {deadlines.daysLeft180 >= 0
                      ? `${deadlines.daysLeft180} ${t.daysRemaining}`
                      : `${Math.abs(deadlines.daysLeft180)} ${t.daysAgo}`}
                  </span>
                </div>
                <div className="rounded-lg bg-emerald-950/40 border border-emerald-900/50 p-3 space-y-1">
                  <p className="text-[11px] text-emerald-200 font-semibold">Estimated controlling deadline: {deadlines.controllingDeadlineFormatted}</p>
                  <p className="text-[10px] text-slate-400">{deadlines.deadlineSource} · {deadlines.daysLeftControlling >= 0 ? deadlines.daysLeftControlling + " days remaining" : Math.abs(deadlines.daysLeftControlling) + " days past"}</p>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {t.day180Desc} The 180-day date is a reference; the tax-return due date may shorten the deadline.
                </p>
              </div>
            </div>

            {/* Statutory Identification Rules */}
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h3 className="text-base font-bold text-white">{t.rulesTitle}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2">
                  <h4 className="text-sm font-semibold text-emerald-400">{t.rule3Props}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{t.rule3PropsDesc}</p>
                </div>
                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2">
                  <h4 className="text-sm font-semibold text-indigo-400">{t.rule200Percent}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{t.rule200PercentDesc}</p>
                </div>
                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2">
                  <h4 className="text-sm font-semibold text-amber-400">{t.rule95Percent}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{t.rule95PercentDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SIDE-BY-SIDE COMPARISON */}
      {activeTab === "comparison" && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-white">{t.comparisonTitle}</h2>
              <p className="text-sm text-slate-300">{t.comparisonSubtitle}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-4">{t.metricLabel}</th>
                    <th className="py-3 px-4 text-red-400 bg-red-950/20 rounded-t-lg">{t.traditionalSale}</th>
                    <th className="py-3 px-4 text-emerald-400 bg-emerald-950/30 rounded-t-lg">{t.full1031}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-200">
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-300">{t.grossSalesPrice}</td>
                    <td className="py-3.5 px-4 font-mono">{formatCurrency(salePrice)}</td>
                    <td className="py-3.5 px-4 font-mono text-emerald-300">{formatCurrency(salePrice)}</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-300">{t.sellingExpenses}</td>
                    <td className="py-3.5 px-4 font-mono text-red-400">-{formatCurrency(closingCosts)}</td>
                    <td className="py-3.5 px-4 font-mono text-red-400">-{formatCurrency(closingCosts)}</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-300">{t.existingMortgagePayoff}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-400">-{formatCurrency(existingMortgage)}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-400">-{formatCurrency(existingMortgage)}</td>
                  </tr>
                  <tr className="bg-slate-950/40">
                    <td className="py-3.5 px-4 font-semibold text-white">{t.grossCashBeforeTax}</td>
                    <td className="py-3.5 px-4 font-mono font-semibold">{formatCurrency(calculations.netCashProceeds)}</td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-emerald-300">{formatCurrency(calculations.netCashProceeds)}</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-bold text-red-300">{t.estimatedTaxesPaid}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-red-400 bg-red-950/30">
                      -{formatCurrency(calculations.totalTaxWithout1031)}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-400 bg-emerald-950/40">
                      {t.taxZeroDeferred}
                    </td>
                  </tr>
                  <tr className="bg-slate-950/80">
                    <td className="py-4 px-4 font-bold text-white">{t.wealthPreserved}</td>
                    <td className="py-4 px-4 font-mono font-extrabold text-slate-300 bg-red-950/20">
                      {formatCurrency(calculations.netCashProceeds - calculations.totalTaxWithout1031)}
                    </td>
                    <td className="py-4 px-4 font-mono font-extrabold text-emerald-400 bg-emerald-950/30">
                      {formatCurrency(calculations.netCashProceeds)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-300">{t.reinvestmentPower}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {formatCurrency((calculations.netCashProceeds - calculations.totalTaxWithout1031) * 4)}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">
                      {formatCurrency(calculations.netCashProceeds * 4)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-300">{t.tenYearGrowth}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {formatCurrency((calculations.netCashProceeds - calculations.totalTaxWithout1031) * Math.pow(1.06, 10))}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">
                      {formatCurrency(calculations.netCashProceeds * Math.pow(1.06, 10))}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Leverage Advantage callout */}
            <div className="p-5 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-indigo-950/60 border border-emerald-500/40 rounded-xl flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">{t.leverageAdvantageTitle}</span>
                <p className="text-sm text-slate-200">
                  {t.leverageAdvantageDesc}
                </p>
              </div>
              <ArrowRight className="w-6 h-6 text-emerald-400 flex-shrink-0 hidden sm:block" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

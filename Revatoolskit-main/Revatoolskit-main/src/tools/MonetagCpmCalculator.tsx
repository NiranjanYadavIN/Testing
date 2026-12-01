import React, { useState, useMemo } from "react";
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Eye, 
  Layers, 
  ArrowRight, 
  RefreshCw, 
  HelpCircle, 
  CheckCircle, 
  Info,
  Globe,
  Award,
  Link,
  Bell,
  Smartphone,
  Lightbulb,
  Check,
  Percent
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

type CalcMode = "earnings" | "ecpm" | "impressions";
type TrafficTier = "tier1" | "tier2" | "tier3" | "global";

interface FormatConfig {
  name: string;
  enabled: boolean;
  frequency: number; // Impressions per view/user
  cpm: number; // CPM rate
  icon: React.ReactNode;
  description: string;
}

export default function MonetagCpmCalculator() {
  const { calc, batch1Calc, batch10, t, batch15 } = useI18n();
  // Tabs: "calculator" | "forecaster" | "guide"
  const [activeTab, setActiveTab] = useState<"calculator" | "forecaster" | "guide">("calculator");

  // --- TAB 1: QUICK CALCULATOR STATES ---
  const [calcMode, setCalcMode] = useState<CalcMode>("earnings");
  
  // Quick inputs
  const [inputImpressions, setInputImpressions] = useState<number>(100000);
  const [inputEcpm, setInputEcpm] = useState<number>(3.50);
  const [inputEarnings, setInputEarnings] = useState<number>(350.00);

  // Quick calculations
  const quickResults = useMemo(() => {
    if (calcMode === "earnings") {
      const earnings = (inputImpressions * inputEcpm) / 1000;
      return {
        earnings: earnings,
        ecpm: inputEcpm,
        impressions: inputImpressions,
        formattedEarnings: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(earnings),
        formula: `Earnings = (${inputImpressions.toLocaleString()} Impressions × $${inputEcpm.toFixed(2)}) / 1,000`
      };
    } else if (calcMode === "ecpm") {
      const ecpm = inputImpressions > 0 ? (inputEarnings / inputImpressions) * 1000 : 0;
      return {
        earnings: inputEarnings,
        ecpm: ecpm,
        impressions: inputImpressions,
        formattedEcpm: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(ecpm),
        formula: `eCPM = ($${inputEarnings.toLocaleString()} Earnings / ${inputImpressions.toLocaleString()} Impressions) × 1,000`
      };
    } else {
      const impressions = inputEcpm > 0 ? Math.round((inputEarnings * 1000) / inputEcpm) : 0;
      return {
        earnings: inputEarnings,
        ecpm: inputEcpm,
        impressions: impressions,
        formattedImpressions: impressions.toLocaleString(),
        formula: `Impressions = ($${inputEarnings.toLocaleString()} Target Earnings × 1,000) / $${inputEcpm.toFixed(2)} eCPM`
      };
    }
  }, [calcMode, inputImpressions, inputEcpm, inputEarnings]);

  // --- TAB 2: TRAFFIC FORECASTER STATES ---
  const [dailyTraffic, setDailyTraffic] = useState<number>(25000);
  const [selectedTier, setSelectedTier] = useState<TrafficTier>("global");

  // Format states
  const [popunderEnabled, setPopunderEnabled] = useState<boolean>(true);
  const [popunderFreq, setPopunderFreq] = useState<number>(1.2);
  const [popunderCpm, setPopunderCpm] = useState<number>(2.50);

  const [pushEnabled, setPushEnabled] = useState<boolean>(true);
  const [pushFreq, setPushFreq] = useState<number>(2.0);
  const [pushCpm, setPushCpm] = useState<number>(1.10);

  const [ippEnabled, setIppEnabled] = useState<boolean>(true);
  const [ippFreq, setIppFreq] = useState<number>(1.5);
  const [ippCpm, setIppCpm] = useState<number>(1.40);

  const [vignetteEnabled, setVignetteEnabled] = useState<boolean>(false);
  const [vignetteFreq, setVignetteFreq] = useState<number>(1.0);
  const [vignetteCpm, setVignetteCpm] = useState<number>(1.80);

  const [smartlinkEnabled, setSmartlinkEnabled] = useState<boolean>(false);
  const [smartlinkFreq, setSmartlinkFreq] = useState<number>(0.5);
  const [smartlinkCpm, setSmartlinkCpm] = useState<number>(7.50);

  // Apply country tier presets
  const applyTierPreset = (tier: TrafficTier) => {
    setSelectedTier(tier);
    if (tier === "tier1") {
      setPopunderCpm(5.80);
      setPushCpm(2.90);
      setIppCpm(3.20);
      setVignetteCpm(4.10);
      setSmartlinkCpm(19.50);
    } else if (tier === "tier2") {
      setPopunderCpm(2.50);
      setPushCpm(1.20);
      setIppCpm(1.50);
      setVignetteCpm(1.90);
      setSmartlinkCpm(8.20);
    } else if (tier === "tier3") {
      setPopunderCpm(0.75);
      setPushCpm(0.35);
      setIppCpm(0.45);
      setVignetteCpm(0.55);
      setSmartlinkCpm(2.40);
    } else {
      // Global average
      setPopunderCpm(1.80);
      setPushCpm(0.85);
      setIppCpm(1.05);
      setVignetteCpm(1.25);
      setSmartlinkCpm(6.10);
    }
  };

  // Forecast projections
  const projections = useMemo(() => {
    // Calculated daily impressions per format
    const popImps = popunderEnabled ? dailyTraffic * popunderFreq : 0;
    const pushImps = pushEnabled ? dailyTraffic * pushFreq : 0;
    const ippImps = ippEnabled ? dailyTraffic * ippFreq : 0;
    const vigImps = vignetteEnabled ? dailyTraffic * vignetteFreq : 0;
    const smartImps = smartlinkEnabled ? dailyTraffic * smartlinkFreq : 0;
    
    const totalDailyImps = popImps + pushImps + ippImps + vigImps + smartImps;

    // Daily revenue calculation
    const popRev = (popImps * popunderCpm) / 1000;
    const pushRev = (pushImps * pushCpm) / 1000;
    const ippRev = (ippImps * ippCpm) / 1000;
    const vigRev = (vigImps * vignetteCpm) / 1000;
    const smartRev = (smartImps * smartlinkCpm) / 1000;

    const totalDailyRev = popRev + pushRev + ippRev + vigRev + smartRev;

    // Percentage split calculations
    const sumRev = totalDailyRev > 0 ? totalDailyRev : 1;
    const popPct = (popRev / sumRev) * 100;
    const pushPct = (pushRev / sumRev) * 100;
    const ippPct = (ippRev / sumRev) * 100;
    const vigPct = (vigRev / sumRev) * 100;
    const smartPct = (smartRev / sumRev) * 100;

    return {
      daily: {
        impressions: totalDailyImps,
        revenue: totalDailyRev,
        popImps, popRev, popPct,
        pushImps, pushRev, pushPct,
        ippImps, ippRev, ippPct,
        vigImps, vigRev, vigPct,
        smartImps, smartRev, smartPct,
      },
      weekly: {
        impressions: totalDailyImps * 7,
        revenue: totalDailyRev * 7,
        popRev: popRev * 7,
        pushRev: pushRev * 7,
        ippRev: ippRev * 7,
        vigRev: vigRev * 7,
        smartRev: smartRev * 7,
      },
      monthly: {
        impressions: totalDailyImps * 30,
        revenue: totalDailyRev * 30,
        popRev: popRev * 30,
        pushRev: pushRev * 30,
        ippRev: ippRev * 30,
        vigRev: vigRev * 30,
        smartRev: smartRev * 30,
      },
      yearly: {
        impressions: totalDailyImps * 365,
        revenue: totalDailyRev * 365,
        popRev: popRev * 365,
        pushRev: pushRev * 365,
        ippRev: ippRev * 365,
        vigRev: vigRev * 365,
        smartRev: smartRev * 365,
      }
    };
  }, [
    dailyTraffic,
    popunderEnabled, popunderFreq, popunderCpm,
    pushEnabled, pushFreq, pushCpm,
    ippEnabled, ippFreq, ippCpm,
    vignetteEnabled, vignetteFreq, vignetteCpm,
    smartlinkEnabled, smartlinkFreq, smartlinkCpm
  ]);

  return (
    <div className="w-full max-w-7xl mx-auto py-3 px-3 sm:py-6 sm:px-6 lg:px-8 space-y-4 sm:space-y-8" id="monetag-cpm-calc-container">
      {/* NAVIGATION TABS */}
      <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none whitespace-nowrap -mx-3 px-3 sm:mx-0 sm:px-0 flex-nowrap" id="monetag-navigation-tabs">
        <button
          onClick={() => setActiveTab("calculator")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
            activeTab === "calculator"
              ? "border-teal-600 text-teal-600"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="tab-btn-calculator"
        >
          <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch1Calc.solverMode}
        </button>
        <button
          onClick={() => setActiveTab("forecaster")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
            activeTab === "forecaster"
              ? "border-teal-600 text-teal-600"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="tab-btn-forecaster"
        >
          <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch1Calc.forecaster}
        </button>
        <button
          onClick={() => setActiveTab("guide")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
            activeTab === "guide"
              ? "border-teal-600 text-teal-600"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="tab-btn-guide"
        >
          <Lightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch1Calc.fbaGuideTips}
        </button>
      </div>

      {/* CONTENT BLOCKS */}
      <div className="grid grid-cols-1 gap-4 sm:gap-8" id="monetag-main-content-row">
        
        {/* --- TAB 1: QUICK SOLVER --- */}
        {activeTab === "calculator" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8" id="tab-calculator-view">
            {/* Input Panel */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-md p-4 sm:p-8 space-y-6" id="calculator-input-card">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-base sm:text-xl font-bold text-slate-900">{batch1Calc.solverMode}</h2>
                </div>
                
                <div className="flex rounded-lg p-1 bg-slate-100 w-full sm:w-auto overflow-x-auto scrollbar-none whitespace-nowrap" id="mode-selector-pill">
                  <button
                    onClick={() => setCalcMode("earnings")}
                    className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold rounded-md transition-all shrink-0 ${
                      calcMode === "earnings" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {batch1Calc.earnings}
                  </button>
                  <button
                    onClick={() => setCalcMode("ecpm")}
                    className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold rounded-md transition-all shrink-0 ${
                      calcMode === "ecpm" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {batch1Calc.ecpm}
                  </button>
                  <button
                    onClick={() => setCalcMode("impressions")}
                    className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold rounded-md transition-all shrink-0 ${
                      calcMode === "impressions" ? "bg-white text-teal-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {batch1Calc.impressions}
                  </button>
                </div>
              </div>

              <div className="space-y-5">
                {/* Condition: Solves Earnings (Inputs: Impressions, CPM) */}
                {calcMode !== "impressions" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <label htmlFor="monetag-quick-impressions-input" className="font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
                        <Eye className="w-4 h-4 text-teal-600" />
                        {batch1Calc.totalAdImpressions || "Ad Impressions"}
                      </label>
                      <span className="font-mono text-xs text-slate-500">
                        {inputImpressions.toLocaleString()} imps
                      </span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <input
                        id="monetag-quick-impressions-range"
                        aria-label={batch1Calc.totalAdImpressions || "Ad Impressions Slider"}
                        type="range"
                        min="1000"
                        max="2000000"
                        step="1000"
                        value={inputImpressions}
                        onChange={(e) => setInputImpressions(Number(e.target.value))}
                        className="w-full accent-teal-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                      />
                      <NumericInput
                        id="monetag-quick-impressions-input"
                        aria-label={batch1Calc.totalAdImpressions || "Ad Impressions"}
                        min={0}
                        value={inputImpressions}
                        onValueChange={setInputImpressions}
                        className="w-32 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}

                {/* Condition: Solves eCPM (Inputs: Impressions, Earnings) */}
                {calcMode !== "ecpm" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <label htmlFor="monetag-quick-ecpm-input" className="font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
                        <DollarSign className="w-4 h-4 text-teal-600" />
                        {batch1Calc.estEcpmUsd || "Estimated eCPM ($)"}
                      </label>
                      <span className="font-mono text-xs text-slate-500">
                        ${inputEcpm.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <input
                        id="monetag-quick-ecpm-range"
                        aria-label={batch1Calc.estEcpmUsd || "Estimated eCPM Slider"}
                        type="range"
                        min="0.10"
                        max="50.00"
                        step="0.10"
                        value={inputEcpm}
                        onChange={(e) => setInputEcpm(Number(e.target.value))}
                        className="w-full accent-teal-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                      />
                      <NumericInput
                        id="monetag-quick-ecpm-input"
                        aria-label={batch1Calc.estEcpmUsd || "Estimated eCPM"}
                        min={0}
                        step="0.01"
                        value={inputEcpm}
                        onValueChange={setInputEcpm}
                        className="w-32 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}

                {/* Condition: Solves Impressions (Inputs: CPM, Earnings) */}
                {calcMode !== "earnings" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <label htmlFor="monetag-quick-earnings-input" className="font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
                        <DollarSign className="w-4 h-4 text-teal-600" />
                        {batch1Calc.targetActualRevenue || "Target Earnings ($)"}
                      </label>
                      <span className="font-mono text-xs text-slate-500">
                        ${inputEarnings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <input
                        id="monetag-quick-earnings-range"
                        aria-label={batch1Calc.targetActualRevenue || "Target Earnings Slider"}
                        type="range"
                        min="5"
                        max="50000"
                        step="5"
                        value={inputEarnings}
                        onChange={(e) => setInputEarnings(Number(e.target.value))}
                        className="w-full accent-teal-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                      />
                      <NumericInput
                        id="monetag-quick-earnings-input"
                        aria-label={batch1Calc.targetActualRevenue || "Target Earnings"}
                        min={0}
                        step="1"
                        value={inputEarnings}
                        onValueChange={setInputEarnings}
                        className="w-32 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-teal-600 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <h3 className="text-xs font-semibold text-slate-800">{batch10.formulaUsed}</h3>
                  <p className="text-xs font-mono text-teal-700 leading-relaxed break-words">
                    {quickResults.formula}
                  </p>
                </div>
              </div>
            </div>

            {/* Results Sidebar */}
            <div className="bg-slate-950 rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden" id="calculator-results-card">
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl"></div>
              
              <div className="relative z-10 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-300">{batch10.calculatorOutput}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{batch1Calc.realtimeYieldCalc || "Real-time dynamic yield calculations"}</p>
                </div>

                <div className="space-y-4 py-4 border-y border-slate-800">
                  {calcMode === "earnings" ? (
                    <div>
                      <span className="text-xs text-slate-400 uppercase tracking-wider block">{batch10.calculatedRevenue}</span>
                      <span className="text-4xl sm:text-5xl font-black font-mono text-teal-400 mt-1 block">
                        {quickResults.formattedEarnings}
                      </span>
                    </div>
                  ) : calcMode === "ecpm" ? (
                    <div>
                      <span className="text-xs text-slate-400 uppercase tracking-wider block">{batch10.solvedEcpmRate}</span>
                      <span className="text-4xl sm:text-5xl font-black font-mono text-teal-400 mt-1 block">
                        {quickResults.formattedEcpm}
                      </span>
                    </div>
                  ) : (
                    <div>
                      <span className="text-xs text-slate-400 uppercase tracking-wider block">{batch10.requiredImpressions}</span>
                      <span className="text-4xl sm:text-5xl font-black font-mono text-teal-400 mt-1 block">
                        {quickResults.formattedImpressions}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 pt-4 text-xs">
                    <div>
                      <span className="text-slate-400 block">{batch10.totalImpressions}</span>
                      <span className="font-mono font-semibold text-slate-200 mt-0.5 block">
                        {quickResults.impressions.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">{batch10.effectiveEcpm}</span>
                      <span className="font-mono font-semibold text-slate-200 mt-0.5 block">
                        ${quickResults.ecpm.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-6 space-y-3">
                <div className="flex items-center gap-2 text-xs text-teal-300/90 font-medium">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  100% Client-side high fidelity calculations
                </div>
                <button
                  onClick={() => {
                    setInputImpressions(100000);
                    setInputEcpm(3.50);
                    setInputEarnings(350.00);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-slate-100 py-2.5 rounded-xl text-xs font-semibold border border-slate-700/50 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {calc.reset || "Reset Calculations"}
                </button>
              </div>
            </div>
          </div>
        )}


        {/* --- TAB 2: MULTI-FORMAT TRAFFIC FORECASTER --- */}
        {activeTab === "forecaster" && (
          <div className="space-y-8" id="tab-forecaster-view">
            
            {/* Upper grid: Presets & Primary Controller */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left 2 Cols: Sliders for settings */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{batch1Calc.activeTrafficParams || "1. Adjust Your Daily Website Traffic"}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{batch1Calc.configureDauEngagement || "Define your daily page views or active visitors (DAU)."}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <label htmlFor="monetag-daily-traffic-input" className="font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
                      <Globe className="w-4 h-4 text-teal-600" />
                      {batch1Calc.dailyVisitors || "Daily Page Views / Visitors"}
                    </label>
                    <span className="font-mono text-sm font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
                      {dailyTraffic.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex gap-4 items-center">
                    <input
                      id="monetag-daily-traffic-range"
                      aria-label="Daily Page Views or Visitors Slider"
                      type="range"
                      min="1000"
                      max="1000000"
                      step="5000"
                      value={dailyTraffic}
                      onChange={(e) => setDailyTraffic(Number(e.target.value))}
                      className="w-full accent-teal-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                    />
                    <NumericInput
                      id="monetag-daily-traffic-input"
                      aria-label="Daily Page Views or Visitors"
                      min={1}
                      value={dailyTraffic}
                      onValueChange={setDailyTraffic}
                      className="w-28 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-5 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{batch10.countryTrafficTiers}</h4>
                      <p className="text-xs text-slate-500 mt-0.5 font-sans">CPM rates vary significantly by traffic location.</p>
                    </div>

                    <div className="flex flex-wrap gap-2" id="tier-preset-selectors">
                      {(["tier1", "tier2", "tier3", "global"] as TrafficTier[]).map((t) => (
                        <button
                          key={t}
                          onClick={() => applyTierPreset(t)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                            selectedTier === t
                              ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                              : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {t === "tier1" && (batch1Calc.tier1HighYield || "Tier 1 (US, CA, UK)")}
                          {t === "tier2" && (batch1Calc.tier2MidYield || "Tier 2 (EU, JP, BR)")}
                          {t === "tier3" && (batch1Calc.tier3Volume || "Tier 3 (IN, ID, VN, ZA)")}
                          {t === "global" && (batch1Calc.globalAverage || "Global / Mixed")}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Col: Overall Dynamic Quick Metrics */}
              <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl"></div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{batch10.totalMonthlyProjection}</h4>
                    <span className="text-4xl sm:text-5xl font-black font-mono text-teal-400 mt-1 block">
                      {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.monthly.revenue)}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm border-t border-slate-800/80 pt-4">
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-400 text-xs">{batch10.dailyProjection}</span>
                      <span className="text-slate-200 font-semibold">
                        {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.daily.revenue)}
                      </span>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-400 text-xs">{batch10.weeklyProjection}</span>
                      <span className="text-slate-200 font-semibold">
                        {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.weekly.revenue)}
                      </span>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-400 text-xs">{batch10.annualProjection}</span>
                      <span className="text-teal-300 font-bold">
                        {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.yearly.revenue)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-850 pt-4 mt-6">
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">{batch10.totalProjectedImpressions}</span>
                  <span className="font-mono text-slate-200 text-sm font-semibold mt-1 block">
                    {projections.monthly.impressions.toLocaleString()} monthly imps
                  </span>
                </div>
              </div>
            </div>

            {/* Middle Grid: Format-by-Format detailed configuration */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{batch15.configureAdPlacements}</h3>
                <p className="text-xs text-slate-500 mt-0.5">Toggle and optimize frequency parameters and custom CPM rates for each ad format.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6" id="monetag-formats-grid">
                
                {/* 1. Popunder */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  popunderEnabled ? "border-teal-500 bg-teal-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                        <Layers className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800">{batch10.popunder}</span>
                    </div>
                    <input
                      type="checkbox"
                      aria-label={batch10.popunder || "Popunder Ads"}
                      checked={popunderEnabled}
                      onChange={(e) => setPopunderEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-teal-600 rounded cursor-pointer"
                    />
                  </div>
                  
                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Impressions/User</label>
                      <NumericInput
                        aria-label="Popunder Impressions per User"
                        min={0}
                        step="0.1"
                        disabled={!popunderEnabled}
                        value={popunderFreq}
                        onValueChange={setPopunderFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        aria-label="Popunder eCPM Rate in Dollars"
                        min={0}
                        step="0.01"
                        disabled={!popunderEnabled}
                        value={popunderCpm}
                        onValueChange={setPopunderCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Push Notifications */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  pushEnabled ? "border-teal-500 bg-teal-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
                        <Bell className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800">{batch10.classicPush}</span>
                    </div>
                    <input
                      type="checkbox"
                      aria-label={batch10.classicPush || "Push Notifications"}
                      checked={pushEnabled}
                      onChange={(e) => setPushEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-teal-600 rounded cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Impressions/User</label>
                      <NumericInput
                        aria-label="Push Notifications Impressions per User"
                        min={0}
                        step="0.1"
                        disabled={!pushEnabled}
                        value={pushFreq}
                        onValueChange={setPushFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        aria-label="Push Notifications eCPM Rate in Dollars"
                        min={0}
                        step="0.01"
                        disabled={!pushEnabled}
                        value={pushCpm}
                        onValueChange={setPushCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. In-Page Push (IPP) */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  ippEnabled ? "border-teal-500 bg-teal-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800">{batch10.inPagePush}</span>
                    </div>
                    <input
                      type="checkbox"
                      aria-label={batch10.inPagePush || "In-Page Push"}
                      checked={ippEnabled}
                      onChange={(e) => setIppEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-teal-600 rounded cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Impressions/User</label>
                      <NumericInput
                        aria-label="In-Page Push Impressions per User"
                        min={0}
                        step="0.1"
                        disabled={!ippEnabled}
                        value={ippFreq}
                        onValueChange={setIppFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        aria-label="In-Page Push eCPM Rate in Dollars"
                        min={0}
                        step="0.01"
                        disabled={!ippEnabled}
                        value={ippCpm}
                        onValueChange={setIppCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                {/* 4. Vignette Banner */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  vignetteEnabled ? "border-teal-500 bg-teal-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                        <Award className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800">{batch10.vignette}</span>
                    </div>
                    <input
                      type="checkbox"
                      aria-label={batch10.vignette || "Vignette Banner"}
                      checked={vignetteEnabled}
                      onChange={(e) => setVignetteEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-teal-600 rounded cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Impressions/User</label>
                      <NumericInput
                        aria-label="Vignette Banner Impressions per User"
                        min={0}
                        step="0.1"
                        disabled={!vignetteEnabled}
                        value={vignetteFreq}
                        onValueChange={setVignetteFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        aria-label="Vignette Banner eCPM Rate in Dollars"
                        min={0}
                        step="0.01"
                        disabled={!vignetteEnabled}
                        value={vignetteCpm}
                        onValueChange={setVignetteCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                {/* 5. Smartlink */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  smartlinkEnabled ? "border-teal-500 bg-teal-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                        <Link className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800">{batch10.smartlink}</span>
                    </div>
                    <input
                      type="checkbox"
                      aria-label={batch10.smartlink || "Smartlink"}
                      checked={smartlinkEnabled}
                      onChange={(e) => setSmartlinkEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-teal-600 rounded cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Clicks/User</label>
                      <NumericInput
                        aria-label="Smartlink Clicks per User"
                        min={0}
                        step="0.1"
                        disabled={!smartlinkEnabled}
                        value={smartlinkFreq}
                        onValueChange={setSmartlinkFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        aria-label="Smartlink eCPM Rate in Dollars"
                        min={0}
                        step="0.01"
                        disabled={!smartlinkEnabled}
                        value={smartlinkCpm}
                        onValueChange={setSmartlinkCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom Section: Stack Bar Visualizer & Complete Forecast Table */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Stack-Bar Visualizer (Contribution chart) */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Percent className="w-5 h-5 text-teal-600" />
                    Revenue Contribution Share
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Visual breakdown of earnings contribution across active ad formats.
                  </p>
                </div>

                {projections.daily.revenue > 0 ? (
                  <div className="space-y-5 my-auto">
                    {/* The horizontal bar chart */}
                    <div className="w-full h-8 bg-slate-100 rounded-lg overflow-hidden flex shadow-inner">
                      {popunderEnabled && projections.daily.popRev > 0 && (
                        <div 
                          className="h-full bg-indigo-500 transition-all duration-300 relative group"
                          style={{ width: `${projections.daily.popPct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.popPct > 12 && `${projections.daily.popPct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                      {pushEnabled && projections.daily.pushRev > 0 && (
                        <div 
                          className="h-full bg-teal-500 transition-all duration-300 relative group"
                          style={{ width: `${projections.daily.pushPct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.pushPct > 12 && `${projections.daily.pushPct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                      {ippEnabled && projections.daily.ippRev > 0 && (
                        <div 
                          className="h-full bg-blue-500 transition-all duration-300 relative group"
                          style={{ width: `${projections.daily.ippPct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.ippPct > 12 && `${projections.daily.ippPct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                      {vignetteEnabled && projections.daily.vigRev > 0 && (
                        <div 
                          className="h-full bg-amber-500 transition-all duration-300 relative group"
                          style={{ width: `${projections.daily.vigPct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.vigPct > 12 && `${projections.daily.vigPct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                      {smartlinkEnabled && projections.daily.smartRev > 0 && (
                        <div 
                          className="h-full bg-rose-500 transition-all duration-300 relative group"
                          style={{ width: `${projections.daily.smartPct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.smartPct > 12 && `${projections.daily.smartPct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Legends with detail indicators */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      {popunderEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-indigo-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">{batch10.popunder} ({projections.daily.popPct.toFixed(0)}%)</span>
                        </div>
                      )}
                      {pushEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-teal-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">{batch10.classicPush} ({projections.daily.pushPct.toFixed(0)}%)</span>
                        </div>
                      )}
                      {ippEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-blue-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">{batch10.inPagePush} ({projections.daily.ippPct.toFixed(0)}%)</span>
                        </div>
                      )}
                      {vignetteEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-amber-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">{batch10.vignette} ({projections.daily.vigPct.toFixed(0)}%)</span>
                        </div>
                      )}
                      {smartlinkEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-rose-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">{batch10.smartlink} ({projections.daily.smartPct.toFixed(0)}%)</span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center text-slate-400 text-sm">
                    <Info className="w-8 h-8 text-slate-300 mb-2" />
                    No ad formats active. Enable formats above to view contribution breakdown.
                  </div>
                )}

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs text-slate-500 leading-normal flex gap-2">
                  <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{batch15.smartlinksProTip}</span>
                </div>
              </div>

              {/* Complete Forecast Table */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-base font-bold text-slate-900">{batch15.revenueProjectionForecasts}</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Complete temporal breakdown across daily, weekly, monthly, and yearly durations.
                  </p>
                </div>

                <div className="overflow-x-auto border border-slate-150 rounded-xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-150 text-xs font-bold text-slate-700 uppercase tracking-wider">
                        <th className="py-3 px-4">{batch10.period}</th>
                        <th className="py-3 px-4">{batch10.projectedImpressions}</th>
                        <th className="py-3 px-4 text-right">Projected Earnings ($)</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-slate-100 font-mono text-slate-700">
                      <tr>
                        <td className="py-3.5 px-4 font-sans font-semibold text-slate-800">{batch10.dailyForecast}</td>
                        <td className="py-3.5 px-4">{projections.daily.impressions.toLocaleString()}</td>
                        <td className="py-3.5 px-4 text-right font-bold text-emerald-600">
                          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.daily.revenue)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-sans font-semibold text-slate-800">{batch10.weeklyForecast}</td>
                        <td className="py-3.5 px-4">{projections.weekly.impressions.toLocaleString()}</td>
                        <td className="py-3.5 px-4 text-right font-bold text-emerald-600">
                          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.weekly.revenue)}
                        </td>
                      </tr>
                      <tr className="bg-teal-50/20">
                        <td className="py-3.5 px-4 font-sans font-bold text-teal-800">{batch10.monthlyForecast}</td>
                        <td className="py-3.5 px-4 text-teal-800 font-semibold">{projections.monthly.impressions.toLocaleString()}</td>
                        <td className="py-3.5 px-4 text-right font-black text-teal-700">
                          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.monthly.revenue)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-sans font-semibold text-slate-800">{batch10.yearlyForecast}</td>
                        <td className="py-3.5 px-4">{projections.yearly.impressions.toLocaleString()}</td>
                        <td className="py-3.5 px-4 text-right font-bold text-emerald-600">
                          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.yearly.revenue)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* --- TAB 3: OPTIMIZATION GUIDE --- */}
        {activeTab === "guide" && (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-8 space-y-6" id="tab-guide-view">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-yellow-500" />
                Monetag CPM Optimization Guide
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Implement proven publisher techniques to maximize ad viewability and CPM yields.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="border border-slate-150 rounded-xl p-5 space-y-3 shadow-sm bg-slate-50/40">
                <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                  01
                </div>
                <h3 className="font-bold text-slate-800">Implement "Multi-Tag" Layout</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Instead of manually setting up individual ad tags, utilize Monetag's Smart Multi-Tag. It automatically rotates Popunder, Vignettes, and In-Page Push notifications dynamically depending on page layout, increasing your overall CTR and cumulative yields without cluttering the screen.
                </p>
              </div>

              <div className="border border-slate-150 rounded-xl p-5 space-y-3 shadow-sm bg-slate-50/40">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  02
                </div>
                <h3 className="font-bold text-slate-800">{batch15.bypassIosLimitsWithIpp}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Standard web-push alerts require browser notification opt-in, which fails completely on iOS devices and has low subscription rates on Chrome. Make sure to enable <strong>In-Page Push (IPP)</strong>—it appears as a native modal on all iOS browsers without needing opt-in permissions.
                </p>
              </div>

              <div className="border border-slate-150 rounded-xl p-5 space-y-3 shadow-sm bg-slate-50/40">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  03
                </div>
                <h3 className="font-bold text-slate-800">{batch15.geographicTargetingOptimization}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {batch15.tier3TargetingDesc}
                </p>
              </div>

            </div>

            <div className="bg-indigo-50/40 rounded-xl border border-indigo-100 p-5 mt-6 flex flex-col sm:flex-row gap-4">
              <div className="p-3 bg-indigo-500 text-white rounded-lg self-start">
                <Info className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-indigo-900 text-sm">A Note on Search Engine Visibility (SEO) vs. Ad Density</h3>
                <p className="text-indigo-800 text-xs leading-relaxed">
                  Popunder ads are highly profitable but can trigger alert signals on SEO health tests if placed excessively. Monetag allows you to set **frequency caps** (e.g. 1 popunder per user per 12 or 24 hours). We recommend using high frequency on direct/social traffic, and low/capped frequency on organic search landing pages to maintain excellent user signals.
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

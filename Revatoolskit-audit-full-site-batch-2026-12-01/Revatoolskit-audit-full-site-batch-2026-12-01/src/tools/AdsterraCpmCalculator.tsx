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
  Percent,
  Play,
  FileText
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

type CalcMode = "earnings" | "ecpm" | "impressions";
type TrafficTier = "tier1" | "tier2" | "tier3" | "global";

export default function AdsterraCpmCalculator() {
  const { calc, batch1Calc, batch10 } = useI18n();
  // Tabs: "calculator" | "forecaster" | "guide"
  const [activeTab, setActiveTab] = useState<"calculator" | "forecaster" | "guide">("calculator");

  // --- TAB 1: QUICK CALCULATOR STATES ---
  const [calcMode, setCalcMode] = useState<CalcMode>("earnings");
  
  // Quick inputs
  const [inputImpressions, setInputImpressions] = useState<number>(100000);
  const [inputEcpm, setInputEcpm] = useState<number>(4.20);
  const [inputEarnings, setInputEarnings] = useState<number>(420.00);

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
  const [dailyTraffic, setDailyTraffic] = useState<number>(30000);
  const [selectedTier, setSelectedTier] = useState<TrafficTier>("global");

  // Format states: Popunder, Social Bar, Direct Link, Native Banner, VAST Video
  const [popunderEnabled, setPopunderEnabled] = useState<boolean>(true);
  const [popunderFreq, setPopunderFreq] = useState<number>(1.5);
  const [popunderCpm, setPopunderCpm] = useState<number>(3.20);

  const [socialBarEnabled, setSocialBarEnabled] = useState<boolean>(true);
  const [socialBarFreq, setSocialBarFreq] = useState<number>(2.5);
  const [socialBarCpm, setSocialBarCpm] = useState<number>(1.80);

  const [directLinkEnabled, setDirectLinkEnabled] = useState<boolean>(true);
  const [directLinkFreq, setDirectLinkFreq] = useState<number>(0.8);
  const [directLinkCpm, setDirectLinkCpm] = useState<number>(8.50);

  const [nativeBannerEnabled, setNativeBannerEnabled] = useState<boolean>(false);
  const [nativeBannerFreq, setNativeBannerFreq] = useState<number>(3.0);
  const [nativeBannerCpm, setNativeBannerCpm] = useState<number>(0.45);

  const [vastVideoEnabled, setVastVideoEnabled] = useState<boolean>(false);
  const [vastVideoFreq, setVastVideoFreq] = useState<number>(0.5);
  const [vastVideoCpm, setVastVideoCpm] = useState<number>(4.00);

  // Apply country tier presets
  const applyTierPreset = (tier: TrafficTier) => {
    setSelectedTier(tier);
    if (tier === "tier1") {
      setPopunderCpm(7.50);
      setSocialBarCpm(3.80);
      setDirectLinkCpm(18.20);
      setNativeBannerCpm(0.95);
      setVastVideoCpm(8.50);
    } else if (tier === "tier2") {
      setPopunderCpm(3.20);
      setSocialBarCpm(1.80);
      setDirectLinkCpm(8.50);
      setNativeBannerCpm(0.45);
      setVastVideoCpm(4.00);
    } else if (tier === "tier3") {
      setPopunderCpm(0.95);
      setSocialBarCpm(0.55);
      setDirectLinkCpm(2.80);
      setNativeBannerCpm(0.15);
      setVastVideoCpm(1.20);
    } else {
      // Global average
      setPopunderCpm(2.50);
      setSocialBarCpm(1.40);
      setDirectLinkCpm(6.20);
      setNativeBannerCpm(0.35);
      setVastVideoCpm(2.80);
    }
  };

  // Forecast projections
  const projections = useMemo(() => {
    // Calculated daily impressions per format
    const popImps = popunderEnabled ? dailyTraffic * popunderFreq : 0;
    const socialImps = socialBarEnabled ? dailyTraffic * socialBarFreq : 0;
    const directImps = directLinkEnabled ? dailyTraffic * directLinkFreq : 0;
    const nativeImps = nativeBannerEnabled ? dailyTraffic * nativeBannerFreq : 0;
    const videoImps = vastVideoEnabled ? dailyTraffic * vastVideoFreq : 0;
    
    const totalDailyImps = popImps + socialImps + directImps + nativeImps + videoImps;

    // Daily revenue calculation
    const popRev = (popImps * popunderCpm) / 1000;
    const socialRev = (socialImps * socialBarCpm) / 1000;
    const directRev = (directImps * directLinkCpm) / 1000;
    const nativeRev = (nativeImps * nativeBannerCpm) / 1000;
    const videoRev = (videoImps * vastVideoCpm) / 1000;

    const totalDailyRev = popRev + socialRev + directRev + nativeRev + videoRev;

    // Percentage split calculations
    const sumRev = totalDailyRev > 0 ? totalDailyRev : 1;
    const popPct = (popRev / sumRev) * 100;
    const socialPct = (socialRev / sumRev) * 100;
    const directPct = (directRev / sumRev) * 100;
    const nativePct = (nativeRev / sumRev) * 100;
    const videoPct = (videoRev / sumRev) * 100;

    return {
      daily: {
        impressions: totalDailyImps,
        revenue: totalDailyRev,
        popImps, popRev, popPct,
        socialImps, socialRev, socialPct,
        directImps, directRev, directPct,
        nativeImps, nativeRev, nativePct,
        videoImps, videoRev, videoPct,
      },
      weekly: {
        impressions: totalDailyImps * 7,
        revenue: totalDailyRev * 7,
        popRev: popRev * 7,
        socialRev: socialRev * 7,
        directRev: directRev * 7,
        nativeRev: nativeRev * 7,
        videoRev: videoRev * 7,
      },
      monthly: {
        impressions: totalDailyImps * 30,
        revenue: totalDailyRev * 30,
        popRev: popRev * 30,
        socialRev: socialRev * 30,
        directRev: directRev * 30,
        nativeRev: nativeRev * 30,
        videoRev: videoRev * 30,
      },
      yearly: {
        impressions: totalDailyImps * 365,
        revenue: totalDailyRev * 365,
        popRev: popRev * 365,
        socialRev: socialRev * 365,
        directRev: directRev * 365,
        nativeRev: nativeRev * 365,
        videoRev: videoRev * 365,
      }
    };
  }, [
    dailyTraffic,
    popunderEnabled, popunderFreq, popunderCpm,
    socialBarEnabled, socialBarFreq, socialBarCpm,
    directLinkEnabled, directLinkFreq, directLinkCpm,
    nativeBannerEnabled, nativeBannerFreq, nativeBannerCpm,
    vastVideoEnabled, vastVideoFreq, vastVideoCpm
  ]);

  return (
    <div className="w-full max-w-7xl mx-auto py-3 px-3 sm:py-6 sm:px-6 lg:px-8 space-y-4 sm:space-y-8" id="adsterra-cpm-calc-container">
      {/* NAVIGATION TABS */}
      <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none whitespace-nowrap -mx-3 px-3 sm:mx-0 sm:px-0 flex-nowrap" id="adsterra-navigation-tabs">
        <button
          onClick={() => setActiveTab("calculator")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
            activeTab === "calculator"
              ? "border-orange-500 text-orange-600"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="adsterra-tab-btn-calculator"
        >
          <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch1Calc.solverMode || "Quick CPM Solver"}
        </button>
        <button
          onClick={() => setActiveTab("forecaster")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
            activeTab === "forecaster"
              ? "border-orange-500 text-orange-600"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="adsterra-tab-btn-forecaster"
        >
          <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch1Calc.forecaster || "Multi-Format Revenue Forecaster"}
        </button>
        <button
          onClick={() => setActiveTab("guide")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
            activeTab === "guide"
              ? "border-orange-500 text-orange-600"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="adsterra-tab-btn-guide"
        >
          <Lightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch1Calc.benchmarks || "CPM Optimization Guide"}
        </button>
      </div>

      {/* CONTENT BLOCKS */}
      <div className="grid grid-cols-1 gap-4 sm:gap-8" id="adsterra-main-content-row">
        
        {/* --- TAB 1: QUICK SOLVER --- */}
        {activeTab === "calculator" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8" id="adsterra-calculator-view">
            {/* Input Panel */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-md p-4 sm:p-8 space-y-6" id="adsterra-input-card">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-base sm:text-xl font-bold text-slate-900">{batch10.solverMode}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{batch1Calc.selectWhatToCalculate || "Select what value you want to solve for."}</p>
                </div>
                
                <div className="flex rounded-lg p-1 bg-slate-100 w-full sm:w-auto overflow-x-auto scrollbar-none whitespace-nowrap" id="adsterra-mode-selector-pill">
                  <button
                    onClick={() => setCalcMode("earnings")}
                    className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold rounded-md transition-all shrink-0 ${
                      calcMode === "earnings" ? "bg-white text-orange-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {batch1Calc.adEarnings || "Solve Earnings"}
                  </button>
                  <button
                    onClick={() => setCalcMode("ecpm")}
                    className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold rounded-md transition-all shrink-0 ${
                      calcMode === "ecpm" ? "bg-white text-orange-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {batch1Calc.effectiveCpm || "Solve eCPM"}
                  </button>
                  <button
                    onClick={() => setCalcMode("impressions")}
                    className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold rounded-md transition-all shrink-0 ${
                      calcMode === "impressions" ? "bg-white text-orange-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {batch1Calc.totalAdImpressions || "Solve Impressions"}
                  </button>
                </div>
              </div>

              <div className="space-y-5">
                {/* Condition: Solves Earnings (Inputs: Impressions, CPM) */}
                {calcMode !== "impressions" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <label className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-orange-600" />
                        {calc.impressions}
                      </label>
                      <span className="font-mono text-xs text-slate-500">
                        {inputImpressions.toLocaleString()} imps
                      </span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <input
                        type="range"
                        min="1000"
                        max="2000000"
                        step="1000"
                        value={inputImpressions}
                        onChange={(e) => setInputImpressions(Number(e.target.value))}
                        className="w-full accent-orange-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                      />
                      <NumericInput
                        min={0}
                        value={inputImpressions}
                        onValueChange={setInputImpressions}
                        className="w-32 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}

                {/* Condition: Solves eCPM (Inputs: Impressions, Earnings) */}
                {calcMode !== "ecpm" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <label className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <DollarSign className="w-4 h-4 text-orange-600" />
                        {calc.cpmRate} ($)
                      </label>
                      <span className="font-mono text-xs text-slate-500">
                        ${inputEcpm.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <input
                        type="range"
                        min="0.10"
                        max="50.00"
                        step="0.10"
                        value={inputEcpm}
                        onChange={(e) => setInputEcpm(Number(e.target.value))}
                        className="w-full accent-orange-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                      />
                      <NumericInput
                        min={0}
                        step="0.01"
                        value={inputEcpm}
                        onValueChange={setInputEcpm}
                        className="w-32 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}

                {/* Condition: Solves Impressions (Inputs: CPM, Earnings) */}
                {calcMode !== "earnings" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <label className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <DollarSign className="w-4 h-4 text-orange-600" />
                        {calc.estimatedEarnings} ($)
                      </label>
                      <span className="font-mono text-xs text-slate-500">
                        ${inputEarnings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <input
                        type="range"
                        min="5"
                        max="50000"
                        step="5"
                        value={inputEarnings}
                        onChange={(e) => setInputEarnings(Number(e.target.value))}
                        className="w-full accent-orange-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                      />
                      <NumericInput
                        min={0}
                        step="1"
                        value={inputEarnings}
                        onValueChange={setInputEarnings}
                        className="w-32 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-orange-600 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-slate-800">{batch10.formulaUsed}</h4>
                  <p className="text-xs font-mono text-orange-700 leading-relaxed break-words">
                    {quickResults.formula}
                  </p>
                </div>
              </div>
            </div>

            {/* Results Sidebar */}
            <div className="bg-slate-950 rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden" id="adsterra-results-card">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-2xl"></div>
              
              <div className="relative z-10 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-300">{batch1Calc.calculatorOutput || calc.summary}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{batch1Calc.realtimeYieldCalc || "Real-time dynamic yield calculations"}</p>
                </div>

                <div className="space-y-4 py-4 border-y border-slate-800">
                  {calcMode === "earnings" ? (
                    <div>
                      <span className="text-xs text-slate-400 uppercase tracking-wider block">{batch1Calc.totalEstimatedRevenue || calc.totalDailyRevenue}</span>
                      <span className="text-4xl sm:text-5xl font-black font-mono text-orange-400 mt-1 block">
                        {quickResults.formattedEarnings}
                      </span>
                    </div>
                  ) : calcMode === "ecpm" ? (
                    <div>
                      <span className="text-xs text-slate-400 uppercase tracking-wider block">{batch1Calc.resolvedEcpmRate || `${calc.cpmRate} Rate`}</span>
                      <span className="text-4xl sm:text-5xl font-black font-mono text-orange-400 mt-1 block">
                        {quickResults.formattedEcpm}
                      </span>
                    </div>
                  ) : (
                    <div>
                      <span className="text-xs text-slate-400 uppercase tracking-wider block">{batch1Calc.requiredImpressions || calc.impressions}</span>
                      <span className="text-4xl sm:text-5xl font-black font-mono text-orange-400 mt-1 block">
                        {quickResults.formattedImpressions}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 pt-4 text-xs">
                    <div>
                      <span className="text-slate-400 block">{batch1Calc.impressions || calc.impressions}</span>
                      <span className="font-mono font-semibold text-slate-200 mt-0.5 block">
                        {quickResults.impressions.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">{batch1Calc.ecpm || calc.cpmRate}</span>
                      <span className="font-mono font-semibold text-slate-200 mt-0.5 block">
                        ${quickResults.ecpm.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-6 space-y-3">
                <div className="flex items-center gap-2 text-xs text-orange-300/90 font-medium">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  100% Client-side accurate calculations
                </div>
                <button
                  onClick={() => {
                    setInputImpressions(100000);
                    setInputEcpm(4.20);
                    setInputEarnings(420.00);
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
          <div className="space-y-8" id="adsterra-forecaster-view">
            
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
                    <label className="font-semibold text-slate-700 flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-orange-600" />
                      {batch1Calc.dailyVisitors || "Daily Page Views / Visitors"}
                    </label>
                    <span className="font-mono text-sm font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
                      {dailyTraffic.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex gap-4 items-center">
                    <input
                      type="range"
                      min="1000"
                      max="1000000"
                      step="5000"
                      value={dailyTraffic}
                      onChange={(e) => setDailyTraffic(Number(e.target.value))}
                      className="w-full accent-orange-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                    />
                    <NumericInput
                      min={1}
                      value={dailyTraffic}
                      onValueChange={setDailyTraffic}
                      className="w-28 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-5 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{batch10.countryTrafficTiers}</h4>
                      <p className="text-xs text-slate-500 mt-0.5 font-sans">CPM rates vary significantly by traffic location.</p>
                    </div>

                    <div className="flex flex-wrap gap-2" id="adsterra-tier-presets">
                      {(["tier1", "tier2", "tier3", "global"] as TrafficTier[]).map((t) => (
                        <button
                          key={t}
                          onClick={() => applyTierPreset(t)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                            selectedTier === t
                              ? "bg-orange-600 text-white border-orange-600 shadow-sm"
                              : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {t === "tier1" && (batch1Calc.tier1HighYield || "Tier 1 (US, CA, UK)")}
                          {t === "tier2" && (batch1Calc.tier2MidYield || "Tier 2 (EU, JP, BR)")}
                          {t === "tier3" && (batch1Calc.tier3Volume || "Tier 3 (IN, ID, VN, PK)")}
                          {t === "global" && (batch1Calc.globalAverage || "Global / Mixed")}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Col: Overall Dynamic Quick Metrics */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-2xl"></div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{batch10.totalMonthlyProjection}</h4>
                    <span className="text-4xl sm:text-5xl font-black font-mono text-orange-400 mt-1 block">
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
                      <span className="text-orange-300 font-bold">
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
                <h3 className="text-xl font-bold text-slate-900">2. Configure Adsterra Ad Placements</h3>
                <p className="text-xs text-slate-500 mt-0.5">Toggle and optimize frequency parameters and custom CPM rates for each ad format.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6" id="adsterra-formats-grid">
                
                {/* 1. Popunder */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  popunderEnabled ? "border-orange-500 bg-orange-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                        <Layers className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800 font-sans">{batch10.popunder}</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={popunderEnabled}
                      onChange={(e) => setPopunderEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-orange-600 rounded cursor-pointer"
                    />
                  </div>
                  
                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Impressions/User</label>
                      <NumericInput
                        min={0}
                        step="0.1"
                        disabled={!popunderEnabled}
                        value={popunderFreq}
                        onValueChange={setPopunderFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        min={0}
                        step="0.01"
                        disabled={!popunderEnabled}
                        value={popunderCpm}
                        onValueChange={setPopunderCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Social Bar */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  socialBarEnabled ? "border-orange-500 bg-orange-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800 font-sans">{batch10.socialBar}</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={socialBarEnabled}
                      onChange={(e) => setSocialBarEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-orange-600 rounded cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Impressions/User</label>
                      <NumericInput
                        min={0}
                        step="0.1"
                        disabled={!socialBarEnabled}
                        value={socialBarFreq}
                        onValueChange={setSocialBarFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        min={0}
                        step="0.01"
                        disabled={!socialBarEnabled}
                        value={socialBarCpm}
                        onValueChange={setSocialBarCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Direct Link */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  directLinkEnabled ? "border-orange-500 bg-orange-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                        <Link className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800 font-sans">{batch10.directLink}</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={directLinkEnabled}
                      onChange={(e) => setDirectLinkEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-orange-600 rounded cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Clicks/User/Day</label>
                      <NumericInput
                        min={0}
                        step="0.1"
                        disabled={!directLinkEnabled}
                        value={directLinkFreq}
                        onValueChange={setDirectLinkFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        min={0}
                        step="0.01"
                        disabled={!directLinkEnabled}
                        value={directLinkCpm}
                        onValueChange={setDirectLinkCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                {/* 4. Native Banner */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  nativeBannerEnabled ? "border-orange-500 bg-orange-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
                        <Award className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800 font-sans">{batch10.nativeBanner}</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={nativeBannerEnabled}
                      onChange={(e) => setNativeBannerEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-orange-600 rounded cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Impressions/User</label>
                      <NumericInput
                        min={0}
                        step="0.1"
                        disabled={!nativeBannerEnabled}
                        value={nativeBannerFreq}
                        onValueChange={setNativeBannerFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        min={0}
                        step="0.01"
                        disabled={!nativeBannerEnabled}
                        value={nativeBannerCpm}
                        onValueChange={setNativeBannerCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                {/* 5. VAST Video */}
                <div className={`border rounded-xl p-4 space-y-4 transition-all duration-200 ${
                  vastVideoEnabled ? "border-orange-500 bg-orange-50/10 shadow-sm" : "border-slate-200 bg-slate-50/40 opacity-70"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                        <Play className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-sm text-slate-800 font-sans">{batch10.vastVideo}</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={vastVideoEnabled}
                      onChange={(e) => setVastVideoEnabled(e.target.checked)}
                      className="w-4.5 h-4.5 accent-orange-600 rounded cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">Impressions/User</label>
                      <NumericInput
                        min={0}
                        step="0.1"
                        disabled={!vastVideoEnabled}
                        value={vastVideoFreq}
                        onValueChange={setVastVideoFreq}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-500 uppercase font-semibold">eCPM Rate ($)</label>
                      <NumericInput
                        min={0}
                        step="0.01"
                        disabled={!vastVideoEnabled}
                        value={vastVideoCpm}
                        onValueChange={setVastVideoCpm}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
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
                    <Percent className="w-5 h-5 text-orange-600" />
                    Revenue Contribution Share
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Visual breakdown of which format yields the largest percentage of revenue.
                  </p>
                </div>

                {projections.daily.revenue > 0 ? (
                  <div className="space-y-5 my-auto">
                    {/* The horizontal bar chart */}
                    <div className="w-full h-8 bg-slate-100 rounded-lg overflow-hidden flex shadow-inner">
                      {popunderEnabled && projections.daily.popRev > 0 && (
                        <div 
                          className="h-full bg-orange-500 transition-all duration-300 relative"
                          style={{ width: `${projections.daily.popPct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.popPct > 12 && `${projections.daily.popPct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                      {socialBarEnabled && projections.daily.socialRev > 0 && (
                        <div 
                          className="h-full bg-blue-500 transition-all duration-300 relative"
                          style={{ width: `${projections.daily.socialPct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.socialPct > 12 && `${projections.daily.socialPct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                      {directLinkEnabled && projections.daily.directRev > 0 && (
                        <div 
                          className="h-full bg-rose-500 transition-all duration-300 relative"
                          style={{ width: `${projections.daily.directPct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.directPct > 12 && `${projections.daily.directPct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                      {nativeBannerEnabled && projections.daily.nativeRev > 0 && (
                        <div 
                          className="h-full bg-teal-500 transition-all duration-300 relative"
                          style={{ width: `${projections.daily.nativePct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.nativePct > 12 && `${projections.daily.nativePct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                      {vastVideoEnabled && projections.daily.videoRev > 0 && (
                        <div 
                          className="h-full bg-indigo-500 transition-all duration-300 relative"
                          style={{ width: `${projections.daily.videoPct}%` }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden whitespace-nowrap">
                            {projections.daily.videoPct > 12 && `${projections.daily.videoPct.toFixed(0)}%`}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Legends with detail indicators */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      {popunderEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-orange-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">Popunder ({projections.daily.popPct.toFixed(0)}%)</span>
                        </div>
                      )}
                      {socialBarEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-blue-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">Social Bar ({projections.daily.socialPct.toFixed(0)}%)</span>
                        </div>
                      )}
                      {directLinkEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-rose-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">Direct Link ({projections.daily.directPct.toFixed(0)}%)</span>
                        </div>
                      )}
                      {nativeBannerEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-teal-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">Native Banner ({projections.daily.nativePct.toFixed(0)}%)</span>
                        </div>
                      )}
                      {vastVideoEnabled && (
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-indigo-500 rounded-sm shrink-0"></span>
                          <span className="text-slate-600">VAST Video ({projections.daily.videoPct.toFixed(0)}%)</span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center text-slate-400 text-sm">
                    <Info className="w-8 h-8 text-slate-300 mb-2" />
                    No active formats configured to display shares.
                  </div>
                )}
              </div>

              {/* Projections breakdown table */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-orange-600" />
                    {batch1Calc.fullEarningsForecast || "Forecast Projections Table"}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Complete summary of projected metrics by daily, weekly, monthly, and yearly cycles.
                  </p>
                </div>

                <div className="overflow-x-auto border border-slate-150 rounded-xl">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-150">
                        <th className="py-3 px-4 font-bold text-slate-700">{batch10.timeInterval}</th>
                        <th className="py-3 px-4 font-bold text-slate-700 text-right">{batch10.projectedImpressions}</th>
                        <th className="py-3 px-4 font-bold text-slate-700 text-right">{batch1Calc.totalEstimatedRevenue || "Estimated Revenue (USD)"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-4 font-medium text-slate-900">{batch10.dailyForecast}</td>
                        <td className="py-3.5 px-4 text-right font-mono text-slate-600">
                          {projections.daily.impressions.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-800">
                          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.daily.revenue)}
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-4 font-medium text-slate-900">{batch10.weeklyForecast}</td>
                        <td className="py-3.5 px-4 text-right font-mono text-slate-600">
                          {projections.weekly.impressions.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-800">
                          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.weekly.revenue)}
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-4 font-medium text-slate-900 bg-orange-50/20">{batch10.monthlyForecast}</td>
                        <td className="py-3.5 px-4 text-right font-mono text-slate-600 bg-orange-50/20">
                          {projections.monthly.impressions.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-black text-orange-600 bg-orange-50/20">
                          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(projections.monthly.revenue)}
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-4 font-medium text-slate-900">{batch10.yearlyForecast}</td>
                        <td className="py-3.5 px-4 text-right font-mono text-slate-600">
                          {projections.yearly.impressions.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-green-600">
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


        {/* --- TAB 3: CPM OPTIMIZATION GUIDE --- */}
        {activeTab === "guide" && (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-8 space-y-8" id="adsterra-guide-view">
            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-900">{batch10.adsterraOptManual}</h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-4xl">
                Adsterra is globally renowned for its rapid payment cycles, multi-vertical monetization coverage, and highly engaging formats. Use this handbook to scale your daily CPMs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="border border-slate-150 rounded-2xl p-6 space-y-4">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-xl w-fit">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{batch10.powerOfSocialBar}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Adsterra's signature format, the **Social Bar**, is a highly interactive, custom-styled widget that replicates device push notifications, dynamic chats, or interactive game-like polls directly inside the browser. It secures click-through rates up to 10-20x higher than standard banners, driving massive eCPMs for mobile-heavy traffic.
                </p>
              </div>

              <div className="border border-slate-150 rounded-2xl p-6 space-y-4">
                <div className="p-3 bg-rose-50 text-rose-600 rounded-xl w-fit">
                  <Link className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{batch10.optimizingDirectLinks}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct Links allow publishers to link directly to ad-bidding landing pages. Direct links are excellent for forum posts, CTA button clicks, or text links. Ensure you place direct links inside elements with clear user intent to maintain high advertiser conversion rates, which are key to sustaining double-digit eCPMs.
                </p>
              </div>

              <div className="border border-slate-150 rounded-2xl p-6 space-y-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{batch10.intelligentFreqCaps}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  To maximize earnings without inducing high bounce rates, set strict frequency caps in your publisher portal. Limiting popunder triggers to 1 per user every 8 to 12 hours ensures you maintain high quality bids and keep organic Google search traffic ranking high.
                </p>
              </div>

              <div className="border border-slate-150 rounded-2xl p-6 space-y-4">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl w-fit">
                  <Globe className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{batch10.mediationWaterfall}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Traffic from Tier 1 regions (US, CA, UK) yields peak payouts for desktop popunder traffic. If your traffic is mostly Tier 3 (IN, PK, ID), focus heavily on the Social Bar and Direct Link formats, which remain extremely competitive even on low-cost android devices and mobile networks.
                </p>
              </div>

            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-start gap-4">
              <Lightbulb className="w-8 h-8 text-orange-600 mt-1 shrink-0" />
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-900">Adsterra Anti-AdBlock Bypassing</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Nearly 35% of global users rely on ad-block extensions. Adsterra provides anti-adblock solutions in the form of custom encrypted integration codes. Ensure you deploy their specific anti-adblock script tag variations to immediately unlock up to 30% more daily page impressions.
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

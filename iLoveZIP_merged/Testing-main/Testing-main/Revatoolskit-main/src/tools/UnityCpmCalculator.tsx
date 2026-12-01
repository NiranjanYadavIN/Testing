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
  Smartphone,
  Award,
  Video,
  Monitor,
  Lightbulb,
  Check
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

type CalcMode = "earnings" | "ecpm" | "impressions";

export default function UnityCpmCalculator() {
  const { calc, batch1Calc, batch10, t } = useI18n();
  // Tabs: "calculator" | "forecaster" | "guide"
  const [activeTab, setActiveTab] = useState<"calculator" | "forecaster" | "guide">("calculator");

  // --- TAB 1: QUICK CALCULATOR STATES ---
  const [calcMode, setCalcMode] = useState<CalcMode>("earnings");
  
  // Quick inputs
  const [inputImpressions, setInputImpressions] = useState<number>(50000);
  const [inputEcpm, setInputEcpm] = useState<number>(8.50);
  const [inputEarnings, setInputEarnings] = useState<number>(425.00);

  // Quick calculations
  const quickResults = useMemo(() => {
    if (calcMode === "earnings") {
      // Earnings = (Impressions * eCPM) / 1000
      const earnings = (inputImpressions * inputEcpm) / 1000;
      return {
        earnings: earnings,
        ecpm: inputEcpm,
        impressions: inputImpressions,
        formattedEarnings: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(earnings),
        formula: `Earnings = (${inputImpressions.toLocaleString()} Impressions × $${inputEcpm.toFixed(2)}) / 1,000`
      };
    } else if (calcMode === "ecpm") {
      // eCPM = (Earnings / Impressions) * 1000
      const ecpm = inputImpressions > 0 ? (inputEarnings / inputImpressions) * 1000 : 0;
      return {
        earnings: inputEarnings,
        ecpm: ecpm,
        impressions: inputImpressions,
        formattedEcpm: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(ecpm),
        formula: `eCPM = ($${inputEarnings.toLocaleString()} Earnings / ${inputImpressions.toLocaleString()} Impressions) × 1,000`
      };
    } else {
      // Impressions = (Earnings * 1000) / eCPM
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


  // --- TAB 2: FORECASTER STATES ---
  const [dau, setDau] = useState<number>(20000);
  
  // Format stats: [Views per user per day, estimated eCPM]
  const [rewardedViews, setRewardedViews] = useState<number>(1.5);
  const [rewardedEcpm, setRewardedEcpm] = useState<number>(12.00);

  const [interstitialViews, setInterstitialViews] = useState<number>(2.5);
  const [interstitialEcpm, setInterstitialEcpm] = useState<number>(7.50);

  const [bannerViews, setBannerViews] = useState<number>(5.0);
  const [bannerEcpm, setBannerEcpm] = useState<number>(0.80);

  // Projections
  const projections = useMemo(() => {
    // Daily Impressions
    const dailyRewardedImps = dau * rewardedViews;
    const dailyInterstitialImps = dau * interstitialViews;
    const dailyBannerImps = dau * bannerViews;
    const totalDailyImps = dailyRewardedImps + dailyInterstitialImps + dailyBannerImps;

    // Daily Revenue = (Imps * eCPM) / 1000
    const dailyRewardedRev = (dailyRewardedImps * rewardedEcpm) / 1000;
    const dailyInterstitialRev = (dailyInterstitialImps * interstitialEcpm) / 1000;
    const dailyBannerRev = (dailyBannerImps * bannerEcpm) / 1000;
    const totalDailyRev = dailyRewardedRev + dailyInterstitialRev + dailyBannerRev;

    // Percentages
    const grandTotalRev = totalDailyRev > 0 ? totalDailyRev : 1;
    const rewardedPct = (dailyRewardedRev / grandTotalRev) * 100;
    const interstitialPct = (dailyInterstitialRev / grandTotalRev) * 100;
    const bannerPct = (dailyBannerRev / grandTotalRev) * 100;

    return {
      daily: {
        impressions: totalDailyImps,
        rewardedImps: dailyRewardedImps,
        interstitialImps: dailyInterstitialImps,
        bannerImps: dailyBannerImps,
        rewardedRev: dailyRewardedRev,
        interstitialRev: dailyInterstitialRev,
        bannerRev: dailyBannerRev,
        revenue: totalDailyRev
      },
      weekly: {
        impressions: totalDailyImps * 7,
        revenue: totalDailyRev * 7,
        rewardedRev: dailyRewardedRev * 7,
        interstitialRev: dailyInterstitialRev * 7,
        bannerRev: dailyBannerRev * 7,
      },
      monthly: {
        impressions: totalDailyImps * 30,
        revenue: totalDailyRev * 30,
        rewardedRev: dailyRewardedRev * 30,
        interstitialRev: dailyInterstitialRev * 30,
        bannerRev: dailyBannerRev * 30,
      },
      yearly: {
        impressions: totalDailyImps * 365,
        revenue: totalDailyRev * 365,
        rewardedRev: dailyRewardedRev * 365,
        interstitialRev: dailyInterstitialRev * 365,
        bannerRev: dailyBannerRev * 365,
      },
      shares: {
        rewarded: rewardedPct,
        interstitial: interstitialPct,
        banner: bannerPct
      }
    };
  }, [dau, rewardedViews, rewardedEcpm, interstitialViews, interstitialEcpm, bannerViews, bannerEcpm]);

  // Quick reset functions
  const handleResetQuickCalc = () => {
    setInputImpressions(50000);
    setInputEcpm(8.50);
    setInputEarnings(425.00);
  };

  const handleResetForecaster = () => {
    setDau(20000);
    setRewardedViews(1.5);
    setRewardedEcpm(12.00);
    setInterstitialViews(2.5);
    setInterstitialEcpm(7.50);
    setBannerViews(5.0);
    setBannerEcpm(0.80);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(val);
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-3 px-3 sm:py-6 sm:px-6 lg:px-8 space-y-4 sm:space-y-8" id="unity-cpm-calc-root">
      
      {/* NAVIGATION TABS */}
      <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none whitespace-nowrap -mx-3 px-3 sm:mx-0 sm:px-0 flex-nowrap" id="unity-navigation-tabs">
        <button
          onClick={() => setActiveTab("calculator")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
            activeTab === "calculator"
              ? "border-indigo-600 text-indigo-600"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="tab-calculator-btn"
        >
          <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch1Calc.solverMode}
        </button>
        <button
          onClick={() => setActiveTab("forecaster")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
            activeTab === "forecaster"
              ? "border-indigo-600 text-indigo-600"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="tab-forecaster-btn"
        >
          <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch1Calc.forecaster}
        </button>
        <button
          onClick={() => setActiveTab("guide")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
            activeTab === "guide"
              ? "border-indigo-600 text-indigo-600"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="tab-guide-btn"
        >
          <Lightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch1Calc.fbaGuideTips}
        </button>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 gap-8" id="unity-cpm-main-container">
        
        {/* TAB 1: QUICK CALCULATOR */}
        {activeTab === "calculator" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="calculator-section-grid">
            
            {/* Input Parameters Box */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm space-y-6" id="calc-inputs-card">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/50 rounded-xl text-indigo-600 dark:text-indigo-400">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-950 dark:text-white">{batch10.calculateMetrics}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{batch10.selectWhatToCalculate}</p>
                  </div>
                </div>
                <button
                  onClick={handleResetQuickCalc}
                  className="px-3 py-1.5 text-[11px] font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-755 rounded-lg border border-slate-200 dark:border-slate-700 transition cursor-pointer"
                >
                  {calc.reset || "Reset"}
                </button>
              </div>

              {/* Choose calculation mode */}
              <div className="grid grid-cols-3 gap-2 p-1 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800/80">
                <button
                  onClick={() => setCalcMode("earnings")}
                  className={`py-2 text-xs font-bold rounded-lg text-center transition cursor-pointer ${
                    calcMode === "earnings"
                      ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs"
                      : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {batch1Calc.adEarnings || "Ad Earnings"}
                </button>
                <button
                  onClick={() => setCalcMode("ecpm")}
                  className={`py-2 text-xs font-bold rounded-lg text-center transition cursor-pointer ${
                    calcMode === "ecpm"
                      ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs"
                      : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {batch1Calc.effectiveCpm || "Effective CPM"}
                </button>
                <button
                  onClick={() => setCalcMode("impressions")}
                  className={`py-2 text-xs font-bold rounded-lg text-center transition cursor-pointer ${
                    calcMode === "impressions"
                      ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs"
                      : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {batch1Calc.impressions || "Impressions"}
                </button>
              </div>

              {/* Dynamic inputs based on selected calculation mode */}
              <div className="space-y-6 pt-2">
                {/* Impressions input */}
                {calcMode !== "impressions" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        {batch1Calc.totalAdImpressions || "Total Ad Impressions"}
                      </label>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {inputImpressions.toLocaleString()}
                      </span>
                    </div>
                    <div className="relative flex items-center gap-4">
                      <input
                        type="range"
                        min="1000"
                        max="2000000"
                        step="1000"
                        value={inputImpressions}
                        onChange={(e) => setInputImpressions(parseInt(e.target.value) || 0)}
                        className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                      <NumericInput
                        min={0}
                        integer
                        value={inputImpressions}
                        onValueChange={setInputImpressions}
                        className="w-28 px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold font-mono text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <p className="text-[10px] text-slate-400">The total count of ads successfully rendered inside your Unity ad placement spots.</p>
                  </div>
                )}

                {/* eCPM input */}
                {calcMode !== "ecpm" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                        {batch1Calc.estEcpmUsd || "Estimated eCPM ($)"}
                      </label>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        ${inputEcpm.toFixed(2)}
                      </span>
                    </div>
                    <div className="relative flex items-center gap-4">
                      <input
                        type="range"
                        min="0.10"
                        max="100.00"
                        step="0.10"
                        value={inputEcpm}
                        onChange={(e) => setInputEcpm(parseFloat(e.target.value) || 0)}
                        className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                      <div className="relative">
                        <span className="absolute left-2.5 top-1.5 text-slate-400 text-xs font-bold">$</span>
                        <NumericInput
                          step="0.01"
                          min={0}
                          value={inputEcpm}
                          onValueChange={setInputEcpm}
                          className="w-28 pl-6 pr-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold font-mono text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400">Effective Cost Per Mille: The average ad revenue generated for every 1,000 ad impressions served.</p>
                  </div>
                )}

                {/* Earnings input */}
                {calcMode !== "earnings" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                        {batch1Calc.targetActualRevenue || "Target / Actual Revenue ($)"}
                      </label>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        ${inputEarnings.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="relative flex items-center gap-4">
                      <input
                        type="range"
                        min="1"
                        max="50000"
                        step="5"
                        value={inputEarnings}
                        onChange={(e) => setInputEarnings(parseInt(e.target.value) || 0)}
                        className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                      <div className="relative">
                        <span className="absolute left-2.5 top-1.5 text-slate-400 text-xs font-bold">$</span>
                        <NumericInput
                          min={0}
                          value={inputEarnings}
                          onValueChange={setInputEarnings}
                          className="w-28 pl-6 pr-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold font-mono text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400">Total estimated monetary earnings or target revenue from your Unity publisher dashboard.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Results Output Box */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-slate-50 to-indigo-50/30 dark:from-slate-900 dark:to-indigo-950/10 border border-slate-200 dark:border-indigo-950 rounded-2xl p-6 md:p-8 shadow-inner" id="calc-results-card">
              <div className="space-y-6">
                <span className="text-[10px] tracking-widest font-bold text-slate-400 dark:text-slate-500 uppercase block">
                  {batch1Calc.calculationResult || "CALCULATION RESULT"}
                </span>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block">
                    {calcMode === "earnings" ? (batch1Calc.totalEstimatedRevenue || "Total Estimated Revenue") : calcMode === "ecpm" ? (batch1Calc.resultingEcpm || "Resulting eCPM") : (batch1Calc.requiredImpressions || "Required Impressions")}
                  </span>
                  <div className="text-3xl md:text-4xl font-black font-display tracking-tight text-slate-900 dark:text-white" id="quick-calc-main-result">
                    {calcMode === "earnings" && quickResults.formattedEarnings}
                    {calcMode === "ecpm" && quickResults.formattedEcpm}
                    {calcMode === "impressions" && quickResults.formattedImpressions}
                  </div>
                </div>

                {/* Mathematical explanation */}
                <div className="p-4 bg-white dark:bg-slate-950/80 rounded-xl border border-indigo-100/50 dark:border-slate-800/80 space-y-2.5">
                  <div className="flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-indigo-500" />
                    <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{batch10.formulaUsed}</span>
                  </div>
                  <code className="block text-xs font-mono font-bold text-slate-700 dark:text-slate-300 break-words leading-relaxed">
                    {quickResults.formula}
                  </code>
                </div>

                {/* Detailed checklist indicators */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-slate-600 dark:text-slate-300">
                      <strong>{batch1Calc.impressions || "Impressions"}:</strong> {quickResults.impressions.toLocaleString()} views served.
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-slate-600 dark:text-slate-300">
                      <strong>{batch1Calc.ecpm || "eCPM Rate"}:</strong> ${quickResults.ecpm.toFixed(2)} cost per 1k views.
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-slate-600 dark:text-slate-300">
                      <strong>{batch1Calc.earnings || "Revenue Output"}:</strong> {formatCurrency(quickResults.earnings)} earned.
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-6 mt-6">
                <p className="text-[11px] text-slate-400 leading-normal">
                  * Note: Unity Ads uses variable eCPMs that depend on user geolocation, ad format engagement, seasonal advertiser demand, and game genre. Use these figures as baseline operational forecasts.
                </p>
              </div>
            </div>

          </div>
        )}


        {/* TAB 2: REVENUE FORECASTER & PLANNER */}
        {activeTab === "forecaster" && (
          <div className="space-y-8" id="forecaster-section-panel">
            
            {/* Input block and projections summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Projections input factors */}
              <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/50 rounded-xl text-indigo-600 dark:text-indigo-400">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-950 dark:text-white">{batch10.activeTrafficParams}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{batch10.configureDauEngagement}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleResetForecaster}
                    className="px-3 py-1.5 text-[11px] font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 rounded-lg border border-slate-200 dark:border-slate-700 transition cursor-pointer"
                  >
                    {calc.reset || "Reset"}
                  </button>
                </div>

                {/* DAU input */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                      {batch1Calc.dailyActiveUsers || "Daily Active Users (DAU)"}
                    </label>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {dau.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="500"
                      max="500000"
                      step="500"
                      value={dau}
                      onChange={(e) => setDau(parseInt(e.target.value) || 0)}
                      className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                    <NumericInput
                      min={0}
                      integer
                      value={dau}
                      onValueChange={setDau}
                      className="w-28 px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold font-mono text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Format sliders list */}
                <div className="space-y-4 pt-2 border-t border-slate-150/70 dark:border-slate-800/80">
                  <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{batch1Calc.formatEngagementProjections || "Format Engagement & Projections"}</h4>
                  
                  {/* Format 1: Rewarded Video Ads */}
                  <div className="p-4 bg-slate-50/50 dark:bg-slate-950/30 rounded-xl border border-slate-150/60 dark:border-slate-800 space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-amber-500" />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{batch10.rewardedVideoAds}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 font-bold">{batch10.highestEcpm}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Views per User */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-500">
                          <span>Avg. Impressions/User</span>
                          <span className="font-bold font-mono text-slate-700 dark:text-slate-300">{rewardedViews.toFixed(1)}x</span>
                        </div>
                        <input
                          type="range"
                          min="0.1"
                          max="15"
                          step="0.1"
                          value={rewardedViews}
                          onChange={(e) => setRewardedViews(parseFloat(e.target.value) || 0)}
                          className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                        />
                      </div>

                      {/* eCPM */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-500">
                          <span>{batch10.estimatedEcpm}</span>
                          <span className="font-bold font-mono text-slate-700 dark:text-slate-300">${rewardedEcpm.toFixed(2)}</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="80"
                          step="0.5"
                          value={rewardedEcpm}
                          onChange={(e) => setRewardedEcpm(parseFloat(e.target.value) || 0)}
                          className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Format 2: Interstitial Video/Image Ads */}
                  <div className="p-4 bg-slate-50/50 dark:bg-slate-950/30 rounded-xl border border-slate-150/60 dark:border-slate-800 space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Video className="w-4 h-4 text-indigo-500" />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{batch10.interstitialAds}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 font-bold">{batch10.standardMix}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Views per User */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-500">
                          <span>Avg. Impressions/User</span>
                          <span className="font-bold font-mono text-slate-700 dark:text-slate-300">{interstitialViews.toFixed(1)}x</span>
                        </div>
                        <input
                          type="range"
                          min="0.1"
                          max="15"
                          step="0.1"
                          value={interstitialViews}
                          onChange={(e) => setInterstitialViews(parseFloat(e.target.value) || 0)}
                          className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                        />
                      </div>

                      {/* eCPM */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-500">
                          <span>{batch10.estimatedEcpm}</span>
                          <span className="font-bold font-mono text-slate-700 dark:text-slate-300">${interstitialEcpm.toFixed(2)}</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="50"
                          step="0.5"
                          value={interstitialEcpm}
                          onChange={(e) => setInterstitialEcpm(parseFloat(e.target.value) || 0)}
                          className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Format 3: Banner Ads */}
                  <div className="p-4 bg-slate-50/50 dark:bg-slate-950/30 rounded-xl border border-slate-150/60 dark:border-slate-800 space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Monitor className="w-4 h-4 text-emerald-500" />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{batch10.bannerAds}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 font-bold">High volume, Low CPM</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Views per User */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-500">
                          <span>Avg. Impressions/User</span>
                          <span className="font-bold font-mono text-slate-700 dark:text-slate-300">{bannerViews.toFixed(1)}x</span>
                        </div>
                        <input
                          type="range"
                          min="0.1"
                          max="25"
                          step="0.5"
                          value={bannerViews}
                          onChange={(e) => setBannerViews(parseFloat(e.target.value) || 0)}
                          className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                        />
                      </div>

                      {/* eCPM */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-500">
                          <span>{batch1Calc.ecpm || "Estimated eCPM"}</span>
                          <span className="font-bold font-mono text-slate-700 dark:text-slate-300">${bannerEcpm.toFixed(2)}</span>
                        </div>
                        <input
                          type="range"
                          min="0.10"
                          max="10"
                          step="0.1"
                          value={bannerEcpm}
                          onChange={(e) => setBannerEcpm(parseFloat(e.target.value) || 0)}
                          className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Projections breakdown lists */}
              <div className="lg:col-span-6 space-y-6" id="forecaster-charts-card">
                
                {/* Format Share Chart (Tailwind Visual representation) */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5">
                  <h3 className="text-sm font-bold text-slate-950 dark:text-white flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-indigo-500" />
                    Format Revenue Breakdown (Daily)
                  </h3>

                  {/* Horizontal visual stack-bar */}
                  <div className="space-y-2">
                    <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full flex overflow-hidden">
                      <div 
                        style={{ width: `${projections.shares.rewarded}%` }}
                        className="bg-amber-500 h-full transition-all duration-300"
                        title={`Rewarded Video: ${projections.shares.rewarded.toFixed(1)}%`}
                      />
                      <div 
                        style={{ width: `${projections.shares.interstitial}%` }}
                        className="bg-indigo-500 h-full transition-all duration-300"
                        title={`Interstitial: ${projections.shares.interstitial.toFixed(1)}%`}
                      />
                      <div 
                        style={{ width: `${projections.shares.banner}%` }}
                        className="bg-emerald-500 h-full transition-all duration-300"
                        title={`Banners: ${projections.shares.banner.toFixed(1)}%`}
                      />
                    </div>
                    
                    {/* Stack labels */}
                    <div className="grid grid-cols-3 gap-2 text-[11px]">
                      <div className="flex items-center gap-1">
                        <span className="w-2.5 h-2.5 bg-amber-500 rounded-xs" />
                        <span className="font-bold text-slate-600 dark:text-slate-400">Rewarded ({projections.shares.rewarded.toFixed(0)}%)</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-2.5 h-2.5 bg-indigo-500 rounded-xs" />
                        <span className="font-bold text-slate-600 dark:text-slate-400">Interstitial ({projections.shares.interstitial.toFixed(0)}%)</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-2.5 h-2.5 bg-emerald-500 rounded-xs" />
                        <span className="font-bold text-slate-600 dark:text-slate-400">Banner ({projections.shares.banner.toFixed(0)}%)</span>
                      </div>
                    </div>
                  </div>

                  {/* Format details */}
                  <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-center text-xs border-b border-slate-50 dark:border-slate-800/60 pb-2">
                      <span className="text-slate-500">{batch10.rewardedVideoRev}</span>
                      <span className="font-bold font-mono text-slate-800 dark:text-slate-100">{formatCurrency(projections.daily.rewardedRev)}/day</span>
                    </div>
                    <div className="flex justify-between items-center text-xs border-b border-slate-50 dark:border-slate-800/60 pb-2">
                      <span className="text-slate-500">{batch10.interstitialRev}</span>
                      <span className="font-bold font-mono text-slate-800 dark:text-slate-100">{formatCurrency(projections.daily.interstitialRev)}/day</span>
                    </div>
                    <div className="flex justify-between items-center text-xs pb-1">
                      <span className="text-slate-500">{batch10.bannerRev}</span>
                      <span className="font-bold font-mono text-slate-800 dark:text-slate-100">{formatCurrency(projections.daily.bannerRev)}/day</span>
                    </div>
                  </div>
                </div>

                {/* Big Projection numbers */}
                <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white rounded-2xl p-6 shadow-md space-y-6">
                  <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest">{batch10.revenueProjectionsSummary}</h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Daily */}
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">{batch1Calc.dailyEst || "Daily Est."}</span>
                      <div className="text-xl font-bold font-display text-white">{formatCurrency(projections.daily.revenue)}</div>
                      <span className="text-[10px] font-mono text-slate-500 block">{(projections.daily.impressions).toLocaleString()} imps</span>
                    </div>

                    {/* Weekly */}
                    <div className="space-y-1 border-l border-slate-800 pl-4">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">{batch1Calc.weeklyEst || "Weekly Est."}</span>
                      <div className="text-xl font-bold font-display text-emerald-400">{formatCurrency(projections.weekly.revenue)}</div>
                      <span className="text-[10px] font-mono text-slate-500 block">{(projections.weekly.impressions).toLocaleString()} imps</span>
                    </div>

                    {/* Monthly */}
                    <div className="space-y-1 border-l border-slate-800 pl-4">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">{batch1Calc.monthlyEst || "Monthly Est."}</span>
                      <div className="text-xl font-bold font-display text-emerald-400">{formatCurrency(projections.monthly.revenue)}</div>
                      <span className="text-[10px] font-mono text-slate-500 block">{(projections.monthly.impressions).toLocaleString()} imps</span>
                    </div>

                    {/* Yearly */}
                    <div className="space-y-1 border-l border-slate-800 pl-4">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">{batch1Calc.yearlyEst || "Yearly Est."}</span>
                      <div className="text-xl md:text-2xl font-black font-display text-indigo-300">{formatCurrency(projections.yearly.revenue)}</div>
                      <span className="text-[10px] font-mono text-slate-500 block">{(projections.yearly.impressions).toLocaleString()} imps</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Projection Forecast Details Table */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4" id="forecast-table-container">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-950 dark:text-white">{batch10.earningsProjectionsBreakdown}</h3>
                  <p className="text-xs text-slate-500">Based on a scale of {dau.toLocaleString()} Daily Active Users</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-150 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                      <th className="py-3 px-4">{batch10.monetizationTimeline}</th>
                      <th className="py-3 px-4">{batch10.totalImpressionsServed}</th>
                      <th className="py-3 px-4">{batch10.rewardedRevenue}</th>
                      <th className="py-3 px-4">{batch10.interstitialRevenue}</th>
                      <th className="py-3 px-4">{batch10.bannerRevenue}</th>
                      <th className="py-3 px-4 text-right text-indigo-600 dark:text-indigo-400">{batch10.totalProjections}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-700 dark:text-slate-300">
                    <tr>
                      <td className="py-4 px-4 font-bold text-slate-900 dark:text-white">{batch10.dailyForecast}</td>
                      <td className="py-4 px-4 font-mono">{projections.daily.impressions.toLocaleString()}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.daily.rewardedRev)}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.daily.interstitialRev)}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.daily.bannerRev)}</td>
                      <td className="py-4 px-4 text-right font-bold font-mono text-indigo-600 dark:text-indigo-400">{formatCurrency(projections.daily.revenue)}</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4 font-bold text-slate-900 dark:text-white">{batch10.weeklyForecast}</td>
                      <td className="py-4 px-4 font-mono">{projections.weekly.impressions.toLocaleString()}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.weekly.rewardedRev)}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.weekly.interstitialRev)}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.weekly.bannerRev)}</td>
                      <td className="py-4 px-4 text-right font-bold font-mono text-indigo-600 dark:text-indigo-400">{formatCurrency(projections.weekly.revenue)}</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4 font-bold text-slate-900 dark:text-white">{batch10.monthlyForecast}</td>
                      <td className="py-4 px-4 font-mono">{projections.monthly.impressions.toLocaleString()}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.monthly.rewardedRev)}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.monthly.interstitialRev)}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.monthly.bannerRev)}</td>
                      <td className="py-4 px-4 text-right font-bold font-mono text-indigo-600 dark:text-indigo-400">{formatCurrency(projections.monthly.revenue)}</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4 font-bold text-slate-900 dark:text-white">{batch10.yearlyForecast}</td>
                      <td className="py-4 px-4 font-mono">{projections.yearly.impressions.toLocaleString()}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.yearly.rewardedRev)}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.yearly.interstitialRev)}</td>
                      <td className="py-4 px-4 font-mono">{formatCurrency(projections.yearly.bannerRev)}</td>
                      <td className="py-4 px-4 text-right font-bold font-mono text-indigo-600 dark:text-indigo-400">{formatCurrency(projections.yearly.revenue)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}


        {/* TAB 3: OPTIMIZATION GUIDE */}
        {activeTab === "guide" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="guide-section-panel">
            
            {/* Core Unity Optimization Checklist */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex items-center space-x-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/50 rounded-xl text-indigo-600 dark:text-indigo-400">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-950 dark:text-white">Optimize Unity CPM & Fill Rate</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{batch10.keyActionsMaximizeYield}</p>
                </div>
              </div>

              <div className="space-y-5">
                
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    1. Maximize Show Rate (Impression/Fill Ratio)
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal pl-3">
                    Ensure your game preloads ads in advance during loading screens or main menu loads. Serving ads directly from local device cache eliminates connection lag and prevents users from leaving before the ad renders. Aim for a Show Rate above <strong>80%</strong>.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    2. Implement Multi-Tier Waterfalls & Mediation
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal pl-3">
                    Don't rely solely on a single ad network demand. Integrate Unity Mediation or other platforms (AppLovin MAX, Google AdMob) to host real-time auctions. Let networks compete dynamically to win placements, driving CPMs higher.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    3. Geo-Targeting Placement Priorities
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal pl-3">
                    Advertisers pay premium rates (eCPM $15 - $45+) for Tier 1 traffic (US, UK, CA, AU, DE). Design your gameplay mechanics or reward incentives specifically to increase engagement amongst Tier-1 players.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    4. Optimal Ad Capping & Frequency
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal pl-3">
                    Excessive Interstitial ads ruin the user experience and reduce CTR (Click-Through Rate), lowering your overall eCPM score. Implement frequency limits (e.g., maximum 1 interstitial per 3 minutes) to maintain ad value and prevent user churn.
                  </p>
                </div>

              </div>
            </div>

            {/* Ad Format Breakdown Guide */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex items-center space-x-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/50 rounded-xl text-indigo-600 dark:text-indigo-400">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-950 dark:text-white">{batch10.formatComparisonMetrics}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{batch10.typicalBenchmarksUnity}</p>
                </div>
              </div>

              <div className="space-y-4">
                
                {/* Format 1 */}
                <div className="p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800/80">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400">{batch10.rewardedVideoAds}</span>
                    <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300">$10 - $45 eCPM</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Highest performance. Triggered by user choice to gain in-game gems, lives, or multiplier items. Shows exceptional CTR and completion rates. Keep spacing sparse to keep incentive value high.
                  </p>
                </div>

                {/* Format 2 */}
                <div className="p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800/80">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Interstitial Video/Static Ads</span>
                    <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300">$4 - $18 eCPM</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Full-screen ads displayed at natural game junctions (e.g., level completions, game over screens). Highly profitable, but must be limited carefully so players don't find them intrusive.
                  </p>
                </div>

                {/* Format 3 */}
                <div className="p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800/80">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Banner / Smart Banner Ads</span>
                    <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300">$0.30 - $1.50 eCPM</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Persistently located at the top or bottom margin. High volume of impressions since they auto-refresh every 30 seconds. Offers lower CPMs but generates steady, low-friction background revenue.
                  </p>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}

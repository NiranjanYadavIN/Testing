import React, { useState, useMemo } from "react";
import {
  Calculator,
  TrendingUp,
  DollarSign,
  Users,
  CreditCard,
  Percent,
  TrendingDown,
  Info,
  CheckCircle,
  Lightbulb,
  ArrowRight,
  Layers,
  Sparkles,
  BarChart3,
  PieChart,
  Download,
  Copy,
  RefreshCw,
  Zap,
  Globe,
  ShoppingBag,
  Smartphone,
  ShieldCheck,
  Building,
  Target
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

type BusinessPreset = "blog" | "saas" | "app" | "ecommerce" | "custom";
type TabType = "calculator" | "projections" | "benchmarks";

export default function MonetizationCalculator() {
  const { calc, batch1Calc, batch10, t } = useI18n();
  const [activeTab, setActiveTab] = useState<TabType>("calculator");
  const [selectedPreset, setSelectedPreset] = useState<BusinessPreset>("saas");
  const [copied, setCopied] = useState(false);

  // --- REVENUE STREAM INPUTS ---
  // 1. Ad Revenue Stream
  const [adEnabled, setAdEnabled] = useState(true);
  const [monthlyPageviews, setMonthlyPageviews] = useState(100000);
  const [adEcpm, setAdEcpm] = useState(3.50); // $ per 1,000 imps
  const [adImpressionsPerPage, setAdImpressionsPerPage] = useState(2.5);
  const [adFillRate, setAdFillRate] = useState(95); // %

  // 2. Subscription / Recurring Stream
  const [subEnabled, setSubEnabled] = useState(true);
  const [activeSubscribers, setActiveSubscribers] = useState(250);
  const [subPrice, setSubPrice] = useState(29.00); // $ per month
  const [monthlyChurn, setMonthlyChurn] = useState(4.5); // %
  const [newSubsPerMonth, setNewSubsPerMonth] = useState(35);

  // 3. E-commerce / One-Time Digital Product / In-App Purchases
  const [salesEnabled, setSalesEnabled] = useState(false);
  const [monthlyVisitors, setMonthlyVisitors] = useState(25000);
  const [conversionRate, setConversionRate] = useState(1.8); // %
  const [averageOrderValue, setAverageOrderValue] = useState(49.00); // $

  // 4. Affiliate Revenue
  const [affiliateEnabled, setAffiliateEnabled] = useState(false);
  const [affiliateClicks, setAffiliateClicks] = useState(3000);
  const [affiliateConvRate, setAffiliateConvRate] = useState(3.0); // %
  const [affiliateCommission, setAffiliateCommission] = useState(15.00); // $ per sale

  // --- EXPENSES & COST INPUTS ---
  const [platformFeePercent, setPlatformFeePercent] = useState(2.9); // % e.g. Stripe or App Store cut
  const [fixedPlatformFee, setFixedPlatformFee] = useState(0.30); // $ per transaction
  const [hostingCloudCost, setHostingCloudCost] = useState(120); // $ / month
  const [monthlyAdSpend, setMonthlyAdSpend] = useState(500); // $ marketing CAC spend
  const [otherFixedExpenses, setOtherFixedExpenses] = useState(200); // $ / month (tools, domain, etc.)
  const [taxRatePercent, setTaxRatePercent] = useState(15); // % income tax estimate

  // --- PROJECTION / SENSITIVITY INPUTS ---
  const [projectedGrowthRate, setProjectedGrowthRate] = useState(8); // % MoM growth

  // Preset Applicator
  const applyPreset = (preset: BusinessPreset) => {
    setSelectedPreset(preset);
    if (preset === "blog") {
      setAdEnabled(true);
      setMonthlyPageviews(150000);
      setAdEcpm(6.50);
      setAdImpressionsPerPage(3);
      setAdFillRate(98);

      setSubEnabled(false);
      setSalesEnabled(false);

      setAffiliateEnabled(true);
      setAffiliateClicks(5000);
      setAffiliateConvRate(2.5);
      setAffiliateCommission(18.00);

      setPlatformFeePercent(1.5);
      setFixedPlatformFee(0.0);
      setHostingCloudCost(45);
      setMonthlyAdSpend(150);
      setOtherFixedExpenses(80);
    } else if (preset === "saas") {
      setAdEnabled(false);

      setSubEnabled(true);
      setActiveSubscribers(320);
      setSubPrice(39.00);
      setMonthlyChurn(3.5);
      setNewSubsPerMonth(45);

      setSalesEnabled(false);
      setAffiliateEnabled(false);

      setPlatformFeePercent(2.9);
      setFixedPlatformFee(0.30);
      setHostingCloudCost(180);
      setMonthlyAdSpend(800);
      setOtherFixedExpenses(300);
    } else if (preset === "app") {
      setAdEnabled(true);
      setMonthlyPageviews(500000); // DAU x imps
      setAdEcpm(8.00);
      setAdImpressionsPerPage(2);
      setAdFillRate(95);

      setSubEnabled(true);
      setActiveSubscribers(150);
      setSubPrice(4.99);
      setMonthlyChurn(6.0);
      setNewSubsPerMonth(30);

      setSalesEnabled(true); // In-app purchases
      setMonthlyVisitors(20000);
      setConversionRate(2.2);
      setAverageOrderValue(9.99);

      setAffiliateEnabled(false);

      setPlatformFeePercent(15.0); // Google/Apple store cut
      setFixedPlatformFee(0.00);
      setHostingCloudCost(250);
      setMonthlyAdSpend(1200);
      setOtherFixedExpenses(200);
    } else if (preset === "ecommerce") {
      setAdEnabled(false);
      setSubEnabled(false);

      setSalesEnabled(true);
      setMonthlyVisitors(45000);
      setConversionRate(2.4);
      setAverageOrderValue(65.00);

      setAffiliateEnabled(false);

      setPlatformFeePercent(2.9);
      setFixedPlatformFee(0.30);
      setHostingCloudCost(120);
      setMonthlyAdSpend(1800);
      setOtherFixedExpenses(400);
    }
  };

  // --- FINANCIAL CALCULATIONS ---
  const calculations = useMemo(() => {
    // 1. Ad Revenue
    const adImpressions = adEnabled ? (monthlyPageviews * adImpressionsPerPage * (adFillRate / 100)) : 0;
    const adGrossRevenue = (adImpressions / 1000) * adEcpm;

    // 2. Subscription Revenue
    const subGrossRevenue = subEnabled ? (activeSubscribers * subPrice) : 0;
    
    // 3. E-commerce / Direct Sales Revenue
    const totalTransactions = salesEnabled ? Math.floor(monthlyVisitors * (conversionRate / 100)) : 0;
    const salesGrossRevenue = totalTransactions * averageOrderValue;

    // 4. Affiliate Revenue
    const totalAffiliateSales = affiliateEnabled ? Math.floor(affiliateClicks * (affiliateConvRate / 100)) : 0;
    const affiliateGrossRevenue = totalAffiliateSales * affiliateCommission;

    // Total Monthly Gross Revenue
    const totalGrossRevenue = adGrossRevenue + subGrossRevenue + salesGrossRevenue + affiliateGrossRevenue;
    const annualGrossRevenue = totalGrossRevenue * 12;

    // Payment Processing & Platform Fees
    // Applied to direct sales & subscriptions (and app store sales if applicable)
    const processedVolume = subGrossRevenue + salesGrossRevenue;
    const processedTxCount = (subEnabled ? activeSubscribers : 0) + totalTransactions;
    const totalPlatformFees = (processedVolume * (platformFeePercent / 100)) + (processedTxCount * fixedPlatformFee);

    // Total Monthly Operating Expenses (OPEX)
    const totalOpex = totalPlatformFees + hostingCloudCost + monthlyAdSpend + otherFixedExpenses;
    const annualOpex = totalOpex * 12;

    // Net Profit Before Tax
    const netProfitBeforeTax = totalGrossRevenue - totalOpex;

    // Income Tax
    const estimatedTax = netProfitBeforeTax > 0 ? netProfitBeforeTax * (taxRatePercent / 100) : 0;

    // Final Net Monthly Profit
    const netMonthlyProfit = netProfitBeforeTax - estimatedTax;
    const annualNetProfit = netMonthlyProfit * 12;

    // Profit Margin %
    const netProfitMargin = totalGrossRevenue > 0 ? (netMonthlyProfit / totalGrossRevenue) * 100 : 0;

    // SaaS Unit Economics Metrics
    const mrr = subGrossRevenue;
    const arr = mrr * 12;
    // Customer Lifetime Value (LTV) = ARPU / Churn Rate
    const churnDecimal = monthlyChurn > 0 ? monthlyChurn / 100 : 0.05;
    const ltv = subPrice / churnDecimal;
    // Customer Acquisition Cost (CAC) = Ad spend / new subs
    const cac = newSubsPerMonth > 0 ? monthlyAdSpend / newSubsPerMonth : 0;
    const ltvCacRatio = cac > 0 ? ltv / cac : 0;

    // Effective eCPM across entire traffic
    const overallTrafficEcpm = monthlyPageviews > 0 ? (totalGrossRevenue / monthlyPageviews) * 1000 : 0;

    return {
      adImpressions,
      adGrossRevenue,
      subGrossRevenue,
      totalTransactions,
      salesGrossRevenue,
      totalAffiliateSales,
      affiliateGrossRevenue,
      totalGrossRevenue,
      annualGrossRevenue,
      totalPlatformFees,
      totalOpex,
      annualOpex,
      netProfitBeforeTax,
      estimatedTax,
      netMonthlyProfit,
      annualNetProfit,
      netProfitMargin,
      mrr,
      arr,
      ltv,
      cac,
      ltvCacRatio,
      overallTrafficEcpm
    };
  }, [
    adEnabled, monthlyPageviews, adImpressionsPerPage, adFillRate, adEcpm,
    subEnabled, activeSubscribers, subPrice, monthlyChurn, newSubsPerMonth,
    salesEnabled, monthlyVisitors, conversionRate, averageOrderValue,
    affiliateEnabled, affiliateClicks, affiliateConvRate, affiliateCommission,
    platformFeePercent, fixedPlatformFee, hostingCloudCost, monthlyAdSpend, otherFixedExpenses, taxRatePercent
  ]);

  // --- 12-MONTH PROJECTION DATA ---
  const twelveMonthProjections = useMemo(() => {
    const list: any[] = [];
    let currentGross = calculations.totalGrossRevenue;
    let currentSubs = activeSubscribers;
    let currentTraffic = monthlyPageviews;
    let cumulativeNetProfit = 0;

    const growthDecimal = projectedGrowthRate / 100;

    for (let month = 1; month <= 12; month++) {
      if (month > 1) {
        currentGross = currentGross * (1 + growthDecimal);
        currentSubs = Math.round(currentSubs * (1 + growthDecimal));
        currentTraffic = Math.round(currentTraffic * (1 + growthDecimal));
      }

      // Variable platform fees scale with gross
      const platformFee = currentGross * (platformFeePercent / 100);
      const opex = platformFee + hostingCloudCost + monthlyAdSpend + otherFixedExpenses;
      const profitBeforeTax = currentGross - opex;
      const tax = profitBeforeTax > 0 ? profitBeforeTax * (taxRatePercent / 100) : 0;
      const netProfit = profitBeforeTax - tax;
      cumulativeNetProfit += netProfit;

      list.push({
        month,
        grossRevenue: currentGross,
        opex,
        netProfit,
        cumulativeNetProfit,
        subscribers: currentSubs,
        traffic: currentTraffic
      });
    }

    return list;
  }, [
    calculations.totalGrossRevenue, activeSubscribers, monthlyPageviews, projectedGrowthRate,
    platformFeePercent, hostingCloudCost, monthlyAdSpend, otherFixedExpenses, taxRatePercent
  ]);

  // Format currency helper
  const fmt = (amount: number, digits = 2) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }).format(amount);
  };

  const copySummaryToClipboard = () => {
    const text = `📊 Monetization & Finance Breakdown Summary (${selectedPreset.toUpperCase()} Model):
--------------------------------------------------
Gross Monthly Revenue: ${fmt(calculations.totalGrossRevenue)}
Annual Projected Revenue: ${fmt(calculations.annualGrossRevenue)}
Monthly Operating Expenses: ${fmt(calculations.totalOpex)}
Estimated Net Monthly Profit: ${fmt(calculations.netMonthlyProfit)}
Annual Net Profit: ${fmt(calculations.annualNetProfit)}
Net Profit Margin: ${calculations.netProfitMargin.toFixed(1)}%

📈 Key Metrics:
- Monthly Recurring Revenue (MRR): ${fmt(calculations.mrr)}
- Customer LTV: ${fmt(calculations.ltv)}
- LTV:CAC Ratio: ${calculations.ltvCacRatio.toFixed(2)}x
- Overall Traffic eCPM: $${calculations.overallTrafficEcpm.toFixed(2)}

Generated via RevaTools Kit Monetization Calculator`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-800">
      
      {/* TOP NAVIGATION TABS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-2 border border-slate-200/80 rounded-2xl shadow-sm">
        <div className="flex items-center space-x-1.5 w-full sm:w-auto overflow-x-auto p-1">
          <button
            onClick={() => setActiveTab("calculator")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "calculator"
                ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
            }`}
          >
            <Calculator className="w-4 h-4 text-emerald-400" />
            <span>{batch1Calc.solverMode}</span>
          </button>

          <button
            onClick={() => setActiveTab("projections")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "projections"
                ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
            }`}
          >
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <span>{batch1Calc.forecaster}</span>
          </button>

          <button
            onClick={() => setActiveTab("benchmarks")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "benchmarks"
                ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
            }`}
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>{batch1Calc.fbaGuideTips}</span>
          </button>
        </div>

        {/* COPY & EXPORT ACTIONS */}
        <div className="flex items-center space-x-2 w-full sm:w-auto justify-end px-2">
          <button
            onClick={copySummaryToClipboard}
            className="flex items-center space-x-2 px-3.5 py-2 text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-all cursor-pointer"
          >
            {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-emerald-600" />}
            <span>{copied ? (batch1Calc.copiedToClipboard || "Copied to Clipboard!") : (batch1Calc.copyReportSummary || "Copy Report Summary")}</span>
          </button>
        </div>
      </div>

      {/* QUICK PRESET SELECTOR */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-6 rounded-2xl text-white shadow-lg space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold tracking-tight text-white">{batch10.selectBusinessModelBlueprint}</h2>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              {batch1Calc.selectBusinessModelDesc || "Load realistic industry monetization defaults or build a customized multi-stream revenue model."}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              onClick={() => applyPreset("saas")}
              className={`flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedPreset === "saas"
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md"
                  : "bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700"
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>{batch1Calc.saasApp || "SaaS / App"}</span>
            </button>

            <button
              onClick={() => applyPreset("blog")}
              className={`flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedPreset === "blog"
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md"
                  : "bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700"
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{batch1Calc.blogMedia || "Blog / Media"}</span>
            </button>

            <button
              onClick={() => applyPreset("ecommerce")}
              className={`flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedPreset === "ecommerce"
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md"
                  : "bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700"
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{batch1Calc.ecommerce || "E-commerce"}</span>
            </button>

            <button
              onClick={() => applyPreset("app")}
              className={`flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedPreset === "app"
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md"
                  : "bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{batch10.mobileGame}</span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN TAB 1: CALCULATOR WORKSPACE */}
      {activeTab === "calculator" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: INPUT CONTROLS (7 COLS) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* STREAM 1: ADVERTISING REVENUE */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{batch1Calc.advertisingRevenue || "1. Display & Programmatic Ad Revenue"}</h3>
                    <p className="text-xs text-slate-500">AdSense, Mediavine, Ezoic, Monetag, Adsterra</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={adEnabled}
                    onChange={(e) => setAdEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              {adEnabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">{batch1Calc.dailyVisitors || "Monthly Pageviews / Sessions"}</label>
                    <NumericInput
                      min={0}
                      integer
                      value={monthlyPageviews}
                      onValueChange={setMonthlyPageviews}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">{batch1Calc.resultingEcpm || "Target Ad eCPM ($)"}</label>
                    <NumericInput
                      min={0}
                      step="0.1"
                      value={adEcpm}
                      onValueChange={setAdEcpm}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">{batch10.adsPerPageview}</label>
                    <NumericInput
                      min={0}
                      step="0.5"
                      value={adImpressionsPerPage}
                      onValueChange={setAdImpressionsPerPage}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Ad Network Fill Rate (%)</label>
                    <NumericInput
                      min={0}
                      max={100}
                      value={adFillRate}
                      onValueChange={setAdFillRate}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none bg-slate-50/50"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* STREAM 2: SUBSCRIPTIONS / SAAS RECURRING */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{batch1Calc.subscriptionRevenue || "2. SaaS & Membership Subscriptions"}</h3>
                    <p className="text-xs text-slate-500">Monthly Recurring Revenue (MRR)</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={subEnabled}
                    onChange={(e) => setSubEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              {subEnabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">{batch10.activeSubscribers}</label>
                    <NumericInput
                      min={0}
                      integer
                      value={activeSubscribers}
                      onValueChange={setActiveSubscribers}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Monthly Fee ($)</label>
                    <NumericInput
                      min={0}
                      step="0.5"
                      value={subPrice}
                      onValueChange={setSubPrice}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">{batch1Calc.monthlyChurn || "Monthly Churn Rate (%)"}</label>
                    <NumericInput
                      min={0}
                      step="0.1"
                      value={monthlyChurn}
                      onValueChange={setMonthlyChurn}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">New Subs / Month</label>
                    <NumericInput
                      min={0}
                      integer
                      value={newSubsPerMonth}
                      onValueChange={setNewSubsPerMonth}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none bg-slate-50/50"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* STREAM 3: DIRECT SALES / DIGITAL PRODUCTS / IN-APP */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{batch1Calc.directSales || "3. E-commerce / Digital Products / IAP"}</h3>
                    <p className="text-xs text-slate-500">One-time product sales & digital checkouts</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={salesEnabled}
                    onChange={(e) => setSalesEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              {salesEnabled && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">{batch10.monthlyVisitors}</label>
                    <NumericInput
                      min={0}
                      integer
                      value={monthlyVisitors}
                      onValueChange={setMonthlyVisitors}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Conversion Rate (%)</label>
                    <NumericInput
                      min={0}
                      step="0.1"
                      value={conversionRate}
                      onValueChange={setConversionRate}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Avg Order Value ($)</label>
                    <NumericInput
                      min={0}
                      step="1"
                      value={averageOrderValue}
                      onValueChange={setAverageOrderValue}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none bg-slate-50/50"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* EXPENSES & OPERATING COSTS */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-md text-white space-y-4">
              <div className="flex items-center space-x-2.5 border-b border-slate-800 pb-3">
                <div className="p-2 bg-rose-500/20 text-rose-400 rounded-xl">
                  <TrendingDown className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{batch1Calc.operatingExpenses || "Operating Costs & Deductions"}</h3>
                  <p className="text-xs text-slate-400">Payment processing, server hosting, marketing & CAC</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Payment/Store Cut (%)</label>
                  <NumericInput
                    min={0}
                    step="0.1"
                    value={platformFeePercent}
                    onValueChange={setPlatformFeePercent}
                    className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400 outline-none"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">e.g. Stripe (2.9%), Apple/Google (15%)</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Hosting & Server Cost ($/mo)</label>
                  <NumericInput
                    min={0}
                    value={hostingCloudCost}
                    onValueChange={setHostingCloudCost}
                    className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Marketing & Ad Spend ($/mo)</label>
                  <NumericInput
                    min={0}
                    value={monthlyAdSpend}
                    onValueChange={setMonthlyAdSpend}
                    className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Estimated Tax Rate (%)</label>
                  <NumericInput
                    min={0}
                    value={taxRatePercent}
                    onValueChange={setTaxRatePercent}
                    className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400 outline-none"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: FINANCIAL RESULTS & BREAKDOWN (5 COLS) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* HERO PROFIT CARD */}
            <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 text-white rounded-2xl p-6 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <DollarSign className="w-48 h-48 text-emerald-400" />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">{batch10.netMonthlyProfit}</span>
                  <span className="text-xs bg-emerald-500/10 text-emerald-300 px-2.5 py-1 rounded-full font-bold border border-emerald-500/20">
                    {batch1Calc.operatingMargin || "Margin"}: {calculations.netProfitMargin.toFixed(1)}%
                  </span>
                </div>
                <div className="text-4xl font-extrabold text-white mt-2 tracking-tight">
                  {fmt(calculations.netMonthlyProfit)}
                  <span className="text-sm font-normal text-slate-400"> / mo</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                <div>
                  <div className="text-xs text-slate-400">{batch10.grossMonthlyRevenue}</div>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">{fmt(calculations.totalGrossRevenue)}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">{batch10.monthlyOperatingCost}</div>
                  <div className="text-lg font-bold text-rose-400 mt-0.5">{fmt(calculations.totalOpex)}</div>
                </div>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{batch10.annualGrossRevenue}</span>
                  <span className="font-bold text-white">{fmt(calculations.annualGrossRevenue)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{batch10.annualNetProfit}</span>
                  <span className="font-bold text-emerald-400">{fmt(calculations.annualNetProfit)}</span>
                </div>
              </div>
            </div>

            {/* REVENUE BREAKDOWN BY STREAM */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <PieChart className="w-4 h-4 text-emerald-600" />
                <span>{batch10.revenueSourceBreakdown}</span>
              </h3>

              <div className="space-y-3">
                {adEnabled && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">{batch10.displayAds}</span>
                      <span className="text-slate-900">{fmt(calculations.adGrossRevenue)} ({calculations.totalGrossRevenue > 0 ? ((calculations.adGrossRevenue / calculations.totalGrossRevenue) * 100).toFixed(0) : 0}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-amber-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${calculations.totalGrossRevenue > 0 ? (calculations.adGrossRevenue / calculations.totalGrossRevenue) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {subEnabled && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">Subscriptions (MRR)</span>
                      <span className="text-slate-900">{fmt(calculations.subGrossRevenue)} ({calculations.totalGrossRevenue > 0 ? ((calculations.subGrossRevenue / calculations.totalGrossRevenue) * 100).toFixed(0) : 0}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${calculations.totalGrossRevenue > 0 ? (calculations.subGrossRevenue / calculations.totalGrossRevenue) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {salesEnabled && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">Direct Sales / IAP</span>
                      <span className="text-slate-900">{fmt(calculations.salesGrossRevenue)} ({calculations.totalGrossRevenue > 0 ? ((calculations.salesGrossRevenue / calculations.totalGrossRevenue) * 100).toFixed(0) : 0}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${calculations.totalGrossRevenue > 0 ? (calculations.salesGrossRevenue / calculations.totalGrossRevenue) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {affiliateEnabled && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">{batch10.affiliateSales}</span>
                      <span className="text-slate-900">{fmt(calculations.affiliateGrossRevenue)} ({calculations.totalGrossRevenue > 0 ? ((calculations.affiliateGrossRevenue / calculations.totalGrossRevenue) * 100).toFixed(0) : 0}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${calculations.totalGrossRevenue > 0 ? (calculations.affiliateGrossRevenue / calculations.totalGrossRevenue) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* KEY UNIT ECONOMICS MINI TILES */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-slate-200/90 p-4 rounded-2xl shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{batch10.customerLtv}</div>
                <div className="text-xl font-extrabold text-slate-900 mt-1">{fmt(calculations.ltv)}</div>
                <div className="text-[10px] text-slate-400 mt-1">Est. subscriber lifetime value</div>
              </div>

              <div className="bg-white border border-slate-200/90 p-4 rounded-2xl shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{batch1Calc.ltvCacRatio || "LTV : CAC Ratio"}</div>
                <div className={`text-xl font-extrabold mt-1 ${calculations.ltvCacRatio >= 3 ? "text-emerald-600" : "text-amber-600"}`}>
                  {calculations.ltvCacRatio.toFixed(2)}x
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Benchmark: &ge; 3.0x is healthy</div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* MAIN TAB 2: 12-MONTH GROWTH PROJECTIONS */}
      {activeTab === "projections" && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{batch1Calc.fullEarningsForecast || "12-Month Scaling & Revenue Trajectory"}</h3>
                <p className="text-xs text-slate-500">
                  Simulate dynamic Month-over-Month (MoM) revenue growth and cumulative net profit compounding.
                </p>
              </div>

              <div className="flex items-center space-x-3 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-700 whitespace-nowrap">MoM Growth Rate:</span>
                <input
                  type="range"
                  min="0"
                  max="25"
                  step="1"
                  value={projectedGrowthRate}
                  onChange={(e) => setProjectedGrowthRate(Number(e.target.value))}
                  className="w-32 accent-emerald-600 cursor-pointer"
                />
                <span className="text-sm font-extrabold text-emerald-600 min-w-[3rem] text-right">
                  +{projectedGrowthRate}%
                </span>
              </div>
            </div>

            {/* PROJECTION TABLE */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="p-3.5">{batch1Calc.timeframe || "Month"}</th>
                    <th className="p-3.5">{batch10.grossRevenue}</th>
                    <th className="p-3.5">{batch10.operatingCost}</th>
                    <th className="p-3.5">{batch10.netMonthlyProfit}</th>
                    <th className="p-3.5">{batch10.cumulativeProfit}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {twelveMonthProjections.map((row) => (
                    <tr key={row.month} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5 font-bold text-slate-900">Month {row.month}</td>
                      <td className="p-3.5 font-semibold text-emerald-600">{fmt(row.grossRevenue)}</td>
                      <td className="p-3.5 text-rose-500">{fmt(row.opex)}</td>
                      <td className="p-3.5 font-bold text-slate-900">{fmt(row.netProfit)}</td>
                      <td className="p-3.5 font-bold text-indigo-600">{fmt(row.cumulativeNetProfit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MAIN TAB 3: BENCHMARKS & GUIDE */}
      {activeTab === "benchmarks" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>SaaS & Subscription Benchmarks</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li><strong>LTV:CAC Ratio:</strong> 3.0x or higher is considered standard for sustainable scaling.</li>
              <li><strong>Monthly Churn Rate:</strong> B2B SaaS target &le; 2.0%, B2C consumer app target &le; 5.0%.</li>
              <li><strong>CAC Payback Period:</strong> Under 12 months is ideal for bootstrapped founders.</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-amber-600 font-bold text-sm">
              <BarChart3 className="w-4 h-4" />
              <span>Ad & Publisher eCPM Averages</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li><strong>Tier-1 Display Ads (US/UK/CA):</strong> $4.00 - $18.00 eCPM.</li>
              <li><strong>Rewarded Video Ads (Mobile):</strong> $15.00 - $35.00 eCPM.</li>
              <li><strong>Popunder / Push (Global):</strong> $0.80 - $3.50 eCPM.</li>
            </ul>
          </div>
        </div>
      )}

    </div>
  );
}

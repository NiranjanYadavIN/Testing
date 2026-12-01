import React, { useState, useMemo } from "react";
import {
  Calculator,
  ShoppingBag,
  DollarSign,
  Percent,
  TrendingUp,
  Tag,
  Truck,
  Globe,
  Award,
  HelpCircle,
  Copy,
  CheckCircle,
  RefreshCw,
  Sliders,
  Sparkles,
  PieChart,
  ShieldCheck,
  AlertCircle,
  BarChart2,
  Package,
  Layers,
  Zap,
  ArrowRight
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

type CountryPreset = "US" | "UK" | "CA" | "AU" | "EU" | "IN" | "CUSTOM";
type TabType = "single" | "bulk" | "target" | "guide";

interface CountryFeeConfig {
  name: string;
  currencySymbol: string;
  currencyCode: string;
  paymentRatePercent: number;
  paymentFixedFee: number;
  listingFeeDefault: number;
  regulatoryOperatingFeeRate: number;
}

const COUNTRY_CONFIGS: Record<CountryPreset, CountryFeeConfig> = {
  US: {
    name: "United States (USD)",
    currencySymbol: "$",
    currencyCode: "USD",
    paymentRatePercent: 3.0,
    paymentFixedFee: 0.25,
    listingFeeDefault: 0.20,
    regulatoryOperatingFeeRate: 0
  },
  UK: {
    name: "United Kingdom (GBP)",
    currencySymbol: "£",
    currencyCode: "GBP",
    paymentRatePercent: 4.0,
    paymentFixedFee: 0.20,
    listingFeeDefault: 0,
    regulatoryOperatingFeeRate: 0.48
  },
  CA: {
    name: "Canada (CAD)",
    currencySymbol: "$",
    currencyCode: "CAD",
    paymentRatePercent: 3.0,
    paymentFixedFee: 0.25,
    listingFeeDefault: 0,
    regulatoryOperatingFeeRate: 0.50
  },
  AU: {
    name: "Australia (AUD)",
    currencySymbol: "$",
    currencyCode: "AUD",
    paymentRatePercent: 3.0,
    paymentFixedFee: 0.25,
    listingFeeDefault: 0,
    regulatoryOperatingFeeRate: 0
  },
  EU: {
    name: "Eurozone / Europe (EUR)",
    currencySymbol: "€",
    currencyCode: "EUR",
    paymentRatePercent: 4.0,
    paymentFixedFee: 0.30,
    listingFeeDefault: 0,
    regulatoryOperatingFeeRate: 0
  },
  IN: {
    name: "India (INR)",
    currencySymbol: "₹",
    currencyCode: "INR",
    paymentRatePercent: 5.0,
    paymentFixedFee: 25,
    listingFeeDefault: 0,
    regulatoryOperatingFeeRate: 0.05
  },
  CUSTOM: {
    name: "Custom Region",
    currencySymbol: "$",
    currencyCode: "USD",
    paymentRatePercent: 3.0,
    paymentFixedFee: 0.25,
    listingFeeDefault: 0,
    regulatoryOperatingFeeRate: 0
  }
};

export default function EtsyFeeCalculator() {
  const { calc, batch1Calc, batch11, t } = useI18n();
  const [activeTab, setActiveTab] = useState<TabType>("single");
  const [selectedCountry, setSelectedCountry] = useState<CountryPreset>("US");
  const [copied, setCopied] = useState(false);

  // --- PRICING & ITEM INPUTS ---
  const [itemPrice, setItemPrice] = useState<number>(35.0);
  const [shippingCharged, setShippingCharged] = useState<number>(5.0);
  const [giftWrapCharged, setGiftWrapCharged] = useState<number>(0.0);
  const [buyerTaxAmount, setBuyerTaxAmount] = useState<number>(0);
  
  // Costs
  const [itemCost, setItemCost] = useState<number>(10.0); // Production/COGS
  const [shippingCost, setShippingCost] = useState<number>(4.5); // Postage + Packaging
  const [discountPercent, setDiscountPercent] = useState<number>(0.0); // Sale discount %

  // --- ETSY FEE CONFIGURATIONS ---
  const [listingFee, setListingFee] = useState<number>(COUNTRY_CONFIGS.US.listingFeeDefault);
  const [transactionFeeRate, setTransactionFeeRate] = useState<number>(6.5); // 6.5%
  
  // Payment Processing Rate (driven by country or custom)
  const [paymentFeeRate, setPaymentFeeRate] = useState<number>(COUNTRY_CONFIGS.US.paymentRatePercent);
  const [paymentFeeFixed, setPaymentFeeFixed] = useState<number>(COUNTRY_CONFIGS.US.paymentFixedFee);
  const [regulatoryOperatingFeeRate, setRegulatoryOperatingFeeRate] = useState<number>(COUNTRY_CONFIGS.US.regulatoryOperatingFeeRate);

  // Offsite Ads Fee (0%, 12%, or 15%)
  const [offsiteAdsTier, setOffsiteAdsTier] = useState<"none" | "15" | "12">("none");
  
  // Currency Conversion Fee (2.5% if listing in different currency)
  const [hasCurrencyConversion, setHasCurrencyConversion] = useState<boolean>(false);

  // --- BULK / MONTHLY FORECASTER INPUTS ---
  const [monthlySalesVolume, setMonthlySalesVolume] = useState<number>(40);
  const [etsyPlusSubscription, setEtsyPlusSubscription] = useState<boolean>(false);
  const [etsyPlusMonthlyFee, setEtsyPlusMonthlyFee] = useState<number>(10);

  // --- TARGET PROFIT PRICING INPUTS ---
  const [desiredNetProfit, setDesiredNetProfit] = useState<number>(15.0);

  // Handle Country Change
  const handleCountryChange = (country: CountryPreset) => {
    setSelectedCountry(country);
    const config = COUNTRY_CONFIGS[country];
    setListingFee(config.listingFeeDefault);
    setRegulatoryOperatingFeeRate(config.regulatoryOperatingFeeRate);
    setPaymentFeeRate(config.paymentRatePercent);
    setPaymentFeeFixed(config.paymentFixedFee);
    setEtsyPlusMonthlyFee(country === "US" ? 10 : 0);
  };

  const currSymbol = COUNTRY_CONFIGS[selectedCountry]?.currencySymbol || "$";

  // --- SINGLE ITEM CALCULATIONS ---
  const singleItemCalc = useMemo(() => {
    const discountedPrice = Math.max(0, itemPrice * (1 - discountPercent / 100));
    const grossSaleAmount = discountedPrice + shippingCharged + giftWrapCharged;

    // 1. Listing Fee
    const calculatedListingFee = listingFee;

    // 2. Transaction Fee (6.5% of total gross amount charged to buyer)
    const calculatedTransactionFee = grossSaleAmount * (transactionFeeRate / 100);

    // 3. Payment Processing Fee (Rate% * gross + fixed)
    // Payment processing fees are assessed on the order total including tax and shipping.
    const paymentFeeBaseAmount = grossSaleAmount + buyerTaxAmount;
    const calculatedPaymentFee = paymentFeeBaseAmount > 0
      ? (paymentFeeBaseAmount * (paymentFeeRate / 100)) + paymentFeeFixed
      : 0;

    // 4. Offsite Ads Fee
    let offsiteAdsRate = 0;
    if (offsiteAdsTier === "15") offsiteAdsRate = 15;
    if (offsiteAdsTier === "12") offsiteAdsRate = 12;
    const calculatedOffsiteAdsFee = grossSaleAmount * (offsiteAdsRate / 100);

    // 5. Currency Conversion Fee (2.5% of gross if applicable)
    const calculatedCurrencyFee = hasCurrencyConversion ? (grossSaleAmount + buyerTaxAmount) * 0.025 : 0;
    const calculatedRegulatoryOperatingFee = grossSaleAmount * (regulatoryOperatingFeeRate / 100);

    // Total Etsy Fees
    const totalEtsyFees =
      calculatedListingFee +
      calculatedTransactionFee +
      calculatedPaymentFee +
      calculatedOffsiteAdsFee +
      calculatedCurrencyFee +
      calculatedRegulatoryOperatingFee;

    const feePercentageOfSale = grossSaleAmount > 0 ? (totalEtsyFees / grossSaleAmount) * 100 : 0;

    // Total Costs (Item COGS + Shipping & Packaging)
    const totalCOGS = itemCost + shippingCost;

    // Net Profit & Margin
    const netProfit = grossSaleAmount - totalEtsyFees - totalCOGS;
    const profitMargin = grossSaleAmount > 0 ? (netProfit / grossSaleAmount) * 100 : 0;
    const roi = totalCOGS > 0 ? (netProfit / totalCOGS) * 100 : 0;

    // Break-Even Price Calculation
    // Total Revenue R = Price + Shipping + Gift
    // Fees = listing + R*(txRate% + payRate% + adRate% + currRate%) + payFixed
    // Net = R - Fees - COGS = 0
    // R*(1 - combinedFeeRate) = listing + payFixed + COGS
    const combinedRateDecimal = (transactionFeeRate + paymentFeeRate + offsiteAdsRate + regulatoryOperatingFeeRate + (hasCurrencyConversion ? 2.5 : 0)) / 100;
    const fixedFees = listingFee + paymentFeeFixed + totalCOGS + (buyerTaxAmount * (paymentFeeRate / 100 + (hasCurrencyConversion ? 0.025 : 0)));
    const breakEvenGrossRevenue = (1 - combinedRateDecimal) > 0 ? fixedFees / (1 - combinedRateDecimal) : 0;
    const breakEvenListingPrice = Math.max(0, breakEvenGrossRevenue - shippingCharged - giftWrapCharged);

    return {
      discountedPrice,
      grossSaleAmount,
      calculatedListingFee,
      calculatedTransactionFee,
      calculatedPaymentFee,
      calculatedOffsiteAdsFee,
      calculatedCurrencyFee,
      calculatedRegulatoryOperatingFee,
      paymentFeeBaseAmount,
      totalEtsyFees,
      feePercentageOfSale,
      totalCOGS,
      netProfit,
      profitMargin,
      roi,
      breakEvenListingPrice
    };
  }, [
    itemPrice, shippingCharged, giftWrapCharged, itemCost, shippingCost, discountPercent,
    listingFee, transactionFeeRate, paymentFeeRate, paymentFeeFixed, offsiteAdsTier, hasCurrencyConversion, regulatoryOperatingFeeRate, buyerTaxAmount
  ]);

  // --- TARGET PROFIT PRICE CALCULATOR ---
  const targetPriceCalc = useMemo(() => {
    // We want Net Profit = DesiredNetProfit
    // Net = Gross - Fees - COGS = DesiredNetProfit
    // Gross*(1 - combinedRate) - (listing + payFixed + COGS) = DesiredNetProfit
    // Gross = (DesiredNetProfit + listing + payFixed + COGS) / (1 - combinedRate)
    const offsiteAdsRate = offsiteAdsTier === "15" ? 15 : offsiteAdsTier === "12" ? 12 : 0;
    const combinedRateDecimal = (transactionFeeRate + paymentFeeRate + offsiteAdsRate + regulatoryOperatingFeeRate + (hasCurrencyConversion ? 2.5 : 0)) / 100;
    const totalCOGS = itemCost + shippingCost;
    const requiredGross = (1 - combinedRateDecimal) > 0 
      ? (desiredNetProfit + listingFee + paymentFeeFixed + totalCOGS) / (1 - combinedRateDecimal) 
      : 0;
    const suggestedItemPrice = Math.max(0, requiredGross - shippingCharged - giftWrapCharged);

    return {
      requiredGross,
      suggestedItemPrice
    };
  }, [
    desiredNetProfit, itemCost, shippingCost, listingFee, paymentFeeFixed,
    transactionFeeRate, paymentFeeRate, offsiteAdsTier, hasCurrencyConversion, shippingCharged, giftWrapCharged, regulatoryOperatingFeeRate, buyerTaxAmount
  ]);

  // --- BULK MONTHLY FORECAST CALCULATIONS ---
  const bulkForecastCalc = useMemo(() => {
    const monthlyVolume = Math.max(0, monthlySalesVolume);
    const grossMonthlySales = singleItemCalc.grossSaleAmount * monthlyVolume;
    const totalEtsyFeesMonthly = singleItemCalc.totalEtsyFees * monthlyVolume + (etsyPlusSubscription ? etsyPlusMonthlyFee : 0);
    const totalCogsMonthly = singleItemCalc.totalCOGS * monthlyVolume;
    const netProfitMonthly = grossMonthlySales - totalEtsyFeesMonthly - totalCogsMonthly;
    const annualNetProfit = netProfitMonthly * 12;

    return {
      monthlyVolume,
      grossMonthlySales,
      totalEtsyFeesMonthly,
      totalCogsMonthly,
      netProfitMonthly,
      annualNetProfit
    };
  }, [singleItemCalc, monthlySalesVolume, etsyPlusSubscription, etsyPlusMonthlyFee]);

  // Format currency helper
  const fmt = (val: number) => {
    return `${currSymbol}${val.toFixed(2)}`;
  };

  // Copy Summary Handler
  const copySummaryToClipboard = () => {
    const text = `🛒 Etsy Seller Fee & Profit Calculation Summary (${COUNTRY_CONFIGS[selectedCountry].name}):
----------------------------------------------------------------------
Item Listing Price: ${fmt(itemPrice)} (Discounted: ${fmt(singleItemCalc.discountedPrice)})
Shipping Charged to Buyer: ${fmt(shippingCharged)}
Buyer Tax Included in Processing Base: ${fmt(buyerTaxAmount)}
Gross Sale Total: ${fmt(singleItemCalc.grossSaleAmount)}

💸 Etsy Fee Breakdown:
- Listing Fee: ${fmt(singleItemCalc.calculatedListingFee)}
- Transaction Fee (${transactionFeeRate}%): ${fmt(singleItemCalc.calculatedTransactionFee)}
- Payment Processing (${paymentFeeRate}% + ${fmt(paymentFeeFixed)}): ${fmt(singleItemCalc.calculatedPaymentFee)}
- Regulatory Operating Fee (${regulatoryOperatingFeeRate}%): ${fmt(singleItemCalc.calculatedRegulatoryOperatingFee)}
${singleItemCalc.calculatedOffsiteAdsFee > 0 ? `- Offsite Ads Fee: ${fmt(singleItemCalc.calculatedOffsiteAdsFee)}\n` : ""}${singleItemCalc.calculatedCurrencyFee > 0 ? `- Currency Conversion Fee (2.5%): ${fmt(singleItemCalc.calculatedCurrencyFee)}\n` : ""}----------------------------------------------------------------------
Total Etsy Fees: ${fmt(singleItemCalc.totalEtsyFees)} (${singleItemCalc.feePercentageOfSale.toFixed(1)}% of sale)
Item Production & Shipping COGS: ${fmt(singleItemCalc.totalCOGS)}

💰 Net Profit per Sale: ${fmt(singleItemCalc.netProfit)}
Net Profit Margin: ${singleItemCalc.profitMargin.toFixed(1)}%
Return on Investment (ROI): ${singleItemCalc.roi.toFixed(1)}%
Break-Even Item Price: ${fmt(singleItemCalc.breakEvenListingPrice)}

Generated via RevaTools Kit Etsy Seller Fee Calculator`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fade-in text-slate-800">
      
      {/* TOP BAR / NAVIGATION TABS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-2 border border-slate-200/80 rounded-2xl shadow-sm">
        <div className="flex items-center space-x-1.5 w-full sm:w-auto overflow-x-auto p-1">
          <button
            onClick={() => setActiveTab("single")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "single"
                ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
            }`}
          >
            <Calculator className="w-4 h-4 text-orange-400" />
            <span>{batch1Calc.singleProduct}</span>
          </button>

          <button
            onClick={() => setActiveTab("target")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "target"
                ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{batch1Calc.targetProfitMargin}</span>
          </button>

          <button
            onClick={() => setActiveTab("bulk")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "bulk"
                ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
            }`}
          >
            <BarChart2 className="w-4 h-4 text-emerald-400" />
            <span>{batch1Calc.forecaster}</span>
          </button>

          <button
            onClick={() => setActiveTab("guide")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "guide"
                ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
            }`}
          >
            <HelpCircle className="w-4 h-4 text-indigo-400" />
            <span>{batch1Calc.fbaGuideTips}</span>
          </button>
        </div>

        {/* COPY REPORT ACTION */}
        <div className="flex items-center space-x-2 w-full sm:w-auto justify-end px-2">
          <button
            onClick={copySummaryToClipboard}
            className="flex items-center space-x-2 px-3.5 py-2 text-xs font-bold bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200 rounded-xl transition-all cursor-pointer"
          >
            {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-orange-600" />}
            <span>{copied ? (batch1Calc.copiedToClipboard || calc.copied || "Copied Report!") : (batch1Calc.copyReportSummary || calc.copy || "Copy Report Summary")}</span>
          </button>
        </div>
      </div>

      {/* COUNTRY REGION SELECTOR BANNER */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 p-5 rounded-2xl text-white shadow-lg space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">{batch1Calc.selectShopLocation || "Select Shop Location / Payment Region"}</h2>
              <p className="text-xs text-orange-100 mt-0.5">
                {batch1Calc.selectShopLocationDesc || "Automatically configures localized Etsy payment processing rates and currency symbols."}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-1 md:pb-0">
            {(Object.keys(COUNTRY_CONFIGS) as CountryPreset[]).map((code) => (
              <button
                key={code}
                onClick={() => handleCountryChange(code)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${
                  selectedCountry === code
                    ? "bg-white text-orange-600 border-white shadow-sm"
                    : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TAB 1: PER-ITEM PROFIT CALCULATOR */}
      {activeTab === "single" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: INPUT CONTROLS (7 COLS) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* ITEM PRICING & REVENUE */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
                <div className="p-2 bg-orange-50 text-orange-600 rounded-xl">
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">1. Item Pricing & Buyer Charges</h3>
                  <p className="text-xs text-slate-500">{batch11.priceListedOnEtsy}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch1Calc.listingItemPrice || calc.sellingPrice || "Listing Price"} ({currSymbol})
                  </label>
                  <NumericInput
                    min={0}
                    step="0.01"
                    value={itemPrice}
                    onValueChange={setItemPrice}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch1Calc.shippingCharged || "Shipping Charged to Buyer"} ({currSymbol})
                  </label>
                  <NumericInput
                    min={0}
                    step="0.01"
                    value={shippingCharged}
                    onValueChange={setShippingCharged}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch1Calc.giftWrapCharged || "Gift Wrap Charged"} ({currSymbol})
                  </label>
                  <NumericInput
                    min={0}
                    step="0.01"
                    value={giftWrapCharged}
                    onValueChange={setGiftWrapCharged}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Buyer Tax Amount (optional) ({currSymbol})</label>
                  <NumericInput min={0} step="0.01" value={buyerTaxAmount} onValueChange={setBuyerTaxAmount} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none bg-slate-50/50" />
                  <p className="text-[10px] text-slate-500 mt-1">Enter tax charged separately by Etsy, if known. This is included in the payment-processing fee base only, not seller revenue. Do not duplicate tax already included in your item price.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch1Calc.discountsApplied || calc.discountPercent || "Sale Discount / Coupon"} (%)
                  </label>
                  <NumericInput
                    min={0}
                    max={100}
                    step="1"
                    value={discountPercent}
                    onValueChange={setDiscountPercent}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none bg-slate-50/50"
                  />
                </div>
              </div>
            </div>

            {/* ITEM COSTS (COGS) */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
                <div className="p-2 bg-slate-100 text-slate-700 rounded-xl">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{batch1Calc.itemProductionCosts || "2. Seller Expenses & Cost of Goods Sold (COGS)"}</h3>
                  <p className="text-xs text-slate-500">Materials, labor, packaging, and actual shipping cost</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch1Calc.itemCost || calc.costPrice || "Item Material & Production Cost"} ({currSymbol})
                  </label>
                  <NumericInput
                    min={0}
                    step="0.01"
                    value={itemCost}
                    onValueChange={setItemCost}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch1Calc.shippingToAmazon || "Actual Shipping & Packaging Cost"} ({currSymbol})
                  </label>
                  <NumericInput
                    min={0}
                    step="0.01"
                    value={shippingCost}
                    onValueChange={setShippingCost}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none bg-slate-50/50"
                  />
                </div>
              </div>
            </div>

            {/* ETSY FEE CONFIGURATION */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-orange-500/20 text-orange-400 rounded-xl">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{batch1Calc.etsyFeeTiers || "3. Etsy Platform & Processing Fees"}</h3>
                    <p className="text-xs text-slate-400">Transaction, payment, listing & offsite ads options</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {batch1Calc.etsyListingFee || batch1Calc.standardListingFee || "Etsy Listing Fee"} ({currSymbol})
                  </label>
                  <NumericInput
                    min={0}
                    step="0.01"
                    value={listingFee}
                    onValueChange={setListingFee}
                    className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {batch1Calc.etsyTransactionFee || "Transaction Fee Rate"} (%)
                  </label>
                  <NumericInput
                    min={0}
                    step="0.1"
                    value={transactionFeeRate}
                    onValueChange={setTransactionFeeRate}
                    className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {batch1Calc.etsyPaymentFee || batch1Calc.paymentProcessingFee || "Payment Processing"} (%)
                  </label>
                  <NumericInput
                    min={0}
                    step="0.1"
                    value={paymentFeeRate}
                    onValueChange={setPaymentFeeRate}
                    className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {batch1Calc.etsyPaymentFee || batch1Calc.paymentProcessingFee || "Payment Fixed Fee"} ({currSymbol})
                  </label>
                  <NumericInput
                    min={0}
                    step="0.01"
                    value={paymentFeeFixed}
                    onValueChange={setPaymentFeeFixed}
                    className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Regulatory Operating Fee (%)</label>
                  <NumericInput min={0} step="0.01" value={regulatoryOperatingFeeRate} onValueChange={setRegulatoryOperatingFeeRate} className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl outline-none" />
                </div>
              </div>
              <p className="text-[10px] leading-relaxed text-slate-400">Etsy’s listing fee is USD $0.20. For non-US shops, enter its current equivalent in your account currency above. Canada and Australia payment rates can be higher for international orders. VAT on seller fees, deposit fees, buyer taxes and refunds are not included.</p>
              <p className="text-[10px] leading-relaxed text-slate-400">Regulatory fee presets: India 0.05%, Canada 0.50%, UK 0.48%. EU rates vary by country; set the exact rate manually where applicable. See the <a href="https://www.etsy.com/legal/fees/" target="_blank" rel="noopener noreferrer" className="underline">current Etsy fee policy</a> before relying on the estimate.</p>

              <div className="pt-2 border-t border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-300">{batch11.etsyOffsiteAdsFee}</span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setOffsiteAdsTier("none")}
                      className={`px-3 py-1 text-xs font-bold rounded-lg transition-all border ${
                        offsiteAdsTier === "none"
                          ? "bg-orange-500 text-white border-orange-400"
                          : "bg-slate-800 text-slate-300 border-slate-700"
                      }`}
                    >
                      Disabled (0%)
                    </button>
                    <button
                      onClick={() => setOffsiteAdsTier("15")}
                      className={`px-3 py-1 text-xs font-bold rounded-lg transition-all border ${
                        offsiteAdsTier === "15"
                          ? "bg-orange-500 text-white border-orange-400"
                          : "bg-slate-800 text-slate-300 border-slate-700"
                      }`}
                    >
                      Under $10k (15%)
                    </button>
                    <button
                      onClick={() => setOffsiteAdsTier("12")}
                      className={`px-3 py-1 text-xs font-bold rounded-lg transition-all border ${
                        offsiteAdsTier === "12"
                          ? "bg-orange-500 text-white border-orange-400"
                          : "bg-slate-800 text-slate-300 border-slate-700"
                      }`}
                    >
                      Over $10k (12%)
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">Currency Conversion Fee (2.5%)</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasCurrencyConversion}
                      onChange={(e) => setHasCurrencyConversion(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500"></div>
                  </label>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: PROFIT SUMMARY & BREAKDOWN (5 COLS) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* HERO PROFIT CARD */}
            <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 text-white rounded-2xl p-6 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <ShoppingBag className="w-48 h-48 text-orange-400" />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-400">{batch1Calc.netProfit}</span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold border ${
                    singleItemCalc.netProfit > 0 
                      ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" 
                      : "bg-rose-500/10 text-rose-300 border-rose-500/20"
                  }`}>
                    Margin: {singleItemCalc.profitMargin.toFixed(1)}%
                  </span>
                </div>
                <div className={`text-4xl font-extrabold mt-2 tracking-tight ${
                  singleItemCalc.netProfit > 0 ? "text-emerald-400" : "text-rose-400"
                }`}>
                  {fmt(singleItemCalc.netProfit)}
                  <span className="text-sm font-normal text-slate-400"> / item</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                <div>
                  <div className="text-xs text-slate-400">{batch1Calc.totalRevenue}</div>
                  <div className="text-lg font-bold text-white mt-0.5">{fmt(singleItemCalc.grossSaleAmount)}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">{batch1Calc.etsyFeeTiers}</div>
                  <div className="text-lg font-bold text-orange-400 mt-0.5">
                    {fmt(singleItemCalc.totalEtsyFees)} ({singleItemCalc.feePercentageOfSale.toFixed(1)}%)
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Seller COGS & Shipping</span>
                  <span className="font-bold text-white">{fmt(singleItemCalc.totalCOGS)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{batch1Calc.roi || "Return on Investment (ROI)"}</span>
                  <span className="font-bold text-orange-400">{singleItemCalc.roi.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between text-xs pt-1 border-t border-slate-700">
                  <span className="text-slate-300">Minimum Break-Even Price</span>
                  <span className="font-bold text-amber-300">{fmt(singleItemCalc.breakEvenListingPrice)}</span>
                </div>
              </div>
            </div>

            {/* ITEMIZED FEE BREAKDOWN TABLE */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <PieChart className="w-4 h-4 text-orange-600" />
                <span>{batch1Calc.singleItemProfitBreakdown || calc.breakdown || "Itemized Fee & Expense Breakdown"}</span>
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600">{batch1Calc.etsyListingFee}</span>
                  <span className="font-semibold text-slate-900">{fmt(singleItemCalc.calculatedListingFee)}</span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600">{batch1Calc.etsyTransactionFee || "Transaction Fee"} (6.5%)</span>
                  <span className="font-semibold text-slate-900">{fmt(singleItemCalc.calculatedTransactionFee)}</span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600">{batch1Calc.etsyPaymentFee || batch1Calc.paymentProcessingFee || "Payment Processing"} ({paymentFeeRate}% + {fmt(paymentFeeFixed)})</span>
                  <span className="font-semibold text-slate-900">{fmt(singleItemCalc.calculatedPaymentFee)}</span>
                </div>

                {singleItemCalc.calculatedOffsiteAdsFee > 0 && (
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-600">{batch1Calc.offsiteAdsFee}</span>
                    <span className="font-semibold text-slate-900">{fmt(singleItemCalc.calculatedOffsiteAdsFee)}</span>
                  </div>
                )}

                {singleItemCalc.calculatedCurrencyFee > 0 && (
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-600">{batch1Calc.currencyConversion || "Currency Conversion"} (2.5%)</span>
                    <span className="font-semibold text-slate-900">{fmt(singleItemCalc.calculatedCurrencyFee)}</span>
                  </div>
                )}

                {singleItemCalc.calculatedRegulatoryOperatingFee > 0 && (
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-600">Regulatory Operating Fee ({regulatoryOperatingFeeRate}%)</span>
                    <span className="font-semibold text-slate-900">{fmt(singleItemCalc.calculatedRegulatoryOperatingFee)}</span>
                  </div>
                )}

                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600">Seller COGS (Item + Packaging)</span>
                  <span className="font-semibold text-slate-900">{fmt(singleItemCalc.totalCOGS)}</span>
                </div>

                <div className="flex justify-between py-2 pt-3 font-bold text-sm text-slate-900 border-t-2 border-slate-200">
                  <span>{batch1Calc.netProfit}</span>
                  <span className={singleItemCalc.netProfit > 0 ? "text-emerald-600" : "text-rose-600"}>
                    {fmt(singleItemCalc.netProfit)}
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: TARGET PROFIT PRICING */}
      {activeTab === "target" && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="max-w-2xl space-y-1">
            <h3 className="text-lg font-bold text-slate-900">{batch1Calc.targetProfitPricingEngine}</h3>
            <p className="text-xs text-slate-500">
              Specify your desired net profit per sale, and let our algorithm compute the required Etsy listing price.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {batch1Calc.targetProfitMargin || "Desired Net Profit Per Sale"} ({currSymbol})
                </label>
                <NumericInput
                  min={0}
                  step="1"
                  value={desiredNetProfit}
                  onValueChange={setDesiredNetProfit}
                  className="w-full px-4 py-3 text-base font-bold border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none bg-slate-50/50"
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-200 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">Current COGS & Shipping Cost:</span>
                  <span className="font-bold text-slate-900">{fmt(singleItemCalc.totalCOGS)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Shipping Charged to Buyer:</span>
                  <span className="font-bold text-slate-900">{fmt(shippingCharged)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Combined Etsy Fee Rate:</span>
                  <span className="font-bold text-orange-600">
                    {(transactionFeeRate + paymentFeeRate + regulatoryOperatingFeeRate + (offsiteAdsTier === "15" ? 15 : offsiteAdsTier === "12" ? 12 : 0) + (hasCurrencyConversion ? 2.5 : 0)).toFixed(2)}% + {fmt(listingFee + paymentFeeFixed)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 rounded-2xl text-white shadow-lg space-y-4 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-100">{batch1Calc.sellingPrice}</span>
              <div className="text-5xl font-extrabold text-white">
                {fmt(targetPriceCalc.suggestedItemPrice)}
              </div>
              <p className="text-xs text-orange-100 max-w-xs mx-auto">
                Listing at <strong>{fmt(targetPriceCalc.suggestedItemPrice)}</strong> estimates the price needed to reach <strong>{fmt(desiredNetProfit)}</strong> net profit after the selected Etsy fees and production costs.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BULK MONTHLY FORECASTER */}
      {activeTab === "bulk" && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{batch1Calc.bulkVolumeMonthly || "Monthly Sales Volume & Profit Forecaster"}</h3>
              <p className="text-xs text-slate-500">
                Project monthly earnings, total platform fee deductions, and annual net profit based on order volume.
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold text-slate-700">Estimated Sales / Month:</span>
                <NumericInput
                  min={0}
                  integer
                  value={monthlySalesVolume}
                  onValueChange={setMonthlySalesVolume}
                  className="w-24 px-3 py-1.5 text-sm font-bold border border-slate-300 rounded-xl outline-none"
                />
              </div>

              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={etsyPlusSubscription}
                  onChange={(e) => setEtsyPlusSubscription(e.target.checked)}
                  className="rounded text-orange-600 focus:ring-orange-500"
                />
                <span>Etsy Plus subscription</span>
              </label>
              {etsyPlusSubscription && (
                <div className="flex items-center gap-2 mt-3">
                  <label className="text-xs text-slate-500">Monthly fee ({currSymbol})</label>
                  <NumericInput min={0} step="0.01" value={etsyPlusMonthlyFee} onValueChange={setEtsyPlusMonthlyFee} className="w-28 px-3 py-1.5 text-sm font-bold border border-slate-300 rounded-xl outline-none" />
                  <p className="text-[10px] text-slate-400">US base fee is $10 USD/month; enter the local equivalent for other currencies.</p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
              <div className="text-xs font-bold text-slate-500 uppercase">{batch1Calc.totalRevenue}</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">{fmt(bulkForecastCalc.grossMonthlySales)}</div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
              <div className="text-xs font-bold text-slate-500 uppercase">{batch1Calc.etsyFeeTiers}</div>
              <div className="text-2xl font-extrabold text-orange-600 mt-1">{fmt(bulkForecastCalc.totalEtsyFeesMonthly)}</div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
              <div className="text-xs font-bold text-slate-500 uppercase">{batch1Calc.netMonthlyProfit}</div>
              <div className="text-2xl font-extrabold text-emerald-600 mt-1">{fmt(bulkForecastCalc.netProfitMonthly)}</div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
              <div className="text-xs font-bold text-slate-500 uppercase">{batch1Calc.yearlyEst}</div>
              <div className="text-2xl font-extrabold text-indigo-600 mt-1">{fmt(bulkForecastCalc.annualNetProfit)}</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ETSY FEE GUIDE */}
      {activeTab === "guide" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-orange-600 font-bold text-sm">
              <ShieldCheck className="w-5 h-5" />
              <span>{batch11.standardEtsyFeeExplained}</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li><strong>Listing Fee (USD $0.20):</strong> Charged when a listing is published or renewed. Additional quantities sold can trigger extra listing fees. Non-US sellers should enter the current account-currency equivalent.</li>
              <li><strong>Transaction Fee (6.5%):</strong> Applied to the total order amount (listing price + shipping charged + gift wrap).</li>
              <li><strong>Payment Processing:</strong> Rates depend on the seller’s bank country and may be higher for international orders.</li>
              <li><strong>Regulatory Operating Fee:</strong> A country-specific percentage applies in some markets, including India, Canada and the UK. EU rates vary by country.</li>
              <li><strong>Offsite Ads (12% - 15%):</strong> Etsy advertises your items on Google, Facebook, and Bing. You only pay when an ad leads directly to a sale.</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-amber-600 font-bold text-sm">
              <Zap className="w-5 h-5" />
              <span>{batch11.sellerProfitOptimizationTips}</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li><strong>Factor Shipping into Item Price:</strong> Offering "Free Shipping" by building shipping costs into the item price increases Etsy search visibility.</li>
              <li><strong>Multi-quantity Listings:</strong> Additional quantities sold from a listing can incur an extra USD $0.20 listing fee per quantity.</li>
              <li><strong>Monitor Offsite Ads Threshold:</strong> Sellers earning over $10,000 annually pay a reduced 12% offsite ad fee instead of 15%.</li>
            </ul>
          </div>
        </div>
      )}

    </div>
  );
}

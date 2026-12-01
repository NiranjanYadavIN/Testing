import React, { useState, useMemo } from "react";
import {
  Calculator,
  ShoppingBag,
  DollarSign,
  Percent,
  TrendingUp,
  Package,
  Truck,
  Layers,
  Sparkles,
  Copy,
  CheckCircle,
  RefreshCw,
  Sliders,
  HelpCircle,
  ShieldCheck,
  BarChart2,
  Box,
  Scale,
  Calendar,
  AlertTriangle,
  ArrowRight,
  Target,
  Tag
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

type MarketplacePreset = "US" | "UK" | "CA" | "DE" | "CUSTOM";
type TabType = "single" | "bulk" | "target" | "guide";

interface MarketplaceConfig {
  name: string;
  currencySymbol: string;
  currencyCode: string;
  defaultReferralRate: number;
  standardStorageRate: number; // per cubic foot per month (Jan-Sep)
  peakStorageRate: number; // per cubic foot per month (Oct-Dec)
  minimumReferralFeeDefault: number;
}

const MARKETPLACE_CONFIGS: Record<MarketplacePreset, MarketplaceConfig> = {
  US: {
    name: "Amazon US (USD)",
    currencySymbol: "$",
    currencyCode: "USD",
    defaultReferralRate: 15.0,
    standardStorageRate: 0.87,
    peakStorageRate: 2.40,
    minimumReferralFeeDefault: 0.30
  },
  UK: {
    name: "Amazon UK (GBP)",
    currencySymbol: "£",
    currencyCode: "GBP",
    defaultReferralRate: 15.3,
    standardStorageRate: 0.69,
    peakStorageRate: 0.98,
    minimumReferralFeeDefault: 0
  },
  CA: {
    name: "Amazon Canada (CAD)",
    currencySymbol: "$",
    currencyCode: "CAD",
    defaultReferralRate: 15.0,
    standardStorageRate: 0.95,
    peakStorageRate: 2.65,
    minimumReferralFeeDefault: 0
  },
  DE: {
    name: "Amazon Germany / EU (EUR)",
    currencySymbol: "€",
    currencyCode: "EUR",
    defaultReferralRate: 15.0,
    standardStorageRate: 0.75,
    peakStorageRate: 1.10,
    minimumReferralFeeDefault: 0
  },
  CUSTOM: {
    name: "Custom Marketplace",
    currencySymbol: "$",
    currencyCode: "USD",
    defaultReferralRate: 15.0,
    standardStorageRate: 0.87,
    peakStorageRate: 2.40,
    minimumReferralFeeDefault: 0
  }
};

interface CategoryPreset {
  id: string;
  name: string;
  rateDescription: string;
  calculateReferral: (price: number) => number;
}

const CATEGORY_PRESETS: CategoryPreset[] = [
  {
    id: "general",
    name: "Standard / Everything Else (15%)",
    rateDescription: "15% of total sales price",
    calculateReferral: (p) => p * 0.15
  },
  {
    id: "apparel",
    name: "Clothing & Apparel (5% - 17%)",
    rateDescription: "5% for ≤$15, 10% for $15-$20, 17% for >$20",
    calculateReferral: (p) => {
      if (p <= 15) return p * 0.05;
      if (p <= 20) return p * 0.10;
      return p * 0.17;
    }
  },
  {
    id: "beauty",
    name: "Beauty, Health & Personal Care (8% - 15%)",
    rateDescription: "8% for items ≤$10, 15% for items >$10",
    calculateReferral: (p) => (p <= 10 ? p * 0.08 : p * 0.15)
  },
  {
    id: "baby",
    name: "Baby Products (8% - 15%)",
    rateDescription: "8% for items ≤$10, 15% for items >$10",
    calculateReferral: (p) => (p <= 10 ? p * 0.08 : p * 0.15)
  },
  {
    id: "electronics",
    name: "Consumer Electronics (8%)",
    rateDescription: "8% of total sales price",
    calculateReferral: (p) => p * 0.08
  },
  {
    id: "device_acc",
    name: "Amazon Device Accessories (45%)",
    rateDescription: "45% of total sales price",
    calculateReferral: (p) => p * 0.45
  },
  {
    id: "home_kitchen",
    name: "Home, Kitchen & Dining (15%)",
    rateDescription: "15% of total sales price",
    calculateReferral: (p) => p * 0.15
  },
  {
    id: "jewelry",
    name: "Jewelry (20% for first $250, 5% above)",
    rateDescription: "20% on first $250, 5% on remainder",
    calculateReferral: (p) => {
      if (p <= 250) return p * 0.20;
      return 250 * 0.20 + (p - 250) * 0.05;
    }
  },
  {
    id: "sports",
    name: "Sports & Outdoors (15%)",
    rateDescription: "15% of total sales price",
    calculateReferral: (p) => p * 0.15
  },
  {
    id: "toys",
    name: "Toys & Games (15%)",
    rateDescription: "15% of total sales price",
    calculateReferral: (p) => p * 0.15
  },
  {
    id: "books",
    name: "Books & Media (15% + $1.80 Closing)",
    rateDescription: "15% plus $1.80 closing fee",
    calculateReferral: (p) => p * 0.15 + 1.80
  },
  {
    id: "grocery",
    name: "Grocery & Gourmet Food (8% - 15%)",
    rateDescription: "8% for items ≤$15, 15% for items >$15",
    calculateReferral: (p) => (p <= 15 ? p * 0.08 : p * 0.15)
  },
  {
    id: "automotive",
    name: "Automotive & Powersports (12%)",
    rateDescription: "12% of total sales price",
    calculateReferral: (p) => p * 0.12
  }
];

type SizeTier = "small_std" | "large_std" | "small_oversize" | "medium_oversize" | "large_oversize" | "special_oversize";

const SIZE_TIERS: Record<SizeTier, { name: string; baseFee: number; maxWeightLb: number; maxDimensions: string }> = {
  small_std: {
    name: "Small Standard (≤15\"×12\"×0.75\", ≤16 oz)",
    baseFee: 3.22,
    maxWeightLb: 1.0,
    maxDimensions: "15\" × 12\" × 0.75\""
  },
  large_std: {
    name: "Large Standard (≤18\"×14\"×8\", ≤20 lbs)",
    baseFee: 4.15,
    maxWeightLb: 20.0,
    maxDimensions: "18\" × 14\" × 8\""
  },
  small_oversize: {
    name: "Small Oversize (≤60\" longest, ≤70 lbs)",
    baseFee: 9.73,
    maxWeightLb: 70.0,
    maxDimensions: "60\" longest side"
  },
  medium_oversize: {
    name: "Medium Oversize (≤108\" longest, ≤150 lbs)",
    baseFee: 19.05,
    maxWeightLb: 150.0,
    maxDimensions: "108\" longest side"
  },
  large_oversize: {
    name: "Large Oversize (≤108\" longest, ≤150 lbs)",
    baseFee: 89.98,
    maxWeightLb: 150.0,
    maxDimensions: "108\" longest side"
  },
  special_oversize: {
    name: "Special Oversize (>108\", >150 lbs)",
    baseFee: 158.49,
    maxWeightLb: 300.0,
    maxDimensions: ">108\" or >150 lbs"
  }
};

export default function AmazonFbaCalculator() {
  const { calc, batch1Calc, t, batch9, batch12, batch15 } = useI18n();
  const [activeTab, setActiveTab] = useState<TabType>("single");
  const [selectedMarketplace, setSelectedMarketplace] = useState<MarketplacePreset>("US");
  const [minimumReferralFee, setMinimumReferralFee] = useState<number>(MARKETPLACE_CONFIGS.US.minimumReferralFeeDefault);
  const [copied, setCopied] = useState(false);

  // --- PRODUCT PRICING & SPECS ---
  const [itemPrice, setItemPrice] = useState<number>(34.99);
  const [shippingCharged, setShippingCharged] = useState<number>(0.0); // For FBM or customer shipping
  const [selectedCategory, setSelectedCategory] = useState<string>("general");
  const [customReferralRate, setCustomReferralRate] = useState<number>(15.0);
  const [isCustomCategory, setIsCustomCategory] = useState<boolean>(false);

  // Dimensions & Weight
  const [lengthIn, setLengthIn] = useState<number>(10.0);
  const [widthIn, setWidthIn] = useState<number>(8.0);
  const [heightIn, setHeightIn] = useState<number>(2.5);
  const [weightLb, setWeightLb] = useState<number>(1.2); // pounds
  const [manualSizeTier, setManualSizeTier] = useState<SizeTier>("large_std");
  const [useAutoTier, setUseAutoTier] = useState<boolean>(true);
  const [customFbaFeePerUnit, setCustomFbaFeePerUnit] = useState<number>(0);
  const [customStorageRatePerCuFt, setCustomStorageRatePerCuFt] = useState<number>(0);

  // --- COSTS (COGS & LOGISTICS) ---
  const [unitCost, setUnitCost] = useState<number>(8.50); // Manufacturing/Supplier COGS
  const [inboundShipping, setInboundShipping] = useState<number>(1.50); // Freight to FBA warehouse
  const [fbaPrepCost, setFbaPrepCost] = useState<number>(0.30); // Polybag, barcode labeling, bubble wrap
  const [ppcAdSpendPerUnit, setPpcAdSpendPerUnit] = useState<number>(4.00); // Ad cost / TACoS per sale
  const [returnRatePercent, setReturnRatePercent] = useState<number>(3.0); // Estimated customer return %
  const [lowInventoryFeePerUnit, setLowInventoryFeePerUnit] = useState<number>(0);
  const [inboundPlacementFeePerUnit, setInboundPlacementFeePerUnit] = useState<number>(0);

  // --- STORAGE OPTIONS ---
  const [storageSeason, setStorageSeason] = useState<"standard" | "peak">("standard"); // Jan-Sep vs Oct-Dec
  const [storageMonths, setStorageMonths] = useState<number>(1); // Average months in warehouse before sale

  // --- FBM ALTERNATIVE INPUTS ---
  const [fbmShippingCost, setFbmShippingCost] = useState<number>(5.80);
  const [fbmPackagingCost, setFbmPackagingCost] = useState<number>(1.20);

  // --- BULK / FORECAST INPUTS ---
  const [monthlyUnitsSold, setMonthlyUnitsSold] = useState<number>(150);
  const [monthlyAccountFee, setMonthlyAccountFee] = useState<number>(39.99); // Pro Merchant $39.99/mo

  // --- TARGET PROFIT PRICING INPUTS ---
  const [targetProfitType, setTargetProfitType] = useState<"margin" | "dollar">("margin");
  const [desiredMarginPercent, setDesiredMarginPercent] = useState<number>(30.0); // 30% margin
  const [desiredNetDollar, setDesiredNetDollar] = useState<number>(10.00); // $10 profit

  const currency = MARKETPLACE_CONFIGS[selectedMarketplace].currencySymbol;

  // --- AUTO SIZE TIER CALCULATION ---
  const detectedSizeTier: SizeTier = useMemo(() => {
    const sorted = [lengthIn, widthIn, heightIn].sort((a, b) => b - a);
    const longest = sorted[0] || 0;
    const median = sorted[1] || 0;
    const shortest = sorted[2] || 0;

    // Small standard: max 15" x 12" x 0.75", max 16 oz (1.0 lb)
    if (longest <= 15 && median <= 12 && shortest <= 0.75 && weightLb <= 1.0) {
      return "small_std";
    }
    // Large standard: max 18" x 14" x 8", max 20 lbs
    if (longest <= 18 && median <= 14 && shortest <= 8 && weightLb <= 20.0) {
      return "large_std";
    }
    // Legacy US oversize reference tiers use length plus girth.
    const lengthPlusGirth = longest + 2 * (median + shortest);
    if (longest <= 60 && median <= 30 && lengthPlusGirth <= 130 && weightLb <= 70.0) {
      return "small_oversize";
    }
    if (longest <= 108 && lengthPlusGirth <= 130 && weightLb <= 150.0) {
      return "medium_oversize";
    }
    if (longest <= 108 && lengthPlusGirth <= 165 && weightLb <= 150.0) {
      return "large_oversize";
    }
    return "special_oversize";
  }, [lengthIn, widthIn, heightIn, weightLb]);

  const activeSizeTier = useAutoTier ? detectedSizeTier : manualSizeTier;

  // --- FBA FULFILLMENT FEE ESTIMATOR ---
  const calculatedFbaFulfillmentFee = useMemo(() => {
    const tier = SIZE_TIERS[activeSizeTier];
    let fee = tier.baseFee;

    // Adjust based on weight increments for large standard & oversize
    if (activeSizeTier === "large_std") {
      if (weightLb > 1.0 && weightLb <= 1.5) fee = 4.75;
      else if (weightLb > 1.5 && weightLb <= 2.0) fee = 5.40;
      else if (weightLb > 2.0 && weightLb <= 3.0) fee = 6.10;
      else if (weightLb > 3.0) {
        fee = 6.10 + Math.ceil(weightLb - 3.0) * 0.38;
      }
    } else if (activeSizeTier === "small_oversize") {
      if (weightLb > 2.0) {
        fee = 9.73 + Math.ceil(weightLb - 2.0) * 0.42;
      }
    } else if (activeSizeTier === "medium_oversize") {
      if (weightLb > 2.0) {
        fee = 19.05 + Math.ceil(weightLb - 2.0) * 0.42;
      }
    }

    return customFbaFeePerUnit > 0 ? customFbaFeePerUnit : fee;
  }, [activeSizeTier, weightLb, customFbaFeePerUnit]);

  // --- CUBIC FEET & STORAGE FEE ---
  const cubicFeet = useMemo(() => {
    const volumeCuIn = lengthIn * widthIn * heightIn;
    return Math.max(0.001, volumeCuIn / 1728);
  }, [lengthIn, widthIn, heightIn]);

  const monthlyStorageFeePerUnit = useMemo(() => {
    const presetRate =
      storageSeason === "standard"
        ? MARKETPLACE_CONFIGS[selectedMarketplace].standardStorageRate
        : MARKETPLACE_CONFIGS[selectedMarketplace].peakStorageRate;
    const rate = customStorageRatePerCuFt > 0 ? customStorageRatePerCuFt : presetRate;
    return cubicFeet * rate * storageMonths;
  }, [cubicFeet, storageSeason, storageMonths, selectedMarketplace, customStorageRatePerCuFt]);

  // --- REFERRAL FEE ---
  const calculatedReferralFee = useMemo(() => {
    const totalGross = itemPrice + shippingCharged;
    if (isCustomCategory) {
      return totalGross * (customReferralRate / 100);
    }
    if (selectedCategory === "general") {
      return totalGross * (MARKETPLACE_CONFIGS[selectedMarketplace].defaultReferralRate / 100);
    }
    const cat = CATEGORY_PRESETS.find((c) => c.id === selectedCategory);
    return cat ? cat.calculateReferral(totalGross) : totalGross * 0.15;
  }, [itemPrice, shippingCharged, isCustomCategory, customReferralRate, selectedCategory, selectedMarketplace]);

  // --- SINGLE UNIT FBA FINANCIALS ---
  const singleFbaCalculations = useMemo(() => {
    const revenue = itemPrice + shippingCharged;
    const referralFee = Math.max(minimumReferralFee, calculatedReferralFee);
    const fbaFee = calculatedFbaFulfillmentFee;
    const storageFee = monthlyStorageFeePerUnit;
    const prepFee = fbaPrepCost;

    const totalAmazonFees =
      referralFee + fbaFee + storageFee + prepFee + lowInventoryFeePerUnit + inboundPlacementFeePerUnit;

    const returnLossPerUnit = (revenue * (returnRatePercent / 100)) * 0.4;
    const totalCosts = unitCost + inboundShipping + ppcAdSpendPerUnit + returnLossPerUnit;
    const totalDeductions = totalAmazonFees + totalCosts;
    const netProfit = revenue - totalDeductions;
    const profitMargin = revenue > 0 ? (netProfit / revenue) * 100 : 0;
    const roi = totalCosts > 0 ? (netProfit / totalCosts) * 100 : 0;

    const referralAtPrice = (price: number) => {
      const gross = price + shippingCharged;
      if (isCustomCategory) return gross * (customReferralRate / 100);
      if (selectedCategory === "general") {
        return gross * (MARKETPLACE_CONFIGS[selectedMarketplace].defaultReferralRate / 100);
      }
      const category = CATEGORY_PRESETS.find((item) => item.id === selectedCategory);
      return category ? category.calculateReferral(gross) : gross * 0.15;
    };

    const profitAtPrice = (price: number) => {
      const gross = price + shippingCharged;
      const referral = Math.max(minimumReferralFee, referralAtPrice(price));
      const returnLoss = gross * (returnRatePercent / 100) * 0.4;
      const fees = referral + fbaFee + storageFee + prepFee + lowInventoryFeePerUnit + inboundPlacementFeePerUnit;
      const costs = unitCost + inboundShipping + ppcAdSpendPerUnit + returnLoss;
      return gross - fees - costs;
    };

    let low = 0;
    let high = Math.max(1, itemPrice * 2, unitCost + inboundShipping + 100);
    for (let index = 0; index < 40 && profitAtPrice(high) < 0; index += 1) {
      high *= 2;
    }
    let breakevenPrice = 0;
    if (profitAtPrice(high) >= 0) {
      for (let index = 0; index < 60; index += 1) {
        const mid = (low + high) / 2;
        if (profitAtPrice(mid) >= 0) high = mid;
        else low = mid;
      }
      breakevenPrice = high;
    }

    return {
      revenue,
      referralFee,
      fbaFee,
      storageFee,
      prepFee,
      lowInventoryFeePerUnit,
      inboundPlacementFeePerUnit,
      totalAmazonFees,
      unitCost,
      inboundShipping,
      ppcAdSpendPerUnit,
      returnLossPerUnit,
      totalCosts,
      totalDeductions,
      netProfit,
      profitMargin,
      roi,
      breakevenPrice,
      amazonFeePercent: revenue > 0 ? (totalAmazonFees / revenue) * 100 : 0,
    };
  }, [
    itemPrice,
    shippingCharged,
    calculatedReferralFee,
    calculatedFbaFulfillmentFee,
    monthlyStorageFeePerUnit,
    fbaPrepCost,
    lowInventoryFeePerUnit,
    inboundPlacementFeePerUnit,
    minimumReferralFee,
    unitCost,
    inboundShipping,
    ppcAdSpendPerUnit,
    returnRatePercent,
    isCustomCategory,
    customReferralRate,
    selectedCategory,
    selectedMarketplace,
  ]);

  // --- SINGLE UNIT FBM FINANCIALS (FOR COMPARISON) ---
  const singleFbmCalculations = useMemo(() => {
    const revenue = itemPrice + shippingCharged;
    const referralFee = Math.max(minimumReferralFee, calculatedReferralFee);
    const totalAmazonFees = referralFee;
    const returnLossPerUnit = (revenue * (returnRatePercent / 100)) * 0.3;
    const totalCosts = unitCost + fbmShippingCost + fbmPackagingCost + ppcAdSpendPerUnit + returnLossPerUnit;
    const totalDeductions = totalAmazonFees + totalCosts;
    const netProfit = revenue - totalDeductions;
    const profitMargin = revenue > 0 ? (netProfit / revenue) * 100 : 0;
    const roi = totalCosts > 0 ? (netProfit / totalCosts) * 100 : 0;

    return {
      totalAmazonFees,
      totalCosts,
      netProfit,
      profitMargin,
      roi
    };
  }, [
    itemPrice,
    shippingCharged,
    calculatedReferralFee,
    unitCost,
    fbmShippingCost,
    fbmPackagingCost,
    ppcAdSpendPerUnit,
    returnRatePercent,
    minimumReferralFee
  ]);

  // --- BULK / MONTHLY PROJECTIONS ---
  const bulkCalculations = useMemo(() => {
    const units = Math.max(1, monthlyUnitsSold);
    const grossRevenue = singleFbaCalculations.revenue * units;
    const totalReferralFees = singleFbaCalculations.referralFee * units;
    const totalFbaFees = singleFbaCalculations.fbaFee * units;
    const totalStorageFees = singleFbaCalculations.storageFee * units;
    const totalPrepFees = singleFbaCalculations.prepFee * units;
    const totalAmazonFees = totalReferralFees + totalFbaFees + totalStorageFees + totalPrepFees + monthlyAccountFee;

    const totalProductCogs = singleFbaCalculations.unitCost * units;
    const totalInboundShipping = singleFbaCalculations.inboundShipping * units;
    const totalPpcAdSpend = singleFbaCalculations.ppcAdSpendPerUnit * units;
    const totalReturnLosses = singleFbaCalculations.returnLossPerUnit * units;
    const totalOperatingCosts = totalProductCogs + totalInboundShipping + totalPpcAdSpend + totalReturnLosses;

    const netMonthlyProfit = grossRevenue - totalAmazonFees - totalOperatingCosts;
    const monthlyMargin = grossRevenue > 0 ? (netMonthlyProfit / grossRevenue) * 100 : 0;
    const annualizedRevenue = grossRevenue * 12;
    const annualizedProfit = netMonthlyProfit * 12;

    return {
      units,
      grossRevenue,
      totalAmazonFees,
      totalOperatingCosts,
      netMonthlyProfit,
      monthlyMargin,
      annualizedRevenue,
      annualizedProfit
    };
  }, [monthlyUnitsSold, singleFbaCalculations, monthlyAccountFee]);

  // --- TARGET PROFIT PRICER ---
  const targetPriceCalculations = useMemo(() => {
    const referralAtPrice = (price: number) => {
      const gross = price + shippingCharged;
      if (isCustomCategory) return gross * (customReferralRate / 100);
      if (selectedCategory === "general") {
        return gross * (MARKETPLACE_CONFIGS[selectedMarketplace].defaultReferralRate / 100);
      }
      const category = CATEGORY_PRESETS.find((item) => item.id === selectedCategory);
      return category ? category.calculateReferral(gross) : gross * 0.15;
    };

    const profitAtPrice = (price: number) => {
      const gross = price + shippingCharged;
      const referral = Math.max(minimumReferralFee, referralAtPrice(price));
      const returnLoss = gross * (returnRatePercent / 100) * 0.4;
      const amazonFees =
        referral + calculatedFbaFulfillmentFee + monthlyStorageFeePerUnit + fbaPrepCost +
        lowInventoryFeePerUnit + inboundPlacementFeePerUnit;
      const operatingCosts = unitCost + inboundShipping + ppcAdSpendPerUnit + returnLoss;
      return gross - amazonFees - operatingCosts;
    };

    const targetDelta = (price: number) => {
      const gross = price + shippingCharged;
      const requiredProfit =
        targetProfitType === "margin"
          ? gross * (desiredMarginPercent / 100)
          : desiredNetDollar;
      return profitAtPrice(price) - requiredProfit;
    };

    let low = 0;
    let high = Math.max(1, itemPrice * 2, unitCost + inboundShipping + desiredNetDollar + 100);
    for (let index = 0; index < 40 && targetDelta(high) < 0; index += 1) {
      high *= 2;
    }

    let targetPrice = 0;
    if (targetDelta(high) >= 0 && desiredMarginPercent < 100) {
      for (let index = 0; index < 60; index += 1) {
        const mid = (low + high) / 2;
        if (targetDelta(mid) >= 0) high = mid;
        else low = mid;
      }
      targetPrice = high;
    }

    return {
      targetPrice,
      projectedProfit: targetPrice > 0 ? profitAtPrice(targetPrice) : 0,
    };
  }, [
    itemPrice,
    shippingCharged,
    selectedCategory,
    selectedMarketplace,
    isCustomCategory,
    customReferralRate,
    minimumReferralFee,
    calculatedFbaFulfillmentFee,
    monthlyStorageFeePerUnit,
    fbaPrepCost,
    lowInventoryFeePerUnit,
    inboundPlacementFeePerUnit,
    unitCost,
    inboundShipping,
    ppcAdSpendPerUnit,
    returnRatePercent,
    targetProfitType,
    desiredMarginPercent,
    desiredNetDollar,
  ]);

  // Copy Summary to Clipboard
  const handleCopySummary = () => {
    const text = `=== AMAZON FBA PROFIT BREAKDOWN (${MARKETPLACE_CONFIGS[selectedMarketplace].name}) ===
• Selling Price: ${currency}${singleFbaCalculations.revenue.toFixed(2)}
• Product Unit Cost (COGS): ${currency}${unitCost.toFixed(2)}
• Inbound Shipping to FBA: ${currency}${inboundShipping.toFixed(2)}
• Amazon Referral Fee: ${currency}${singleFbaCalculations.referralFee.toFixed(2)}
• FBA Fulfillment Fee (${SIZE_TIERS[activeSizeTier].name}): ${currency}${singleFbaCalculations.fbaFee.toFixed(2)}
• Monthly Storage Fee: ${currency}${singleFbaCalculations.storageFee.toFixed(2)} (${cubicFeet.toFixed(3)} cu ft)
• Inbound Placement Fee: ${currency}${singleFbaCalculations.inboundPlacementFeePerUnit.toFixed(2)}
• Low Inventory Fee: ${currency}${singleFbaCalculations.lowInventoryFeePerUnit.toFixed(2)}
• PPC Marketing per Unit: ${currency}${ppcAdSpendPerUnit.toFixed(2)}
--------------------------------------------------
• Total Amazon Fees: ${currency}${singleFbaCalculations.totalAmazonFees.toFixed(2)} (${singleFbaCalculations.amazonFeePercent.toFixed(1)}%)
• Total Landed Costs: ${currency}${singleFbaCalculations.totalCosts.toFixed(2)}
• NET PROFIT PER UNIT: ${currency}${singleFbaCalculations.netProfit.toFixed(2)}
• NET PROFIT MARGIN: ${singleFbaCalculations.profitMargin.toFixed(1)}%
• RETURN ON INVESTMENT (ROI): ${singleFbaCalculations.roi.toFixed(1)}%
• BREAKEVEN SELLING PRICE: ${currency}${singleFbaCalculations.breakevenPrice.toFixed(2)}
==================================================
Generated on RevaTools Kit (https://revatoolskit.com/amazon-fba-calculator)`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-100/60 p-5 md:p-8" id="amazon-fba-app">
      {/* Top Header & Preset Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 text-xs font-bold font-mono uppercase tracking-wider border border-amber-200/60 flex items-center gap-1">
              <Box className="w-3.5 h-3.5 text-amber-600" />
              <span>Amazon FBA 2026</span>
            </span>
            <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200/60 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{batch15.verifiedFormulas}</span>
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 mt-2">
            Amazon FBA Fee & Profit Calculator
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-0.5">
            Estimate referral, FBA fulfilment, storage, PPC, COGS and net profit. Rates vary by marketplace and product; enter current Seller Central fees for a closer estimate.
          </p>
        </div>

        {/* Marketplace Preset Selector */}
        <div className="flex items-center space-x-2 shrink-0">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{batch1Calc.marketplace}:</label>
          <select
            value={selectedMarketplace}
            onChange={(e) => {
              const marketplace = e.target.value as MarketplacePreset;
              setSelectedMarketplace(marketplace);
              setMinimumReferralFee(MARKETPLACE_CONFIGS[marketplace].minimumReferralFeeDefault);
              setCustomFbaFeePerUnit(0);
              setCustomStorageRatePerCuFt(0);
            }}
            className="px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 cursor-pointer"
          >
            {Object.entries(MARKETPLACE_CONFIGS).map(([key, config]) => (
              <option key={key} value={key}>
                {config.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-100 pb-4 mb-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab("single")}
          className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
            activeTab === "single"
              ? "bg-slate-900 text-white shadow-sm"
              : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>{batch1Calc.singleProduct}</span>
        </button>

        <button
          onClick={() => setActiveTab("bulk")}
          className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
            activeTab === "bulk"
              ? "bg-slate-900 text-white shadow-sm"
              : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <BarChart2 className="w-4 h-4" />
          <span>{batch1Calc.forecaster}</span>
        </button>

        <button
          onClick={() => setActiveTab("target")}
          className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
            activeTab === "target"
              ? "bg-slate-900 text-white shadow-sm"
              : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <Target className="w-4 h-4" />
          <span>{batch1Calc.targetProfitMargin}</span>
        </button>

        <button
          onClick={() => setActiveTab("guide")}
          className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
            activeTab === "guide"
              ? "bg-slate-900 text-white shadow-sm"
              : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>{batch1Calc.fbaGuideTips}</span>
        </button>
      </div>

      {/* TAB 1: SINGLE UNIT FBA CALCULATOR */}
      {activeTab === "single" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Inputs Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Price & Category */}
            <div className="bg-slate-50/70 border border-slate-200/70 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
                <Tag className="w-3.5 h-3.5 text-amber-500" />
                <span>1. {batch1Calc.sellingPrice} & {batch1Calc.productCategory}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch1Calc.sellingPrice} ({currency})
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                      {currency}
                    </span>
                    <NumericInput
                      step="0.01"
                      min={0}
                      value={itemPrice}
                      onValueChange={setItemPrice}
                      className="w-full pl-8 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch9.fbaShippingCharged} ({currency})
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                      {currency}
                    </span>
                    <NumericInput
                      step="0.01"
                      min={0}
                      value={shippingCharged}
                      onValueChange={setShippingCharged}
                      placeholder="0.00 (Prime Free)"
                      className="w-full pl-8 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Category Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {batch9.fbaProductCategory}
                </label>
                <select
                  value={isCustomCategory ? "custom" : selectedCategory}
                  onChange={(e) => {
                    if (e.target.value === "custom") {
                      setIsCustomCategory(true);
                    } else {
                      setIsCustomCategory(false);
                      setSelectedCategory(e.target.value);
                    }
                  }}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 cursor-pointer"
                >
                  {CATEGORY_PRESETS.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                  <option value="custom">Custom Referral Percentage (%)</option>
                </select>

                {isCustomCategory ? (
                  <div className="mt-2.5 flex items-center space-x-2">
                    <span className="text-xs text-slate-500">Custom Fee Rate:</span>
                    <div className="relative w-28">
                      <NumericInput
                        step="0.5"
                        min={0}
                        max={100}
                        value={customReferralRate}
                        onValueChange={setCustomReferralRate}
                        className="w-full pr-7 pl-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
                      />
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">%</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500 mt-1">
                    {selectedCategory === "general" ? `Marketplace default referral rate: ${MARKETPLACE_CONFIGS[selectedMarketplace].defaultReferralRate}%` : CATEGORY_PRESETS.find((c) => c.id === selectedCategory)?.rateDescription}
                  </p>
                )}
                <div className="mt-3 max-w-xs">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Minimum Referral Fee ({currency})</label>
                  <NumericInput min={0} step="0.01" value={minimumReferralFee} onValueChange={setMinimumReferralFee} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900" />
                  <p className="text-[10px] text-slate-400 mt-1">US preset is $0.30. Enter the marketplace minimum from Seller Central for other regions.</p>
                </div>
              </div>
            </div>

            {/* 2. Dimensions & Size Tier */}
            <div className="bg-slate-50/70 border border-slate-200/70 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
                  <Box className="w-3.5 h-3.5 text-amber-500" />
                  <span>2. {batch9.fbaDimensionsWeight || `${batch1Calc.productDimensions} & ${batch1Calc.unitWeight}`}</span>
                </h3>
                <div className="flex items-center space-x-1 text-xs">
                  <button
                    onClick={() => setUseAutoTier(true)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      useAutoTier ? "bg-amber-500 text-slate-950" : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    Auto Tier
                  </button>
                  <button
                    onClick={() => setUseAutoTier(false)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      !useAutoTier ? "bg-amber-500 text-slate-950" : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    Manual
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Length (in)</label>
                  <NumericInput
                    step="0.1"
                    min={0.1}
                    value={lengthIn}
                    onValueChange={setLengthIn}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Width (in)</label>
                  <NumericInput
                    step="0.1"
                    min={0.1}
                    value={widthIn}
                    onValueChange={setWidthIn}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Height (in)</label>
                  <NumericInput
                    step="0.1"
                    min={0.1}
                    value={heightIn}
                    onValueChange={setHeightIn}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Weight (lbs)</label>
                  <NumericInput
                    step="0.1"
                    min={0.05}
                    value={weightLb}
                    onValueChange={setWeightLb}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  />
                </div>
              </div>

              {/* Detected Tier Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white border border-slate-200 rounded-xl text-xs gap-2">
                <div className="flex items-center space-x-2">
                  <Package className="w-4 h-4 text-indigo-500 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800">
                      Tier: {SIZE_TIERS[activeSizeTier].name}
                    </span>
                    <p className="text-slate-400 text-[11px]">
                      Volume: {cubicFeet.toFixed(3)} cu. ft. | Est. {batch9.fbaFulfillmentFeeLabel}: {currency}
                      {calculatedFbaFulfillmentFee.toFixed(2)}
                    </p>
                  </div>
                </div>

                {!useAutoTier && (
                  <select
                    value={manualSizeTier}
                    onChange={(e) => setManualSizeTier(e.target.value as SizeTier)}
                    className="px-2 py-1 text-xs bg-slate-50 border border-slate-200 rounded font-semibold text-slate-700"
                  >
                    {Object.entries(SIZE_TIERS).map(([key, info]) => (
                      <option key={key} value={key}>
                        {info.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {/* 3. COGS & Operations */}
            <div className="bg-slate-50/70 border border-slate-200/70 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
                <DollarSign className="w-3.5 h-3.5 text-amber-500" />
                <span>3. {batch9.fbaInboundPlacement || `${batch1Calc.itemCost} & ${batch1Calc.shippingToAmazon}`}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch1Calc.itemCost} ({currency})
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                      {currency}
                    </span>
                    <NumericInput
                      step="0.10"
                      min={0}
                      value={unitCost}
                      onValueChange={setUnitCost}
                      className="w-full pl-7 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {batch1Calc.shippingToAmazon} ({currency})
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                      {currency}
                    </span>
                    <NumericInput
                      step="0.10"
                      min={0}
                      value={inboundShipping}
                      onValueChange={setInboundShipping}
                      className="w-full pl-7 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    PPC Ad Spend / Unit ({currency})
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                      {currency}
                    </span>
                    <NumericInput
                      step="0.25"
                      min={0}
                      value={ppcAdSpendPerUnit}
                      onValueChange={setPpcAdSpendPerUnit}
                      className="w-full pl-7 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/60 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">FBA Fulfilment Fee Override ({currency}/unit)</label>
                  <NumericInput min={0} step="0.01" value={customFbaFeePerUnit} onValueChange={setCustomFbaFeePerUnit} className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900" />
                  <p className="text-[10px] text-slate-400 mt-1">0 uses the legacy US reference fee table; it is not a live 2026 rate.</p>
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Storage Rate Override ({currency}/cu ft/month)</label>
                  <NumericInput min={0} step="0.01" value={customStorageRatePerCuFt} onValueChange={setCustomStorageRatePerCuFt} className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900" />
                  <p className="text-[10px] text-slate-400 mt-1">0 uses the selected marketplace preset.</p>
                </div>
              </div>
              <p className="text-[10px] text-slate-400">Auto tier and built-in fee values use a legacy US reference. Amazon changed US size tiers for 2026 and added a 3.5% fuel/logistics surcharge from April 17, 2026. Verify the current tier and final fee in <a href="https://sellercentral.amazon.com/gp/help/external/G200209150?locale=en-US" target="_blank" rel="noopener noreferrer" className="underline">Amazon FBA fee tables</a> and <a href="https://sellercentral.amazon.com/gp/help/external/GG5KW835AHDJCH8W?locale=en-US" target="_blank" rel="noopener noreferrer" className="underline">size-tier definitions</a>, then enter the final fee above.</p>

              {/* Extra toggles: Season, Storage duration, Low Inventory Fee */}
              <div className="pt-3 border-t border-slate-200/60 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">{batch15.storageSeason}</label>
                  <select
                    value={storageSeason}
                    onChange={(e) => setStorageSeason(e.target.value as "standard" | "peak")}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 cursor-pointer"
                  >
                    <option value="standard">Jan - Sep ({batch12.standardSeasonStorage} ${MARKETPLACE_CONFIGS[selectedMarketplace].standardStorageRate}/cu.ft)</option>
                    <option value="peak">Oct - Dec ({batch12.peakSeasonStorage} ${MARKETPLACE_CONFIGS[selectedMarketplace].peakStorageRate}/cu.ft)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-600 mb-1">{batch15.monthsInStorage}</label>
                  <NumericInput
                    min={1}
                    max={12}
                    integer
                    value={storageMonths}
                    onValueChange={setStorageMonths}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Customer Return %</label>
                  <div className="relative">
                    <NumericInput
                      step="0.5"
                      min={0}
                      max={100}
                      value={returnRatePercent}
                      onValueChange={setReturnRatePercent}
                      className="w-full pr-6 pl-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">%</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Inbound Placement Fee ({currency}/unit)</label>
                  <NumericInput min={0} step="0.01" value={inboundPlacementFeePerUnit} onValueChange={setInboundPlacementFeePerUnit} className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900" />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Low Inventory Fee ({currency}/unit)</label>
                  <NumericInput min={0} step="0.01" value={lowInventoryFeePerUnit} onValueChange={setLowInventoryFeePerUnit} className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900" />
                </div>
              </div>
              <p className="text-[10px] text-slate-400">Enter current inbound placement and low-inventory fees from Seller Central when they apply. These fees are not included automatically.</p>
            </div>
          </div>

          {/* Right Summary Card (FBA Profitability & Comparison) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary FBA Result Box */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold font-mono tracking-wider uppercase text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>FBA {batch1Calc.netProfit}</span>
                </span>
                <span
                  className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                    singleFbaCalculations.netProfit >= 0
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                  }`}
                >
                  {singleFbaCalculations.profitMargin.toFixed(1)}% {batch1Calc.profitMargin}
                </span>
              </div>

              <div className="flex items-baseline space-x-2 mb-4">
                <span className="text-3.5xl sm:text-4xl font-display font-extrabold text-white">
                  {currency}
                  {singleFbaCalculations.netProfit.toFixed(2)}
                </span>
                <span className="text-xs text-slate-400">per sale</span>
              </div>

              {/* Key Metric Chips */}
              <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-slate-800 text-xs">
                <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50">
                  <span className="text-slate-400 block text-[11px]">{batch1Calc.roi}:</span>
                  <span className="font-extrabold text-amber-400 text-sm">
                    {singleFbaCalculations.roi.toFixed(1)}%
                  </span>
                </div>
                <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50">
                  <span className="text-slate-400 block text-[11px]">Breakeven Price:</span>
                  <span className="font-extrabold text-slate-200 text-sm">
                    {currency}
                    {singleFbaCalculations.breakevenPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-2 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  {batch9.fbaNetProfitMargin}
                </span>
                <div className="flex justify-between text-slate-300">
                  <span>{batch1Calc.totalRevenue}:</span>
                  <span className="font-bold text-white">
                    {currency}
                    {singleFbaCalculations.revenue.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>• {batch1Calc.referralFee}:</span>
                  <span className="text-rose-400">
                    -{currency}
                    {singleFbaCalculations.referralFee.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>• {batch1Calc.fbaFulfillmentFee}:</span>
                  <span className="text-rose-400">
                    -{currency}
                    {singleFbaCalculations.fbaFee.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>• {batch1Calc.storageFee}:</span>
                  <span className="text-rose-400">
                    -{currency}
                    {(singleFbaCalculations.storageFee + singleFbaCalculations.prepFee).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>• Inbound Placement + Low Inventory:</span>
                  <span className="text-rose-400">-{currency}{(singleFbaCalculations.inboundPlacementFeePerUnit + singleFbaCalculations.lowInventoryFeePerUnit).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>• Product Cost (COGS + Inbound):</span>
                  <span className="text-rose-400">
                    -{currency}
                    {(singleFbaCalculations.unitCost + singleFbaCalculations.inboundShipping).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>• PPC Ad & Return Buffer:</span>
                  <span className="text-rose-400">
                    -{currency}
                    {(singleFbaCalculations.ppcAdSpendPerUnit + singleFbaCalculations.returnLossPerUnit).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300 font-semibold pt-2 border-t border-slate-800">
                  <span>Total Amazon Fees Cut:</span>
                  <span className="text-amber-400">
                    {currency}
                    {singleFbaCalculations.totalAmazonFees.toFixed(2)} ({singleFbaCalculations.amazonFeePercent.toFixed(1)}%)
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex items-center space-x-2">
                <button
                  onClick={handleCopySummary}
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-md"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-slate-950" />
                      <span>Copied Report!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{batch15.copyFullFbaReport}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* FBA vs FBM Comparison Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center justify-between">
                <span>{batch9.fbaFbmComparison || "FBA vs FBM Comparison"}</span>
                <span className="text-[10px] font-mono text-slate-400 font-normal">Side-by-Side</span>
              </h4>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white border border-amber-300/80 rounded-xl p-3 shadow-xs">
                  <div className="flex items-center space-x-1 text-amber-700 font-bold mb-1">
                    <Box className="w-3.5 h-3.5" />
                    <span>{batch15.amazonFba}</span>
                  </div>
                  <p className="text-lg font-bold text-slate-900">
                    {currency}
                    {singleFbaCalculations.netProfit.toFixed(2)}
                  </p>
                  <p className="text-[11px] text-slate-500">{singleFbaCalculations.profitMargin.toFixed(1)}% margin</p>
                  <p className="text-[10px] text-emerald-600 font-semibold mt-2">✓ {batch12.fbaAdvantagePrime}</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-xs">
                  <div className="flex items-center space-x-1 text-slate-700 font-bold mb-1">
                    <Truck className="w-3.5 h-3.5" />
                    <span>Merchant (FBM)</span>
                  </div>
                  <p className="text-lg font-bold text-slate-900">
                    {currency}
                    {singleFbmCalculations.netProfit.toFixed(2)}
                  </p>
                  <p className="text-[11px] text-slate-500">{singleFbmCalculations.profitMargin.toFixed(1)}% margin</p>
                  <p className="text-[10px] text-slate-500 mt-2">Self-packaged & shipped</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BATCH / MONTHLY FORECASTER */}
      {activeTab === "bulk" && (
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-amber-500" />
              <span>Monthly Volume & Cashflow Projection</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {batch1Calc.monthlySalesVolume}
                </label>
                <NumericInput
                  min={1}
                  step="10"
                  integer
                  value={monthlyUnitsSold}
                  onValueChange={setMonthlyUnitsSold}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Amazon Professional Account Fee ({currency}/month)
                </label>
                <NumericInput
                  min={0}
                  step="1"
                  value={monthlyAccountFee}
                  onValueChange={setMonthlyAccountFee}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-900"
                />
              </div>
            </div>

            {/* Projected Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4">
                <span className="text-xs text-slate-500 font-medium">{batch1Calc.totalRevenue}</span>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">
                  {currency}
                  {bulkCalculations.grossRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <span className="text-[11px] text-slate-400">{bulkCalculations.units} units @ {currency}{singleFbaCalculations.revenue.toFixed(2)}</span>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4">
                <span className="text-xs text-slate-500 font-medium">{batch1Calc.fbaFulfillmentFee}</span>
                <p className="text-2xl font-extrabold text-rose-600 mt-1">
                  -{currency}
                  {bulkCalculations.totalAmazonFees.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <span className="text-[11px] text-slate-400">Referral, Pick & Pack, Storage</span>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4">
                <span className="text-xs text-slate-500 font-medium">{batch1Calc.itemCost}</span>
                <p className="text-2xl font-extrabold text-amber-600 mt-1">
                  -{currency}
                  {bulkCalculations.totalOperatingCosts.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <span className="text-[11px] text-slate-400">COGS, Inbound, PPC Spend</span>
              </div>

              <div className="bg-slate-900 text-white rounded-xl p-4">
                <span className="text-xs text-amber-400 font-medium">{batch1Calc.totalProfit}</span>
                <p className="text-2xl font-extrabold text-white mt-1">
                  {currency}
                  {bulkCalculations.netMonthlyProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <span className="text-[11px] text-emerald-400 font-bold">{bulkCalculations.monthlyMargin.toFixed(1)}% {batch1Calc.profitMargin}</span>
              </div>
            </div>

            {/* Annualized Projection */}
            <div className="mt-6 p-4 bg-amber-50/60 border border-amber-200/60 rounded-xl flex flex-col sm:flex-row items-center justify-between text-xs text-slate-800 gap-3">
              <div>
                <span className="font-bold text-slate-900 block text-sm">Annualized Run-Rate:</span>
                <p className="text-slate-600">
                  Projected 12-Month Net Profit:{" "}
                  <strong className="text-slate-950 font-extrabold text-sm">
                    {currency}
                    {bulkCalculations.annualizedProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </strong>{" "}
                  on{" "}
                  <span className="font-semibold text-slate-700">
                    {currency}
                    {bulkCalculations.annualizedRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>{" "}
                  in gross sales.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TARGET MARGIN PRICER */}
      {activeTab === "target" && (
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center space-x-2">
              <Target className="w-4 h-4 text-amber-500" />
              <span>Target Profit & Price Reverse-Calculator</span>
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Enter your desired profit margin or dollar amount, and we will calculate the exact minimum price you must charge on Amazon.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{batch15.targetMode}</label>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setTargetProfitType("margin")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                      targetProfitType === "margin" ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600"
                    }`}
                  >
                    {batch12.targetNetProfitMargin}
                  </button>
                  <button
                    onClick={() => setTargetProfitType("dollar")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                      targetProfitType === "dollar" ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600"
                    }`}
                  >
                    {batch12.targetNetDollarProfit}
                  </button>
                </div>
              </div>

              {targetProfitType === "margin" ? (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Desired Net Margin (%)</label>
                  <div className="relative">
                    <NumericInput
                      min={1}
                      max={90}
                      step="1"
                      value={desiredMarginPercent}
                      onValueChange={setDesiredMarginPercent}
                      className="w-full pr-8 pl-3.5 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-900"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">%</span>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Desired Net Profit per Unit ({currency})</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">{currency}</span>
                    <NumericInput
                      min={1}
                      step="0.5"
                      value={desiredNetDollar}
                      onValueChange={setDesiredNetDollar}
                      className="w-full pl-8 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-900"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Target Output Result */}
            <div className="mt-8 p-6 bg-slate-900 text-white rounded-2xl max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                Recommended Amazon Listing Price
              </span>
              <div className="flex items-baseline space-x-3 mt-1">
                <span className="text-4xl font-display font-extrabold text-white">
                  {currency}
                  {targetPriceCalculations.targetPrice.toFixed(2)}
                </span>
                <span className="text-xs text-slate-400">to achieve your profit target</span>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-300 space-y-1.5">
                <div className="flex justify-between">
                  <span>Est. Product + Landed Logistics Cost:</span>
                  <span>{currency}{(unitCost + inboundShipping + fbaPrepCost).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Est. FBA Pick & Pack + Storage:</span>
                  <span>{currency}{(calculatedFbaFulfillmentFee + monthlyStorageFeePerUnit).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Est. Amazon Referral Fee @ Recommended Price:</span>
                  <span>{currency}{(targetPriceCalculations.targetPrice * (isCustomCategory ? customReferralRate / 100 : 0.15)).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-bold pt-2 border-t border-slate-800">
                  <span>Net Profit Retained:</span>
                  <span>{currency}{targetPriceCalculations.projectedProfit.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: FEE CHEAT SHEET & GUIDE */}
      {activeTab === "guide" && (
        <div className="space-y-6 text-slate-700 text-xs sm:text-sm">
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Box className="w-5 h-5 text-amber-500" />
              <span>Amazon FBA 2026 Fee Structure Overview</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">1. Amazon Referral Fees</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Amazon charges a percentage on the total sales price (including shipping charged to customer). Most categories are 15% (e.g. Home, Kitchen, Sports, Toys). Apparel ranges between 5% to 17%, while Consumer Electronics is 8%. Minimum referral fee is $0.30/unit.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">2. FBA Pick & Pack Fulfillment Fees</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Calculated based on product size tier (Small Standard, Large Standard, Oversize) and unit shipping weight. Includes order picking, packaging materials, and Prime 1-2 day delivery.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">3. Monthly Inventory Storage Fees</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Charged per cubic foot on the daily average inventory stored in Amazon fulfillment centers. Standard Season (Jan - Sep) is $0.87/cu.ft. Peak Holiday Season (Oct - Dec) increases to $2.40/cu.ft.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">4. Low-Inventory & Inbound Fees (2024-2026)</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Amazon applies a Low-Inventory-Level fee if your inventory falls below 28 days of historical supply. Inbound Placement fees also apply depending on whether you choose single-location or distributed warehouse shipments.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

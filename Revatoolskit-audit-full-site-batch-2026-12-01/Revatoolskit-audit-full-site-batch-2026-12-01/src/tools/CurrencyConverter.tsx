import React, { useState, useEffect } from "react";
import { 
  RefreshCw, 
  HelpCircle, 
  Settings, 
  TrendingUp, 
  DollarSign, 
  Sparkles, 
  ArrowLeftRight, 
  BookOpen, 
  History,
  Copy,
  PlusCircle,
  X
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

interface CurrencyItem {
  code: string;
  name: string;
  symbol: string;
  baseRateToUSD: number; // 1 USD = X Currency Unit
}

const SUPPORTED_CURRENCIES: CurrencyItem[] = [
  { code: "USD", name: "United States Dollar", symbol: "$", baseRateToUSD: 1.0 },
  { code: "EUR", name: "Euro", symbol: "€", baseRateToUSD: 0.92 },
  { code: "GBP", name: "British Pound Sterling", symbol: "£", baseRateToUSD: 0.79 },
  { code: "INR", name: "Indian Rupee", symbol: "₹", baseRateToUSD: 83.50 },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", baseRateToUSD: 156.80 },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", baseRateToUSD: 1.51 },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", baseRateToUSD: 1.37 },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF", baseRateToUSD: 0.90 },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", baseRateToUSD: 1.35 },
  { code: "CNY", name: "Chinese Yuan Renminbi", symbol: "¥", baseRateToUSD: 7.24 },
  { code: "AED", name: "United Arab Emirates Dirham", symbol: "AED", baseRateToUSD: 3.67 },
  { code: "SAR", name: "Saudi Riyal", symbol: "SR", baseRateToUSD: 3.75 },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", baseRateToUSD: 5.15 }
];

interface TravelReferenceItem {
  baseAmount: number;
  convertedAmount: number;
}

interface ConversionHistoryLogName {
  id: string;
  fromAmount: number;
  fromCode: string;
  toAmount: number;
  toCode: string;
  rate: number;
  time: string;
}

export default function CurrencyConverter() {
  const { calc, batch1Calc, t } = useI18n();
  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("EUR");
  const [customRateEnabled, setCustomRateEnabled] = useState<boolean>(false);
  const [manualRate, setManualRate] = useState<number>(1.0);

  const [convertedResult, setConvertedResult] = useState<number>(0);
  const [currentRate, setCurrentRate] = useState<number>(1.0);
  
  // History and Reference sheets
  const [history, setHistory] = useState<ConversionHistoryLogName[]>([]);
  const [travelSheet, setTravelSheet] = useState<TravelReferenceItem[]>([]);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const getCurrencyByCode = (code: string) => {
    return SUPPORTED_CURRENCIES.find((c) => c.code === code) || SUPPORTED_CURRENCIES[0];
  };

  const calculateConversion = () => {
    const fromObj = getCurrencyByCode(fromCurrency);
    const toObj = getCurrencyByCode(toCurrency);

    let exchangeRate = 1;
    if (customRateEnabled) {
      exchangeRate = manualRate;
    } else {
      // Cross rate over USD: 1 fromCurrency = (1/fromObj.baseRateToUSD) * toObj.baseRateToUSD target units
      exchangeRate = (1 / fromObj.baseRateToUSD) * toObj.baseRateToUSD;
    }

    setCurrentRate(exchangeRate);
    setConvertedResult(amount * exchangeRate);

    // Populate Travel Quick Sheets
    const defaultIntervals = [1, 5, 10, 20, 50, 100, 250, 500];
    const sheetData = defaultIntervals.map((val) => ({
      baseAmount: val,
      convertedAmount: val * exchangeRate
    }));
    setTravelSheet(sheetData);
  };

  useEffect(() => {
    // If from/to changes and custom rate is NOT active, calculate standard rate and set manual rate text box too
    if (!customRateEnabled) {
      const fromObj = getCurrencyByCode(fromCurrency);
      const toObj = getCurrencyByCode(toCurrency);
      const standardRate = (1 / fromObj.baseRateToUSD) * toObj.baseRateToUSD;
      setManualRate(Number(standardRate.toFixed(4)));
    }
  }, [fromCurrency, toCurrency, customRateEnabled]);

  useEffect(() => {
    calculateConversion();
  }, [amount, fromCurrency, toCurrency, customRateEnabled, manualRate]);

  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(convertedResult.toFixed(2));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const saveToHistory = () => {
    if (amount <= 0) return;
    const newLog: ConversionHistoryLogName = {
      id: Math.random().toString(36).substr(2, 9),
      fromAmount: amount,
      fromCode: fromCurrency,
      toAmount: convertedResult,
      toCode: toCurrency,
      rate: currentRate,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    setHistory((prev) => [newLog, ...prev.slice(0, 9)]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const deleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const activeFrom = getCurrencyByCode(fromCurrency);
  const activeTo = getCurrencyByCode(toCurrency);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="currency-converter-tool">
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-indigo-650" /> {batch1Calc.currencyConverterTitle || "Offline Sandbox Currency Converter"}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {batch1Calc.currencyConverterDesc || "Convert standard worldwide rates, customize commission offsets, and compile private travel currency sheets 100% offline."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Conversion Main Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-50 border border-slate-200 shadow-sm p-6 rounded-2xl space-y-5">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5 border-b border-slate-200/40 pb-2">
              <Sparkles className="w-4 h-4 text-indigo-500" /> {batch1Calc.interactiveConversion || "Interactive Conversion"}
            </h3>

            {/* Input fields */}
            <div className="grid grid-cols-1 sm:grid-cols-7 gap-4 items-center">
              {/* Source Amount */}
              <div className="sm:col-span-3">
                <label className="text-xs font-bold text-slate-500 block mb-1">{batch1Calc.fromCurrency} ({fromCurrency})</label>
                <div className="relative rounded-lg shadow-sm">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 font-bold">
                    {activeFrom.symbol}
                  </span>
                  <NumericInput
                    min={0}
                    value={amount}
                    onValueChange={setAmount}
                    className="w-full pl-9 pr-4 py-2.5 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                  />
                </div>
              </div>

              {/* Swap Trigger Button */}
              <div className="sm:col-span-1 flex justify-center pt-5">
                <button
                  type="button"
                  onClick={swapCurrencies}
                  className="cursor-pointer p-2 rounded-full border border-slate-200 bg-white hover:bg-slate-100/80 shadow-sm text-indigo-600 transition-transform active:scale-95"
                  title={batch1Calc.swapCurrencies || "Swap Currencies"}
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
              </div>

              {/* Destination Code */}
              <div className="sm:col-span-3">
                <label className="text-xs font-bold text-slate-500 block mb-1">{batch1Calc.toCurrency}</label>
                <select
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                  className="w-full bg-white px-3 py-2.5 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                >
                  {SUPPORTED_CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} - {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Source select option row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">{batch1Calc.fromCurrencySource || "From Currency Source"}</label>
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                  className="w-full bg-white px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                >
                  {SUPPORTED_CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} - {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Custom rate toggle switcher */}
              <div className="sm:col-span-2 flex flex-col justify-end">
                <div className="border border-slate-200/65 bg-white p-2.5 rounded-lg flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span className="flex items-center gap-1"><Settings className="w-3.5 h-3.5 text-slate-400" /> {batch1Calc.manualCustomRate || "Manual Custom Rate"}</span>
                  <input
                    type="checkbox"
                    checked={customRateEnabled}
                    onChange={(e) => setCustomRateEnabled(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Manual multiplier input if enabled */}
            {customRateEnabled && (
              <div className="bg-indigo-50/50 p-3 rounded-lg border border-indigo-100/80 animate-fade-in">
                <label className="text-xs font-bold text-indigo-850 block mb-1">{batch1Calc.manualRateValue || "Manual Rate Value"}: 1 {fromCurrency} =</label>
                <div className="flex gap-2 items-center">
                  <NumericInput
                    min={0.0001}
                    step="0.0001"
                    value={manualRate}
                    onValueChange={setManualRate}
                    className="w-40 px-3 py-1.5 text-xs font-mono font-bold border border-indigo-200 rounded focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  />
                  <span className="text-xs text-indigo-700 font-semibold">{toCurrency}</span>
                </div>
              </div>
            )}
          </div>

          {/* Results Output Canvas */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden border border-slate-800">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest">{batch1Calc.conversionResultsOutcome || "Conversion Results Outcome"}</p>
            
            <div className="mt-4 flex flex-wrap items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white">
                {activeTo.symbol}{convertedResult.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-base text-slate-400 font-bold">{toCurrency}</span>
            </div>

            {/* Formula line */}
            <p className="text-xs font-mono mt-3 text-slate-400">
              {amount.toLocaleString()} {fromCurrency} × {currentRate.toFixed(5)} = {convertedResult.toLocaleString(undefined, { minimumFractionDigits: 4 })} {toCurrency}
            </p>

            {/* Buttons row */}
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="cursor-pointer text-xs font-bold bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 px-4.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" /> {isCopied ? (batch1Calc.copiedSuccess || "Copied!") : (batch1Calc.copyOutput || "Copy Output")}
              </button>
              <button
                type="button"
                onClick={saveToHistory}
                className="cursor-pointer text-xs font-bold bg-indigo-600 hover:bg-indigo-650 text-white px-4.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
              >
                <PlusCircle className="w-3.5 h-3.5" /> {batch1Calc.saveCalculation || "Save Calculation"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Quick reference & History list */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Travel Reference Sheet Card */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/20">
            <div className="bg-slate-900 text-white px-4 py-3 flex items-center gap-2 border-b border-slate-800 text-xs font-bold">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span className="uppercase tracking-wider">{batch1Calc.travelQuickReference || "Travel Quick Reference List"}</span>
            </div>
            
            <div className="p-3">
              <div className="grid grid-cols-2 text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider pb-1.5 border-b border-slate-150 px-2">
                <span>{batch1Calc.amount || "Amount"} ({fromCurrency})</span>
                <span className="text-right">{batch1Calc.equalContent || "Equal Content"} ({toCurrency})</span>
              </div>
              <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto">
                {travelSheet.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-2 text-xs py-2 px-2 hover:bg-slate-50 font-semibold text-slate-700">
                    <span className="font-mono">{activeFrom.symbol}{item.baseAmount}</span>
                    <span className="text-right font-mono font-bold text-indigo-600">
                      {activeTo.symbol}{item.convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Saved conversions history log */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/20">
            <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-slate-800 text-xs font-bold">
              <span className="uppercase tracking-wider flex items-center gap-2"><History className="w-4 h-4 text-amber-500" /> {batch1Calc.savedLogs || "Saved Logs"}</span>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={clearHistory}
                  className="cursor-pointer text-[10px] text-slate-400 hover:text-white transition-colors"
                >
                  {batch1Calc.clearAll || "Clear All"}
                </button>
              )}
            </div>

            <div className="p-3">
              {history.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-400 font-semibold">
                  {batch1Calc.noSavedCalculations || "No saved calculations yet."}
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {history.map((h) => (
                    <div key={h.id} className="relative group bg-white border border-slate-200 rounded-xl p-2.5 text-xs shadow-sm">
                      <button
                        onClick={() => deleteHistoryItem(h.id)}
                        className="cursor-pointer absolute top-2 right-2 text-slate-300 hover:text-red-500 transition-colors p-0.5 rounded-full hover:bg-slate-100"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      
                      <div className="flex items-center gap-1.5 font-bold text-slate-700 pr-5">
                        <span className="font-mono text-slate-500">{h.fromAmount} {h.fromCode}</span>
                        <span>→</span>
                        <span className="font-mono text-indigo-700">{h.toAmount.toFixed(2)} {h.toCode}</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1 font-mono">
                        <span>{batch1Calc.multiplier || "Multiplier"}: {h.rate.toFixed(4)}</span>
                        <span>{batch1Calc.recorded || "Recorded"} {h.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

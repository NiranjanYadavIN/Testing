import React, { useState, useEffect } from "react";
import { 
  Percent, 
  Settings, 
  HelpCircle, 
  DollarSign, 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Scale, 
  ListOrdered,
  ChevronRight
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

interface ProfitPriceTier {
  percentage: number;
  label: string;
  price: number;
  unitProfit: number;
  margin: number;
  markup: number;
  breakEvenUnits: number;
}

export default function ProfitLossCalculator() {
  const { calc, batch13 } = useI18n();
  const [costPrice, setCostPrice] = useState<number>(50);
  const [sellingPrice, setSellingPrice] = useState<number>(80);
  const [quantity, setQuantity] = useState<number>(500);
  const [fixedCosts, setFixedCosts] = useState<number>(4000);
  const [taxRate, setTaxRate] = useState<number>(20);

  // Computed Outputs
  const [grossProfitPerUnit, setGrossProfitPerUnit] = useState<number>(0);
  const [marginPct, setMarginPct] = useState<number>(0);
  const [markupPct, setMarkupPct] = useState<number>(0);
  
  const [totalRevenue, setTotalRevenue] = useState<number>(0);
  const [totalCOGS, setTotalCOGS] = useState<number>(0);
  const [grossProfitTotal, setGrossProfitTotal] = useState<number>(0);
  const [netProfitBeforeTax, setNetProfitBeforeTax] = useState<number>(0);
  const [taxAmount, setTaxAmount] = useState<number>(0);
  const [netProfitAfterTax, setNetProfitAfterTax] = useState<number>(0);

  const [breakEvenUnits, setBreakEvenUnits] = useState<number>(0);
  const [breakEvenRevenue, setBreakEvenRevenue] = useState<number>(0);
  
  const [priceTiers, setPriceTiers] = useState<ProfitPriceTier[]>([]);

  const calculateProfitMetrics = () => {
    const profitPerUnit = sellingPrice - costPrice;
    setGrossProfitPerUnit(profitPerUnit);

    const margin = sellingPrice > 0 ? (profitPerUnit / sellingPrice) * 100 : 0;
    setMarginPct(margin);

    const markup = costPrice > 0 ? (profitPerUnit / costPrice) * 100 : 0;
    setMarkupPct(markup);

    const revenue = sellingPrice * quantity;
    const cogs = costPrice * quantity;
    setTotalRevenue(revenue);
    setTotalCOGS(cogs);

    const grossTotal = revenue - cogs;
    setGrossProfitTotal(grossTotal);

    const netBefore = grossTotal - fixedCosts;
    setNetProfitBeforeTax(netBefore);

    const taxVal = netBefore > 0 ? (netBefore * taxRate) / 100 : 0;
    setTaxAmount(taxVal);
    setNetProfitAfterTax(netBefore - taxVal);

    // Break-even point math (Fixed Costs / Profit contribution per unit)
    if (profitPerUnit > 0) {
      const units = Math.ceil(fixedCosts / profitPerUnit);
      setBreakEvenUnits(units);
      setBreakEvenRevenue(units * sellingPrice);
    } else {
      setBreakEvenUnits(0);
      setBreakEvenRevenue(0);
    }

    // Dynamic Price Tier Matrix simulation
    const steps = [
      { pct: -20, label: "20% Discount" },
      { pct: -10, label: "10% Discount" },
      { pct: -5, label: "5% Discount" },
      { pct: 0, label: "Current Price" },
      { pct: 5, label: "5% MarkUp" },
      { pct: 10, label: "10% MarkUp" },
      { pct: 20, label: "20% MarkUp" }
    ];

    const generatedTiers = steps.map((step) => {
      const tierPrice = sellingPrice * (1 + step.pct / 100);
      const tierUnitProfit = tierPrice - costPrice;
      const tierMargin = tierPrice > 0 ? (tierUnitProfit / tierPrice) * 100 : 0;
      const tierMarkup = costPrice > 0 ? (tierUnitProfit / costPrice) * 100 : 0;
      const tierBEUnits = tierUnitProfit > 0 ? Math.ceil(fixedCosts / tierUnitProfit) : 0;

      return {
        percentage: step.pct,
        label: step.label,
        price: tierPrice,
        unitProfit: tierUnitProfit,
        margin: tierMargin,
        markup: tierMarkup,
        breakEvenUnits: tierBEUnits
      };
    });

    setPriceTiers(generatedTiers);
  };

  useEffect(() => {
    calculateProfitMetrics();
  }, [costPrice, sellingPrice, quantity, fixedCosts, taxRate]);

  // SVG representation properties
  const representationTotal = Math.max(1, totalRevenue);
  const cogsWidthPct = Math.min(100, (totalCOGS / representationTotal) * 100);
  const fixedWidthPct = Math.min(100 - cogsWidthPct, (fixedCosts / representationTotal) * 100);
  const taxWidthPct = Math.min(Math.max(0, 100 - cogsWidthPct - fixedWidthPct), (taxAmount / representationTotal) * 100);
  const netWidthPct = Math.max(0, 100 - cogsWidthPct - fixedWidthPct - taxWidthPct);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="profit-loss-calculator-tool">
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Percent className="w-5 h-5 text-indigo-650" /> Premium Profit & Loss Margin Calculator
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Evaluate unit products profit margins, markups, quantity break-even charts, and corporate tax net splits instantly offline.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Input settings */}
        <div className="lg:col-span-5 bg-slate-50/50 border border-slate-200/60 p-5 rounded-2xl space-y-5">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5 border-b border-slate-200/40 pb-2">
            <Settings className="w-4 h-4 text-slate-400" /> {calc.inputs}
          </h3>

          {/* Cost Price */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.costPrice}:
            </label>
            <div className="relative rounded-lg shadow-sm">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <DollarSign className="w-4 h-4" />
              </span>
              <NumericInput
                min={0}
                value={costPrice}
                onValueChange={setCostPrice}
                className="w-full pl-9 pr-4 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
            <input
              type="range"
              min="1"
              max="1000"
              step="5"
              value={costPrice}
              onChange={(e) => setCostPrice(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>

          {/* Selling Price */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.sellingPrice}:
            </label>
            <div className="relative rounded-lg shadow-sm">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <DollarSign className="w-4 h-4" />
              </span>
              <NumericInput
                min={0}
                value={sellingPrice}
                onValueChange={setSellingPrice}
                className="w-full pl-9 pr-4 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
            <input
              type="range"
              min="1"
              max="2000"
              step="10"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>

          {/* Quantity Sold */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.details}:
            </label>
            <NumericInput
              min={1}
              integer
              value={quantity}
              onValueChange={setQuantity}
              className="w-full px-3 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
            />
            <input
              type="range"
              min="1"
              max="10000"
              step="100"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>

          <div className="border-t border-slate-200/60 pt-4 grid grid-cols-2 gap-4">
            {/* Fixed operating cost */}
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Fixed Operating Cost:</label>
              <NumericInput
                min={0}
                value={fixedCosts}
                onValueChange={setFixedCosts}
                className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>

            {/* Tax rate */}
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">{calc.totalTax} (%):</label>
              <NumericInput
                min={0}
                max={100}
                value={taxRate}
                onValueChange={setTaxRate}
                className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
          </div>
        </div>

        {/* Right Dashboard Summary */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Top key parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-slate-900 text-slate-100 p-3.5 rounded-2xl text-center">
              <span className="text-[9px] font-bold uppercase text-indigo-400 tracking-wider">{calc.profit}</span>
              <div className="text-xl font-black mt-1 text-white">${grossProfitPerUnit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-center">
              <span className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">{calc.profitMargin} %</span>
              <div className="text-xl font-black mt-1 text-slate-800">{marginPct.toFixed(1)}%</div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-center">
              <span className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">{calc.markupPercentage} %</span>
              <div className="text-xl font-black mt-1 text-indigo-700">{markupPct.toFixed(1)}%</div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-center">
              <span className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">{calc.profit}</span>
              <div className={`text-xl font-black mt-1 ${netProfitAfterTax >= 0 ? "text-emerald-650" : "text-red-650"}`}>
                ${netProfitAfterTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
            </div>
          </div>

          {/* Break even alerts */}
          {sellingPrice > costPrice ? (
            <div className="bg-amber-50/60 border border-amber-200 p-4 rounded-2xl flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest block flex items-center gap-1">
                  <Scale className="w-3.5 h-3.5" /> Break-Even Target Point
                </span>
                <p className="text-xs text-slate-600 mt-0.5 font-medium leading-relaxed">
                  You need to sell at least <strong className="text-amber-950 font-bold">{breakEvenUnits.toLocaleString()} units</strong> (generating <strong className="text-amber-950 font-bold">${breakEvenRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong> in raw sales revenue) every month to cover fixed costs.
                </p>
              </div>
              <div className="text-right whitespace-nowrap shrink-0">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{batch13.salesProgress}</span>
                <div className="text-md font-extrabold text-slate-700 mt-0.5">{((quantity / breakEvenUnits) * 100 || 0).toFixed(0)}% to target</div>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 p-4 rounded-2xl text-xs text-red-800 font-semibold">
              Warning: Selling price must exceed Cost price (COGS) to calculate break-even milestones.
            </div>
          )}

          {/* SVG Commercial Allocation Strip bar */}
          <div className="bg-slate-50/55 border border-slate-200/60 p-5 rounded-2xl space-y-3.5">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total revenue allocation ($ {totalRevenue.toLocaleString()})</h4>
            <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden flex">
              <span style={{ width: `${cogsWidthPct}%` }} className="bg-red-500" title="COGS Cost"></span>
              <span style={{ width: `${fixedWidthPct}%` }} className="bg-amber-550 bg-amber-500" title="Fixed Operating Overhead"></span>
              <span style={{ width: `${taxWidthPct}%` }} className="bg-indigo-400" title="Corporate Income Tax"></span>
              <span style={{ width: `${netWidthPct}%` }} className="bg-emerald-500" title="Remaining Net profits"></span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-[10px] font-semibold text-slate-500">
              <div className="border-l-2 border-red-500 pl-1.5">
                <span>{batch13.totalCogs}</span>
                <span className="font-mono text-slate-700 block font-bold">${totalCOGS.toLocaleString()}</span>
              </div>
              <div className="border-l-2 border-amber-500 pl-1.5">
                <span>{batch13.fixedCosts}</span>
                <span className="font-mono text-slate-700 block font-bold">${fixedCosts.toLocaleString()}</span>
              </div>
              <div className="border-l-2 border-indigo-400 pl-1.5">
                <span>{batch13.taxAllocation}</span>
                <span className="font-mono text-slate-700 block font-bold">${taxAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="border-l-2 border-emerald-500 pl-1.5">
                <span>{batch13.netProfits}</span>
                <span className="font-mono text-slate-700 block font-bold">${Math.max(0, netProfitAfterTax).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          </div>

          {/* Pricing Tiers Analysis Table */}
          {priceTiers.length > 0 && (
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 text-xs font-bold text-white flex justify-between items-center">
                <span className="uppercase tracking-wider">{batch13.priceElasticityMarginMatrix}</span>
                <span className="text-[10px] text-indigo-400 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-full uppercase">Unit COGS: ${costPrice}</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-150 border-b border-slate-200 text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider">
                      <th className="py-2 px-4">{calc.details}</th>
                      <th className="py-2 px-4">{calc.sellingPrice}</th>
                      <th className="py-2 px-4">{calc.profit}</th>
                      <th className="py-2 px-4">{calc.profitMargin}</th>
                      <th className="py-2 px-4 text-right">{calc.summary}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-600">
                    {priceTiers.map((tier) => (
                      <tr key={tier.label} className={`hover:bg-slate-50/50 ${tier.percentage === 0 ? "bg-indigo-50/40 border-y border-indigo-100" : ""}`}>
                        <td className={`py-2 px-4 font-bold ${tier.percentage === 0 ? "text-indigo-805 text-indigo-700" : "text-slate-500"}`}>
                          {tier.label}
                        </td>
                        <td className="py-2 px-4 font-mono font-bold text-slate-900">
                          ${tier.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className={`py-2 px-4 font-mono font-bold ${tier.unitProfit >= 0 ? "text-emerald-650" : "text-red-500"}`}>
                          ${tier.unitProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className="py-2 px-4 font-mono">
                          {tier.margin.toFixed(1)}%
                        </td>
                        <td className="py-2 px-4 text-right font-mono font-bold text-slate-700">
                          {tier.breakEvenUnits > 0 ? `${tier.breakEvenUnits.toLocaleString()} units` : "Infeasible"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

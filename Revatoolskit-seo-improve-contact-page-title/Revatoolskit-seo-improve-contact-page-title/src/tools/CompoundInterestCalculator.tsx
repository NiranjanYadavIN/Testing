import React, { useState, useEffect } from "react";
import { 
  TrendingUp, 
  Settings, 
  HelpCircle, 
  DollarSign, 
  Percent, 
  Calendar, 
  TrendingDown, 
  Clock, 
  ListOrdered,
  ChevronRight
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

interface CompoundYearlyRow {
  year: number;
  starting: number;
  addition: number;
  interest: number;
  ending: number;
  totalAdditions: number;
}

export default function CompoundInterestCalculator() {
  const { calc, batch9, batch11 } = useI18n();
  const [initialPrincipal, setInitialPrincipal] = useState<number>(10000);
  const [interestRate, setInterestRate] = useState<number>(6.0);
  const [years, setYears] = useState<number>(10);
  const [compoundFrequency, setCompoundFrequency] = useState<number>(12); // compound monthly
  const [additionAmount, setAdditionAmount] = useState<number>(200);
  const [additionFrequency, setAdditionFrequency] = useState<number>(12); // add monthly
  const [isStartOfPeriod, setIsStartOfPeriod] = useState<boolean>(true);

  // Computed results state
  const [finalBalance, setFinalBalance] = useState<number>(0);
  const [totalPrincipalInvested, setTotalPrincipalInvested] = useState<number>(0);
  const [totalInterestAccrued, setTotalInterestAccrued] = useState<number>(0);
  const [yearlyBreakdown, setYearlyBreakdown] = useState<CompoundYearlyRow[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const rowsPerPage = 10;

  const calculateCompoundInterest = () => {
    if (years <= 0 || interestRate < 0) {
      setFinalBalance(0);
      setTotalPrincipalInvested(0);
      setTotalInterestAccrued(0);
      setYearlyBreakdown([]);
      return;
    }

    const annualRate = interestRate / 100;
    let runningBalance = initialPrincipal;
    let runningTotalInvested = initialPrincipal;

    const breakdown: CompoundYearlyRow[] = [];

    // Simulate day-by-day or compounding-period calculations to be mathematically exact
    // We run a month-by-month compounding loop to record yearly snapshots correctly
    const months = years * 12;
    let yearlyAdditionSum = 0;
    let yearlyInterestSum = 0;
    let currentYearObj: CompoundYearlyRow | null = null;

    for (let m = 1; m <= months; m++) {
      const currentYearNumber = Math.ceil(m / 12);
      
      if (m % 12 === 1) {
        currentYearObj = {
          year: currentYearNumber,
          starting: runningBalance,
          addition: 0,
          interest: 0,
          ending: 0,
          totalAdditions: 0
        };
      }

      // 1. Regular Additions
      let addedThisMonth = 0;
      if (additionFrequency === 12) {
        addedThisMonth = additionAmount;
      } else if (additionFrequency === 1 && m % 12 === 1) {
        addedThisMonth = additionAmount;
      }

      if (isStartOfPeriod && addedThisMonth > 0) {
        runningBalance += addedThisMonth;
        runningTotalInvested += addedThisMonth;
        yearlyAdditionSum += addedThisMonth;
      }

      // 2. Compounding Step
      // Compounding compounding frequency
      // Let's say compoundFrequency is monthly (12). Meaning each month, we compound once with rate r = annualRate / 12.
      // If compoundFrequency is quarterly (4), we compound only at m = 3, 6, 9, 12 with rate = r = annualRate / 4.
      // If compoundFrequency is daily (365) or weekly (52) or standard compounding continuous rates we can simplify:
      // Interest generated in this particular month is Balance * (rate / 12) for simplicity, or relative exact fractions
      const compoundStepInThisMonth = (12 / compoundFrequency); // e.g. compound quarterly (4) means every 3 months (12/4)
      const isCompoundingMonth = (m % compoundStepInThisMonth === 0);
      
      let interestEarnedThisMonth = 0;
      if (isCompoundingMonth) {
        // Compound interest earned on the balance accumulated during this step
        // A simple proper way is to compound month-by-month at effective compound factor:
        interestEarnedThisMonth = runningBalance * (Math.pow(1 + annualRate / compoundFrequency, compoundFrequency / 12) - 1);
      } else {
        interestEarnedThisMonth = runningBalance * (annualRate / 12);
      }

      runningBalance += interestEarnedThisMonth;
      yearlyInterestSum += interestEarnedThisMonth;

      if (!isStartOfPeriod && addedThisMonth > 0) {
        runningBalance += addedThisMonth;
        runningTotalInvested += addedThisMonth;
        yearlyAdditionSum += addedThisMonth;
      }

      // Year-end snapshot compilation
      if (m % 12 === 0 && currentYearObj) {
        currentYearObj.addition = yearlyAdditionSum;
        currentYearObj.interest = yearlyInterestSum;
        currentYearObj.ending = runningBalance;
        currentYearObj.totalAdditions = runningTotalInvested;
        breakdown.push(currentYearObj);

        // Reset yearly sum
        yearlyAdditionSum = 0;
        yearlyInterestSum = 0;
      }
    }

    setFinalBalance(runningBalance);
    setTotalPrincipalInvested(runningTotalInvested);
    setTotalInterestAccrued(runningBalance - runningTotalInvested);
    setYearlyBreakdown(breakdown);
  };

  useEffect(() => {
    calculateCompoundInterest();
    setCurrentPage(1);
  }, [initialPrincipal, interestRate, years, compoundFrequency, additionAmount, additionFrequency, isStartOfPeriod]);

  // Paginated elements
  const paginatedYears = yearlyBreakdown.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );
  const totalPages = Math.ceil(yearlyBreakdown.length / rowsPerPage);

  const initialPct = finalBalance > 0 ? (initialPrincipal / finalBalance) * 100 : 0;
  const additionsPct = finalBalance > 0 ? ((totalPrincipalInvested - initialPrincipal) / finalBalance) * 100 : 0;
  const compoundInterestPct = finalBalance > 0 ? (totalInterestAccrued / finalBalance) * 100 : 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="compound-interest-calculator-tool">
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-650" /> Premium Compound Interest Calculator
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Model passive investment growth, add custom periodic deposit additions, and compare various compounding frequencies 100% offline.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Parameters Section */}
        <div className="lg:col-span-5 bg-slate-50/50 border border-slate-200/60 p-5 rounded-2xl space-y-5">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5 border-b border-slate-200/40 pb-2">
            <Settings className="w-4 h-4 text-slate-400" /> {calc.inputs}
          </h3>

          {/* Initial Principal */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.principal}:
            </label>
            <div className="relative rounded-lg shadow-sm">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <DollarSign className="w-4 h-4" />
              </span>
              <NumericInput
                min={0}
                value={initialPrincipal}
                onValueChange={setInitialPrincipal}
                className="w-full pl-9 pr-4 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
            <input
              type="range"
              min="0"
              max="500000"
              step="5000"
              value={initialPrincipal}
              onChange={(e) => setInitialPrincipal(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>

          {/* Interest Rate */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.interestRate} (%):
            </label>
            <div className="relative rounded-lg shadow-sm">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Percent className="w-3.5 h-3.5" />
              </span>
              <NumericInput
                min={0}
                step="0.1"
                value={interestRate}
                onValueChange={setInterestRate}
                className="w-full pl-9 pr-4 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
            <input
              type="range"
              min="0.5"
              max="20"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>

          {/* Period in Years */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.years}:
            </label>
            <NumericInput
              min={1}
              max={50}
              integer
              value={years}
              onValueChange={setYears}
              className="w-full px-3 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
            />
            <input
              type="range"
              min="1"
              max="50"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>

          {/* Compound Frequency Selector */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.compoundFrequency}:
            </label>
            <select
              value={compoundFrequency}
              onChange={(e) => setCompoundFrequency(Number(e.target.value))}
              className="w-full bg-white px-3 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
            >
              <option value={365}>{batch9.compoundDaily}</option>
              <option value={52}>{batch9.compoundWeekly}</option>
              <option value={12}>{calc.monthly} (12/Yr)</option>
              <option value={4}>{calc.quarterly} (4/Yr)</option>
              <option value={2}>{calc.semiAnnually} (2/Yr)</option>
              <option value={1}>{calc.annually} (1/Yr)</option>
            </select>
          </div>

          {/* Regular additions simulator */}
          <div className="border-t border-slate-200/60 pt-4 space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-700">{batch9.compoundAdditionsBooster}</h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  {batch9.compoundAdditionAmount}
                </label>
                <div className="relative rounded-lg shadow-sm">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <DollarSign className="w-3.5 h-3.5" />
                  </span>
                  <NumericInput
                    min={0}
                    value={additionAmount}
                    onValueChange={setAdditionAmount}
                    className="w-full pl-9 pr-3 py-2 text-xs font-semibold border border-slate-150 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  {batch9.compoundAdditionInterval}
                </label>
                <select
                  value={additionFrequency}
                  onChange={(e) => setAdditionFrequency(Number(e.target.value))}
                  className="w-full bg-white px-2 py-2 text-xs font-semibold border border-slate-150 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                >
                  <option value={12}>{batch9.compoundMonthlyInterval}</option>
                  <option value={1}>{batch9.compoundAnnualInterval}</option>
                </select>
              </div>
            </div>

            {/* Addition Timing */}
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 bg-slate-100/55 p-2.5 rounded-lg border border-slate-200/40">
              <span>{batch9.compoundTimingFactor}</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsStartOfPeriod(true)}
                  className={`px-2 py-1 rounded text-[10px] font-extrabold uppercase transition-colors ${isStartOfPeriod ? "bg-indigo-600 text-white shadow-sm" : "bg-white hover:bg-slate-250 border border-slate-200 text-slate-600"}`}
                >
                  {batch9.compoundStartOfMonth}
                </button>
                <button
                  type="button"
                  onClick={() => setIsStartOfPeriod(false)}
                  className={`px-2 py-1 rounded text-[10px] font-extrabold uppercase transition-colors ${!isStartOfPeriod ? "bg-indigo-600 text-white shadow-sm" : "bg-white hover:bg-slate-250 border border-slate-200 text-slate-600"}`}
                >
                  {batch9.compoundEndOfMonth}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard displays */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Wealth Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
              <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">{calc.futureValue}</span>
              <div className="text-2xl font-black mt-2 text-white">${finalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <Clock className="absolute right-2 bottom-2 w-12 h-12 text-white/5 pointer-events-none" />
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{calc.investedAmount}</span>
              <div className="text-2xl font-black mt-2 text-slate-800">${totalPrincipalInvested.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <span className="text-[10px] text-slate-400 block mt-1">({((totalPrincipalInvested / finalBalance) * 100 || 0).toFixed(1)}% of total)</span>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{calc.totalInterest}</span>
              <div className="text-2xl font-black mt-2 text-emerald-650">${totalInterestAccrued.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <span className="text-[10px] text-emerald-500 block font-bold mt-1">+{compoundInterestPct.toFixed(1)}% boost</span>
            </div>
          </div>

          {/* Split Bars */}
          <div className="bg-slate-50/50 border border-slate-200/80 p-5 rounded-2xl space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">{batch11.assetCumulativeDistribution}</h4>
            <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden flex">
              <div style={{ width: `${initialPct}%` }} className="bg-indigo-600" title="Initial principal"></div>
              <div style={{ width: `${additionsPct}%` }} className="bg-indigo-400" title="Regular additions"></div>
              <div style={{ width: `${compoundInterestPct}%` }} className="bg-emerald-500" title="Compound interest earned"></div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-left">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
                  <span>{batch11.initialPrincipal}</span>
                </div>
                <span className="text-xs font-black block font-mono pl-4 mt-0.5">${initialPrincipal.toLocaleString()}</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400"></span>
                  <span>{batch11.depositedAdditions}</span>
                </div>
                <span className="text-xs font-black block font-mono pl-4 mt-0.5">${Math.max(0, totalPrincipalInvested - initialPrincipal).toLocaleString()}</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span>{batch11.totalYield}</span>
                </div>
                <span className="text-xs font-black block font-mono pl-4 mt-0.5 text-emerald-650">${totalInterestAccrued.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          </div>

          {/* Year-on-Year Growth Projections Table */}
          {yearlyBreakdown.length > 0 && (
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 text-xs font-bold text-white flex items-center justify-between">
                <span className="uppercase tracking-wider">{batch9.compoundYearlyBreakdown}</span>
                <span className="text-[10px] font-bold bg-slate-800 text-indigo-400 border border-slate-700 px-2 py-0.5 rounded-full">
                  compounding factor: {compoundFrequency}/Yr
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-150 border-b border-slate-200 text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider">
                      <th className="py-2.5 px-4 text-center">{calc.years || "Year"}</th>
                      <th className="py-2.5 px-4">{batch11.startingBalance}</th>
                      <th className="py-2.5 px-4">{batch11.annualAdditions}</th>
                      <th className="py-2.5 px-4">{batch11.compoundInterest}</th>
                      <th className="py-2.5 px-4 text-right">{batch11.endingWealthBalance}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-600">
                    {paginatedYears.map((row) => (
                      <tr key={row.year} className="hover:bg-slate-50/50">
                        <td className="py-2.5 px-4 text-center font-mono font-bold text-slate-400">yr {row.year}</td>
                        <td className="py-2.5 px-4 font-mono">${row.starting.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="py-2.5 px-4 font-mono text-indigo-650">+${row.addition.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="py-2.5 px-4 font-mono text-emerald-600 font-bold">+${row.interest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="py-2.5 px-4 text-right font-mono text-slate-900 font-extrabold">${row.ending.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Paginated Controller */}
              {totalPages > 1 && (
                <div className="bg-slate-50/60 px-4 py-2 border-t border-slate-150 flex items-center justify-between text-xs">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="cursor-pointer border border-slate-200 px-3 py-1 rounded-md bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-bold"
                  >
                    Previous Page
                  </button>
                  <span className="font-bold text-slate-500">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="cursor-pointer border border-slate-200 px-3 py-1 rounded-md bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-bold"
                  >
                    Next Page
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

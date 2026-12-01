import React, { useState, useEffect } from "react";
import { 
  Calculator, 
  Settings, 
  HelpCircle, 
  DollarSign, 
  Calendar, 
  TrendingDown, 
  FileSpreadsheet, 
  TrendingUp, 
  Percent,
  Download,
  RefreshCw,
  Clock
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

interface ScheduleRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  remaining: number;
  extraPaid: number;
}

export default function LoanCalculator() {
  const { calc, batch9, batch11 } = useI18n();
  const [principal, setPrincipal] = useState<number>(100000);
  const [interestRate, setInterestRate] = useState<number>(7.5);
  const [tenureYears, setTenureYears] = useState<number>(15);
  const [tenureMonths, setTenureMonths] = useState<number>(0);
  const [extraMonthly, setExtraMonthly] = useState<number>(0);
  const [oneOffPrepay, setOneOffPrepay] = useState<number>(0);
  const [prepayMonth, setPrepayMonth] = useState<number>(12);

  // Computed states
  const [emi, setEmi] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);
  const [actualTenure, setActualTenure] = useState<number>(0);
  const [interestSaved, setInterestSaved] = useState<number>(0);
  const [schedule, setSchedule] = useState<ScheduleRow[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const rowsPerPage = 12;

  const calculateLoan = () => {
    const totalMonths = (tenureYears * 12) + tenureMonths;
    if (totalMonths <= 0 || principal <= 0 || interestRate < 0) {
      setEmi(0);
      setTotalInterest(0);
      setTotalPayment(0);
      setSchedule([]);
      return;
    }

    const r = (interestRate / 12) / 100;
    
    // Calculated Standard EMI (without prepayments)
    let standardEmi = 0;
    if (r === 0) {
      standardEmi = principal / totalMonths;
    } else {
      standardEmi = (principal * r * Math.pow(1 + r, totalMonths)) / (Math.pow(1 + r, totalMonths) - 1);
    }
    setEmi(standardEmi);

    // Amortization Schedule with Extra Prepayments
    let remPrincipal = principal;
    const computedSchedule: ScheduleRow[] = [];
    let runningInterestSum = 0;

    for (let m = 1; m <= totalMonths; m++) {
      if (remPrincipal <= 0) break;

      const monthlyInterest = remPrincipal * r;
      let monthlyPrincipal = standardEmi - monthlyInterest;

      // Handle last month overflow
      if (monthlyPrincipal > remPrincipal) {
        monthlyPrincipal = remPrincipal;
      }

      let extraPaidThisMonth = extraMonthly;
      if (m === prepayMonth) {
        extraPaidThisMonth += oneOffPrepay;
      }

      // Cap at remaining
      if (monthlyPrincipal + extraPaidThisMonth > remPrincipal) {
        extraPaidThisMonth = remPrincipal - monthlyPrincipal;
      }

      const paymentTotal = monthlyInterest + monthlyPrincipal + extraPaidThisMonth;
      remPrincipal = remPrincipal - monthlyPrincipal - extraPaidThisMonth;

      computedSchedule.push({
        month: m,
        payment: paymentTotal,
        principal: monthlyPrincipal,
        interest: monthlyInterest,
        remaining: Math.max(0, remPrincipal),
        extraPaid: extraPaidThisMonth
      });

      runningInterestSum += monthlyInterest;
    }

    // Standard baseline (without prepay) to compute savings
    let baselineInterestSum = 0;
    let bPrincipal = principal;
    for (let m = 1; m <= totalMonths; m++) {
      const bInterest = bPrincipal * r;
      let bPrincipalPay = standardEmi - bInterest;
      if (bPrincipalPay > bPrincipal) bPrincipalPay = bPrincipal;
      bPrincipal -= bPrincipalPay;
      baselineInterestSum += bInterest;
      if (bPrincipal <= 0) break;
    }

    setTotalInterest(runningInterestSum);
    setTotalPayment(principal + runningInterestSum);
    setActualTenure(computedSchedule.length);
    setInterestSaved(Math.max(0, baselineInterestSum - runningInterestSum));
    setSchedule(computedSchedule);
  };

  useEffect(() => {
    calculateLoan();
    setCurrentPage(1);
  }, [principal, interestRate, tenureYears, tenureMonths, extraMonthly, oneOffPrepay, prepayMonth]);

  const totalPossibleMonths = (tenureYears * 12) + tenureMonths;
  const totalPrincipalPct = totalPayment > 0 ? (principal / totalPayment) * 100 : 0;
  const totalInterestPct = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  // Pagination slice
  const paginatedSchedule = schedule.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );
  const totalPages = Math.ceil(schedule.length / rowsPerPage);

  // SVG parameters
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (totalInterestPct / 100) * circumference;

  const exportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Month,Total Payment,Principal Repaid,Interest Fee,Extra Prepayment,Remaining Principal\n";
    schedule.forEach((row) => {
      csvContent += `${row.month},${row.payment.toFixed(2)},${row.principal.toFixed(2)},${row.interest.toFixed(2)},${row.extraPaid.toFixed(2)},${row.remaining.toFixed(2)}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "loan_amortization_schedule.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="loan-calculator-tool">
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-indigo-650" /> Premium Loan & Amortization Calculator
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Analyze compounding loan EMIs, simulate extra prepayments side-by-side, and inspect monthly repayment schedules 100% offline.
          </p>
        </div>
      </div>

      {/* Calculator Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Input Sidebar */}
        <div className="lg:col-span-5 bg-slate-50/50 border border-slate-200/60 p-5 rounded-2xl space-y-5">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5 border-b border-slate-200/40 pb-2">
            <Settings className="w-4 h-4 text-slate-400" /> {calc.inputs}
          </h3>

          {/* Principal */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.loanAmount}:
            </label>
            <div className="relative rounded-lg shadow-sm">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <DollarSign className="w-4 h-4" />
              </span>
              <NumericInput
                min={0}
                value={principal}
                onValueChange={setPrincipal}
                className="w-full pl-9 pr-4 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
            <input
              type="range"
              min="1000"
              max="1000000"
              step="5000"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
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
                step="0.05"
                value={interestRate}
                onValueChange={setInterestRate}
                className="w-full pl-9 pr-4 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
            <input
              type="range"
              min="1"
              max="25"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>

          {/* Tenure */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                {calc.years}:
              </label>
              <NumericInput
                min={0}
                integer
                value={tenureYears}
                onValueChange={setTenureYears}
                className="w-full px-3 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                {calc.months}:
              </label>
              <NumericInput
                min={0}
                max={11}
                integer
                value={tenureMonths}
                onValueChange={setTenureMonths}
                className="w-full px-3 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
          </div>

          <div className="border-t border-slate-200/60 pt-4 space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-700">{batch9.loanPrepaymentSimulator}</h4>
            
            {/* Monthly Extra */}
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">
                {batch9.loanExtraMonthly}
              </label>
              <div className="relative rounded-lg shadow-sm">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <DollarSign className="w-3.5 h-3.5" />
                </span>
                <NumericInput
                  min={0}
                  value={extraMonthly}
                  onValueChange={setExtraMonthly}
                  placeholder="0"
                  className="w-full pl-9 pr-4 py-2 text-xs font-semibold border border-slate-150 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                />
              </div>
            </div>

            {/* One-off lump sum */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  {batch9.loanLumpSum}
                </label>
                <div className="relative rounded-lg shadow-sm">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <DollarSign className="w-3.5 h-3.5" />
                  </span>
                  <NumericInput
                    min={0}
                    value={oneOffPrepay}
                    onValueChange={setOneOffPrepay}
                    placeholder="0"
                    className="w-full pl-9 pr-3 py-2 text-xs font-semibold border border-slate-150 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  {batch9.loanPrepayMonth}
                </label>
                <NumericInput
                  min={1}
                  integer
                  value={prepayMonth}
                  onValueChange={setPrepayMonth}
                  className="w-full px-3 py-2 text-xs font-semibold border border-slate-150 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Dashboard Summary */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main figures */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
              <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">{calc.monthlyEmi}</span>
              <div className="text-2xl font-black mt-2 text-white">${emi.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <Clock className="absolute right-2 bottom-2 w-12 h-12 text-white/5 pointer-events-none" />
            </div>

            <div className="bg-slate-50 border border-slate-200 shadow-sm p-4 rounded-xl text-center relative">
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{calc.totalInterest}</span>
              <div className="text-2xl font-black mt-2 text-slate-800">${totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <span className="text-[10px] text-slate-400 block mt-1">({totalInterestPct.toFixed(1)}% of loan size)</span>
            </div>

            <div className="bg-slate-50 border border-slate-200 shadow-sm p-4 rounded-xl text-center relative">
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{calc.totalPayment}</span>
              <div className="text-2xl font-black mt-2 text-slate-800">${totalPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <span className="text-[9px] font-bold text-indigo-650 bg-indigo-50 border border-indigo-100/50 px-2 py-0.5 rounded-full inline-block mt-1">
                {actualTenure} payments
              </span>
            </div>
          </div>

          {/* Prepayment savings alerts if active */}
          {(extraMonthly > 0 || oneOffPrepay > 0) && (
            <div className="bg-emerald-50/60 border border-emerald-200 p-4 rounded-2xl flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block">{batch11.prepaymentBoosterBenefits}</span>
                <p className="text-xs text-slate-600 mt-0.5 font-medium leading-relaxed">
                  By paying extra, you will close this loan <strong className="text-emerald-950">{totalPossibleMonths - actualTenure} months earlier</strong> and save <strong className="text-emerald-950">${interestSaved.toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong> in pure interest!
                </p>
              </div>
              <span className="text-2xl font-black text-emerald-600 shrink-0 bg-emerald-100/80 px-3 py-1.5 rounded-xl border border-emerald-250/50">
                -${interestSaved.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          )}

          {/* Quick Chart Graph and Cost split info rendering */}
          <div className="border border-slate-200 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center gap-6 bg-slate-50/30">
            {/* Circular Pie illustration */}
            <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  className="text-indigo-600"
                  strokeWidth="20"
                  stroke="currentColor"
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  className="text-amber-500"
                  strokeWidth="20"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  stroke="currentColor"
                  fill="transparent"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-xs font-bold text-slate-700">{batch11.costBalance}</span>
                <span className="text-[10px] font-bold text-slate-400">{batch11.splitRatio}</span>
              </div>
            </div>

            {/* Legend checklist */}
            <div className="flex-1 space-y-3 w-full">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{batch11.contributionChartLegend}</h4>
              <div className="flex items-center justify-between border-b border-slate-150 pb-2">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-indigo-600"></span>
                  <span className="text-xs font-semibold text-slate-600">{batch11.principalRepayment}</span>
                </div>
                <span className="text-xs font-bold font-mono text-slate-800">{totalPrincipalPct.toFixed(1)}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-500"></span>
                  <span className="text-xs font-semibold text-slate-600">{batch11.interestPaymentBurden}</span>
                </div>
                <span className="text-xs font-bold font-mono text-slate-800">{totalInterestPct.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          {/* Paginated Amortization list Table */}
          {schedule.length > 0 && (
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-white">
                <span className="font-extrabold uppercase tracking-wider">{batch9.loanAmortizationSchedule}</span>
                <button
                  type="button"
                  onClick={exportCSV}
                  className="cursor-pointer text-[10px] font-bold bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 px-3 py-1 rounded flex items-center gap-1 transition-colors"
                >
                  <Download className="w-3 h-3" /> {batch9.loanDownloadCsv}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider">
                      <th className="py-2.5 px-4 text-center">{calc.months || "Month"}</th>
                      <th className="py-2.5 px-4">{batch9.loanPrincipalRemaining}</th>
                      <th className="py-2.5 px-4">{calc.principal || "Principal Repaid"}</th>
                      <th className="py-2.5 px-4">{calc.totalInterest || "Interest Paid"}</th>
                      {schedule.some((r) => r.extraPaid > 0) && (
                        <th className="py-2.5 px-4">{batch11.extraPrepay}</th>
                      )}
                      <th className="py-2.5 px-4 text-right">{batch9.loanMonthlyPaymentSummary}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-600">
                    {paginatedSchedule.map((row) => (
                      <tr key={row.month} className="hover:bg-slate-50/50">
                        <td className="py-2.5 px-4 text-center font-mono font-bold text-slate-400">{row.month}</td>
                        <td className="py-2.5 px-4 font-mono font-bold text-slate-700">${row.remaining.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="py-2.5 px-4 font-mono text-indigo-700">${row.principal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="py-2.5 px-4 font-mono text-amber-600">${row.interest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        {schedule.some((r) => r.extraPaid > 0) && (
                          <td className="py-2.5 px-4 font-mono text-emerald-600">
                            {row.extraPaid > 0 ? `+$${row.extraPaid.toLocaleString()}` : "-"}
                          </td>
                        )}
                        <td className="py-2.5 px-4 text-right font-mono text-slate-800 font-bold">${row.payment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Paginated footer triggers */}
              {totalPages > 1 && (
                <div className="bg-slate-50/60 px-4 py-2 bg-gradient-to-r border-t border-slate-150 flex items-center justify-between text-xs">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="cursor-pointer border border-slate-200 px-3 py-1 rounded-md bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-bold"
                  >
                    Previous Year
                  </button>
                  <span className="font-bold text-slate-500">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="cursor-pointer border border-slate-200 px-3 py-1 rounded-md bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-bold"
                  >
                    Next Year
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

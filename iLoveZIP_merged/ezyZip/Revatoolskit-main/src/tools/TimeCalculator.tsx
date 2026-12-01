import React, { useState, useEffect } from "react";
import { 
  Calendar, 
  Settings, 
  HelpCircle, 
  Clock, 
  Sliders, 
  PlusCircle, 
  Trash2, 
  Activity, 
  DollarSign,
  ChevronRight,
  ListOrdered
} from "lucide-react";
import { useI18n } from "../i18n";
import { calendarDateTimeDifference, formatLocalDateInput, formatLocalDateTimeInput, addLocalCalendarDays } from "../lib/date-utils";
import NumericInput from "../components/NumericInput";

interface TimesheetItem {
  id: string;
  taskName: string;
  dateStr: string;
  clockIn: string;
  clockOut: string;
  breakMins: number;
}

export default function TimeCalculator() {
  const { calc, batch1Calc, t, batch13 } = useI18n();
  const today = new Date();
  const todayString = formatLocalDateInput(today);
  const tomorrowString = formatLocalDateInput(addLocalCalendarDays(today, 1));
  const [activeTab, setActiveTab] = useState<string>("duration");

  // Mode 1: Date Delta States
  const [startDate, setStartDate] = useState<string>(todayString);
  const [startTime, setStartTime] = useState<string>("09:00");
  const [endDate, setEndDate] = useState<string>(formatLocalDateInput(addLocalCalendarDays(today, 4)));
  const [endTime, setEndTime] = useState<string>("18:30");
  const [excludeWeekends, setExcludeWeekends] = useState<boolean>(false);

  // Mode 1 Outputs
  const [dateDeltaDays, setDateDeltaDays] = useState<number>(0);
  const [dateDeltaHours, setDateDeltaHours] = useState<number>(0);
  const [dateDeltaFormattedStr, setDateDeltaFormattedStr] = useState<string>("");

  // Mode 2: Timesheet compiler states
  const [timesheetList, setTimesheetList] = useState<TimesheetItem[]>([
    { id: "1", taskName: "Sample work session", dateStr: todayString, clockIn: "09:00", clockOut: "17:30", breakMins: 45 },
    { id: "2", taskName: "Sample work session", dateStr: tomorrowString, clockIn: "10:00", clockOut: "18:00", breakMins: 30 }
  ]);
  const [newLegTaskName, setNewLegTaskName] = useState<string>("");
  const [newLegDate, setNewLegDate] = useState<string>(todayString);
  const [newLegClockIn, setNewLegClockIn] = useState<string>("09:00");
  const [newLegClockOut, setNewLegClockOut] = useState<string>("17:00");
  const [newLegBreak, setNewLegBreak] = useState<number>(30);
  const [billingHourlyRate, setBillingHourlyRate] = useState<number>(45);

  // Mode 3: Time Math States
  const [mathBaseDate, setMathBaseDate] = useState<string>(formatLocalDateTimeInput(today));
  const [mathYears, setMathYears] = useState<number>(0);
  const [mathMonths, setMathMonths] = useState<number>(0);
  const [mathDays, setMathDays] = useState<number>(5);
  const [mathHours, setMathHours] = useState<number>(3);
  const [mathMinutes, setMathMinutes] = useState<number>(30);
  const [mathOperation, setMathOperation] = useState<string>("add"); // add or subtract
  const [mathResultStr, setMathResultStr] = useState<string>("");

  // Calculate Date difference
  const calculateDateDelta = () => {
    const startObj = new Date(`${startDate}T${startTime}`);
    const endObj = new Date(`${endDate}T${endTime}`);

    if (isNaN(startObj.getTime()) || isNaN(endObj.getTime())) {
      setDateDeltaFormattedStr("Invalid Date Input");
      return;
    }

    if (endObj < startObj) {
      setDateDeltaFormattedStr("End date occurs before Start date.");
      return;
    }

    // Standard raw milliseconds delta
    let deltaMs = endObj.getTime() - startObj.getTime();

    // Weekend exclusion filter
    if (excludeWeekends) {
      let tempDate = new Date(startObj);
      let workingMs = 0;
      
      // Calculate day-by-day increments
      while (tempDate < endObj) {
        const nextDay = new Date(tempDate);
        nextDay.setDate(nextDay.getDate() + 1);
        
        let activeEndLimit = nextDay > endObj ? endObj : nextDay;
        const dayOfWeek = tempDate.getDay(); // 0 is Sunday, 6 is Saturday

        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
          workingMs += (activeEndLimit.getTime() - tempDate.getTime());
        }
        tempDate = nextDay;
      }
      deltaMs = workingMs;
    }

    const totalHours = Math.floor(deltaMs / (1000 * 60 * 60));
    const totalDays = parseFloat((deltaMs / (1000 * 60 * 60 * 24)).toFixed(2));

    setDateDeltaDays(totalDays);
    setDateDeltaHours(totalHours);

    // Keep calendar span separate from working-time totals when weekends are excluded.
    const duration = calendarDateTimeDifference(startObj, endObj);
    const remHours = totalHours % 24;
    const remMins = Math.floor((deltaMs / (1000 * 60)) % 60);

    let formatStr = "";
    if (excludeWeekends) {
      const calendarParts = [
        duration.years ? duration.years + " Years" : "",
        duration.months ? duration.months + " Months" : "",
        duration.days ? duration.days + " Days" : "",
      ].filter(Boolean).join(", ") || "less than one calendar day";
      formatStr = "Calendar span: " + calendarParts + ". Working time excluding weekends: " +
        totalHours + " Hours, and " + remMins + " Minutes";
    } else {
      const parts = [
        duration.years ? duration.years + " Years" : "",
        duration.months ? duration.months + " Months" : "",
        duration.days ? duration.days + " Days" : "",
        duration.hours + " Hours",
        duration.minutes + " Minutes",
      ].filter(Boolean);
      formatStr = parts.join(", ");
    }
    setDateDeltaFormattedStr(formatStr);
  };

  // Compile individual Timesheet hours
  const calculateItemHours = (item: TimesheetItem) => {
    const inObj = new Date(`${item.dateStr}T${item.clockIn}`);
    const outObj = new Date(`${item.dateStr}T${item.clockOut}`);
    if (isNaN(inObj.getTime()) || isNaN(outObj.getTime()) || outObj.getTime() === inObj.getTime()) return 0;
    if (outObj.getTime() < inObj.getTime()) outObj.setDate(outObj.getDate() + 1);

    const diffMins = (outObj.getTime() - inObj.getTime()) / (1000 * 60);
    const netMins = diffMins - item.breakMins;
    return Math.max(0, netMins / 60);
  };

  // Timesheet Grand Totals
  const totalTimesheetHours = timesheetList.reduce((acc, current) => {
    return acc + calculateItemHours(current);
  }, 0);

  const totalBillingBill = totalTimesheetHours * billingHourlyRate;

  // Add item helper
  const handleAddTimesheetLog = () => {
    const task = newLegTaskName.trim() || `Timesheet Task #${timesheetList.length + 1}`;
    const newItem: TimesheetItem = {
      id: Math.random().toString(),
      taskName: task,
      dateStr: newLegDate,
      clockIn: newLegClockIn,
      clockOut: newLegClockOut,
      breakMins: newLegBreak
    };
    setTimesheetList((prev) => [...prev, newItem]);
    setNewLegTaskName("");
  };

  const deleteTimesheetLog = (id: string) => {
    setTimesheetList((prev) => prev.filter((item) => item.id !== id));
  };

  // Mode 3: Date Math calculate
  const calculateTimeMath = () => {
    const baseObj = new Date(mathBaseDate);
    if (isNaN(baseObj.getTime())) {
      setMathResultStr("Invalid Base Date input");
      return;
    }

    const directionMultiplier = mathOperation === "add" ? 1 : -1;

    // Apply years and months together, clamping dates such as Jan 31 to the target month's last day.
    const monthOffset = (mathYears * 12 + mathMonths) * directionMultiplier;
    const targetMonth = new Date(
      baseObj.getFullYear(),
      baseObj.getMonth() + monthOffset,
      1,
      baseObj.getHours(),
      baseObj.getMinutes(),
      baseObj.getSeconds(),
      baseObj.getMilliseconds()
    );
    const lastDay = new Date(targetMonth.getFullYear(), targetMonth.getMonth() + 1, 0).getDate();
    const newDate = new Date(
      targetMonth.getFullYear(),
      targetMonth.getMonth(),
      Math.min(baseObj.getDate(), lastDay),
      baseObj.getHours(),
      baseObj.getMinutes(),
      baseObj.getSeconds(),
      baseObj.getMilliseconds()
    );
    newDate.setDate(newDate.getDate() + (mathDays * directionMultiplier));
    newDate.setHours(newDate.getHours() + (mathHours * directionMultiplier));
    newDate.setMinutes(newDate.getMinutes() + (mathMinutes * directionMultiplier));

    setMathResultStr(newDate.toLocaleString(undefined, { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    }));
  };

  useEffect(() => {
    calculateDateDelta();
  }, [startDate, startTime, endDate, endTime, excludeWeekends]);

  useEffect(() => {
    calculateTimeMath();
  }, [mathBaseDate, mathYears, mathMonths, mathDays, mathHours, mathMinutes, mathOperation]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="time-calculator-tool">
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-650" /> Premium Time & Work Hours Calculator
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Solve date calendar offsets, track freelance task timesheets with custom billing, and execute math schedules offline.
          </p>
        </div>
      </div>

      {/* Calculator Inner Mode tabs */}
      <div className="flex border-b border-slate-200 pb-1 gap-2">
        <button
          onClick={() => setActiveTab("duration")}
          className={`cursor-pointer pb-2.5 px-3.5 text-xs font-bold border-b-2 transition-all ${activeTab === "duration" ? "border-indigo-600 text-indigo-750" : "border-transparent text-slate-400 hover:text-slate-600"}`}
        >
          Date Duration Delta
        </button>
        <button
          onClick={() => setActiveTab("timesheet")}
          className={`cursor-pointer pb-2.5 px-3.5 text-xs font-bold border-b-2 transition-all ${activeTab === "timesheet" ? "border-indigo-600 text-indigo-750" : "border-transparent text-slate-400 hover:text-slate-600"}`}
        >
          Freelancetimesheet logs compiler
        </button>
        <button
          onClick={() => setActiveTab("math")}
          className={`cursor-pointer pb-2.5 px-3.5 text-xs font-bold border-b-2 transition-all ${activeTab === "math" ? "border-indigo-600 text-indigo-750" : "border-transparent text-slate-400 hover:text-slate-600"}`}
        >
          Modular Date Math
        </button>
      </div>

      {/* Main grids depending on tabs */}
      <div className="mt-6">
        
        {/* TAB 1: DATE DELTA */}
        {activeTab === "duration" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-slate-50/50 border border-slate-200/60 p-5 rounded-2xl space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5 border-b border-slate-200/40 pb-2">
                <Sliders className="w-4 h-4 text-slate-400" /> Date bounds
              </h3>

              {/* Start Date */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Starting Date:</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Starting clock:</label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                  />
                </div>
              </div>

              {/* End Date */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Ending Date:</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Ending clock:</label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                  />
                </div>
              </div>

              {/* Exclude weekends checkbox */}
              <div className="border border-slate-200/65 bg-white p-3 rounded-lg flex items-center justify-between text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-1">{batch13.excludeWeekendDays}</span>
                <input
                  type="checkbox"
                  checked={excludeWeekends}
                  onChange={(e) => setExcludeWeekends(e.target.checked)}
                  className="w-4 h-4 text-indigo-650 rounded border-slate-300 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
                <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">{batch13.computedChronologicalDelta}</span>
                <div className="text-3xl font-black mt-3 text-white">
                  {dateDeltaDays} <span className="text-sm font-semibold text-slate-400">Days</span>
                </div>
                <div className="text-md text-emerald-400 font-mono font-bold mt-2">
                  (= {dateDeltaHours.toLocaleString()} Total Hours)
                </div>
                <Clock className="absolute right-2 bottom-2 w-12 h-12 text-white/5 pointer-events-none" />
              </div>

              {/* Human-readable Breakdown details */}
              <div className="border border-slate-200 rounded-2xl p-4.5 bg-slate-50/25 space-y-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">{batch13.expandedBreakdownRepresentation}</span>
                <p className="text-sm text-slate-800 font-bold leading-relaxed">
                  Date interval measures: <strong className="text-indigo-850">{dateDeltaFormattedStr}</strong>.
                </p>
                <div className="text-[11px] text-slate-500 font-semibold italic">
                  * leap year schedules, matching time-zone compounds and minute deviations parsed precisely.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TIMESHEET COMPILER */}
        {activeTab === "timesheet" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
            
            {/* Input logs panel */}
            <div className="lg:col-span-5 bg-slate-50/50 border border-slate-200/60 p-5 rounded-2xl space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-1 flex items-center gap-1.5 border-b border-slate-200/40 pb-2">
                <PlusCircle className="w-4 h-4 text-indigo-500" /> Log Work session
              </h3>

              {/* Task name */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Task description / title:</label>
                <input
                  type="text"
                  placeholder="e.g. Server module testing"
                  value={newLegTaskName}
                  onChange={(e) => setNewLegTaskName(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                />
              </div>

              {/* Date */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Session Date:</label>
                <input
                  type="date"
                  value={newLegDate}
                  onChange={(e) => setNewLegDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                />
              </div>

              {/* Clock In/Out */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Clock In:</label>
                  <input
                    type="time"
                    value={newLegClockIn}
                    onChange={(e) => setNewLegClockIn(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Clock Out:</label>
                  <input
                    type="time"
                    value={newLegClockOut}
                    onChange={(e) => setNewLegClockOut(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                  />
                </div>
              </div>

              {/* Break minutes */}
              <div className="grid grid-cols-2 gap-3 items-end">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Unpaid Break (Mins):</label>
                  <NumericInput
                    min={0}
                    integer
                    value={newLegBreak}
                    onValueChange={setNewLegBreak}
                    className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddTimesheetLog}
                  className="cursor-pointer text-xs font-bold bg-indigo-650 hover:bg-indigo-700 text-white py-2 px-3 rounded-lg shadow-sm transition-colors block text-center"
                >
                  Append Session
                </button>
              </div>

              {/* Hourly Billing Rate */}
              <div className="border-t border-slate-200/50 pt-4">
                <label className="text-xs font-bold text-indigo-850 block mb-1">Billing Rate per Hour ($):</label>
                <div className="relative rounded-lg shadow-sm">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <DollarSign className="w-3.5 h-3.5" />
                  </span>
                  <NumericInput
                    min={0}
                    value={billingHourlyRate}
                    onValueChange={setBillingHourlyRate}
                    className="w-32 pl-8 pr-3 py-1.5 text-xs font-bold text-slate-800 border border-indigo-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                  />
                </div>
              </div>
            </div>

            {/* Timesheet Logs display table */}
            <div className="lg:col-span-7 space-y-5">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
                  <span className="text-[9px] font-bold uppercase text-slate-500 tracking-wider">{batch13.cumulativeLaborHours}</span>
                  <div className="text-2xl font-black mt-1 text-slate-900">{totalTimesheetHours.toFixed(2)} Hrs</div>
                </div>

                <div className="bg-slate-900 text-white p-4 rounded-xl text-center">
                  <span className="text-[9px] font-bold uppercase text-indigo-400 tracking-widest">Est. Billing Amount</span>
                  <div className="text-2xl font-black mt-1 text-emerald-450">${totalBillingBill.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                </div>
              </div>

              {timesheetList.length === 0 ? (
                <div className="text-center py-16 text-xs text-slate-400 font-semibold border border-slate-150 rounded-2xl">
                  No work timesheet sessions compiled yet. Log metrics on left sidebar.
                </div>
              ) : (
                <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <div className="bg-slate-900 text-white px-4 py-3 text-xs font-bold uppercase tracking-wider">
                    Timesheet entries records
                  </div>

                  <div className="divide-y divide-slate-100">
                    {timesheetList.map((item) => {
                      const netHrs = calculateItemHours(item);
                      return (
                        <div key={item.id} className="flex justify-between items-center p-3 hover:bg-slate-50 text-xs font-semibold">
                          <div className="space-y-0.5 max-w-[70%]">
                            <div className="text-slate-800 font-bold truncate">{item.taskName}</div>
                            <div className="text-[10px] text-slate-400 font-mono">
                              Date: {item.dateStr} • {item.clockIn} to {item.clockOut} ({item.breakMins}m unpaid break)
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right font-mono">
                              <span className="text-slate-900 font-bold block">{netHrs.toFixed(2)} Hrs</span>
                              <span className="text-[10px] text-slate-450 block">${(netHrs * billingHourlyRate).toFixed(2)} bill</span>
                            </div>
                            <button
                              onClick={() => deleteTimesheetLog(item.id)}
                              className="cursor-pointer text-slate-300 hover:text-red-500 p-1.5 hover:bg-slate-100 rounded transition-colors"
                              title="Delete row"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 3: DATE MATH */}
        {activeTab === "math" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
            <div className="lg:col-span-5 bg-slate-50/50 border border-slate-200/60 p-5 rounded-2xl space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5 border-b border-slate-200/40 pb-2">
                <Sliders className="w-4 h-4 text-slate-400" /> Modular Settings
              </h3>

              {/* Base Date timestamp */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Base Date & Time Start:</label>
                <input
                  type="datetime-local"
                  value={mathBaseDate}
                  onChange={(e) => setMathBaseDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                />
              </div>

              {/* Add or Subtract trigger */}
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200/40">
                <span>Operation Direction:</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setMathOperation("add")}
                    className={`px-3 py-1 rounded text-[10px] font-extrabold uppercase transition-colors ${mathOperation === "add" ? "bg-indigo-650 text-white" : "bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-150"}`}
                  >
                    Add (+)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMathOperation("subtract")}
                    className={`px-3 py-1 rounded text-[10px] font-extrabold uppercase transition-colors ${mathOperation === "subtract" ? "bg-indigo-650 text-white" : "bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-150"}`}
                  >
                    Subtract (-)
                  </button>
                </div>
              </div>

              {/* Param Grid parameters */}
              <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                <div>
                  <label className="text-[10px] uppercase text-slate-500 block mb-0.5">Years:</label>
                  <NumericInput
                    min={0}
                    integer
                    value={mathYears}
                    onValueChange={setMathYears}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded text-center"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase text-slate-500 block mb-0.5">Months:</label>
                  <NumericInput
                    min={0}
                    integer
                    value={mathMonths}
                    onValueChange={setMathMonths}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded text-center"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase text-slate-500 block mb-0.5">Days:</label>
                  <NumericInput
                    min={0}
                    integer
                    value={mathDays}
                    onValueChange={setMathDays}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded text-center"
                  />
                </div>
                <div className="pt-2">
                  <label className="text-[10px] uppercase text-slate-500 block mb-0.5">Hours:</label>
                  <NumericInput
                    min={0}
                    integer
                    value={mathHours}
                    onValueChange={setMathHours}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded text-center"
                  />
                </div>
                <div className="pt-2">
                  <label className="text-[10px] uppercase text-slate-500 block mb-0.5">Minutes:</label>
                  <NumericInput
                    min={0}
                    integer
                    value={mathMinutes}
                    onValueChange={setMathMinutes}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded text-center"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
                <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">{batch13.resultingTargetDateOutcome}</span>
                <div className="text-xl font-black mt-3 text-white leading-relaxed">
                  {mathResultStr}
                </div>
                <Calendar className="absolute right-2 bottom-2 w-12 h-12 text-white/5 pointer-events-none" />
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

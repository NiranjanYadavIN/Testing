import { useState, useEffect, useRef } from "react";
import { 
  Copy, 
  Check, 
  Clock, 
  Calendar, 
  ArrowLeftRight, 
  FileCode, 
  Info,
  Globe,
  Settings
} from "lucide-react";
import { useI18n } from "../i18n";
import { getEpochConverterTranslations } from "../i18n/epoch-converter-translations";

// Helper to determine if a year is a leap year
function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

// Get day count of the year
function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime() + ((start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

// Format relative date (e.g. "2 hours ago", "in 3 days")
function getRelativeTimeString(epochSeconds: number, lang = "en", justNowText = "just now"): string {
  const now = Math.floor(Date.now() / 1000);
  const diff = epochSeconds - now;
  const absDiff = Math.abs(diff);

  if (absDiff < 5) return justNowText;

  let rtf: Intl.RelativeTimeFormat;
  try {
    rtf = new Intl.RelativeTimeFormat(lang || "en", { numeric: "auto" });
  } catch {
    rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  }
  
  if (absDiff < 60) {
    return rtf.format(diff > 0 ? absDiff : -absDiff, "second");
  }
  
  const mins = Math.floor(absDiff / 60);
  if (mins < 60) {
    return rtf.format(diff > 0 ? mins : -mins, "minute");
  }
  
  const hours = Math.floor(mins / 60);
  if (hours < 24) {
    return rtf.format(diff > 0 ? hours : -hours, "hour");
  }
  
  const days = Math.floor(hours / 24);
  if (days < 30) {
    return rtf.format(diff > 0 ? days : -days, "day");
  }
  
  const months = Math.floor(days / 30);
  if (months < 12) {
    return rtf.format(diff > 0 ? months : -months, "month");
  }
  
  const years = Math.floor(months / 12);
  return rtf.format(diff > 0 ? years : -years, "year");
}

const SNIPPETS = {
  js: {
    title: "JavaScript / Node.js",
    sec: "Math.floor(Date.now() / 1000)",
    ms: "Date.now()"
  },
  python: {
    title: "Python",
    sec: "import time\nint(time.time())",
    ms: "import time\nint(time.time() * 1000)"
  },
  go: {
    title: "Go",
    sec: "import \"time\"\ntime.Now().Unix()",
    ms: "import \"time\"\ntime.Now().UnixMilli()"
  },
  java: {
    title: "Java",
    sec: "System.currentTimeMillis() / 1000",
    ms: "System.currentTimeMillis()"
  },
  php: {
    title: "PHP",
    sec: "time()",
    ms: "round(microtime(true) * 1000)"
  },
  csharp: {
    title: "C# / .NET",
    sec: "DateTimeOffset.UtcNow.ToUnixTimeSeconds()",
    ms: "DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()"
  }
};

export default function EpochConverter() {
  const { lang, ws } = useI18n();
  const et = getEpochConverterTranslations(lang);
  // Live ticking clock state
  const [liveEpoch, setLiveEpoch] = useState(Math.floor(Date.now() / 1000));
  const [liveTicking, setLiveTicking] = useState(true);
  const [copiedLive, setCopiedLive] = useState(false);

  // Decode State (Epoch -> Human)
  const [decodeInput, setDecodeInput] = useState(() => Math.floor(Date.now() / 1000).toString());
  const [decodeUnit, setDecodeUnit] = useState<"sec" | "ms">("sec");
  const [decodedData, setDecodedData] = useState<any>(null);
  const [decodeError, setDecodeError] = useState<string | null>(null);

  // Encode State (Human -> Epoch)
  const [calendarDate, setCalendarDate] = useState("");
  const [calendarTime, setCalendarTime] = useState("");
  const [calendarTimezone, setCalendarTimezone] = useState<"local" | "utc">("local");
  const [encodedSeconds, setEncodedSeconds] = useState<number>(0);
  const [encodedMs, setEncodedMs] = useState<number>(0);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedSnippet, setSelectedSnippet] = useState<keyof typeof SNIPPETS>("js");

  // Live ticking interval
  useEffect(() => {
    if (!liveTicking) return;
    const interval = setInterval(() => {
      setLiveEpoch(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [liveTicking]);

  // Decode when decodeInput or decodeUnit modifies
  useEffect(() => {
    const rawVal = decodeInput.trim();
    if (!rawVal) {
      setDecodedData(null);
      setDecodeError(null);
      return;
    }

    // Attempt to parse float/int
    const numericEpoch = Number(rawVal);
    if (isNaN(numericEpoch)) {
      setDecodeError("Please enter a valid numeric epoch timestamp");
      setDecodedData(null);
      return;
    }

    setDecodeError(null);

    // Dynamic scale guessing (e.g. if length is > 11 digits, guess milliseconds)
    let isMsGuess = decodeUnit === "ms";
    if (rawVal.length >= 12 && decodeUnit === "sec") {
      // Auto switch or warn
      isMsGuess = true;
    }

    let timestampInSeconds = isMsGuess ? numericEpoch / 1000 : numericEpoch;
    let timestampInMs = isMsGuess ? numericEpoch : numericEpoch * 1000;

    try {
      const date = new Date(timestampInMs);
      if (isNaN(date.getTime())) {
        throw new Error("Date is invalid");
      }

      setDecodedData({
        sec: Math.floor(timestampInSeconds),
        ms: Math.floor(timestampInMs),
        utcStr: date.toUTCString(),
        localStr: date.toString(),
        isoStr: date.toISOString(),
        relative: getRelativeTimeString(timestampInSeconds, lang, "just now"),
        year: date.getFullYear(),
        dayOfYear: getDayOfYear(date),
        leapYear: isLeapYear(date.getFullYear()),
        unitGuessed: isMsGuess ? et.epochMilliseconds : et.epochSeconds
      });
    } catch {
      setDecodeError("Unable to parse date from epoch value");
      setDecodedData(null);
    }
  }, [decodeInput, decodeUnit, lang, et]);

  // Initialize Calendar States
  useEffect(() => {
    const now = new Date();
    
    // Format YYYY-MM-DD
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    setCalendarDate(`${yyyy}-${mm}-${dd}`);

    // Format HH:MM
    const hh = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    setCalendarTime(`${hh}:${min}`);
  }, []);

  // Compute encode timestamps on adjustment of calendar dates
  useEffect(() => {
    if (!calendarDate) return;

    try {
      const [year, month, day] = calendarDate.split("-").map(Number);
      const [hour, minute] = (calendarTime || "00:00").split(":").map(Number);

      let targetDate: Date;
      if (calendarTimezone === "utc") {
        targetDate = new Date(Date.UTC(year, month - 1, day, hour, minute, 0, 0));
      } else {
        targetDate = new Date(year, month - 1, day, hour, minute, 0, 0);
      }

      const totalMs = targetDate.getTime();
      const totalSec = Math.floor(totalMs / 1000);

      setEncodedMs(totalMs);
      setEncodedSeconds(totalSec);
    } catch {
      // Ignored
    }
  }, [calendarDate, calendarTime, calendarTimezone]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  const handleCopyLive = () => {
    navigator.clipboard.writeText(liveEpoch.toString()).then(() => {
      setCopiedLive(true);
      setTimeout(() => setCopiedLive(false), 1500);
    });
  };

  const loadCurrentIntoInput = () => {
    const current = Math.floor(Date.now() / 1000);
    setDecodeInput(current.toString());
    setDecodeUnit("sec");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8 animate-fade-in" id="epoch-converter-app">
      {/* Dynamic ticking clock top ribbon */}
      <div className="mb-6 bg-slate-900 text-teal-400 rounded-xl px-5 py-4 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-2.5">
          <Clock className="w-5 h-5 text-teal-400 animate-pulse" />
          <div>
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">{et.tickingClock}</div>
            <div className="font-mono text-2xl font-black tracking-tight">{liveEpoch}</div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setLiveTicking(!liveTicking)}
            className="px-3 py-1.5 border border-slate-800 hover:bg-slate-800 text-slate-300 font-bold rounded-lg text-xs tracking-wide uppercase transition-all cursor-pointer"
          >
            {liveTicking ? et.pauseClock : et.resumeClock}
          </button>
          
          <button
            onClick={handleCopyLive}
            className="px-4 py-1.5 bg-teal-500 hover:bg-teal-600 font-bold text-slate-950 rounded-lg text-xs tracking-wide uppercase transition-all shrink-0 cursor-pointer flex items-center space-x-1"
          >
            {copiedLive ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLive ? et.copied : et.copyEpoch}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT COLUMN: Decode (Epoch timestamp -> Human calendar date) */}
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 md:p-6 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 border-b border-slate-200/50 pb-2.5">
              <ArrowLeftRight className="w-4 h-4 text-indigo-600" /> {ws.decode || "Epoch to Human Date"}
            </h3>

            {/* Input field and unit choice */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-8 flex flex-col justify-end">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">{et.epochSeconds}:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={decodeInput}
                    onChange={(e) => setDecodeInput(e.target.value)}
                    placeholder="1751737600"
                    className="w-full px-4 py-2.5 font-mono text-sm border border-slate-250 bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 font-bold"
                  />
                </div>
              </div>

              <div className="sm:col-span-4 flex flex-col justify-end">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">{et.presumedUnit}:</label>
                <select
                  value={decodeUnit}
                  onChange={(e) => setDecodeUnit(e.target.value as "sec" | "ms")}
                  className="w-full px-3 py-2.5 text-xs font-bold border border-slate-250 bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500"
                >
                  <option value="sec">{et.seconds10Digits}</option>
                  <option value="ms">{et.milliseconds13Digits}</option>
                </select>
              </div>
            </div>

            {/* Helper load active action */}
            <div className="flex items-center justify-between text-xs pt-1 border-t border-dashed border-slate-200">
              <span className="text-slate-400 font-semibold">{ws.secureIsolationTitle}</span>
              <button
                type="button"
                onClick={loadCurrentIntoInput}
                className="text-indigo-600 font-bold hover:text-indigo-800 cursor-pointer"
              >
                {ws.currentEpoch || "Current Epoch"}
              </button>
            </div>

            {decodeError && (
              <div className="flex items-start gap-2.5 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-semibold">
                <Copy className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                <span>{decodeError}</span>
              </div>
            )}
          </div>

          {/* Results table if decodedData */}
          {decodedData ? (
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-250/60 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-slate-400" /> {ws.outputResult || "Output Result"}
                </span>
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-black uppercase tracking-wider">
                  {decodedData.unitGuessed}
                </span>
              </div>
              
              <div className="divide-y divide-slate-100 text-xs">
                {/* Relative time */}
                <div className="p-3.5 bg-amber-50/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-bold text-slate-500">{ws.relativeTime || "Relative Time"}:</span>
                  <span className="font-mono font-extrabold text-blue-700 bg-blue-50/50 px-2.5 py-1 border border-blue-105 rounded-md">
                    {decodedData.relative}
                  </span>
                </div>

                {/* ISO 8601 */}
                <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50/40">
                  <span className="font-bold text-slate-500">{et.iso8601Utc}:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-755 font-semibold break-all text-right select-all">{decodedData.isoStr}</span>
                    <button
                      onClick={() => handleCopy(decodedData.isoStr, "iso")}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer shrink-0"
                    >
                      {copiedId === "iso" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* UTC Date */}
                <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50/40">
                  <span className="font-bold text-slate-500">{et.utcTime}:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-755 font-semibold break-all text-right select-all">{decodedData.utcStr}</span>
                    <button
                      onClick={() => handleCopy(decodedData.utcStr, "utc")}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer shrink-0"
                    >
                      {copiedId === "utc" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Local Date */}
                <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50/40">
                  <span className="font-bold text-slate-500">{ws.localTime || "Local Time"}:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-755 font-semibold break-all text-right select-all">{decodedData.localStr}</span>
                    <button
                      onClick={() => handleCopy(decodedData.localStr, "local")}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer shrink-0"
                    >
                      {copiedId === "local" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Additional analytics details */}
                <div className="p-3.5 grid grid-cols-3 gap-3 bg-slate-50/60">
                  <div className="text-center p-2.5 bg-white border border-slate-200/50 rounded-lg">
                    <div className="text-[9px] uppercase font-bold text-slate-400">{et.dayOfYear}</div>
                    <div className="font-mono font-bold text-slate-800 text-sm mt-0.5">#{decodedData.dayOfYear}</div>
                  </div>
                  <div className="text-center p-2.5 bg-white border border-slate-200/50 rounded-lg">
                    <div className="text-[9px] uppercase font-bold text-slate-400">{et.leapYear}</div>
                    <div className="font-mono font-bold text-slate-800 text-sm mt-0.5">{decodedData.leapYear ? et.yes : et.no}</div>
                  </div>
                  <div className="text-center p-2.5 bg-white border border-slate-200/50 rounded-lg">
                    <div className="text-[9px] uppercase font-bold text-slate-400">{et.epochSeconds}</div>
                    <div className="font-mono font-bold text-indigo-700 text-xs mt-1 truncate select-all">{decodedData.sec}</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center space-y-2">
              <Info className="w-8 h-8 text-slate-300" />
              <p className="text-xs font-bold text-slate-400">{ws.options}</p>
              <p className="text-[11px] text-slate-400 max-w-xs">{ws.secureIsolationTitle}</p>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Encode (Human calendar date -> Epoch timestamp) */}
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 md:p-6 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 border-b border-slate-200/50 pb-2.5">
              <Calendar className="w-4 h-4 text-indigo-600" /> {ws.encode || "Human Date to Epoch"}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">{et.calendarDate}:</label>
                <input
                  type="date"
                  value={calendarDate}
                  onChange={(e) => setCalendarDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-250 bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 font-semibold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">{et.timeHHMM}:</label>
                <input
                  type="time"
                  value={calendarTime}
                  onChange={(e) => setCalendarTime(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-250 bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 font-semibold"
                />
              </div>
            </div>

            {/* Timezone picker selection */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">{ws.timeZone || "Timezone"}:</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCalendarTimezone("local")}
                  className={`px-3 py-2 rounded-lg text-xs font-bold text-center border transition-all cursor-pointer ${
                    calendarTimezone === "local"
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {ws.localTime || "Local Time"}
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarTimezone("utc")}
                  className={`px-3 py-2 rounded-lg text-xs font-bold text-center border transition-all cursor-pointer ${
                    calendarTimezone === "utc"
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  UTC
                </button>
              </div>
            </div>

            {/* Encoded Outputs block */}
            <div className="pt-3 border-t border-slate-200/80 space-y-3">
              <div className="flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-xl">
                <div>
                  <div className="text-[9px] uppercase font-extrabold text-slate-400">{et.epochSeconds} (10-digits)</div>
                  <div className="font-mono text-lg font-black text-indigo-700 mt-1 select-all">{encodedSeconds}</div>
                </div>
                <button
                  onClick={() => handleCopy(encodedSeconds.toString(), "enc-sec")}
                  className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-700 rounded-lg border border-slate-200/40 transition-colors cursor-pointer"
                >
                  {copiedId === "enc-sec" ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-xl">
                <div>
                  <div className="text-[9px] uppercase font-extrabold text-slate-400">{et.epochMilliseconds} (13-digits)</div>
                  <div className="font-mono text-lg font-black text-indigo-700 mt-1 select-all">{encodedMs}</div>
                </div>
                <button
                  onClick={() => handleCopy(encodedMs.toString(), "enc-ms")}
                  className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-700 rounded-lg border border-slate-200/40 transition-colors cursor-pointer"
                >
                  {copiedId === "enc-ms" ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Programming languages snippet reference */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4 text-slate-300">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-2.5 border-b border-slate-800">
              <FileCode className="w-4 h-4 text-teal-400" /> {et.codeCheatSheet}
            </h3>

            {/* Language tabs */}
            <div className="flex flex-wrap gap-1">
              {Object.keys(SNIPPETS).map((langKey) => (
                <button
                  key={langKey}
                  onClick={() => setSelectedSnippet(langKey as keyof typeof SNIPPETS)}
                  className={`px-2.5 py-1 text-[10px] uppercase font-black tracking-wide rounded cursor-pointer ${
                    selectedSnippet === langKey
                      ? "bg-teal-400 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {SNIPPETS[langKey as keyof typeof SNIPPETS].title.split(" ")[0]}
                </button>
              ))}
            </div>

            {/* Code display boxes */}
            <div className="space-y-3 font-mono text-[11px] pt-1">
              <div>
                <div className="text-[9px] font-bold text-slate-500 mb-1 uppercase">{et.getEpochSeconds}:</div>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex justify-between items-center">
                  <pre className="text-emerald-400 font-semibold">{SNIPPETS[selectedSnippet].sec}</pre>
                  <button
                    onClick={() => handleCopy(SNIPPETS[selectedSnippet].sec, "snippet-sec")}
                    className="text-slate-500 hover:text-slate-300 ml-2"
                  >
                    {copiedId === "snippet-sec" ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <div className="text-[9px] font-bold text-slate-500 mb-1 uppercase">{et.getEpochMs}:</div>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex justify-between items-center">
                  <pre className="text-emerald-400 font-semibold">{SNIPPETS[selectedSnippet].ms}</pre>
                  <button
                    onClick={() => handleCopy(SNIPPETS[selectedSnippet].ms, "snippet-ms")}
                    className="text-slate-500 hover:text-slate-300 ml-2"
                  >
                    {copiedId === "snippet-ms" ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

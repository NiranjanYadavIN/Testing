import React, { useState, useMemo } from "react";
import {
  Calculator,
  Database,
  Cloud,
  FileCode,
  HardDrive,
  Users,
  TrendingUp,
  HelpCircle,
  CheckCircle,
  Lightbulb,
  DollarSign,
  Info,
  Server,
  Globe,
  Settings,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

type ActiveTab = "calculator" | "compare" | "optimizer";

export default function FirebasePricingCalculator() {
  const { calc, batch1Calc, batch9, batch11, t, batch15 } = useI18n();
  const [activeTab, setActiveTab] = useState<ActiveTab>("calculator");

  // --- SERVICE TOGGLES ---
  const [firestoreEnabled, setFirestoreEnabled] = useState(true);
  const [authEnabled, setAuthEnabled] = useState(true);
  const [storageEnabled, setStorageEnabled] = useState(true);
  const [functionsEnabled, setFunctionsEnabled] = useState(false);
  const [hostingEnabled, setHostingEnabled] = useState(false);
  const [rtdbEnabled, setRtdbEnabled] = useState(false);

  // --- FIRESTORE INPUTS (Monthly) ---
  const [firestoreReads, setFirestoreReads] = useState(1500000); // 1.5M reads/mo
  const [firestoreWrites, setFirestoreWrites] = useState(500000);  // 500k writes/mo
  const [firestoreDeletes, setFirestoreDeletes] = useState(100000); // 100k deletes/mo
  const [firestoreStorage, setFirestoreStorage] = useState(5);      // 5 GiB storage
  const [firestoreEgress, setFirestoreEgress] = useState(5);       // 5 GiB egress

  // --- AUTHENTICATION INPUTS (Monthly) ---
  const [authPhoneVerifications, setAuthPhoneVerifications] = useState(500);
  const [authPhoneRate, setAuthPhoneRate] = useState(0); // User enters current destination-specific USD/SMS price

  // --- CLOUD STORAGE INPUTS (Monthly) ---
  const [storageBucketType, setStorageBucketType] = useState<"new" | "legacy">("new");
  const [storageData, setStorageData] = useState(25);               // 25 GB storage
  const [storageDownloads, setStorageDownloads] = useState(10);      // 10 GB downloaded
  const [storageClassA, setStorageClassA] = useState(50000);        // 50k Upload Ops
  const [storageClassB, setStorageClassB] = useState(100000);       // 100k Download Ops

  // --- CLOUD FUNCTIONS INPUTS (Monthly) ---
  const [functionsInvocations, setFunctionsInvocations] = useState(1000000); // 1M calls
  const [functionsGbSec, setFunctionsGbSec] = useState(250000);      // 250k GB-sec
  const [functionsCpuSec, setFunctionsCpuSec] = useState(100000);    // 100k CPU-sec
  const [functionsEgress, setFunctionsEgress] = useState(5);         // 5 GB egress

  // --- HOSTING INPUTS (Monthly) ---
  const [hostingStorage, setHostingStorage] = useState(2);          // 2 GB storage
  const [hostingBandwidth, setHostingBandwidth] = useState(15);      // 15 GB bandwidth/mo

  // --- REALTIME DATABASE (RTDB) INPUTS (Monthly) ---
  const [rtdbStorage, setRtdbStorage] = useState(3);                 // 3 GB storage
  const [rtdbEgress, setRtdbEgress] = useState(12);                  // 12 GB download/mo

  // --- CALCULATIONS ---
  const firestoreCost = useMemo(() => {
    if (!firestoreEnabled) return { total: 0, reads: 0, writes: 0, deletes: 0, storage: 0, egress: 0 };

    // Firestore Standard no-cost quotas: 50K reads/day, 20K writes/day, 20K deletes/day,
    // 1 GiB stored, and 10 GiB monthly network egress. Daily quotas are approximated over 30 days.
    const freeReads = 50000 * 30;
    const freeWrites = 20000 * 30;
    const freeDeletes = 20000 * 30;
    const freeStorage = 1.0;
    const freeEgress = 10;

    const chargeableReads = Math.max(0, firestoreReads - freeReads);
    const chargeableWrites = Math.max(0, firestoreWrites - freeWrites);
    const chargeableDeletes = Math.max(0, firestoreDeletes - freeDeletes);
    const chargeableStorage = Math.max(0, firestoreStorage - freeStorage);
    const chargeableEgress = Math.max(0, firestoreEgress - freeEgress);

    // Standard edition reference rates for us-central1; other regions and destinations differ.
    const rateReads = 0.03 / 100000;
    const rateWrites = 0.09 / 100000;
    const rateDeletes = 0.01 / 100000;
    const rateStorage = 0.15;
    const rateEgress = 0.12;

    const readsCost = chargeableReads * rateReads;
    const writesCost = chargeableWrites * rateWrites;
    const deletesCost = chargeableDeletes * rateDeletes;
    const storageCost = chargeableStorage * rateStorage;
    const egressCost = chargeableEgress * rateEgress;

    return {
      reads: readsCost,
      writes: writesCost,
      deletes: deletesCost,
      storage: storageCost,
      egress: egressCost,
      total: readsCost + writesCost + deletesCost + storageCost + egressCost,
    };
  }, [firestoreEnabled, firestoreReads, firestoreWrites, firestoreDeletes, firestoreStorage, firestoreEgress]);

  const authCost = useMemo(() => {
    if (!authEnabled) return { total: 0, passwordSocial: 0, phone: 0 };
    // Email/password and social sign-in are no-cost in standard Firebase Authentication.
    // Phone Auth is billed per SMS with country-specific rates and no monthly free SMS allowance.
    const phoneCost = authPhoneVerifications * authPhoneRate;
    return {
      passwordSocial: 0,
      phone: phoneCost,
      total: phoneCost,
    };
  }, [authEnabled, authPhoneVerifications, authPhoneRate]);

  const storageCost = useMemo(() => {
    if (!storageEnabled) return { total: 0, storage: 0, egress: 0, classA: 0, classB: 0 };

    const isLegacyBucket = storageBucketType === "legacy";
    const freeStorage = 5;
    const freeEgress = isLegacyBucket ? 30 : 100;
    const freeClassA = isLegacyBucket ? 20000 * 30 : 5000;
    const freeClassB = isLegacyBucket ? 50000 * 30 : 50000;

    const chargeableStorage = Math.max(0, storageData - freeStorage);
    const chargeableEgress = Math.max(0, storageDownloads - freeEgress);
    const chargeableClassA = Math.max(0, storageClassA - freeClassA);
    const chargeableClassB = Math.max(0, storageClassB - freeClassB);

    // Legacy appspot.com rates; new bucket Standard rates use us-central1 reference pricing.
    const rateStorage = isLegacyBucket ? 0.026 : 0.020;
    const rateEgress = 0.12;
    const rateClassA = 0.05 / 10000;
    const rateClassB = 0.004 / 10000;

    const stCost = chargeableStorage * rateStorage;
    const egCost = chargeableEgress * rateEgress;
    const aCost = chargeableClassA * rateClassA;
    const bCost = chargeableClassB * rateClassB;

    return {
      storage: stCost,
      egress: egCost,
      classA: aCost,
      classB: bCost,
      total: stCost + egCost + aCost + bCost,
    };
  }, [storageEnabled, storageBucketType, storageData, storageDownloads, storageClassA, storageClassB]);

  const functionsCost = useMemo(() => {
    if (!functionsEnabled) return { total: 0, invocations: 0, compute: 0, egress: 0 };
    // Cloud Functions Free Tiers (Monthly):
    const freeInvocations = 2000000;   // 2M free
    const freeGbSec = 400000;          // 400k GB-sec free
    const freeCpuSec = 200000;         // 200k CPU-sec free
    const freeEgress = 5;              // 5 GB free egress

    const chargeableInvocations = Math.max(0, functionsInvocations - freeInvocations);
    const chargeableGbSec = Math.max(0, functionsGbSec - freeGbSec);
    const chargeableCpuSec = Math.max(0, functionsCpuSec - freeCpuSec);
    const chargeableEgress = Math.max(0, functionsEgress - freeEgress);

    // Blaze rates
    const rateInvocations = 0.40 / 1000000; // $0.40 per million
    const rateGbSec = 0.00001667;            // $0.00001667 per GB-second
    const rateCpuSec = 0.00001000;           // $0.00001000 per CPU-second
    const rateEgress = 0.12;                 // $0.12 per GB

    const invCost = chargeableInvocations * rateInvocations;
    const compCost = (chargeableGbSec * rateGbSec) + (chargeableCpuSec * rateCpuSec);
    const egCost = chargeableEgress * rateEgress;

    return {
      invocations: invCost,
      compute: compCost,
      egress: egCost,
      total: invCost + compCost + egCost
    };
  }, [functionsEnabled, functionsInvocations, functionsGbSec, functionsCpuSec, functionsEgress]);

  const hostingCost = useMemo(() => {
    if (!hostingEnabled) return { total: 0, storage: 0, egress: 0 };
    // Hosting Free Tiers (Monthly):
    const freeStorage = 10;       // 10 GB free
    const freeEgress = 10.8;      // 360 MB/day x 30 days; daily spikes are not modelled

    const chargeableStorage = Math.max(0, hostingStorage - freeStorage);
    const chargeableEgress = Math.max(0, hostingBandwidth - freeEgress);

    const rateStorage = 0.026;   // $0.026 per GB
    const rateEgress = 0.15;     // $0.15 per GB

    const stCost = chargeableStorage * rateStorage;
    const egCost = chargeableEgress * rateEgress;

    return {
      storage: stCost,
      egress: egCost,
      total: stCost + egCost
    };
  }, [hostingEnabled, hostingStorage, hostingBandwidth]);

  const rtdbCost = useMemo(() => {
    if (!rtdbEnabled) return { total: 0, storage: 0, egress: 0 };
    // RTDB Free Tiers (Monthly):
    const freeStorage = 1;      // 1 GB free
    const freeEgress = 10;      // 10 GB free egress

    const chargeableStorage = Math.max(0, rtdbStorage - freeStorage);
    const chargeableEgress = Math.max(0, rtdbEgress - freeEgress);

    const rateStorage = 5.00;   // $5.00 per GB
    const rateEgress = 1.00;    // $1.00 per GB

    const stCost = chargeableStorage * rateStorage;
    const egCost = chargeableEgress * rateEgress;

    return {
      storage: stCost,
      egress: egCost,
      total: stCost + egCost
    };
  }, [rtdbEnabled, rtdbStorage, rtdbEgress]);

  const grandTotal = useMemo(() => {
    return (
      firestoreCost.total +
      authCost.total +
      storageCost.total +
      functionsCost.total +
      hostingCost.total +
      rtdbCost.total
    );
  }, [firestoreCost, authCost, storageCost, functionsCost, hostingCost, rtdbCost]);

  return (
    <div className="w-full max-w-7xl mx-auto py-3 px-3 sm:py-6 sm:px-6 lg:px-8 space-y-4 sm:space-y-8 animate-fade-in" id="firebase-calc-root">
      
      {/* NAVIGATION TABS */}
      <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none whitespace-nowrap -mx-3 px-3 sm:mx-0 sm:px-0 flex-nowrap" id="firebase-navigation-tabs">
        <button
          onClick={() => setActiveTab("calculator")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === "calculator"
              ? "border-amber-600 text-amber-600 font-bold"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="tab-calc-btn"
        >
          <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch9.firebaseBlazeCalc}
        </button>
        <button
          onClick={() => setActiveTab("compare")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === "compare"
              ? "border-amber-600 text-amber-600 font-bold"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="tab-compare-btn"
        >
          <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch9.firebasePlanComparison}
        </button>
        <button
          onClick={() => setActiveTab("optimizer")}
          className={`flex items-center gap-1.5 sm:gap-2 py-2.5 px-3 sm:py-4 sm:px-6 border-b-2 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === "optimizer"
              ? "border-amber-600 text-amber-600 font-bold"
              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
          }`}
          id="tab-optimizer-btn"
        >
          <Lightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          {batch9.firebaseCostOptimizer}
        </button>
      </div>

      {/* ACTIVE TAB: PRICING CALCULATOR */}
      {activeTab === "calculator" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8" id="calculator-tab-content">
          
          {/* Inputs Panel (Left) */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6" id="calculator-inputs-block">
            
            {/* FIRESTORE SECTION */}
            <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-6 shadow-sm space-y-4" id="section-firestore">
              <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={firestoreEnabled}
                    onChange={(e) => setFirestoreEnabled(e.target.checked)}
                    className="w-4 h-4 text-amber-600 border-slate-300 rounded focus:ring-amber-500 cursor-pointer"
                    id="enable-firestore-checkbox"
                  />
                  <label htmlFor="enable-firestore-checkbox" className="text-sm font-bold text-slate-800 cursor-pointer flex items-center gap-1.5">
                    <Database className="w-4.5 h-4.5 text-amber-600" />
                    Cloud Firestore
                  </label>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${firestoreEnabled ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
                  {firestoreEnabled ? "ACTIVE" : "DISABLED"}
                </span>
              </div>

              {firestoreEnabled && (
                <div className="space-y-5 pt-1" id="firestore-inputs">
                  {/* Reads Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="font-semibold text-slate-700">{batch1Calc.documentReads}</span>
                      <div className="flex items-center gap-1.5">
                        <NumericInput
                          min={0}
                          integer
                          value={firestoreReads}
                          onValueChange={setFirestoreReads}
                          className="w-28 px-2 py-1 border border-slate-200 rounded-md text-right font-mono text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50000000"
                      step="50000"
                      value={firestoreReads}
                      onChange={(e) => setFirestoreReads(Number(e.target.value))}
                      className="w-full accent-amber-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>0</span>
                      <span>25M</span>
                      <span>50M</span>
                    </div>
                  </div>

                  {/* Writes Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="font-semibold text-slate-700">{batch1Calc.documentWrites}</span>
                      <div className="flex items-center gap-1.5">
                        <NumericInput
                          min={0}
                          integer
                          value={firestoreWrites}
                          onValueChange={setFirestoreWrites}
                          className="w-28 px-2 py-1 border border-slate-200 rounded-md text-right font-mono text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="15000000"
                      step="25000"
                      value={firestoreWrites}
                      onChange={(e) => setFirestoreWrites(Number(e.target.value))}
                      className="w-full accent-amber-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>0</span>
                      <span>7.5M</span>
                      <span>15M</span>
                    </div>
                  </div>

                  {/* Deletes Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="font-semibold text-slate-700">{batch9.firebaseDocDeletes}</span>
                      <div className="flex items-center gap-1.5">
                        <NumericInput
                          min={0}
                          integer
                          value={firestoreDeletes}
                          onValueChange={setFirestoreDeletes}
                          className="w-28 px-2 py-1 border border-slate-200 rounded-md text-right font-mono text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="5000000"
                      step="10000"
                      value={firestoreDeletes}
                      onChange={(e) => setFirestoreDeletes(Number(e.target.value))}
                      className="w-full accent-amber-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>0</span>
                      <span>2.5M</span>
                      <span>5M</span>
                    </div>
                  </div>

                  {/* Storage Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="font-semibold text-slate-700">{batch9.firebaseStorageGib}</span>
                      <div className="flex items-center gap-1.5">
                        <NumericInput
                          min={0}
                          value={firestoreStorage}
                          onValueChange={setFirestoreStorage}
                          className="w-28 px-2 py-1 border border-slate-200 rounded-md text-right font-mono text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={firestoreStorage}
                      onChange={(e) => setFirestoreStorage(Number(e.target.value))}
                      className="w-full accent-amber-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>0 GiB</span>
                      <span>50 GiB</span>
                      <span>100 GiB</span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Network egress / month (GB)</label>
                    <NumericInput
                      min={0}
                      value={firestoreEgress}
                      onValueChange={setFirestoreEgress}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500">Daily read/write/delete free quotas are multiplied by 30 for this monthly estimate. Actual charges depend on daily distribution and region.</p>
                </div>
              )}
            </div>

            {/* AUTHENTICATION SECTION */}
            <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-6 shadow-sm space-y-4" id="section-auth">
              <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={authEnabled}
                    onChange={(e) => setAuthEnabled(e.target.checked)}
                    className="w-4 h-4 text-amber-600 border-slate-300 rounded focus:ring-amber-500 cursor-pointer"
                    id="enable-auth-checkbox"
                  />
                  <label htmlFor="enable-auth-checkbox" className="text-sm font-bold text-slate-800 cursor-pointer flex items-center gap-1.5">
                    <Users className="w-4.5 h-4.5 text-orange-500" />
                    Authentication
                  </label>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${authEnabled ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
                  {authEnabled ? "ACTIVE" : "DISABLED"}
                </span>
              </div>

              {authEnabled && (
                <div className="space-y-4 pt-1" id="auth-inputs">
                  <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl text-xs text-amber-800 flex gap-2">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                    <span>Email/password and social sign-in are no-cost in standard Firebase Authentication. Phone Auth is billed per SMS with no monthly free SMS allowance. Identity Platform MAU charges are not included in this estimate.</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">{batch9.firebasePhoneVerifications}</label>
                      <NumericInput
                        min={0}
                        integer
                        value={authPhoneVerifications}
                        onValueChange={setAuthPhoneVerifications}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Current price per SMS (USD)</label>
                      <NumericInput
                        min={0}
                        value={authPhoneRate}
                        onValueChange={setAuthPhoneRate}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500">Enter the current rate for the destination countries your users receive SMS in. Rates vary by country and can change.</p>
                </div>
              )}
            </div>

            {/* CLOUD STORAGE SECTION */}
            <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-6 shadow-sm space-y-4" id="section-storage">
              <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={storageEnabled}
                    onChange={(e) => setStorageEnabled(e.target.checked)}
                    className="w-4 h-4 text-amber-600 border-slate-300 rounded focus:ring-amber-500 cursor-pointer"
                    id="enable-storage-checkbox"
                  />
                  <label htmlFor="enable-storage-checkbox" className="text-sm font-bold text-slate-800 cursor-pointer flex items-center gap-1.5">
                    <HardDrive className="w-4.5 h-4.5 text-blue-500" />
                    Cloud Storage
                  </label>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${storageEnabled ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
                  {storageEnabled ? "ACTIVE" : "DISABLED"}
                </span>
              </div>

              {storageEnabled && (
                <div className="space-y-4 pt-1" id="storage-inputs">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Bucket generation</label>
                    <select
                      value={storageBucketType}
                      onChange={(event) => setStorageBucketType(event.target.value as "new" | "legacy")}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-700 bg-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="new">New bucket (*.firebasestorage.app)</option>
                      <option value="legacy">Legacy bucket (*.appspot.com)</option>
                    </select>
                    <p className="text-[11px] text-slate-500">
                      New bucket: 5 GB-month storage, 100 GB/month downloads, 5K upload and 50K download operations. Legacy daily quotas are approximated over 30 days and assume even daily usage; daily spikes may exceed the free quota.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">{batch9.firebaseStoredData}</label>
                      <NumericInput
                        min={0}
                        value={storageData}
                        onValueChange={setStorageData}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Downloads / month (GB)</label>
                      <NumericInput
                        min={0}
                        value={storageDownloads}
                        onValueChange={setStorageDownloads}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">{batch9.firebaseClassAOps}</label>
                      <NumericInput
                        min={0}
                        integer
                        value={storageClassA}
                        onValueChange={setStorageClassA}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">{batch9.firebaseClassBOps}</label>
                      <NumericInput
                        min={0}
                        integer
                        value={storageClassB}
                        onValueChange={setStorageClassB}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* CLOUD FUNCTIONS OPTIONAL SECTION */}
            <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-6 shadow-sm space-y-4" id="section-functions">
              <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={functionsEnabled}
                    onChange={(e) => setFunctionsEnabled(e.target.checked)}
                    className="w-4 h-4 text-amber-600 border-slate-300 rounded focus:ring-amber-500 cursor-pointer"
                    id="enable-functions-checkbox"
                  />
                  <label htmlFor="enable-functions-checkbox" className="text-sm font-bold text-slate-800 cursor-pointer flex items-center gap-1.5">
                    <Cloud className="w-4.5 h-4.5 text-sky-500" />
                    Cloud Functions
                  </label>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${functionsEnabled ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
                  {functionsEnabled ? "ACTIVE" : "DISABLED"}
                </span>
              </div>

              {functionsEnabled && (
                <div className="space-y-4 pt-1" id="functions-inputs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Invocations / month</label>
                      <NumericInput
                        min={0}
                        integer
                        value={functionsInvocations}
                        onValueChange={setFunctionsInvocations}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">GB-seconds (Compute Memory)</label>
                      <NumericInput
                        min={0}
                        integer
                        value={functionsGbSec}
                        onValueChange={setFunctionsGbSec}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">CPU-seconds (Compute CPU)</label>
                      <NumericInput
                        min={0}
                        integer
                        value={functionsCpuSec}
                        onValueChange={setFunctionsCpuSec}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Outbound Bandwidth (GB)</label>
                      <NumericInput
                        min={0}
                        value={functionsEgress}
                        onValueChange={setFunctionsEgress}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* HOSTING OPTIONAL SECTION */}
            <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-6 shadow-sm space-y-4" id="section-hosting">
              <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={hostingEnabled}
                    onChange={(e) => setHostingEnabled(e.target.checked)}
                    className="w-4 h-4 text-amber-600 border-slate-300 rounded focus:ring-amber-500 cursor-pointer"
                    id="enable-hosting-checkbox"
                  />
                  <label htmlFor="enable-hosting-checkbox" className="text-sm font-bold text-slate-800 cursor-pointer flex items-center gap-1.5">
                    <Globe className="w-4.5 h-4.5 text-teal-500" />
                    Firebase Hosting
                  </label>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${hostingEnabled ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
                  {hostingEnabled ? "ACTIVE" : "DISABLED"}
                </span>
              </div>

              {hostingEnabled && (
                <div className="space-y-3 pt-1" id="hosting-inputs">
                  <p className="text-[11px] text-slate-500">Firebase Hosting includes 360 MB/day of free data transfer. This monthly estimate uses 10.8 GB for 30 days; daily spikes are not modelled.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Hosting Storage (GB)</label>
                    <NumericInput
                      min={0}
                      value={hostingStorage}
                      onValueChange={setHostingStorage}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Bandwidth (Downloads GB / month)</label>
                    <NumericInput
                      min={0}
                      value={hostingBandwidth}
                      onValueChange={setHostingBandwidth}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
                </div>
              )}
            </div>

            {/* REALTIME DATABASE OPTIONAL SECTION */}
            <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-6 shadow-sm space-y-4" id="section-rtdb">
              <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rtdbEnabled}
                    onChange={(e) => setRtdbEnabled(e.target.checked)}
                    className="w-4 h-4 text-amber-600 border-slate-300 rounded focus:ring-amber-500 cursor-pointer"
                    id="enable-rtdb-checkbox"
                  />
                  <label htmlFor="enable-rtdb-checkbox" className="text-sm font-bold text-slate-800 cursor-pointer flex items-center gap-1.5">
                    <Server className="w-4.5 h-4.5 text-rose-500" />
                    Realtime Database (RTDB)
                  </label>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${rtdbEnabled ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
                  {rtdbEnabled ? "ACTIVE" : "DISABLED"}
                </span>
              </div>

              {rtdbEnabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1" id="rtdb-inputs">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">RTDB Storage (GB)</label>
                    <NumericInput
                      min={0}
                      value={rtdbStorage}
                      onValueChange={setRtdbStorage}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Bandwidth (Downloads GB / month)</label>
                    <NumericInput
                      min={0}
                      value={rtdbEgress}
                      onValueChange={setRtdbEgress}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs sm:text-sm font-mono text-slate-700 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cost Summary Column (Right) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4 sm:space-y-6" id="calculator-summary-block">
            
            {/* TOTAL MONTHLY Blaze BILL CARD */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-md flex flex-col justify-between flex-1" id="summary-bill-card">
              <div className="absolute top-0 right-0 w-84 h-84 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="flex justify-between items-center">
                  <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Projected Blaze Bill
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{batch11.monthlyEstimation}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-slate-400 uppercase tracking-wider block font-semibold">{batch11.totalBlazeCost}</span>
                  <div className="text-5xl font-black font-sans tracking-tight text-amber-400 leading-none">
                    ${grandTotal.toFixed(2)}
                  </div>
                  <p className="text-[11px] text-slate-500 pt-1">
                    Uses published no-cost quotas where applicable. Daily limits and regional pricing can change the result.
                  </p>
                </div>

                {/* Micro Service Breakdown Table */}
                <div className="border-t border-slate-800 pt-4 space-y-2.5">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Service-wise Breakdown</span>
                  
                  {firestoreEnabled && (
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" /> Firestore</span>
                      <span className="font-semibold font-mono text-slate-200">${firestoreCost.total.toFixed(2)}</span>
                    </div>
                  )}

                  {authEnabled && authCost.total > 0 && (
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500" /> Authentication</span>
                      <span className="font-semibold font-mono text-slate-200">${authCost.total.toFixed(2)}</span>
                    </div>
                  )}

                  {storageEnabled && (
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" /> Storage</span>
                      <span className="font-semibold font-mono text-slate-200">${storageCost.total.toFixed(2)}</span>
                    </div>
                  )}

                  {functionsEnabled && (
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-500" /> Cloud Functions</span>
                      <span className="font-semibold font-mono text-slate-200">${functionsCost.total.toFixed(2)}</span>
                    </div>
                  )}

                  {hostingEnabled && (
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-500" /> Hosting</span>
                      <span className="font-semibold font-mono text-slate-200">${hostingCost.total.toFixed(2)}</span>
                    </div>
                  )}

                  {rtdbEnabled && (
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" /> Realtime DB</span>
                      <span className="font-semibold font-mono text-slate-200">${rtdbCost.total.toFixed(2)}</span>
                    </div>
                  )}

                  {grandTotal === 0 && (
                    <p className="text-xs text-slate-500 italic">No services enabled or all fit perfectly within the free limits.</p>
                  )}
                </div>
              </div>

              <div className="relative z-10 border-t border-slate-800 pt-4 mt-6 text-[10px] text-slate-400 flex items-center justify-between">
                <span className="flex items-center gap-1"><Info className="w-3.5 h-3.5 text-amber-400" /> Estimate only</span>
                <span>us-central1 reference rates</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              Check <a href="https://firebase.google.com/pricing" target="_blank" rel="noopener noreferrer" className="underline">current Firebase pricing</a> and <a href="https://cloud.google.com/storage/pricing" target="_blank" rel="noopener noreferrer" className="underline">Cloud Storage rates</a> before budgeting. This estimate excludes taxes, support, logs, backups and Identity Platform MAU charges.
            </p>

            {/* INSTANT PLAN OPTIMIZATION CARD */}
            <div className="bg-amber-50/50 border border-amber-200/60 rounded-2xl p-4 sm:p-5 flex gap-3.5" id="billing-suggestion-block">
              <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 animate-pulse" />
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-bold text-slate-800">{batch11.quickCostIndicator}</h4>
                {grandTotal === 0 ? (
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {batch15.sparkFreeTierNotice}
                  </p>
                ) : (
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {batch15.blazeOverageNotice}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE TAB: SPARK VS BLAZE PLAN COMPARISON */}
      {activeTab === "compare" && (
        <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-6 shadow-sm space-y-6 animate-fade-in" id="compare-tab-content">
          <div className="space-y-2 max-w-2xl border-b border-slate-50 pb-4">
            <h2 className="text-lg font-bold text-slate-800">Spark vs. Blaze Plan Limits</h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Review and compare monthly limits between the default Spark (Free) plan and the Blaze (Pay-as-you-go) billing structure.
            </p>
          </div>

          <div className="overflow-x-auto" id="comparison-table-wrapper">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4">{batch11.firebaseService}</th>
                  <th className="py-3 px-4">{batch11.firebaseSparkFreeTier}</th>
                  <th className="py-3 px-4">{batch11.blazePlanFreeQuota}</th>
                  <th className="py-3 px-4">{batch11.blazePlanExcessPricing}</th>
                </tr>
              </thead>
              <tbody className="text-xs sm:text-sm divide-y divide-slate-50 text-slate-600">
                {/* Firestore */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-800 flex items-center gap-2">
                    <Database className="w-4 h-4 text-amber-600" /> Firestore
                  </td>
                  <td className="py-3.5 px-4">50k Reads, 20k Writes, 20k Deletes/day. 1 GiB storage.</td>
                  <td className="py-3.5 px-4">Same as Spark plan (reads/writes/deletes and 1 GiB storage free).</td>
                  <td className="py-3.5 px-4 font-mono text-xs">Reads: $0.06/100k<br/>Writes: $0.18/100k<br/>Deletes: $0.02/100k<br/>Storage: $0.18/GiB</td>
                </tr>
                {/* Auth */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-800 flex items-center gap-2">
                    <Users className="w-4 h-4 text-orange-500" /> Auth
                  </td>
                  <td className="py-3.5 px-4">Unlimited emails/socials. 10,000 phone verifications/month.</td>
                  <td className="py-3.5 px-4">Same as Spark plan (10k free phone verifications).</td>
                  <td className="py-3.5 px-4 font-mono text-xs">Email/Socials: Free<br/>Phone US/CA/IN: $0.01/verification<br/>Phone International: $0.06/verification</td>
                </tr>
                {/* Storage */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-800 flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-blue-500" /> Storage
                  </td>
                  <td className="py-3.5 px-4">5 GB storage, 1 GB download bandwidth/day. 20k class A, 50k class B ops.</td>
                  <td className="py-3.5 px-4">Same as Spark plan.</td>
                  <td className="py-3.5 px-4 font-mono text-xs">Storage: $0.026/GB<br/>Egress (GB): $0.12/GB<br/>Class A: $0.05/10k ops<br/>Class B: $0.004/10k ops</td>
                </tr>
                {/* Functions */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-800 flex items-center gap-2">
                    <Cloud className="w-4 h-4 text-sky-500" /> Functions
                  </td>
                  <td className="py-3.5 px-4 text-rose-500 font-semibold">Not included (requires Blaze plan card).</td>
                  <td className="py-3.5 px-4">2M calls, 400k GB-sec, 200k CPU-sec, 5GB egress free.</td>
                  <td className="py-3.5 px-4 font-mono text-xs">Invocations: $0.40/million<br/>GB-sec: $0.00001667<br/>CPU-sec: $0.00001000<br/>Egress (GB): $0.12/GB</td>
                </tr>
                {/* Hosting */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-800 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-teal-500" /> Hosting
                  </td>
                  <td className="py-3.5 px-4">10 GB storage, 10 GB bandwidth/month.</td>
                  <td className="py-3.5 px-4">Same as Spark plan.</td>
                  <td className="py-3.5 px-4 font-mono text-xs">Storage: $0.026/GB<br/>Bandwidth (GB): $0.15/GB</td>
                </tr>
                {/* RTDB */}
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-800 flex items-center gap-2">
                    <Server className="w-4 h-4 text-rose-500" /> Realtime DB
                  </td>
                  <td className="py-3.5 px-4">100 simultaneous connections, 1 GB storage, 10 GB downloads/month.</td>
                  <td className="py-3.5 px-4">No connections limit. 1 GB storage, 10 GB download bandwidth free.</td>
                  <td className="py-3.5 px-4 font-mono text-xs">Storage: $5.00/GB<br/>Downloads: $1.00/GB</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ACTIVE TAB: COST OPTIMIZATION GUIDE */}
      {activeTab === "optimizer" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 animate-fade-in" id="optimizer-tab-content">
          
          {/* Card 1: Firestore optimization */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">
              <Database className="w-3.5 h-3.5 text-amber-600" />
              Firestore optimization
            </div>
            <h3 className="text-base font-bold text-slate-800">{batch11.optimizeReadsWrites}</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Firestore charges primarily based on operation counts (Reads/Writes/Deletes). Avoid writing queries that download entire collections inside recurring hooks or page components. Use <strong>onSnapshot</strong> cautiously and clean up listeners on component unmounting.
            </p>
            <ul className="text-xs text-slate-500 list-disc list-inside space-y-1 pt-1.5">
              <li>Implement local client cache (e.g. AsyncStorage or IndexDB) for static metadata.</li>
              <li>Batch bulk edits using <strong>writeBatch()</strong> to save round-trip connections.</li>
              <li>Consolidate small metadata variables into a single metadata document to save reads.</li>
            </ul>
          </div>

          {/* Card 2: Storage Optimization */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
              <HardDrive className="w-3.5 h-3.5 text-blue-600" />
              Storage and Bandwidth
            </div>
            <h3 className="text-base font-bold text-slate-800">Reduce Image &amp; Asset Footprints</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Serving raw pictures directly from Cloud Storage can quickly drain your free daily egress bandwidth of 1 GB. Utilize modern lightweight file compression formats to minimize operations.
            </p>
            <ul className="text-xs text-slate-500 list-disc list-inside space-y-1 pt-1.5">
              <li>Compress avatars and user-submitted attachments locally before uploading.</li>
              <li>Enable client-side CDN routing (like Cloudflare or Fastly) over Firebase Hosting asset paths.</li>
              <li>Apply lifecycle configuration rules to automatically purge transient scratch files.</li>
            </ul>
          </div>

          {/* Card 3: Cloud Functions Optimization */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-sky-50 text-sky-700">
              <Cloud className="w-3.5 h-3.5 text-sky-600" />
              Cloud Functions
            </div>
            <h3 className="text-base font-bold text-slate-800">{batch11.mitigateColdStarts}</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              GB-seconds compute is charged based on resource allocation duration. Optimize code paths to terminate functions quickly to reduce active billing duration.
            </p>
            <ul className="text-xs text-slate-500 list-disc list-inside space-y-1 pt-1.5">
              <li>Configure correct memory allocations (e.g. 256MB instead of 1GB if CPU need is low).</li>
              <li>Ensure all async Promises are resolved properly so functions do not linger in timeout states.</li>
              <li>Write trigger filters accurately to bypass unnecessary multi-firing cycles.</li>
            </ul>
          </div>

          {/* Card 4: RTDB vs Firestore */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-750">
              <Server className="w-3.5 h-3.5 text-rose-600" />
              Database Choices
            </div>
            <h3 className="text-base font-bold text-slate-800">{batch11.knowWhenToUseRtdb}</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Realtime Database (RTDB) charges for storage space and connection bandwidth (egress), not operation counts. If you have an app that sends ultra-frequent tiny telemetry ticks (e.g., location tracker or multiplayer action game), RTDB can be dramatically cheaper than Firestore.
            </p>
            <ul className="text-xs text-slate-500 list-disc list-inside space-y-1 pt-1.5">
              <li>Use RTDB for chat presence indicators and real-time multiplayer states.</li>
              <li>Use Firestore for structured, rich offline-sync queries and core relational tables.</li>
              <li>Combine both models in a hybrid setup to enjoy the cheapest pricing matrices.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

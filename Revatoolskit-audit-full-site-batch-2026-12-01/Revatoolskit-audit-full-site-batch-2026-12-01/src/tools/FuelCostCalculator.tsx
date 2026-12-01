import React, { useState, useEffect } from "react";
import { 
  Activity, 
  Settings, 
  HelpCircle, 
  DollarSign, 
  Users, 
  Compass, 
  MapPin, 
  Trash2, 
  PlusCircle,
  TrendingUp,
  RefreshCw
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

interface TripLegRow {
  id: string;
  name: string;
  distance: number;
  cost: number;
  fuelQty: number;
}

export default function FuelCostCalculator() {
  const { calc } = useI18n();
  const [distance, setDistance] = useState<number>(300);
  const [distanceUnit, setDistanceUnit] = useState<string>("km"); // km or miles

  // Vehicle fuel consumption
  const [efficiencyValue, setEfficiencyValue] = useState<number>(12); // default
  const [efficiencyUnit, setEfficiencyUnit] = useState<string>("km/l"); // km/l, mpg (US), L/100km

  const [fuelPrice, setFuelPrice] = useState<number>(1.45);
  const [fuelPriceUnit, setFuelPriceUnit] = useState<string>("/l"); // per liter, per gallon

  const [passengers, setPassengers] = useState<number>(1);

  // Computed results
  const [totalFuelQty, setTotalFuelQty] = useState<number>(0);
  const [totalTripCost, setTotalTripCost] = useState<number>(0);
  const [splitCost, setSplitCost] = useState<number>(0);

  // Multi-leg journey logs
  const [legsList, setLegsList] = useState<TripLegRow[]>([]);
  const [legInputName, setLegInputName] = useState<string>("");

  const calculateFuelCosts = () => {
    // 1. Convert everything to metric standard first for calculation: distance as kilometers, efficiency as km/l, price as price/liter
    let distInKm = distance;
    if (distanceUnit === "miles") {
      distInKm = distance * 1.60934;
    }

    // Convert safety efficiency to KM per LITER
    let kmPerLiter = efficiencyValue;
    if (efficiencyUnit === "mpg") {
      // 1 MPG = 0.425144 km/l
      kmPerLiter = efficiencyValue * 0.425144;
    } else if (efficiencyUnit === "l/100km") {
      // 100 / L/100km
      kmPerLiter = efficiencyValue > 0 ? 100 / efficiencyValue : 0;
    }

    // Convert price to price per LITER
    let pricePerLiter = fuelPrice;
    if (fuelPriceUnit === "/gal") {
      // 1 gallon = 3.78541 liters
      pricePerLiter = fuelPrice / 3.78541;
    }

    // Calculate quantities
    if (kmPerLiter <= 0 || distInKm <= 0 || pricePerLiter < 0) {
      setTotalFuelQty(0);
      setTotalTripCost(0);
      setSplitCost(0);
      return;
    }

    const calculatedLiters = distInKm / kmPerLiter;
    const computedCost = calculatedLiters * pricePerLiter;

    // Convert output fuel qty back dry depending on preference
    // If MPG was selected or gal, show gallons
    if (efficiencyUnit === "mpg" || fuelPriceUnit === "/gal") {
      setTotalFuelQty(calculatedLiters * 0.264172); // gal
    } else {
      setTotalFuelQty(calculatedLiters); // liters
    }

    setTotalTripCost(computedCost);
    setSplitCost(computedCost / Math.max(1, passengers));
  };

  useEffect(() => {
    calculateFuelCosts();
  }, [distance, distanceUnit, efficiencyValue, efficiencyUnit, fuelPrice, fuelPriceUnit, passengers]);

  // Handle adding legs checklist
  const addLegToJourney = () => {
    if (distance <= 0 || totalTripCost <= 0) return;
    const legLabel = legInputName.trim() || `Leg #${legsList.length + 1}`;
    
    const newLeg: TripLegRow = {
      id: Math.random().toString(),
      name: legLabel,
      distance: distance,
      cost: totalTripCost,
      fuelQty: totalFuelQty
    };

    setLegsList((prev) => [...prev, newLeg]);
    setLegInputName("");
  };

  const removeLeg = (id: string) => {
    setLegsList((prev) => prev.filter((leg) => leg.id !== id));
  };

  const clearAllLegs = () => {
    setLegsList([]);
  };

  const totalJourneyCost = legsList.reduce((acc, leg) => acc + leg.cost, 0);
  const totalJourneyDist = legsList.reduce((acc, leg) => acc + leg.distance, 0);
  const totalJourneyFuel = legsList.reduce((acc, leg) => acc + leg.fuelQty, 0);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="fuel-cost-calculator-tool">
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-650" /> Premium Fuel Cost & Mileage Calculator
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Map vehicle mileage fuel efficiency, optimize fuel volumes, plan passenger trip cost splits and multi-leg journeys 100% offline.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Parameters */}
        <div className="lg:col-span-5 bg-slate-50/50 border border-slate-200/60 p-5 rounded-2xl space-y-5">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5 border-b border-slate-200/40 pb-2">
            <Settings className="w-4 h-4 text-slate-400" /> {calc.inputs}
          </h3>

          {/* Planned Distance */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.distance}:
            </label>
            <div className="flex gap-2">
              <NumericInput
                min={0}
                value={distance}
                onValueChange={setDistance}
                className="w-full px-3 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
              <select
                value={distanceUnit}
                onChange={(e) => setDistanceUnit(e.target.value)}
                className="bg-white border border-slate-200 px-3 py-2 rounded-lg text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-150"
              >
                <option value="km">Kilometers (km)</option>
                <option value="miles">Miles (mi)</option>
              </select>
            </div>
            <input
              type="range"
              min="10"
              max="2000"
              step="10"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>

          {/* Fuel Efficiency */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.fuelEfficiency}:
            </label>
            <div className="flex gap-2">
              <NumericInput
                min={0.1}
                step="0.1"
                value={efficiencyValue}
                onValueChange={setEfficiencyValue}
                className="w-full px-3 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
              <select
                value={efficiencyUnit}
                onChange={(e) => setEfficiencyUnit(e.target.value)}
                className="bg-white border border-slate-200 px-2 py-2 rounded-lg text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-150"
              >
                <option value="km/l">Kilometer/Liter (km/l)</option>
                <option value="mpg">Miles/Gallon (MPG)</option>
                <option value="l/100km">Liters/100km (L/100)</option>
              </select>
            </div>
          </div>

          {/* Fuel Price */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {calc.fuelPrice}:
            </label>
            <div className="flex gap-2">
              <div className="relative rounded-lg shadow-sm flex-1">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <DollarSign className="w-4 h-4" />
                </span>
                <NumericInput
                  min={0}
                  step="0.01"
                  value={fuelPrice}
                  onValueChange={setFuelPrice}
                  className="w-full pl-9 pr-3 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
                />
              </div>
              <select
                value={fuelPriceUnit}
                onChange={(e) => setFuelPriceUnit(e.target.value)}
                className="bg-white border border-slate-200 px-3 py-2 rounded-lg text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-150"
              >
                <option value="/l">Per Liter ($/L)</option>
                <option value="/gal">Per Gallon ($/Gal)</option>
              </select>
            </div>
          </div>

          {/* Passengers */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Split Cost with Passengers count:
            </label>
            <div className="relative rounded-lg shadow-sm">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Users className="w-4 h-4" />
              </span>
              <NumericInput
                min={1}
                integer
                value={passengers}
                onValueChange={setPassengers}
                className="w-full pl-9 pr-4 py-2 text-sm font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-150"
              />
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>
        </div>

        {/* Right Dashboard Summary */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Output Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
              <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">{calc.totalFuelCost}</span>
              <div className="text-2xl font-black mt-2 text-white">${totalTripCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <Compass className="absolute right-2 bottom-2 w-12 h-12 text-white/5 pointer-events-none" />
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{calc.fuelNeeded}</span>
              <div className="text-2xl font-black mt-2 text-slate-800">
                {totalFuelQty.toFixed(1)} <span className="text-xs text-slate-400">{efficiencyUnit === "mpg" || fuelPriceUnit === "/gal" ? "Gal" : "L"}</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{calc.details}</span>
              <div className="text-2xl font-black mt-2 text-emerald-650">${splitCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <span className="text-[10px] text-slate-400 block mt-1">(Split for {passengers} people)</span>
            </div>
          </div>

          {/* Add Leg control panel */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3.5">Assemble Multi-Leg Journey Tracker</h4>
            
            <div className="flex flex-wrap sm:flex-nowrap gap-3 items-center">
              <div className="relative rounded-lg shadow-sm flex-1">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  placeholder="e.g. City A to City B"
                  value={legInputName}
                  onChange={(e) => setLegInputName(e.target.value)}
                  className="w-full bg-white pl-9 pr-3 py-2 text-xs font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-150"
                />
              </div>

              <button
                type="button"
                onClick={addLegToJourney}
                className="cursor-pointer text-xs font-bold bg-indigo-650 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-1 shrink-0 transition-colors"
              >
                <PlusCircle className="w-3.5 h-3.5" /> Add Leg
              </button>
            </div>
          </div>

          {/* Multi-leg List logs */}
          {legsList.length > 0 && (
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 text-xs font-bold text-white flex justify-between items-center">
                <span className="uppercase tracking-wider">Multi-Leg Journey Summary logs</span>
                <button
                  type="button"
                  onClick={clearAllLegs}
                  className="cursor-pointer text-[10px] text-red-400 hover:text-red-300 font-bold"
                >
                  Clear All Legs
                </button>
              </div>

              <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                {legsList.map((leg) => (
                  <div key={leg.id} className="flex justify-between items-center p-3 text-xs font-semibold hover:bg-slate-50">
                    <div className="space-y-0.5">
                      <div className="font-bold text-slate-700">{leg.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        Distance: {leg.distance} {distanceUnit} • Fuel: {leg.fuelQty.toFixed(1)} units
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-indigo-700">${leg.cost.toFixed(2)}</span>
                      <button
                        onClick={() => removeLeg(leg.id)}
                        className="cursor-pointer text-slate-350 hover:text-red-500 rounded p-1 transition-colors hover:bg-slate-100"
                        title="Remove leg"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Accumulation footer */}
              <div className="bg-slate-150 border-t border-slate-200 p-3 flex flex-wrap justify-between items-center gap-4 text-xs font-bold text-slate-700 font-mono">
                <div>Total Mileage: {totalJourneyDist.toLocaleString()} {distanceUnit}</div>
                <div>Avg Fuel: {totalJourneyFuel.toFixed(1)} units</div>
                <div className="text-indigo-850 font-black text-sm">Grand Total: ${totalJourneyCost.toFixed(2)}</div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

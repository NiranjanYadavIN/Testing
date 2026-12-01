import React, { useState, useEffect } from "react";
import { 
  RefreshCw, 
  Settings, 
  HelpCircle, 
  Scale, 
  TrendingUp, 
  Sliders, 
  Copy, 
  Check, 
  Minimize2, 
  Expand 
} from "lucide-react";
import { useI18n } from "../i18n";

interface ConverterUnit {
  key: string;
  name: string;
  symbol: string;
  // Multiplier to convert to base unit (first unit in the array is standard base)
  toBase: (val: number) => number;
  fromBase: (val: number) => number;
}

interface DimensionCategory {
  id: string;
  name: string;
  units: ConverterUnit[];
}

const DIMENSIONS: DimensionCategory[] = [
  {
    id: "length",
    name: "Length & Distance",
    units: [
      { key: "m", name: "Meters", symbol: "m", toBase: (v) => v, fromBase: (v) => v },
      { key: "km", name: "Kilometers", symbol: "km", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      { key: "cm", name: "Centimeters", symbol: "cm", toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      { key: "mm", name: "Millimeters", symbol: "mm", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { key: "mi", name: "Miles", symbol: "mi", toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
      { key: "yd", name: "Yards", symbol: "yd", toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
      { key: "ft", name: "Feet", symbol: "ft", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
      { key: "in", name: "Inches", symbol: "in", toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 }
    ]
  },
  {
    id: "mass",
    name: "Mass & Weight",
    units: [
      { key: "kg", name: "Kilograms", symbol: "kg", toBase: (v) => v, fromBase: (v) => v },
      { key: "g", name: "Grams", symbol: "g", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { key: "mg", name: "Milligrams", symbol: "mg", toBase: (v) => v / 1000000, fromBase: (v) => v * 1000000 },
      { key: "lb", name: "Pounds", symbol: "lb", toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 },
      { key: "oz", name: "Ounces", symbol: "oz", toBase: (v) => v * 0.028349523125, fromBase: (v) => v / 0.028349523125 },
      { key: "st", name: "Stone", symbol: "st", toBase: (v) => v * 6.35029318, fromBase: (v) => v / 6.35029318 }
    ]
  },
  {
    id: "temperature",
    name: "Temperature Scales",
    units: [
      { key: "c", name: "Celsius", symbol: "°C", toBase: (v) => v, fromBase: (v) => v },
      { key: "f", name: "Fahrenheit", symbol: "°F", toBase: (v) => (v - 32) * (5/9), fromBase: (v) => v * (9/5) + 32 },
      { key: "k", name: "Kelvin", symbol: "K", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 }
    ]
  },
  {
    id: "volume",
    name: "Volume & Capacity",
    units: [
      { key: "l", name: "Liters", symbol: "L", toBase: (v) => v, fromBase: (v) => v },
      { key: "ml", name: "Milliliters", symbol: "mL", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { key: "gal", name: "Gallons (US)", symbol: "gal", toBase: (v) => v * 3.78541, fromBase: (v) => v / 3.78541 },
      { key: "qt", name: "Quarts (US)", symbol: "qt", toBase: (v) => v * 0.946353, fromBase: (v) => v / 0.946353 },
      { key: "cup", name: "Cups (US)", symbol: "cup", toBase: (v) => v * 0.2365882365, fromBase: (v) => v / 0.2365882365 },
      { key: "floz", name: "Fluid Ounces (US)", symbol: "fl oz", toBase: (v) => v * 0.0295735, fromBase: (v) => v / 0.0295735 }
    ]
  },
  {
    id: "speed",
    name: "Speed & Velocity",
    units: [
      { key: "m_s", name: "Meters per second", symbol: "m/s", toBase: (v) => v, fromBase: (v) => v },
      { key: "km_h", name: "Kilometers per hour", symbol: "km/h", toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
      { key: "mph", name: "Miles per hour", symbol: "mph", toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
      { key: "knot", name: "Knots", symbol: "kt", toBase: (v) => v * 0.514444, fromBase: (v) => v / 0.514444 }
    ]
  }
];

export default function UnitConverter() {
  const { calc, batch1Calc, t } = useI18n();
  const [activeCategoryId, setActiveCategoryId] = useState<string>("length");
  
  // Storage for currently calculated unit values for each category to keep state between tab switches
  // key: unitKey, value: numeric value
  const [valuesMap, setValuesMap] = useState<{ [key: string]: string }>({});
  const [copiedKey, setCopiedKey] = useState<string>("");

  const activeCategory = DIMENSIONS.find((c) => c.id === activeCategoryId) || DIMENSIONS[0];

  // Initialize values when switching categories
  useEffect(() => {
    const initialKey = activeCategory.units[0].key;
    const defaultVal = activeCategoryId === "temperature" ? "20" : "10";
    recalculateFromUnit(initialKey, defaultVal);
  }, [activeCategoryId]);

  const recalculateFromUnit = (sourceKey: string, rawInput: string | number) => {
    const numericSourceValue = parseFloat(rawInput.toString());

    if (rawInput === "" || isNaN(numericSourceValue)) {
      const emptyMap: { [key: string]: string } = {};
      activeCategory.units.forEach((u) => {
        emptyMap[u.key] = u.key === sourceKey ? rawInput.toString() : "";
      });
      setValuesMap(emptyMap);
      return;
    }

    const sourceUnit = activeCategory.units.find((u) => u.key === sourceKey);
    if (!sourceUnit) return;

    // Convert raw input to standard Base unit representation
    const baseValue = sourceUnit.toBase(numericSourceValue);

    // Update coordinates across all corresponding units
    const updatedMap: { [key: string]: string } = {};
    activeCategory.units.forEach((targetUnit) => {
      if (targetUnit.key === sourceKey) {
        updatedMap[targetUnit.key] = rawInput.toString();
      } else {
        const valueInTarget = targetUnit.fromBase(baseValue);
        // Format nicely: output floating decimal scales nicely
        const cleanStr = parseFloat(valueInTarget.toFixed(7)).toString();
        updatedMap[targetUnit.key] = cleanStr;
      }
    });

    setValuesMap(updatedMap);
  };

  const handleCopy = (unitKey: string, val: string) => {
    if (!val) return;
    navigator.clipboard.writeText(val);
    setCopiedKey(unitKey);
    setTimeout(() => setCopiedKey(""), 1500);
  };

  const handleReset = () => {
    const initialKey = activeCategory.units[0].key;
    recalculateFromUnit(initialKey, "0");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 animate-fade-in" id="unit-converter-tool">
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-indigo-650" /> Bidirectional Multi-Unit Converter
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Convert standard physical dimensions. Typing in any unit input scales all corresponding metric blocks in real-time.
          </p>
        </div>
      </div>

      {/* Category selector capsules */}
      <div className="flex flex-wrap gap-2 border-b border-slate-150 pb-4">
        {DIMENSIONS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategoryId(cat.id)}
            className={`cursor-pointer px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeCategoryId === cat.id ? "bg-slate-900 text-white shadow-sm" : "bg-slate-50 border border-slate-200/80 hover:bg-slate-100 text-slate-600"}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Main Grid Converter list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {activeCategory.units.map((unit) => {
          const currentVal = valuesMap[unit.key] || "";
          const isCopied = copiedKey === unit.key;

          return (
            <div 
              key={unit.key} 
              className="bg-slate-50 border border-slate-200 hover:border-slate-300 p-4 rounded-2xl relative shadow-sm transition-all focus-within:ring-2 focus-within:ring-indigo-150 group"
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-slate-500">{unit.name} ({unit.symbol})</span>
                
                {/* Copy results */}
                <button
                  type="button"
                  onClick={() => handleCopy(unit.key, currentVal)}
                  disabled={!currentVal}
                  className="cursor-pointer text-slate-400 group-hover:text-indigo-600 transition-colors p-1 hover:bg-slate-150 rounded"
                  title="Copy to Clipboard"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-650" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Dynamic input element */}
              <input
                type="text"
                value={currentVal}
                onChange={(e) => recalculateFromUnit(unit.key, e.target.value)}
                placeholder="0"
                className="w-full bg-transparent text-xl font-mono font-bold text-slate-900 focus:outline-none"
              />
            </div>
          );
        })}
      </div>

      {/* Bottom info banner actions */}
      <div className="mt-8 bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/60 flex flex-wrap justify-between items-center gap-4 text-xs font-semibold text-indigo-850">
        <p className="max-w-xl">
          💡 Our Bidirectional converter enables cross-multiplication across any fields. Editing kilometers immediately solves miles, centimeters, yards, yards and inches instantly.
        </p>
        <button
          onClick={handleReset}
          className="cursor-pointer text-xs font-bold bg-white text-slate-700 hover:text-slate-900 border border-slate-200 shadow-sm px-4 py-2 rounded-xl transition-all"
        >
          Reset All Fields
        </button>
      </div>
    </div>
  );
}

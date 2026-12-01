import React, { useState, useEffect, useMemo } from "react";
import {
  Copy,
  Check,
  RefreshCw,
  Layers,
  Monitor,
  Sliders,
  Type,
  HelpCircle,
  Smartphone,
  Tablet,
  Laptop,
  Maximize2,
  Code,
  TrendingUp,
  Box,
  FileCode,
  Sparkles,
  MoveHorizontal,
  Info
} from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

type UnitType = "rem" | "px";
type ActiveTab = "single" | "typeScale" | "spaceScale" | "mathGuide";

interface ModularRatio {
  name: string;
  ratio: number;
}

const MODULAR_RATIOS: ModularRatio[] = [
  { name: "Minor Second (1.067)", ratio: 1.067 },
  { name: "Major Second (1.125)", ratio: 1.125 },
  { name: "Minor Third (1.200)", ratio: 1.2 },
  { name: "Major Third (1.250)", ratio: 1.25 },
  { name: "Perfect Fourth (1.333)", ratio: 1.333 },
  { name: "Augmented Fourth (1.414)", ratio: 1.414 },
  { name: "Perfect Fifth (1.500)", ratio: 1.5 },
  { name: "Golden Ratio (1.618)", ratio: 1.618 },
];

export default function CssClampGenerator() {
  const { batch2Design, batch13 } = useI18n();
  const [activeTab, setActiveTab] = useState<ActiveTab>("single");

  // Single Clamp Inputs
  const [minWidth, setMinWidth] = useState<number>(375);
  const [maxWidth, setMaxWidth] = useState<number>(1280);
  const [minSize, setMinSize] = useState<number>(16);
  const [maxSize, setMaxSize] = useState<number>(36);
  const [rootSize, setRootSize] = useState<number>(16);
  const [unit, setUnit] = useState<UnitType>("rem");

  // Simulation parameters
  const [simWidth, setSimWidth] = useState<number>(768);
  const [sampleText, setSampleText] = useState<string>(batch2Design.sampleText || "Fluid Responsive Typography That Scales Seamlessly");
  const [previewMode, setPreviewMode] = useState<"text" | "container">("text");

  useEffect(() => {
    if (batch2Design.sampleText) {
      setSampleText(batch2Design.sampleText);
    }
  }, [batch2Design.sampleText]);

  // Copy feedback state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Type Scale settings
  const [scaleBaseMin, setScaleBaseMin] = useState<number>(16);
  const [scaleBaseMax, setScaleBaseMax] = useState<number>(18);
  const [minRatio, setMinRatio] = useState<number>(1.2); // Minor Third for mobile
  const [maxRatio, setMaxRatio] = useState<number>(1.333); // Perfect Fourth for desktop

  // Math helper to calculate clamp string
  const getClampFormula = (
    minS: number,
    maxS: number,
    minW: number,
    maxW: number,
    root: number,
    outUnit: UnitType
  ) => {
    if (minW === maxW) return `${minS}px`;
    
    // slope = (maxSize - minSize) / (maxWidth - minWidth)
    // intersection = y - (slope * x)
    // preferred = intersection + (slope * 100vw)
    const slope = (maxS - minS) / (maxW - minW);
    const yIntersection = minS - slope * minW;

    const valToRem = (px: number) => {
      const val = px / root;
      return `${parseFloat(val.toFixed(4))}rem`;
    };

    const formatVal = (px: number) => {
      if (outUnit === "rem") return valToRem(px);
      return `${parseFloat(px.toFixed(2))}px`;
    };

    const slopeVw = parseFloat((slope * 100).toFixed(4));
    let preferredValStr = "";

    if (outUnit === "rem") {
      const intersectionRem = parseFloat((yIntersection / root).toFixed(4));
      const sign = intersectionRem >= 0 ? "+" : "-";
      preferredValStr = `${intersectionRem}rem ${sign} ${Math.abs(slopeVw)}vw`;
    } else {
      const intersectionPx = parseFloat(yIntersection.toFixed(2));
      const sign = intersectionPx >= 0 ? "+" : "-";
      preferredValStr = `${intersectionPx}px ${sign} ${Math.abs(slopeVw)}vw`;
    }

    const minSizeStr = formatVal(minS);
    const maxSizeStr = formatVal(maxS);

    return `clamp(${minSizeStr}, ${preferredValStr}, ${maxSizeStr})`;
  };

  // Compute primary clamp formula
  const currentClamp = useMemo(() => {
    return getClampFormula(minSize, maxSize, minWidth, maxWidth, rootSize, unit);
  }, [minSize, maxSize, minWidth, maxWidth, rootSize, unit]);

  // Compute simulated size at current slider width
  const simulatedSize = useMemo(() => {
    if (simWidth <= minWidth) return minSize;
    if (simWidth >= maxWidth) return maxSize;
    const factor = (simWidth - minWidth) / (maxWidth - minWidth);
    return minSize + factor * (maxSize - minSize);
  }, [simWidth, minWidth, maxWidth, minSize, maxSize]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Modular Type Scale Calculations
  const typeScaleSteps = useMemo(() => {
    const steps = [
      { step: -2, label: "Caption / Legal (step -2)", key: "caption" },
      { step: -1, label: "Small / Muted (step -1)", key: "small" },
      { step: 0, label: "Base / Body (step 0)", key: "base" },
      { step: 1, label: "Lead / H5 (step 1)", key: "lead" },
      { step: 2, label: "Subheading / H4 (step 2)", key: "h4" },
      { step: 3, label: "Section Title / H3 (step 3)", key: "h3" },
      { step: 4, label: "Page Title / H2 (step 4)", key: "h2" },
      { step: 5, label: "Hero Title / H1 (step 5)", key: "h1" },
      { step: 6, label: "Display / Banner (step 6)", key: "display" },
    ];

    return steps.map((item) => {
      const minStepSize = parseFloat((scaleBaseMin * Math.pow(minRatio, item.step)).toFixed(2));
      const maxStepSize = parseFloat((scaleBaseMax * Math.pow(maxRatio, item.step)).toFixed(2));
      const formula = getClampFormula(minStepSize, maxStepSize, minWidth, maxWidth, rootSize, unit);
      
      // Calculate simulated size for this step
      let simStepSize = minStepSize;
      if (simWidth >= maxWidth) {
        simStepSize = maxStepSize;
      } else if (simWidth > minWidth) {
        const factor = (simWidth - minWidth) / (maxWidth - minWidth);
        simStepSize = minStepSize + factor * (maxStepSize - minStepSize);
      }

      return {
        ...item,
        minPx: minStepSize,
        maxPx: maxStepSize,
        formula,
        simPx: parseFloat(simStepSize.toFixed(2)),
      };
    });
  }, [scaleBaseMin, scaleBaseMax, minRatio, maxRatio, minWidth, maxWidth, rootSize, unit, simWidth]);

  // Space Scale tokens (3xs to 3xl)
  const spaceScaleTokens = useMemo(() => {
    const baseMin = 16;
    const baseMax = 20;
    const spaces = [
      { key: "space-3xs", label: "3XS (Extra Tiny)", minMul: 0.25, maxMul: 0.25 },
      { key: "space-2xs", label: "2XS (Tiny)", minMul: 0.5, maxMul: 0.5 },
      { key: "space-xs", label: "XS (Compact)", minMul: 0.75, maxMul: 0.75 },
      { key: "space-s", label: "S (Small)", minMul: 1, maxMul: 1 },
      { key: "space-m", label: "M (Medium / Base)", minMul: 1.5, maxMul: 1.75 },
      { key: "space-l", label: "L (Large)", minMul: 2, maxMul: 2.5 },
      { key: "space-xl", label: "XL (Extra Large)", minMul: 3, maxMul: 4 },
      { key: "space-2xl", label: "2XL (Huge)", minMul: 4, maxMul: 6 },
      { key: "space-3xl", label: "3XL (Section Gap)", minMul: 6, maxMul: 8 },
    ];

    return spaces.map((sp) => {
      const minVal = parseFloat((baseMin * sp.minMul).toFixed(2));
      const maxVal = parseFloat((baseMax * sp.maxMul).toFixed(2));
      const formula = getClampFormula(minVal, maxVal, minWidth, maxWidth, rootSize, unit);
      return {
        ...sp,
        minPx: minVal,
        maxPx: maxVal,
        formula,
      };
    });
  }, [minWidth, maxWidth, rootSize, unit]);

  // Copy All CSS Variables for Type Scale
  const handleCopyAllTypeScale = (format: "css" | "tailwind") => {
    if (format === "css") {
      const lines = typeScaleSteps.map(
        (s) => `  --step-${s.step >= 0 ? s.step : `neg-${Math.abs(s.step)}`}: ${s.formula};`
      );
      const output = `:root {\n${lines.join("\n")}\n}`;
      copyToClipboard(output, "copy-all-type-css");
    } else {
      const entries = typeScaleSteps.map(
        (s) => `      'step-${s.step >= 0 ? s.step : `neg-${Math.abs(s.step)}`}': '${s.formula}',`
      );
      const output = `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      fontSize: {\n${entries.join("\n")}\n      }\n    }\n  }\n};`;
      copyToClipboard(output, "copy-all-type-tw");
    }
  };

  // Copy All Spacing Variables
  const handleCopyAllSpaceScale = (format: "css" | "tailwind") => {
    if (format === "css") {
      const lines = spaceScaleTokens.map((s) => `  --${s.key}: ${s.formula};`);
      const output = `:root {\n${lines.join("\n")}\n}`;
      copyToClipboard(output, "copy-all-space-css");
    } else {
      const entries = spaceScaleTokens.map((s) => `      '${s.key.replace("space-", "")}': '${s.formula}',`);
      const output = `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      spacing: {\n${entries.join("\n")}\n      }\n    }\n  }\n};`;
      copyToClipboard(output, "copy-all-space-tw");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-8" id="css-clamp-calculator-app">
      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab("single")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === "single"
                ? "bg-amber-500 text-white shadow-md shadow-amber-500/20"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Sliders className="w-4 h-4" /> {batch2Design.singleClampTab || "Single Clamp Calculator"}
          </button>
          <button
            onClick={() => setActiveTab("typeScale")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === "typeScale"
                ? "bg-amber-500 text-white shadow-md shadow-amber-500/20"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Type className="w-4 h-4" /> {batch2Design.typeScaleTab || "Modular Type Scale"}
          </button>
          <button
            onClick={() => setActiveTab("spaceScale")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === "spaceScale"
                ? "bg-amber-500 text-white shadow-md shadow-amber-500/20"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Box className="w-4 h-4" /> {batch2Design.spaceScaleTab || "Fluid Spacing Scale"}
          </button>
          <button
            onClick={() => setActiveTab("mathGuide")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === "mathGuide"
                ? "bg-amber-500 text-white shadow-md shadow-amber-500/20"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <HelpCircle className="w-4 h-4" /> {batch2Design.mathGuideTab || "Clamp Math & Guide"}
          </button>
        </div>

        {/* Global Output Unit & Root Size Switcher */}
        <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-3 py-1.5 shadow-sm text-xs font-semibold text-slate-700">
          <span className="text-slate-400 font-mono text-[11px] uppercase">{batch2Design.unitOutput || "Unit"}:</span>
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              onClick={() => setUnit("rem")}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
                unit === "rem" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
              }`}
            >
              rem
            </button>
            <button
              onClick={() => setUnit("px")}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
                unit === "px" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
              }`}
            >
              px
            </button>
          </div>
          {unit === "rem" && (
            <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
              <span className="text-slate-400 text-[10px]">1rem =</span>
              <NumericInput
                value={rootSize}
                min={1}
                onValueChange={setRootSize}
                className="w-12 bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-center font-bold text-slate-800 text-xs"
                title={batch2Design.rootFontSize || "Root Font Size (px)"}
              />
              <span className="text-slate-400 text-[10px]">px</span>
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: SINGLE CLAMP CALCULATOR */}
      {activeTab === "single" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Controls & Parameters Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                  <Sliders className="w-4 h-4 text-amber-500" /> Size & Viewport Bounds
                </span>
                <button
                  onClick={() => {
                    setMinWidth(375);
                    setMaxWidth(1280);
                    setMinSize(16);
                    setMaxSize(36);
                  }}
                  className="text-[11px] font-bold text-slate-400 hover:text-amber-600 flex items-center gap-1"
                  title="Reset to defaults"
                >
                  <RefreshCw className="w-3 h-3" /> Reset
                </button>
              </div>

              {/* Target Size Bounds */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-600 uppercase">{batch2Design.sizeRange || "Target Size Limits"}</label>
                  <span className="text-[11px] text-slate-400 font-mono">{batch13.valuesInPixels}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">{batch2Design.minSize || "Min Size (px)"}</label>
                    <div className="relative">
                      <NumericInput
                        value={minSize}
                        min={1}
                        onValueChange={setMinSize}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <span className="absolute right-3 top-2 text-xs font-bold text-slate-400">px</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">{batch2Design.maxSize || "Max Size (px)"}</label>
                    <div className="relative">
                      <NumericInput
                        value={maxSize}
                        min={1}
                        onValueChange={setMaxSize}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <span className="absolute right-3 top-2 text-xs font-bold text-slate-400">px</span>
                    </div>
                  </div>
                </div>

                {/* Fast Size Presets */}
                <div className="pt-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Quick Size Presets:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: "Body (14 → 18px)", min: 14, max: 18 },
                      { label: "H3 Subhead (20 → 32px)", min: 20, max: 32 },
                      { label: "H2 Title (24 → 48px)", min: 24, max: 48 },
                      { label: "H1 Hero (32 → 64px)", min: 32, max: 64 },
                      { label: "Display (44 → 88px)", min: 44, max: 88 },
                      { label: "Padding (16 → 40px)", min: 16, max: 40 },
                    ].map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setMinSize(p.min);
                          setMaxSize(p.max);
                        }}
                        className="text-[10px] font-bold px-2 py-1 bg-slate-100 hover:bg-amber-100 hover:text-amber-800 text-slate-600 rounded-lg transition-colors border border-slate-200"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Viewport Range Bounds */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-600 uppercase">{batch2Design.viewportRange || "Viewport Width Range"}</label>
                  <span className="text-[11px] text-slate-400 font-mono">{batch13.screenBreakpoints}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">{batch2Design.minViewport || "Min Viewport (px)"}</label>
                    <NumericInput
                      value={minWidth}
                      min={100}
                      onValueChange={setMinWidth}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">{batch2Design.maxViewport || "Max Viewport (px)"}</label>
                    <NumericInput
                      value={maxWidth}
                      min={100}
                      onValueChange={setMaxWidth}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                {/* Viewport Breakpoint Presets */}
                <div className="pt-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Common Screen Ranges:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "Mobile → Desktop", min: 375, max: 1280 },
                      { label: "Small Phone → 4K", min: 320, max: 1920 },
                      { label: "Tablet → Large Screen", min: 768, max: 1440 },
                      { label: "Tailwind (sm → 2xl)", min: 640, max: 1536 },
                    ].map((vp, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setMinWidth(vp.min);
                          setMaxWidth(vp.max);
                        }}
                        className="text-[11px] font-medium p-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl transition-colors border border-slate-200 text-left flex justify-between items-center"
                      >
                        <span className="font-semibold">{vp.label}</span>
                        <span className="text-[9px] font-mono text-slate-400">{vp.min}→{vp.max}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Helper / Formula Info Box */}
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5 space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-1.5 font-bold text-amber-900">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{batch2Design.mathGuideTitle || "How this clamp() is calculated"}</span>
              </div>
              <p className="leading-relaxed text-slate-600">
                Slope: <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-amber-200 font-bold">{parseFloat((((maxSize - minSize) / (maxWidth - minWidth)) * 100).toFixed(4))}% (vw)</code>.
                Below {minWidth}px, it stays fixed at {minSize}px. Above {maxWidth}px, it locks at {maxSize}px. In between, it scales smoothly with zero layout shift.
              </p>
            </div>
          </div>

          {/* Right Column: Formulas, Interactive Curve & Live Simulator */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Output Code Box */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">{batch2Design.generatedCssClamp || "Calculated CSS Clamp Formula"}</span>
                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                  {batch2Design.copyClamp || "Ready to copy"}
                </span>
              </div>

              {/* Highlighted Code Display */}
              <div className="relative bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-inner">
                <div className="overflow-x-auto pr-14">
                  <code className="font-mono text-base md:text-lg text-amber-300 font-bold tracking-wide select-all block">
                    {currentClamp}
                  </code>
                </div>
                <button
                  onClick={() => copyToClipboard(currentClamp, "raw-clamp")}
                  className="absolute right-3.5 top-3.5 bg-slate-800 hover:bg-slate-700 p-2.5 text-slate-300 hover:text-white rounded-xl transition-all shadow-md"
                  title={batch2Design.copyClamp || "Copy Raw Clamp Formula"}
                >
                  {copiedKey === "raw-clamp" ? (
                    <Check className="w-5 h-5 text-green-400" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Multi-Format Export Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <button
                  onClick={() => copyToClipboard(`font-size: ${currentClamp};`, "css-prop")}
                  className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-left transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400">{batch13.cssProperty}</span>
                    {copiedKey === "css-prop" && <span className="text-[10px] font-bold text-green-600">{batch2Design.stylesCopied || "Copied!"}</span>}
                  </div>
                  <code className="text-xs font-mono font-semibold text-slate-800 truncate block">font-size: clamp...</code>
                </button>

                <button
                  onClick={() => copyToClipboard(`--fluid-font-size: ${currentClamp};`, "css-var")}
                  className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-left transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400">{batch13.cssVariable}</span>
                    {copiedKey === "css-var" && <span className="text-[10px] font-bold text-green-600">{batch2Design.stylesCopied || "Copied!"}</span>}
                  </div>
                  <code className="text-xs font-mono font-semibold text-slate-800 truncate block">--fluid-size: clamp...</code>
                </button>

                <button
                  onClick={() => copyToClipboard(`"fluid-title": "${currentClamp}",`, "tailwind-cfg")}
                  className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-left transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400">{batch13.tailwindConfig}</span>
                    {copiedKey === "tailwind-cfg" && <span className="text-[10px] font-bold text-green-600">{batch2Design.stylesCopied || "Copied!"}</span>}
                  </div>
                  <code className="text-xs font-mono font-semibold text-slate-800 truncate block">"fluid-h1": "clamp..."</code>
                </button>
              </div>
            </div>

            {/* SVG Mathematical Curve Visualizer */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-amber-500" /> {batch2Design.mathGuideTab || "Clamp Mathematical Curve"}
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  Current: <strong className="text-slate-900">{parseFloat(simulatedSize.toFixed(2))}px</strong> @ {simWidth}px
                </span>
              </div>

              {/* Interactive SVG Graph */}
              <div className="w-full bg-slate-950 rounded-xl p-4 overflow-hidden relative">
                <svg viewBox="0 0 600 160" className="w-full h-32 stroke-current">
                  {/* Grid Lines */}
                  <line x1="50" y1="20" x2="550" y2="20" stroke="#334155" strokeDasharray="3 3" />
                  <line x1="50" y1="130" x2="550" y2="130" stroke="#334155" strokeDasharray="3 3" />
                  
                  {/* Breakpoint vertical lines */}
                  <line x1="150" y1="10" x2="150" y2="140" stroke="#475569" strokeDasharray="4 4" />
                  <line x1="450" y1="10" x2="450" y2="140" stroke="#475569" strokeDasharray="4 4" />

                  {/* Clamp piecewise curve (Left horizontal, Center rising slope, Right horizontal) */}
                  <polyline
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points="50,130 150,130 450,30 550,30"
                  />

                  {/* Shaded Area under the fluid slope */}
                  <polygon
                    fill="#f59e0b"
                    fillOpacity="0.1"
                    points="50,140 50,130 150,130 450,30 550,30 550,140"
                  />

                  {/* Labels on Graph */}
                  <text x="150" y="152" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">
                    {minWidth}px
                  </text>
                  <text x="450" y="152" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">
                    {maxWidth}px
                  </text>
                  <text x="40" y="134" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">
                    {minSize}px
                  </text>
                  <text x="40" y="34" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">
                    {maxSize}px
                  </text>

                  {/* Dynamic point representing current slider position */}
                  {(() => {
                    let cx = 150;
                    let cy = 130;
                    if (simWidth <= minWidth) {
                      cx = 50 + ((simWidth - (minWidth - 100)) / 100) * 100;
                      cx = Math.max(50, Math.min(150, cx));
                      cy = 130;
                    } else if (simWidth >= maxWidth) {
                      cx = 450 + ((simWidth - maxWidth) / 200) * 100;
                      cx = Math.max(450, Math.min(550, cx));
                      cy = 30;
                    } else {
                      const t = (simWidth - minWidth) / (maxWidth - minWidth);
                      cx = 150 + t * 300;
                      cy = 130 - t * 100;
                    }
                    return (
                      <g>
                        <circle cx={cx} cy={cy} r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
                        <circle cx={cx} cy={cy} r="12" fill="#38bdf8" fillOpacity="0.2" className="animate-ping" />
                      </g>
                    );
                  })()}
                </svg>
              </div>
            </div>

            {/* Interactive Live Typography & Layout Sandbox */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Monitor className="w-4 h-4 text-amber-500" /> {batch2Design.fluidSimWidth || "Interactive Viewport Simulation"}
                </span>

                {/* Device Quick Jump Buttons */}
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setSimWidth(375)}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                      simWidth === 375 ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                    title="Mobile View (375px)"
                  >
                    <Smartphone className="w-3.5 h-3.5" /> <span className="hidden sm:inline">375px</span>
                  </button>
                  <button
                    onClick={() => setSimWidth(768)}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                      simWidth === 768 ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                    title="Tablet View (768px)"
                  >
                    <Tablet className="w-3.5 h-3.5" /> <span className="hidden sm:inline">768px</span>
                  </button>
                  <button
                    onClick={() => setSimWidth(1024)}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                      simWidth === 1024 ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                    title="Laptop View (1024px)"
                  >
                    <Laptop className="w-3.5 h-3.5" /> <span className="hidden sm:inline">1024px</span>
                  </button>
                  <button
                    onClick={() => setSimWidth(1440)}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                      simWidth === 1440 ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                    title="Desktop View (1440px)"
                  >
                    <Monitor className="w-3.5 h-3.5" /> <span className="hidden sm:inline">1440px</span>
                  </button>
                </div>
              </div>

              {/* Viewport Width Drag Slider */}
              <div className="space-y-2 bg-slate-50 rounded-xl p-4 border border-slate-200">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-600">
                  <span>{batch2Design.fluidSimWidth || "Screen Width"}: <strong className="font-mono text-amber-600 text-sm">{simWidth}px</strong></span>
                  <span className="font-mono text-slate-400 text-[11px]">{batch2Design.computedSize || "Calculated Computed Value"}: <strong className="text-slate-900">{parseFloat(simulatedSize.toFixed(2))}px</strong> ({parseFloat((simulatedSize / rootSize).toFixed(4))}rem)</span>
                </div>
                <input
                  type="range"
                  min={Math.max(280, minWidth - 100)}
                  max={maxWidth + 300}
                  value={simWidth}
                  onChange={(e) => setSimWidth(Number(e.target.value))}
                  className="w-full accent-amber-500 h-2.5 bg-slate-200 rounded-lg cursor-ew-resize"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>Min: {minWidth}px</span>
                  <span>{batch2Design.fluidSimWidth || "Drag slider to simulate responsive resize"}</span>
                  <span>Max: {maxWidth}px</span>
                </div>
              </div>

              {/* Visual Render Canvas */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 text-xs font-bold">
                    <button
                      onClick={() => setPreviewMode("text")}
                      className={`px-3 py-1 rounded-lg transition-colors ${
                        previewMode === "text" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {batch2Design.previewText || "Text Preview"}
                    </button>
                    <button
                      onClick={() => setPreviewMode("container")}
                      className={`px-3 py-1 rounded-lg transition-colors ${
                        previewMode === "container" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {batch2Design.spaceScaleTab || "Container / Padding Preview"}
                    </button>
                  </div>
                  {previewMode === "text" && (
                    <button
                      onClick={() => setSampleText("The quick brown fox jumps over the lazy dog")}
                      className="text-[11px] text-slate-500 hover:text-amber-600 font-semibold"
                    >
                      {batch2Design.sampleText || "Sample text"}
                    </button>
                  )}
                </div>

                {previewMode === "text" ? (
                  <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/50 flex flex-col items-center justify-center min-h-[160px] text-center overflow-hidden transition-all">
                    <p
                      style={{ fontSize: `${simulatedSize}px` }}
                      className="font-display font-extrabold text-slate-900 tracking-tight leading-snug break-words max-w-full"
                    >
                      {sampleText}
                    </p>
                    <input
                      type="text"
                      value={sampleText}
                      onChange={(e) => setSampleText(e.target.value)}
                      placeholder="Type custom text to preview here..."
                      className="mt-4 w-full max-w-md bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-center text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                ) : (
                  <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/50 flex flex-col items-center justify-center min-h-[160px] overflow-hidden">
                    <div
                      style={{ padding: `${simulatedSize}px` }}
                      className="bg-amber-100 border-2 border-dashed border-amber-400 rounded-2xl text-center transition-all max-w-full"
                    >
                      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 text-xs font-bold text-slate-800">
                        {batch2Design.fluidSpacingTitle || "Fluid Padding Box"}: <span className="font-mono text-amber-600">{parseFloat(simulatedSize.toFixed(1))}px</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MODULAR FLUID TYPE SCALE GENERATOR */}
      {activeTab === "typeScale" && (
        <div className="space-y-6">
          {/* Controls Bar for Modular Type Scale */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Type className="w-5 h-5 text-amber-500" /> Modular Fluid Type Scale Generator
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Generate a mathematically proportional typographic system with custom modular ratios for mobile and desktop screens.
                </p>
              </div>

              {/* Action Buttons: Copy All Tokens */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleCopyAllTypeScale("css")}
                  className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
                >
                  {copiedKey === "copy-all-type-css" ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  {batch2Design.copyAllCss || "Copy All CSS Variables"}
                </button>
                <button
                  onClick={() => handleCopyAllTypeScale("tailwind")}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm shadow-amber-500/20"
                >
                  {copiedKey === "copy-all-type-tw" ? <Check className="w-4 h-4 text-white" /> : <Code className="w-4 h-4" />}
                  {batch2Design.copyAllTailwind || "Copy Tailwind Theme"}
                </button>
              </div>
            </div>

            {/* Config Grids */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{batch2Design.mobileBase || "Mobile Base (Step 0)"}</label>
                <div className="relative">
                  <NumericInput
                    value={scaleBaseMin}
                    min={10}
                    onValueChange={setScaleBaseMin}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800"
                  />
                  <span className="absolute right-3 top-2 text-xs font-bold text-slate-400">px</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{batch2Design.desktopBase || "Desktop Base (Step 0)"}</label>
                <div className="relative">
                  <NumericInput
                    value={scaleBaseMax}
                    min={10}
                    onValueChange={setScaleBaseMax}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800"
                  />
                  <span className="absolute right-3 top-2 text-xs font-bold text-slate-400">px</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{batch2Design.mobileRatio || "Mobile Ratio (Scale)"}</label>
                <select
                  value={minRatio}
                  onChange={(e) => setMinRatio(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none"
                >
                  {MODULAR_RATIOS.map((r, idx) => (
                    <option key={idx} value={r.ratio}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{batch2Design.desktopRatio || "Desktop Ratio (Scale)"}</label>
                <select
                  value={maxRatio}
                  onChange={(e) => setMaxRatio(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none"
                >
                  {MODULAR_RATIOS.map((r, idx) => (
                    <option key={idx} value={r.ratio}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Type Scale Table & Visualizer */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                {batch2Design.modularHierarchyPreview || "Full Modular Hierarchy Preview"} (Screen: <strong className="font-mono text-amber-600">{simWidth}px</strong>)
              </span>
              <div className="flex items-center gap-2 w-full sm:w-64">
                <input
                  type="range"
                  min={minWidth}
                  max={maxWidth}
                  value={simWidth}
                  onChange={(e) => setSimWidth(Number(e.target.value))}
                  className="w-full accent-amber-500 h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-100 overflow-x-auto">
              {typeScaleSteps.slice().reverse().map((step) => (
                <div
                  key={step.step}
                  className="p-5 hover:bg-slate-50/80 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-[220px]">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 rounded-md">
                        {batch2Design.step || "Step"} {step.step >= 0 ? `+${step.step}` : step.step}
                      </span>
                      <span className="text-xs font-bold text-slate-900">{step.label}</span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      {step.minPx}px @ {minWidth}px → {step.maxPx}px @ {maxWidth}px
                    </div>
                  </div>

                  {/* Live Render Sample */}
                  <div className="flex-1 overflow-hidden py-1">
                    <p
                      style={{ fontSize: `${step.simPx}px` }}
                      className="font-display font-bold text-slate-900 truncate leading-tight tracking-tight"
                    >
                      {batch2Design.sampleText || "Fluid Headline Scale Preview"}
                    </p>
                  </div>

                  {/* Code Formula & Copy */}
                  <div className="flex items-center gap-2">
                    <code className="text-xs font-mono bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 max-w-[260px] truncate select-all">
                      {step.formula}
                    </code>
                    <button
                      onClick={() => copyToClipboard(step.formula, `step-${step.step}`)}
                      className="p-2 bg-slate-100 hover:bg-amber-500 hover:text-white rounded-lg text-slate-600 transition-colors"
                      title={batch2Design.copyClampFormula || "Copy Clamp Formula"}
                    >
                      {copiedKey === `step-${step.step}` ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: FLUID SPACING SCALE */}
      {activeTab === "spaceScale" && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Box className="w-5 h-5 text-amber-500" /> {batch2Design.fluidSpacingTitle || "Fluid Spacing & Gap System"}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {batch2Design.fluidSpacingDesc || "Pre-calculated responsive spacing scale for margins, paddings, and flex/grid gaps (3XS to 3XL)."}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleCopyAllSpaceScale("css")}
                  className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
                >
                  {copiedKey === "copy-all-space-css" ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  {batch2Design.copyAllSpaceCss || "Copy All Space Tokens (:root)"}
                </button>
                <button
                  onClick={() => handleCopyAllSpaceScale("tailwind")}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm shadow-amber-500/20"
                >
                  {copiedKey === "copy-all-space-tw" ? <Check className="w-4 h-4 text-white" /> : <Code className="w-4 h-4" />}
                  {batch2Design.copyTailwindSpace || "Copy Tailwind Spacing"}
                </button>
              </div>
            </div>

            {/* Spacing Tokens Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {spaceScaleTokens.map((token, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 hover:bg-slate-100/70 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 font-mono">--{token.key}</span>
                    <span className="text-[11px] font-mono text-slate-500">
                      {token.minPx}px → {token.maxPx}px
                    </span>
                  </div>

                  {/* Visual preview bar */}
                  <div className="bg-slate-200/80 rounded-lg p-1 flex items-center">
                    <div
                      style={{ width: `${Math.min(100, (token.maxPx / 120) * 100)}%` }}
                      className="h-3 bg-amber-500 rounded-md transition-all"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <code className="text-[11px] font-mono text-slate-600 truncate max-w-[200px] select-all">
                      {token.formula}
                    </code>
                    <button
                      onClick={() => copyToClipboard(token.formula, token.key)}
                      className="p-1.5 bg-white hover:bg-slate-200 border border-slate-200 rounded-lg text-slate-600 transition-colors"
                      title={batch2Design.copyClampFormula || "Copy formula"}
                    >
                      {copiedKey === token.key ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: MATHEMATICAL GUIDE & TUTORIAL */}
      {activeTab === "mathGuide" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-slate-700 leading-relaxed">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-500" /> {batch2Design.mathGuideTitle || "The Mathematics Behind CSS clamp()"}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {batch2Design.mathGuideDesc || "Understand how the linear slope formula calculates fluid viewport scaling without requiring a single media query."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block font-mono">{batch2Design.mathStep1Title || "Step 1: Calculate Slope"}</span>
              <code className="text-xs font-mono font-bold text-slate-900 block bg-white p-2 rounded border border-slate-200">
                slope = (maxSize - minSize) / (maxWidth - minWidth)
              </code>
              <p className="text-xs text-slate-600">
                {batch2Design.mathStep1Desc || "Determines how many pixels the element should grow for every 1px increase in screen viewport width."}
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block font-mono">{batch2Design.mathStep2Title || "Step 2: Y-Axis Intercept"}</span>
              <code className="text-xs font-mono font-bold text-slate-900 block bg-white p-2 rounded border border-slate-200">
                yIntersection = minSize - (slope * minWidth)
              </code>
              <p className="text-xs text-slate-600">
                {batch2Design.mathStep2Desc || "Calculates the base value (offset) where the linear slope line intersects the y-axis at 0vw."}
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block font-mono">{batch2Design.mathStep3Title || "Step 3: Preferred Value"}</span>
              <code className="text-xs font-mono font-bold text-slate-900 block bg-white p-2 rounded border border-slate-200">
                preferred = yIntersection + (slope * 100vw)
              </code>
              <p className="text-xs text-slate-600">
                {batch2Design.mathStep3Desc || "Converts into CSS relative rems + vw units for perfect, fluid browser interpolation."}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="font-bold text-sm text-slate-900">{batch2Design.whyClampTitle || "Why Use clamp() Instead of Media Queries?"}</h4>
            <ul className="list-disc list-inside text-xs text-slate-600 space-y-1.5 pl-1">
              <li><strong>Zero Layout Shifts (CLS):</strong> {batch2Design.whyClampCls || "Elements interpolate linearly on window resize without sudden jumping snaps at arbitrary breakpoint cutoffs."}</li>
              <li><strong>Clean, Maintainable Codebase:</strong> {batch2Design.whyClampClean || "Replace 4-5 media queries per heading with a single declarative CSS rule."}</li>
              <li><strong>Accessibility Respect:</strong> {batch2Design.whyClampA11y || "Using rem inside clamp ensures browser font size zooms are properly honored for low-vision users."}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}


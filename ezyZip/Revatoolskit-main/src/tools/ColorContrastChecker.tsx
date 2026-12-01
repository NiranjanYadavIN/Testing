import React, { useState, useEffect } from "react";
import { Check, X, ShieldAlert, Sparkles, RefreshCw, Eye } from "lucide-react";
import { useI18n } from "../i18n";

export default function ColorContrastChecker() {
  const { batch2Design } = useI18n();
  const [bgColor, setBgColor] = useState<string>("#ffffff");
  const [fgColor, setFgColor] = useState<string>("#4f46e5");
  const [contrastRatio, setContrastRatio] = useState<number>(4.5);

  const [scores, setScores] = useState({
    aaNormal: false,
    aaLarge: false,
    aaaNormal: false,
    aaaLarge: false,
  });

  // Calculate RGB hex values to relative luminance
  const getRelativeLuminance = (hex: string): number => {
    // Standardise hex
    let cleanHex = hex.replace("#", "");
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split("").map(c => c + c).join("");
    }

    const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
    const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
    const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

    const convertChannel = (val: number): number => {
      return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    };

    const rLum = convertChannel(r);
    const gLum = convertChannel(g);
    const bLum = convertChannel(b);

    return 0.2126 * rLum + 0.7152 * gLum + 0.0722 * bLum;
  };

  const calculateRatio = (color1: string, color2: string) => {
    try {
      const l1 = getRelativeLuminance(color1);
      const l2 = getRelativeLuminance(color2);

      const brighter = Math.max(l1, l2);
      const darker = Math.min(l1, l2);

      const ratio = (brighter + 0.05) / (darker + 0.05);
      const rounded = parseFloat(ratio.toFixed(2));
      setContrastRatio(rounded);

      // Evaluate score triggers
      setScores({
        aaNormal: rounded >= 4.5,
        aaLarge: rounded >= 3.0,
        aaaNormal: rounded >= 7.0,
        aaaLarge: rounded >= 4.5,
      });
    } catch {
      // Graceful fallback
    }
  };

  useEffect(() => {
    // Match and calculate ratios on color inputs change
    if (/^#[0-9A-F]{6}$/i.test(bgColor) && /^#[0-9A-F]{6}$/i.test(fgColor)) {
      calculateRatio(bgColor, fgColor);
    }
  }, [bgColor, fgColor]);

  const handleSwap = () => {
    const temp = bgColor;
    setBgColor(fgColor);
    setFgColor(temp);
  };

  const handleQuickContrastCombo = (bg: string, fg: string) => {
    setBgColor(bg);
    setFgColor(fg);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="contrast-checker-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Interactive Color Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center justify-between">
              <span>{batch2Design.colorPickers || "Color Pickers"}</span>
              <button
                type="button"
                onClick={handleSwap}
                className="p-2 border border-gray-150 rounded-lg hover:bg-gray-50 text-gray-500 transition-colors"
                title={batch2Design.swapColors || "Swap Colors"}
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </h2>

            <div className="space-y-5">
              {/* Foreground Color Picker Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{batch2Design.fgColorLabel || "Foreground / Text Color"}</label>
                <div className="flex gap-2">
                  <div className="relative w-12 h-10 rounded-lg overflow-hidden border border-gray-200">
                    <input
                      type="color"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="absolute inset-x-0 inset-y-0 w-full h-full p-0 border-none cursor-pointer scale-150"
                    />
                  </div>
                  <input
                    type="text"
                    maxLength={7}
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm uppercase font-mono tracking-wider text-gray-700 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Background Color Picker Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{batch2Design.bgColorLabel || "Background Color"}</label>
                <div className="flex gap-2">
                  <div className="relative w-12 h-10 rounded-lg overflow-hidden border border-gray-200">
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="absolute inset-x-0 inset-y-0 w-full h-full p-0 border-none cursor-pointer scale-150"
                    />
                  </div>
                  <input
                    type="text"
                    maxLength={7}
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm uppercase font-mono tracking-wider text-gray-700 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Quick Presets Menu */}
            <div className="mt-8 border-t border-gray-50 pt-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-3">{batch2Design.popularCombos || "Popular Accessible Combos"}</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { bg: "#1e1b4b", fg: "#e0e7ff", name: "Nebula Dark" },
                  { bg: "#064e3b", fg: "#ecfdf5", name: "Forest Tint" },
                  { bg: "#0f172a", fg: "#38bdf8", name: "Neon Slate" },
                  { bg: "#fef3c7", fg: "#78350f", name: "Sunset Gold" },
                ].map((item, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleQuickContrastCombo(item.bg, item.fg)}
                    className="text-xs font-bold border border-gray-150 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 flex items-center gap-1.5 transition-colors"
                  >
                    <span 
                      className="w-3.5 h-3.5 rounded-full border border-gray-200 inline-block" 
                      style={{ backgroundColor: item.bg }}
                    >
                      <span 
                        className="w-1.5 h-1.5 rounded-full block mx-auto mt-0.5" 
                        style={{ backgroundColor: item.fg }}
                      />
                    </span>
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Active Dashboard Scores & Live Preview Containers */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Contrast score (Col span 5) */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm md:col-span-5 flex flex-col justify-between items-center text-center">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase block mb-2">{batch2Design.contrastRatio || "Contrast Ratio"}</span>
                <span className={`text-4xl font-extrabold tracking-tight ${
                  contrastRatio >= 4.5 ? "text-emerald-600" : contrastRatio >= 3 ? "text-amber-500" : "text-red-500"
                }`}>
                  {contrastRatio} : 1
                </span>
              </div>

              {/* WCAG Compliance Checks list */}
              <div className="w-full mt-6 space-y-3.5 text-left">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">{batch2Design.wcagCompliance || "WCAG Compliance"}</span>
                
                {/* AA Normal */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-600 font-medium">{batch2Design.aaNormalText || "AA Small/Normal Text"}</span>
                  <div className="flex items-center gap-1">
                    {scores.aaNormal ? (
                      <span className="bg-emerald-50 border border-emerald-100 text-emerald-800 py-1 px-2 rounded-lg flex items-center font-bold text-[10px] uppercase gap-0.5"><Check className="w-3.5 h-3.5 text-emerald-600" />{batch2Design.pass || "Pass"}</span>
                    ) : (
                      <span className="bg-red-50 border border-red-100 text-red-800 py-1 px-2 rounded-lg flex items-center font-bold text-[10px] uppercase gap-0.5"><X className="w-3.5 h-3.5 text-red-500" />{batch2Design.fail || "Fail"}</span>
                    )}
                  </div>
                </div>

                {/* AA Large */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-600 font-medium">{batch2Design.aaLargeText || "AA Large Text (18pt+)"}</span>
                  <div className="flex items-center gap-1">
                    {scores.aaLarge ? (
                      <span className="bg-emerald-50 border border-emerald-100 text-emerald-800 py-1 px-2 rounded-lg flex items-center font-bold text-[10px] uppercase gap-0.5"><Check className="w-3.5 h-3.5 text-emerald-600" />{batch2Design.pass || "Pass"}</span>
                    ) : (
                      <span className="bg-red-50 border border-red-100 text-red-800 py-1 px-2 rounded-lg flex items-center font-bold text-[10px] uppercase gap-0.5"><X className="w-3.5 h-3.5 text-red-500" />{batch2Design.fail || "Fail"}</span>
                    )}
                  </div>
                </div>

                {/* AAA Normal */}
                <div className="flex justify-between items-center text-xs border-t border-gray-50 pt-3">
                  <span className="text-gray-600 font-medium">{batch2Design.aaaNormalText || "AAA Small/Normal Text"}</span>
                  <div className="flex items-center gap-1">
                    {scores.aaaNormal ? (
                      <span className="bg-emerald-50 border border-emerald-100 text-emerald-800 py-1 px-2 rounded-lg flex items-center font-bold text-[10px] uppercase gap-0.5"><Check className="w-3.5 h-3.5 text-emerald-600" />{batch2Design.pass || "Pass"}</span>
                    ) : (
                      <span className="bg-red-50 border border-red-100 text-red-800 py-1 px-2 rounded-lg flex items-center font-bold text-[10px] uppercase gap-0.5"><X className="w-3.5 h-3.5 text-red-500" />{batch2Design.fail || "Fail"}</span>
                    )}
                  </div>
                </div>

                {/* AAA Large */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-600 font-medium">{batch2Design.aaaLargeText || "AAA Large Text (18pt+)"}</span>
                  <div className="flex items-center gap-1">
                    {scores.aaaLarge ? (
                      <span className="bg-emerald-50 border border-emerald-100 text-emerald-800 py-1 px-2 rounded-lg flex items-center font-bold text-[10px] uppercase gap-0.5"><Check className="w-3.5 h-3.5 text-emerald-600" />{batch2Design.pass || "Pass"}</span>
                    ) : (
                      <span className="bg-red-50 border border-red-100 text-red-800 py-1 px-2 rounded-lg flex items-center font-bold text-[10px] uppercase gap-0.5"><X className="w-3.5 h-3.5 text-red-500" />{batch2Design.fail || "Fail"}</span>
                    )}
                  </div>
                </div>

              </div>
            </div>

            {/* Live Visual Previews board (Col span 7) */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm md:col-span-7 flex flex-col justify-between" id="contrast-preview">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-4 flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-indigo-500" /> {batch2Design.livePreview || "Live Interactive Preview"}</span>
              
              <div 
                className="w-full rounded-xl p-6 select-none transition-colors border border-gray-100 flex-1 flex flex-col justify-center min-h-[180px] gap-4"
                style={{ backgroundColor: bgColor }}
              >
                <div>
                  <span 
                    className="block text-2xl font-bold tracking-tight mb-1"
                    style={{ color: fgColor }}
                  >
                    {batch2Design.previewHeading || "Large typography heading."}
                  </span>
                  <p 
                    className="text-sm leading-relaxed"
                    style={{ color: fgColor }}
                  >
                    {batch2Design.previewBody || "This is standard body copy representing visual comfort values inside standard viewports."}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

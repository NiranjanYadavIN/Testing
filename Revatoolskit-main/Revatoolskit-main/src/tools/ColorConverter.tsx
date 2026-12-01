import React, { useState } from "react";
import { 
  Copy, 
  Check, 
  RefreshCw, 
  Sliders, 
  CheckCircle,
  Eye,
  Hash
} from "lucide-react";
import { useI18n } from "../i18n";

export default function ColorConverter() {
  const { batch2Design } = useI18n();
  const [hexInput, setHexInput] = useState("#6366F1");
  const [rInput, setRInput] = useState("99");
  const [gInput, setGInput] = useState("102");
  const [bInput, setBInput] = useState("241");
  
  const [hexError, setHexError] = useState<string | null>(null);
  const [rgbError, setRgbError] = useState<string | null>(null);

  const [copiedHex, setCopiedHex] = useState(false);
  const [copiedRgb, setCopiedRgb] = useState(false);

  // Parse HEX to RGB
  const hexToRgb = (hex: string) => {
    let cleanHex = hex.trim().replace(/^#/, "");
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split("").map(char => char + char).join("");
    }
    if (cleanHex.length !== 6) {
      return null;
    }
    const num = parseInt(cleanHex, 16);
    if (isNaN(num)) return null;
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  };

  // Convert RGB to HEX helper
  const rgbToHexComponent = (num: number) => {
    const hex = Math.min(Math.max(num, 0), 255).toString(16).toUpperCase();
    return hex.length === 1 ? "0" + hex : hex;
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + rgbToHexComponent(r) + rgbToHexComponent(g) + rgbToHexComponent(b);
  };

  // State handlers - HEX updates RGB
  const handleHexChange = (value: string) => {
    setHexInput(value);
    setHexError(null);

    const parsed = hexToRgb(value);
    if (parsed) {
      setRInput(parsed.r.toString());
      setGInput(parsed.g.toString());
      setBInput(parsed.b.toString());
      setRgbError(null);
    } else {
      setHexError(batch2Design.invalidHexError || "Invalid hex code format (e.g., #FFFFFF)");
    }
  };

  // State handlers - RGB updates HEX
  const handleRgbChange = (chan: "r" | "g" | "b", val: string) => {
    setRgbError(null);
    
    let r = chan === "r" ? val : rInput;
    let g = chan === "g" ? val : gInput;
    let b = chan === "b" ? val : bInput;

    if (chan === "r") setRInput(val);
    if (chan === "g") setGInput(val);
    if (chan === "b") setBInput(val);

    const rNum = parseInt(r, 10);
    const gNum = parseInt(g, 10);
    const bNum = parseInt(b, 10);

    if (
      isNaN(rNum) || rNum < 0 || rNum > 255 ||
      isNaN(gNum) || gNum < 0 || gNum > 255 ||
      isNaN(bNum) || bNum < 0 || bNum > 255
    ) {
      setRgbError(batch2Design.rgbRangeError || "RGB component values must be between 0 and 255");
      return;
    }

    const calculatedHex = rgbToHex(rNum, gNum, bNum);
    setHexInput(calculatedHex);
    setHexError(null);
  };

  // Handle HTML Native Color Picker Change
  const handleColorPicker = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase();
    setHexInput(val);
    setHexError(null);

    const parsed = hexToRgb(val);
    if (parsed) {
      setRInput(parsed.r.toString());
      setGInput(parsed.g.toString());
      setBInput(parsed.b.toString());
      setRgbError(null);
    }
  };

  const handleCopyHex = () => {
    if (hexError) return;
    navigator.clipboard.writeText(hexInput).then(() => {
      setCopiedHex(true);
      setTimeout(() => setCopiedHex(false), 2000);
    });
  };

  const handleCopyRgb = () => {
    if (rgbError) return;
    const rgbStr = `rgb(${rInput}, ${gInput}, ${bInput})`;
    navigator.clipboard.writeText(rgbStr).then(() => {
      setCopiedRgb(true);
      setTimeout(() => setCopiedRgb(false), 2000);
    });
  };

  // Check if inputs represent a valid color that we can safely preview
  const isValidColor = !hexError && !rgbError;
  const currentPreviewColor = isValidColor ? hexInput : "#000000";

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="color-converter-app">
      {/* Short Description */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-500">
          {batch2Design.colorConverterDesc || "Instantly convert colors between hexadecimal and component RGB representation schemas."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch mb-6">
        {/* Color preview swatch box (Left 4-cols) */}
        <div className="md:col-span-4 bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between items-center text-center">
          <div className="w-full flex items-center space-x-1 justify-center mb-3 text-xs font-bold text-slate-650">
            <Eye className="w-3.5 h-3.5" />
            <span>{batch2Design.swatchPreview || "Swatch Preview"}</span>
          </div>

          {/* Interactive Native Color Picker wrapped inside swatch circle */}
          <div 
            className="w-28 h-28 rounded-full border border-slate-300 relative shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: currentPreviewColor }}
          >
            <input
              type="color"
              value={currentPreviewColor}
              onChange={handleColorPicker}
              className="absolute inset-0 w-32 h-32 -translate-x-2 -translate-y-2 cursor-pointer border-0 p-0 opacity-0"
              title="Click to choose a color"
            />
            <span className="text-[10px] font-extrabold text-white mix-blend-difference drop-shadow pointer-events-none uppercase">
              {batch2Design.selectWheel || "SELECT WHEEL"}
            </span>
          </div>

          <p className="text-[11px] font-bold text-slate-400 mt-4 max-w-[120px] leading-relaxed">
            {batch2Design.dragWheelHint || "Drag color wheel or modify values to sync"}
          </p>
        </div>

        {/* Inputs panel (Right 8-cols) */}
        <div className="md:col-span-8 space-y-6">
          
          {/* Hexadecimal field */}
          <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center">
                <Hash className="w-3.5 h-3.5 mr-0.5 text-indigo-500" /> {batch2Design.hexCode || "Hex Code"}
              </label>
              <button
                onClick={handleCopyHex}
                disabled={!!hexError}
                className="flex items-center space-x-1 px-2.5 py-1 text-[11px] font-bold text-slate-650 bg-white hover:bg-slate-100 disabled:opacity-50 border border-slate-200 rounded-lg active:scale-95 transition-all cursor-pointer"
              >
                {copiedHex ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                <span>{copiedHex ? (batch2Design.copied || "Copied") : (batch2Design.copyHex || "Copy Hex")}</span>
              </button>
            </div>
            
            <input
              type="text"
              value={hexInput}
              onChange={(e) => handleHexChange(e.target.value)}
              className="w-full px-4 py-2.5 font-mono text-sm border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              placeholder="e.g., #6366F1"
            />
            {hexError && <span className="block text-[11px] font-bold text-rose-500 mt-1">{hexError}</span>}
          </div>

          {/* RGB numeric inputs */}
          <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center">
                <Sliders className="w-3.5 h-3.5 mr-1 text-indigo-500" /> {batch2Design.rgbParameters || "RGB Parameters"}
              </label>
              <button
                onClick={handleCopyRgb}
                disabled={!!rgbError}
                className="flex items-center space-x-1 px-2.5 py-1 text-[11px] font-bold text-slate-650 bg-white hover:bg-slate-100 disabled:opacity-50 border border-slate-200 rounded-lg active:scale-95 transition-all cursor-pointer"
              >
                {copiedRgb ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                <span>{copiedRgb ? (batch2Design.copied || "Copied") : (batch2Design.copyRgb || "Copy RGB")}</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {/* R channel */}
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 block uppercase">{batch2Design.red || "Red (0-255)"}</span>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={rInput}
                  onChange={(e) => handleRgbChange("r", e.target.value)}
                  className="w-full px-3 py-2 font-mono text-sm text-center border border-slate-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              {/* G channel */}
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 block uppercase">{batch2Design.green || "Green (0-255)"}</span>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={gInput}
                  onChange={(e) => handleRgbChange("g", e.target.value)}
                  className="w-full px-3 py-2 font-mono text-sm text-center border border-slate-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              {/* B channel */}
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 block uppercase">{batch2Design.blue || "Blue (0-255)"}</span>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={bInput}
                  onChange={(e) => handleRgbChange("b", e.target.value)}
                  className="w-full px-3 py-2 font-mono text-sm text-center border border-slate-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>
            {rgbError && <span className="block text-[11px] font-bold text-rose-500 mt-1.5">{rgbError}</span>}
          </div>

        </div>
      </div>
    </div>
  );
}

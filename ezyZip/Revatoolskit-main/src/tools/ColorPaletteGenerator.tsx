import React, { useState, useEffect } from "react";
import { Copy, Plus, RefreshCw, Upload, Image as ImageIcon, Sparkles, Check } from "lucide-react";
import { useI18n } from "../i18n";

// Convert HEX color to HSL
const hexToHsl = (hex: string): { h: number; s: number; l: number } => {
  let r = parseInt(hex.substring(1, 3), 16) / 255;
  let g = parseInt(hex.substring(3, 5), 16) / 255;
  let b = parseInt(hex.substring(5, 7), 16) / 255;

  let max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    let d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
};

// Convert HSL back to HEX
const hslToHex = (h: number, s: number, l: number): string => {
  s /= 100;
  l /= 100;
  let c = (1 - Math.abs(2 * l - 1)) * s;
  let x = c * (1 - Math.abs((h / 60) % 2 - 1));
  let m = l - c / 2;
  let r = 0, g = 0, b = 0;

  if (0 <= h && h < 60) { r = c; g = x; b = 0; }
  else if (60 <= h && h < 120) { r = x; g = c; b = 0; }
  else if (120 <= h && h < 180) { r = 0; g = c; b = x; }
  else if (180 <= h && h < 240) { r = 0; g = x; b = c; }
  else if (240 <= h && h < 300) { r = x; g = 0; b = c; }
  else if (300 <= h && h < 360) { r = c; g = 0; b = x; }

  const convertToInt = (val: number) => {
    const hex = Math.round((val + m) * 255).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };
  return `#${convertToInt(r)}${convertToInt(g)}${convertToInt(b)}`;
};

export default function ColorPaletteGenerator() {
  const { ws } = useI18n();
  const [baseColor, setBaseColor] = useState<string>("#4f46e5");
  const [harmony, setHarmony] = useState<string>("analogous"); // "analogous", "monochromatic", "complementary", "triadic", "tetradic"
  const [palette, setPalette] = useState<string[]>([]);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  
  // Image extraction state
  const [imagePreview, setImagePreview] = useState<string>("");
  const [isExtracting, setIsExtracting] = useState<boolean>(false);

  const generateHarmonyPalette = React.useCallback((hex: string, rule: string) => {
    const { h, s, l } = hexToHsl(hex);
    let colors: string[] = [];

    switch (rule) {
      case "monochromatic":
        colors = [
          hslToHex(h, s, Math.min(95, Math.max(10, l + 30))),
          hslToHex(h, s, Math.min(90, Math.max(10, l + 15))),
          hex,
          hslToHex(h, Math.max(10, s - 10), Math.min(80, Math.max(10, l - 15))),
          hslToHex(h, Math.max(10, s - 20), Math.min(70, Math.max(10, l - 30))),
        ];
        break;
      case "analogous":
        colors = [
          hslToHex((h + 330) % 360, s, l),
          hslToHex((h + 345) % 360, s, l),
          hex,
          hslToHex((h + 15) % 360, s, l),
          hslToHex((h + 30) % 360, s, l),
        ];
        break;
      case "complementary":
        colors = [
          hslToHex(h, s, Math.min(90, l + 20)),
          hex,
          hslToHex((h + 180) % 360, s, l),
          hslToHex((h + 180) % 360, s, Math.max(10, l - 20)),
          hslToHex((h + 180) % 360, Math.max(10, s - 20), l),
        ];
        break;
      case "triadic":
        colors = [
          hex,
          hslToHex((h + 120) % 360, s, l),
          hslToHex((h + 120) % 360, s, Math.min(90, l + 15)),
          hslToHex((h + 240) % 360, s, l),
          hslToHex((h + 240) % 360, s, Math.max(10, l - 15)),
        ];
        break;
      case "tetradic":
        colors = [
          hex,
          hslToHex((h + 90) % 360, s, l),
          hslToHex((h + 180) % 360, s, l),
          hslToHex((h + 270) % 360, s, l),
          hslToHex(h, Math.max(10, s - 30), Math.min(90, l + 20)),
        ];
        break;
      default:
        colors = [hex];
    }
    setPalette(colors);
  }, []);

  useEffect(() => {
    // Only generate when target hex formatting complies
    if (/^#[0-9A-F]{6}$/i.test(baseColor)) {
      generateHarmonyPalette(baseColor, harmony);
    }
  }, [baseColor, harmony, generateHarmonyPalette]);

  const handleRandomize = React.useCallback(() => {
    const randomHex = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    setBaseColor(randomHex);
  }, []);

  const handleCopy = React.useCallback((hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => {
      setCopiedColor(null);
    }, 1500);
  }, []);

  // Extract palette colors from image uploads
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.type.startsWith("image/")) return;

      setIsExtracting(true);
      const url = URL.createObjectURL(file);
      setImagePreview(url);

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = 100;
        canvas.height = 100;
        ctx.drawImage(img, 0, 0, 100, 100);

        const imgData = ctx.getImageData(0, 0, 100, 100).data;
        const colorCounts: { [key: string]: number } = {};

        // Sample pixels throughout
        for (let i = 0; i < imgData.length; i += 16) {
          const r = imgData[i];
          const g = imgData[i+1];
          const b = imgData[i+2];
          const a = imgData[i+3];

          if (a > 120) {
            const hex = "#" + [r, g, b].map(x => {
              const h = x.toString(16);
              return h.length === 1 ? "0" + h : h;
            }).join("");
            colorCounts[hex] = (colorCounts[hex] || 0) + 1;
          }
        }

        // Sort descending
        const sortedColors = Object.entries(colorCounts)
          .sort((a, b) => b[1] - a[1])
          .map(entry => entry[0])
          .slice(0, 5);

        if (sortedColors.length > 0) {
          setBaseColor(sortedColors[0]);
          setPalette(sortedColors);
        }
        setIsExtracting(false);
      };
      img.src = url;
    }
  };

  const cssVariablesString = `:root {\n` + palette.map((color, idx) => `  --color-palette-${idx + 1}: ${color};`).join("\n") + `\n}`;
  const jsonExportString = JSON.stringify(palette, null, 2);

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="palette-generator-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side Controls column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
            
            {/* Pick Base color */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{ws.baseColor}</label>
              <div className="flex gap-2">
                <div className="relative w-12 h-10 rounded-lg overflow-hidden border border-gray-200">
                  <input
                    type="color"
                    value={baseColor}
                    onChange={(e) => setBaseColor(e.target.value)}
                    className="absolute inset-x-0 inset-y-0 w-full h-full p-0 border-none cursor-pointer scale-150"
                  />
                </div>
                <input
                  type="text"
                  maxLength={7}
                  value={baseColor}
                  onChange={(e) => setBaseColor(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm uppercase font-mono tracking-wider text-gray-700 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="button"
                  onClick={handleRandomize}
                  className="p-2 border border-indigo-500 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  title={ws.randomize}
                >
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Harmony models options dropdown */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{ws.harmony}</label>
              <div className="space-y-1.5">
                {[
                  { name: ws.analogous, key: "analogous", desc: ws.analogousDesc },
                  { name: ws.monochromatic, key: "monochromatic", desc: ws.monochromaticDesc },
                  { name: ws.complementary, key: "complementary", desc: ws.complementaryDesc },
                  { name: ws.triadic, key: "triadic", desc: ws.triadicDesc },
                  { name: ws.tetradic, key: "tetradic", desc: ws.tetradicDesc },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setHarmony(item.key)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col justify-center ${
                      harmony === item.key
                        ? "bg-indigo-50 border-indigo-500 text-indigo-900"
                        : "border-gray-150 text-gray-600 hover:bg-gray-50 bg-white"
                    }`}
                  >
                    <span className="text-sm font-bold">{item.name}</span>
                    <span className="text-[10px] opacity-75 mt-0.5">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Image extract module */}
            <div className="border-t border-gray-100 pt-5">
              <span className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-1">
                <ImageIcon className="w-4 h-4 text-indigo-500" /> {ws.extractFromImage}
              </span>

              <label className="w-full flex flex-col items-center justify-center border border-dashed border-gray-200 hover:border-indigo-400 bg-gray-50 h-[100px] rounded-xl cursor-pointer transition-colors p-2 text-center">
                <Upload className="w-5 h-5 text-gray-400 mb-1" />
                <span className="text-xs font-semibold text-gray-600">{ws.uploadImage}</span>
                <span className="text-[10px] text-gray-400 mt-0.5">{ws.dragFileNotice}</span>
                <input
                  type="file"
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </label>

              {imagePreview && (
                <div className="mt-3 flex items-center gap-3 bg-gray-150 p-2 rounded-xl border border-gray-200">
                  <img src={imagePreview} className="w-10 h-10 object-cover rounded-lg" alt={ws.swatchSource} />
                  <div className="text-[10px]">
                    <p className="font-bold text-gray-700">{ws.paletteOutput}</p>
                    <p className="text-gray-500">{isExtracting ? ws.processing : ws.decodedSuccess}</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Right Palette Display grids column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between min-h-[460px]">
            
            {/* Visual Swatches Grid */}
            <div>
              <div className="flex justify-between items-center mb-6 border-b border-gray-50 pb-3">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-1">
                  <Sparkles className="w-5 h-5 text-indigo-500" /> {ws.paletteOutput}
                </h3>
                <span className="text-xs text-gray-400">{ws.clickToCopyHex}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 h-[250px]">
                {palette.map((hex, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleCopy(hex)}
                    className="relative group rounded-xl overflow-hidden shadow-sm flex flex-col justify-end p-4 text-left transition-all hover:scale-[1.02] border border-gray-100/50 cursor-pointer h-full"
                    style={{ backgroundColor: hex }}
                  >
                    {/* Dark gradient shadow inside swatch to ensure legibility of light text */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-none" />

                    <div className="relative z-10 text-white flex justify-between items-end w-full">
                      <div className="space-y-0.5">
                        <span className="text-[10px] opacity-75 font-semibold">{ws.tonal} {idx + 1}</span>
                        <code className="block text-sm font-bold tracking-wider font-mono">{hex.toUpperCase()}</code>
                      </div>
                      <div className="bg-white/15 backdrop-blur-md p-1.5 rounded-lg group-hover:scale-110 transition-transform">
                        {copiedColor === hex ? (
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-white" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Export options */}
            <div className="mt-8 border-t border-gray-50 pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">{ws.cssHexVariables}</span>
                <pre className="text-[10px] font-mono bg-gray-50 p-3 rounded-xl border border-gray-100 text-gray-600 max-h-[100px] overflow-y-auto">
                  {cssVariablesString}
                </pre>
              </div>
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">{ws.jsonFormatArray}</span>
                <pre className="text-[10px] font-mono bg-gray-50 p-3 rounded-xl border border-gray-100 text-gray-600 max-h-[100px] overflow-y-auto">
                  {jsonExportString}
                </pre>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

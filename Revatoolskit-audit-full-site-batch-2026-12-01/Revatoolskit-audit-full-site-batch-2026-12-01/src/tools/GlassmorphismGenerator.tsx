import React, { useState } from "react";
import { Copy, Check, Eye, Sliders, RefreshCw, Palette, Sparkles, Code } from "lucide-react";
import { useI18n } from "../i18n";

export default function GlassmorphismGenerator() {
  const { batch2Design, batch9, batch12, batch15 } = useI18n();
  // Config state
  const [blur, setBlur] = useState<number>(12);
  const [opacity, setOpacity] = useState<number>(0.25);
  const [bgColor, setBgColor] = useState<string>("#ffffff");
  const [saturation, setSaturation] = useState<number>(125);
  const [borderRadius, setBorderRadius] = useState<number>(20);
  const [borderWidth, setBorderWidth] = useState<number>(1);
  const [borderOpacity, setBorderOpacity] = useState<number>(0.15);
  const [borderColor, setBorderColor] = useState<string>("#ffffff");
  const [shadowStrength, setShadowStrength] = useState<number>(10);
  const [bgPattern, setBgPattern] = useState<"colorful-bubbles" | "sunset-gradient" | "mesh-grid">("colorful-bubbles");

  // Code Copy State
  const [copiedCSS, setCopiedCSS] = useState<boolean>(false);
  const [copiedTailwind, setCopiedTailwind] = useState<boolean>(false);

  // Helper to convert hex to rgba
  const hexToRgba = (hex: string, alpha: number) => {
    let c;
    if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
      c = hex.substring(1).split("");
      if (c.length === 3) {
        c = [c[0], c[0], c[1], c[1], c[2], c[2]];
      }
      c = "0x" + c.join("");
      return `rgba(${[(c >> 16) & 255, (c >> 8) & 255, c & 255].join(", ")}, ${alpha})`;
    }
    return `rgba(255, 255, 255, ${alpha})`;
  };

  const getCSSRules = () => {
    const bgRgba = hexToRgba(bgColor, opacity);
    const borderRgba = hexToRgba(borderColor, borderOpacity);
    return `background: ${bgRgba};
backdrop-filter: blur(${blur}px) saturate(${saturation}%);
-webkit-backdrop-filter: blur(${blur}px) saturate(${saturation}%);
border-radius: ${borderRadius}px;
border: ${borderWidth}px solid ${borderRgba};
box-shadow: 0 8px 32px 0 rgba(0, 0, 0, ${shadowStrength / 100});`;
  };

  const getTailwindClasses = () => {
    // Generates an approximate tailwind configuration
    return `<!-- Tailwind approximation (requires custom config or arbitrary values) -->
<div className="bg-[${bgColor}]/${Math.round(opacity * 100)} backdrop-blur-[${blur}px] backdrop-saturate-[${saturation}%] border border-[${borderColor}]/${Math.round(borderOpacity * 100)} rounded-[${borderRadius}px] shadow-lg"></div>`;
  };

  const handleCopyCSS = () => {
    navigator.clipboard.writeText(getCSSRules());
    setCopiedCSS(true);
    setTimeout(() => setCopiedCSS(false), 2000);
  };

  const handleCopyTailwind = () => {
    navigator.clipboard.writeText(getTailwindClasses());
    setCopiedTailwind(true);
    setTimeout(() => setCopiedTailwind(false), 2000);
  };

  const handleRandomize = () => {
    setBlur(Math.floor(Math.random() * 30) + 5);
    setOpacity(parseFloat((Math.random() * 0.4 + 0.1).toFixed(2)));
    setSaturation(Math.floor(Math.random() * 150) + 100);
    setBorderRadius(Math.floor(Math.random() * 30) + 10);
    setBorderOpacity(parseFloat((Math.random() * 0.3 + 0.1).toFixed(2)));
    setShadowStrength(Math.floor(Math.random() * 20) + 5);
  };

  // Preview styling variables
  const glassBg = hexToRgba(bgColor, opacity);
  const glassBorder = hexToRgba(borderColor, borderOpacity);

  const glassStyle: React.CSSProperties = {
    background: glassBg,
    backdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
    WebkitBackdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
    borderRadius: `${borderRadius}px`,
    border: `${borderWidth}px solid ${glassBorder}`,
    boxShadow: `0 8px 32px 0 rgba(0, 0, 0, ${shadowStrength / 100})`,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="glassmorphism-generator-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Settings Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">{batch9.glassControls}</span>
              <button 
                onClick={handleRandomize}
                className="inline-flex items-center gap-1.5 text-xs text-amber-600 hover:text-amber-700 font-bold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{batch9.glassRandomize}</span>
              </button>
            </div>

            <div className="space-y-4">
              {/* Blur Control */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{batch2Design.glassBlur || "Backdrop Blur"}</span>
                  <span className="text-amber-600 font-mono">{blur}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  value={blur}
                  onChange={(e) => setBlur(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Opacity Control */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{batch2Design.glassOpacity || "Glass Opacity"}</span>
                  <span className="text-amber-600 font-mono">{Math.round(opacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={opacity * 100}
                  onChange={(e) => setOpacity(parseFloat((parseInt(e.target.value) / 100).toFixed(2)))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Glass Color Control */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{batch2Design.glassBgColor || "Glass Base Color"}</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-10 h-10 border border-slate-200 rounded-lg cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 text-sm uppercase text-slate-800 font-mono font-medium focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{batch2Design.borderColor || "Border Color"}</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={borderColor}
                      onChange={(e) => setBorderColor(e.target.value)}
                      className="w-10 h-10 border border-slate-200 rounded-lg cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      value={borderColor}
                      onChange={(e) => setBorderColor(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 text-sm uppercase text-slate-800 font-mono font-medium focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Backdrop Saturation */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{batch2Design.glassSaturation || "Saturation Contrast"}</span>
                  <span className="text-amber-600 font-mono">{saturation}%</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="300"
                  value={saturation}
                  onChange={(e) => setSaturation(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Rounded Corners (Border Radius) */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{batch9.glassBorderRadius}</span>
                  <span className="text-amber-600 font-mono">{borderRadius}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={borderRadius}
                  onChange={(e) => setBorderRadius(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Border Attributes */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{batch9.glassBorderWidth}</span>
                    <span className="text-amber-600 font-mono">{borderWidth}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    value={borderWidth}
                    onChange={(e) => setBorderWidth(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{batch9.glassBorderOpacity}</span>
                    <span className="text-amber-600 font-mono">{Math.round(borderOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={borderOpacity * 100}
                    onChange={(e) => setBorderOpacity(parseFloat((parseInt(e.target.value) / 100).toFixed(2)))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </div>

              {/* Box Shadow Strength */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{batch9.glassShadowDensity}</span>
                  <span className="text-amber-600 font-mono">{shadowStrength}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={shadowStrength}
                  onChange={(e) => setShadowStrength(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Background Theme Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{batch9.glassBackgroundScene}</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setBgPattern("colorful-bubbles")}
                    className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all ${
                      bgPattern === "colorful-bubbles" ? "bg-amber-50 text-amber-700 border-amber-300 shadow-sm" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {batch12.bubblePattern}
                  </button>
                  <button
                    onClick={() => setBgPattern("sunset-gradient")}
                    className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all ${
                      bgPattern === "sunset-gradient" ? "bg-amber-50 text-amber-700 border-amber-300 shadow-sm" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {batch12.sunsetGlow}
                  </button>
                  <button
                    onClick={() => setBgPattern("mesh-grid")}
                    className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all ${
                      bgPattern === "mesh-grid" ? "bg-amber-50 text-amber-700 border-amber-300 shadow-sm" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {batch12.techMeshGrid}
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Live Canvas Preview Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900 border border-slate-950 rounded-2xl relative overflow-hidden min-h-[380px] flex items-center justify-center p-6 shadow-md shadow-slate-950/20">
            {/* Visual background layers */}
            {bgPattern === "colorful-bubbles" && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-10 left-12 w-32 h-32 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 blur-sm animate-pulse" />
                <div className="absolute bottom-12 right-12 w-48 h-48 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 blur-sm animate-bounce" style={{ animationDuration: "8s" }} />
                <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 blur-sm" />
                <div className="absolute top-1/3 right-1/4 w-36 h-36 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-500 to-teal-500 blur-sm" />
              </div>
            )}

            {bgPattern === "sunset-gradient" && (
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-indigo-900 via-rose-700 to-amber-500" />
            )}

            {bgPattern === "mesh-grid" && (
              <div className="absolute inset-0 pointer-events-none bg-slate-950 flex flex-col justify-between p-4" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(245, 158, 11, 0.2) 1px, transparent 0)`,
                backgroundSize: `24px 24px`
              }}>
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/40 via-transparent to-amber-950/30" />
                <div className="w-24 h-24 bg-amber-500 rounded-full blur-2xl opacity-40 absolute top-10 right-10" />
                <div className="w-36 h-36 bg-blue-500 rounded-full blur-3xl opacity-30 absolute bottom-10 left-10" />
              </div>
            )}

            {/* Simulated Floating Glass Card */}
            <div style={glassStyle} className="relative z-10 max-w-sm w-full p-8 text-white transition-all transform hover:scale-[1.02] duration-300">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h3 className="font-bold text-lg tracking-tight font-sans text-white">{batch15.glassmorphismHeading}</h3>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-amber-200">{batch9.glassInteractivePreview}</p>
                </div>
              </div>
              
              <p className="text-sm text-slate-100 font-medium leading-relaxed mb-6">
                Backdrop filters create transparent layered panels mimicking clean frosted glass surfaces. Tweak the opacity, saturation, and blur to fit your website theme.
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-mono text-slate-300">
                <span>Blur: {blur}px</span>
                <span>Opacity: {Math.round(opacity * 100)}%</span>
              </div>
            </div>
          </div>

          {/* Code outputs */}
          <div className="space-y-4">
            {/* CSS Selector */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch2Design.copyGlassCss || "Modern CSS rules"}</span>
                <button
                  onClick={handleCopyCSS}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  {copiedCSS ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{batch9.curlCopied || "Copied!"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{batch2Design.copyGlassCss || "Copy CSS Code"}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-950 rounded-xl p-4 border border-slate-900">
                <pre className="font-mono text-xs text-teal-300 leading-relaxed whitespace-pre-wrap">{getCSSRules()}</pre>
              </div>
            </div>

            {/* Tailwind Selector */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch12.tailwindUtilityEquivalent}</span>
                <button
                  onClick={handleCopyTailwind}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  {copiedTailwind ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{batch9.curlCopied || "Copied HTML!"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{batch9.glassCopyTailwind}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-950 rounded-xl p-4 border border-slate-900">
                <pre className="font-mono text-xs text-amber-200 leading-relaxed whitespace-pre-wrap">{getTailwindClasses()}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

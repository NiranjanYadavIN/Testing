import React, { useState } from "react";
import { Plus, Trash2, Copy, Check, RefreshCw, Palette, Eye, Layout, Type, Sparkles } from "lucide-react";
import { useI18n } from "../i18n";

interface ColorStop {
  id: number;
  color: string;
  position: number; // 0 to 100
}

export default function CssGradientGenerator() {
  const { ws } = useI18n();
  // Config state
  const [gradientType, setGradientType] = useState<"linear" | "radial" | "conic">("linear");
  const [angle, setAngle] = useState<number>(135);
  const [colorStops, setColorStops] = useState<ColorStop[]>([
    { id: 1, color: "#f59e0b", position: 0 },
    { id: 2, color: "#ec4899", position: 50 },
    { id: 3, color: "#3b82f6", position: 100 },
  ]);

  // Selected stop index for modifier values
  const [selectedStopId, setSelectedStopId] = useState<number>(1);

  // Preview options state
  const [previewMode, setPreviewMode] = useState<"canvas" | "text" | "card">("canvas");

  // Copies
  const [copiedCSS, setCopiedCSS] = useState<boolean>(false);
  const [copiedTailwind, setCopiedTailwind] = useState<boolean>(false);
  const [copiedSVG, setCopiedSVG] = useState<boolean>(false);

  // Preset Palettes
  const presets = [
    { name: ws.presetSunsetOrange || "Sunset Orange", type: "linear", angle: 135, stops: [{ id: 1, color: "#f59e0b", position: 0 }, { id: 2, color: "#ef4444", position: 100 }] },
    { name: ws.presetCosmicLavender || "Cosmic Lavender", type: "linear", angle: 90, stops: [{ id: 1, color: "#8b5cf6", position: 0 }, { id: 2, color: "#ec4899", position: 50 }, { id: 3, color: "#3b82f6", position: 100 }] },
    { name: ws.presetOceanBreeze || "Ocean Breeze", type: "linear", angle: 180, stops: [{ id: 1, color: "#06b6d4", position: 0 }, { id: 2, color: "#3b82f6", position: 100 }] },
    { name: ws.presetNeonLime || "Neon Lime", type: "linear", angle: 45, stops: [{ id: 1, color: "#10b981", position: 0 }, { id: 2, color: "#eab308", position: 100 }] },
    { name: ws.presetMidnightShadow || "Midnight Shadow", type: "linear", angle: 220, stops: [{ id: 1, color: "#0f172a", position: 0 }, { id: 2, color: "#1e1b4b", position: 50 }, { id: 3, color: "#311042", position: 100 }] },
  ];

  const handleApplyPreset = (preset: typeof presets[0]) => {
    setGradientType(preset.type as any);
    setAngle(preset.angle);
    setColorStops(preset.stops.map(s => ({ ...s })));
    setSelectedStopId(preset.stops[0].id);
  };

  const handleAddStop = () => {
    const nextId = colorStops.length > 0 ? Math.max(...colorStops.map(s => s.id)) + 1 : 1;
    // Calculate a default position between existing max
    const sortedProps = [...colorStops].sort((a, b) => a.position - b.position);
    let newPos = 50;
    if (sortedProps.length >= 2) {
      newPos = Math.round((sortedProps[sortedProps.length - 1].position + sortedProps[sortedProps.length - 2].position) / 2);
    } else if (sortedProps.length === 1) {
      newPos = Math.min(100, sortedProps[0].position + 20);
    }
    
    const randomHex = `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`;
    const newStop = { id: nextId, color: randomHex, position: newPos };
    const nextStops = [...colorStops, newStop].sort((a, b) => a.position - b.position);
    setColorStops(nextStops);
    setSelectedStopId(newStop.id);
  };

  const handleRemoveStop = (id: number) => {
    if (colorStops.length <= 2) return; // Cannot have less than 2 stops
    const nextStops = colorStops.filter(s => s.id !== id);
    setColorStops(nextStops);
    if (selectedStopId === id) {
      setSelectedStopId(nextStops[0].id);
    }
  };

  const handleUpdateStop = (key: "color" | "position", value: any) => {
    setColorStops(
      colorStops.map(s => {
        if (s.id === selectedStopId) {
          return { ...s, [key]: value };
        }
        return s;
      }).sort((a, b) => a.position - b.position)
    );
  };

  // Compile the gradient string
  const compileGradientString = () => {
    const sortedStops = [...colorStops].sort((a, b) => a.position - b.position);
    const stopsStr = sortedStops.map(s => `${s.color} ${s.position}%`).join(", ");

    if (gradientType === "radial") {
      return `radial-gradient(circle, ${stopsStr})`;
    }
    if (gradientType === "conic") {
      return `conic-gradient(from ${angle}deg, ${stopsStr})`;
    }
    return `linear-gradient(${angle}deg, ${stopsStr})`;
  };

  const getCSSRule = () => {
    return `background: ${colorStops[0].color}; /* Fallback color */\nbackground: ${compileGradientString()};`;
  };

  const getTailwindClasses = () => {
    // Generates the customized CSS in custom arbitrary value formatting
    return `<!-- Dynamic CSS inline dynamic configuration template -->\n<div className="bg-[${compileGradientString()}]"></div>`;
  };

  const getSVGCode = () => {
    const sorted = [...colorStops].sort((a, b) => a.position - b.position);
    if (gradientType === "radial") {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
      ${sorted.map(s => `<stop offset="${s.position}%" style="stop-color:${s.color};stop-opacity:1" />`).join("\n      ")}
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad1)" />
</svg>`;
    }
    
    // Linear coordinates based on angle
    const rad = (angle * Math.PI) / 180;
    const x1 = Math.round(50 - Math.cos(rad) * 50);
    const y1 = Math.round(50 + Math.sin(rad) * 50);
    const x2 = Math.round(50 + Math.cos(rad) * 50);
    const y2 = Math.round(50 - Math.sin(rad) * 50);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <linearGradient id="grad1" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">
      ${sorted.map(s => `<stop offset="${s.position}%" style="stop-color:${s.color};stop-opacity:1" />`).join("\n      ")}
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad1)" />
</svg>`;
  };

  const handleCopyCSS = () => {
    navigator.clipboard.writeText(getCSSRule());
    setCopiedCSS(true);
    setTimeout(() => setCopiedCSS(false), 2000);
  };

  const handleCopyTailwind = () => {
    navigator.clipboard.writeText(getTailwindClasses());
    setCopiedTailwind(true);
    setTimeout(() => setCopiedTailwind(false), 2000);
  };

  const handleCopySVG = () => {
    navigator.clipboard.writeText(getSVGCode());
    setCopiedSVG(true);
    setTimeout(() => setCopiedSVG(false), 2000);
  };

  const selectedStop = colorStops.find(s => s.id === selectedStopId);

  const gradientBackground = compileGradientString();

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="css-gradient-generator-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left config Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">{ws.options}</span>

            {/* Presets Grid */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{ws.presets}</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {presets.map((preset) => {
                  const presetGrad = preset.type === "linear" 
                    ? `linear-gradient(${preset.angle}deg, ${preset.stops.map(s => `${s.color} ${s.position}%`).join(", ")})`
                    : `radial-gradient(circle, ${preset.stops.map(s => `${s.color} ${s.position}%`).join(", ")})`;
                  return (
                    <button
                      key={preset.name}
                      onClick={() => handleApplyPreset(preset)}
                      className="border border-slate-200/80 rounded-xl p-1.5 flex items-center gap-2 cursor-pointer transition-all hover:border-amber-300"
                    >
                      <div className="w-6 h-6 rounded-md shadow-sm border border-black/5" style={{ background: presetGrad }} />
                      <span className="text-[10px] text-slate-650 font-bold truncate text-left">{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              {/* Type selector */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{ws.gradientType}</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "linear", label: ws.linear },
                    { id: "radial", label: ws.radial },
                    { id: "conic", label: ws.conic }
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setGradientType(t.id as any)}
                      className={`py-2 text-xs font-bold rounded-xl border text-center transition-all ${
                        gradientType === t.id ? "bg-amber-50 text-amber-700 border-amber-300 shadow-sm" : "bg-slate-50 text-slate-505 text-slate-500 border-slate-200"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Angle Wheel input (linear and conic only) */}
              {gradientType !== "radial" && (
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{ws.angle}</span>
                    <span className="text-amber-600 font-mono">{angle}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={angle}
                    onChange={(e) => setAngle(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              )}

              {/* Stops slider visual picker overview */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{ws.colorStops}</label>
                <div className="relative h-6 bg-slate-150 rounded-lg shadow-inner mb-4 flex items-center bg-slate-200">
                  {/* Visual gradient Representation background */}
                  <div className="absolute inset-x-2 h-2 rounded" style={{
                    background: `linear-gradient(90deg, ${[...colorStops].sort((a,b)=>a.position-b.position).map(s=>`${s.color} ${s.position}%`).join(", ")})`
                  }} />
                  {/* Positional knobs */}
                  {colorStops.map((stop) => (
                    <button
                      key={stop.id}
                      onClick={() => setSelectedStopId(stop.id)}
                      className={`absolute w-4 h-4 rounded-full border-2 transform -translate-x-1/2 cursor-pointer shadow transition-all ${
                        selectedStopId === stop.id ? "border-amber-500 bg-white scale-125 z-10" : "border-slate-400 bg-slate-100"
                      }`}
                      style={{
                        left: `calc(8px + (100% - 16px) * (${stop.position} / 100))`,
                        backgroundColor: stop.color
                      }}
                    />
                  ))}
                </div>
                <button
                  onClick={handleAddStop}
                  className="w-full inline-flex items-center justify-center gap-1.5 border border-dashed border-amber-300 bg-amber-50 rounded-xl py-2 text-xs font-bold text-amber-700 hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{ws.addStop}</span>
                </button>
              </div>

              {/* Active editing stop properties */}
              {selectedStop && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{ws.options}</span>
                    <button
                      onClick={() => handleRemoveStop(selectedStop.id)}
                      disabled={colorStops.length <= 2}
                      className="text-[10px] text-red-500 font-bold hover:underline uppercase tracking-wide cursor-pointer disabled:opacity-40"
                    >
                      {ws.removeStop}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{ws.color1}</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={selectedStop.color}
                          onChange={(e) => handleUpdateStop("color", e.target.value)}
                          className="w-8 h-8 border border-slate-200 rounded-lg cursor-pointer p-0.5"
                        />
                        <input
                          type="text"
                          value={selectedStop.color}
                          onChange={(e) => handleUpdateStop("color", e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2 text-xs uppercase text-slate-800 font-mono focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                        <span>{ws.colorStop}</span>
                        <span className="text-amber-600 font-mono">{selectedStop.position}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={selectedStop.position}
                        onChange={(e) => handleUpdateStop("position", parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                      />
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Live Preview canvas right column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Action Tabs for preview mode */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200" id="preview-tabs">
            <button
              onClick={() => setPreviewMode("canvas")}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all ${
                previewMode === "canvas" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {ws.canvasView}
            </button>
            <button
              onClick={() => setPreviewMode("text")}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all ${
                previewMode === "text" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {ws.textTypography}
            </button>
            <button
              onClick={() => setPreviewMode("card")}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all ${
                previewMode === "card" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {ws.interactiveDemo}
            </button>
          </div>

          {/* Core Visual Preview Canvas frame */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 min-h-[340px] flex flex-col justify-center shadow-sm relative">
            {previewMode === "canvas" && (
              <div 
                style={{ background: gradientBackground }} 
                className="w-full h-[260px] rounded-2xl shadow-inner border border-slate-100 flex items-center justify-center text-white text-xs uppercase font-mono tracking-widest font-bold"
              >
                {gradientType} {ws.gradientStyle || "style"}
              </div>
            )}

            {previewMode === "text" && (
              <div className="text-center p-8">
                <h2 
                  style={{ 
                    background: gradientBackground, 
                    WebkitBackgroundClip: "text", 
                    WebkitTextFillColor: "transparent" 
                  }} 
                  className="text-6xl font-extrabold tracking-tight font-sans bg-clip-text leading-tight mb-2 select-none"
                >
                  {ws.gradientTextTitle || "Gradient Core Studio"}
                </h2>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-widest font-mono">
                  {ws.gradientTextMask || "Calculated Viewport Text mask"}
                </p>
              </div>
            )}

            {previewMode === "card" && (
              <div className="max-w-md w-full mx-auto border border-slate-200 rounded-2xl overflow-hidden shadow">
                <div style={{ background: gradientBackground }} className="h-32 w-full relative" />
                <div className="p-5 bg-white space-y-2">
                  <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">{ws.landingBanner || "Landing page component banner"}</span>
                  <h4 className="font-bold text-slate-800 text-lg leading-tight">{ws.responsiveGradientsTitle || "Responsive Gradients Template"}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {ws.responsiveGradientsDesc || "Instantly pair custom color stops and compile standard raw browser background codes offline."}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Copyable code snippets tabs */}
          <div className="space-y-4">
            {/* CSS parameters card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{ws.cssOutput}</span>
                <button
                  onClick={handleCopyCSS}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  {copiedCSS ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{ws.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{ws.copyCSS}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-950 rounded-xl p-4 border border-slate-900">
                <pre className="font-mono text-xs text-teal-300 leading-relaxed whitespace-pre-wrap">{getCSSRule()}</pre>
              </div>
            </div>

            {/* SVG raw gradients output */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{ws.svgGradients || "SVG vector gradients"}</span>
                <button
                  onClick={handleCopySVG}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  {copiedSVG ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{ws.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{ws.copySVG}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-950 rounded-xl p-4 border border-slate-900 max-h-52 overflow-y-auto">
                <pre className="font-mono text-xs text-amber-200 leading-relaxed " style={{ whiteSpace: "pre-wrap" }}>{getSVGCode()}</pre>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

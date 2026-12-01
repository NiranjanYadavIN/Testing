import React, { useState } from "react";
import { Copy, Check, Eye, Sliders, RefreshCw, Palette, Sparkles, VolumeX, Lightbulb } from "lucide-react";
import { useI18n } from "../i18n";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

export default function NeumorphismGenerator() {
  const { batch2Design, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  // Config state
  const [color, setColor] = useState<string>("#e0e0e0");
  const [size, setSize] = useState<number>(150);
  const [radius, setRadius] = useState<number>(30);
  const [distance, setDistance] = useState<number>(20);
  const [blur, setBlur] = useState<number>(40);
  const [intensity, setIntensity] = useState<number>(0.15);
  const [shape, setShape] = useState<"flat" | "concave" | "convex" | "pressed">("flat");
  const [lightSource, setLightSource] = useState<"top-left" | "top-right" | "bottom-left" | "bottom-right">("top-left");

  // Interactive UI component states inside preview
  const [isButtonPressed, setIsButtonPressed] = useState<boolean>(false);
  const [isSwitchActive, setIsSwitchActive] = useState<boolean>(false);

  // Copy state
  const [copiedCSS, setCopiedCSS] = useState<boolean>(false);

  // Calculates light and dark shadow properties from background hex color
  // Simple hex converter to calculate shades
  const getShades = (hexColor: string, factor: number) => {
    let c = hexColor.replace("#", "");
    let r = parseInt(c.substring(0, 2), 16);
    let g = parseInt(c.substring(2, 4), 16);
    let b = parseInt(c.substring(4, 6), 16);

    const transform = (val: number, isDark: boolean) => {
      let percent = intensity * 100 * factor;
      if (isDark) {
        return Math.max(0, Math.min(255, Math.round(val - (val * (percent / 100)))));
      } else {
        return Math.max(0, Math.min(255, Math.round(val + ((255 - val) * (percent / 100)))));
      }
    };

    const darkR = transform(r, true);
    const darkG = transform(g, true);
    const darkB = transform(b, true);

    const lightR = transform(r, false);
    const lightG = transform(g, false);
    const lightB = transform(b, false);

    const toHex = (num: number) => {
      const h = num.toString(16);
      return h.length === 1 ? "0" + h : h;
    };

    return {
      darkColor: `#${toHex(darkR)}${toHex(darkG)}${toHex(darkB)}`,
      lightColor: `#${toHex(lightR)}${toHex(lightG)}${toHex(lightB)}`,
    };
  };

  const getShadows = () => {
    const { darkColor, lightColor } = getShades(color, 1.25);
    const dist = distance;
    const blr = blur;

    let xLight = -dist;
    let yLight = -dist;
    let xDark = dist;
    let yDark = dist;

    if (lightSource === "top-right") {
      xLight = dist;
      yLight = -dist;
      xDark = -dist;
      yDark = dist;
    } else if (lightSource === "bottom-left") {
      xLight = -dist;
      yLight = dist;
      xDark = dist;
      yDark = -dist;
    } else if (lightSource === "bottom-right") {
      xLight = dist;
      yLight = dist;
      xDark = -dist;
      yDark = -dist;
    }

    if (shape === "pressed") {
      return `box-shadow: inset ${xDark}px ${yDark}px ${blr}px ${darkColor}, 
            inset ${xLight}px ${yLight}px ${blr}px ${lightColor};`;
    }

    return `box-shadow: ${xDark}px ${yDark}px ${blr}px ${darkColor}, 
            ${xLight}px ${yLight}px ${blr}px ${lightColor};`;
  };

  const getBackgroundGradient = (elementShape: typeof shape) => {
    const { darkColor, lightColor } = getShades(color, 0.4);
    if (elementShape === "concave") {
      if (lightSource === "top-left") return `linear-gradient(145deg, ${darkColor}, ${lightColor})`;
      if (lightSource === "top-right") return `linear-gradient(225deg, ${darkColor}, ${lightColor})`;
      if (lightSource === "bottom-left") return `linear-gradient(45deg, ${darkColor}, ${lightColor})`;
      return `linear-gradient(135deg, ${darkColor}, ${lightColor})`;
    }
    if (elementShape === "convex") {
      if (lightSource === "top-left") return `linear-gradient(145deg, ${lightColor}, ${darkColor})`;
      if (lightSource === "top-right") return `linear-gradient(225deg, ${lightColor}, ${darkColor})`;
      if (lightSource === "bottom-left") return `linear-gradient(45deg, ${lightColor}, ${darkColor})`;
      return `linear-gradient(135deg, ${lightColor}, ${darkColor})`;
    }
    return color;
  };

  const getCSSRules = () => {
    const radiusCSS = `border-radius: ${radius}px;`;
    const bgCSS = `background: ${getBackgroundGradient(shape)};`;
    const shadowCSS = getShadows();
    return `${radiusCSS}\n${bgCSS}\n${shadowCSS}`;
  };

  const handleCopyCSS = () => {
    navigator.clipboard.writeText(getCSSRules());
    setCopiedCSS(true);
    setTimeout(() => setCopiedCSS(false), 2000);
  };

  // Preset themes
  const applyPreset = (bgPreset: string) => {
    setColor(bgPreset);
    if (bgPreset === "#1e293b" || bgPreset === "#0f172a" || bgPreset === "#111827") {
      setIntensity(0.25);
    } else {
      setIntensity(0.15);
    }
  };

  // Helper to generate styles dynamically
  const generateInlineStyle = (customShape: typeof shape, customDistance = distance, customBlur = blur) => {
    const { darkColor, lightColor } = getShades(color, 1.25);
    let xLight = -customDistance;
    let yLight = -customDistance;
    let xDark = customDistance;
    let yDark = customDistance;

    if (lightSource === "top-right") {
      xLight = customDistance;
      yLight = -customDistance;
      xDark = -customDistance;
      yDark = customDistance;
    } else if (lightSource === "bottom-left") {
      xLight = -customDistance;
      yLight = customDistance;
      xDark = customDistance;
      yDark = -customDistance;
    } else if (lightSource === "bottom-right") {
      xLight = customDistance;
      yLight = customDistance;
      xDark = -customDistance;
      yDark = -customDistance;
    }

    const shadowStr = customShape === "pressed" 
      ? `inset ${xDark}px ${yDark}px ${customBlur}px ${darkColor}, inset ${xLight}px ${yLight}px ${customBlur}px ${lightColor}`
      : `${xDark}px ${yDark}px ${customBlur}px ${darkColor}, ${xLight}px ${yLight}px ${customBlur}px ${lightColor}`;

    return {
      backgroundColor: color,
      background: getBackgroundGradient(customShape),
      borderRadius: `${radius}px`,
      boxShadow: shadowStr,
    };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="neumorphism-generator-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Control Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
              {et.neumorphicFormulator || "Neumorphic Formulator"}
            </span>

            {/* Quick Presets */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                {et.bgColorPresets || "Background Color Presets"}
              </label>
              <div className="flex gap-2 flex-wrap">
                {[
                  { label: et.softGray || "Soft Gray", val: "#e0e0e0" },
                  { label: et.coolBlue || "Cool Blue", val: "#e2e8f0" },
                  { label: et.warmClay || "Warm Clay", val: "#f5f5f4" },
                  { label: et.slateNight || "Slate Night", val: "#1e293b" },
                  { label: et.softCream || "Soft Cream", val: "#fafaf9" },
                ].map((item) => (
                  <button
                    key={item.val}
                    onClick={() => applyPreset(item.val)}
                    style={{ backgroundColor: item.val }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                      color.toLowerCase() === item.val.toLowerCase() 
                        ? "border-amber-500 text-amber-900" 
                        : "border-slate-200 text-slate-600"
                    } shadow-inner`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {/* Color picker */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{batch2Design.baseColor || "Custom Hex Color"}</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-10 h-10 border border-slate-200 rounded-lg cursor-pointer p-0.5"
                  />
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 text-sm uppercase text-slate-800 font-mono font-medium focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Angle Direction */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{batch2Design.lightSource || "Light Shadow Origin"}</label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: "top-left", label: et.topLeft || "Top Left" },
                    { id: "top-right", label: et.topRight || "Top Right" },
                    { id: "bottom-left", label: et.bottomLeft || "Bottom-L" },
                    { id: "bottom-right", label: et.bottomRight || "Bottom-R" },
                  ].map((dir) => (
                    <button
                      key={dir.id}
                      onClick={() => setLightSource(dir.id as any)}
                      className={`py-2 px-1 text-[10px] font-bold rounded-xl border text-center transition-all ${
                        lightSource === dir.id ? "bg-amber-50 text-amber-700 border-amber-300 shadow-sm" : "bg-slate-50 text-slate-500 border-slate-200"
                      }`}
                    >
                      {dir.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Surface Shape */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{batch2Design.surfaceShape || "Model Surface Shape"}</label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: "flat", label: et.shapeFlat || "Flat" },
                    { id: "concave", label: et.shapeConcave || "Concave" },
                    { id: "convex", label: et.shapeConvex || "Convex" },
                    { id: "pressed", label: et.shapePressed || "Pressed" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setShape(s.id as any)}
                      className={`py-2 px-1 text-xs font-bold rounded-xl border text-center capitalize transition-all ${
                        shape === s.id ? "bg-amber-50 text-amber-700 border-amber-300 shadow-sm" : "bg-slate-50 text-slate-500 border-slate-200"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Distance Slider */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{batch2Design.shadowDistance || "Relative Distance"}</span>
                  <span className="text-amber-600 font-mono">{distance}px</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="45"
                  value={distance}
                  onChange={(e) => setDistance(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Blur Slider */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{batch2Design.shadowBlur || "Softness Blur"}</span>
                  <span className="text-amber-600 font-mono">{blur}px</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  value={blur}
                  onChange={(e) => setBlur(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Contrast/Intensity Slider */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{batch2Design.shadowIntensity || "Shadow Intensity"}</span>
                  <span className="text-amber-600 font-mono">{Math.round(intensity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="40"
                  value={intensity * 100}
                  onChange={(e) => setIntensity(parseFloat((parseInt(e.target.value) / 100).toFixed(2)))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Border Radius */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{batch2Design.surfaceRadius || "Rounded Edge Radius"}</span>
                  <span className="text-amber-600 font-mono">{radius}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="80"
                  value={radius}
                  onChange={(e) => setRadius(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

            </div>
          </div>
        </div>

        {/* Right Preview Canvas & Code */}
        <div className="lg:col-span-7 space-y-6">
          {/* Ambient Neumorphic UI Sandbox Canvas */}
          <div 
            style={{ backgroundColor: color }} 
            className="border border-slate-200/40 rounded-2xl p-12 min-h-[380px] flex flex-col justify-center items-center shadow-sm relative transition-colors duration-300"
            id="neumorphic-sandbox"
          >
            {/* Dark & light color helper indicators */}
            <span className="absolute top-4 left-4 text-[10px] font-mono opacity-50 tracking-wide" style={{ color: getShades(color, 1).darkColor }}>
              {et.platformLight || "Platform Light:"} {lightSource.toUpperCase()}
            </span>

            {/* Core Molded Element Block */}
            <div className="flex flex-col md:flex-row items-center gap-12 z-10 w-full justify-around">
              {/* Primary Active Card Model */}
              <div 
                style={generateInlineStyle(shape)}
                className="w-48 h-48 flex flex-col items-center justify-center p-6 transition-all duration-300 text-center"
              >
                <Lightbulb className="w-8 h-8 mb-3 text-amber-500 animate-pulse" />
                <h4 className="font-bold text-sm tracking-tight text-slate-700" style={{ color: getShades(color, 2).darkColor }}>
                  {et.neumorphicCard || "Neumorphic Card"}
                </h4>
                <p className="text-[10px] uppercase font-bold tracking-wide mt-1 text-slate-500">
                  {shape} mode
                </p>
              </div>

              {/* Interactive side controls nested to demonstrate realistic Pressed states */}
              <div className="flex flex-col gap-6 items-center">
                {/* Stateful Raised Button */}
                <button
                  onMouseDown={() => setIsButtonPressed(true)}
                  onMouseUp={() => setIsButtonPressed(false)}
                  onMouseLeave={() => setIsButtonPressed(false)}
                  style={generateInlineStyle(isButtonPressed ? "pressed" : "flat", Math.min(distance, 10), Math.min(blur, 20))}
                  className="px-6 py-3.5 text-xs font-extrabold tracking-wider uppercase transition-all duration-150 cursor-pointer text-slate-700 select-none active:scale-95"
                  id="neumorphism-demo-btn"
                >
                  {isButtonPressed ? (et.clicked || "Clicked !") : (et.pressMe || "Press Me")}
                </button>

                {/* Stateful Toggle switch */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600">{et.stateToggle || "State Toggle"}</span>
                  <button
                    onClick={() => setIsSwitchActive(!isSwitchActive)}
                    style={generateInlineStyle(isSwitchActive ? "pressed" : "flat", 6, 12)}
                    className="w-14 h-8 rounded-full p-1 transition-all duration-300 flex items-center cursor-pointer"
                  >
                    <div 
                      className={`w-6 h-6 rounded-full transition-all duration-300 ${isSwitchActive ? "bg-amber-500" : "bg-slate-400"}`}
                      style={{
                        transform: isSwitchActive ? 'translateX(24px)' : 'translateX(0px)',
                        boxShadow: isSwitchActive ? '0 0 10px rgba(245,158,11,0.5)' : 'none'
                      }}
                    />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Rendered CSS Rules */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch2Design.copyNeumorphCss || "Generated Shadow Formulas"}</span>
              <button
                onClick={handleCopyCSS}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                {copiedCSS ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    <span>{et.stylesCopied || "Styles Copied!"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{batch2Design.copyNeumorphCss || "Copy CSS styling"}</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-slate-950 rounded-xl p-4 border border-slate-900">
              <pre className="font-mono text-xs text-teal-300 leading-relaxed whitespace-pre-wrap">{getCSSRules()}</pre>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

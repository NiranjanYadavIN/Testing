import React, { useState } from "react";
import { 
  Copy, 
  Check, 
  RefreshCw, 
  Paintbrush, 
  Sliders
} from "lucide-react";
import { useI18n } from "../i18n";

export default function GradientGenerator() {
  const { ws } = useI18n();
  const [type, setType] = useState<"linear" | "radial">("linear");
  const [angle, setAngle] = useState<number>(135);
  const [color1, setColor1] = useState<string>("#6366f1");
  const [stop1, setStop1] = useState<number>(0);
  const [color2, setColor2] = useState<string>("#ec4899");
  const [stop2, setStop2] = useState<number>(100);
  const [copied, setCopied] = useState(false);

  // Computed gradient style
  const getGradientCSS = () => {
    if (type === "linear") {
      return `linear-gradient(${angle}deg, ${color1} ${stop1}%, ${color2} ${stop2}%)`;
    } else {
      return `radial-gradient(circle, ${color1} ${stop1}%, ${color2} ${stop2}%)`;
    }
  };

  const handleCopy = () => {
    const css = `background: ${color1}; /* Fallback */\nbackground: ${getGradientCSS()};`;
    navigator.clipboard.writeText(css).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const randomize = () => {
    const letters = "0123456789ABCDEF";
    const getRandomColor = () => {
      let color = "#";
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    };
    setColor1(getRandomColor());
    setColor2(getRandomColor());
    setAngle(Math.floor(Math.random() * 360));
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="gradient-generator-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-6">
        {/* Dynamic Live Preview viewport (Left 5-columns) */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-slate-200 rounded-2xl overflow-hidden p-4 bg-slate-50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-700 tracking-tight flex items-center">
              <Paintbrush className="w-3.5 h-3.5 mr-1 text-slate-500" /> {ws.livePreview}
            </span>
            <button
              onClick={randomize}
              className="flex items-center space-x-1 px-2.5 py-1 text-[11px] font-bold text-slate-600 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg active:scale-95 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 text-indigo-500" />
              <span>{ws.randomize}</span>
            </button>
          </div>

          {/* Actual Gradient Live Box */}
          <div 
            className="w-full h-64 rounded-xl shadow-inner border border-slate-200/50 transition-all duration-300" 
            style={{ backgroundImage: getGradientCSS() }}
          />

          <div className="mt-4 flex flex-col space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">{ws.cssOutput}:</span>
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1.5 px-3 py-1 bg-amber-500 hover:bg-amber-600 rounded-lg text-slate-950 font-bold text-xs active:scale-95 transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? ws.copied : ws.copy}</span>
              </button>
            </div>
            
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 overflow-x-auto">
              <code className="text-indigo-400 font-mono text-[11px] leading-relaxed block whitespace-pre">
                {`background: ${color1}; /* Fallback */\nbackground: ${getGradientCSS()};`}
              </code>
            </div>
          </div>
        </div>

        {/* Configuration settings (Right 7-columns) */}
        <div className="lg:col-span-7 bg-slate-50 border border-slate-200/70 rounded-2xl p-5 md:p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center mb-1">
              <Sliders className="w-3.5 h-3.5 mr-1" /> {ws.settings}
            </h3>

            {/* Selector block */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setType("linear")}
                className={`py-2 px-3 rounded-lg font-bold text-xs transition-all border cursor-pointer ${
                  type === "linear"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {ws.linear}
              </button>
              <button
                onClick={() => setType("radial")}
                className={`py-2 px-3 rounded-lg font-bold text-xs transition-all border cursor-pointer ${
                  type === "radial"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {ws.radial}
              </button>
            </div>

            {/* Linear angle dial */}
            {type === "linear" && (
              <div className="space-y-1.5 pt-3 border-t border-slate-200/50">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-700">{ws.angle}:</label>
                  <span className="text-xs font-mono font-bold text-indigo-600">{angle}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
            )}

            {/* Dynamic Stop Color 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-4 border-t border-slate-200/50">
              <div className="sm:col-span-4 flex items-center space-x-2">
                <div className="w-8 h-8 rounded border border-slate-300 overflow-hidden relative shadow-sm cursor-pointer hover:scale-105 active:scale-95 transition-all shrink-0">
                  <input
                    type="color"
                    value={color1}
                    onChange={(e) => setColor1(e.target.value)}
                    className="absolute inset-0 w-12 h-12 -translate-x-2 -translate-y-2 cursor-pointer border-0 p-0"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-700">{ws.color1}</span>
                  <span className="text-[10px] font-mono font-medium text-slate-400">{color1.toUpperCase()}</span>
                </div>
              </div>

              <div className="sm:col-span-8 flex flex-col space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-600 px-1">
                  <span>{ws.colorStop}:</span>
                  <span className="font-mono text-indigo-600">{stop1}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={stop1}
                  onChange={(e) => setStop1(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Dynamic Stop Color 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-4 border-t border-slate-200/50">
              <div className="sm:col-span-4 flex items-center space-x-2">
                <div className="w-8 h-8 rounded border border-slate-300 overflow-hidden relative shadow-sm cursor-pointer hover:scale-105 active:scale-95 transition-all shrink-0">
                  <input
                    type="color"
                    value={color2}
                    onChange={(e) => setColor2(e.target.value)}
                    className="absolute inset-0 w-12 h-12 -translate-x-2 -translate-y-2 cursor-pointer border-0 p-0"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-700">{ws.color2}</span>
                  <span className="text-[10px] font-mono font-medium text-slate-400">{color2.toUpperCase()}</span>
                </div>
              </div>

              <div className="sm:col-span-8 flex flex-col space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-600 px-1">
                  <span>{ws.colorStop}:</span>
                  <span className="font-mono text-indigo-600">{stop2}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={stop2}
                  onChange={(e) => setStop2(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

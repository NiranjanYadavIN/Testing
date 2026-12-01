"use client";

import React, { useState } from "react";
import { 
  Scissors, 
  Copy, 
  Check, 
  RotateCcw, 
  Eye, 
  Code2, 
  Sparkles, 
  Download, 
  Layers,
  Palette
} from "lucide-react";
import { useI18n } from "../i18n";

interface Preset {
  id: string;
  name: string;
  type: "polygon" | "circle" | "ellipse" | "inset";
  clipPath: string;
  points?: { x: number; y: number }[];
}

const PRESETS: Preset[] = [
  {
    id: "triangle",
    name: "Triangle",
    type: "polygon",
    clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
    points: [{ x: 50, y: 0 }, { x: 0, y: 100 }, { x: 100, y: 100 }]
  },
  {
    id: "trapezoid",
    name: "Trapezoid",
    type: "polygon",
    clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
    points: [{ x: 20, y: 0 }, { x: 80, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }]
  },
  {
    id: "parallelogram",
    name: "Parallelogram",
    type: "polygon",
    clipPath: "polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)",
    points: [{ x: 25, y: 0 }, { x: 100, y: 0 }, { x: 75, y: 100 }, { x: 0, y: 100 }]
  },
  {
    id: "rhombus",
    name: "Rhombus (Diamond)",
    type: "polygon",
    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    points: [{ x: 50, y: 0 }, { x: 100, y: 50 }, { x: 50, y: 100 }, { x: 0, y: 50 }]
  },
  {
    id: "pentagon",
    name: "Pentagon",
    type: "polygon",
    clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
    points: [{ x: 50, y: 0 }, { x: 100, y: 38 }, { x: 82, y: 100 }, { x: 18, y: 100 }, { x: 0, y: 38 }]
  },
  {
    id: "hexagon",
    name: "Hexagon",
    type: "polygon",
    clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
    points: [{ x: 25, y: 0 }, { x: 75, y: 0 }, { x: 100, y: 50 }, { x: 75, y: 100 }, { x: 25, y: 100 }, { x: 0, y: 50 }]
  },
  {
    id: "octagon",
    name: "Octagon",
    type: "polygon",
    clipPath: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
    points: [
      { x: 30, y: 0 }, { x: 70, y: 0 }, { x: 100, y: 30 }, { x: 100, y: 70 },
      { x: 70, y: 100 }, { x: 30, y: 100 }, { x: 0, y: 70 }, { x: 0, y: 30 }
    ]
  },
  {
    id: "star",
    name: "5-Point Star",
    type: "polygon",
    clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
    points: [
      { x: 50, y: 0 }, { x: 61, y: 35 }, { x: 98, y: 35 }, { x: 68, y: 57 }, { x: 79, y: 91 },
      { x: 50, y: 70 }, { x: 21, y: 91 }, { x: 32, y: 57 }, { x: 2, y: 35 }, { x: 39, y: 35 }
    ]
  },
  {
    id: "chevron-right",
    name: "Chevron Right",
    type: "polygon",
    clipPath: "polygon(75% 0%, 100% 50%, 75% 100%, 0% 100%, 25% 50%, 0% 0%)",
    points: [{ x: 75, y: 0 }, { x: 100, y: 50 }, { x: 75, y: 100 }, { x: 0, y: 100 }, { x: 25, y: 50 }, { x: 0, y: 0 }]
  },
  {
    id: "badge",
    name: "Banner Ribbon",
    type: "polygon",
    clipPath: "polygon(100% 0%, 85% 50%, 100% 100%, 0% 100%, 15% 50%, 0% 0%)",
    points: [{ x: 100, y: 0 }, { x: 85, y: 50 }, { x: 100, y: 100 }, { x: 0, y: 100 }, { x: 15, y: 50 }, { x: 0, y: 0 }]
  },
  {
    id: "circle",
    name: "Circle",
    type: "circle",
    clipPath: "circle(50% at 50% 50%)"
  },
  {
    id: "ellipse",
    name: "Ellipse",
    type: "ellipse",
    clipPath: "ellipse(40% 50% at 50% 50%)"
  },
  {
    id: "inset-card",
    name: "Inset Rounded",
    type: "inset",
    clipPath: "inset(5% 10% 5% 10% round 16px)"
  }
];

export default function CssClipPathGenerator() {
  const { batch2Design } = useI18n();
  const [selectedPreset, setSelectedPreset] = useState<string>("hexagon");
  const [customPath, setCustomPath] = useState<string>(
    "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)"
  );
  const [points, setPoints] = useState<{ x: number; y: number }[]>([
    { x: 25, y: 0 }, { x: 75, y: 0 }, { x: 100, y: 50 }, { x: 75, y: 100 }, { x: 25, y: 100 }, { x: 0, y: 50 }
  ]);
  const [bgType, setBgType] = useState<"gradient" | "image" | "color">("gradient");
  const [gradientColor1, setGradientColor1] = useState("#6366f1");
  const [gradientColor2, setGradientColor2] = useState("#ec4899");
  const [copied, setCopied] = useState<boolean>(false);

  const applyPreset = (preset: Preset) => {
    setSelectedPreset(preset.id);
    setCustomPath(preset.clipPath);
    if (preset.points) {
      setPoints([...preset.points]);
    }
  };

  const updatePoint = (index: number, axis: "x" | "y", val: number) => {
    const updated = [...points];
    updated[index] = { ...updated[index], [axis]: Math.max(0, Math.min(100, val)) };
    setPoints(updated);

    const polygonStr = `polygon(${updated.map(p => `${p.x}% ${p.y}%`).join(", ")})`;
    setCustomPath(polygonStr);
    setSelectedPreset("custom");
  };

  const addPoint = () => {
    const newPoint = { x: 50, y: 50 };
    const updated = [...points, newPoint];
    setPoints(updated);
    const polygonStr = `polygon(${updated.map(p => `${p.x}% ${p.y}%`).join(", ")})`;
    setCustomPath(polygonStr);
    setSelectedPreset("custom");
  };

  const removePoint = (index: number) => {
    if (points.length <= 3) return;
    const updated = points.filter((_, i) => i !== index);
    setPoints(updated);
    const polygonStr = `polygon(${updated.map(p => `${p.x}% ${p.y}%`).join(", ")})`;
    setCustomPath(polygonStr);
    setSelectedPreset("custom");
  };

  const copyCss = () => {
    const cssText = `clip-path: ${customPath};\n-webkit-clip-path: ${customPath};`;
    navigator.clipboard.writeText(cssText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50">
            <Scissors className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              CSS Clip-Path Generator
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Create complex polygon, circle, ellipse, and banner clip paths with live visual previews and instant CSS output.
            </p>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Presets & Controls */}
        <div className="lg:col-span-5 space-y-6">
          {/* Preset Shapes */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              {batch2Design.shapePresets || "Shape Presets"}
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => applyPreset(preset)}
                  className={`p-2.5 text-xs font-medium rounded-xl border transition-all flex flex-col items-center gap-2 ${
                    selectedPreset === preset.id
                      ? "bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-semibold shadow-xs"
                      : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                >
                  <div
                    className="w-7 h-7 bg-indigo-500/80 rounded-xs"
                    style={{ clipPath: preset.clipPath }}
                  />
                  <span className="truncate w-full text-center">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Polygon Point Adjusters */}
          {selectedPreset !== "circle" && selectedPreset !== "ellipse" && selectedPreset !== "inset-card" && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-500" />
                  {batch2Design.polygonPoints || "Polygon Points"} ({points.length})
                </h2>
                <button
                  onClick={addPoint}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
                >
                  {batch2Design.addPoint || "+ Add Point"}
                </button>
              </div>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center gap-3 text-xs"
                  >
                    <span className="font-semibold text-slate-500 w-5">#{idx + 1}</span>
                    <div className="flex-1 grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-1">
                        <span className="text-slate-400">X:</span>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={pt.x}
                          onChange={(e) => updatePoint(idx, "x", Number(e.target.value))}
                          className="w-full px-2 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
                        />
                        <span className="text-slate-400">%</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-slate-400">Y:</span>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={pt.y}
                          onChange={(e) => updatePoint(idx, "y", Number(e.target.value))}
                          className="w-full px-2 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
                        />
                        <span className="text-slate-400">%</span>
                      </div>
                    </div>
                    {points.length > 3 && (
                      <button
                        onClick={() => removePoint(idx)}
                        className="text-rose-500 hover:text-rose-600 p-1 font-bold"
                        title={batch2Design.removePoint || "Delete point"}
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Background Customizer */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Palette className="w-4 h-4 text-indigo-500" />
              Preview Fill Styling
            </h2>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setBgType("gradient")}
                className={`py-1.5 text-xs font-medium rounded-lg border ${
                  bgType === "gradient"
                    ? "bg-indigo-50 border-indigo-400 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                }`}
              >
                Gradient
              </button>
              <button
                onClick={() => setBgType("image")}
                className={`py-1.5 text-xs font-medium rounded-lg border ${
                  bgType === "image"
                    ? "bg-indigo-50 border-indigo-400 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                }`}
              >
                Photo
              </button>
              <button
                onClick={() => setBgType("color")}
                className={`py-1.5 text-xs font-medium rounded-lg border ${
                  bgType === "color"
                    ? "bg-indigo-50 border-indigo-400 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                }`}
              >
                Solid
              </button>
            </div>

            {bgType === "gradient" && (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="text-xs text-slate-500 block mb-1">Color 1</label>
                  <input
                    type="color"
                    value={gradientColor1}
                    onChange={(e) => setGradientColor1(e.target.value)}
                    className="w-full h-8 rounded-lg cursor-pointer border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 block mb-1">Color 2</label>
                  <input
                    type="color"
                    value={gradientColor2}
                    onChange={(e) => setGradientColor2(e.target.value)}
                    className="w-full h-8 rounded-lg cursor-pointer border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Interactive Canvas & Output */}
        <div className="lg:col-span-7 space-y-6">
          {/* Canvas */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Eye className="w-4 h-4 text-indigo-500" />
                Live Stage Preview
              </h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                300 × 300 px
              </span>
            </div>

            <div className="relative w-full aspect-square max-w-[360px] mx-auto rounded-2xl bg-slate-100 dark:bg-slate-950/60 p-6 flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-700">
              <div
                className="w-full h-full rounded-xs shadow-lg transition-all duration-300"
                style={{
                  clipPath: customPath,
                  background:
                    bgType === "gradient"
                      ? `linear-gradient(135deg, ${gradientColor1}, ${gradientColor2})`
                      : bgType === "image"
                      ? "url('https://picsum.photos/seed/shape/600/600') center/cover"
                      : gradientColor1
                }}
              />
            </div>
          </div>

          {/* Generated Code Output */}
          <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {batch2Design.copyClipPathCss || "CSS Output"}
                </span>
              </div>
              <button
                onClick={copyCss}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied!" : (batch2Design.copyClipPathCss || "Copy CSS")}
              </button>
            </div>

            <pre className="p-3 bg-slate-950 rounded-xl text-xs font-mono text-indigo-300 overflow-x-auto">
{`/* Standard CSS */
clip-path: ${customPath};
-webkit-clip-path: ${customPath};

/* Tailwind Class Example */
[clip-path:${customPath.replace(/\s+/g, "_")}]`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

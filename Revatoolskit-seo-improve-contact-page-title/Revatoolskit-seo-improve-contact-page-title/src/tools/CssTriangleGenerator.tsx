"use client";

import React, { useState } from "react";
import { 
  Play, 
  Copy, 
  Check, 
  RotateCcw, 
  Eye, 
  Code2, 
  Sparkles, 
  Palette,
  Sliders
} from "lucide-react";
import { useI18n } from "../i18n";

type Direction = "top" | "bottom" | "left" | "right" | "top-left" | "top-right" | "bottom-left" | "bottom-right";

export default function CssTriangleGenerator() {
  const { batch2Design } = useI18n();
  const [direction, setDirection] = useState<Direction>("top");
  const [width, setWidth] = useState<number>(60);
  const [height, setHeight] = useState<number>(60);
  const [color, setColor] = useState<string>("#6366f1");
  const [copied, setCopied] = useState<boolean>(false);

  const getTriangleStyles = () => {
    const halfWidth = width / 2;
    const halfHeight = height / 2;

    switch (direction) {
      case "top":
        return {
          width: "0px",
          height: "0px",
          borderLeft: `${halfWidth}px solid transparent`,
          borderRight: `${halfWidth}px solid transparent`,
          borderBottom: `${height}px solid ${color}`,
          borderTop: "none"
        };
      case "bottom":
        return {
          width: "0px",
          height: "0px",
          borderLeft: `${halfWidth}px solid transparent`,
          borderRight: `${halfWidth}px solid transparent`,
          borderTop: `${height}px solid ${color}`,
          borderBottom: "none"
        };
      case "left":
        return {
          width: "0px",
          height: "0px",
          borderTop: `${halfHeight}px solid transparent`,
          borderBottom: `${halfHeight}px solid transparent`,
          borderRight: `${width}px solid ${color}`,
          borderLeft: "none"
        };
      case "right":
        return {
          width: "0px",
          height: "0px",
          borderTop: `${halfHeight}px solid transparent`,
          borderBottom: `${halfHeight}px solid transparent`,
          borderLeft: `${width}px solid ${color}`,
          borderRight: "none"
        };
      case "top-left":
        return {
          width: "0px",
          height: "0px",
          borderTop: `${height}px solid ${color}`,
          borderRight: `${width}px solid transparent`,
          borderBottom: "none",
          borderLeft: "none"
        };
      case "top-right":
        return {
          width: "0px",
          height: "0px",
          borderTop: `${height}px solid ${color}`,
          borderLeft: `${width}px solid transparent`,
          borderBottom: "none",
          borderRight: "none"
        };
      case "bottom-left":
        return {
          width: "0px",
          height: "0px",
          borderBottom: `${height}px solid ${color}`,
          borderRight: `${width}px solid transparent`,
          borderTop: "none",
          borderLeft: "none"
        };
      case "bottom-right":
        return {
          width: "0px",
          height: "0px",
          borderBottom: `${height}px solid ${color}`,
          borderLeft: `${width}px solid transparent`,
          borderTop: "none",
          borderRight: "none"
        };
    }
  };

  const getCssCode = () => {
    const styles = getTriangleStyles();
    return `/* Pure CSS Border Triangle */
.css-triangle {
  width: 0;
  height: 0;
  ${styles.borderTop ? `border-top: ${styles.borderTop};` : ""}
  ${styles.borderBottom ? `border-bottom: ${styles.borderBottom};` : ""}
  ${styles.borderLeft ? `border-left: ${styles.borderLeft};` : ""}
  ${styles.borderRight ? `border-right: ${styles.borderRight};` : ""}
}`.replace(/^\s*[\r\n]/gm, "");
  };

  const copyCss = () => {
    navigator.clipboard.writeText(getCssCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const directions: { id: Direction; label: string; icon: string }[] = [
    { id: "top", label: "Top (Up)", icon: "▲" },
    { id: "bottom", label: "Bottom (Down)", icon: "▼" },
    { id: "left", label: "Left", icon: "◀" },
    { id: "right", label: "Right", icon: "▶" },
    { id: "top-left", label: "Top-Left Corner", icon: "◤" },
    { id: "top-right", label: "Top-Right Corner", icon: "◥" },
    { id: "bottom-left", label: "Bottom-Left Corner", icon: "◣" },
    { id: "bottom-right", label: "Bottom-Right Corner", icon: "◢" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50">
            <Play className="w-6 h-6 rotate-[-90deg]" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              CSS Triangle Generator
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Generate pure zero-DOM CSS border triangles and corner ribbons with custom directions, dimensions, and colors.
            </p>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Controls */}
        <div className="lg:col-span-5 space-y-6">
          {/* Direction Selector */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              {batch2Design.direction || "Direction & Orientation"}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {directions.map((dir) => (
                <button
                  key={dir.id}
                  onClick={() => setDirection(dir.id)}
                  className={`p-2.5 text-xs font-medium rounded-xl border transition-all flex items-center gap-2.5 ${
                    direction === dir.id
                      ? "bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-semibold shadow-xs"
                      : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                >
                  <span className="text-base text-indigo-500">{dir.icon}</span>
                  <span className="truncate">{dir.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size & Dimensions */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-500" />
              Dimensions & Proportions
            </h2>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">{batch2Design.width || "Width"}</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{width}px</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={200}
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">{batch2Design.height || "Height"}</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{height}px</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={200}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>
          </div>

          {/* Color Picker */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Palette className="w-4 h-4 text-indigo-500" />
              {batch2Design.triangleColor || "Triangle Color"}
            </h2>

            <div className="flex items-center gap-3">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-10 h-10 rounded-xl cursor-pointer border border-slate-200 dark:border-slate-700"
              />
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono uppercase text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Right: Live Preview & Code */}
        <div className="lg:col-span-7 space-y-6">
          {/* Visual Preview */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Eye className="w-4 h-4 text-indigo-500" />
                Live Preview
              </h2>
              <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                {width} × {height} px
              </span>
            </div>

            <div className="w-full aspect-square max-w-[360px] mx-auto rounded-2xl bg-slate-50 dark:bg-slate-950/60 p-6 flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-700">
              <div
                className="transition-all duration-200"
                style={getTriangleStyles()}
              />
            </div>
          </div>

          {/* Generated Code Output */}
          <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {batch2Design.copyTriangleCss || "CSS Code"}
                </span>
              </div>
              <button
                onClick={copyCss}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied!" : (batch2Design.copyTriangleCss || "Copy CSS")}
              </button>
            </div>

            <pre className="p-3 bg-slate-950 rounded-xl text-xs font-mono text-indigo-300 overflow-x-auto">
              {getCssCode()}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { Plus, Trash2, Copy, Check, RefreshCw, Layers, Sliders, Eye, EyeOff } from "lucide-react";
import { useI18n } from "../i18n";

interface ShadowLayer {
  id: number;
  active: boolean;
  inset: boolean;
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string; // hex
  opacity: number; // 0 to 1
}

export default function BoxShadowGenerator() {
  const { ws } = useI18n();
  // Layers State
  const [layers, setLayers] = useState<ShadowLayer[]>([
    { id: 1, active: true, inset: false, x: 0, y: 4, blur: 10, spread: -3, color: "#000000", opacity: 0.1 },
    { id: 2, active: true, inset: false, x: 0, y: 12, blur: 30, spread: -8, color: "#000000", opacity: 0.15 }
  ]);

  // Selected layer ID for configuration inputs
  const [selectedLayerId, setSelectedLayerId] = useState<number>(1);

  // Applet Preview preferences
  const [cardColor, setCardColor] = useState<string>("#ffffff");
  const [bgColor, setBgColor] = useState<string>("#f8fafc");
  const [cardRadius, setCardRadius] = useState<number>(16);

  // Buffer state
  const [copiedCSS, setCopiedCSS] = useState<boolean>(false);

  const handleAddLayer = () => {
    const nextId = layers.length > 0 ? Math.max(...layers.map(l => l.id)) + 1 : 1;
    const newLayer: ShadowLayer = {
      id: nextId,
      active: true,
      inset: false,
      x: 0,
      y: nextId * 4,
      blur: nextId * 10,
      spread: 0,
      color: "#000000",
      opacity: 0.1
    };
    setLayers([...layers, newLayer]);
    setSelectedLayerId(newLayer.id);
  };

  const handleRemoveLayer = (id: number) => {
    if (layers.length <= 1) return; // Must have at least one layer
    const nextLayers = layers.filter(l => l.id !== id);
    setLayers(nextLayers);
    if (selectedLayerId === id) {
      setSelectedLayerId(nextLayers[0].id);
    }
  };

  const handleUpdateLayer = (key: keyof ShadowLayer, val: any) => {
    setLayers(
      layers.map(l => {
        if (l.id === selectedLayerId) {
          return { ...l, [key]: val };
        }
        return l;
      })
    );
  };

  const handleToggleActive = (id: number, activeState: boolean) => {
    setLayers(
      layers.map(l => {
        if (l.id === id) {
          return { ...l, active: !activeState };
        }
        return l;
      })
    );
  };

  // Hex to Rgba color converter
  const hexToRgba = (hex: string, alpha: number) => {
    let c = hex.replace("#", "");
    if (c.length === 3) {
      c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    }
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  // Compile CSS rule
  const compileStyleString = () => {
    const activeLayers = layers.filter(l => l.active);
    if (activeLayers.length === 0) return "box-shadow: none;";

    const shadowStrings = activeLayers.map(l => {
      const colorStr = hexToRgba(l.color, l.opacity);
      return `${l.inset ? "inset " : ""}${l.x}px ${l.y}px ${l.blur}px ${l.spread}px ${colorStr}`;
    });

    return `box-shadow: ${shadowStrings.join(",\n            ")};`;
  };

  const handleCopyCSS = () => {
    navigator.clipboard.writeText(compileStyleString());
    setCopiedCSS(true);
    setTimeout(() => setCopiedCSS(false), 2000);
  };

  const handleReset = () => {
    setLayers([
      { id: 1, active: true, inset: false, x: 0, y: 4, blur: 10, spread: -3, color: "#000000", opacity: 0.1 },
      { id: 2, active: true, inset: false, x: 0, y: 12, blur: 30, spread: -8, color: "#000000", opacity: 0.15 }
    ]);
    setSelectedLayerId(1);
    setCardColor("#ffffff");
    setBgColor("#f8fafc");
    setCardRadius(16);
  };

  const selectedLayer = layers.find(l => l.id === selectedLayerId);

  // Inline dynamic styles
  const activeLayers = layers.filter(l => l.active);
  const inlineBoxShadow = activeLayers.map(l => {
    const colorStr = hexToRgba(l.color, l.opacity);
    return `${l.inset ? "inset " : ""}${l.x}px ${l.y}px ${l.blur}px ${l.spread}px ${colorStr}`;
  }).join(", ");

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="box-shadow-generator-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left modifier panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{ws.layersDeck}</span>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 font-bold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{ws.reset}</span>
              </button>
            </div>

            {/* List of layers */}
            <div className="space-y-2">
              {layers.map((layer, idx) => {
                const isSelected = selectedLayerId === layer.id;
                return (
                  <div
                    key={layer.id}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-all ${
                      isSelected ? "border-amber-500 bg-amber-50/40" : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div 
                      className="flex items-center gap-3 cursor-pointer flex-1"
                      onClick={() => setSelectedLayerId(layer.id)}
                    >
                      <Layers className={`w-4 h-4 ${isSelected ? "text-amber-500" : "text-slate-400"}`} />
                      <span className="text-xs font-bold text-slate-700">
                        {ws.shadowType} {idx + 1} {layer.inset ? `(${ws.inset})` : `(${ws.outline})`}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleActive(layer.id, layer.active)}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          layer.active ? "text-slate-600 hover:bg-slate-200" : "text-slate-350 text-slate-300 hover:bg-slate-200"
                        }`}
                      >
                        {layer.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={() => handleRemoveLayer(layer.id)}
                        disabled={layers.length <= 1}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-40 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}

              <button
                onClick={handleAddLayer}
                className="w-full inline-flex items-center justify-center gap-1.5 border border-dashed border-amber-300 bg-amber-50 py-2 rounded-xl text-xs font-bold text-amber-700 hover:bg-amber-100 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{ws.addLayer}</span>
              </button>
            </div>

            {/* Config of active layer */}
            {selectedLayer && (
              <div className="border-t border-slate-100 pt-4 space-y-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">{ws.options}</span>
                
                {/* Type toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase">{ws.shadowType}</span>
                  <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                    <button
                      onClick={() => handleUpdateLayer("inset", false)}
                      className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                        !selectedLayer.inset ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"
                      }`}
                    >
                      {ws.outline}
                    </button>
                    <button
                      onClick={() => handleUpdateLayer("inset", true)}
                      className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                        selectedLayer.inset ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"
                      }`}
                    >
                      {ws.inset}
                    </button>
                  </div>
                </div>

                {/* Horizontal displacement */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{ws.horizontalOffset}</span>
                    <span className="text-amber-600 font-mono">{selectedLayer.x}px</span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={selectedLayer.x}
                    onChange={(e) => handleUpdateLayer("x", parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Vertical displacement */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{ws.verticalOffset}</span>
                    <span className="text-amber-600 font-mono">{selectedLayer.y}px</span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={selectedLayer.y}
                    onChange={(e) => handleUpdateLayer("y", parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Blur strength */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{ws.blurStrength}</span>
                    <span className="text-amber-600 font-mono">{selectedLayer.blur}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={selectedLayer.blur}
                    onChange={(e) => handleUpdateLayer("blur", parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Spread radius */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{ws.spreadRadius}</span>
                    <span className="text-amber-600 font-mono">{selectedLayer.spread}px</span>
                  </div>
                  <input
                    type="range"
                    min="-20"
                    max="30"
                    value={selectedLayer.spread}
                    onChange={(e) => handleUpdateLayer("spread", parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Shadow shades properties */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{ws.shadowColor}</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={selectedLayer.color}
                        onChange={(e) => handleUpdateLayer("color", e.target.value)}
                        className="w-8 h-8 border border-slate-200 rounded-lg cursor-pointer p-0.5"
                      />
                      <input
                        type="text"
                        value={selectedLayer.color}
                        onChange={(e) => handleUpdateLayer("color", e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 text-xs uppercase text-slate-800 font-mono focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1.5">
                      <span>{ws.opacity}</span>
                      <span className="text-amber-600 font-mono">{Math.round(selectedLayer.opacity * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={selectedLayer.opacity * 100}
                      onChange={(e) => handleUpdateLayer("opacity", parseFloat((parseInt(e.target.value) / 100).toFixed(2)))}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* Customise Card parameters */}
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">{ws.settings}</span>
              
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">{ws.cardColor}</label>
                  <input
                    type="color"
                    value={cardColor}
                    onChange={(e) => setCardColor(e.target.value)}
                    className="w-full h-8 border border-slate-200 rounded-lg cursor-pointer p-0.5"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">{ws.bgColor}</label>
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-full h-8 border border-slate-200 rounded-lg cursor-pointer p-0.5"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">{ws.borderRadius}: {cardRadius}px</label>
                  <input
                    type="range"
                    min="0"
                    max="40"
                    value={cardRadius}
                    onChange={(e) => setCardRadius(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded appearance-none cursor-pointer accent-amber-550 mt-2.5"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Live Visual Preview Canvas */}
        <div className="lg:col-span-7 space-y-6">
          <div 
            style={{ backgroundColor: bgColor }} 
            className="rounded-2xl p-12 min-h-[380px] flex flex-col justify-center items-center shadow-inner relative transition-colors duration-300 border border-slate-200/50"
            id="shadow-canvas"
          >
            <span className="absolute top-4 left-4 text-[10px] font-mono text-slate-400 tracking-wide">
              {ws.preview}
            </span>

            {/* Active Shadow Card */}
            <div 
              style={{
                backgroundColor: cardColor,
                borderRadius: `${cardRadius}px`,
                boxShadow: inlineBoxShadow
              }} 
              className="max-w-xs w-full aspect-square flex flex-col justify-center items-center p-8 text-center transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-4 border border-slate-100">
                <Layers className="w-6 h-6 text-slate-400" />
              </div>
              <h4 className="font-extrabold text-slate-800 text-sm tracking-tight leading-snug">{ws.preview}</h4>
              <p className="text-[10px] font-bold text-amber-500 uppercase tracking-wider mt-1">
                {activeLayers.length} {ws.shadowType}
              </p>
              <span className="text-[8px] font-mono text-slate-400 mt-4 leading-relaxed max-w-[180px] mx-auto block">
                {ws.secureIsolationDesc}
              </span>
            </div>
          </div>

          {/* Compiled codes view */}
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

            <div className="bg-slate-950 rounded-xl p-4 border border-slate-900 max-h-56 overflow-y-auto">
              <pre className="font-mono text-xs text-teal-300 leading-relaxed whitespace-pre-wrap">{compileStyleString()}</pre>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

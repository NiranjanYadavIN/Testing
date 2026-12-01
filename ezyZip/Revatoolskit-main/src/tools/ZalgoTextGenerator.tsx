import React, { useState } from "react";
import { Copy, Trash2, Check, RefreshCw } from "lucide-react";
import { useI18n } from "../i18n/context";

// Unicode combining marks lists for Zalgo text compilation
const ZALGO_UP = [
  "\u030d", "\u030e", "\u0304", "\u0305", "\u0306", "\u0307", "\u0308", "\u0309", "\u030a", "\u030b", "\u030c", 
  "\u030f", "\u0311", "\u0312", "\u0313", "\u0314", "\u031a", "\u031b", "\u033d", "\u0340", "\u0341", "\u0342", 
  "\u0343", "\u0344", "\u034a", "\u034b", "\u034c", "\u0350", "\u0351", "\u0352", "\u0357", "\u035b", "\u035d", 
  "\u035e", "\u0360", "\u0361", "\u036a", "\u036b", "\u036c", "\u036d", "\u036e", "\u036f", "\u033e", "\u035c"
];

const ZALGO_MID = [
  "\u0315", "\u0326", "\u0334", "\u0335", "\u0336", "\u0337", "\u0338", "\u0358", "\u0362", "\u0315", "\u0324"
];

const ZALGO_DOWN = [
  "\u0316", "\u0317", "\u0318", "\u0319", "\u031c", "\u031d", "\u031e", "\u031f", "\u0320", "\u0321", "\u0322", 
  "\u0323", "\u0324", "\u0325", "\u0327", "\u0328", "\u0329", "\u032a", "\u032b", "\u032c", "\u032d", "\u032e", 
  "\u032f", "\u0330", "\u0331", "\u0332", "\u0333", "\u033a", "\u033b", "\u033c", "\u0345", "\u0347", "\u0348", 
  "\u0349", "\u034d", "\u034e", "\u0353", "\u0354", "\u0355", "\u0356", "\u0359", "\u035a", "\u035c", "\u035f", 
  "\u0362"
];

export default function ZalgoTextGenerator() {
  const { batch7SocialText: t } = useI18n();
  const [text, setText] = useState<string>("");
  const [intensity, setIntensity] = useState<number>(5); // Range: 1 to 15
  const [glitchUp, setGlitchUp] = useState<boolean>(true);
  const [glitchMid, setGlitchMid] = useState<boolean>(true);
  const [glitchDown, setGlitchDown] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<number>(0);

  // Generate Zalgo text
  const getZalgoResult = () => {
    if (!text) return "";

    let result = "";
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      // Skip whitespace characters from glitch marks to preserve word layouts
      if (/\s/.test(char)) {
        result += char;
        continue;
      }

      result += char;

      if (glitchUp) {
        // Add top glitch marks based on intense value (clamped for browser performance)
        const upCount = Math.min(Math.floor(Math.random() * intensity), 5);
        for (let j = 0; j < upCount; j++) {
          result += ZALGO_UP[Math.floor(Math.random() * ZALGO_UP.length)];
        }
      }

      if (glitchMid) {
        // Add strike glitch marks (clamped for browser performance)
        const midCount = Math.min(Math.floor(Math.random() * (intensity / 2)), 3);
        for (let j = 0; j < midCount; j++) {
          result += ZALGO_MID[Math.floor(Math.random() * ZALGO_MID.length)];
        }
      }

      if (glitchDown) {
        // Add bottom glitch marks (clamped for browser performance)
        const downCount = Math.min(Math.floor(Math.random() * intensity), 5);
        for (let j = 0; j < downCount; j++) {
          result += ZALGO_DOWN[Math.floor(Math.random() * ZALGO_DOWN.length)];
        }
      }
    }

    return result;
  };

  const zalgoResult = React.useMemo(() => {
    return getZalgoResult();
  }, [text, intensity, glitchUp, glitchMid, glitchDown, refreshKey]);

  const handleCopy = () => {
    if (!zalgoResult) return;
    navigator.clipboard.writeText(zalgoResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    setText("HE IS COMING... TO CORRUPT YOUR TEXT ENGINE!");
  };

  const handleClear = () => {
    setText("");
    setIntensity(5);
    setGlitchUp(true);
    setGlitchMid(true);
    setGlitchDown(true);
  };

  const getIntensityLabel = (val: number) => {
    if (val <= 3) return t.zalgoIntensityLow || "Light";
    if (val <= 7) return t.zalgoIntensityMed || "Medium";
    if (val <= 11) return t.zalgoIntensityHigh || "Heavy";
    return t.zalgoIntensityExtreme || "Extreme (Chaos)";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="zalgo-generator-tool">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Option Modifiers */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
              {t.settings || t.options || "Glitch Configuration"}
            </span>

            {/* Intensity Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-650 uppercase">{t.zalgoIntensity || "Glitch Intensity"}</span>
                <span className="font-mono font-bold text-rose-500">
                  {intensity}/15 ({getIntensityLabel(intensity)})
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                id="zalgo-intensity-slider"
              />
              <p className="text-[10px] text-slate-400">
                {t.zalgoDesc || "Increasing chaos packs additional Unicode markings above and below letters."}
              </p>
            </div>

            {/* Toggle directions */}
            <div className="space-y-2.5 pt-1.5">
              <label className="block text-xs font-bold text-slate-500 uppercase">{t.options || "Target Lines"}</label>
              
              <div className="space-y-2 text-xs font-bold text-slate-600">
                {/* Glitch Up */}
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={glitchUp}
                    onChange={(e) => setGlitchUp(e.target.checked)}
                    className="w-4 h-4 text-amber-500 rounded focus:ring-amber-500 cursor-pointer"
                  />
                  <span>{t.zalgoUp || "Glitch Going Up"}</span>
                </label>

                {/* Glitch Mid */}
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={glitchMid}
                    onChange={(e) => setGlitchMid(e.target.checked)}
                    className="w-4 h-4 text-amber-500 rounded focus:ring-amber-500 cursor-pointer"
                  />
                  <span>{t.zalgoMid || "Glitch In Middle"}</span>
                </label>

                {/* Glitch Down */}
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={glitchDown}
                    onChange={(e) => setGlitchDown(e.target.checked)}
                    className="w-4 h-4 text-amber-500 rounded focus:ring-amber-500 cursor-pointer"
                  />
                  <span>{t.zalgoDown || "Glitch Going Down"}</span>
                </label>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={loadSample}
                className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-650 hover:text-slate-800 text-xs font-bold rounded-xl cursor-pointer transition-colors"
                id="btn-sample-zalgo"
              >
                {t.loadSample || "Load Sample"}
              </button>
              {text && (
                <button
                  onClick={handleClear}
                  className="w-full py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 text-xs font-bold rounded-xl cursor-pointer transition-colors inline-flex items-center justify-center gap-1.5"
                  id="btn-clear-zalgo"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.clear || t.reset || "Clear"}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Text Area Input/Output Blocks */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            
            {/* Plain text input */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                  {t.zalgoInputLabel || "Text to Corrupt"}
                </span>
                {text && (
                  <span className="text-[11px] text-slate-400 font-mono">
                    {text.length} {t.characters || "characters"}
                  </span>
                )}
              </div>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t.zalgoInputPlaceholder || "Type your text here..."}
                className="w-full h-28 bg-slate-50/70 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm font-medium leading-relaxed resize-none"
                id="zalgo-input-txt"
              />
            </div>

            {/* Glitched Zalgo text results */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                  {t.zalgoOutputLabel || "Generated Zalgo Text"}
                </span>
                
                <div className="flex items-center gap-2">
                  {text && (
                    <button
                      onClick={() => setRefreshKey((k) => k + 1)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                      title={t.zalgoGenerateNew || "Generate New Variation"}
                      id="btn-refresh-zalgo"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{t.zalgoGenerateNew || "New Variation"}</span>
                    </button>
                  )}
                  <button
                    disabled={!zalgoResult}
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-900 disabled:opacity-45 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                    id="btn-copy-zalgo"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-400" />
                        <span>{t.copied || "Copied!"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.copy || "Copy Zalgo"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Keep nice padding and a comfortable background for glitch overlaps, isolated for GPU paint scaling */}
              <div 
                style={{ contain: "paint" }}
                className="w-full min-h-[140px] bg-slate-950 rounded-xl py-6 px-5 border border-slate-900 text-red-500 font-mono text-base tracking-wide select-all break-all whitespace-pre-wrap overflow-hidden leading-extra-loose"
              >
                {zalgoResult || (
                  <span className="text-slate-600 italic font-sans font-normal tracking-normal text-sm block">
                    {t.zalgoDesc || "Void whispers will corrupt standard characters in this sandbox panel..."}
                  </span>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

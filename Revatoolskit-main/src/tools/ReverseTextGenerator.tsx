import React, { useState } from "react";
import { Copy, Trash2, Check, ArrowRightLeft, FlipHorizontal, Eye } from "lucide-react";
import { useI18n } from "../i18n";

export default function ReverseTextGenerator() {
  const { textSeo } = useI18n();
  const [text, setText] = useState<string>("");
  const [mode, setMode] = useState<"entire" | "words" | "character-words" | "upside-down">("entire");
  const [copied, setCopied] = useState<boolean>(false);

  // Character map for upside down text rotation transformation
  const flipMap: Record<string, string> = {
    a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ", k: "ʞ",
    l: "l", m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "ʌ",
    w: "ʍ", x: "x", y: "ʎ", z: "z",
    A: "∀", B: "ᗺ", C: "Ɔ", D: "◖", E: "Ǝ", F: "Ⅎ", G: "⅁", H: "H", I: "I", J: "ᒋ", K: "ʞ",
    L: "˥", M: "W", N: "N", O: "O", P: "Ԁ", Q: "Ὁ", R: "ᴚ", S: "S", T: "┴", U: "∩", V: "Λ",
    W: "M", X: "X", Y: "⅄", Z: "Z",
    "1": "Ɩ", "2": "ᄅ", "3": "Ɛ", "4": "ㄣ", "5": "ϛ", "6": "9", "7": "ㄥ", "8": "8", "9": "6", "0": "0",
    ".": "˙", ",": "'", "'": ",", "\"": "„", "?": "¿", "!": "¡", "(": ")", ")": "(", "[": "]", "]": "[",
    "{": "}", "}": "{", "<": ">", ">": "<", "&": "⅋", "_": "‾", ";": "؛"
  };

  const getReversedText = () => {
    if (!text) return "";

    switch (mode) {
      case "entire":
        // Reverse absolute entire characters string
        return text.split("").reverse().join("");

      case "words":
        // Reverse words ordering
        return text.split(/\s+/).reverse().join(" ");

      case "character-words":
        // Keep index words same order but reverse individual character spells
        return text
          .split(/(\s+)/)
          .map(part => {
            if (part.trim().length === 0) return part;
            return part.split("").reverse().join("");
          })
          .join("");

      case "upside-down":
        // Map individual characters upside down, reversed end to end
        return text
          .split("")
          .map(char => flipMap[char] || char)
          .reverse()
          .join("");

      default:
        return text;
    }
  };

  const reversedResult = getReversedText();

  const handleCopy = () => {
    if (!reversedResult) return;
    navigator.clipboard.writeText(reversedResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    setText("Hello World! Discover secret text orientations with this tool.");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="reverse-text-generator-tool">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Configurations Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
              {textSeo.reverseOptions}
            </span>

            <div className="space-y-3">
              {[
                { id: "entire", label: textSeo.reverseEntireText, desc: textSeo.reverseEntireText },
                { id: "words", label: textSeo.reverseWordsOnly, desc: textSeo.reverseWordsOnly },
                { id: "character-words", label: textSeo.reverseEachWordLetter, desc: textSeo.reverseEachWordLetter },
                { id: "upside-down", label: textSeo.flipUpsideDown, desc: textSeo.flipUpsideDown }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setMode(opt.id as any)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    mode === opt.id 
                      ? "border-amber-500 bg-amber-50/40 shadow-sm" 
                      : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <span className="block text-xs font-black uppercase text-slate-700 mb-0.5">
                    {opt.label}
                  </span>
                  <span className="block text-[10px] text-slate-500 font-medium">
                    {opt.desc}
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={loadSample}
                className="w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-650 hover:text-slate-800 text-xs font-bold rounded-xl cursor-pointer transition-colors"
                id="btn-load-reverse-sample"
              >
                {textSeo.sampleText}
              </button>
            </div>
          </div>
        </div>

        {/* Input & Output Panels */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            
            {/* Input area */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                {textSeo.inputTextWords}
              </span>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={textSeo.typeOrPastePlaceholder}
                className="w-full h-32 bg-slate-50/50 border border-slate-200 rounded-xl p-3 text-slate-850 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm font-medium leading-relaxed resize-none"
                id="reverse-text-input"
              />
            </div>

            {/* Output preview */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                  {textSeo.reversedOutput}
                </span>
                
                <button
                  disabled={!reversedResult}
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-900 disabled:opacity-45 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  id="btn-copy-reversed"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{textSeo.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{textSeo.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="w-full min-h-[110px] bg-slate-950 rounded-xl p-4 border border-slate-900 text-emerald-400 font-mono text-sm leading-relaxed select-all break-all whitespace-pre-wrap">
                {reversedResult || (
                  <span className="text-slate-500 italic font-sans font-normal">
                    {textSeo.waitingForInput}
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

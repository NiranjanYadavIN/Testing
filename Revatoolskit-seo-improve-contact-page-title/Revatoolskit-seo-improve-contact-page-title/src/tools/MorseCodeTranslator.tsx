import React, { useState } from "react";
import { Copy, Trash2, Check, ArrowRightLeft, Radio, HelpCircle } from "lucide-react";
import { useI18n } from "../i18n/context";

export default function MorseCodeTranslator() {
  const { batch7SocialText: t } = useI18n();
  const [text, setText] = useState<string>("");
  const [direction, setDirection] = useState<"text-to-morse" | "morse-to-text" >("text-to-morse");
  const [copied, setCopied] = useState<boolean>(false);

  // Morse code translation tables
  const charToMorse: Record<string, string> = {
    A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---",
    K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-",
    U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
    "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....", "6": "-....", "7": "--...",
    "8": "---..", "9": "----.", "0": "-----",
    ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.", "!": "-.-.--", "/": "-..-.", "(": "-.--.",
    ")": "-.--.-", "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-", "+": ".-.-.", "-": "-....-",
    "_": "..--.-", '"': ".-..-.", "$": "...-..-", "@": ".--.-."
  };

  const morseToChar: Record<string, string> = Object.fromEntries(
    Object.entries(charToMorse).map(([char, code]) => [code, char])
  );

  const translateTextToMorse = (input: string) => {
    return input
      .toUpperCase()
      .split("")
      .map(char => {
        if (char === " ") return "/";
        return charToMorse[char] || char;
      })
      .join(" ");
  };

  const translateMorseToText = (input: string) => {
    // Splits on "/" for spaces between words
    return input
      .trim()
      .split(/\s+\/\s+|\s*\/\s*/)
      .map(word => {
        return word
          .split(/\s+/)
          .map(symbol => morseToChar[symbol] || symbol)
          .join("");
      })
      .join(" ");
  };

  const getTranslatedResult = () => {
    if (!text) return "";
    if (direction === "text-to-morse") {
      return translateTextToMorse(text);
    } else {
      return translateMorseToText(text);
    }
  };

  const translatedResult = getTranslatedResult();

  const handleCopy = () => {
    if (!translatedResult) return;
    navigator.clipboard.writeText(translatedResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleDirection = () => {
    setDirection(prev => prev === "text-to-morse" ? "morse-to-text" : "text-to-morse");
    setText("");
  };

  const loadSample = () => {
    if (direction === "text-to-morse") {
      setText("SOS Safety First");
    } else {
      setText("... --- ... / ... .- ..-. . - -.--");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="morse-translator-tool">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Interactive Translator */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">
                {t.morseTitle || "Morse Translator Dashboard"}
              </span>

              <div className="flex items-center gap-2">
                {/* Switch Direction Mode */}
                <button
                  onClick={toggleDirection}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
                  id="btn-toggle-morse-direction"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>
                    {direction === "text-to-morse" ? (t.morseDirectionTextToMorse || "Text ➔ Morse") : (t.morseDirectionMorseToText || "Morse ➔ Text")}
                  </span>
                </button>

                <button
                  onClick={loadSample}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-650 hover:text-slate-800 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                >
                  {t.loadSample || "Load Sample"}
                </button>
              </div>
            </div>

            {/* Input area */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-500 uppercase font-mono">
                {direction === "text-to-morse" ? (t.morseInputTextLabel || "Enter Plain Text Words") : (t.morseInputMorseLabel || "Enter Morse Code String (use Spaces & slashes '/')")}
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={direction === "text-to-morse" ? (t.morsePlaceholderText || "Type normal message here...") : (t.morsePlaceholderMorse || "Type morse here (e.g. ... --- ...)...")}
                className={`w-full h-32 bg-slate-50/60 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm leading-relaxed resize-none ${direction === "morse-to-text" ? "font-mono tracking-widest text-base" : "font-sans"}`}
                id="morse-input-area"
              />
            </div>

            {/* Output translated Area */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                  {t.morseOutputLabel || "Translation Output Screen"}
                </span>
                
                <button
                  disabled={!translatedResult}
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-900 disabled:opacity-45 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  id="btn-copy-morse"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{t.copied || "Copied Output!"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.copy || "Copy Translation"}</span>
                    </>
                  )}
                </button>
              </div>

              <div className={`w-full min-h-[110px] bg-slate-950 rounded-xl p-4 border border-slate-900 text-amber-400 text-sm leading-relaxed select-all break-all whitespace-pre-wrap ${direction === "text-to-morse" ? "font-mono tracking-widest" : "font-sans"}`}>
                {translatedResult || (
                  <span className="text-slate-500 italic font-sans font-normal tracking-normal">
                    Morse translations will populate instantly here as you write...
                  </span>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Right Morse Alphabet Index Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <Radio className="w-4 h-4 text-amber-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">{t.morseCheatSheet || "Morse Dictionary Cheat-Sheet"}</span>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs max-h-96 overflow-y-auto pr-1">
              {Object.entries(charToMorse).slice(0, 26).map(([char, code]) => (
                <div key={char} className="flex justify-between border-b border-slate-50 py-1 font-mono">
                  <span className="text-slate-500 font-bold">{char}</span>
                  <span className="text-slate-800 font-black">{code}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

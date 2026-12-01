import React, { useState } from "react";
import { 
  Copy, 
  Check, 
  Trash2, 
  Play, 
  CheckCircle,
  Hash
} from "lucide-react";
import { useI18n } from "../i18n";

function md5(string: string): string {
  const k: number[] = [];
  for (let i = 0; i < 64; i++) {
    k[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296);
  }

  let h0 = 0x67452301;
  let h1 = 0xEFCDAB89;
  let h2 = 0x98BADCFE;
  let h3 = 0x10325476;

  const utf8: number[] = [];
  for (let i = 0; i < string.length; i++) {
    let c = string.charCodeAt(i);
    if (c < 128) {
      utf8.push(c);
    } else if (c < 2048) {
      utf8.push((c >> 6) | 192);
      utf8.push((c & 63) | 128);
    } else if ((c & 0xFC00) === 0xD800 && i + 1 < string.length && (string.charCodeAt(i + 1) & 0xFC00) === 0xDC00) {
      c = 0x10000 + ((c & 0x03FF) << 10) + (string.charCodeAt(++i) & 0x03FF);
      utf8.push((c >> 18) | 240);
      utf8.push(((c >> 12) & 63) | 128);
      utf8.push(((c >> 6) & 63) | 128);
      utf8.push((c & 63) | 128);
    } else {
      utf8.push((c >> 12) | 224);
      utf8.push(((c >> 6) & 63) | 128);
      utf8.push((c & 63) | 128);
    }
  }

  const len = utf8.length;
  utf8.push(0x80);
  while ((utf8.length % 64) !== 56) {
    utf8.push(0);
  }

  const bitsLength = len * 8;
  for (let i = 0; i < 8; i++) {
    utf8.push((bitsLength >>> (i * 8)) & 0xFF);
  }

  function leftRotate(x: number, c: number) {
    return (x << c) | (x >>> (32 - c));
  }

  for (let chunkStart = 0; chunkStart < utf8.length; chunkStart += 64) {
    const w: number[] = [];
    for (let i = 0; i < 16; i++) {
      w[i] = utf8[chunkStart + i * 4] |
             (utf8[chunkStart + i * 4 + 1] << 8) |
             (utf8[chunkStart + i * 4 + 2] << 16) |
             (utf8[chunkStart + i * 4 + 3] << 24);
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;

    let f = 0;
    let g = 0;

    for (let i = 0; i < 64; i++) {
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }

      const temp = d;
      d = c;
      c = b;
      b = (b + leftRotate((a + f + k[i] + w[g]) | 0, [
        7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
        5,  9, 14, 20, 5,  9, 14, 20, 5,  9, 14, 20, 5,  9, 14, 20,
        4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
        6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
      ][i])) | 0;
      a = temp;
    }

    h0 = (h0 + a) | 0;
    h1 = (h1 + b) | 0;
    h2 = (h2 + c) | 0;
    h3 = (h3 + d) | 0;
  }

  function toHex(n: number) {
    let s = "";
    for (let i = 0; i < 4; i++) {
      s += ((n >>> (i * 8)) & 0xFF).toString(16).padStart(2, "0");
    }
    return s;
  }

  return toHex(h0) + toHex(h1) + toHex(h2) + toHex(h3);
}

export default function Md5HashGenerator() {
  const { ws } = useI18n();
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [uppercase, setUppercase] = useState(false);
  const [copied, setCopied] = useState(false);

  const calculateHash = () => {
    if (!inputText) {
      setOutputText("");
      return;
    }
    const hash = md5(inputText);
    setOutputText(uppercase ? hash.toUpperCase() : hash.toLowerCase());
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/95 shadow-xl p-6 md:p-8" id="md5-hash-generator-app">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Input */}
        <div className="flex flex-col">
          <label className="block text-sm font-bold text-slate-800 mb-2">
            {ws.inputText}:
          </label>
          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
            }}
            placeholder="Type or paste plain text here..."
            className="w-full h-52 p-4 font-mono text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 placeholder:text-slate-400 focus:bg-white transition-all resize-y"
          />
        </div>

        {/* Option Configuration Grid */}
        <div className="flex flex-col justify-between bg-slate-50 border border-slate-200/60 rounded-2xl p-5">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-4 flex items-center">
              <Hash className="w-3.5 h-3.5 mr-1" /> {ws.settings}
            </h3>

            <div className="space-y-4">
              <label className="flex items-center space-x-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(e) => {
                    setUppercase(e.target.checked);
                    if (outputText) {
                      setOutputText(e.target.checked ? outputText.toUpperCase() : outputText.toLowerCase());
                    }
                  }}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <div>
                  <span className="text-sm font-bold text-slate-800 block">{ws.uppercase}</span>
                </div>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200/60 pt-4 mt-6">
            <button
              onClick={handleClear}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 inline mr-1 text-rose-500" /> {ws.clear}
            </button>
            <button
              onClick={calculateHash}
              disabled={!inputText}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-98 disabled:opacity-50 text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white text-white" />
              <span>{ws.calculate}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Outputs */}
      {outputText && (
        <div className="mt-6 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1 text-xs font-bold leading-none">
              <CheckCircle className="w-3.5 h-3.5 mr-1" />
              <span>{ws.hashOutput}</span>
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? ws.copied : ws.copy}</span>
            </button>
          </div>

          <div className="relative border border-slate-200 rounded-2xl bg-slate-900 overflow-hidden shadow-inner p-5">
            <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700 pointer-events-none select-none">
              {ws.hashOutput}
            </div>
            <pre className="text-emerald-400 font-mono text-base font-semibold leading-relaxed whitespace-pre-wrap break-all select-all">
              {outputText}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

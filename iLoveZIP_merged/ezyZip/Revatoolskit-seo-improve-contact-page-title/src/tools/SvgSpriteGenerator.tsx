import React, { useState, useMemo } from "react";
import {
  FileCode,
  Sparkles,
  Plus,
  Trash2,
  Copy,
  Info
} from "lucide-react";
import { useI18n } from "../i18n";

interface SpriteItem {
  id: string;
  name: string;
  value: string;
}

const INITIAL_SPRITES: SpriteItem[] = [
  {
    id: "icon-heart",
    name: "Heart Icon Shape",
    value: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="#fc1d53">
  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
</svg>`
  },
  {
    id: "icon-star",
    name: "Star Icon Shape",
    value: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="#fbbf24">
  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
</svg>`
  }
];

export default function SvgSpriteGenerator() {
  const { batch4Svg } = useI18n();
  const [sprites, setSprites] = useState<SpriteItem[]>(INITIAL_SPRITES);
  const [newId, setNewId] = useState<string>("");
  const [newName, setNewName] = useState<string>("");
  const [newContent, setNewContent] = useState<string>("");
  const [copiedLabel, setCopiedLabel] = useState<boolean>(false);

  // Compile symbols together
  const compiledSpriteSheet = useMemo(() => {
    let accumulator = "";
    sprites.forEach((item) => {
      // Find viewBox matching inside raw value
      const viewBoxMatch = item.value.match(/viewBox=["']([^"']+)["']/i);
      const viewBoxStr = viewBoxMatch ? `viewBox="${viewBoxMatch[1]}"` : 'viewBox="0 0 24 24"';

      // Keep only inner nested element children
      let innerContent = item.value
        .replace(/<svg[\s\S]*?>/i, "")
        .replace(/<\/svg>/i, "")
        .trim();

      accumulator += `  <symbol id="${item.id}" ${viewBoxStr}>\n    ${innerContent}\n  </symbol>\n\n`;
    });

    return `<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">\n<!-- Unified SVG Symbol Sprite Sheet -->\n${accumulator}</svg>`;
  }, [sprites]);

  const handleAddSprite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newId.trim() || !newContent.trim()) return;

    const formattedId = newId.toLowerCase().replace(/[^a-z0-9_-]/g, "");
    const addedItem: SpriteItem = {
      id: formattedId,
      name: newName.trim() || `Icon ${sprites.length + 1}`,
      value: newContent
    };

    setSprites([...sprites, addedItem]);
    setNewId("");
    setNewName("");
    setNewContent("");
  };

  const handleRemoveSprite = (idx: number) => {
    const updated = sprites.filter((_, i) => i !== idx);
    setSprites(updated);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(compiledSpriteSheet).then(() => {
      setCopiedLabel(true);
      setTimeout(() => setCopiedLabel(false), 2000);
    });
  };

  return (
    <div className="space-y-6" id="svg-sprites-generator-workspace">
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800" id="sprites-title">
          {batch4Svg.spriteGeneratorTitle}
        </h3>
        <p className="text-xs text-slate-500 mt-1" id="sprites-desc">
          {batch4Svg.spriteGeneratorDesc}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* Packaging controls and items list */}
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              {batch4Svg.iconList} ({sprites.length})
            </span>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {sprites.map((item, index) => (
                <div key={index} className="p-3 bg-slate-50 border rounded-xl flex items-center justify-between" id={`sprite-item-${index}`}>
                  <div className="text-left">
                    <span className="text-xs font-bold text-slate-800 block">{item.name}</span>
                    <span className="font-mono text-[10px] text-indigo-650 font-semibold block">{batch4Svg.iconName}: #{item.id}</span>
                  </div>
                  <button
                    onClick={() => handleRemoveSprite(index)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 rounded-lg cursor-pointer"
                    id={`btn-del-sprite-${index}`}
                    title={batch4Svg.removeIcon}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Form to append new element */}
            <form onSubmit={handleAddSprite} className="bg-slate-50 p-4 rounded-xl border space-y-3">
              <span className="text-xs font-bold text-slate-700 block">{batch4Svg.addIcon}</span>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="sprite-id-input" className="text-[10px] uppercase font-bold text-slate-500 block">ID</label>
                  <input
                    type="text"
                    id="sprite-id-input"
                    value={newId}
                    onChange={(e) => setNewId(e.target.value)}
                    placeholder="icon-id"
                    required
                    className="w-full p-2 bg-white text-xs border rounded-lg focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="sprite-name-input" className="text-[10px] uppercase font-bold text-slate-500 block">{batch4Svg.iconName}</label>
                  <input
                    type="text"
                    id="sprite-name-input"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={batch4Svg.iconName}
                    className="w-full p-2 bg-white text-xs border rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="sprite-content-textarea" className="text-[10px] uppercase font-bold text-slate-500 block">{batch4Svg.iconSvgCode}</label>
                <textarea
                  id="sprite-content-textarea"
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder={batch4Svg.pasteRawXmlPlaceholder}
                  required
                  className="w-full h-24 p-2 bg-white text-xs font-mono border rounded-lg focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-650 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{batch4Svg.generateSprite}</span>
              </button>
            </form>
          </div>

          {/* Sprite sheet results and execution guide */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-600 tracking-wider">{batch4Svg.generatedSpriteOutput}</span>
              <button
                onClick={copyToClipboard}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs cursor-pointer shadow-sm"
                id="btn-copy-sprite-sheet-output"
              >
                {copiedLabel ? batch4Svg.copied : batch4Svg.copyCode}
              </button>
            </div>

            <textarea
              readOnly
              value={compiledSpriteSheet}
              className="w-full h-56 p-3 bg-slate-100 font-mono text-xs border rounded-xl select-all focus:outline-none block"
            />

            {/* Usage references and instructions */}
            <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl space-y-2">
              <span className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                <Info className="w-4 h-4 text-indigo-500" />
                <span>{batch4Svg.howToUseSprite}</span>
              </span>
              <pre className="bg-indigo-900 text-indigo-100 p-2.5 rounded-lg text-[10px] font-mono leading-tight">
                {`<svg class="w-6 h-6">\n  <use href="#icon-star" />\n</svg>`}
              </pre>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

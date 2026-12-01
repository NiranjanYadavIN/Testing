import React, { useState } from "react";
import { Plus, Trash2, Copy, Check, RefreshCw, Layout, Move, Sliders } from "lucide-react";
import { useI18n } from "../i18n";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

interface FlexItem {
  id: number;
  label: string;
  grow: number;
  shrink: number;
  basis: string; // "auto", "100px", "150px", "200px" etc
  alignSelf: "auto" | "flex-start" | "flex-end" | "center" | "baseline" | "stretch";
  bgHex: string;
  content: string; // customizable content size to show wrapping and stretches
}

export default function FlexboxPlayground() {
  const { lang, batch2Design, batch14 } = useI18n();
  const flexT = getExtraToolTranslations(lang);
  // Container State
  const [direction, setDirection] = useState<"row" | "row-reverse" | "column" | "column-reverse">("row");
  const [wrap, setWrap] = useState<"nowrap" | "wrap" | "wrap-reverse">("wrap");
  const [justify, setJustify] = useState<"flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "space-evenly">("flex-start");
  const [alignItems, setAlignItems] = useState<"stretch" | "flex-start" | "flex-end" | "center" | "baseline">("stretch");
  const [gap, setGap] = useState<number>(16);

  // Child items list list state
  const [items, setItems] = useState<FlexItem[]>([
    { id: 1, label: "Item 1", grow: 0, shrink: 1, basis: "auto", alignSelf: "auto", bgHex: "#3b82f6", content: "Short" },
    { id: 2, label: "Item 2", grow: 1, shrink: 1, basis: "auto", alignSelf: "auto", bgHex: "#10b981", content: "Medium size text content" },
    { id: 3, label: "Item 3", grow: 0, shrink: 1, basis: "auto", alignSelf: "auto", bgHex: "#f59e0b", content: "Short word" },
    { id: 4, label: "Item 4", grow: 0, shrink: 1, basis: "auto", alignSelf: "auto", bgHex: "#8b5cf6", content: "Grows very wide when set to grow" }
  ]);

  // Selected item modifier reference
  const [selectedItemId, setSelectedItemId] = useState<number | null>(1);

  // Copies State
  const [copiedCSS, setCopiedCSS] = useState<boolean>(false);
  const [copiedTailwind, setCopiedTailwind] = useState<boolean>(false);

  // Retrieve current active item
  const selectedItem = items.find((i) => i.id === selectedItemId);

  // Modifiers
  const handleAddItem = () => {
    const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
    const colors = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#ef4444", "#06b6d4"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const textOptions = ["Mini", "Extra long layout helper", "Flexible text block", "Wide base item"];
    const randomText = textOptions[Math.floor(Math.random() * textOptions.length)];

    const newItem: FlexItem = {
      id: nextId,
      label: `Child ${nextId}`,
      grow: 0,
      shrink: 1,
      basis: "auto",
      alignSelf: "auto",
      bgHex: randomColor,
      content: randomText
    };
    setItems([...items, newItem]);
    setSelectedItemId(newItem.id);
  };

  const handleRemoveItem = (id: number) => {
    const nextItems = items.filter((i) => i.id !== id);
    setItems(nextItems);
    if (selectedItemId === id) {
      setSelectedItemId(nextItems.length > 0 ? nextItems[0].id : null);
    }
  };

  const updateSelectedChild = (key: keyof FlexItem, val: any) => {
    if (selectedItemId === null) return;
    setItems(
      items.map((it) => {
        if (it.id === selectedItemId) {
          return { ...it, [key]: val };
        }
        return it;
      })
    );
  };

  const handleReset = () => {
    setDirection("row");
    setWrap("wrap");
    setJustify("flex-start");
    setAlignItems("stretch");
    setGap(16);
    setItems([
      { id: 1, label: "Item 1", grow: 0, shrink: 1, basis: "auto", alignSelf: "auto", bgHex: "#3b82f6", content: "Short" },
      { id: 2, label: "Item 2", grow: 1, shrink: 1, basis: "auto", alignSelf: "auto", bgHex: "#10b981", content: "Medium size text content" },
      { id: 3, label: "Item 3", grow: 0, shrink: 1, basis: "auto", alignSelf: "auto", bgHex: "#f59e0b", content: "Short word" },
      { id: 4, label: "Item 4", grow: 0, shrink: 1, basis: "auto", alignSelf: "auto", bgHex: "#8b5cf6", content: "Grows very wide when set to grow" }
    ]);
    setSelectedItemId(1);
  };

  // Compile raw CSS string
  const getFullCSS = () => {
    let classes = `.flex-container {
  display: flex;
  flex-direction: ${direction};
  flex-wrap: ${wrap};
  justify-content: ${justify};
  align-items: ${alignItems};
  gap: ${gap}px;
}`;
    items.forEach((item) => {
      let rules: string[] = [];
      if (item.grow !== 0) rules.push(`flex-grow: ${item.grow};`);
      if (item.shrink !== 1) rules.push(`flex-shrink: ${item.shrink};`);
      if (item.basis !== "auto") rules.push(`flex-basis: ${item.basis};`);
      if (item.alignSelf !== "auto") rules.push(`align-self: ${item.alignSelf};`);

      if (rules.length > 0) {
        classes += `\n\n.flex-item-${item.id} {
  ${rules.join("\n  ")}
}`;
      }
    });

    return classes;
  };

  const getTailwindClasses = () => {
    // Translate standard CSS flex alignments to matching tailwind utility properties
    const justifyMap: Record<string, string> = {
      "flex-start": "justify-start",
      "flex-end": "justify-end",
      "center": "justify-center",
      "space-between": "justify-between",
      "space-around": "justify-around",
      "space-evenly": "justify-evenly",
    };

    const alignMap: Record<string, string> = {
      "flex-start": "items-start",
      "flex-end": "items-end",
      "center": "items-center",
      "baseline": "items-baseline",
      "stretch": "items-stretch",
    };

    const dirMap: Record<string, string> = {
      "row": "flex-row",
      "row-reverse": "flex-row-reverse",
      "column": "flex-col",
      "column-reverse": "flex-col-reverse",
    };

    const wrapMap: Record<string, string> = {
      "nowrap": "flex-nowrap",
      "wrap": "flex-wrap",
      "wrap-reverse": "flex-wrap-reverse"
    };

    let tailwindStr = `<!-- Flex Container -->\n<div className="flex ${dirMap[direction]} ${wrapMap[wrap]} ${justifyMap[justify]} ${alignMap[alignItems]} gap-[${gap}px]">`;

    items.forEach((item) => {
      let childClasses: string[] = [];
      if (item.grow > 0) childClasses.push(`grow-[${item.grow}]`);
      if (item.shrink === 0) childClasses.push(`shrink-0`);
      if (item.basis !== "auto") childClasses.push(`basis-[${item.basis}]`);
      if (item.alignSelf !== "auto") childClasses.push(`self-${item.alignSelf === "flex-start" ? "start" : item.alignSelf === "flex-end" ? "end" : item.alignSelf}`);

      tailwindStr += `\n  <div className="bg-[${item.bgHex}] p-4 ${childClasses.join(" ")}">${item.content}</div>`;
    });

    tailwindStr += `\n</div>`;
    return tailwindStr;
  };

  const handleCopyCSS = () => {
    navigator.clipboard.writeText(getFullCSS());
    setCopiedCSS(true);
    setTimeout(() => setCopiedCSS(false), 2000);
  };

  const handleCopyTailwind = () => {
    navigator.clipboard.writeText(getTailwindClasses());
    setCopiedTailwind(true);
    setTimeout(() => setCopiedTailwind(false), 2000);
  };

  // Inline styling calculations
  const flexContainerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: direction,
    flexWrap: wrap,
    justifyContent: justify,
    alignItems: alignItems,
    gap: `${gap}px`,
    minHeight: "260px"
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="flexbox-playground-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">{flexT.containerSettings}</span>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 font-bold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{flexT.reset || batch2Design.resetFlex || "Reset"}</span>
              </button>
            </div>

            <div className="space-y-4">
              {/* Flex Direction */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{flexT.flexDirection || batch2Design.flexDirection || "Flex Direction"}</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: "row", label: "Row" },
                    { id: "row-reverse", label: "Row-R" },
                    { id: "column", label: "Column" },
                    { id: "column-reverse", label: "Col-R" },
                  ].map((dir) => (
                    <button
                      key={dir.id}
                      onClick={() => setDirection(dir.id as any)}
                      className={`py-2 text-[10px] font-bold uppercase rounded-lg border text-center transition-all ${
                        direction === dir.id ? "bg-amber-550 bg-amber-500 text-white border-amber-500" : "bg-slate-50 text-slate-500 border-slate-200"
                      }`}
                    >
                      {dir.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flex Wrap */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{flexT.flexWrap || batch2Design.flexWrap || "Flex Wrap"}</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: "nowrap", label: "No Wrap" },
                    { id: "wrap", label: "Wrap" },
                    { id: "wrap-reverse", label: "Wrap-R" },
                  ].map((w) => (
                    <button
                      key={w.id}
                      onClick={() => setWrap(w.id as any)}
                      className={`py-2 text-xs font-bold rounded-lg border text-center transition-all ${
                        wrap === w.id ? "bg-amber-500 text-white border-amber-500" : "bg-slate-50 text-slate-500 border-slate-200"
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Justify Content */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{flexT.justifyContent || batch2Design.justifyContent || "Justify Content"}</label>
                <select
                  value={justify}
                  onChange={(e) => setJustify(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                >
                  <option value="flex-start">flex-start (Start)</option>
                  <option value="flex-end">flex-end (End)</option>
                  <option value="center">center (Center)</option>
                  <option value="space-between">space-between (Fill Spacing)</option>
                  <option value="space-around">space-around (Edge Cushion)</option>
                  <option value="space-evenly">space-evenly (Perfect Gap)</option>
                </select>
              </div>

              {/* Align Items */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{flexT.alignItems || batch2Design.alignItems || "Align Items"}</label>
                <select
                  value={alignItems}
                  onChange={(e) => setAlignItems(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                >
                  <option value="stretch">stretch (Full Height)</option>
                  <option value="flex-start">flex-start (Top)</option>
                  <option value="flex-end">flex-end (Bottom)</option>
                  <option value="center">center (Middle)</option>
                  <option value="baseline">baseline (Text Base Align)</option>
                </select>
              </div>

              {/* Gap between elements */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                  <span>{flexT.gapSize || batch2Design.flexGap || "Gap Size"}</span>
                  <span className="text-amber-600 font-mono">{gap}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="64"
                  value={gap}
                  onChange={(e) => setGap(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <button
                onClick={handleAddItem}
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{flexT.addFlexItem || batch2Design.addFlexItem || "Add Flex Item Child"}</span>
              </button>
            </div>
          </div>

          {/* Child Config Panel */}
          {selectedItem ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">{flexT.configure}: {selectedItem.label}</span>
                <button
                  onClick={() => handleRemoveItem(selectedItem.id)}
                  className="p-1 px-2.5 text-red-500 hover:bg-red-50 border border-red-200 font-bold text-[10px] uppercase tracking-wide rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{flexT.removeChild || batch2Design.resetFlex || "Remove child"}</span>
                </button>
              </div>

              <div className="space-y-3.5">
                {/* Grow attribute */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{flexT.flexGrow || batch2Design.flexGrow || "Flex Grow"}</span>
                    <span className="text-slate-800 font-bold">{selectedItem.grow}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    value={selectedItem.grow}
                    onChange={(e) => updateSelectedChild("grow", parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Shrink attribute */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{flexT.flexShrink || batch2Design.flexShrink || "Flex Shrink"}</span>
                    <span className="text-slate-800 font-bold">{selectedItem.shrink}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    value={selectedItem.shrink}
                    onChange={(e) => updateSelectedChild("shrink", parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Flexible Content Text size */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{flexT.interactiveContent}</label>
                  <input
                    type="text"
                    value={selectedItem.content}
                    onChange={(e) => updateSelectedChild("content", e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-amber-500"
                    placeholder={batch14.enterContent}
                  />
                </div>

                {/* Individual Align self */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{flexT.alignSelf || batch2Design.alignSelf || "Child Alignment Self"}</label>
                  <div className="grid grid-cols-6 gap-1">
                    {["auto", "flex-start", "flex-end", "center", "baseline", "stretch"].map((self) => (
                      <button
                        key={self}
                        onClick={() => updateSelectedChild("alignSelf", self)}
                        className={`py-1 px-0.5 text-[9px] font-bold uppercase rounded-md border text-center transition-all ${
                          selectedItem.alignSelf === self 
                            ? "bg-amber-500 text-white border-amber-500" 
                            : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {self === "flex-start" ? "start" : self === "flex-end" ? "end" : self}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-6 text-center text-xs text-slate-400 font-bold uppercase tracking-wider">
              {flexT.selectItemPrompt}
            </div>
          )}
        </div>

        {/* Live Playground Preview Canvas info */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900 border border-slate-950 rounded-2xl p-6 relative overflow-hidden shadow-inner">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">{flexT.livePreviewTitle}</span>

            <div style={flexContainerStyle} className="w-full bg-slate-950/40 border border-slate-800 rounded-xl p-4 transition-all duration-300">
              {items.map((item) => {
                const isSelected = selectedItemId === item.id;
                const childInlineStyle: React.CSSProperties = {
                  backgroundColor: item.bgHex,
                  flexGrow: item.grow,
                  flexShrink: item.shrink,
                  flexBasis: item.basis,
                  alignSelf: item.alignSelf
                };

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItemId(item.id)}
                    style={childInlineStyle}
                    className={`rounded-xl p-4 text-white font-sans cursor-pointer relative min-h-[60px] flex flex-col justify-between transition-all select-none border border-black/10 hover:brightness-105 active:scale-95 ${
                      isSelected ? "ring-4 ring-offset-2 ring-amber-500 ring-offset-slate-900 z-10 scale-[0.99] shadow-md" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span className="text-[9px] font-mono font-bold bg-black/20 px-2 py-0.5 rounded-full">
                        #{item.id}
                      </span>
                      {isSelected && (
                        <div className="w-1.5 h-1.5 bg-amber-300 rounded-full animate-ping" />
                      )}
                    </div>

                    <div className="break-words font-medium text-xs">
                      {item.content || flexT.emptyContent || "Empty content"}
                    </div>

                    <div className="mt-3 text-[8px] font-mono opacity-80 border-t border-white/10 pt-1.5 flex justify-between gap-2.5">
                      <span>g: {item.grow}</span>
                      <span>s: {item.shrink}</span>
                      <span>self: {item.alignSelf === "auto" ? "auto" : item.alignSelf.replace("flex-", "")}</span>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Copyable outputs code blocks */}
          <div className="space-y-4">
            {/* Native CSS Specifications */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{flexT.cssRulesTitle || batch2Design.copyFlexCss || "CSS stylesheet rules"}</span>
                <button
                  onClick={handleCopyCSS}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  {copiedCSS ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{flexT.stylesCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{flexT.copyCss || batch2Design.copyFlexCss || "Copy CSS properties"}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-950 rounded-xl p-4 border border-slate-900 max-h-56 overflow-y-auto">
                <pre className="font-mono text-xs text-teal-300 leading-relaxed whitespace-pre-wrap">{getFullCSS()}</pre>
              </div>
            </div>

            {/* Tailwind elements snippet markup */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{flexT.tailwindTitle}</span>
                <button
                  onClick={handleCopyTailwind}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  {copiedTailwind ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{flexT.tailwindCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{flexT.copyTailwind}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-950 rounded-xl p-4 border border-slate-900 max-h-56 overflow-y-auto">
                <pre className="font-mono text-xs text-amber-200 leading-relaxed whitespace-pre" style={{ tabSize: 2 }}>{getTailwindClasses()}</pre>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

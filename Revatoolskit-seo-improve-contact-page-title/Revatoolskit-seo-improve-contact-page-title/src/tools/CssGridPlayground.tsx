import React, { useState } from "react";
import { Plus, Trash2, Copy, Check, Grid, Sliders, RefreshCw, Layout, Move, Maximize2 } from "lucide-react";
import { useI18n } from "../i18n";
import NumericInput from "../components/NumericInput";

interface GridItem {
  id: number;
  label: string;
  colSpan: number;
  rowSpan: number;
  bgHex: string;
  alignSelf?: "auto" | "start" | "end" | "center" | "stretch";
}

export default function CssGridPlayground() {
  const { batch2Design } = useI18n();
  // Grid container configuration
  const [columns, setColumns] = useState<number>(4);
  const [rows, setRows] = useState<number>(3);
  const [colGap, setColGap] = useState<number>(16);
  const [rowGap, setRowGap] = useState<number>(16);
  const [justifyItems, setJustifyItems] = useState<"stretch" | "start" | "end" | "center">("stretch");
  const [alignItems, setAlignItems] = useState<"stretch" | "start" | "end" | "center">("stretch");

  // State defining list items
  const [items, setItems] = useState<GridItem[]>([
    { id: 1, label: "Item 1", colSpan: 2, rowSpan: 1, bgHex: "#3b82f6" },
    { id: 2, label: "Item 2", colSpan: 1, rowSpan: 2, bgHex: "#10b981" },
    { id: 3, label: "Item 3", colSpan: 1, rowSpan: 1, bgHex: "#f59e0b" },
    { id: 4, label: "Item 4", colSpan: 1, rowSpan: 1, bgHex: "#8b5cf6" },
    { id: 5, label: "Item 5", colSpan: 2, rowSpan: 1, bgHex: "#ec4899" },
    { id: 6, label: "Item 6", colSpan: 1, rowSpan: 1, bgHex: "#6366f1" },
  ]);

  // Selected item tracking state for individual modifiers
  const [selectedItemId, setSelectedItemId] = useState<number | null>(1);

  // Buffer state
  const [copiedCSS, setCopiedCSS] = useState<boolean>(false);
  const [copiedTailwind, setCopiedTailwind] = useState<boolean>(false);

  // Toggle selected item variables
  const selectedItem = items.find((i) => i.id === selectedItemId);

  // Modifiers
  const handleAddItem = () => {
    const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
    const colors = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#ef4444", "#06b6d4", "#14b8a6"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const newItem: GridItem = {
      id: nextId,
      label: `Item ${nextId}`,
      colSpan: 1,
      rowSpan: 1,
      bgHex: randomColor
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

  const handleUpdateItemSpan = (key: "colSpan" | "rowSpan" | "alignSelf", val: any) => {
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
    setColumns(4);
    setRows(3);
    setColGap(16);
    setRowGap(16);
    setJustifyItems("stretch");
    setAlignItems("stretch");
    setItems([
      { id: 1, label: "Item 1", colSpan: 2, rowSpan: 1, bgHex: "#3b82f6" },
      { id: 2, label: "Item 2", colSpan: 1, rowSpan: 2, bgHex: "#10b981" },
      { id: 3, label: "Item 3", colSpan: 1, rowSpan: 1, bgHex: "#f59e0b" },
      { id: 4, label: "Item 4", colSpan: 1, rowSpan: 1, bgHex: "#8b5cf6" },
      { id: 5, label: "Item 5", colSpan: 2, rowSpan: 1, bgHex: "#ec4899" },
      { id: 6, label: "Item 6", colSpan: 1, rowSpan: 1, bgHex: "#6366f1" },
    ]);
    setSelectedItemId(1);
  };

  // Build generated CSS
  const getContainerCSS = () => {
    return `.grid-container {
  display: grid;
  grid-template-columns: repeat(${columns}, minmax(0, 1fr));
  grid-template-rows: repeat(${rows}, auto);
  column-gap: ${colGap}px;
  row-gap: ${rowGap}px;
  justify-items: ${justifyItems};
  align-items: ${alignItems};
}`;
  };

  const getFullCSS = () => {
    let cssCode = getContainerCSS() + "\n\n/* Grid Items Style */";
    items.forEach((item) => {
      let childRules: string[] = [];
      if (item.colSpan > 1) childRules.push(`grid-column: span ${item.colSpan} / span ${item.colSpan};`);
      if (item.rowSpan > 1) childRules.push(`grid-row: span ${item.rowSpan} / span ${item.rowSpan};`);
      if (item.alignSelf && item.alignSelf !== "auto") childRules.push(`align-self: ${item.alignSelf};`);
      
      if (childRules.length > 0) {
        cssCode += `\n.grid-item-${item.id} {
  ${childRules.join("\n  ")}
}`;
      }
    });
    return cssCode;
  };

  const getTailwindClasses = () => {
    let containerClass = `grid grid-cols-${columns} grid-rows-${rows} gap-x-[${colGap}px] gap-y-[${rowGap}px] justify-items-${justifyItems} items-${alignItems}`;
    
    let childrenString = `<!-- Grid Container -->\n<div className="${containerClass}">`;
    items.forEach((item) => {
      let childTailwind: string[] = [];
      if (item.colSpan > 1) childTailwind.push(`col-span-${item.colSpan}`);
      if (item.rowSpan > 1) childTailwind.push(`row-span-${item.rowSpan}`);
      if (item.alignSelf && item.alignSelf !== "auto") childTailwind.push(`self-${item.alignSelf}`);

      childrenString += `\n  <div className="bg-[${item.bgHex}] ${childTailwind.join(" ")}">${item.label}</div>`;
    });
    childrenString += `\n</div>`;
    return childrenString;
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

  // Live Inline Grid style
  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
    columnGap: `${colGap}px`,
    rowGap: `${rowGap}px`,
    justifyItems: justifyItems,
    alignItems: alignItems,
    minHeight: "340px"
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4" id="css-grid-playground-app">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Layout column */}
        <div className="lg:col-span-5 space-y-6">
          {/* General Grid settings */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">{batch2Design.gridConfigTitle || "CSS Grid Configuration"}</span>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-red-500 hover:text-red-600 font-bold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{batch2Design.resetGrid || "Reset grid"}</span>
              </button>
            </div>

            <div className="space-y-4.5">
              {/* Grid Dimensions */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{batch2Design.columns || "Grid Columns"} (1-12)</label>
                  <NumericInput
                    min={1}
                    max={12}
                    integer
                    value={columns}
                    onValueChange={setColumns}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-850 font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{batch2Design.rows || "Grid Rows"} (1-8)</label>
                  <NumericInput
                    min={1}
                    max={8}
                    integer
                    value={rows}
                    onValueChange={setRows}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-850 font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Column/Row gaps */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{batch2Design.colGap || "Col Gap"}</span>
                    <span className="text-amber-600 font-mono">{colGap}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="48"
                    value={colGap}
                    onChange={(e) => setColGap(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{batch2Design.rowGap || "Row Gap"}</span>
                    <span className="text-amber-600 font-mono">{rowGap}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="48"
                    value={rowGap}
                    onChange={(e) => setRowGap(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </div>

              {/* Alignment properties */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{batch2Design.justifyItems || "Justify Items"}</label>
                  <select
                    value={justifyItems}
                    onChange={(e) => setJustifyItems(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-bold text-slate-700"
                  >
                    <option value="stretch">{batch2Design.stretchDefault || "Stretch (Default)"}</option>
                    <option value="start">{batch2Design.startLeft || "Start (Left)"}</option>
                    <option value="center">{batch2Design.center || "Center"}</option>
                    <option value="end">{batch2Design.endRight || "End (Right)"}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{batch2Design.alignItems || "Align Items"}</label>
                  <select
                    value={alignItems}
                    onChange={(e) => setAlignItems(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-bold text-slate-700"
                  >
                    <option value="stretch">{batch2Design.stretchDefault || "Stretch (Default)"}</option>
                    <option value="start">{batch2Design.startTop || "Start (Top)"}</option>
                    <option value="center">{batch2Design.center || "Center"}</option>
                    <option value="end">{batch2Design.endBottom || "End (Bottom)"}</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleAddItem}
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{batch2Design.addItem || "Add Grid Element Item"}</span>
              </button>
            </div>
          </div>

          {/* Child specific modification details */}
          {selectedItem ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">{batch2Design.modifiers || "Modifiers"}: {selectedItem.label}</span>
                <button
                  onClick={() => handleRemoveItem(selectedItem.id)}
                  className="p-1 px-2.5 text-red-500 hover:bg-red-50 font-bold text-[10px] uppercase tracking-wide rounded-lg flex items-center gap-1 transition-colors cursor-pointer border border-red-200"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{batch2Design.deleteItem || "Delete item"}</span>
                </button>
              </div>

              <div className="space-y-4">
                {/* Column limits */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{batch2Design.colSpanDesc || "Column Span (Span across columns)"}</span>
                    <span className="text-slate-800 font-bold">{selectedItem.colSpan}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max={columns}
                    value={selectedItem.colSpan}
                    onChange={(e) => handleUpdateItemSpan("colSpan", Math.max(1, parseInt(e.target.value)))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Row limits */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                    <span>{batch2Design.rowSpanDesc || "Row Span (Span down rows)"}</span>
                    <span className="text-slate-800 font-bold">{selectedItem.rowSpan}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max={rows}
                    value={selectedItem.rowSpan}
                    onChange={(e) => handleUpdateItemSpan("rowSpan", Math.max(1, parseInt(e.target.value)))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Align self individual selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{batch2Design.alignSelfDesc || "Individual alignment self"}</label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {["auto", "start", "center", "end", "stretch"].map((align) => (
                      <button
                        key={align}
                        onClick={() => handleUpdateItemSpan("alignSelf", align)}
                        className={`py-1 text-[10px] font-bold uppercase rounded-lg border text-center transition-all ${
                          (selectedItem.alignSelf || "auto") === align 
                            ? "bg-amber-500 text-white border-amber-500" 
                            : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {align}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-6 text-center text-xs text-slate-400 font-bold uppercase tracking-wider">
              {batch2Design.selectItemPrompt || "Click an item inside the template to customize child properties"}
            </div>
          )}
        </div>

        {/* Live Grid Canvas Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-100 border border-slate-200 rounded-2xl p-6 shadow-inner relative overflow-hidden">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3.5">{batch2Design.gridCanvas || "Interactive Grid Visual Canvas"}</span>
            
            <div style={gridStyle} className="w-full bg-slate-200/50 rounded-xl p-4 transition-all duration-300">
              {items.map((item) => {
                const isSelected = selectedItemId === item.id;
                const childGridStyle: React.CSSProperties = {
                  gridColumn: `span ${item.colSpan} / span ${item.colSpan}`,
                  gridRow: `span ${item.rowSpan} / span ${item.rowSpan}`,
                  backgroundColor: item.bgHex,
                  alignSelf: item.alignSelf || "auto"
                };

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItemId(item.id)}
                    style={childGridStyle}
                    className={`rounded-xl p-4 text-white font-sans flex flex-col justify-between cursor-pointer relative min-h-[75px] transition-all hover:brightness-105 active:scale-95 text-ellipsis select-none ${
                      isSelected ? "ring-4 ring-offset-2 ring-amber-500 z-10 scale-[0.99] shadow-lg shadow-amber-500/10" : "shadow-sm border border-black/5"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[10px] font-bold font-mono uppercase bg-black/25 px-2 py-0.5 rounded-full">
                        #{item.id}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-amber-200 animate-ping" />
                      )}
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-sm tracking-tight">{item.label}</h4>
                      <p className="text-[9px] font-semibold text-white/80 mt-1">
                        {batch2Design.span || "Span"}: {item.colSpan}x{item.rowSpan}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Grid output scopes */}
          <div className="space-y-4">
            {/* Standard CSS Code tab */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch2Design.copyGridCss || "CSS Grid Classes & Child rules"}</span>
                <button
                  onClick={handleCopyCSS}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  {copiedCSS ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{batch2Design.stylesCopied || "Styles Copied!"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{batch2Design.copyGridCss || "Copy CSS specifications"}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-950 rounded-xl p-4 border border-slate-900 max-h-56 overflow-y-auto">
                <pre className="font-mono text-xs text-teal-300 leading-relaxed whitespace-pre-wrap">{getFullCSS()}</pre>
              </div>
            </div>

            {/* Tailwind templates file */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">{batch2Design.tailwindGridSetup || "Tailwind Grid Grid Items Setup"}</span>
                <button
                  onClick={handleCopyTailwind}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  {copiedTailwind ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>{batch2Design.tailwindHtmlCopied || "Tailwind HTML Copied!"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{batch2Design.copyTailwindCode || "Copy Tailwind Code"}</span>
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

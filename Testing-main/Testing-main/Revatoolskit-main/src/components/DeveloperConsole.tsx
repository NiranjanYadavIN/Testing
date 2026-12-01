import { motion } from "motion/react";
import { Code, Database, Activity, Search, Copy } from "lucide-react";
import { TOOLS, CATEGORIES } from "../registry";

interface DeveloperConsoleProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  navigate: (path: string) => void;
}

export default function DeveloperConsole({
  searchQuery,
  setSearchQuery,
  navigate
}: DeveloperConsoleProps) {
  return (
    <motion.div
      key="developer-tools-list"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.08, ease: "easeOut" }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Header metrics */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 mb-10 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 translate-x-12 -translate-y-12">
          <Database className="w-96 h-96 text-amber-500" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4 font-mono">
              <Code className="w-3.5 h-3.5" />
              <span>Console: Developer View</span>
            </span>
            <h1 className="text-3xl sm:text-4.5xl font-display font-extrabold tracking-tight mb-2">
              Internal Tools Registry
            </h1>
            <p className="text-slate-400 text-sm max-w-xl">
              A centralized audit station for engineering metrics, category densities, and route definitions. Keep building neat client-side utilities!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-2xl min-w-[120px] text-center">
              <div className="text-slate-400 text-xs font-mono font-bold uppercase tracking-wider mb-1">Total Tools</div>
              <div className="text-3xl font-display font-extrabold text-amber-500">{TOOLS.length}</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-2xl min-w-[120px] text-center">
              <div className="text-slate-400 text-xs font-mono font-bold uppercase tracking-wider mb-1">Categories</div>
              <div className="text-3xl font-display font-extrabold text-emerald-400">{CATEGORIES.filter(c => c.id !== "all").length}</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-2xl min-w-[120px] text-center">
              <div className="text-slate-400 text-xs font-mono font-bold uppercase tracking-wider mb-1">Avg per Cat</div>
              <div className="text-3xl font-display font-extrabold text-indigo-400">
                {(TOOLS.length / CATEGORIES.filter(c => c.id !== "all").length).toFixed(1)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Developer stats grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left side: Categories & statistics */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-sm font-mono font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center justify-between">
              <span>Category Density</span>
              <Activity className="w-4 h-4 text-slate-400" />
            </h2>
            
            <div className="space-y-4">
              {CATEGORIES.filter(cat => cat.id !== "all").map((cat) => {
                const count = TOOLS.filter(t => t.category.toLowerCase() === cat.id).length;
                const pct = TOOLS.length > 0 ? (count / TOOLS.length * 100).toFixed(0) : "0";
                return (
                  <div key={cat.id} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                      <span>{cat.name}</span>
                      <span className="font-mono text-slate-500 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-amber-505 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, background: '#f59e0b' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200/60 shadow-sm space-y-4 text-xs text-amber-900 leading-relaxed">
            <h3 className="font-bold flex items-center gap-1.5 text-amber-950 font-mono text-[11px] uppercase tracking-wider">
              <Code className="w-4 h-4 text-amber-700" />
              <span>Sitemap / Router Notice</span>
            </h3>
            <p>
              All routes listed here map directly to codebundles inside the <code className="bg-amber-100 text-amber-950 px-1 py-0.5 rounded font-mono break-all font-bold">src/tools/</code> filesystem.
            </p>
            <p>
              To expand coverage, register more utility profiles in <code className="bg-amber-100 text-amber-950 px-1 py-0.5 rounded font-mono break-all font-bold">src/registry.ts</code>.
            </p>
            <div className="pt-2 border-t border-amber-200/50 flex items-center justify-between">
              <span className="font-bold">Build Mode:</span>
              <span className="font-mono bg-amber-200/60 text-amber-950 px-2 py-0.5 rounded font-bold uppercase tracking-wider text-[10px]">
                Dynamic Lazy CJS Bundle
              </span>
            </div>
          </div>
        </div>

        {/* Right side: Developer table list of tools */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-display font-extrabold text-slate-900">
                Registered Tools Manifest
              </h2>
              <p className="text-slate-500 text-xs">
                Search or review all registered application routes below.
              </p>
            </div>

            {/* Simple Search nested inside developer view */}
            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search IDs/slugs/titles..."
                className="w-full text-xs font-mono py-2 pl-9 pr-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 block bg-slate-50/50"
              />
            </div>
          </div>

          {/* Clean Developer Grid/Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">
                  <th className="py-3 px-4 text-center w-12">#</th>
                  <th className="py-3 px-4">Workspace Name</th>
                  <th className="py-3 px-4">Register ID & slug</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {TOOLS.filter(t => {
                  const query = searchQuery.toLowerCase();
                  return t.name.toLowerCase().includes(query) ||
                         t.id.toLowerCase().includes(query) ||
                         t.slug.toLowerCase().includes(query) ||
                         t.category.toLowerCase().includes(query);
                }).map((tool, idx) => (
                  <tr key={tool.id} className="hover:bg-slate-50/50 transition-colors text-xs">
                    <td className="py-3 px-4 text-center font-mono text-slate-400 font-bold">{idx + 1}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">
                      <div className="flex items-center space-x-2.5">
                        <div className="text-slate-400 text-sm">🔨</div>
                        <span>{tool.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-600">
                      <div>id: <span className="text-indigo-650 bg-indigo-50/75 px-1 py-0.5 rounded font-bold">{tool.id}</span></div>
                      <div className="mt-1">slug: <span className="text-slate-500 bg-slate-100 px-1 py-0.5 rounded">/{tool.slug}</span></div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-[10px] font-mono font-bold uppercase bg-slate-100 text-slate-650 px-2 py-0.5 rounded-full border border-slate-200">
                        {tool.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right pr-6">
                      <a
                        href={`/${tool.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/${tool.slug}`);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 hover:text-amber-700 transition-all bg-amber-50 hover:bg-amber-100 py-1 px-2.5 rounded-lg border border-amber-200/50 cursor-pointer"
                      >
                        <span>Launch</span>
                        <span className="text-[10px]">→</span>
                      </a>
                    </td>
                  </tr>
                ))}
                {TOOLS.filter(t => {
                  const query = searchQuery.toLowerCase();
                  return t.name.toLowerCase().includes(query) ||
                         t.id.toLowerCase().includes(query) ||
                         t.slug.toLowerCase().includes(query) ||
                         t.category.toLowerCase().includes(query);
                }).length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-slate-400 font-medium font-mono text-[11px]">
                      No registered utilities match "{searchQuery}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Copy Manifest JSON helper */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500 flex-wrap gap-2">
            <span>Clean sitemap / export helper:</span>
            <button
              onClick={() => {
                const sitemapList = TOOLS.map(t => ({
                  slug: t.slug,
                  name: t.name,
                  category: t.category
                }));
                navigator.clipboard.writeText(JSON.stringify(sitemapList, null, 2));
                alert("Sitemap manifest copied to clipboard as JSON!");
              }}
              className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-amber-500 rounded border border-slate-700 hover:bg-slate-900 transition-all flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              Copy Slugs JSON
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

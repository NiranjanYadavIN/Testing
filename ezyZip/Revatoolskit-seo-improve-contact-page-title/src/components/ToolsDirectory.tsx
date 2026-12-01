import React from "react";
import { motion } from "motion/react";
import { Code, Search, ChevronDown } from "lucide-react";
import { TOOLS, CATEGORIES } from "../registry";
import { useI18n } from "../i18n/context";
import { getLocalizedTool, getLocalizedCategory } from "../i18n/seo";
import { matchToolWithSearch } from "../i18n/search-helper";

interface ToolsDirectoryProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  expandedToolsCats: Record<string, boolean>;
  setExpandedToolsCats: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  getCategoryDetails: (catId: string) => { desc: string; icon: any; bg: string };
  getIconComponent: (iconName: string) => any;
  navigate: (path: string) => void;
}

export default function ToolsDirectory({
  searchQuery,
  setSearchQuery,
  expandedToolsCats,
  setExpandedToolsCats,
  getCategoryDetails,
  getIconComponent,
  navigate
}: ToolsDirectoryProps) {
  const { t, lang, getLocalizedPath, bundle } = useI18n();

  return (
    <motion.div
      key="tools-directory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.08, ease: "easeOut" }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Header block */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
          <Code className="w-3.5 h-3.5 text-amber-600" />
          <span>{t("suiteBadge")}</span>
        </span>
        <h1 className="text-3.5xl sm:text-5xl font-display font-extrabold tracking-tight text-slate-905 mb-4">
          {t("directoryTitle")}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          {t("directorySubtitle")}
        </p>
      </div>

      {/* Search workspace */}
      <div className="relative max-w-xl mx-auto mb-8" id="search-container">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="block w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200/90 rounded-2xl text-slate-900 placeholder-slate-450 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all shadow-sm shadow-slate-100/50"
          id="tool-search-input"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs font-bold text-slate-500 hover:text-slate-900"
          >
            {t("clearSearch")}
          </button>
        )}
      </div>

      {/* Categoric Dynamic Accordion Workspaces */}
      <div className="space-y-6">
        {CATEGORIES.filter((cat) => cat.id !== "all").map((cat) => {
          const details = getCategoryDetails(cat.id);
          const locCat = getLocalizedCategory(cat.id, lang);
          const catName = locCat.name || cat.name;
          const catDesc = locCat.desc || details.desc;

          const categoryTools = TOOLS.filter((tool) => {
            const isOfCategory = tool.category.toLowerCase() === cat.id;
            const matchesSearch = matchToolWithSearch(tool, searchQuery, lang);
            return isOfCategory && matchesSearch;
          });

          // If search is active and this category doesn't have any matches, hide it
          if (searchQuery !== "" && categoryTools.length === 0) {
            return null;
          }

          // Categories default to expanded for crawlability and discovery, user can toggle collapse
          const isExpanded = searchQuery !== "" ? true : (expandedToolsCats[cat.id] === undefined ? true : expandedToolsCats[cat.id]);

          return (
            <div 
              key={cat.id} 
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                isExpanded ? "border-amber-500 shadow-md shadow-amber-500/5 ring-1 ring-amber-400/20" : "border-slate-200/80 hover:border-slate-300 hover:shadow-sm"
              }`}
              id={`tools-category-card-${cat.id}`}
            >
              <div
                onClick={() => {
                  if (searchQuery === "") {
                    setExpandedToolsCats((prev) => ({
                      ...prev,
                      [cat.id]: prev[cat.id] === undefined ? false : !prev[cat.id],
                    }));
                  }
                }}
                className={`p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between text-left select-none cursor-pointer group transition-colors ${
                  isExpanded ? "bg-slate-50/20" : "hover:bg-slate-50/30"
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center border flex-shrink-0 transition-transform group-hover:scale-105 duration-200 ${details.bg}`}>
                    {details.icon}
                  </div>
                  <div>
                    <div className="flex items-center flex-wrap gap-2">
                      <h3 className="text-lg font-display font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">
                        {catName}
                      </h3>
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full border border-slate-200/60">
                        {categoryTools.length} {categoryTools.length === 1 ? "Utility" : "Utilities"}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
                      {catDesc || details.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-4 sm:mt-0 flex items-center justify-end sm:justify-start space-x-3 text-xs font-bold text-slate-500">
                  {searchQuery !== "" ? (
                    <span className="text-[10px] font-mono text-amber-600 bg-amber-50 border border-amber-200/60 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Auto-expanded
                    </span>
                  ) : (
                    <>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-amber-500" : "group-hover:text-slate-700"
                        }`}
                      />
                    </>
                  )}
                </div>
              </div>

              <div className={`p-6 border-t border-slate-100 bg-slate-50/10 ${isExpanded ? "block" : "hidden"}`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryTools.map((tool) => {
                      const localizedTool = getLocalizedTool(tool, lang, bundle);
                      const toolUrl = getLocalizedPath(`/${tool.slug}`);
                      return (
                        <motion.a
                          key={tool.id}
                          href={toolUrl}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(toolUrl);
                          }}
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.12 }}
                          className="block bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col justify-between hover:border-amber-500/50 group/item"
                          id={`tool-card-dir-${tool.id}`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-4">
                              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100/80 flex items-center justify-center">
                                {getIconComponent(tool.icon)}
                              </div>
                              <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-550 px-2.5 py-1 rounded-full tracking-wider">
                                {catName}
                              </span>
                            </div>
                            <h4 className="text-base font-display font-extrabold text-slate-900 mb-2 group-hover/item:text-amber-500 transition-colors">
                              {localizedTool.name}
                            </h4>
                            <p className="text-slate-500 text-sm leading-relaxed mb-4">
                              {localizedTool.description}
                            </p>
                          </div>
                          <div className="flex items-center text-xs font-bold text-amber-600">
                            <span>{t("launchTool")}</span>
                            <span className="ml-1">→</span>
                          </div>
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
            </div>
          );
        })}
      </div>

      {/* Check if no matching tools found in any category */}
      {searchQuery !== "" &&
        TOOLS.filter((tool) =>
          tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.slug.toLowerCase().includes(searchQuery.toLowerCase())
        ).length === 0 && (
          <div className="text-center py-16 text-slate-400 font-medium">
            {t("noToolsFound")}
          </div>
        )}
    </motion.div>
  );
}


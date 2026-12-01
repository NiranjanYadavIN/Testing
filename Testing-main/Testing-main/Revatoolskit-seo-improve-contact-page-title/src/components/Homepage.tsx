import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Search, Sparkles, CheckCircle, Code, ArrowRight } from "lucide-react";
import { TOOLS, CATEGORIES } from "../registry";
import { useI18n } from "../i18n/context";
import { getLocalizedTool, getLocalizedCategory } from "../i18n/seo";

interface HomepageProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  filteredTools: any[];
  categoryWithCounts: any[];
  getIconComponent: (iconName: string) => any;
  navigate: (path: string) => void;
}

export default function Homepage({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  filteredTools,
  categoryWithCounts,
  getIconComponent,
  navigate
}: HomepageProps) {
  const { t, lang, getLocalizedPath, bundle } = useI18n();

  return (
    <motion.div
      key="brand-homepage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.08, ease: "easeOut" }}
      className="relative"
    >
      {/* Premium Hero Banner */}
      <div className="relative overflow-hidden bg-slate-950 text-white pt-24 pb-28 px-4 sm:px-6 lg:px-8">
        {/* Grid layout decoration */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[550px] h-[320px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6.5xl font-display font-extrabold tracking-tight leading-none mb-6">
            {t("heroTitle1")}<br /> {t("heroTitle2")} <span className="text-amber-500">{t("heroTitleHighlight")}</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
            {t("heroSubtitle")}
          </p>

          {/* Primary Call Action */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                document.getElementById("tools-directory-section")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm sm:text-base rounded-2xl shadow-lg hover:scale-102 hover:shadow-xl transition-all cursor-pointer flex items-center space-x-2"
              id="view-tools-cta"
            >
              <span>{t("exploreTools")}</span>
              <span className="text-lg">↓</span>
            </button>
            <button
              onClick={() => {
                document.getElementById("tools-directory-section")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs sm:text-sm font-semibold rounded-2xl tracking-wider uppercase transition-colors"
            >
              {t("allUtilities")}
            </button>
          </div>
        </div>
      </div>

      {/* Three Pillars Core Benefits Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-b border-slate-200/65">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col items-start hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 mb-4 font-bold">
              <CheckCircle className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 mb-2">{t("pillar1Title")}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              {t("pillar1Desc")}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col items-start hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100 mb-4">
              <Sparkles className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 mb-2">{t("pillar2Title")}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              {t("pillar2Desc")}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col items-start hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 mb-4">
              <Code className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 mb-2">{t("pillar3Title")}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              {t("pillar3Desc")}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Tools Directory Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="tools-directory-section">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Code className="w-3.5 h-3.5 text-amber-600" />
            <span>{t("suiteBadge")}</span>
          </span>
          <h2 className="text-3.5xl sm:text-5xl font-display font-extrabold tracking-tight text-slate-900 mb-4">
            {t("directoryTitle")}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {t("directorySubtitle")}
          </p>
        </div>

        {/* Search Workspace on Homepage */}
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
            id="tool-search-input-home"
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

        {/* Category buttons on Homepage */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categoryWithCounts.map((cat) => {
            const locCat = getLocalizedCategory(cat.id, lang);
            const catDisplayName = locCat.name || cat.name;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                  selectedCategory === cat.id
                    ? "bg-amber-500 text-white border-amber-600 shadow-md shadow-amber-500/10"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                }`}
                id={`category-home-${cat.id}`}
              >
                <span className="mr-1.5">{catDisplayName}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  selectedCategory === cat.id ? "bg-amber-600 text-amber-100 font-bold" : "bg-slate-100 text-slate-500"
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid lists on Homepage */}
        {filteredTools.length > 0 ? (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(searchQuery.trim() ? filteredTools : (filteredTools.length > 9 ? filteredTools.slice(0, 8) : filteredTools)).map((tool) => {
                const localizedTool = getLocalizedTool(tool, lang, bundle);
                const locCat = getLocalizedCategory(tool.category, lang);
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
                    className="block bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col justify-between hover:border-amber-500/50 group"
                    id={`tool-card-home-${tool.id}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100/80 flex items-center justify-center">
                          {getIconComponent(tool.icon)}
                        </div>
                        <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full tracking-wider">
                          {locCat.name || tool.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-display font-extrabold text-slate-900 mb-2 group-hover:text-amber-500 transition-colors">
                        {localizedTool.name}
                      </h3>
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

              {/* Explore More card */}
              {!searchQuery.trim() && filteredTools.length > 9 && (
                <motion.a
                  href={getLocalizedPath("/tools")}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(getLocalizedPath("/tools"));
                  }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.12 }}
                  className="block bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-2xl border border-amber-500/20 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col justify-between hover:border-amber-500 group/more-card"
                  id="explore-more-tools-grid-card"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-sm shadow-md">
                        +{filteredTools.length - 8}
                      </div>
                      <span className="text-[10px] font-bold uppercase bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full tracking-wider border border-amber-200/50">
                        {t("exploreTools")}
                      </span>
                    </div>
                    <h3 className="text-lg font-display font-extrabold text-slate-900 mb-2 group-hover/more-card:text-amber-600 transition-colors">
                      +{filteredTools.length - 8} {t("exploreMoreTools")}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4">
                      {t("siteDescription")}
                    </p>
                  </div>
                  <div className="flex items-center text-xs font-bold text-amber-600 group-hover/more-card:translate-x-1 transition-transform">
                    <span>{t("openDirectory")}</span>
                    <span className="ml-1">→</span>
                  </div>
                </motion.a>
              )}
            </div>

            {/* View All Directory Button below grid */}
            {filteredTools.length > 9 && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => navigate(getLocalizedPath("/tools"))}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
                  id="view-all-directory-btn"
                >
                  <span>{t("exploreAllTools")} ({TOOLS.length}+)</span>
                  <ArrowRight className="w-4 h-4 text-amber-500" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 text-slate-400 font-medium">
            {t("noToolsFound")}
          </div>
        )}
      </div>
    </motion.div>
  );
}


import { ToolItem } from "../types";
import { getLocalizedTool, getLocalizedCategory } from "./seo";
import { LanguageCode } from "./config";
import { SEO_DATA } from "../registry-seo";

/**
 * Normalizes text for accent-insensitive and diacritic-insensitive multilingual matching.
 * e.g., "générateur" -> "generateur", "cálculo" -> "calculo"
 */
export function normalizeSearchText(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove diacritics / accents
    .trim();
}

/**
 * Checks if a tool matches a search query across:
 * 1. English Name, Slug, Description & Category
 * 2. Localized Name & Description in current active language
 * 3. Localized Category in current active language
 * 4. Localized SEO keywords/heading/features if available
 * 5. Handles accents and multi-word token matching (all words match or substring match)
 */
export function matchToolWithSearch(
  tool: ToolItem,
  query: string,
  lang: LanguageCode | string
): boolean {
  if (!query || !query.trim()) return true;

  const normalizedQuery = normalizeSearchText(query);
  const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);

  const locTool = getLocalizedTool(tool, lang);
  const locCat = getLocalizedCategory(tool.category, lang);
  const seo = SEO_DATA[tool.id];

  // Collect all searchable strings for this tool in both English and active language
  const searchPool: string[] = [
    tool.name,
    tool.slug,
    tool.category,
    tool.description,
    locTool.name,
    locTool.description,
    locCat.name || "",
    locCat.desc || "",
    seo?.h1Heading || "",
    seo?.seoTitle || "",
    seo?.shortIntro || "",
    ...(seo?.features || []),
    ...(tool.features || [])
  ].filter(Boolean);

  // Combine and normalize the full search haystack
  const haystack = normalizeSearchText(searchPool.join(" "));

  // Direct substring match (supports full phrase query)
  if (haystack.includes(normalizedQuery)) {
    return true;
  }

  // Token-based match: every word in query should be present in the tool's haystack
  return queryTokens.every((token) => haystack.includes(token));
}

/**
 * Calculates a search relevance score for a tool against a query.
 * Higher score = more relevant, will appear at the top of search results.
 */
export function getSearchRelevanceScore(
  tool: ToolItem,
  query: string,
  lang: LanguageCode | string
): number {
  if (!query || !query.trim()) return 0;

  const normalizedQuery = normalizeSearchText(query);
  const locTool = getLocalizedTool(tool, lang);

  const normName = normalizeSearchText(tool.name);
  const normSlug = normalizeSearchText(tool.slug || tool.id);
  const normLocName = normalizeSearchText(locTool.name || "");
  const normId = normalizeSearchText(tool.id);

  let score = 0;

  // Exact match with name, slug, or ID
  if (normName === normalizedQuery || normLocName === normalizedQuery || normSlug === normalizedQuery || normId === normalizedQuery) {
    score += 1000;
  }

  // Name or slug starts with query
  if (normName.startsWith(normalizedQuery) || normLocName.startsWith(normalizedQuery) || normSlug.startsWith(normalizedQuery)) {
    score += 500;
  }

  // Name, slug, or ID contains full query
  if (normName.includes(normalizedQuery) || normLocName.includes(normalizedQuery) || normSlug.includes(normalizedQuery) || normId.includes(normalizedQuery)) {
    score += 250;
  }

  // High relevance keywords for text-to-file / txt file creator
  if (tool.id === "text-to-file" || tool.slug === "text-to-file") {
    if (
      normalizedQuery.includes("txt") || 
      normalizedQuery.includes("text to file") || 
      normalizedQuery.includes("text file") || 
      normalizedQuery.includes("file maker") || 
      normalizedQuery.includes("file creator")
    ) {
      score += 450;
    }
  }

  // Individual tokens matched in name
  const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);
  for (const token of queryTokens) {
    if (normName.includes(token) || normLocName.includes(token)) {
      score += 50;
    }
  }

  return score;
}

/**
 * Sorts tools by search relevance in descending order.
 */
export function sortToolsByRelevance(
  tools: ToolItem[],
  query: string,
  lang: LanguageCode | string
): ToolItem[] {
  if (!query || !query.trim()) return tools;
  return [...tools].sort((a, b) => {
    const scoreB = getSearchRelevanceScore(b, query, lang);
    const scoreA = getSearchRelevanceScore(a, query, lang);
    return scoreB - scoreA;
  });
}

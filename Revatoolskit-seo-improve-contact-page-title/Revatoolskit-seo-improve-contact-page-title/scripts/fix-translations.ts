import * as fs from "fs";
import * as path from "path";

const filePath = path.join(process.cwd(), "src/i18n/workspace-translations.ts");
let content = fs.readFileSync(filePath, "utf-8");

// Remove duplicate lines of randomize and splitView from interface
content = content.replace(/\n\s*randomize:\s*string;/g, (match, offset) => {
  // keep only the first occurrence
  return offset < 1000 ? match : "";
});

content = content.replace(/\n\s*splitView:\s*string;/g, (match, offset) => {
  return offset < 1500 ? match : "";
});

// Also remove duplicate properties inside language objects:
// If randomize: "..." or splitView: "..." appears after secureIsolationDesc, remove them
const lines = content.split("\n");
const cleanedLines: string[] = [];
let inLangBlock = false;
let seenInCurrentLang = new Set<string>();

for (let line of lines) {
  const langMatch = line.match(/^\s*([a-z]{2}):\s*\{/);
  if (langMatch) {
    seenInCurrentLang.clear();
  }
  
  const propMatch = line.match(/^\s*([a-zA-Z0-9_]+):/);
  if (propMatch) {
    const propName = propMatch[1];
    if (seenInCurrentLang.has(propName)) {
      // Duplicate, skip line
      continue;
    }
    seenInCurrentLang.add(propName);
  }

  cleanedLines.push(line);
}

fs.writeFileSync(filePath, cleanedLines.join("\n"), "utf-8");
console.log("Fixed duplicates in workspace-translations.ts");

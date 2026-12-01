import fs from 'fs';
import path from 'path';
import { TOOLS } from '../src/registry';
import { SEO_DATA } from '../src/registry-seo';

const seoDir = path.resolve(process.cwd(), 'src/data/seo');
if (!fs.existsSync(seoDir)) {
  fs.mkdirSync(seoDir, { recursive: true });
}

// Map tools to their categories
const toolCategoryMap = new Map<string, string>();
TOOLS.forEach(tool => {
  toolCategoryMap.set(tool.id, tool.category);
});

// Group SEO data by category
const categoryBuckets: Record<string, Record<string, any>> = {};

for (const [toolId, seoItem] of Object.entries(SEO_DATA)) {
  const cat = toolCategoryMap.get(toolId) || 'other';
  if (!categoryBuckets[cat]) {
    categoryBuckets[cat] = {};
  }
  categoryBuckets[cat][toolId] = seoItem;
}

// Write out each category file
for (const [catName, bucket] of Object.entries(categoryBuckets)) {
  const filePath = path.join(seoDir, `${catName}.ts`);
  const fileContent = `import { SeoData } from '../../types';

export const ${catName.toUpperCase().replace(/-/g, '_')}_SEO: Record<string, SeoData> = ${JSON.stringify(bucket, null, 2)};
`;
  fs.writeFileSync(filePath, fileContent, 'utf8');
  console.log(`Created ${filePath} with ${Object.keys(bucket).length} tools.`);
}

console.log("Successfully partitioned SEO data into modular files!");

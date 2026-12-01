import fs from 'fs';
import path from 'path';
import { TOOLS } from '../src/registry';

const toolsDir = path.resolve(process.cwd(), 'src/tools');
const existingFiles = new Set(fs.readdirSync(toolsDir).map(f => f.replace(/\.tsx?$/, '')));

console.log(`Total tools in registry: ${TOOLS.length}`);
console.log(`Total tool files in src/tools: ${existingFiles.size}`);

const missing: string[] = [];
for (const tool of TOOLS) {
  // Let's check common PascalCase names
  const pascalName = tool.id.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  if (!existingFiles.has(pascalName)) {
    missing.push(`ID: ${tool.id} -> expected: ${pascalName}`);
  }
}

if (missing.length > 0) {
  console.log(`Tools with non-standard PascalCase naming (${missing.length}):`);
  missing.forEach(m => console.log(m));
} else {
  console.log("All tool files match standard PascalCase naming 1:1!");
}

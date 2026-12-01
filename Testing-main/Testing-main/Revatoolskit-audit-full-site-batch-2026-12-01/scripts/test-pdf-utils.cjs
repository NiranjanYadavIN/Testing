const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync("src/lib/pdf-utils.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const moduleRef = { exports: {} };
vm.runInNewContext(compiled, { module: moduleRef, exports: moduleRef.exports });
const { parsePdfPageRanges, getPdfBaseName } = moduleRef.exports;

assert.deepEqual(
  JSON.parse(JSON.stringify(parsePdfPageRanges("1-3, 5, 3, 8-9", 10))),
  [1, 2, 3, 5, 8, 9],
);
assert.throws(() => parsePdfPageRanges("0", 10), /outside/i);
assert.throws(() => parsePdfPageRanges("3-2", 10), /outside/i);
assert.throws(() => parsePdfPageRanges("1--3", 10), /Invalid page range/i);
assert.throws(() => parsePdfPageRanges("1-11", 10), /outside/i);
assert.equal(getPdfBaseName("Annual.Report.PDF"), "Annual.Report");

console.log("PDF regression tests passed.");

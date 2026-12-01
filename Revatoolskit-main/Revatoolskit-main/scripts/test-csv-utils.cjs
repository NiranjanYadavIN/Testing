const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync("src/lib/csv-utils.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const moduleRef = { exports: {} };
vm.runInNewContext(compiled, { module: moduleRef, exports: moduleRef.exports });

const { detectCsvDelimiter, parseCsv, safeSpreadsheetCell, escapeCsvCell, uniqueCsvHeaders } = moduleRef.exports;

const sample = 'Name;Notes\r\n"Alice";"likes, pears"\r\n"Bob";"He said ""hello"""\r\n"Cy";"first line\r\nsecond line"\r\n';
assert.equal(detectCsvDelimiter(sample), ";");
assert.deepEqual(
  JSON.parse(JSON.stringify(parseCsv(sample, ";"))),
  [
    ["Name", "Notes"],
    ["Alice", "likes, pears"],
    ["Bob", 'He said "hello"'],
    ["Cy", "first line\r\nsecond line"],
  ],
);

assert.deepEqual(
  JSON.parse(JSON.stringify(parseCsv('name,note\nAlice,""\n', ","))),
  [["name", "note"], ["Alice", ""]],
);
assert.deepEqual(
  JSON.parse(JSON.stringify(parseCsv("\uFEFFid,value\n1,ok", ","))),
  [["id", "value"], ["1", "ok"]],
);
assert.throws(() => parseCsv('name,note\nAlice,"unfinished', ","), /unclosed quoted field/i);

assert.equal(safeSpreadsheetCell("=HYPERLINK(\"https://example.com\")"), "'=HYPERLINK(\"https://example.com\")");
assert.equal(safeSpreadsheetCell("-42"), "-42");
assert.equal(safeSpreadsheetCell("-1+2"), "'-1+2");
assert.equal(safeSpreadsheetCell("+cmd|/C calc"), "'+cmd|/C calc");
assert.equal(safeSpreadsheetCell("\n=1+1"), "'\n=1+1");
assert.equal(safeSpreadsheetCell("\t=1+1"), "'\t=1+1");
assert.equal(safeSpreadsheetCell("\uFEFF=1+1"), "'\uFEFF=1+1");
assert.equal(escapeCsvCell('He said "hello"', ","), '"He said ""hello"""');

assert.deepEqual(uniqueCsvHeaders(["id", "id", "", "id_2"]), ["id", "id_2", "column_3", "id_2_2"]);

console.log("CSV regression tests passed.");

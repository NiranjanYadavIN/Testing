const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync("src/lib/regex-utils.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const moduleRef = { exports: {} };
vm.runInNewContext(compiled, { module: moduleRef, exports: moduleRef.exports });
const { runRegexTest } = moduleRef.exports;

const emailResult = runRegexTest({
  pattern: "(\\w+)@(\\w+)\\.(\\w+)",
  flags: "g",
  testText: "a@example.com and b@example.org",
  substitution: "[$1 at $2]",
});
assert.equal(emailResult.matches.length, 2);
assert.equal(emailResult.matches[0].groups[0], "a");
assert.equal(emailResult.replacedText, "[a at example] and [b at example]");

const zeroLength = runRegexTest({
  pattern: "(?=.)",
  flags: "gu",
  testText: "A😀B",
  substitution: "|",
});
assert.equal(zeroLength.matches.length, 3);

assert.throws(() => runRegexTest({
  pattern: "[",
  flags: "g",
  testText: "text",
  substitution: "",
}));
assert.throws(() => runRegexTest({
  pattern: "a".repeat(257),
  flags: "g",
  testText: "text",
  substitution: "",
}), /256 characters/);

console.log("Regex regression tests passed.");

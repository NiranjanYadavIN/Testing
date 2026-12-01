const assert = require("node:assert/strict");
process.env.TZ = "America/New_York";
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync("src/lib/date-utils.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const moduleRef = { exports: {} };
vm.runInNewContext(compiled, { module: moduleRef, exports: moduleRef.exports });
const { parseLocalDateInput, calendarDateDifference, calendarDateTimeDifference, createLocalDateClamped } = moduleRef.exports;

const jan31 = parseLocalDateInput("2025-01-31");
const mar1 = parseLocalDateInput("2025-03-01");
assert.ok(jan31 && mar1);
assert.deepEqual(
  JSON.parse(JSON.stringify(calendarDateDifference(jan31, mar1))),
  { years: 0, months: 1, days: 1, totalDays: 29 },
);
assert.deepEqual(
  JSON.parse(JSON.stringify(calendarDateDifference(mar1, jan31))),
  { years: 0, months: 1, days: 1, totalDays: 29 },
);

const dec31 = parseLocalDateInput("2025-12-31");
const jan1 = parseLocalDateInput("2026-01-01");
assert.deepEqual(
  JSON.parse(JSON.stringify(calendarDateDifference(dec31, jan1))),
  { years: 0, months: 0, days: 1, totalDays: 1 },
);

const leapDay = parseLocalDateInput("2020-02-29");
const feb28 = parseLocalDateInput("2021-02-28");
assert.deepEqual(
  JSON.parse(JSON.stringify(calendarDateDifference(leapDay, feb28))),
  { years: 1, months: 0, days: 0, totalDays: 365 },
);

const start = new Date(2025, 0, 31, 18, 0);
const end = new Date(2025, 2, 1, 9, 0);
const dateTime = calendarDateTimeDifference(start, end);
assert.equal(dateTime.years, 0);
assert.equal(dateTime.months, 1);
assert.equal(dateTime.days, 0);
assert.equal(dateTime.hours, 15);
assert.equal(parseLocalDateInput("2025-02-30"), null);
assert.equal(createLocalDateClamped(2021, 1, 29).getDate(), 28);

const dstStart = new Date(2026, 2, 8, 1, 30);
const dstEnd = new Date(2026, 2, 8, 3, 30);
const dstDifference = calendarDateTimeDifference(dstStart, dstEnd);
assert.equal(dstDifference.days, 0);
assert.equal(dstDifference.hours, 1);
assert.equal(dstDifference.minutes, 0);

console.log("Date regression tests passed.");

const assert = require("node:assert/strict");
const Ajv = require("ajv");
const formatsModule = require("ajv-formats");
const addFormats = formatsModule.default || formatsModule;

const ajv = new Ajv({ allErrors: true, strict: false, allowUnionTypes: true });
addFormats(ajv);
const objectSchema = ajv.compile({
  type: "object",
  required: ["id"],
  properties: { id: { type: "integer" } },
});
assert.equal(objectSchema({ id: 12 }), true);
assert.equal(objectSchema({}), false);
assert.ok(objectSchema.errors && objectSchema.errors.length > 0);

assert.equal(ajv.compile({ type: "null" })(null), true);
assert.equal(ajv.compile({ type: "boolean" })(false), true);
assert.equal(ajv.compile({ type: "integer" })(0), true);
assert.throws(() => ajv.compile({ type: "not-a-json-type" }));
const emailSchema = ajv.compile({ type: "string", format: "email" });
assert.equal(emailSchema("user@example.com"), true);
assert.equal(emailSchema("not-an-email"), false);

console.log("JSON Schema regression tests passed.");

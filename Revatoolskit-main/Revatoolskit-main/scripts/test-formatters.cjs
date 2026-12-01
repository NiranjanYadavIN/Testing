const assert = require("node:assert/strict");

(async () => {
  const prettier = await import("prettier/standalone");
  const babelPlugin = await import("prettier/plugins/babel");
  const estreePlugin = await import("prettier/plugins/estree");
  const postcssPlugin = await import("prettier/plugins/postcss");
  const terser = await import("terser");
  const sqlFormatter = await import("sql-formatter");

  const jsSource = 'const message = "keep  // inside string"; function add(a,b){return a+b;}';
  const formattedJs = await prettier.format(jsSource, {
    parser: "babel",
    plugins: [babelPlugin, estreePlugin],
  });
  assert.ok(formattedJs.includes('keep  // inside string'));
  const minifiedJs = await terser.minify(jsSource, { compress: true, mangle: true });
  assert.ok(minifiedJs.code && minifiedJs.code.includes("keep  // inside string"));

  const cssSource = '.label{content:"a ; b";color:red}';
  const formattedCss = await prettier.format(cssSource, {
    parser: "css",
    plugins: [postcssPlugin],
  });
  assert.ok(formattedCss.includes('content: "a ; b"'));
  const cssoModule = await import("csso");
  const minifiedCss = (cssoModule.minify || cssoModule.default.minify)(cssSource).css;
  assert.ok(minifiedCss.includes("a ; b"));

  const sqlSource = "SELECT 'a  -- not comment', COUNT(*) FROM users WHERE id = 1; -- trailing comment";
  const formattedSql = sqlFormatter.format(sqlSource, {
    language: "sql",
    tabWidth: 2,
    keywordCase: "upper",
  });
  assert.ok(formattedSql.includes("'a  -- not comment'"));

  console.log("Formatter regression tests passed.");
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

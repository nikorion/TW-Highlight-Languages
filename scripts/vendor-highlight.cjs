#!/usr/bin/env node
"use strict";

// Copies highlight.js grammars from the @highlightjs/cdn-assets devDependency into
// src/highlight-languages/modules/, each with the TiddlyWiki header of a "highlight" module.
// The official Highlight plugin runs every module of that type with `hljs` in scope, and the
// published grammars end with `hljs.registerLanguage(…)`: nothing else to adapt.
// The version must match the highlight.js bundled in TiddlyWiki, so the script stops when
// the two differ. It also rewrites the version and copyright of both licence.tid files.

const fs = require("fs");
const path = require("path");

const LANGUAGES = ["apache", "autoit", "dos", "glsl", "latex", "nginx", "powershell"];

const ROOT = path.join(__dirname, "..");
const NODE_MODULES = path.join(ROOT, "node_modules");
const ASSETS = path.join(NODE_MODULES, "@highlightjs", "cdn-assets");
const MODULES = path.join(ROOT, "src", "highlight-languages", "modules");
const BUNDLED = path.join(NODE_MODULES, "tiddlywiki", "plugins", "tiddlywiki", "highlight", "files", "highlight.min.js");

const read = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");

function fail(message) {
  console.error(message);
  process.exit(1);
}

const version = JSON.parse(read(path.join(ASSETS, "package.json"))).version;
const bundled = (read(BUNDLED).match(/Highlight\.js v(\d+\.\d+\.\d+)/) || [])[1];
if (bundled !== version) {
  fail(`TiddlyWiki bundles highlight.js ${bundled}, @highlightjs/cdn-assets is ${version}: install the same version.`);
}

const grammars = LANGUAGES.map((name) => {
  const source = read(path.join(ASSETS, "languages", `${name}.min.js`)).trimEnd();
  if (!source.includes(`hljs.registerLanguage("${name}"`)) {
    fail(`${name}: the grammar no longer registers itself on hljs, check the new bundle shape.`);
  }
  return { name, source };
});

fs.mkdirSync(MODULES, { recursive: true });
for (const file of fs.readdirSync(MODULES)) {
  // The WikiText grammar comes from elsewhere: scripts/vendor-wikitext.cjs
  if (file !== "tiddlywiki.min.js") fs.rmSync(path.join(MODULES, file));
}
for (const { name, source } of grammars) {
  const header = [
    "/*\\",
    `title: $:/plugins/nikorion/highlight-languages/modules/${name}.min.js`,
    "type: application/javascript",
    "module-type: highlight",
    "\\*/",
    "",
  ].join("\n");
  fs.writeFileSync(path.join(MODULES, `${name}.min.js`), `${header}${source}\n`);
}

const copyright = (read(path.join(ASSETS, "LICENSE")).match(/^Copyright .*$/m) || [])[0];
if (!copyright) fail("Copyright line not found in the highlight.js licence.");
for (const lang of ["en-GB", "fr-FR"]) {
  const file = path.join(ROOT, "src", "highlight-languages", "language", lang, "licence.tid");
  const before = read(file);
  const marks = [/highlight\.js v\d+\.\d+\.\d+/, /^Copyright \(c\) 2006.*$/m];
  if (!marks.every((mark) => mark.test(before))) fail(`${file}: version or copyright line not found.`);
  fs.writeFileSync(file, before.replace(marks[0], () => `highlight.js v${version}`).replace(marks[1], () => copyright));
}

console.log(`highlight.js ${version}: ${LANGUAGES.join(", ")}`);

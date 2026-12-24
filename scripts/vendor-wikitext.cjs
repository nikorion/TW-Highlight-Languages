#!/usr/bin/env node
"use strict";

// Builds src/highlight-languages/modules/tiddlywiki.min.js: the WikiText analysis of the CodeMirror 6
// editor (repository TW-CodeMirror6, cloned in ../../oeyoews), turned into a highlight.js grammar by
// scripts/wikitext/grammar.js. Run it again whenever that analysis changes. The built file is
// committed: neither the CI nor the users of the plugin need the other repository.

const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const ROOT = path.join(__dirname, "..");
const EDITOR = path.join(ROOT, "..", "..", "oeyoews", "TW-CodeMirror6");
const ANALYSIS = path.join(EDITOR, "packages", "lang-tiddlywiki", "src", "wikitext.ts");
const OUTPUT = path.join(ROOT, "src", "highlight-languages", "modules", "tiddlywiki.min.js");
const LEZER = ["@lezer/common", "@lezer/highlight"];

const readJson = (...parts) => JSON.parse(fs.readFileSync(path.join(...parts), "utf8"));
const packageDir = (name) => path.join(ROOT, "node_modules", ...name.split("/"));

if (!fs.existsSync(ANALYSIS)) {
  console.error(`${ANALYSIS} not found: clone TW-CodeMirror6 there first.`);
  process.exit(1);
}
const editorVersion = readJson(EDITOR, "src", "tiddlywiki-codemirror-6", "plugin.info").version;

const { outputFiles } = esbuild.buildSync({
  entryPoints: [path.join(__dirname, "wikitext", "grammar.js")],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: "es2020",
  legalComments: "none",
  // One copy of Lezer, that of this repository, for the grammar and for the analysis
  alias: {
    ...Object.fromEntries(LEZER.map((name) => [name, packageDir(name)])),
    "@codemirror/language": path.join(__dirname, "wikitext", "codemirror-language.js"),
    "wikitext-analysis": ANALYSIS,
  },
});

const sources = [
  `TW-CodeMirror6 ${editorVersion}`,
  ...LEZER.map((name) => `${name} ${readJson(packageDir(name), "package.json").version}`),
].join(", ");
const header = [
  "/*\\",
  "title: $:/plugins/nikorion/highlight-languages/modules/tiddlywiki.min.js",
  "type: application/javascript",
  "module-type: highlight",
  "\\*/",
  `/*! WikiText grammar, built from ${sources} (MIT) */`,
  "",
].join("\n");
fs.writeFileSync(OUTPUT, `${header}${outputFiles[0].text.trimEnd()}\n`);
console.log(`WikiText, from ${sources}: ${Math.round(fs.statSync(OUTPUT).size / 1024)} kB`);

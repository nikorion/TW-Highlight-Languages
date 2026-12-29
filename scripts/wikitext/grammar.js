// WikiText for highlight.js, from the analysis of the CodeMirror 6 editor (TW-Editor), which itself
// starts from the parser of TiddlyWiki: a block has the same colours in the editor and in the
// tiddler shown. highlight.js lets a grammar emit its own tokens (__emitTokens), so none of its
// rules is used here.
//
// Two languages: "tiddlywiki", and "tw-filter" for a filter on its own. WikiText only reads a filter
// where something announces one ({{{ }}}, a filter attribute…): alone, [tag[x]] is plain text. An
// alias would not do, as highlight.js does not tell a grammar the name it was called by.
//
// Without $tw (static rendering by Node, where the modules of type "highlight" run apart from
// TiddlyWiki), there is no analysis of WikiText: the code stays whole, uncoloured. That of filters
// does not need $tw.

import { highlightTree, tagHighlighter, tags as t } from "@lezer/highlight";
import { filterTree, wikitextTags, wikitextTree } from "wikitext-analysis";

// The kinds of the editor, as those of highlight.js
const highlighter = tagHighlighter([
  { tag: t.processingInstruction, class: "punctuation" },
  { tag: t.blockComment, class: "comment" },
  { tag: [t.keyword, t.operatorKeyword], class: "keyword" },
  { tag: t.atom, class: "literal" },
  { tag: [t.macroName, t.function(t.variableName)], class: "title.function" },
  { tag: [t.variableName, t.special(t.variableName)], class: "variable" },
  { tag: t.definition(t.variableName), class: "title" },
  { tag: t.heading, class: "section" },
  { tag: t.strong, class: "strong" },
  { tag: t.emphasis, class: "emphasis" },
  { tag: t.strikethrough, class: "strikethrough" },
  { tag: wikitextTags.underline, class: "underline" },
  { tag: wikitextTags.superscript, class: "superscript" },
  { tag: wikitextTags.subscript, class: "subscript" },
  { tag: t.monospace, class: "code" },
  { tag: t.labelName, class: "symbol" },
  { tag: t.className, class: "selector-class" },
  { tag: [t.link, t.url], class: "link" },
  { tag: t.propertyName, class: "property" },
  { tag: t.string, class: "string" },
  { tag: t.special(t.string), class: "regexp" },
  { tag: t.attributeName, class: "attr" },
  { tag: [t.tagName, t.special(t.tagName)], class: "name" },
]);

// The name highlight.js knows a language by: a $$$ block gives a type (text/css), which the Highlight plugin maps
const languageName = (label, hljs) =>
  hljs.getLanguage(label)
    ? label
    : ($tw.wiki.getTiddlerText(`$:/config/HighlightPlugin/TypeMappings/${label}`) || "").trim();

// The parts in another language: ``` and $$$ blocks, <style>, <script>, style attributes
function nestedCode(tree, code, hljs) {
  const parts = [];
  tree.iterate({
    enter({ name, node, from, to }) {
      if (name === "InlineStyle") {
        parts.push({ from, to, language: "css" });
        return;
      }
      let language = "";
      let inside = "EmbeddedText";
      if (name === "CodeBlock" || name === "TypedBlock") {
        const label = node.getChild("CodeLanguage");
        language = label ? languageName(code.slice(label.from, label.to).trim().toLowerCase(), hljs) : "";
        inside = "CodeText";
      } else if (name === "StyleElement") {
        language = "css";
      } else if (name === "ScriptElement") {
        language = "javascript";
      }
      if (language && hljs.getLanguage(language)) {
        for (const { from, to } of node.getChildren(inside)) parts.push({ from, to, language });
      }
    },
  });
  return parts;
}

// Gives highlight.js the tokens of a tree, and the parts in another language to their own grammar
function emitTree(tree, code, emitter, hljs, nested = []) {
  const tokens = [];
  highlightTree(tree, highlighter, (from, to, classes) => {
    if (nested.some((part) => from < part.to && to > part.from)) return;
    // Several kinds at once (bold in a heading), the innermost last: one scope inside the other
    tokens.push({ from, to, scopes: [...new Set(classes.split(" "))] });
  });

  let pos = 0;
  const text = (to) => {
    if (to > pos) emitter.addText(code.slice(pos, to));
    pos = to;
  };
  for (const { from, to, scopes, language } of [...tokens, ...nested].sort((a, b) => a.from - b.from)) {
    if (from < pos) continue;
    text(from);
    if (language) {
      const result = hljs.highlight(code.slice(from, to), { language, ignoreIllegals: true });
      emitter.__addSublanguage(result._emitter, language);
      pos = to;
    } else {
      for (const scope of scopes) emitter.openNode(scope);
      text(to);
      for (let i = 0; i < scopes.length; i++) emitter.closeNode();
    }
  }
  text(code.length);
}

hljs.registerLanguage("tiddlywiki", (hljs) => ({
  name: "WikiText",
  aliases: ["wikitext", "tid", "tw", "wiki", "text/vnd.tiddlywiki", "text/x-tiddlywiki"],
  disableAutodetect: true,
  contains: [],
  __emitTokens(code, emitter) {
    if (typeof $tw === "undefined") {
      emitter.addText(code);
      return;
    }
    const tree = wikitextTree(code);
    emitTree(tree, code, emitter, hljs, nestedCode(tree, code, hljs));
  },
}));

hljs.registerLanguage("tw-filter", (hljs) => ({
  name: "TiddlyWiki filter",
  aliases: ["filter"],
  disableAutodetect: true,
  contains: [],
  __emitTokens(code, emitter) {
    emitTree(filterTree(code), code, emitter, hljs);
  },
}));

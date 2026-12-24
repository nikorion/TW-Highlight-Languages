// Stands for @codemirror/language in the build of the WikiText grammar: the analysis of the editor
// declares its folding, its indentation and its language data with it, which colouring does not use.

import { NodeProp } from "@lezer/common";

export const languageDataProp = new NodeProp();
export const foldNodeProp = new NodeProp();
export const indentNodeProp = new NodeProp();
export const foldService = { of: () => null };
export const defineLanguageFacet = () => null;
export const syntaxTree = () => null;
export class Language {}

# TW-Highlight-Languages

**English** · [Français](README.fr.md)

![Status](https://img.shields.io/badge/status-experimental-orange)
![TiddlyWiki](https://img.shields.io/badge/TiddlyWiki-%E2%89%A55.4.0-blue)

A TiddlyWiki plugin that adds 9 languages to the official Highlight plugin, which colours code blocks: WikiText (TiddlyWiki's own language), TiddlyWiki filters, PowerShell, Windows batch files, GLSL, AutoIt, LaTeX, nginx and Apache.

## Overview

The official plugin bundles highlight.js with 36 languages. It also runs every TiddlyWiki module of type `highlight` it finds, whichever plugin the module comes from. This plugin only ships such modules: it overrides nothing, and the official plugin stays unmodified.

| Language | Names to write after the backticks |
|---|---|
| WikiText | `tiddlywiki`, `wikitext`, `tid`, `tw`, `wiki` |
| TiddlyWiki filter on its own | `tw-filter`, `filter` |
| PowerShell | `powershell`, `ps`, `ps1`, `pwsh` |
| Windows batch files | `dos`, `bat`, `cmd` |
| GLSL | `glsl` |
| AutoIt | `autoit` |
| LaTeX | `latex`, `tex` |
| nginx | `nginx`, `nginxconf` |
| Apache | `apache`, `apacheconf` |

WikiText is read by TiddlyWiki's own parser, so the colours match what the wiki understands. It is coloured in the browser only: in a static page rendered by Node.js, the code stays plain.

Filters inside WikiText (`{{{ }}}`, a `filter` attribute) are coloured with it. `tw-filter` is for a block that holds only a filter: WikiText reads `[tag[x]]` alone as plain text.

## Installation

**Live demo**: [nikorion.github.io/TW-Highlight-Languages](https://nikorion.github.io/TW-Highlight-Languages/), to try the plugin before installing it.

**From the nikorion plugin library** (TiddlyWiki then offers each new version as an update):

1. On [nikorion.github.io/TW-Plugin-Library](https://nikorion.github.io/TW-Plugin-Library/), drag the **nikorion plugin library** button onto your wiki (once per wiki).
2. Open *Control Panel → Plugins → Get more plugins → Open plugin library*, choose the nikorion tab and install **Highlight Languages**.

**By hand**: download [`TW-Highlight-Languages-Plugin.json`](https://nikorion.github.io/TW-Highlight-Languages/TW-Highlight-Languages-Plugin.json) and drag it onto your wiki, then reload the page.

It requires TiddlyWiki 5.4.0 or later and the official Highlight plugin.

## Development

Clone [tw-dev](https://github.com/nikorion/tw-dev) next to this repository: `pnpm dev` runs it.

```sh
pnpm install
pnpm dev      # dev wiki with hot reload; the URL is printed on start
pnpm build    # dist/TW-Highlight-Languages-Plugin.json and docs/ (demo wiki)
```

`pnpm build` alone needs `TIDDLYWIKI_PLUGIN_PATH`: point it to `../tw-dev/.state/TW-Highlight-Languages/plugins`, created by `pnpm dev`.

The dev wiki takes the Folio theme from the local sources of [TW-Themes](https://github.com/nikorion/TW-Themes). The demo does not hold it: it loads the published theme when it opens (`demo/online-theme.tid`), and opens with Vanilla if it cannot.

## Updating highlight.js

The grammars in `src/highlight-languages/modules/`, except that of WikiText, are copied from the npm package `@highlightjs/cdn-assets`, never edited by hand. Their version must match the highlight.js bundled in TiddlyWiki; the script stops when it does not.

1. Update TiddlyWiki, then install the same version of highlight.js, for example `pnpm add -D -E @highlightjs/cdn-assets@11.11.1`.
2. Run `pnpm vendor:highlight`. It copies the grammars and updates the version in both licence tiddlers.

To add a language, add its highlight.js name to `LANGUAGES` in `scripts/vendor-highlight.cjs` and run the same command.

## Updating the WikiText grammar

`tiddlywiki.min.js` holds both `tiddlywiki` and `tw-filter`. It is built from the WikiText analysis of [TW-Editor](https://github.com/nikorion/TW-Editor), so that a block has the same colours in the editor and in the tiddler shown. `scripts/wikitext/grammar.js` turns the kinds of the editor into those of highlight.js.

After a change to that analysis, run `pnpm vendor:wikitext`. It needs the TW-Editor repository next to this one. The built file is committed: building the plugin does not need that repository.

## Credits

Grammars by the [highlight.js contributors](https://github.com/highlightjs/highlight.js), BSD 3-Clause licence. The WikiText grammar uses [Lezer](https://github.com/lezer-parser) by Marijn Haverbeke and the analysis of TW-Editor, derived from the CodeMirror 6 plugin of oeyoews, both under the MIT licence. Developed with assistance from Anthropic Claude for code, review and documentation.

## License

MIT License: see `LICENSE`. The licences of highlight.js and Lezer are in the plugin's `license` tab.

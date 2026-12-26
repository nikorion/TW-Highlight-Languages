# TW-Highlight-Languages

[English](README.md) · **Français**

![Status](https://img.shields.io/badge/status-experimental-orange)
![TiddlyWiki](https://img.shields.io/badge/TiddlyWiki-%E2%89%A55.4.0-blue)

Un plugin TiddlyWiki qui ajoute 9 langages au plugin officiel Highlight, chargé de colorer les blocs de code : WikiText (le langage de TiddlyWiki), filtres TiddlyWiki, PowerShell, fichiers de commandes Windows, GLSL, AutoIt, LaTeX, nginx et Apache.

## Présentation

Le plugin officiel embarque highlight.js avec 36 langages. Il exécute aussi tout module TiddlyWiki de type `highlight`, quel que soit le plugin qui le fournit. Ce plugin ne contient que des modules de ce type : il ne surcharge rien, et le plugin officiel reste intact.

| Langage | Noms à écrire après les accents graves |
|---|---|
| WikiText | `tiddlywiki`, `wikitext`, `tid`, `tw`, `wiki` |
| Filtre TiddlyWiki seul | `tw-filter`, `filter` |
| PowerShell | `powershell`, `ps`, `ps1`, `pwsh` |
| Fichiers de commandes Windows | `dos`, `bat`, `cmd` |
| GLSL | `glsl` |
| AutoIt | `autoit` |
| LaTeX | `latex`, `tex` |
| nginx | `nginx`, `nginxconf` |
| Apache | `apache`, `apacheconf` |

Le WikiText est lu par l’analyseur de TiddlyWiki : les couleurs suivent donc ce que le wiki comprend. Il n’est coloré que dans le navigateur : dans une page statique produite par Node.js, le code reste sans couleur.

Les filtres placés dans du WikiText (`{{{ }}}`, attribut `filter`) sont colorés avec lui. `tw-filter` sert à un bloc qui ne contient qu’un filtre : seul, `[tag[x]]` est du texte ordinaire en WikiText.

## Installation

**Démo en ligne** : [nikorion.github.io/TW-Highlight-Languages](https://nikorion.github.io/TW-Highlight-Languages/), pour essayer le plugin avant de l’installer.

**Depuis la bibliothèque de plugins nikorion** (TiddlyWiki propose ensuite chaque nouvelle version en mise à jour) :

1. Sur [nikorion.github.io/TW-Plugin-Library](https://nikorion.github.io/TW-Plugin-Library/), glissez le bouton **Bibliothèque de plugins nikorion** sur votre wiki (une fois par wiki).
2. Ouvrez *Panneau de configuration → Plugins → Obtenir d’autres plugins → Ouvrir la bibliothèque de plugins*, choisissez l’onglet nikorion et installez **Highlight Languages**.

**À la main** : téléchargez [`TW-Highlight-Languages-Plugin.json`](https://nikorion.github.io/TW-Highlight-Languages/TW-Highlight-Languages-Plugin.json) et glissez-le sur votre wiki, puis rechargez la page.

Le plugin nécessite TiddlyWiki 5.4.0 ou plus récent et le plugin officiel Highlight.

## Développement

Clonez [tw-dev](https://github.com/nikorion/tw-dev) à côté de ce dépôt : la commande `pnpm dev` l’exécute.

```sh
pnpm install
pnpm dev      # wiki de dev avec rechargement à chaud ; l'URL s'affiche au démarrage
pnpm build    # dist/TW-Highlight-Languages-Plugin.json et docs/ (wiki de démo)
```

La commande `pnpm build` seule a besoin de la variable `TIDDLYWIKI_PLUGIN_PATH` : faites-la pointer sur `../tw-dev/.state/TW-Highlight-Languages/plugins`, créé par `pnpm dev`.

Le wiki de dev prend le thème Folio dans les sources locales de [TW-Themes](https://github.com/nikorion/TW-Themes). La démo ne le contient pas : elle charge le thème publié à son ouverture (`demo/online-theme.tid`), et s’ouvre avec Vanilla si elle n’y parvient pas.

## Mettre à jour highlight.js

Les grammaires de `src/highlight-languages/modules/`, sauf celle du WikiText, sont copiées du paquet npm `@highlightjs/cdn-assets`, jamais modifiées à la main. Leur version doit être celle du highlight.js embarqué dans TiddlyWiki ; sinon, le script s’arrête.

1. Mettez TiddlyWiki à jour, puis installez la même version de highlight.js, par exemple `pnpm add -D -E @highlightjs/cdn-assets@11.11.1`.
2. Lancez `pnpm vendor:highlight`. Le script copie les grammaires et met à jour la version dans les deux tiddlers de licence.

Pour ajouter un langage, ajoutez son nom highlight.js à la liste `LANGUAGES` de `scripts/vendor-highlight.cjs`, puis lancez la même commande.

## Mettre à jour la grammaire du WikiText

Le fichier `tiddlywiki.min.js` contient `tiddlywiki` et `tw-filter`. Il est construit à partir de l’analyse du WikiText de [TW-Editor](https://github.com/nikorion/TW-Editor) : un bloc a ainsi les mêmes couleurs dans l’éditeur et dans le tiddler affiché. Le fichier `scripts/wikitext/grammar.js` traduit les catégories de l’éditeur en celles de highlight.js.

Après une modification de cette analyse, lancez `pnpm vendor:wikitext`. La commande a besoin du dépôt TW-Editor à côté de celui-ci. Le fichier construit est versionné : la construction du plugin se passe de ce dépôt.

## Crédits

Grammaires des [contributeurs de highlight.js](https://github.com/highlightjs/highlight.js), sous licence BSD à 3 clauses. La grammaire du WikiText utilise [Lezer](https://github.com/lezer-parser), de Marijn Haverbeke, et l’analyse de TW-Editor, dérivée du plugin CodeMirror 6 d’oeyoews, tous deux sous licence MIT. Développé avec l’aide d’Anthropic Claude pour le code, la relecture et la documentation.

## Licence

Licence MIT : voir `LICENSE`. Les licences de highlight.js et de Lezer se trouvent dans l’onglet `license` du plugin.

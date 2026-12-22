# TW-Highlight-Languages

[English](README.md) · **Français**

![Status](https://img.shields.io/badge/status-experimental-orange)
![TiddlyWiki](https://img.shields.io/badge/TiddlyWiki-%E2%89%A55.4.0-blue)

Un plugin TiddlyWiki qui ajoute 7 langages au plugin officiel Highlight, chargé de colorer les blocs de code : PowerShell, fichiers de commandes Windows, GLSL, AutoIt, LaTeX, nginx et Apache.

## Présentation

Le plugin officiel embarque highlight.js avec 36 langages. Il exécute aussi tout module TiddlyWiki de type `highlight`, quel que soit le plugin qui le fournit. Ce plugin ne contient que des modules de ce type : il ne surcharge rien, et le plugin officiel reste intact.

| Langage | Noms à écrire après les accents graves |
|---|---|
| PowerShell | `powershell`, `ps`, `ps1`, `pwsh` |
| Fichiers de commandes Windows | `dos`, `bat`, `cmd` |
| GLSL | `glsl` |
| AutoIt | `autoit` |
| LaTeX | `latex`, `tex` |
| nginx | `nginx`, `nginxconf` |
| Apache | `apache`, `apacheconf` |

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

## Mettre à jour highlight.js

Les grammaires de `src/highlight-languages/modules/` sont copiées du paquet npm `@highlightjs/cdn-assets`, jamais modifiées à la main. Leur version doit être celle du highlight.js embarqué dans TiddlyWiki ; sinon, le script s’arrête.

1. Mettez TiddlyWiki à jour, puis installez la même version de highlight.js, par exemple `pnpm add -D -E @highlightjs/cdn-assets@11.11.1`.
2. Lancez `pnpm vendor:highlight`. Le script copie les grammaires et met à jour la version dans les deux tiddlers de licence.

Pour ajouter un langage, ajoutez son nom highlight.js à la liste `LANGUAGES` de `scripts/vendor-highlight.cjs`, puis lancez la même commande.

## Crédits

Grammaires des [contributeurs de highlight.js](https://github.com/highlightjs/highlight.js), sous licence BSD à 3 clauses. Développé avec l’aide d’Anthropic Claude pour le code, la relecture et la documentation.

## Licence

Licence MIT : voir `LICENSE`. La licence de highlight.js se trouve dans l’onglet `license` du plugin.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the project

No build step required. Open `index.html` directly in a browser, or serve it locally:

```bash
# Python (any directory)
python3 -m http.server 8080

# Node (if npx is available)
npx serve .
```

## Architecture

Plain HTML/CSS/JS — no framework, no bundler, no package manager.

```
index.html          — single page; all markup is static except #newsGrid
css/
  reset.css         — minimal modern reset (box-sizing, list, link, button)
  style.css         — all visual styles; references CSS custom properties for theming
js/
  main.js           — all runtime behaviour (data, rendering, tabs, dark mode, search)
```

### Theming (dark / light mode)

CSS custom properties are declared in `:root` (light values) and overridden in
`[data-theme="dark"]` (on `<html>`). Every colour, shadow, and background in
`style.css` uses a `--var`. JavaScript toggles `data-theme` on
`document.documentElement` and persists the choice to `localStorage`.  
First-visit default: `prefers-color-scheme` media query.

Icons swap via `.icon-moon` / `.icon-sun` display rules tied to `[data-theme="dark"]`.

### News cards (JS-driven)

`js/main.js` holds a `NEWS` object whose keys match the `data-tab` attribute on
each GNB `<button>`. Calling `renderCards(tab)` replaces `#newsGrid`'s children
with `<article class="news-card">` elements built from that tab's array.

Card thumbnail colours are CSS `linear-gradient`s generated from each item's
`color` field — no external images needed.

### GNB tab switching

A single delegated `click` listener on `#gnbList` catches all tab buttons,
updates `active` / `aria-selected` state, then calls `renderCards(tab)`.

### Search

The form submits to `https://search.naver.com/search.naver?query=…` in a new
tab (`noopener,noreferrer`). No API calls are made.

## Key CSS conventions

| Token | Purpose |
|---|---|
| `--primary` / `--primary-hover` | Naver green (`#03C75A`) + darker hover |
| `--h-header` / `--h-gnb` | Heights used for `position: sticky` `top:` offsets |
| `--max-w` | Max content width (`1200px`) |
| `--duration` / `--ease` | Shared transition values |

Responsive breakpoints: `≤ 1024px` → 2-column grid; `≤ 640px` → 1-column grid.
The GNB list is horizontally scrollable (`overflow-x: auto`) on small screens.

## Adding a new GNB tab

1. Add a `<li>/<button data-tab="탭이름">` to `#gnbList` in `index.html`.
2. Add a matching key + items array to the `NEWS` object in `js/main.js`.

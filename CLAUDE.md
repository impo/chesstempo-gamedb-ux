# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Userstyle for https://chesstempo.com/game-database/ (light theme, logged in). The user's main screen is maximized Chrome on 2560×1440 (viewport 2560×1271), but the package is shared, so layout must use relative units and work at any width. Sass is compiled and injected by a Tampermonkey userscript. Scope is capped at a Chrome extension. The phased plan, status and human checkpoints are in `PLAN.md`.

## Commands
- `npm run build`: compiles `src/main.scss` → `dist/ct-css.css` and `dist/ct-css.user.js` (header + CSS string + body). Exits non-zero on Sass errors, including failed contrast assertions.
- `npm run watch`: rebuilds on changes to `src/` or `userscript/`.
- New PowerShell sessions may need PATH refreshed before `node`/`git` resolve. Git Bash has no `npm`/`node` on PATH; use `"/c/Program Files/nodejs/node.exe" build.mjs`.

## Architecture
- **Scoping:** `main.scss` loads every partial with `meta.load-css` inside `html.ctux`, so all output is prefixed with that class. `userscript/body.js` adds the class, and Alt+Shift+C toggles it. That toggle is how before/after screenshots are taken in the same tab. Never write a rule outside this scope. ChessTempo owns the `ct-` namespace for both classes and custom properties (`.ct-gdb-*`, `--ct-size` and so on), so every identifier we add uses `ctux`.
- **Page structure:** the panels are `.ct-gdb-*` items in the named grid on `.ct-gdb-gameview-container` (areas: playersummary, openingsummary, quicksearch, boardmovelist, movelist, openingname, opex, analysis, gameslist). The site has its own breakpoints at 740px and 550px.
- **Layout breakpoint:** one width-only breakpoint, `tokens.$three-col-min` (75em). From there up `_layout.scss` puts search/explorer left, board center, move list/engine right, and the games list fills the remaining viewport (`--ctux-games-top`, kept current by a ResizeObserver in `body.js`). Below it ChessTempo's layout applies. In every layout the opening name panel shares the `opex` area, overlaid on the explorer's heading row, so its own `openingname` row collapses.
- **Injection:** ChessTempo's CSP blocks inline `<style>`, so `GM_addStyle` silently does nothing. `body.js` uses a constructable stylesheet (`document.adoptedStyleSheets`), which cascades after every page stylesheet, so ties go to us. To check the sheet is live: `document.adoptedStyleSheets.length` > 0.
- **Behaviors in `body.js`:** a few things CSS can't do live in the userscript, each inert while `ctux` is off: one user-page format's details open at a time (trusted clicks only, so its own clicks don't cascade), marking cut-off games-list entries (`data-ctux-clipped`) on hover so the site's popup shows only for those, and centering dialogs vertically as they open, resize or are repositioned by the site, until dragged by the header (after a drag, only keeping them in view). Prefer CSS; add script only when a rule can't express it.
- **BeerCSS sizing:** buttons take their height from `--_size`, form fields from `--_input` (field, select and arrow centering all follow it), icons from `--_size` on the `<i>`. Outlined labeled fields clip a notch out of the control's top border for the label (`clip-path` on `.field.label.border > select`). Padding helpers (`.small-padding` and so on) set `--_padding` with `!important`, so override that variable rather than `padding`. A `nav` (or `.field`, `p`, `fieldset`…) that follows a sibling gets an `!important` top margin from BeerCSS's sibling-spacing rule: zero it with `!important` when putting a heading and its choices on one line. `.medium-width` and the other width helpers are `!important` too.
- **BeerCSS `[class*=-round]`:** any class containing "-round" (the game header's `ct-game-header-event-site-round-eco-year`) gets a 2rem radius via `--_round` (with `!important`); harmless until the element clips (`overflow: hidden`), then it cuts an oval. Zero `--_round` on it.
- **Site CSS:** the stylesheets are cross-origin, so `cssRules` throws, but `fetch(sheet.href)` from the page works. Grep the text to find the rule (and any `!important`) you need to override.
- **Theme variables:** the site is BeerCSS / Material 3. `--primary`, `--secondary`, `--tertiary` and so on are defined at `.ct-beer-theme.light`. Override them on `body.ct-beer-theme.light`, which beats it and also keeps light-theme values out of dark mode. BeerCSS helpers (`.grey-text`, `.small-margin`, `.margin`, `.surface-container-highest`) are `!important`.
- **Contrast is a build-time check:** add every color as a `(fg, bg, min-ratio)` entry in `$pairs` in `src/_tokens.scss`. `assert-contrast` (in `_functions.scss`) fails the build below the minimum. Partials use the emitted `--ctux-<name>-fg/-bg` custom properties, never raw colors. The same goes for spacing (`--ctux-space-*`) and font sizes (`--ctux-fs-*`).
- **Partials map to goals:** `_contrast.scss` (WCAG AA), `_layout.scss` (grid and panel stability), `_density.scss` (control sizing, games list, game header crossfade), `_dialog.scss` (modal dialogs: type sizes everywhere; grids for the game search form, used by Advanced Search and the games list settings, from the wide breakpoint; Setup Board, Board details, Keyboard Shortcuts, and the Settings and Board Settings preference forms, which share one rule set, at any width).
- **Dev loop:** install `userscript/dev.user.js` in Tampermonkey (needs "Allow access to file URLs"). It `@require`s the local `dist/ct-css.user.js`, so a rebuild plus a page reload shows changes.
- **Verification:** `tools/audit.js` defines `window.ctAudit({ content: [selectors], rows: selector })`. Inject it with the Chrome JS tool and run it with the style on and off. It reports AA failures grouped by class signature, center offset of the content blocks, and fully visible row count. For dynamic panels (engine), sample positions with a MutationObserver while it runs.

## Testing cautions
- The user's site settings live in localStorage (`board-gdb:options`, `analysis-panel:options`). Save them before changing anything (board size, # Lines) and restore them afterwards.
- A maximized Chrome window can't be resized by the tools; test other widths when the user resizes.
- Focus inputs via JS before typing. Open dialogs only to inspect them: switch tabs and scroll, but close with the × and never press Ok, Use Position or another button that applies or saves (Settings saves account settings). Avoid controls that save game data.
- The site remembers which user-page format details are open; close any you opened before finishing.
- Clicks in the first few seconds after load can be ignored by the site; wait about 6s before clicking.
- The JS tool's output is withheld ("[BLOCKED: Cookie/query string data]") when it contains URL- or cookie-like text; return counts or sanitized strings.
- Screenshot coordinates are CSS px × (frame width / innerWidth); the frame is reported with each screenshot and depends on the window size (1568 wide at 2560, 1200 at 1513). After a scaled screenshot, take a full-size one before using coordinates for clicks or zooms.

## Conventions
- Target the site's stable semantic classes. Merge shared declarations with `:is()`, keep specificity low with `:where()`, and comment every `!important` (only to beat inline styles or the site's own `!important`).
- Each change ends with before/after screenshots and numbers shown to the user, plus a commit that includes the rebuilt `dist/` alongside `src/`.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Userstyle for https://chesstempo.com/game-database/ (light theme, logged in, maximized Chrome on 2560×1440: the viewport is 2560×1271 and is the only width to design for). Sass is compiled and injected by a Tampermonkey userscript. Scope is capped at a Chrome extension. The phased plan and human checkpoints are in `PLAN.md`.

## Commands
- `npm run build`: compiles `src/main.scss` → `dist/ct-css.css` and `dist/ct-css.user.js` (header + CSS string + body). Exits non-zero on Sass errors.
- `npm run watch`: rebuilds on changes to `src/` or `userscript/`.
- New PowerShell sessions may need PATH refreshed before `node`/`git` resolve.

## Architecture
- **Scoping:** `main.scss` loads every partial with `meta.load-css` inside `html.ctux`, so all output is prefixed with that class. `userscript/body.js` adds the class, and Alt+Shift+C toggles it. That toggle is how before/after screenshots are taken in the same tab. Never write a rule outside this scope. ChessTempo owns the `ct-` namespace for both classes and custom properties (`.ct-gdb-*`, `--ct-size` and so on), so every identifier we add uses `ctux`. The page's panels are `.ct-gdb-*` items in the named grid on `.ct-gdb-gameview-container`, which is the hook for layout work.
- **Injection:** ChessTempo's CSP blocks inline `<style>`, so `GM_addStyle` silently does nothing. `body.js` uses a constructable stylesheet (`document.adoptedStyleSheets`), which cascades after every page stylesheet, so ties go to us. To check the sheet is live: `document.adoptedStyleSheets.length` > 0.
- **Theme variables:** the site is BeerCSS / Material 3. `--primary`, `--secondary`, `--tertiary` and so on are defined at `.ct-beer-theme.light` specificity in a cross-origin sheet you can't inspect. Override them on `body.ct-beer-theme.light`, which beats it and also keeps light-theme values out of dark mode. BeerCSS color helpers (`.grey-text` and similar) are `!important`.
- **Contrast is a build-time check:** add every color as a `(fg, bg, min-ratio)` entry in `$pairs` in `src/_tokens.scss`. `assert-contrast` (in `_functions.scss`) fails the build below the minimum. Partials use the emitted `--ctux-<name>-fg/-bg` custom properties, never raw colors. The same goes for spacing (`--ctux-space-*`) and font sizes (`--ctux-fs-*`).
- **Partials map to goals:** `_contrast.scss` (WCAG AA), `_layout.scss` (center primary content), `_density.scss` (spacing/row density).
- **Dev loop:** install `userscript/dev.user.js` in Tampermonkey (needs "Allow access to file URLs"). It `@require`s the local `dist/ct-css.user.js`, so a rebuild plus a page reload shows changes.
- **Verification:** `tools/audit.js` defines `window.ctAudit({ content: [selectors], rows: selector })`. Inject it with the Chrome JS tool and run it with the style on and off. It reports AA failures grouped by class signature, center offset of the content blocks, and fully visible row count.

## Conventions
- Target the site's stable semantic classes. Merge shared declarations with `:is()`, keep specificity low with `:where()`, and comment any `!important` (only for overriding inline styles).
- Each phase ends with before/after screenshots and audit numbers shown to the user, plus a commit.

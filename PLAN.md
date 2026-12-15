# ct-css: project plan

A userstyle for https://chesstempo.com/game-database/. It's written in Sass, compiled to CSS and injected by a Tampermonkey userscript.

## Goals
1. **Contrast:** every text and UI-component pair meets WCAG 2.2 AA (4.5:1 for body text, 3:1 for large text and non-text UI).
2. **Centering:** the board sits in the center of the viewport, flanked by the search/explorer and move-list/engine panels.
3. **Density:** tighter, consistent spacing and arrangement so more rows and data fit on screen without hurting legibility, and nothing shifts while the engine runs.

## Target
- Light theme, logged in. Primary screen: maximized Chrome on 2560×1440 (viewport 2560×1271).
- The package is meant to be shared, so layout uses relative units and must hold at any width. The only breakpoint is width-based: the three-column layout applies from 75em; below that ChessTempo's own layout takes over, with our contrast and density rules still applied.
- Nothing on the page is off-limits. Only the logo image is exempt from contrast; the "ChessTempo" wordmark is not.

## Delivery
- **Default: a Tampermonkey userscript.** It uses `@match https://chesstempo.com/game-database*` and `@grant none`. ChessTempo's CSP blocks inline `<style>` (so `GM_addStyle` does nothing); the script adopts a constructable stylesheet instead. The build writes the CSS into `dist/ct-css.user.js`.
- **Ceiling: a Chrome MV3 extension.** It would contain only a `manifest.json` with a `content_scripts.css` entry. We only build it if Tampermonkey turns out to be a blocker.
- **Toggle:** the userscript adds `html.ctux` to the page, and every rule is scoped under that class. Alt+Shift+C flips the class, so before/after screenshots come from the same tab and the same game state.

## Layout
```
src/
  main.scss          # entry; loads partials inside html.ctux
  _tokens.scss       # color pairs, spacing/type scales, breakpoint → CSS custom properties
  _functions.scss    # WCAG contrast-ratio function and build-time assertion
  _contrast.scss     # color and weight overrides (goal 1)
  _layout.scss       # three-column grid, panel stability (goal 2)
  _density.scss      # control sizing, games list compaction (goal 3)
userscript/
  header.js          # Tampermonkey metadata
  body.js            # adopts the stylesheet, toggle, games-list offset tracking
  dev.user.js        # dev loader that @requires the local build
tools/audit.js       # in-page snippet: contrast audit, layout metrics
build.mjs            # sass compile → dist/ct-css.css and dist/ct-css.user.js
```

## Selector and code rules
- Target the site's stable semantic classes. Never target generated or hashed class names or deep structural chains.
- Merge selectors that share declarations with `:is()`. Keep specificity low with `:where()`, and raise it only where the site's own rules need to be overridden.
- Use `!important` only to beat inline styles or the site's own `!important` rules (BeerCSS helpers such as `.small-margin`, `.margin`, `.surface-container-highest`, and some table rules), and comment each place it is used.
- Every color comes from a token pair (`fg`/`bg`). `_functions.scss` computes the WCAG ratio at compile time and fails the build with `@error` if any pair is below its threshold.
- Use one spacing scale and one type scale. No magic numbers in partials.

## Phases (each ends at a human checkpoint)
| # | Phase | Status | Result |
|---|-------|--------|--------|
| 0 | Tooling | Done | Sass build, userscript with toggle, dev loader |
| 1 | Recon | Done | Ranking: games list/density, centering, contrast, controls; board coordinates dropped |
| 2 | Contrast | Done | 414 failing elements → 0 (wordmark fixed later via `.primary-text`) |
| 3 | Centering | Done | Board center offset −978px → −4px at 2560; three columns from 75em |
| 4 | Density | Done | Games visible at 2560×1271: 1 → 12, scrolling under a sticky header; stable engine panel |
| 5 | Consistency pass | Next | Merge duplicate selectors, check hover/focus/active states and visible focus rings, final review, tag v1 |

Follow-ups after Phase 4 review: square games-list cells, engine lines no longer resize columns or the panel, engine text at regular weight with AA score and game-match colors, plain mode-switcher background, move list sized to its content.

## Visual comparison loop (per change)
1. Claude in Chrome opens the page in a new tab. Window size is whatever the user has set; a maximized window can't be resized by the tools.
2. Screenshot with the toggle off, then on.
3. Measure with the JS tool: contrast failures, center offset, visible row count, panel overlaps, and layout stability over time where relevant.
4. Show the user the pair and the numbers, iterate on feedback, then commit.

## Known limits
- Engine panel height still varies in wrapped-lines mode, and grows once when a multi-line (# Lines > 1) analysis starts.
- Narrow widths (below 75em) have had lighter testing than 2560.

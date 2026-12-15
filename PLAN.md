# ct-css: project plan

A userstyle for https://chesstempo.com/game-database/. It's written in Sass, compiled to CSS and injected by a Tampermonkey userscript.

## Goals
1. **Contrast:** every text and UI-component pair meets WCAG 2.2 AA (4.5:1 for body text, 3:1 for large text and non-text UI).
2. **Centering:** the board, game list and search controls sit in the center of the viewport instead of hugging an edge.
3. **Density:** tighter, consistent spacing and arrangement so more rows and data fit on screen without hurting legibility.

## Delivery
- **Default: a Tampermonkey userscript.** It uses `@match https://chesstempo.com/game-database/*` and injects the compiled CSS with `GM_addStyle`. The build step writes the CSS into `dist/ct-css.user.js`.
- **Ceiling: a Chrome MV3 extension.** It would contain only a `manifest.json` with a `content_scripts.css` entry. We only build it if Tampermonkey turns out to be a blocker.
- **Toggle:** the userscript adds `html.ctux` to the page, and every rule is scoped under that class. Alt+Shift+C flips the class, so before/after screenshots come from the same tab and the same game state.

## Layout
```
src/
  main.scss          # entry; @use's partials, wraps everything in html.ctux
  _tokens.scss       # color pairs, spacing scale, type scale → CSS custom properties
  _contrast.scss     # color overrides (goal 1)
  _layout.scss       # centering / grid (goal 2)
  _density.scss      # spacing, row height, table compaction (goal 3)
  _functions.scss    # WCAG contrast-ratio function
userscript/header.js # Tampermonkey metadata + toggle
tools/audit.js       # in-page snippet: computed-color contrast audit, layout metrics
build.ps1            # sass compile → splice into dist/ct-css.user.js
shots/               # before/after screenshots per checkpoint
```

## Selector and code rules
- Target the site's stable semantic classes. Never target generated or hashed class names or deep structural chains.
- Merge selectors that share declarations with `:is()`. Keep specificity low with `:where()`, and raise it only where the site's own rules need to be overridden.
- Don't use `!important` unless the site sets inline styles, and comment each place it is used.
- Every color comes from a token pair (`fg`/`bg`). `_functions.scss` computes the WCAG ratio at compile time and fails the build with `@error` if any pair is below its threshold.
- Use one spacing scale (for example 4/8/12/16/24) and one type scale. No magic numbers in partials.

## Phases (each ends at a human checkpoint)
| # | Phase | Output | Checkpoint |
|---|-------|--------|------------|
| 0 | Tooling | Sass installed, build script, userscript skeleton with toggle, installed in Tampermonkey | You confirm the toggle works on the live page |
| 1 | Recon | DOM/class inventory, baseline screenshots at 1366×768 and 1920×1080, contrast-audit table of failing pairs, layout measurements (content offset from center, rows visible above the fold) | You rank the problems and flag areas to leave alone |
| 2 | Contrast | Tokens and `_contrast.scss`; audit re-run with zero AA failures | Side-by-side screenshots plus the audit diff |
| 3 | Centering | `_layout.scss` with a centered max-width grid that also handles narrow widths | Before/after at both viewports |
| 4 | Density | `_density.scss`; metric: number of game rows visible above the fold, before vs. after | Before/after with row counts |
| 5 | Consistency pass | Merge duplicate selectors, check hover/focus/active states, check visible focus rings | Final review, then tag v1 |

## Visual comparison loop (per change)
1. Claude in Chrome opens the page in a new tab at a fixed window size.
2. Screenshot with the toggle off, then on. Save both to `shots/<phase>/<viewport>-{before,after}.png`.
3. Run `tools/audit.js` with the JS tool to get numbers: contrast failures, center offset, visible row count.
4. Show you the pair and the numbers, then iterate on your feedback before moving to the next phase.

## Resources needed (not available in this session)
- **Claude in Chrome tools:** the `mcp__claude-in-chrome__*` tools aren't connected right now. Open Chrome with the extension signed in and allow chesstempo.com, then restart or reconnect the session.
- **Sass compiler:** Node/npm aren't installed. Either install Node LTS (`winget install OpenJS.NodeJS.LTS`, then `npm i -D sass`) or install the standalone Dart Sass binary (`winget install --id=dart-lang.sass` or `choco install sass`). Node is better if we later want a watch script or an extension zip step.
- **Git (recommended):** a commit per checkpoint makes each before/after easy to revert: `winget install Git.Git`.
- **Optional:** Lighthouse or axe DevTools in Chrome, to cross-check the contrast audit.

## Open questions
- Which ChessTempo theme (light or dark) and which board/piece set do you use? The contrast tokens depend on it.
- Logged in or out? Logged-in pages may show extra panels.
- What's your main screen resolution, so we can prioritize one viewport?
- Are there page areas to leave untouched (ads, header, the board itself)?

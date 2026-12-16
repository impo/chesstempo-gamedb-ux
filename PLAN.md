# ChessTempo Game Database UX: project plan

A userscript that improves UX for the ChessTempo game database (https://chesstempo.com/game-database/). Its styles are written in Sass, compiled to CSS and injected by the script.

## Goals
1. **Contrast:** every text and UI-component pair meets WCAG 2.2 AA (4.5:1 for body text, 3:1 for large text and non-text UI).
2. **Centering:** the board sits in the center of the viewport, flanked by the search/explorer and move-list/engine panels.
3. **Density:** tighter, consistent spacing and arrangement so more rows and data fit on screen without hurting legibility, and nothing shifts while the engine runs.

## Target
- Light theme, logged in. Primary screen: maximized Chrome on 2560×1440 (viewport 2560×1271).
- The package is meant to be shared, so layout uses relative units and must hold at any width. The only breakpoint is width-based: the three-column layout applies from 75em; below that ChessTempo's own layout takes over, with our contrast and density rules still applied.
- Nothing on the page is off-limits. Only the logo image is exempt from contrast; the "ChessTempo" wordmark is not.

## Delivery
- **Default: a Tampermonkey userscript.** It uses `@match https://chesstempo.com/game-database*` and `@grant none`. ChessTempo's CSP blocks inline `<style>` (so `GM_addStyle` does nothing); the script adopts a constructable stylesheet instead. The build writes the CSS into `dist/chesstempo-gamedb-ux.user.js`.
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
  body.js            # adopts the stylesheet, toggle, live layout measurements, small behaviors CSS can't do
  dev.user.js        # dev loader that @requires the local build
tools/audit.js       # in-page snippet: contrast audit, layout metrics
build.mjs            # sass compile → dist/chesstempo-gamedb-ux.css and dist/chesstempo-gamedb-ux.user.js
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
| 5 | Consistency pass | Review | Duplicates merged (declarations unchanged); focus visible on every tab stop, rings at 3:1; contrast audit 0 failures on all views; v1 tag awaits sign-off |

Follow-ups after Phase 4 review: square games-list cells, engine lines no longer resize columns or the panel, engine text at regular weight with AA score and game-match colors, plain mode-switcher background, move list sized to its content (since replaced by the fixed 60/40 split with the tabs panel, below).

Further review rounds (after Phase 4, before Phase 5):
- **Player page:** summary centered and compact (594 → 304px at 2560); photo keeps its aspect ratio; bio beside the photo in content-sized columns (two column groups from 75em); AA win/loss/draw colors; percentages on the text baseline. Opening Stats tab compacted (496 → 326px).
- **Opening page:** opening info inline (328 → 108px).
- **User page:** each rating format on one line; the format name opens its details (the site's Details button is overlaid invisibly on it, with a focus ring on the name); one format's details open at a time (`body.js`); AA username and result colors.
- **List views** (openings, players, CT players): same width as the DB view; padding around the footer pager. Search controls and the Search button on one wrapping row, starting at the content's left edge (site: controls spread across the width, button on its own line at a different offset per view); fields and button at 2.5rem and the control type size, radio choices beside their heading, sliders 82 → 44px (label and values on one line above the rail). The table starts 208px down in all three views (was 284 / 276 / 292). On phones (list under 36rem) fields go two up or fill their line: players 7 rows of controls → 5 at 375px. Filter icon 20px in a 2rem box in every data-table toolbar, games list included (list views: 27px in 35×29); the players table's empty 8px caption collapsed, so its toolbar row lines up with the other two. Hovering an opening (here and in the games list) shows its preview board centered just above the name's link (its visible part when cut off), kept in the viewport, and only over the name's link, where it is also created, so its last-move animation always plays in view (site: anywhere over the ~900px Name cell, centered on it, so always at x ≈ 633px). All three tables share one 64rem width (1152px at 2560; site: stretched to the view, 2181px), about the openings table's natural width; the search row above stays full width. Table and search row are centered in the view (the view selector stays at the left of the toolbar).
- **List filter dialogs** (Openings list settings, Players list settings, Online players list filters): the same form as the list row. Site: one row as wide as the viewport (Players 1987px at 2560) with space-around gaps. Now two columns from the wide breakpoint (Players 728px, Openings 689px, CT players 677px), fields filling their column and CT players' rating-type radios spanning both; the row's compact sliders and inline radio headings; top padding so a first-row floated label isn't clipped. Below the breakpoint the site's wrapping row, spaced by gaps.
- **Data-table toolbars and pagers:** one type size and border on every table; every control at 2rem (rows select, PGN button, pager arrows), so the toolbar row is 47px instead of 65px. The rows select keeps its "Rows" label for screen readers only. In the wide layout the games list's footer pager is hidden, since the sticky header keeps one in view.
- **Games list:** opening, event and site fill their columns and end in an ellipsis; the site's hover popup only appears on entries that are cut off (`body.js` marks them); sticky header above hovered entries; bottom margin; framed in the theme's container outline (`--outline-variant`, #d7ccbd), replacing the table's faint side and bottom borders. In the wide layout it fills the rest of the viewport by CSS alone (flex wrappers and a `minmax(24rem, 1fr)` grid row: at least about 14 entries, so a player page's Opening Stats scrolls the page rather than shrinking the list to 7), so it follows changes above it, such as the player summary going away (a measured offset had once left it cut off).
- **Opening explorer:** the opening name sits on the explorer's heading row beside a smaller filter icon (the name's own row is gone); heading unpadded, with a bottom rule instead of side borders; White/Draw/Black bars square and pixel-snapped; single-game links centered. Its height drag handle is hidden. Heading row and column headings pinned (opaque, separate borders) while the moves scroll, so the headings no longer slide over the opening name (seen after 1.e4 e5). Capped at the room down to the board's foot in the wide layout (site: up to 500px), so the games list no longer moves with the number of candidate moves (1.e4 c5: 767 → 723px, as at the start position). The game's next move, which the site marks in its brand orange (#ffab40, 1.8:1), is in the AA dark orange (#995700, 4.5:1 checked).
- **Quick search:** the search field and Advanced… button line up with the filters' borders below.
- **Advanced Search dialog:** fields, labels and headings at the control type sizes; Game details on one column grid sized around the site's px sliders; the three material tables in two subgrid-aligned columns (dialog 1248 → 1089px tall), Bishop Colour inline, Endgame selector full width, no sideways overflow (the scrollbar-corner square); the dialog moves up to stay in view when Material Search grows it (bottom 1513 → 1253 at 1271 tall), and keeps one width across tabs.
- **Games list settings dialog:** the same search form as Advanced Search's Game details, so it takes the same column grid (rules now scoped to `game-search-form`), with padding that matches Advanced Search's field insets (35px) and ends a 9px vertical scroll. Dialog fields no longer show a stray second top border at rest. Dialog titles at weight 500 (site: 300).
- **Setup Board dialog:** stacked as the site has it, at a 26rem panel (site: 425px dialog, 391px board) so the spaced-out palette rows fit under the board; palettes and tools centered under the board, tools directly under the palettes; piece, castling and mode buttons separate (full borders, spaced, never squeezed) instead of overlapping strips; the FEN field spans the panel with room below (the body had clipped its bottom corners); the empty error line collapses while the position is legal, and shows in the AA dark red (site: red, 3.4:1 → 4.8:1). Every dialog opens vertically centered and stays centered as it resizes until dragged (Setup Board: site top 0 → centered).
- **Keyboard Shortcuts dialog:** section headings 40.5px → 1rem at weight 500 (below the 24px title); shortcut rows, keys included, 18px → the small text size (dialog 508×988 → 427×797).
- **Board details dialog** (Setup Board gear): the side-to-move select at the fields' 45px height (was stretched to 81px), outline, corners and type; fields 8rem wide on a gap instead of margins (dialog 915×234 → 663×224).
- **Settings dialog** (profile menu): 44rem wide (60rem at first; Database's three choices are the widest unwrapped row) instead of the viewport (2528px), centered, and one 44rem body height for every tab so it no longer jumps between tabs (284–1244px); tab-strip scrollbar hidden; fields, selects and groups on the panel edge; Change/Set buttons at the field height (63 → 45px); "Continue on :" at the group-label size. Per-tab pass: tab strip sticky while a tab scrolls; rows on one rhythm (toggles 61 → 45px apart, fields 9px margins); switches, fieldset contents and hints on the panel or fieldset edge; Engines slider heading on one line; Coaches buttons spaced; hints beside fields 9px off; My problems fields one 22rem width, one aligned column at 44rem (labels no longer overrun their notch); radio and checkbox choices without the site's 18px side padding. Solving's "Continue on :" checkboxes inline after the heading, like the radio groups.
- **Board Settings dialog** (board fab menu): shares the Settings rules (switches on the edge, one row rhythm, checkbox groups inline, sticky tab strip); one 34rem body height for every tab (dialog was 386–903px by tab); selects at least 12rem so "Auto promote to queen" no longer runs through its field's border; sliders 90 → 58px (small heading and end labels, 2rem row, thumb 45 → 27px on a 0.75rem track), also in Settings; toggle labels at the small size in both. View: board and piece pickers fill their lists (swatches scale to four equal columns, 90 → 116px, flush at both edges with 1px column gaps like the row dividers; pieces spread across the row); their scrollbars hidden (9px strip; the lists still scroll and the half-shown next row signals more) instead of leaving a fifth of each list empty; the site fixes the form at 505px, and narrowing it to the swatches would crowd the Moving tab.
- **Board fab menu:** item labels 18px → the small control size (pills 234 → 201px wide).
- **Type sizes:** one scale in `_tokens.scss`, xs 0.6875rem, sm 0.8125rem, md 0.875rem, lg 1rem, xl 1.5rem (12.4 / 14.6 / 15.75 / 18 / 27px on the site's 18px root); no literal sizes in the partials. Body text at sm (site: 1rem, 18px): the site sizes most text itself, so this only reached what inherits it (Advanced Search's material labels 18 → 14.6px), and four rules that restated sm went (game header, list search rows, bio cells, dialog radio-group headings).
- **Game header** (above the board): names 18 → 15.75px, result on its own line below them; a click on the header's blank space (not a link or the edit icon) crossfades the names out and the event, site, round and date in (0.2s, a slide of 0.5rem; fade only with reduced motion) in the same grid cell, so the header holds 62px instead of growing 75 → 157px and pushing the board down. A second click brings the names back. (Hover did this at first, which hid the player links as the pointer reached them.) Keyboard focus on a Problems link shows the details, on a player link the names. Details lines (event, Problems) stay on one line each and end in an ellipsis when too long; the Problems numbers are links in the AA dark orange (#995700 on the header, 4.5:1 checked), underlined like the names.
- **Move list and tabs panel** (engine, Related Openings…): one grid area beside the board, split 60/40 by CSS: the move list the top 60%, the tabs panel the bottom 40%, each with `contain: size` so only the board sets the height, each scrolling inside. Neither changes height as moves are played, engine lines are added or tabs are switched (72-move game at 2560: 375 / 250px idle, with 8 engine lines and on Related Openings). History: Related Openings had grown the panel past the board and squeezed the move list to 0px; later a measured cap (half the room, or the engine tab's full height) let more engine lines grow the panel upward over the moves, and the site's fixed 200px Related Openings stopped short of the games list. Related Openings now takes its natural height and the panel scrolls it. Related Openings' hover board (absolute in its cell, so the scrolling panel clipped it) is now fixed and anchor-positioned to its cell (`anchor-scope` per cell) at the site's -160 / -40px offsets; it draws over the panel edge and the games list. Unwrapped engine lines scroll sideways together under one thin, always-shown scrollbar (they ended in an ellipsis), keeping their position as the engine updates. At narrower windows (1284px) the engine's controls wrapped to two rows, hiding its lines below a scroll. Engine controls on one row from there down: icons at 1.125rem (27 → 20px) in icon-wide 2rem boxes, # Lines at 4rem, and the engine select shrinks (with an ellipsis, down to an 8rem engine group) before wrapping; at 1284px the running engine tab needs 189px instead of 258px.
- **Mode switchers** pinned to the content's left edge (toolbar a flex row spanning the content: switchers and an empty ::after share the spare width, so each mode's actions stay centered); `scrollbar-gutter: stable` on the root, since the list modes scroll the page and the database view doesn't (a 7px shift). DB icon 784px in database mode and ~1145px in CT players before; 180px in all four modes after.

Carried into Phase 5 (done):
- The PGN viewer's current move: its 3px double #f90 ring (two 1px lines, 2:1) is a solid 2px ring in the focus color. Not seen live (no PGN viewer on the DB pages); checked against the site's rule.
- Focus where controls were hidden or overlaid: the user-page time controls outline (and now underline) on their invisible button's focus; the "Rows" select shows its focused border; the opening name's ring was clipped by its panel's overflow, now `overflow: clip` with a margin.

Phase 5:
- **Duplicates:** the quick search field, games list frame and game header details each in one block; the three list-view containers named once (`tokens.$list-containers`). Compiled output has the same 621 declarations on the same selectors.
- **Links:** one rule for the DB view's links (games list, game header, opening name, explorer, the three list views, Opening Stats, the user page's username and time controls): no underline at rest, underlined on hover and keyboard focus. Opening Stats' opening links colored like the rest, with the preview board only over the link, centered above it.
- **Focus:** BeerCSS draws every focus ring and focused field border in --primary (#ffab40, 1.8:1). All now dark orange (`focus` pairs, 3:1 on the page, panels and dialogs), keeping each ring's width and offset; invalid fields keep their error color. The current mode switcher already wore a ring (--tertiary), so focus changed nothing on it: it keeps that ring and gets a second, outside it. The site's stray green border on the current CT players switcher is gone. A Tab pass over the game page (100 stops) found a visible change at every stop.
- **Audit:** `tools/audit.js` no longer counts the background of an inline ancestor with no area (the move list's current move, split around its move number). With the style on: 0 failing text elements on the DB view, a loaded game, the openings, players and CT players views, and a user page's Player Info and Opening Stats (26 to 436 with it off).

## Visual comparison loop (per change)
1. Claude in Chrome opens the page in a new tab. Window size is whatever the user has set; a maximized window can't be resized by the tools.
2. Screenshot with the toggle off, then on.
3. Measure with the JS tool: contrast failures, center offset, visible row count, panel overlaps, and layout stability over time where relevant.
4. Show the user the pair and the numbers, iterate on feedback, then commit.

## Known limits
- The tabs panel keeps its 40% even when a tab has little to show (the alternative moved the move list). With many engine lines and controls wrapped at narrow widths, lines scroll inside it.
- Narrow widths (below 75em) have had lighter testing than 2560. Dialogs were checked at 2560 (Setup Board also at 948px); the Settings dialog is capped at 44rem, which puts its My problems fields in one column. The opening name on the explorer heading is untested below 740px, where the site normally shows it beside the board.
- Site behavior, not ours: the opening name sometimes doesn't appear on a fresh page load until a move is stepped; the DB view's default games list is sometimes empty until a search is run.

// ==UserScript==
// @name         ct-css: ChessTempo game database UX
// @namespace    ct-css
// @version      0.1.0
// @description  Contrast, centering and density improvements for chesstempo.com/game-database
// @match        https://chesstempo.com/game-database*
// @run-at       document-start
// @grant        none
// ==/UserScript==

const CT_CSS = "html.ctux {\n  --ctux-space-1: 0.25rem;\n  --ctux-space-2: 0.5rem;\n  --ctux-space-3: 0.75rem;\n  --ctux-space-4: 1rem;\n  --ctux-space-6: 1.5rem;\n  --ctux-fs-sm: 0.8125rem;\n  --ctux-fs-md: 0.875rem;\n  --ctux-fs-lg: 1rem;\n  --ctux-max-width: max(86vw, 120rem);\n  --ctux-primary-text-fg: #995700;\n  --ctux-primary-text-bg: #fffaf5;\n  --ctux-muted-fg: #666666;\n  --ctux-muted-bg: #fff8f3;\n  --ctux-perf-good-fg: #008000;\n  --ctux-perf-good-bg: #fffaf5;\n  --ctux-perf-bad-fg: #c62828;\n  --ctux-perf-bad-bg: #fffaf5;\n  --ctux-tertiary-fg: #ffffff;\n  --ctux-tertiary-bg: #1a66d9;\n  --ctux-tertiary-text-fg: #1a66d9;\n  --ctux-tertiary-text-bg: #fffaf5;\n  --ctux-draw-start-fg: #ffffff;\n  --ctux-draw-start-bg: #737373;\n  --ctux-draw-end-fg: #ffffff;\n  --ctux-draw-end-bg: #6f6f6f;\n}\nhtml.ctux body.ct-beer-theme.light {\n  --secondary: var(--ctux-muted-fg);\n  --tertiary: var(--ctux-tertiary-bg);\n}\nhtml.ctux :is(a.ct-route-link, .field:focus-within > label, .ct-tab.active, .ct-tab.active > i, .ct-matches-parent-line) {\n  color: var(--ctux-primary-text-fg);\n}\nhtml.ctux .ct-header .grey-text {\n  color: var(--ctux-muted-fg) !important;\n}\nhtml.ctux :is(.ct-opex-table .ct-opex-bad-perf, .ct-analysis-lines-out .ct-bad-score) {\n  color: var(--ctux-perf-bad-fg);\n}\nhtml.ctux .ct-analysis-lines-out .ct-good-score {\n  color: var(--ctux-perf-good-fg);\n}\nhtml.ctux .ct-analysis-lines-out {\n  font-weight: 400;\n}\nhtml.ctux .ct-opex-bar [id^=grad-draw] stop:first-child {\n  stop-color: var(--ctux-draw-start-bg);\n}\nhtml.ctux .ct-opex-bar [id^=grad-draw] stop:last-child {\n  stop-color: var(--ctux-draw-end-bg);\n}\nhtml.ctux :is(.ct-gdb-toolbar, .ct-gdb-gameview-container) {\n  max-width: var(--ctux-max-width);\n  margin-inline: auto;\n}\n@media (min-width: 75em) {\n  html.ctux .ct-gdb-gameview-container {\n    grid-template-columns: minmax(min-content, 1fr) auto minmax(min-content, 1fr);\n    grid-template-rows: auto auto auto auto 1fr auto auto;\n    grid-template-areas: \"playersummary  playersummary  playersummary\" \"openingsummary openingsummary openingsummary\" \"quicksearch    boardmovelist  movelist\" \"openingname    boardmovelist  movelist\" \"opex           boardmovelist  movelist\" \"opex           boardmovelist  analysis\" \"gameslist      gameslist      gameslist\";\n    column-gap: var(--ctux-space-4);\n  }\n  html.ctux .ct-gdb-boardmovelist-panel {\n    margin-inline-start: 3.2em;\n  }\n  html.ctux .ct-gdb-quick-search-field {\n    flex: 1 1 60%;\n  }\n  html.ctux .ct-gdb-quick-search > ct-select {\n    flex: 1 1 25%;\n  }\n  html.ctux .ct-gdb-move-list {\n    height: auto !important;\n  }\n  html.ctux .ct-gdb-move-list > .ct-resize-handle-b {\n    display: none;\n  }\n}\nhtml.ctux .ct-game-header-edit-dialog {\n  inline-size: min(60rem, 90vw);\n}\nhtml.ctux .ct-gdb-engine .ct-analysis-status {\n  flex-basis: 100%;\n  font-variant-numeric: tabular-nums;\n}\nhtml.ctux .ct-gdb-engine .ct-analysis-lines-out {\n  contain: inline-size;\n  min-block-size: calc(1lh + 1px);\n}\nhtml.ctux .ct-gdb-engine .ct-eng-lines-unwrapped {\n  overflow-x: hidden;\n}\nhtml.ctux .ct-gdb-engine .ct-eng-lines-unwrapped .ct-engine-line {\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\nhtml.ctux .ct-gdb-engine .ct-engine-waiting-eval {\n  margin-block: 0 !important;\n  vertical-align: top;\n}\nhtml.ctux .ct-gdb-engine .ct-engine-waiting-eval progress {\n  block-size: 1.25em;\n  inline-size: 1.25em;\n}\nhtml.ctux .ct-gdb-toolbar-mode-switchers {\n  background: none !important;\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-gdb-engine, .ct-datatable-pagination-row) {\n  font-size: var(--ctux-fs-sm);\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-gdb-engine, .ct-datatable-pagination-row) :is(input, select, button) {\n  font-size: inherit;\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-gdb-engine, .ct-datatable-pagination-row) .field > i {\n  font-size: 1.25em;\n  inline-size: 1.25em;\n  inset-inline-end: 0.5em;\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-gdb-engine, .ct-datatable-pagination-row) .field.label > input:placeholder-shown:not(:focus) + label {\n  font-size: 1em;\n}\nhtml.ctux .ct-gdb-quick-search > ct-select {\n  min-width: 0;\n  margin-inline: var(--ctux-space-1) !important;\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-datatable-pagination-row) select {\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  padding-inline: 0.75em 2.25em;\n}\nhtml.ctux .ct-dt-page-per {\n  margin-block: var(--ctux-space-1) !important;\n}\nhtml.ctux .ct-gdb-gameslist th {\n  block-size: auto;\n  padding-block: var(--ctux-space-1);\n}\nhtml.ctux .ct-gdb-gameslist td i {\n  --_size: 1.125rem;\n}\nhtml.ctux .ct-gdb-gameslist table {\n  border-collapse: separate;\n  border-spacing: 0;\n}\nhtml.ctux .ct-gdb-gameslist :is(th, td) {\n  border-radius: 0 !important;\n}\nhtml.ctux .ct-gdb-gameslist tbody td {\n  border-block-start: 0;\n}\n@media (min-width: 75em) {\n  html.ctux .ct-gdb-gameslist {\n    block-size: max(15rem, 100dvh - var(--ctux-games-top, 0px));\n  }\n  html.ctux .ct-gdb-gameslist thead {\n    position: sticky;\n    inset-block-start: 0;\n    z-index: 1;\n  }\n  html.ctux .ct-gdb-gameslist thead > tr > * {\n    background: var(--background);\n  }\n}";
(() => {
  "use strict";
  // ChessTempo's CSP blocks inline <style> (so GM_addStyle silently does nothing).
  // Constructable stylesheets aren't subject to style-src, and adopted sheets
  // cascade after every document stylesheet, so ours wins specificity ties.
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(CT_CSS);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

  const root = document.documentElement;
  root.classList.add("ctux");
  // The wide layout sizes the games list to the viewport below it. Its page
  // offset depends on the panels above, so track it as they resize.
  const trackGamesTop = () => {
    const list = document.querySelector(".ct-gdb-gameslist");
    if (!list) return;
    const top = `${Math.round(list.getBoundingClientRect().top + window.scrollY)}px`;
    if (root.style.getPropertyValue("--ctux-games-top") !== top) {
      root.style.setProperty("--ctux-games-top", top);
    }
  };
  const observeBody = () => new ResizeObserver(trackGamesTop).observe(document.body);
  if (document.body) observeBody();
  else document.addEventListener("DOMContentLoaded", observeBody);

  // Alt+Shift+C toggles the style for before/after comparison.
  window.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && e.code === "KeyC") root.classList.toggle("ctux");
  });
})();

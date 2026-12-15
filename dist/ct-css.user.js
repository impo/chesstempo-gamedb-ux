// ==UserScript==
// @name         ct-css: ChessTempo game database UX
// @namespace    ct-css
// @version      0.1.0
// @description  Contrast, centering and density improvements for chesstempo.com/game-database
// @match        https://chesstempo.com/game-database*
// @run-at       document-start
// @grant        none
// ==/UserScript==

const CT_CSS = "html.ctux {\n  --ctux-space-1: 0.25rem;\n  --ctux-space-2: 0.5rem;\n  --ctux-space-3: 0.75rem;\n  --ctux-space-4: 1rem;\n  --ctux-space-6: 1.5rem;\n  --ctux-fs-sm: 0.8125rem;\n  --ctux-fs-md: 0.875rem;\n  --ctux-fs-lg: 1rem;\n  --ctux-max-width: max(86vw, 120rem);\n  --ctux-primary-text-fg: #995700;\n  --ctux-primary-text-bg: #fffaf5;\n  --ctux-primary-text-menu-fg: #995700;\n  --ctux-primary-text-menu-bg: #eee6de;\n  --ctux-muted-fg: #666666;\n  --ctux-muted-bg: #fff8f3;\n  --ctux-perf-good-fg: #008000;\n  --ctux-perf-good-bg: #fffaf5;\n  --ctux-perf-bad-fg: #c62828;\n  --ctux-perf-bad-bg: #fffaf5;\n  --ctux-perf-bad-panel-fg: #c62828;\n  --ctux-perf-bad-panel-bg: #f9f1e9;\n  --ctux-perf-bad-dialog-fg: #c62828;\n  --ctux-perf-bad-dialog-bg: #f3ebe3;\n  --ctux-perf-good-panel-fg: #008000;\n  --ctux-perf-good-panel-bg: #f9f1e9;\n  --ctux-nag-blunder-fg: #a8071a;\n  --ctux-nag-blunder-bg: #f9f1e9;\n  --ctux-nag-dubious-fg: #c2410c;\n  --ctux-nag-dubious-bg: #f9f1e9;\n  --ctux-draw-text-fg: #7a5c00;\n  --ctux-draw-text-bg: #fffaf5;\n  --ctux-nag-only-fg: #666600;\n  --ctux-nag-only-bg: #f9f1e9;\n  --ctux-tertiary-fg: #ffffff;\n  --ctux-tertiary-bg: #1a66d9;\n  --ctux-tertiary-text-fg: #1a66d9;\n  --ctux-tertiary-text-bg: #fffaf5;\n  --ctux-tertiary-text-panel-fg: #1a66d9;\n  --ctux-tertiary-text-panel-bg: #f9f1e9;\n  --ctux-setup-button-border-fg: #000000;\n  --ctux-setup-button-border-bg: #e4e4e4;\n  --ctux-draw-start-fg: #ffffff;\n  --ctux-draw-start-bg: #737373;\n  --ctux-draw-end-fg: #ffffff;\n  --ctux-draw-end-bg: #6f6f6f;\n}\nhtml.ctux body.ct-beer-theme.light {\n  --secondary: var(--ctux-muted-fg);\n  --tertiary: var(--ctux-tertiary-bg);\n}\nhtml.ctux :is(a.ct-route-link, .field:focus-within > label, .ct-tab.active, .ct-tab.active > i, .ct-matches-parent-line) {\n  color: var(--ctux-primary-text-fg);\n}\nhtml.ctux body.ct-beer-theme.light .primary-text {\n  color: var(--ctux-primary-text-fg) !important;\n}\nhtml.ctux .ct-header .grey-text {\n  color: var(--ctux-muted-fg) !important;\n}\nhtml.ctux :is(.ct-opex-table .ct-opex-bad-perf, .ct-analysis-lines-out .ct-bad-score, .ct-move-list-result-resultstring) {\n  color: var(--ctux-perf-bad-fg);\n}\nhtml.ctux :is(.ct-move-list-result-comment, .ct-pgn-viewer .ct-move-comment) {\n  color: var(--ctux-tertiary-text-fg);\n}\nhtml.ctux .ct-move-list-annotated .ct-move.ct-nag-good > .ct-move-notation .ct-move-move {\n  color: var(--ctux-perf-good-fg);\n}\nhtml.ctux .ct-move-list-annotated .ct-move.ct-nag-blunder > .ct-move-notation .ct-move-move {\n  color: var(--ctux-nag-blunder-fg);\n}\nhtml.ctux .ct-move-list-annotated .ct-move.ct-nag-mistake > .ct-move-notation .ct-move-move {\n  color: var(--ctux-perf-bad-fg);\n}\nhtml.ctux .ct-move-list-annotated .ct-move.ct-nag-questionable > .ct-move-notation .ct-move-move {\n  color: var(--ctux-nag-dubious-fg);\n}\nhtml.ctux :is(.ct-gdb-gpf-nag-label-td-0-1, .ct-gdb-gpf-nag-td-0-1, .ct-gdb-gpf-nag-td-1-1) {\n  color: var(--ctux-perf-good-fg);\n}\nhtml.ctux :is(.ct-gdb-gpf-nag-label-td-0-2, .ct-gdb-gpf-nag-td-0-2, .ct-gdb-gpf-nag-td-1-2) {\n  color: var(--ctux-perf-bad-fg);\n}\nhtml.ctux :is(.ct-gdb-gpf-nag-label-td-0-4, .ct-gdb-gpf-nag-td-0-4, .ct-gdb-gpf-nag-td-1-4) {\n  color: var(--ctux-nag-blunder-fg);\n}\nhtml.ctux :is(.ct-gdb-gpf-nag-label-td-0-6, .ct-gdb-gpf-nag-td-0-6, .ct-gdb-gpf-nag-td-1-6) {\n  color: var(--ctux-nag-dubious-fg);\n}\nhtml.ctux :is(.ct-gdb-gpf-nag-label-td-0-8, .ct-gdb-gpf-nag-td-0-8, .ct-gdb-gpf-nag-td-1-8) {\n  color: var(--ctux-nag-only-fg);\n}\nhtml.ctux .ct-analysis-lines-out .ct-good-score {\n  color: var(--ctux-perf-good-fg);\n}\nhtml.ctux .ct-analysis-lines-out {\n  font-weight: 400;\n}\nhtml.ctux .ct-opex-bar [id^=grad-draw] stop:first-child {\n  stop-color: var(--ctux-draw-start-bg);\n}\nhtml.ctux .ct-opex-bar [id^=grad-draw] stop:last-child {\n  stop-color: var(--ctux-draw-end-bg);\n}\nhtml.ctux .ct-gdb-player-summary-panel .green-text {\n  color: var(--ctux-perf-good-fg) !important;\n}\nhtml.ctux .ct-gdb-player-summary-panel .red-text {\n  color: var(--ctux-perf-bad-fg) !important;\n}\nhtml.ctux .ct-gdb-player-summary-panel .draw-text {\n  color: var(--ctux-draw-text-fg);\n}\nhtml.ctux :is(.ct-gdb-user-games-username-link, .ct-player-info-panel-rating-type td.ct-player-info-panel-rating-type-name) {\n  color: var(--ctux-primary-text-fg);\n}\nhtml.ctux .ct-data-table tbody .ct-gdgl-player-result-won .ct-gdbgl-result-column-td a {\n  color: var(--ctux-perf-good-fg);\n}\nhtml.ctux .ct-data-table tbody .ct-gdgl-player-result-lost .ct-gdbgl-result-column-td a {\n  color: var(--ctux-perf-bad-fg);\n}\nhtml.ctux .ct-data-table tbody .ct-gdgl-player-result-draw .ct-gdbgl-result-column-td a {\n  color: var(--ctux-draw-text-fg);\n}\nhtml.ctux :is(.ct-gdb-toolbar,\n.ct-gdb-player-summary-panel,\n.ct-gdb-opening-summary-panel,\n.ct-gdb-gameview-container,\n.ct-gdb-openingslist-container,\n.ct-gdb-playerslist-container,\n.ct-gdb-ctplayerslist-container) {\n  max-width: var(--ctux-max-width);\n  margin-inline: auto;\n}\nhtml.ctux :is(.ct-gdb-openingslist-container, .ct-gdb-playerslist-container, .ct-gdb-ctplayerslist-container) {\n  inline-size: 100%;\n}\nhtml.ctux .ct-gdb-toolbar {\n  margin-block-end: var(--ctux-space-3);\n}\n@media (min-width: 75em) {\n  html.ctux .ct-gdb-gameview-container {\n    grid-template-columns: minmax(min-content, 1fr) auto minmax(min-content, 1fr);\n    grid-template-rows: auto auto auto auto auto 1fr auto;\n    grid-template-areas: \"playersummary  playersummary  playersummary\" \"openingsummary openingsummary openingsummary\" \"quicksearch    boardmovelist  movelist\" \"opex           boardmovelist  movelist\" \"opex           boardmovelist  analysis\" \"opex           boardmovelist  .\" \"gameslist      gameslist      gameslist\";\n    column-gap: var(--ctux-space-4);\n  }\n  html.ctux .ct-gdb-boardmovelist-panel {\n    margin-inline-start: 3.2em;\n  }\n  html.ctux .ct-gdb-quick-search-field {\n    flex: 1 1 60%;\n  }\n  html.ctux .ct-gdb-quick-search > ct-select {\n    flex: 1 1 25%;\n  }\n  html.ctux .ct-gdb-quick-search-field {\n    margin-inline-start: var(--ctux-space-1) !important;\n  }\n  html.ctux .ct-gdb-quick-search > ct-button:has(+ ct-select) {\n    margin-inline-end: var(--ctux-space-1);\n  }\n  html.ctux .ct-gdb-move-list {\n    height: auto !important;\n    max-block-size: var(--ctux-movelist-max, none);\n  }\n  html.ctux .ct-gdb-move-list .ct-move-list-container {\n    block-size: auto !important;\n    min-block-size: 0;\n  }\n  html.ctux .ct-gdb-move-list > .ct-resize-handle-b {\n    display: none;\n  }\n}\nhtml.ctux :is(.ct-gdb-opex, .ct-gdb-opening-name-panel) {\n  --ctux-opex-head: 1.125rem;\n}\nhtml.ctux .ct-gdb-opex > .ct-resize-handle-b {\n  display: none;\n}\nhtml.ctux .ct-gdb-opex caption {\n  padding: 0;\n  border-inline: 0;\n  border-block-end: 1px solid var(--outline);\n}\nhtml.ctux .ct-gdb-opex .ct-datatable-action i {\n  --_size: var(--ctux-opex-head);\n}\nhtml.ctux .ct-gdb-opening-name-panel {\n  grid-area: opex;\n  align-self: start;\n  z-index: 1;\n  inline-size: auto;\n  margin-inline: 4px calc(var(--ctux-opex-head) + var(--ctux-space-2));\n  pointer-events: none;\n}\nhtml.ctux .ct-gdb-opening-name-panel .ct-gdb-opening-name {\n  font-size: var(--ctux-fs-md);\n  line-height: var(--ctux-opex-head);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\nhtml.ctux .ct-gdb-opening-name-panel a {\n  display: inline;\n  pointer-events: auto;\n}\nhtml.ctux .ct-opex-white-draw-black svg {\n  shape-rendering: crispEdges;\n}\nhtml.ctux .ct-opex-white-draw-black svg clipPath rect {\n  rx: 0;\n  ry: 0;\n}\nhtml.ctux .ct-opex-white-draw-black:has(> .ct-db-explorer-terminal-game-link) {\n  text-align: center;\n}\nhtml.ctux .ct-game-header-edit-dialog {\n  inline-size: min(60rem, 90vw);\n}\nhtml.ctux .ct-gdb-engine .ct-analysis-status {\n  flex-basis: 100%;\n  font-variant-numeric: tabular-nums;\n}\nhtml.ctux .ct-gdb-engine .ct-analysis-lines-out {\n  contain: inline-size;\n  min-block-size: calc(1lh + 1px);\n}\nhtml.ctux .ct-gdb-engine .ct-eng-lines-unwrapped {\n  overflow-x: hidden;\n}\nhtml.ctux .ct-gdb-engine .ct-eng-lines-unwrapped .ct-engine-line {\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\nhtml.ctux .ct-gdb-engine .ct-engine-waiting-eval {\n  margin-block: 0 !important;\n  vertical-align: top;\n}\nhtml.ctux .ct-gdb-engine .ct-engine-waiting-eval progress {\n  block-size: 1.25em;\n  inline-size: 1.25em;\n}\nhtml.ctux .ct-gdb-toolbar-mode-switchers {\n  background: none !important;\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-gdb-engine, .ct-datatable-pagination-row, .ct-data-table .ct-paging) {\n  font-size: var(--ctux-fs-sm);\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-gdb-engine, .ct-datatable-pagination-row, .ct-data-table .ct-paging) :is(input, select, button) {\n  font-size: inherit;\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-gdb-engine, .ct-datatable-pagination-row, .ct-data-table .ct-paging) .field > i {\n  font-size: 1.25em;\n  inline-size: 1.25em;\n  inset-inline-end: 0.5em;\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-gdb-engine, .ct-datatable-pagination-row, .ct-data-table .ct-paging) .field.label > input:placeholder-shown:not(:focus) + label {\n  font-size: 1em;\n}\nhtml.ctux .ct-gdb-quick-search > ct-select {\n  min-width: 0;\n  margin-inline: var(--ctux-space-1) !important;\n}\nhtml.ctux :is(.ct-gdb-quick-search, .ct-data-table .ct-paging) select {\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  padding-inline: 0.75em 2.25em;\n}\nhtml.ctux .ct-dt-page-per {\n  margin-block: 0 !important;\n}\nhtml.ctux .ct-dt-page-per .field {\n  --_input: 2rem;\n}\nhtml.ctux .ct-dt-page-per .field.label.border > select {\n  clip-path: none;\n}\nhtml.ctux .ct-dt-page-per .field > label {\n  position: absolute;\n  inline-size: 1px;\n  block-size: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\nhtml.ctux .ct-datatable-pagination-row > td {\n  padding-block: var(--ctux-space-1);\n}\nhtml.ctux .ct-datatable-pagination-row button {\n  --_size: 2rem;\n}\nhtml.ctux .ct-gdb-gameslist th {\n  block-size: auto;\n  padding-block: var(--ctux-space-1);\n}\nhtml.ctux .ct-gdb-gameslist td i {\n  --_size: 1.125rem;\n}\nhtml.ctux .ct-gdb-gameslist table {\n  border-collapse: separate;\n  border-spacing: 0;\n}\nhtml.ctux .ct-gdb-gameslist :is(th, td) {\n  border-radius: 0 !important;\n}\nhtml.ctux .ct-gdb-gameslist tbody td {\n  border-block-start: 0;\n}\nhtml.ctux .ct-gdb-gameslist :is(.ct-game-list-game-opening, .ct-game-list-game-event, .ct-game-list-game-site) {\n  min-inline-size: 100%;\n  padding-inline-end: var(--ctux-space-3);\n}\nhtml.ctux .ct-gdb-gameslist :is(.ct-game-list-game-opening, .ct-game-list-game-event, .ct-game-list-game-site) a {\n  display: inline;\n}\nhtml.ctux .ct-gdb-gameslist :is(.ct-game-list-game-opening, .ct-game-list-game-event, .ct-game-list-game-site):hover:not([data-ctux-clipped]) span {\n  background-color: transparent;\n  box-shadow: none;\n  color: inherit;\n}\nhtml.ctux .ct-gdb-gameslist {\n  margin-block-end: var(--ctux-space-3);\n}\nhtml.ctux :is(.ct-gdb-openingslist-container, .ct-gdb-playerslist-container, .ct-gdb-ctplayerslist-container) tfoot > tr > td {\n  padding-block: var(--ctux-space-3);\n}\n@media (min-width: 75em) {\n  html.ctux .ct-gdb-gameslist {\n    block-size: max(15rem, 100dvh - var(--ctux-games-top, 0px) - var(--ctux-space-3));\n  }\n  html.ctux .ct-gdb-gameslist tfoot {\n    display: none;\n  }\n  html.ctux .ct-gdb-gameslist thead {\n    position: sticky;\n    inset-block-start: 0;\n    z-index: 2;\n  }\n  html.ctux .ct-gdb-gameslist thead > tr > * {\n    background: var(--background);\n  }\n}\nhtml.ctux :is(.ct-gdb-player-summary-panel, .ct-gdb-opening-summary-panel) .ct-tab-panel {\n  padding: var(--ctux-space-2) var(--ctux-space-3) !important;\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-info-name-header {\n  font-size: 1.5rem;\n  margin: 0;\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-image-and-bio {\n  flex-wrap: nowrap;\n  align-items: start;\n  gap: var(--ctux-space-3);\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-image-holder {\n  margin: 0;\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-image-holder img {\n  block-size: 6rem;\n  inline-size: auto;\n  align-self: flex-start;\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-image-attribution {\n  font-size: 0.6875rem;\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-info-panel-bio-data {\n  margin: 0;\n  flex: 1 1 0;\n  min-inline-size: 0;\n  font-size: var(--ctux-fs-sm);\n  line-height: 1.35;\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-info-panel-bio-data tbody {\n  display: grid;\n  grid-template-columns: max-content minmax(0, 1fr);\n  column-gap: var(--ctux-space-4);\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-info-panel-bio-data tr {\n  display: grid;\n  grid-column: span 2;\n  grid-template-columns: subgrid;\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-info-panel-bio-data td {\n  padding-block: 0;\n  font-size: inherit;\n  line-height: inherit;\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-info-panel-bio-data td > * {\n  vertical-align: baseline;\n}\nhtml.ctux .ct-gdb-player-summary-panel .ct-player-info-panel-bio-data-label {\n  white-space: nowrap;\n  width: auto;\n}\n@media (min-width: 75em) {\n  html.ctux .ct-gdb-player-summary-panel .ct-player-info-panel-bio-data tbody {\n    grid-template-columns: max-content minmax(0, max-content) max-content minmax(0, max-content);\n    grid-template-rows: repeat(4, auto);\n    grid-auto-flow: column;\n    justify-content: start;\n  }\n  html.ctux .ct-gdb-player-summary-panel .ct-player-info-panel-bio-data tr:nth-child(n+5) > td:first-child {\n    margin-inline-start: var(--ctux-space-4);\n  }\n}\nhtml.ctux player-opening-summary h3 {\n  font-size: var(--ctux-fs-lg);\n  font-weight: 500;\n  line-height: 1.5;\n  margin-block-end: var(--ctux-space-1);\n}\nhtml.ctux player-opening-summary .ct-gdb-opening-summary-opening-out {\n  line-height: 1.35;\n  column-gap: var(--ctux-space-3);\n}\nhtml.ctux player-opening-summary .ct-gdb-opening-summary-name-total {\n  flex: 1 1 0;\n  min-inline-size: 0;\n  column-gap: var(--ctux-space-2);\n}\nhtml.ctux player-opening-summary .ct-gdb-opening-summary-name {\n  flex: 1 1 auto;\n  min-inline-size: 0;\n}\nhtml.ctux player-opening-summary .ct-gdb-opening-summary-total {\n  margin: 0;\n  font-variant-numeric: tabular-nums;\n}\nhtml.ctux player-opening-summary .ct-gdb-opening-summary-bar {\n  flex: 0 1 24rem;\n  min-inline-size: 10rem;\n}\nhtml.ctux opening-info-panel {\n  display: block;\n}\nhtml.ctux opening-info-panel table {\n  display: block;\n}\nhtml.ctux opening-info-panel tbody {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  column-gap: var(--ctux-space-6);\n  row-gap: var(--ctux-space-1);\n}\nhtml.ctux opening-info-panel tr {\n  display: flex;\n  align-items: center;\n  column-gap: var(--ctux-space-2);\n}\nhtml.ctux opening-info-panel td {\n  padding: 0;\n}\nhtml.ctux opening-info-panel h1 {\n  font-size: 1.5rem;\n  line-height: 1.3;\n}\nhtml.ctux opening-info-panel [class^=ct-gdb-opening-color-] {\n  inline-size: 1em;\n  block-size: 1em;\n}\nhtml.ctux player-info-panel:has(> .ct-player-info-panel-rating-type) {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  column-gap: var(--ctux-space-6);\n  row-gap: var(--ctux-space-1);\n}\nhtml.ctux player-info-panel:has(> .ct-player-info-panel-rating-type) > .ct-gdb-user-games-username-link {\n  flex-basis: 100%;\n  justify-content: flex-start;\n  font-size: 1.5rem;\n}\nhtml.ctux player-info-panel:has(> .ct-player-info-panel-rating-type) > div {\n  order: 1;\n  flex-basis: 100%;\n}\nhtml.ctux player-info-panel:has(> .ct-player-info-panel-rating-type) > div:not(.ct-hidden) {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: start;\n  gap: var(--ctux-space-2) var(--ctux-space-6);\n}\nhtml.ctux player-info-panel:has(> .ct-player-info-panel-rating-type) > div > table {\n  inline-size: auto;\n  font-size: var(--ctux-fs-sm);\n  line-height: 1.35;\n}\nhtml.ctux player-info-panel:has(> .ct-player-info-panel-rating-type) > div > table td {\n  padding: 0 var(--ctux-space-3) 0 0;\n  inline-size: auto;\n  white-space: nowrap;\n}\nhtml.ctux player-info-panel:has(> .ct-player-info-panel-rating-type) > div > table td > * {\n  vertical-align: baseline;\n}\nhtml.ctux .ct-player-info-panel-rating-type {\n  margin: 0;\n  inline-size: auto;\n  font-size: var(--ctux-fs-sm);\n}\nhtml.ctux .ct-player-info-panel-rating-type :is(tbody, tr) {\n  display: grid;\n  grid-template-columns: auto auto;\n  column-gap: var(--ctux-space-2);\n  align-items: baseline;\n}\nhtml.ctux .ct-player-info-panel-rating-type td {\n  padding: 0;\n  inline-size: auto;\n}\nhtml.ctux .ct-player-info-panel-rating-type td.ct-player-info-panel-rating-type-name {\n  grid-area: 1/1;\n  inline-size: auto;\n  text-decoration: underline;\n}\nhtml.ctux .ct-player-info-panel-rating-type .ct-player-info-panel-rating-type-rating {\n  grid-area: 1/2;\n}\nhtml.ctux .ct-player-info-panel-rating-type .ct-player-info-panel-rating-type-details-holder {\n  grid-area: 1/1;\n  position: relative;\n  align-self: stretch;\n}\nhtml.ctux .ct-player-info-panel-rating-type .ct-player-info-panel-rating-type-details-holder > ct-button {\n  position: absolute;\n  inset: 0;\n}\nhtml.ctux .ct-player-info-panel-rating-type .ct-player-info-panel-rating-type-details-holder button {\n  inline-size: 100%;\n  block-size: 100%;\n  min-block-size: 0;\n  padding: 0;\n  opacity: 0;\n  cursor: pointer;\n}\nhtml.ctux .ct-player-info-panel-rating-type:has(button:focus-visible) .ct-player-info-panel-rating-type-name {\n  outline: 2px solid currentColor;\n  outline-offset: 2px;\n}\nhtml.ctux ct-dialog .ct-dialog-header .ct-card-title-text {\n  font-weight: 500;\n}\nhtml.ctux ct-dialog :is(input, select) {\n  font-size: var(--ctux-fs-sm);\n}\nhtml.ctux ct-dialog .field {\n  --_input: 2.5rem;\n}\nhtml.ctux ct-dialog .field.label > input:placeholder-shown:not(:focus) + label {\n  font-size: var(--ctux-fs-sm);\n}\nhtml.ctux ct-dialog .field.label > input:placeholder-shown:not(:focus) + label::after {\n  border-color: transparent;\n}\nhtml.ctux ct-dialog legend .ct-form-label {\n  font-size: var(--ctux-fs-md);\n}\nhtml.ctux ct-dialog .ct-radio-group-label {\n  font-size: var(--ctux-fs-sm);\n}\nhtml.ctux ct-dialog radio-group .field {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  gap: var(--ctux-space-3);\n}\nhtml.ctux ct-dialog game-search-form .ct-egs-select.margin {\n  display: block;\n  margin: 0 0 var(--ctux-space-3) !important;\n}\n@media (min-width: 75em) {\n  html.ctux ct-dialog game-search-form :is(text-field, ct-select, radio-group).margin {\n    margin: 0 !important;\n  }\n  html.ctux ct-dialog game-search-form text-field {\n    padding-inline-end: 0;\n  }\n  html.ctux ct-dialog game-search-form radio-group {\n    margin: 0;\n  }\n  html.ctux ct-dialog game-search-form .ct-tab-panel:not(.active) {\n    display: block;\n    position: static;\n    visibility: hidden;\n    block-size: 0;\n    padding-block: 0 !important;\n    overflow: hidden;\n  }\n  html.ctux ct-dialog game-search-form :is(form, .ct-tab-panel):has(> ct-group .ct-gamedb-search-has-problem) {\n    display: grid;\n    gap: var(--ctux-space-3);\n  }\n  html.ctux ct-dialog game-search-form :is(form, .ct-tab-panel):has(> ct-group .ct-gamedb-search-has-problem):is(form) {\n    padding: 0 var(--ctux-space-4) var(--ctux-space-3);\n  }\n  html.ctux ct-dialog game-search-form :is(form, .ct-tab-panel):has(> ct-group .ct-gamedb-search-has-problem) .ct-form-group-content {\n    display: grid;\n    gap: var(--ctux-space-3) var(--ctux-space-6);\n    align-items: center !important;\n  }\n  html.ctux ct-dialog game-search-form :is(form, .ct-tab-panel):has(> ct-group .ct-gamedb-search-has-problem) .ct-form-group-content.row {\n    grid-template-columns: 300px 180px repeat(2, max-content);\n  }\n  html.ctux ct-dialog game-search-form :is(form, .ct-tab-panel):has(> ct-group .ct-gamedb-search-has-problem) ct-checkbox {\n    grid-column: span 2;\n  }\n  html.ctux ct-dialog game-search-form :is(form, .ct-tab-panel):has(> ct-group .ct-gamedb-search-has-problem) text-field > .field {\n    inline-size: 100%;\n  }\n  html.ctux ct-dialog game-search-form :is(form, .ct-tab-panel):has(> ct-group .ct-gamedb-search-has-problem) double-range-slider {\n    justify-self: start;\n  }\n  html.ctux ct-dialog game-search-form .ct-gdb-mat-search-group fieldset {\n    margin: 0 0 var(--ctux-space-3);\n    padding: 0 var(--ctux-space-4) var(--ctux-space-3);\n  }\n  html.ctux ct-dialog game-search-form .ct-gdb-mat-search-group .ct-form-group-content {\n    display: grid;\n    grid-template-columns: [left] auto repeat(2, 4rem) repeat(2, auto) var(--ctux-space-4) [right] auto repeat(2, 4rem) repeat(2, auto);\n    justify-content: start;\n    gap: var(--ctux-space-2);\n  }\n  html.ctux ct-dialog game-search-form .ct-gdb-mat-search-group .ct-form-group-content ct-panel {\n    display: contents;\n  }\n  html.ctux ct-dialog game-search-form .ct-gdb-mat-search-group .ct-form-group-content .ct-form-panel-content {\n    display: grid;\n    grid-column: left/span 5;\n    grid-template-columns: subgrid;\n    align-items: center;\n  }\n  html.ctux ct-dialog game-search-form .ct-gdb-mat-search-group .ct-form-group-content ct-panel:nth-child(even) > .ct-form-panel-content {\n    grid-column: right/span 5;\n  }\n  html.ctux ct-dialog game-search-form .ct-gdb-mat-search-group .ct-form-group-content .field {\n    --_input: 2.25rem;\n  }\n  html.ctux ct-dialog game-search-form .ct-gdb-mat-fields-group .ct-form-group-content {\n    gap: var(--ctux-space-6);\n    align-items: center !important;\n  }\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog {\n  max-inline-size: calc(100vw - var(--left, 0px) - var(--right, 0px));\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog board-setup-panel {\n  display: block;\n  inline-size: min(26rem, 100vw - 4rem);\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog .ct-board-setup-board-and-buttons-holder {\n  align-items: stretch;\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog .ct-board-setup-pieceButtons {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: var(--ctux-space-3);\n  padding-block-start: var(--ctux-space-3);\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog .ct-setup-piece-selectors {\n  display: grid;\n  gap: var(--ctux-space-2);\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog :is(.ct-setup-piece-selectors image-radio, image-radio.ct-board-setup-mode-change-buttons) {\n  display: flex;\n  gap: var(--ctux-space-1);\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog :is(.ct-setup-piece-selectors image-radio, image-radio.ct-board-setup-mode-change-buttons) label {\n  flex: none;\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog :is(.ct-setup-piece-selectors image-radio, image-radio.ct-board-setup-mode-change-buttons) label + label {\n  margin-inline-start: 0;\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog :is(.ct-setup-piece-selectors image-radio, image-radio.ct-board-setup-mode-change-buttons) label span {\n  border: 1px solid var(--ctux-setup-button-border-fg);\n  white-space: nowrap;\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog image-radio.ct-board-setup-mode-change-buttons {\n  gap: var(--ctux-space-2);\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog board-setup-panel.ct-fen-legal .ct-setup-illegal-board-error {\n  display: none;\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog .ct-setup-illegal-board-error {\n  color: var(--ctux-perf-bad-dialog-fg);\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog .ct-board-setup-fen-field.margin {\n  display: block;\n  margin: var(--ctux-space-4) 0 var(--ctux-space-1) !important;\n  padding-inline-end: 0;\n}\nhtml.ctux ct-dialog.ct-setup-board-dialog .ct-board-setup-fen-field.margin > .field {\n  inline-size: 100%;\n}\nhtml.ctux ct-dialog.ct-help-shortcuts-panel h3 {\n  font-size: var(--ctux-fs-lg);\n  font-weight: 500;\n  line-height: 1.5;\n  margin-block: var(--ctux-space-4) var(--ctux-space-1);\n}\nhtml.ctux ct-dialog.ct-help-shortcuts-panel h3:first-child {\n  margin-block-start: 0;\n}\nhtml.ctux ct-dialog.ct-help-shortcuts-panel .ct-help-shortcut {\n  font-size: var(--ctux-fs-sm);\n  line-height: 1.5;\n}\nhtml.ctux ct-dialog.ct-help-shortcuts-panel .ct-help-shortcut kbd {\n  font-size: inherit;\n}\nhtml.ctux .ct-setup-details-fields {\n  align-items: center;\n  gap: var(--ctux-space-4);\n  padding-block: var(--ctux-space-3);\n}\nhtml.ctux .ct-setup-details-fields > br {\n  display: none;\n}\nhtml.ctux .ct-setup-details-fields > text-field.margin {\n  flex: none;\n  inline-size: 8rem;\n  margin: 0 !important;\n  padding-inline-end: 0;\n}\nhtml.ctux .ct-setup-details-fields > text-field.margin > .field {\n  inline-size: 100%;\n}\nhtml.ctux .ct-setup-details-fields > .ct-setup-to-move {\n  block-size: 2.5rem;\n  padding-inline: var(--ctux-space-3);\n  border: 1px solid var(--outline);\n  border-radius: 0.25rem;\n  background-color: transparent;\n  color: inherit;\n  font-size: var(--ctux-fs-sm);\n}\nhtml.ctux ct-dialog:has(preferences-panel) {\n  max-inline-size: 60rem;\n}\nhtml.ctux ct-dialog:has(preferences-panel) .ct-dialog-body {\n  block-size: 44rem;\n}\nhtml.ctux ct-dialog:has(preferences-panel) .tabs.scroll {\n  scrollbar-width: none;\n}\nhtml.ctux ct-dialog:has(preferences-panel) .ct-tab-panel > :is(text-field, ct-select).margin,\nhtml.ctux ct-dialog:has(preferences-panel) text-field-with-button > text-field.margin {\n  margin-inline-start: 0 !important;\n}\nhtml.ctux ct-dialog:has(preferences-panel) .ct-tab-panel > :is(checkbox-group, radio-group) {\n  margin-inline-start: 0;\n}\nhtml.ctux ct-dialog:has(preferences-panel) .ct-checkbox-group-label {\n  font-size: var(--ctux-fs-sm);\n}\nhtml.ctux ct-dialog:has(preferences-panel) text-field-with-button button {\n  --_padding: 0 var(--ctux-space-3) !important;\n}";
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
  // The wide layout sizes two panels from live measurements, published as
  // custom properties on <html>:
  // --ctux-games-top: the games list's page offset (it fills the viewport below).
  // --ctux-movelist-max: room beside the board for the move list, after the engine.
  const setVar = (name, px) => {
    const value = `${Math.max(0, Math.round(px))}px`;
    if (root.style.getPropertyValue(name) !== value) root.style.setProperty(name, value);
  };
  const observed = new WeakSet();
  const measure = () => {
    const games = document.querySelector(".ct-gdb-gameslist");
    if (games) setVar("--ctux-games-top", games.getBoundingClientRect().top + window.scrollY);

    const board = document.querySelector(".ct-gdb-boardmovelist-panel");
    const moves = document.querySelector(".ct-gdb-move-list");
    const engine = document.querySelector(".ct-gdb-analysis-tabs");
    if (board && moves && engine) {
      // Use the bottom of the board's contents: the panel itself stretches with
      // its grid area, which a long move list would otherwise inflate.
      const boardBottom = Math.max(
        ...[...board.children].map((child) => child.getBoundingClientRect().bottom),
      );
      setVar(
        "--ctux-movelist-max",
        boardBottom - moves.getBoundingClientRect().top - engine.getBoundingClientRect().height,
      );
      // The board and engine can resize without changing the body's size.
      for (const el of [board, board.querySelector(".ct-gdb-main-board"), engine]) {
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      }
    }
  };
  const observer = new ResizeObserver(measure);
  const start = () => observer.observe(document.body);
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);

  // User page rating formats: one details section open at a time. After a
  // user's click (or Enter/Space) on a format's Details toggle, press the
  // toggle of every other open section. Only trusted events act, so our own
  // clicks don't cascade; nothing happens with the style toggled off.
  document.addEventListener("click", (e) => {
    if (!e.isTrusted || !root.classList.contains("ctux")) return;
    const format = e.target.closest?.(".ct-player-info-panel-rating-type");
    if (!format || !e.target.closest(".ct-gdb-toggle-player-info-details")) return;
    for (const other of format.parentElement.querySelectorAll(":scope > .ct-player-info-panel-rating-type")) {
      const details = other.nextElementSibling;
      if (other === format || !details || details.classList.contains("ct-hidden")) continue;
      other.querySelector(".ct-gdb-toggle-player-info-details button")?.click();
    }
  });

  // Dialogs: the site opens some at the top edge (Setup Board) and never
  // re-centers one whose content grows (Advanced Search's Material Search
  // tab, which ran off the bottom). Center each dialog vertically whenever it
  // opens or resizes, until it is dragged by its header (the site's drag
  // handle) during this opening. A dragged dialog that grows past the bottom
  // of the viewport (less a 1rem margin) moves up just enough to fit, never
  // above the top edge, as dragging it back would.
  const dragged = new WeakSet();
  document.addEventListener(
    "pointerdown",
    (e) => {
      const header = e.target.closest?.("ct-dialog .ct-dialog-header");
      if (header && !e.target.closest(".ct-dialog-close")) dragged.add(header.closest("ct-dialog"));
    },
    true,
  );
  const setTop = (dialog, px) => {
    const value = `${Math.max(0, Math.round(px))}px`;
    if (dialog.style.top !== value) dialog.style.top = value; // unchanged: no style mutation
  };
  const center = (dialog, rect) => {
    // style.top excludes the dialog's margin; rect.top includes it.
    const offset = rect.top - (parseFloat(dialog.style.top) || 0);
    setTop(dialog, (window.innerHeight - rect.height) / 2 - offset);
  };
  const dialogs = new ResizeObserver((entries) => {
    if (!root.classList.contains("ctux")) return;
    const margin = parseFloat(getComputedStyle(root).fontSize);
    for (const { target } of entries) {
      const rect = target.getBoundingClientRect();
      if (!rect.height) {
        dragged.delete(target); // closed: center it again when it reopens
      } else if (!dragged.has(target)) {
        center(target, rect);
      } else {
        const overflow = rect.bottom - (window.innerHeight - margin);
        if (overflow > 0) setTop(target, rect.top - overflow);
      }
    }
  });
  // Some dialogs (Settings) are positioned by the site after their last
  // resize, at top 0: center again when the site rewrites the position.
  const moved = new MutationObserver((records) => {
    if (!root.classList.contains("ctux")) return;
    for (const { target } of records) {
      const rect = target.getBoundingClientRect();
      if (rect.height && !dragged.has(target)) center(target, rect);
    }
  });
  const watchDialogs = (node) => {
    if (node.nodeType !== 1) return;
    const found = node.localName === "ct-dialog" ? [node] : node.querySelectorAll("ct-dialog");
    for (const dialog of found) {
      if (!observed.has(dialog)) {
        observed.add(dialog);
        dialogs.observe(dialog);
        moved.observe(dialog, { attributes: true, attributeFilter: ["style"] });
      }
    }
  };
  new MutationObserver((records) => {
    for (const record of records) record.addedNodes.forEach(watchDialogs);
  }).observe(document.documentElement, { childList: true, subtree: true });

  // Games list opening/event/site: the site's hover popup shows on every entry.
  // Mark entries that are actually cut off as the pointer enters, so the style
  // can keep the popup for those only. Set before the hover paints, so no flash.
  const clippable = ".ct-game-list-game-opening, .ct-game-list-game-event, .ct-game-list-game-site";
  document.addEventListener("mouseover", (e) => {
    const cell = e.target.closest?.(clippable);
    if (cell) cell.toggleAttribute("data-ctux-clipped", cell.scrollWidth > cell.clientWidth);
  });

  // Alt+Shift+C toggles the style for before/after comparison. The key is
  // consumed (capture phase, default prevented, propagation stopped, key-up
  // included) so neither the site's keyboard shortcuts nor the browser also act on it.
  const isToggle = (e) => e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === "KeyC";
  const consume = (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  window.addEventListener(
    "keydown",
    (e) => {
      if (!isToggle(e)) return;
      consume(e);
      if (!e.repeat) root.classList.toggle("ctux");
    },
    true,
  );
  window.addEventListener("keyup", (e) => isToggle(e) && consume(e), true);
})();

// ==UserScript==
// @name         ct-css: ChessTempo game database UX
// @namespace    ct-css
// @version      0.1.0
// @description  Contrast, centering and density improvements for chesstempo.com/game-database
// @match        https://chesstempo.com/game-database*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

const CT_CSS = "html.ctux {\n  --ctux-space-1: 4px;\n  --ctux-space-2: 8px;\n  --ctux-space-3: 12px;\n  --ctux-space-4: 16px;\n  --ctux-space-6: 24px;\n  --ctux-fs-sm: 0.8125rem;\n  --ctux-fs-md: 0.875rem;\n  --ctux-fs-lg: 1rem;\n  --ctux-text-fg: #1f2328;\n  --ctux-text-bg: #ffffff;\n  --ctux-text-muted-fg: #57606a;\n  --ctux-text-muted-bg: #ffffff;\n  --ctux-link-fg: #0a58ca;\n  --ctux-link-bg: #ffffff;\n}";
(() => {
  "use strict";
  GM_addStyle(CT_CSS);
  const root = document.documentElement;
  root.classList.add("ctux");
  // Alt+Shift+C toggles the style for before/after comparison.
  window.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && e.code === "KeyC") root.classList.toggle("ctux");
  });
})();

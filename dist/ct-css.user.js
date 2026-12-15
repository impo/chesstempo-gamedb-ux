// ==UserScript==
// @name         ct-css: ChessTempo game database UX
// @namespace    ct-css
// @version      0.1.0
// @description  Contrast, centering and density improvements for chesstempo.com/game-database
// @match        https://chesstempo.com/game-database*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

const CT_CSS = "html.ct-css {\n  --ct-space-1: 4px;\n  --ct-space-2: 8px;\n  --ct-space-3: 12px;\n  --ct-space-4: 16px;\n  --ct-space-6: 24px;\n  --ct-fs-sm: 0.8125rem;\n  --ct-fs-md: 0.875rem;\n  --ct-fs-lg: 1rem;\n  --ct-text-fg: #1f2328;\n  --ct-text-bg: #ffffff;\n  --ct-text-muted-fg: #57606a;\n  --ct-text-muted-bg: #ffffff;\n  --ct-link-fg: #0a58ca;\n  --ct-link-bg: #ffffff;\n}";
(() => {
  "use strict";
  GM_addStyle(CT_CSS);
  const root = document.documentElement;
  root.classList.add("ct-css");
  // Alt+Shift+C toggles the style for before/after comparison.
  window.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && e.code === "KeyC") root.classList.toggle("ct-css");
  });
})();

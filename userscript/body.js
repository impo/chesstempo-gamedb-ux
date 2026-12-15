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

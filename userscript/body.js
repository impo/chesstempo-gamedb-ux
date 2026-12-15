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

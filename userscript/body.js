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

  // Alt+Shift+C toggles the style for before/after comparison.
  window.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && e.code === "KeyC") root.classList.toggle("ctux");
  });
})();

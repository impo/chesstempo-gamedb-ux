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
  // The wide layout sizes three panels from live measurements, published as
  // custom properties on <html>:
  // --ctux-movelist-max: room beside the board for the move list, after the engine.
  // --ctux-tabs-max: the most the tabs panel below the moves (engine, related
  // openings...) may take: half that room, so the move list keeps the rest,
  // but at least the engine tab's full height (up to the whole room), so the
  // engine's lines never hide below a scroll (narrow windows wrap its controls).
  // --ctux-opex-max: room for the opening explorer, from its top to the board's.
  const setVar = (name, px) => {
    const value = `${Math.max(0, Math.round(px))}px`;
    if (root.style.getPropertyValue(name) !== value) root.style.setProperty(name, value);
  };
  const observed = new WeakSet();
  // The engine tab's full height (tab strip included), from the bottom of its
  // contents, so a capped (scrolling) pane still reports what it needs. Kept
  // from the last time the engine tab showed, so the cap doesn't change as
  // other tabs are picked.
  let engineNeed = 0;
  const measureEngine = (tabs) => {
    const pane = tabs.querySelector(".ct-gdb-engine");
    if (!pane?.offsetParent) return;
    const top = pane.getBoundingClientRect().top - pane.scrollTop;
    const bottom = Math.max(...[...pane.children].map((child) => child.getBoundingClientRect().bottom));
    const tabsBox = tabs.getBoundingClientRect();
    const paneBox = pane.getBoundingClientRect();
    engineNeed =
      paneBox.top - tabsBox.top + (bottom - top) +
      parseFloat(getComputedStyle(pane).paddingBlockEnd) + (tabsBox.bottom - paneBox.bottom);
  };
  const measure = () => {
    const board = document.querySelector(".ct-gdb-boardmovelist-panel");
    const moves = document.querySelector(".ct-gdb-move-list");
    const engine = document.querySelector(".ct-gdb-analysis-tabs");
    if (board && moves && engine) {
      // Use the bottom of the board's contents: the panel itself stretches with
      // its grid area, which a long move list would otherwise inflate.
      const boardBottom = Math.max(
        ...[...board.children].map((child) => child.getBoundingClientRect().bottom),
      );
      // The opening explorer gets the room below the quick search, down to
      // the same line, so no column outgrows the board and pushes the games
      // list down.
      const opex = document.querySelector(".ct-gdb-opex");
      // Floored: rounding up could overshoot the board by a pixel.
      if (opex) setVar("--ctux-opex-max", Math.floor(boardBottom - opex.getBoundingClientRect().top));
      const room = boardBottom - moves.getBoundingClientRect().top;
      measureEngine(engine);
      setVar("--ctux-tabs-max", Math.min(room, Math.max(room / 2, Math.ceil(engineNeed))));
      setVar(
        "--ctux-movelist-max",
        room - engine.getBoundingClientRect().height,
      );
    }
  };
  // Measure whenever something that moves these lines resizes: the board,
  // the engine tabs, and what sits above the panels (toolbar, player summary,
  // quick search). Not the page: the games list fills the viewport, so the
  // page keeps its size through all of these. Each is watched as soon as it
  // appears (observing also measures once).
  const observer = new ResizeObserver(measure);
  const panels = [
    ".ct-gdb-boardmovelist-panel",
    ".ct-gdb-main-board",
    ".ct-gdb-analysis-tabs",
    ".ct-gdb-toolbar",
    ".ct-gdb-player-summary-panel",
    ".ct-gdb-quick-search",
    // The engine pane keeps its capped size as lines appear; its lines don't.
    ".ct-gdb-engine .ct-analysis-lines-out",
  ];
  const watchPanels = () => {
    for (const selector of panels) {
      const el = document.querySelector(selector);
      if (el && !observed.has(el)) {
        observed.add(el);
        observer.observe(el);
      }
    }
  };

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

  // Opening preview boards (opening cells in the openings list and the games
  // list): the site centers the hover board over the whole cell, about 900px
  // wide in the openings list, so it showed at one x whatever was hovered,
  // and shows it anywhere over the cell. While the pointer is over such a
  // cell, body[data-ctux-tip] says whether it is on the name's link ("link")
  // or only on the cell ("cell", where the style hides the board). On the
  // link, publish where the board goes: centered above the link's visible
  // part (the games list cuts long names off with an ellipsis), kept in the
  // viewport, below the link when there's no room above.
  const tipGap = 8;
  document.addEventListener(
    "mousemove",
    (e) => {
      const cell = e.target.closest?.(".ct-game-list-game-opening-cell");
      if (!cell) {
        if (document.body.hasAttribute("data-ctux-tip")) document.body.removeAttribute("data-ctux-tip");
        return;
      }
      const link = e.target.closest(".ct-game-list-game-opening-cell a");
      if (link) {
        const tip = document.querySelector(".ct-tooltip.is-active:has(> .ct-position-tooltip)");
        const w = tip?.offsetWidth || 166;
        const h = tip?.offsetHeight || 166;
        const box = (link.parentElement.closest(".ct-game-list-game-opening") || cell).getBoundingClientRect();
        const r = link.getClientRects()[0] || link.getBoundingClientRect();
        const center = (Math.max(r.left, box.left) + Math.min(r.right, box.right)) / 2;
        const x = Math.min(Math.max(center - w / 2, 4), window.innerWidth - w - 4);
        let y = r.top - h - tipGap;
        if (y < 4) y = r.bottom + tipGap;
        setVar("--ctux-tip-x", x);
        setVar("--ctux-tip-y", y);
      }
      const on = link ? "link" : "cell";
      if (document.body.getAttribute("data-ctux-tip") !== on) document.body.setAttribute("data-ctux-tip", on);
    },
    { passive: true },
  );
  // The site starts the preview (and, when it has the opening's last move,
  // the move's animation 250ms later) once the pointer rests anywhere over
  // the cell, so off the link the animation could play out unseen. Keep the
  // site's pointerover off the blank part of the cell: the preview then
  // starts only once the pointer is on the link.
  window.addEventListener(
    "pointerover",
    (e) => {
      if (!root.classList.contains("ctux")) return;
      if (e.target.closest?.(".ct-game-list-game-opening-cell") && !e.target.closest("a")) {
        e.stopPropagation();
      }
    },
    true,
  );

  // Game header: a click on its blank space (anything but a link or the
  // edit icon) toggles the event/site/date details in place of the player
  // names (the style crossfades on data-ctux-details). A click that ends a
  // text selection leaves it alone, so the details can still be copied.
  document.addEventListener("click", (e) => {
    if (!root.classList.contains("ctux")) return;
    const header = e.target.closest?.(".ct-gdb-game-header.ct-game-header-compact");
    if (!header || e.target.closest("a, button, input, select, textarea, ct-icon, [role=button]")) return;
    if (!getSelection().isCollapsed) return;
    header.toggleAttribute("data-ctux-details");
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
    watchPanels();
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

(() => {
  "use strict";
  // Construct stylesheet to load despite CSP blocking <style>
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(CTUX_CSS);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

  const root = document.documentElement;
  root.classList.add("ctux");
  // Wide layout published on <html>
  // --ctux-opex-max: room for the opening explorer
  const setVar = (name, px) => {
    const value = `${Math.max(0, Math.round(px))}px`;
    if (root.style.getPropertyValue(name) !== value) root.style.setProperty(name, value);
  };
  const observed = new WeakSet();
  const measure = () => {
    const board = document.querySelector(".ct-gdb-boardmovelist-panel");
    if (board) {
      // Use the bottom of the board's contents (panel scales w grid area)
      const boardBottom = Math.max(
        ...[...board.children].map((child) => child.getBoundingClientRect().bottom),
      );
      // The opening explorer gets the room below quick search and aligns to board bottom
      const opex = document.querySelector(".ct-gdb-opex");
      // floor to avoid overshooting board bottom
      if (opex) setVar("--ctux-opex-max", Math.floor(boardBottom - opex.getBoundingClientRect().top));
    }
  };

  // Set observer for panel resizes
  const observer = new ResizeObserver(measure);
  const panels = [
    ".ct-gdb-boardmovelist-panel",
    ".ct-gdb-main-board",
    ".ct-gdb-toolbar",
    ".ct-gdb-player-summary-panel",
    ".ct-gdb-quick-search",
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

  // User page rating formats
  document.addEventListener("click", (e) => {
    if (!e.isTrusted || !root.classList.contains("ctux")) return;
    const format = e.target.closest?.(".ct-player-info-panel-rating-type");
    if (!format || !e.target.closest(".ct-gdb-toggle-player-info-details")) return;

    // Time control details open with mutual exclusivity
    for (const other of format.parentElement.querySelectorAll(":scope > .ct-player-info-panel-rating-type")) {
      const details = other.nextElementSibling;
      if (other === format || !details || details.classList.contains("ct-hidden")) continue;
      other.querySelector(".ct-gdb-toggle-player-info-details button")?.click();
    }
  });

  // Opening theory previews

  // body[data-ctux-tip] says whether it is on the opening's link or cell.
  // Link: preview centered above the link's visible part
  // Cell: do not render preview
  const tipGap = 8;
  const tipCell = ".ct-game-list-game-opening-cell, .ct-gdb-opening-summary-name";
  document.addEventListener(
    "mousemove",
    (e) => {
      const cell = e.target.closest?.(tipCell);
      if (!cell) {
        if (document.body.hasAttribute("data-ctux-tip")) document.body.removeAttribute("data-ctux-tip");
        return;
      }
      const link = e.target.closest("a");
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

  // Make sure opening preview animation works
  window.addEventListener(
    "pointerover",
    (e) => {
      if (!root.classList.contains("ctux")) return;
      if (e.target.closest?.(tipCell) && !e.target.closest("a")) {
        e.stopPropagation();
      }
    },
    true,
  );

  // Game header toggle for event details on clicking blank space
  document.addEventListener("click", (e) => {
    if (!root.classList.contains("ctux")) return;
    const header = e.target.closest?.(".ct-gdb-game-header.ct-game-header-compact");
    if (!header || e.target.closest("a, button, input, select, textarea, ct-icon, [role=button]")) return;
    if (!getSelection().isCollapsed) return;
    header.toggleAttribute("data-ctux-details");
  });

  // Center each dialog vertically whenever it opens/resizes
  // A dragged dialog that grows past the bottom should scale to fit in viewport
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

  // Games list opening/event/site: only render hover box on cut-off entries
  const clippable = ".ct-game-list-game-opening, .ct-game-list-game-event, .ct-game-list-game-site";
  document.addEventListener("mouseover", (e) => {
    const cell = e.target.closest?.(clippable);
    if (cell) cell.toggleAttribute("data-ctux-clipped", cell.scrollWidth > cell.clientWidth);
  });
})();

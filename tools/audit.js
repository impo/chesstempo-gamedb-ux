// In-page audit, run via the Chrome JS tool. Returns JSON:
//  - contrast: visible text elements below WCAG AA, grouped by a class signature
//  - layout: horizontal offset of the given content selectors from viewport center
//  - rows: how many matches of a row selector are fully visible above the fold
// Call: ctAudit({ content: ["#main"], rows: "table tr" })
window.ctAudit = ({ content = [], rows = null } = {}) => {
  const parse = (s) => {
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, b, a = 1] = m[1]
      .split(/[ ,/]+/)
      .filter(Boolean)
      .map(Number);
    return { r, g, b, a };
  };
  const lum = ({ r, g, b }) =>
    [r, g, b]
      .map((c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
  const blend = (top, under) => ({
    r: top.r * top.a + under.r * (1 - top.a),
    g: top.g * top.a + under.g * (1 - top.a),
    b: top.b * top.a + under.b * (1 - top.a),
    a: 1,
  });
  // Effective background: composite translucent ancestors down to white.
  // An inline ancestor split around a block child (the move list's current
  // move around its move number) has no area and paints nothing behind it.
  const paints = (n) =>
    getComputedStyle(n).display !== "inline" || [...n.getClientRects()].some((r) => r.width && r.height);
  const bgOf = (el) => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      if (n !== el && !paints(n)) continue;
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0) {
        layers.push(c);
        if (c.a === 1) break;
      }
    }
    return layers.reverse().reduce((acc, c) => blend(c, acc), { r: 255, g: 255, b: 255, a: 1 });
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const sig = (el) => el.tagName.toLowerCase() + [...el.classList].map((c) => "." + c).join("");

  const fails = {};
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (t) => (t.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const seen = new Set();
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    // SVG text (opex bars) and the board need manual checks: backgrounds aren't CSS there.
    if (!el || seen.has(el) || el.closest("svg, chess-board")) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (cs.visibility === "hidden" || cs.display === "none" || !rect.width || !rect.height) continue;
    const bg = bgOf(el);
    const fg = blend(parse(cs.color), bg);
    const size = parseFloat(cs.fontSize),
      bold = Number(cs.fontWeight) >= 700;
    const large = size >= 24 || (bold && size >= 18.66);
    const r = ratio(fg, bg),
      min = large ? 3 : 4.5;
    if (r < min) {
      const k = `${sig(el)} | ${cs.color} on rgb(${bg.r | 0}, ${bg.g | 0}, ${bg.b | 0})`;
      (fails[k] ??= { ratio: +r.toFixed(2), min, count: 0, sample: el.textContent.trim().slice(0, 40) }).count++;
    }
  }

  const cx = innerWidth / 2;
  const layout = content.map((s) => {
    const el = document.querySelector(s);
    if (!el) return { selector: s, missing: true };
    const r = el.getBoundingClientRect();
    return { selector: s, left: r.left | 0, width: r.width | 0, centerOffset: Math.round(r.left + r.width / 2 - cx) };
  });

  const visibleRows = rows
    ? [...document.querySelectorAll(rows)].filter((r) => {
        const b = r.getBoundingClientRect();
        return b.top >= 0 && b.bottom <= innerHeight && b.height;
      }).length
    : null;

  return JSON.stringify(
    {
      viewport: [innerWidth, innerHeight],
      styled: document.documentElement.classList.contains("ctux"),
      contrast: fails,
      layout,
      visibleRows,
    },
    null,
    1,
  );
};

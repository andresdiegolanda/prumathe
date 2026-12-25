/* The player of the tips: it draws the pieces of an animation as SVG and moves them with CSS, one
   step at a time, when the reader asks. Each tip is written in its question, in the file of its lesson:
   [cut, step, step, ...], and a step is [english, spanish, changes]: changes maps the name of a piece to
   the piece, or to null to take it away, over what the step before left. The first "cut" steps are the
   tip; the rest is shown only after the right answer. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', W = 640, H = 220;
  let lang = 'en';
  const t = (es, en) => (lang === 'es' ? es : en);
  const el = (n, a, ...k) => { const e = document.createElement(n); for (const [x, v] of Object.entries(a || {})) x.startsWith('on') ? e.addEventListener(x.slice(2), v) : e.setAttribute(x, v); e.append(...k); return e; };
  const tx = (v) => String(Array.isArray(v) ? t(v[1], v[0]) : v);
  const svg = (n, a, ...k) => { const e = document.createElementNS(NS, n); for (const [x, v] of Object.entries(a || {})) if (v != null) e.setAttribute(x, v); e.append(...k); return e; };
  const label = (x, y, s, cls, anchor) => { const e = svg('text', { x, y, class: cls, 'text-anchor': anchor || 'middle' }); e.textContent = tx(s); return e; };

  // The pieces. cls: "ok", "bad", "hot", "gold", "dim" or "off". A text can be [english, spanish].
  const AK = (window.COURSE_TIP_KIT = {
    // A box with its name, and a second line below it.
    B: (x, y, w, h, name, cls = "", sub = "") => ({ x, y, w, h, name, cls, sub, k: "box" }),
    // A log, or any frame that holds other pieces.
    L: (x, y, w, h, cls = "") => ({ x, y, w, h, cls, k: "lane" }),
    // A record: a small cell with a short text.
    R: (x, y, name, cls = "", w = 36) => ({ x, y, w, h: 26, name, cls, k: "rec" }),
    // A line that ends in an arrow.
    A: (x1, y1, x2, y2, cls = "") => ({ x: 0, y: 0, x1, y1, x2, y2, cls, k: "arrow" }),
    // A loose text. anchor: start, middle or end.
    X: (x, y, name, cls = "", anchor = "middle") => ({ x, y, name, cls, anchor, k: "text" }),
    // A row of records, named p0, p1, ...
    row: (p, x, y, names, cls = "", w = 36) => Object.fromEntries(names.map((n, i) => [p + i, AK.R(x + i * (w + 5), y, n, cls, w)])),
  });
  // Whole drawings, made of those pieces. A name is a text, [english, spanish], or either of them with its cls
  // and its second line: [english, spanish, cls, sub]. In a tray it can also be "english|spanish|cls".
  const read = v => { if (!Array.isArray(v)) { const [en, es, cls] = String(v).split("|"); return { name: es ? [en, es] : en, cls: cls || "", sub: "" }; } return { name: [v[0], v[1]], cls: v[2] || "", sub: v[3] || "" }; };
  Object.assign(AK, {
    // Boxes in a row, joined by arrows: b0, a0, b1, ...
    chain: (list, { y = 80, h = 54 } = {}) => {
      const w = [0, 180, 180, 160, 126, 104][list.length], gap = list.length > 1 ? (600 - list.length * w) / (list.length - 1) : 0, out = {};
      list.forEach((v, i) => { const p = read(v), x = 20 + i * (w + gap); out["b" + i] = AK.B(x, y, w, h, p.name, p.cls, p.sub); if (i) out["a" + (i - 1)] = AK.A(x - gap + 5, y + h / 2, x - 6, y + h / 2); });
      return out;
    },
    // A log with its records: l + p for the log, p0, p1, ... for the records.
    tray: (p, y, list, { w = 48, x = 60, W: wide = 520 } = {}) => {
      const out = { ["l" + p]: AK.L(x, y, wide, 46) };
      list.forEach((v, i) => { const q = read(v); out[p + i] = AK.R(x + 10 + i * (w + 5), y + 10, q.name, q.cls, w); });
      return out;
    },
    // Candidates side by side: m0, m1, ... hi is the right one, once it can be told.
    opts: (list, hi = -1, y = 85, h = 46) => { const w = (600 - (list.length - 1) * 12) / list.length; return Object.fromEntries(list.map((v, i) => { const p = read(v); return ["m" + i, AK.B(20 + i * (w + 12), y, w, h, p.name, hi < 0 ? p.cls : i === hi ? "ok" : "dim", p.sub)]; })); },
    // The line below, for a question or a conclusion, and the line above.
    Q: (name, cls = "hot", y = 190) => ({ q: AK.X(320, y, name, "big " + cls) }),
    H: (name, cls = "", y = 32) => ({ h: AK.X(320, y, name, "big " + cls) }),
  });
  const inside = p => {
    if (p.k === "arrow") return [svg("path", { d: `M${p.x1} ${p.y1}L${p.x2} ${p.y2}`, "marker-end": "url(#a-tip)" })];
    if (p.k === "text") return [label(0, 0, p.name, "", p.anchor)];
    const out = [svg("rect", { width: p.w, height: p.h, rx: p.k === "rec" ? 4 : 8 })];
    if (p.k === "box") { out.push(label(p.w / 2, p.h / 2 + (tx(p.sub) ? -2 : 5), p.name, "nm")); if (tx(p.sub)) out.push(label(p.w / 2, p.h / 2 + 14, p.sub, "sb")); }
    if (p.k === "rec") out.push(label(p.w / 2, 17.5, p.name, "rc"));
    return out;
  };
  const stateAt = (steps, i) => { const s = {}; for (let k = 0; k <= i; k++) for (const [id, p] of Object.entries(steps[k][2])) { if (p) s[id] = p; else delete s[id]; } return s; };

  // The player of one question. open() shows the rest, starting at the consequence when the tip was already read.
  window.courseTip = (tip, language, full) => {
    lang = language;
    const [cut, ...steps] = tip;
    let i = 0, max = full ? steps.length : cut;
    const g = svg("g"), pieces = new Map();
    const pic = svg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, svg("defs", {}, svg("marker", { id: "a-tip", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, svg("path", { d: "M0 0L8 4L0 8z" }))), g);
    const say = el("p", { class: "tip-say", "aria-live": "polite" }), count = el("span", { class: "tip-count" }), end = el("span", { class: "tip-end" });
    const back = el("button", { class: "btn", type: "button", onclick: () => { i--; paint(); } });
    const next = el("button", { class: "btn primary", type: "button", onclick: () => { i++; paint(); } });
    const node = el("section", { class: "tip-anim" }, el("div", { class: "tip-pic", tabindex: "-1" }, pic), say, el("div", { class: "tip-row" }, back, next, count, end));
    const place = (e, p) => { e.style.transform = `translate(${p.x}px,${p.y}px)`; };
    function paint() {
      const now = stateAt(steps, i);
      for (const [k, o] of pieces) if (!now[k]) { pieces.delete(k); o.e.classList.add("gone"); setTimeout(() => o.e.remove(), 320); }
      // The frames go first, so that what they hold is drawn over them.
      for (const [k, p] of Object.entries(now).sort((a, b) => (b[1].k === "lane") - (a[1].k === "lane"))) {
        const sig = JSON.stringify([p.k, p.w, p.h, p.x1, p.y1, p.x2, p.y2, p.anchor, p.name && tx(p.name), p.sub && tx(p.sub)]);
        let o = pieces.get(k);
        if (!o) {
          o = { e: svg("g") }; pieces.set(k, o); place(o.e, p); o.e.setAttribute("class", "tip-p new");
          if (p.k === "lane") g.prepend(o.e); else g.append(o.e);
          void o.e.getBoundingClientRect();
        }
        if (o.sig !== sig) { o.e.replaceChildren(...inside(p)); o.sig = sig; }
        o.e.setAttribute("class", `tip-p tip-${p.k} ${p.cls}`); place(o.e, p);
      }
      say.textContent = t(steps[i][1], steps[i][0]); pic.setAttribute("aria-label", say.textContent);
      node.setAttribute("aria-label", t("Explicación animada", "Animated explanation"));
      back.textContent = t("Atrás", "Back"); next.textContent = t("Seguir", "Next");
      back.disabled = i === 0; next.disabled = i === max - 1;
      count.textContent = (i + 1) + t(" de ", " of ") + max;
      end.textContent = max < steps.length && i === max - 1 ? t("Hasta acá la pista: la conclusión es tuya.", "This is as far as the tip goes: the conclusion is yours.") : "";
    }
    paint();
    return {
      node,
      repaint: (language) => { lang = language; paint(); },
      open: () => { if (max < steps.length) { max = steps.length; i = cut; } paint(); },
    };
  };
})();

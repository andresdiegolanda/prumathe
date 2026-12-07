/* Drawing helpers shared by the glossary (assets/glossary.js) and the magnifiers of the big picture
   (assets/lupas.js). A drawing is SVG with the gl- classes of assets/course.css, so it follows the
   skin, with no ids and no inline styles; a box with text is a <g data-box>, and the browser pass
   checks that its text stays inside. fig() draws once per language: t(en, es) picks the text. */
window.KAFKA_FIGURES = (() => {
  const B = (en, es) => ({ en, es });
  const X = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const n = (v) => Math.round(v * 10) / 10;
  const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="gl-fig" aria-hidden="true" focusable="false">${body}</svg>`;
  // A box with lines of text centred in it; a line is a string or [text, classes].
  const box = (x, y, w, h, lines = [], cls = '') => {
    const ls = (Array.isArray(lines) ? lines : [lines]).map((l) => (Array.isArray(l) ? l : [l, '']));
    return `<g data-box="" class="gl-g${cls ? ' ' + cls : ''}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>${ls.map(([t, c], i) => `<text x="${n(x + w / 2)}" y="${n(y + h / 2 + (i - (ls.length - 1) / 2) * 12.5 + 3.6)}" text-anchor="middle"${c ? ` class="${c}"` : ''}>${X(t)}</text>`).join('')}</g>`;
  };
  const label = (x, y, t, cls = '', anchor = 'start') => `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ''}>${X(t)}</text>`;
  const line = (x1, y1, x2, y2, cls = 'gl-line') => `<path class="${cls}" d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}"/>`;
  const arrow = (x1, y1, x2, y2, cls = '') => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${n(x2 - 6.5 * Math.cos(a + d))} ${n(y2 - 6.5 * Math.sin(a + d))}`;
    return `<g class="gl-arrow${cls ? ' ' + cls : ''}"><path d="M${n(x1)} ${n(y1)}L${n(x2 - 4 * Math.cos(a))} ${n(y2 - 4 * Math.sin(a))}"/><path class="gl-head" d="M${n(x2)} ${n(y2)}L${p(0.42)}L${p(-0.42)}Z"/></g>`;
  };
  // A bracket under a run (its ends point up), or over it (its ends point down).
  const under = (x1, x2, y) => `<path class="gl-line" d="M${n(x1)} ${n(y - 4)}V${n(y)}H${n(x2)}V${n(y - 4)}"/>`;
  const over = (x1, x2, y) => `<path class="gl-line" d="M${n(x1)} ${n(y + 4)}V${n(y)}H${n(x2)}V${n(y + 4)}"/>`;
  const fig = (build, caption) => ({ svg: { en: build((en) => en), es: build((en, es) => es) }, caption });
  return { B, svg, box, label, line, arrow, under, over, fig };
})();

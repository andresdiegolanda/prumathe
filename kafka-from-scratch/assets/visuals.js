/* SVG models are illustrative, deterministic and entirely local.
   Colors come from one palette per skin (light, dark, reading, projector); render() picks the
   palette from its theme argument, or from html[data-theme] when it runs in a browser. */
window.KafkaVisuals = (() => {
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  let language = 'en',
    details = {};
  const t = (en, es) => (language === 'es' ? es : en);
  const PALETTES = {
    light: {
      ink: '#193c3a',
      green: '#247b61',
      mint: '#d4f0df',
      orange: '#dc7841',
      amber: '#f7dba7',
      purple: '#7364b0',
      blue: '#4d82ae',
      red: '#b9524d',
      line: '#b8cbc3',
      muted: '#667b73',
      white: '#fffef8',
      panel: '#edf2eb',
      panelAlt: '#e9ece5',
      glass: '#e5efe6',
      ghost: '#ecddd8',
      fail: '#f3d4cd',
    },
    dark: {
      ink: '#e4ede7',
      green: '#5ec79c',
      mint: '#1f4a3b',
      orange: '#f09a66',
      amber: '#6e5a26',
      purple: '#a79ae0',
      blue: '#7fb0da',
      red: '#e07f78',
      line: '#3b5a50',
      muted: '#9bb0a6',
      white: '#172b27',
      panel: '#1b332e',
      panelAlt: '#203b35',
      glass: '#182f2a',
      ghost: '#45302c',
      fail: '#552c29',
    },
    reading: {
      ink: '#1a2825',
      green: '#247b61',
      mint: '#d4f0df',
      orange: '#d06f38',
      amber: '#f7dba7',
      purple: '#6a5ba8',
      blue: '#45779f',
      red: '#b04a45',
      line: '#aebfb6',
      muted: '#4f655b',
      white: '#fffdf7',
      panel: '#edf1ea',
      panelAlt: '#e8ebe3',
      glass: '#e6eee6',
      ghost: '#ecddd8',
      fail: '#f3d4cd',
    },
    projector: {
      ink: '#0a1d1a',
      green: '#176a4d',
      mint: '#cfe8d6',
      orange: '#c5601f',
      amber: '#f3d08a',
      purple: '#5a4a9c',
      blue: '#356a95',
      red: '#a8403b',
      line: '#8fa89d',
      muted: '#2d443d',
      white: '#ffffff',
      panel: '#e6ece5',
      panelAlt: '#e1e6de',
      glass: '#e3ece3',
      ghost: '#efd6cf',
      fail: '#f2c9bf',
    },
  };
  let C = PALETTES.light;
  function palette(theme) {
    return PALETTES[theme] || PALETTES.light;
  }
  function currentTheme() {
    return typeof document !== 'undefined' ? document.documentElement.dataset.theme : undefined;
  }
  function txt(x, y, s, size = 14, color = C.ink, anchor = 'start', extra = '') {
    return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
  }
  function box(x, y, w, h, label, sub = '', color = C.green, id = '', info = '') {
    if (id) details[id] = info || label;
    return `<g ${id ? `class="selectable" tabindex="0" role="button" aria-label="${esc(label)}" data-node="${id}"` : ''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${C.white}" stroke="${color}" stroke-width="1.5"/>${txt(x + w / 2, y + h / 2 + (sub ? -4 : 5), label, 16, color, 'middle', 'font-weight="650"')}${sub ? txt(x + w / 2, y + h / 2 + 19, sub, 11, C.muted, 'middle') : ''}</g>`;
  }
  function arrow(x, y, x2, y2, color = C.green, dash = false) {
    return `<path d="M${x} ${y} C${(x + x2) / 2} ${y},${(x + x2) / 2} ${y2},${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2" ${dash ? 'stroke-dasharray="5 5"' : ''} marker-end="url(#arrow-${color.slice(1)})"/>`;
  }
  function pill(x, y, w, label, color = C.mint) {
    return `<rect x="${x}" y="${y}" width="${w}" height="29" rx="14" fill="${color}"/>${txt(x + w / 2, y + 19, label, 12, C.ink, 'middle')}`;
  }
  function heading(a, b) {
    return (
      txt(35, 38, a, 12, C.green, 'start', 'letter-spacing="2" font-weight="700"') +
      txt(35, 66, b, 19, C.ink)
    );
  }
  function metric(x, y, n, label, color = C.green) {
    return (
      txt(x, y, n, 36, color, 'middle', 'font-weight="650"') +
      txt(x, y + 24, label, 12, C.muted, 'middle')
    );
  }
  /* Pieces for the models of assets/models.js, one per lesson. Every model speaks the same visual
     language: orange writes, green stores, purple reads, blue coordinates, red fails. A piece with an
     id can be selected and inspected, and the beats of a scene can name it as a place. */
  function zone(x, y, w, h, title, color = C.line) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${C.glass}" stroke="${color}" stroke-dasharray="6 6"/>${title ? txt(x + 14, y + 20, title, 11, C.muted, 'start', 'letter-spacing="1.5" font-weight="700"') : ''}`;
  }
  // A record: 59 by 43, its label and, under it, its offset. fill is a palette name.
  function rec(x, y, label, sub = '', fill = 'mint', id = '', info = '', stroke = '') {
    if (id) details[id] = info || label;
    const f = C[fill] || fill;
    return `<g ${id ? `class="selectable record-token" tabindex="0" role="button" aria-label="${esc(label)}" data-node="${id}"` : ''}><rect x="${x}" y="${y}" width="59" height="43" rx="6" fill="${f}" stroke="${stroke ? C[stroke] || stroke : C.line}" ${stroke ? 'stroke-width="2"' : ''}/>${txt(x + 29.5, y + 19, label, 12, C.ink, 'middle')}${sub !== '' ? txt(x + 29.5, y + 34, sub, 10, C.muted, 'middle') : ''}</g>`;
  }
  // What a record of a log says when it is selected, unless its model has something better to say.
  const recordInfo = (label, offset) => (offset === '' ? t(`The record ${label}.`, `El mensaje ${label}.`) : t(`The record ${label}, at offset ${offset}.`, `El mensaje ${label}, en el offset ${offset}.`));
  // A log drawn as a lane: a title above it and its records from x on, 69 apart.
  function log(x, y, w, title, records, id = '', info = '') {
    let s = (title ? txt(x, y - 8, title, 12, C.muted, 'start', 'font-weight="600"') : '') + `<g ${id ? `data-node="${id}" class="selectable" tabindex="0" role="button" aria-label="${esc(title)}"` : ''}><rect x="${x}" y="${y}" width="${w}" height="61" rx="9" fill="${C.panel}" stroke="${C.line}"/></g>`;
    if (id) details[id] = info || title;
    records.forEach((r, i) => {
      if (!r) return;
      const v = typeof r === 'object' ? r : { label: r };
      s += v.gone
        ? `<rect x="${x + 12 + 69 * i}" y="${y + 9}" width="59" height="43" rx="6" fill="${C.ghost}" opacity="0.85"/>${txt(x + 41.5 + 69 * i, y + 28, v.label, 12, C.muted, 'middle')}<path d="M${x + 18 + 69 * i} ${y + 30.5}H${x + 65 + 69 * i}" stroke="${C.red}" stroke-width="2"/>`
        : rec(x + 12 + 69 * i, y + 9, v.label, v.offset === undefined ? i : v.offset, v.fill || 'mint', v.id || '', v.info || recordInfo(v.label, v.offset === undefined ? i : v.offset), v.stroke || '');
    });
    return s;
  }
  // The middle of record i of a log drawn at (x, y): where a token lands on it.
  const slotOf = (x, y, i) => [x + 41.5 + 69 * i, y + 30.5];
  // A database or a volume: a cylinder.
  function cyl(x, y, w, h, label, sub = '', color = C.ink, id = '', info = '') {
    if (id) details[id] = info || label;
    return `<g ${id ? `class="selectable" tabindex="0" role="button" aria-label="${esc(label)}" data-node="${id}"` : ''}><rect x="${x}" y="${y + 9}" width="${w}" height="${h - 18}" fill="${C.white}" stroke="${color}" stroke-width="1.5"/><path d="M${x} ${y + 9}V${y + h - 9}A${w / 2} 9 0 0 0 ${x + w} ${y + h - 9}V${y + 9}" fill="${C.white}" stroke="${color}" stroke-width="1.5"/><ellipse cx="${x + w / 2}" cy="${y + 9}" rx="${w / 2}" ry="9" fill="${C.white}" stroke="${color}" stroke-width="1.5"/>${txt(x + w / 2, y + h / 2 + (sub ? 2 : 8), label, 15, color, 'middle', 'font-weight="650"')}${sub ? txt(x + w / 2, y + h / 2 + 21, sub, 11, C.muted, 'middle') : ''}</g>`;
  }
  // A short tag, as wide as its text.
  function chip(x, y, label, color = C.mint, ink = C.ink) {
    const w = 16 + String(label).length * 6.6;
    return `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${color}"/>${txt(x + w / 2, y + 15, label, 11, ink, 'middle')}`;
  }
  // A reader's position under a log: a triangle that points at a record, and its name.
  function marker(x, y, label, color = C.purple) {
    return `<path d="M${x} ${y}l-7 12h14z" fill="${color}"/>${txt(x, y + 28, label, 12, color, 'middle', 'font-weight="600"')}`;
  }
  function line(x, y, x2, y2, color = C.line, dash = false) {
    return `<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2" ${dash ? 'stroke-dasharray="5 5"' : ''} marker-end="url(#arrow-${color.slice(1)})"/>`;
  }
  // A path of straight segments through points [[x, y], ...], with an arrow at its end.
  function route(points, color = C.line, dash = false) {
    return `<path d="M${points.map((p) => p.join(' ')).join('L')}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" ${dash ? 'stroke-dasharray="5 5"' : ''} marker-end="url(#arrow-${color.slice(1)})"/>`;
  }
  function ghost(x, y, w, h) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.ghost}" opacity="0.8"/><path d="M${x + 8} ${y + h / 2}H${x + w - 8}" stroke="${C.red}" stroke-width="2"/>`;
  }
  function cross(x, y) {
    return `<path d="M${x - 12} ${y - 12}L${x + 12} ${y + 12}M${x + 12} ${y - 12}L${x - 12} ${y + 12}" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`;
  }
  function murmur2(str) {
    let b = new TextEncoder().encode(str),
      len = b.length,
      h = (0x9747b28c ^ len) | 0,
      m = 0x5bd1e995;
    let i = 0;
    for (; i + 4 <= len; i += 4) {
      let k = b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24);
      k = Math.imul(k, m);
      k ^= k >>> 24;
      k = Math.imul(k, m);
      h = Math.imul(h, m) ^ k;
    }
    let r = len - i;
    if (r === 3) h ^= b[i + 2] << 16;
    if (r >= 2) h ^= b[i + 1] << 8;
    if (r >= 1) {
      h ^= b[i];
      h = Math.imul(h, m);
    }
    h ^= h >>> 13;
    h = Math.imul(h, m);
    h ^= h >>> 15;
    return (h & 0x7fffffff) >>> 0;
  }
  function render(type, step, state, lang, theme) {
    language = lang;
    C = palette(theme || currentTheme());
    details = {};
    let s = '',
      controls = [],
      story = null;
    // The boxes that are a script of Kafka, with more to show in their detail (assets/scripts.js).
    const scripts = {};
    // The state a model of assets/models.js starts from in each scene; the buttons of the app move from it.
    const values = {};
    const value = (key, v) => (values[key] = state[key] !== undefined ? state[key] : v);
    const button = (action, en, es) => controls.push({ kind: 'button', action, label: t(en, es) });
    const range = (key, en, es, min, max, value) =>
      controls.push({ kind: 'range', key, label: t(en, es), min, max, value });
    const own = typeof window !== 'undefined' && window.KAFKA_MODELS ? window.KAFKA_MODELS[type] : null;
    if (own) {
      // A model drawn for one lesson, from assets/models.js.
      const field = (key, en, es, value, max = 40) => controls.push({ kind: 'text', key, label: t(en, es), value, max });
      const choice = (key, en, es, options, value) => controls.push({ kind: 'select', key, label: t(en, es), options, value });
      // Two or more states of the model, all in view, the current one checked: [[value, en, es], ...].
      const toggle = (key, en, es, options, value) =>
        controls.push({ kind: 'toggle', key, label: t(en, es), options: options.map(([v, oen, oes]) => ({ value: v, label: t(oen, oes) })), value });
      // A model can tell its scene over the state the reader chose: k.story(beats), with the same
      // shape as the beats of curriculum.js and the values of that state in its texts.
      s = own({ step, state, value, t, C, box, rec, log, slotOf, cyl, chip, marker, pill, arrow, line, route, zone, ghost, cross, txt, heading, metric, button, range, field, choice, toggle, murmur2, details: (id, text) => (details[id] = text), script: (id) => (scripts[id] = true), story: (list) => (story = list) });
    }
    const defs = Object.values(C)
      .filter((x) => /^#[0-9a-f]{6}$/i.test(x))
      .map(
        (c) =>
          `<marker id="arrow-${c.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${c}"/></marker>`,
      )
      .join('');
    return {
      svg: `<svg viewBox="0 0 760 460" role="group" aria-label="${esc(t('Interactive teaching model. Select labeled objects for details.', 'Modelo didáctico interactivo. Seleccioná objetos para ver detalles.'))}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${s}</svg>`,
      controls,
      details,
      scripts,
      values,
      story,
    };
  }
  /* The beats of a scene, as curriculum.js writes them, turned into the moments that app.js plays
     over the model of that scene. A beat is { en, es, go, also, add, show, mark, look, at }: go is a
     token [label, from, to, color]; also is a list of more tokens, each with the turn it leaves on
     after its color (0 with the first one, 1 when it arrives); add is a list of drawings [kind,
     ...arguments] that stay for the rest of the scene, and show, of this beat alone; mark lists objects
     of the model; look, those the pointer goes over, when they are not the marked ones; at is the place
     the bubble talks about. A place is an object of the model or a point
     of its 760 x 460 drawing; a label is a string or { en, es }; a color is a name of the palette. */
  const DRAWINGS = ['card', 'rec', 'gone', 'cross', 'panel', 'text', 'pill', 'arrow', 'dot', 'patch'];
  function beats(list, lang, theme) {
    language = lang;
    C = palette(theme || currentTheme());
    const L = (v) => (v && typeof v === 'object' && 'en' in v ? t(v.en, v.es) : v === undefined ? '' : String(v));
    const col = (c, d) => (c && C[c]) || d;
    const draw = ([kind, ...a]) => {
      if (kind === 'card') return box(a[0], a[1], a[2], a[3], L(a[4]), L(a[5]), col(a[6], C.orange));
      // A record in a lane, the size of the records of the model: [x, y, label, offset, color].
      if (kind === 'rec') return `<rect x="${a[0]}" y="${a[1]}" width="59" height="43" rx="6" fill="${C.amber}" stroke="${col(a[4], C.orange)}" stroke-width="2"/>${txt(a[0] + 29.5, a[1] + 19, L(a[2]), 12, C.ink, 'middle')}${txt(a[0] + 29.5, a[1] + 34, L(a[3]), 10, C.muted, 'middle')}`;
      if (kind === 'gone') return `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="6" fill="${C.ghost}" opacity="0.85"/><path d="M${a[0] + 6} ${a[1] + a[3] / 2}H${a[0] + a[2] - 6}" stroke="${C.red}" stroke-width="2"/>`;
      if (kind === 'cross') return `<path d="M${a[0] - 14} ${a[1] - 14}L${a[0] + 14} ${a[1] + 14}M${a[0] + 14} ${a[1] - 14}L${a[0] - 14} ${a[1] + 14}" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`;
      if (kind === 'panel') return `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="10" fill="${C.white}" stroke="${C.line}"/>`;
      if (kind === 'text') return txt(a[0], a[1], L(a[2]), a[3] || 13, col(a[4], C.ink), a[5] || 'middle');
      if (kind === 'pill') return pill(a[0], a[1], a[2], L(a[3]), col(a[4], C.mint));
      if (kind === 'arrow') return arrow(a[0], a[1], a[2], a[3], col(a[4], C.green), !!a[5]);
      // A text over another one of the model, which it covers: [x, y, w, h, text, color, size].
      if (kind === 'patch') return `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="4" fill="${C.white}"/>${txt(a[0] + a[2] / 2, a[1] + a[3] / 2 + 4, L(a[4]), a[6] || 11, col(a[5], C.muted), 'middle', 'font-weight="650"')}`;
      if (kind === 'dot') return `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2] || 6}" fill="${col(a[3], C.orange)}"/>`;
      return '';
    };
    return list.map((b) => ({
      text: t(b.en, b.es),
      token: b.go ? { label: L(b.go[0]), from: b.go[1], to: b.go[2], color: col(b.go[3], C.orange) } : undefined,
      also: (b.also || []).map((x) => ({ label: L(x[0]), from: x[1], to: x[2], color: col(x[3], C.orange), after: x[4] || 0 })),
      add: (b.add || []).map(draw).join(''),
      show: (b.show || []).map(draw).join(''),
      mark: b.mark || [],
      look: b.look || [],
      at: b.at,
    }));
  }
  return { render, beats, DRAWINGS, murmur2, palette, themes: Object.keys(PALETTES) };
})();

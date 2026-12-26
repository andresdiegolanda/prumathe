/* The drawings of the lessons. A model is a function of its lesson, model(k): it receives these
   pieces in k and returns the SVG of a 760 x 460 drawing. They are illustrative, deterministic and
   entirely local. Colors come from one palette per skin; render() picks the palette from its theme
   argument, or from html[data-theme] when it runs in a browser.

   One visual language in the whole course. The container is in the centre; a definition is a recipe,
   a bean is a card inside the container, a proxy is a ring around its bean, an injection is an
   arrow, a property source is a tray in a pile, and who calls is outside. Orange is what you write,
   green what the container keeps, purple who calls, blue what Spring adds and decides, red what
   fails. The mark on top says in which moment the scene happens. */
window.CourseVisuals = (() => {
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
      orange: '#c4622c',
      amber: '#f7dba7',
      purple: '#7364b0',
      lilac: '#e4dff5',
      blue: '#3f76a5',
      sky: '#dbe9f5',
      red: '#b9524d',
      line: '#b8cbc3',
      muted: '#5d7169',
      white: '#fffef8',
      panel: '#edf2eb',
      panelAlt: '#e9ece5',
      glass: '#eef5ec',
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
      lilac: '#373157',
      blue: '#7fb0da',
      sky: '#21405a',
      red: '#e07f78',
      line: '#3b5a50',
      muted: '#9bb0a6',
      white: '#172b27',
      panel: '#1b332e',
      panelAlt: '#203b35',
      glass: '#14302a',
      ghost: '#45302c',
      fail: '#552c29',
    },
    reading: {
      ink: '#1a2825',
      green: '#247b61',
      mint: '#d4f0df',
      orange: '#b95a26',
      amber: '#f7dba7',
      purple: '#6a5ba8',
      lilac: '#e4dff5',
      blue: '#38709d',
      sky: '#dbe9f5',
      red: '#b04a45',
      line: '#aebfb6',
      muted: '#4f655b',
      white: '#fffdf7',
      panel: '#edf1ea',
      panelAlt: '#e8ebe3',
      glass: '#eef5ec',
      ghost: '#ecddd8',
      fail: '#f3d4cd',
    },
    projector: {
      ink: '#0a1d1a',
      green: '#176a4d',
      mint: '#cfe8d6',
      orange: '#ad4f14',
      amber: '#f3d08a',
      purple: '#5a4a9c',
      lilac: '#ddd6f3',
      blue: '#295e8a',
      sky: '#d0e2f1',
      red: '#a8403b',
      line: '#8fa89d',
      muted: '#2d443d',
      white: '#ffffff',
      panel: '#e6ece5',
      panelAlt: '#e1e6de',
      glass: '#ebf4ea',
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
  const MONO = `font-family="'Cascadia Code',Consolas,monospace"`;

  // ------------------------------------------------------------------ basic pieces

  function txt(x, y, s, size = 14, color = C.ink, anchor = 'start', extra = '') {
    return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
  }
  const mono = (x, y, s, size = 12, color = C.ink, anchor = 'start', extra = '') => txt(x, y, s, size, color, anchor, `${MONO} ${extra}`);
  // The group of an object: with an id it can be selected, inspected, and named by the beats of a
  // scene. data-box says that its texts have to stay inside its first rectangle.
  const group = (id, label, body, info) => {
    if (id) details[id] = info || label;
    return `<g data-box=""${id ? ` class="selectable" tabindex="0" role="button" aria-label="${esc(label)}" data-node="${id}"` : ''}>${body}</g>`;
  };
  function box(x, y, w, h, label, sub = '', color = C.green, id = '', info = '') {
    return group(id, label, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${C.white}" stroke="${color}" stroke-width="1.5"/>${txt(x + w / 2, y + h / 2 + (sub ? -4 : 5), label, 16, color, 'middle', 'font-weight="650"')}${sub ? txt(x + w / 2, y + h / 2 + 16, sub, 12, C.muted, 'middle') : ''}`, info);
  }
  const head = (color) => `marker-end="url(#arrow-${color.slice(1)})"`;
  function arrow(x, y, x2, y2, color = C.green, dash = false) {
    return `<path d="M${x} ${y} C${(x + x2) / 2} ${y},${(x + x2) / 2} ${y2},${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2" ${dash ? 'stroke-dasharray="5 5"' : ''} ${head(color)}/>`;
  }
  function line(x, y, x2, y2, color = C.line, dash = false) {
    return `<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2" ${dash ? 'stroke-dasharray="5 5"' : ''} ${head(color)}/>`;
  }
  // A path of straight segments through points [[x, y], ...], with an arrow at its end.
  function route(points, color = C.line, dash = false) {
    return `<path d="M${points.map((p) => p.join(' ')).join('L')}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" ${dash ? 'stroke-dasharray="5 5"' : ''} ${head(color)}/>`;
  }
  function pill(x, y, w, label, color = C.mint) {
    return `<g data-box=""><rect x="${x}" y="${y}" width="${w}" height="29" rx="14" fill="${color}"/>${txt(x + w / 2, y + 19, label, 12, C.ink, 'middle')}</g>`;
  }
  // About how wide a text is in the letter of the page, with a little to spare: an i is not an m.
  const widthOf = (s, size) =>
    Math.ceil([...String(s)].reduce((n, c) => n + (/[iljtfrI.,:;'|!()[\] ]/.test(c) ? 0.37 : /[mwMW@%]/.test(c) ? 0.94 : /[A-Z]/.test(c) ? 0.71 : 0.6), 0) * size);
  // A short tag, as wide as its text, with the edge of its color.
  function chip(x, y, label, color = C.mint, ink = C.ink) {
    const w = 18 + widthOf(label, 11), edge = { [C.mint]: C.green, [C.amber]: C.orange, [C.lilac]: C.purple, [C.sky]: C.blue, [C.fail]: C.red, [C.ghost]: C.red }[color] || C.line;
    return `<g data-box=""><rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${color}" stroke="${edge}"/>${txt(x + w / 2, y + 15, label, 11, ink, 'middle')}</g>`;
  }
  function zone(x, y, w, h, title, color = C.line) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${C.panel}" fill-opacity="0.55" stroke="${color}" stroke-dasharray="6 6"/>${title ? txt(x + 14, y + 20, title, 11, C.muted, 'start', 'letter-spacing="1.2" font-weight="700"') : ''}`;
  }
  // A database or a file: a cylinder.
  function cyl(x, y, w, h, label, sub = '', color = C.ink, id = '', info = '') {
    return group(id, label, `<rect x="${x}" y="${y + 9}" width="${w}" height="${h - 18}" fill="${C.white}" stroke="${color}" stroke-width="1.5"/><path d="M${x} ${y + 9}V${y + h - 9}A${w / 2} 9 0 0 0 ${x + w} ${y + h - 9}V${y + 9}" fill="${C.white}" stroke="${color}" stroke-width="1.5"/><ellipse cx="${x + w / 2}" cy="${y + 9}" rx="${w / 2}" ry="9" fill="${C.white}" stroke="${color}" stroke-width="1.5"/>${txt(x + w / 2, y + h / 2 + (sub ? 2 : 8), label, 15, color, 'middle', 'font-weight="650"')}${sub ? txt(x + w / 2, y + h / 2 + 20, sub, 11, C.muted, 'middle') : ''}`, info);
  }
  function ghost(x, y, w, h) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.ghost}" opacity="0.8"/><path d="M${x + 8} ${y + h / 2}H${x + w - 8}" stroke="${C.red}" stroke-width="2"/>`;
  }
  function cross(x, y, r = 12) {
    return `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`;
  }
  // The name of the lesson and, under it, what the scene on screen claims.
  function heading(a, b) {
    return txt(35, 38, a, 12, C.green, 'start', 'letter-spacing="2" font-weight="700"') + txt(35, 66, b, 19, C.ink);
  }

  // ------------------------------------------------------------------ the pieces of Spring

  /* The moments, on top of every drawing: at startup the context is built; on a call, a call goes
     through what Spring put in front. now is 'start', 'call' or 'stop': at shutdown the context closes
     and gives notice to its beans. The third one is drawn only in a scene that happens then. A scene
     outside of the life of the container, as when the project is built, says its own moment: any
     other text, short, alone in the mark; about is what whoever selects it reads. */
  function moment(now, about = '') {
    if (!['start', 'call', 'stop'].includes(now)) {
      const w = 30 + widthOf(now, 12);
      details.moment = about || now;
      return `<g data-box="" data-moment="own" class="selectable" tabindex="0" role="button" aria-label="${t('The moment', 'El momento')}" data-node="moment"><rect x="${725 - w}" y="16" width="${w}" height="26" rx="13" fill="${C.panel}" stroke="${C.line}"/><rect x="${727 - w}" y="18" width="${w - 4}" height="22" rx="11" fill="${C.amber}" stroke="${C.orange}"/>${txt(725 - w / 2, 33, now, 11, C.ink, 'middle', 'font-weight="700"')}</g>`;
    }
    const stop = now === 'stop', left = stop ? 437 : 533;
    const seg = (x, w, on, label, color, fill) =>
      `${on ? `<rect x="${x + 2}" y="18" width="${w - 4}" height="22" rx="11" fill="${fill}" stroke="${color}"/>` : ''}${txt(x + w / 2, 33, label, 11, on ? C.ink : C.muted, 'middle', on ? 'font-weight="700"' : '')}`;
    details.moment = stop
      ? t('At shutdown: the context closes. It gives notice to the beans that asked for it, and lets them go.', 'Al cerrar: el contexto se cierra. Les avisa a los beans que lo pidieron, y los suelta.')
      : now === 'call'
      ? t('On a call: the context is already built, and a call goes from who calls to the bean.', 'Al llamar: el contexto ya está armado, y una llamada va de quien llama al bean.')
      : t('At startup: the context is being built. It reads your configuration, creates the beans and connects them.', 'Al arrancar: el contexto se arma. Lee tu configuración, crea los beans y los conecta.');
    return `<g data-box="" data-moment="${now}" class="selectable" tabindex="0" role="button" aria-label="${t('The moment', 'El momento')}" data-node="moment"><rect x="${left}" y="16" width="${725 - left}" height="26" rx="13" fill="${C.panel}" stroke="${C.line}"/>${seg(left, 96, now === 'start', t('at startup', 'al arrancar'), C.green, C.mint)}${seg(left + 96, 96, now === 'call', t('on a call', 'al llamar'), C.purple, C.lilac)}${stop ? seg(629, 96, true, t('at shutdown', 'al cerrar'), C.muted, C.white) : ''}</g>`;
  }

  /* A panel of code, orange because you write it. Each line is an object of its own, id:1, id:2...,
     so a beat can mark the line it talks about or send a token to it. Options: mark, the lines
     already marked; off, the lines crossed out; info, a text for the panel, and lines, a text for a
     line by its number; size, 12 by default; color. Height: codeHeight(number of lines). */
  const KEYWORDS = /^(?:package|import|public|private|protected|static|final|class|interface|enum|record|extends|implements|return|new|void|if|else|throw|throws|try|catch|this|super|null|true|false|int|long|boolean|var)$/;
  const STEP = 17;
  const codeHeight = (n) => 34 + n * STEP;
  function paint(s) {
    const comment = /"[^"]*\/\/[^"]*"/.test(s) ? -1 : s.indexOf('//');
    const code = comment >= 0 ? s.slice(0, comment) : s;
    const out = code.split(/("[^"]*"|@?[A-Za-z_]\w*)/).filter(Boolean).map((w) =>
      KEYWORDS.test(w) ? `<tspan fill="${C.muted}">${esc(w)}</tspan>` : w[0] === '@' ? `<tspan font-weight="700">${esc(w)}</tspan>` : esc(w),
    ).join('');
    return out + (comment >= 0 ? `<tspan fill="${C.muted}" font-style="italic">${esc(s.slice(comment))}</tspan>` : '');
  }
  function code(id, x, y, w, title, lines, { mark = [], off = [], info = '', lines: about = {}, size = 12, color = C.orange } = {}) {
    details[id] = info || title;
    const h = codeHeight(lines.length);
    let s = `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${esc(title)}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.white}" stroke="${color}" stroke-width="1.5"/><path d="M${x + 1} ${y + 24}H${x + w - 1}" stroke="${color}" stroke-opacity="0.35"/><circle cx="${x + 13}" cy="${y + 12.5}" r="4" fill="${color}"/>${mono(x + 24, y + 16.5, title, 11, color, 'start', 'font-weight="700"')}</g>`;
    lines.forEach((l, i) => {
      const n = i + 1, top = y + 27 + i * STEP;
      details[`${id}:${n}`] = about[n] || details[id];
      s += `<g data-box="" class="code-line${mark.includes(n) ? ' on' : ''}" data-node="${id}:${n}"><rect x="${x + 5}" y="${top}" width="${w - 10}" height="${STEP}" rx="3"/><text x="${x + 11}" y="${top + 12.5}" fill="${C.ink}" font-size="${size}" ${MONO} xml:space="preserve"${off.includes(n) ? ' opacity="0.55" text-decoration="line-through"' : ''}>${paint(l)}</text></g>`;
    });
    return s;
  }

  // A caption on the upper edge of a piece: what kind of thing it is.
  const caption = (x, y, w, label, color, fill) => {
    const cw = 14 + label.length * 5.9;
    return `<g data-box=""><rect x="${x + w - cw - 10}" y="${y - 8}" width="${cw}" height="16" rx="8" fill="${fill}" stroke="${color}"/>${txt(x + w - cw / 2 - 10, y + 3.5, label, 9.5, C.ink, 'middle')}</g>`;
  };
  const twoLines = (x, y, w, h, name, type, color, sizeName = 14) =>
    `${mono(x + w / 2, y + h / 2 + (type ? -2 : 5), name, sizeName, color, 'middle', 'font-weight="700"')}${type ? mono(x + w / 2, y + h / 2 + 16, type, 11, C.muted, 'middle') : ''}`;

  /* A bean: a green card. name is the name of the bean and type its class. scope, when it matters,
     is a caption on its edge. state: 'ghost' is a bean that is not there yet; 'gone', one that left. */
  function bean(id, x, y, w, name, type = '', { scope = '', info = '', state = '', h = 56 } = {}) {
    const ghostly = state === 'ghost' || state === 'gone';
    return `${group(id, name, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${ghostly ? 'none' : C.mint}" stroke="${ghostly ? C.line : C.green}" stroke-width="${ghostly ? 1.5 : 2}" ${ghostly ? 'stroke-dasharray="5 5"' : ''}/>${twoLines(x, y, w, h, name, type, ghostly ? C.muted : C.green)}`, info)}${scope ? caption(x, y, w, scope, C.green, C.white) : ''}${state === 'gone' ? cross(x + w - 16, y + 16, 7) : ''}`;
  }
  /* An object that is not a bean, because your code created it with new: square corners, orange. */
  function object(id, x, y, w, name, type = '', { info = '', state = '', h = 56, tag = 'new' } = {}) {
    const ghostly = state === 'ghost';
    return `${group(id, name, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${ghostly ? 'none' : C.white}" stroke="${ghostly ? C.line : C.orange}" stroke-width="${ghostly ? 1.5 : 2}" ${ghostly ? 'stroke-dasharray="5 5"' : ''}/>${twoLines(x, y, w, h, name, type, ghostly ? C.muted : C.orange)}`, info)}${tag ? caption(x, y, w, tag, C.orange, C.white) : ''}`;
  }
  /* A definition: the recipe of a bean, a sheet with a folded corner. */
  function recipe(id, x, y, w, name, type = '', { scope = '', info = '', state = '', h = 56 } = {}) {
    const ghostly = state === 'ghost', color = ghostly ? C.line : C.orange;
    return `${group(id, name, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${ghostly ? 'none' : C.white}" stroke="${color}" stroke-width="1.5" ${ghostly ? 'stroke-dasharray="5 5"' : ''}/><path d="M${x} ${y + h - 14}h14v14z" fill="${C.amber}" stroke="${color}"/><path d="M${x + 7} ${y + 9}v${h - 30}" stroke="${color}" stroke-dasharray="1 5" stroke-linecap="round" stroke-width="2"/>${twoLines(x + 4, y, w - 4, h, name, type, ghostly ? C.muted : C.ink, 13)}`, info)}${scope ? caption(x, y, w, scope, C.orange, C.white) : ''}`;
  }
  /* The container: the place where the beans live. What goes inside is drawn after it. */
  function container(id, x, y, w, h, label = 'ApplicationContext', { info = '', state = '' } = {}) {
    details[id] = info || t('The container: it creates the beans and connects them. It keeps the singletons; a prototype, it creates and hands over.', 'El contenedor: crea los beans y los conecta. Guarda los singletons; un prototype lo crea y lo entrega.');
    const off = state === 'off', color = off ? C.line : C.green, w2 = 26 + label.length * 7.2;
    // data-holds: the bubble of a beat can go over its empty part.
    return `<g data-holds="" class="selectable" tabindex="0" role="button" aria-label="${esc(label)}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${C.glass}" stroke="${color}" stroke-width="2.5" ${off ? 'stroke-dasharray="7 7"' : ''}/></g><g data-box=""><rect x="${x + 18}" y="${y - 12}" width="${w2}" height="24" rx="12" fill="${off ? C.white : color}" stroke="${color}"/>${mono(x + 18 + w2 / 2, y + 4, label, 11.5, off ? C.muted : C.white, 'middle', 'font-weight="700"')}</g>`;
  }
  /* A proxy: the ring that Spring puts around a bean, with the name of its class on its edge. The
     bean goes inside, drawn after it: at least 16 from each side and 24 from the top. hollow: only the
     ring, to put it around a bean that is already drawn, as a beat does. */
  function ring(id, x, y, w, h, cls = '', { info = '', hollow = false } = {}) {
    details[id] = info || t('A proxy: another object, in front of the bean, that Spring created. Who calls talks to it.', 'Un proxy: otro objeto, delante del bean, que creó Spring. Quien llama habla con él.');
    const cw = 20 + cls.length * 6.4;
    return `<g class="selectable" tabindex="0" role="button" aria-label="proxy ${esc(cls)}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${hollow ? 'none' : C.sky}" stroke="${C.blue}" stroke-width="2.5"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="19" fill="none" stroke="${C.blue}" stroke-opacity="0.22" stroke-width="9"/></g>${cls ? `<g data-box=""><rect x="${x + w / 2 - cw / 2}" y="${y - 11}" width="${cw}" height="22" rx="11" fill="${C.white}" stroke="${C.blue}" stroke-width="1.5"/>${mono(x + w / 2, y + 4, cls, 10.5, C.blue, 'middle', 'font-weight="700"')}</g>` : ''}`;
  }
  /* Who calls: a test, a request, another bean. Always outside, purple. */
  function caller(id, x, y, w, label, sub = '', { info = '', h = 50 } = {}) {
    return group(id, label, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.lilac}" stroke="${C.purple}" stroke-width="2"/><path d="M${x + 17} ${y + h / 2 - 7}l11 7l-11 7z" fill="${C.purple}"/>${txt(x + w / 2 + 11, y + h / 2 + (sub ? -2 : 5), label, 14, C.ink, 'middle', 'font-weight="650"')}${sub ? mono(x + w / 2 + 11, y + h / 2 + 14, sub, 10.5, C.muted, 'middle') : ''}`, info);
  }
  // The label of an arrow: over its middle when it is level, at its right when it goes up or down.
  const along = (x, y, x2, y2, s, color) =>
    !s ? '' : Math.abs(y2 - y) > Math.abs(x2 - x) ? txt((x + x2) / 2 + 12, (y + y2) / 2 + 4, s, 11.5, color, 'start', 'font-weight="600"') : txt((x + x2) / 2, (y + y2) / 2 - 9, s, 11.5, color, 'middle', 'font-weight="600"');
  /* The arrow of an injection: from the bean that is given to the bean that asked for it, where it
     ends in a socket. dash: it is still missing. label goes over its middle. */
  function inject(x, y, x2, y2, { dash = false, label = '', color = C.green } = {}) {
    const a = Math.atan2(y2 - y, x2 - x), ex = Math.round(x2 - 8 * Math.cos(a)), ey = Math.round(y2 - 8 * Math.sin(a));
    return `<path d="M${x} ${y}L${ex} ${ey}" fill="none" stroke="${color}" stroke-width="3" ${dash ? 'stroke-dasharray="4 6"' : ''} ${head(color)}/><circle cx="${x2}" cy="${y2}" r="6" fill="${C.white}" stroke="${color}" stroke-width="2.5"/>${along(x, y, x2, y2, label, color)}`;
  }
  // A call: purple. back is what it returns, dashed.
  function call(x, y, x2, y2, { back = false, label = '', color = C.purple } = {}) {
    return `<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2.5" ${back ? 'stroke-dasharray="5 5"' : ''} ${head(color)}/>${along(x, y, x2, y2, label, color)}`;
  }
  /* What Spring puts in front of a call and can stop it: a filter, an interceptor. 40 wide. It is
     open, and the call goes through its gap, or closed. The label goes under it. */
  function gate(id, x, y, h, label, { open = true, sub = '', info = '' } = {}) {
    details[id] = info || label;
    const c = open ? C.blue : C.red, mid = y + h / 2, cx = x + 20;
    return `<g class="selectable" tabindex="0" role="button" aria-label="${esc(label)}" data-node="${id}"><rect x="${x}" y="${y}" width="40" height="${h}" rx="8" fill="${open ? C.sky : C.fail}" stroke="${c}" stroke-width="2"/>${open ? `<path d="M${cx} ${y + 8}V${mid - 13}M${cx} ${mid + 13}V${y + h - 8}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` : `<path d="M${cx} ${y + 8}V${y + h - 8}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`}</g>${txt(cx, y + h + 16, label, 11.5, c, 'middle', 'font-weight="650"')}${sub ? txt(cx, y + h + 30, sub, 10.5, C.muted, 'middle') : ''}`;
  }
  /* A pile of property sources: the first tray is the one that is looked at first. A tray is
     { id, name, rows: [[key, value], ...], off, mark }: off is a tray that is not there, mark the
     number of the row that wins. Each row is the object trayId:1, trayId:2... Height: sourcesHeight(trays). */
  const trayHeight = (s) => 27 + 17 * (s.rows || []).length;
  const sourcesHeight = (trays) => trays.reduce((n, s) => n + trayHeight(s) + 8, -8);
  function sources(x, y, w, trays) {
    let s = '', top = y;
    for (const tray of trays) {
      const h = trayHeight(tray), color = tray.off ? C.line : C.orange;
      details[tray.id] = tray.info || tray.name;
      s += `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${esc(tray.name)}" data-node="${tray.id}"><rect x="${x}" y="${top}" width="${w}" height="${h}" rx="6" fill="${tray.off ? 'none' : C.white}" stroke="${color}" stroke-opacity="${tray.off ? 1 : 0.35}" ${tray.off ? 'stroke-dasharray="5 5"' : ''}/>${tray.off ? '' : `<path d="M${x} ${top + 6}V${top + h - 6}a6 6 0 0 0 6 6H${x + w - 6}a6 6 0 0 0 6 -6V${top + 6}" fill="none" stroke="${color}" stroke-width="2.5"/>`}${txt(x + 12, top + 17, tray.name, 11.5, tray.off ? C.muted : color, 'start', 'font-weight="700"')}</g>`;
      (tray.rows || []).forEach(([key, value], i) => {
        const n = i + 1, ry = top + 22 + i * 17;
        details[`${tray.id}:${n}`] = details[tray.id];
        s += `<g data-box="" class="code-line${tray.mark === n ? ' on' : ''}" data-node="${tray.id}:${n}"><rect x="${x + 7}" y="${ry}" width="${w - 14}" height="17" rx="3"/>${mono(x + 13, ry + 12.5, value === undefined ? key : `${key}=${value}`, 11.5, tray.off ? C.muted : C.ink)}</g>`;
      });
      top += h + 8;
    }
    return s;
  }
  // What a terminal shows: a dark panel with the lines that a test prints. Its lines are id:1, id:2...
  const outputHeight = (n) => 32 + n * STEP;
  function output(id, x, y, w, title, lines, { info = '' } = {}) {
    details[id] = info || title;
    let s = `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${esc(title)}" data-node="${id}"><rect class="term-bg" x="${x}" y="${y}" width="${w}" height="${outputHeight(lines.length)}" rx="8" stroke="${C.line}"/><text class="term-title" x="${x + 12}" y="${y + 16}" font-size="10.5" letter-spacing="1">${esc(title)}</text></g>`;
    lines.forEach((l, i) => {
      details[`${id}:${i + 1}`] = details[id];
      s += `<g data-box="" class="term-line" data-node="${id}:${i + 1}"><rect x="${x + 5}" y="${y + 24 + i * STEP}" width="${w - 10}" height="${STEP}" rx="3"/><text x="${x + 12}" y="${y + 36.5 + i * STEP}" font-size="11.5" ${MONO} xml:space="preserve">${esc(l)}</text></g>`;
    });
    return s;
  }

  // ------------------------------------------------------------------ one scene

  /* render(model, step, state, lang, theme): model is the function of a lesson, step its scene (0, 1
     or 2) and state what the reader changed with its controls. */
  function render(model, step, state, lang, theme) {
    language = lang;
    C = palette(theme || currentTheme());
    details = {};
    let controls = [],
      story = null;
    // The state a scene starts from; the buttons of the page move from it.
    const values = {};
    const value = (key, v) => (values[key] = state[key] !== undefined ? state[key] : v);
    const range = (key, en, es, min, max, value) =>
      controls.push({ kind: 'range', key, label: t(en, es), min, max, value });
    const field = (key, en, es, value, max = 40) => controls.push({ kind: 'text', key, label: t(en, es), value, max });
    // Two or more states of the model, all in view, the current one checked: [[value, en, es], ...].
    const toggle = (key, en, es, options, value) =>
      controls.push({ kind: 'toggle', key, label: t(en, es), options: options.map(([v, oen, oes]) => ({ value: v, label: t(oen, oes) })), value });
    const s = model({
      step, state, value, t, C,
      txt, mono, box, arrow, line, route, pill, chip, zone, cyl, ghost, cross, heading,
      moment, code, codeHeight, bean, object, recipe, container, ring, caller, inject, call, gate, sources, sourcesHeight, output, outputHeight,
      range, field, toggle,
      details: (id, text) => (details[id] = text),
      // A model can tell its scene over the state the reader chose, with the shape of the beats of a scene.
      story: (list) => (story = list),
    });
    const defs = Object.values(C)
      .filter((x) => /^#[0-9a-f]{6}$/i.test(x))
      .map(
        (c) =>
          `<marker id="arrow-${c.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${c}"/></marker>`,
      )
      .join('');
    return {
      svg: `<svg viewBox="0 0 760 460" role="group" aria-label="${esc(t('Interactive teaching model. Select labeled objects for details.', 'Modelo didáctico interactivo. Seleccioná objetos para ver detalles.'))}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${s}</svg>`,
      controls,
      details,
      values,
      story,
    };
  }

  /* The beats of a scene, as its lesson writes them, turned into the moments that app.js plays over
     the model. A beat is { en, es, go, add, mark, at }: go is a token [label, from, to, color]; add is
     a list of drawings [kind, ...arguments]; mark lists objects of the model; at is the place the
     bubble talks about. A place is an object of the model, one that a beat added with an id, or a
     point of the 760 x 460 drawing; a label is a string or { en, es }; a color is a name of the palette.
     draw() has the arguments of each kind of drawing. */
  const DRAWINGS = ['card', 'gone', 'cross', 'panel', 'text', 'pill', 'chip', 'arrow', 'dot', 'bean', 'object', 'recipe', 'inject', 'call', 'ring', 'output'];
  function beats(list, lang, theme) {
    language = lang;
    C = palette(theme || currentTheme());
    const L = (v) => (v && typeof v === 'object' && 'en' in v ? t(v.en, v.es) : v === undefined ? '' : String(v));
    const col = (c, d) => (c && C[c]) || d;
    const draw = ([kind, ...a]) => {
      if (kind === 'card') return box(a[0], a[1], a[2], a[3], L(a[4]), L(a[5]), col(a[6], C.orange));
      if (kind === 'gone') return `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="6" fill="${C.ghost}" opacity="0.85"/><path d="M${a[0] + 6} ${a[1] + a[3] / 2}H${a[0] + a[2] - 6}" stroke="${C.red}" stroke-width="2"/>`;
      if (kind === 'cross') return cross(a[0], a[1], a[2] || 14);
      if (kind === 'panel') return `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="10" fill="${C.white}" stroke="${C.line}"/>`;
      if (kind === 'text') return txt(a[0], a[1], L(a[2]), a[3] || 13, col(a[4], C.ink), a[5] || 'middle');
      if (kind === 'pill') return pill(a[0], a[1], a[2], L(a[3]), col(a[4], C.mint));
      if (kind === 'chip') return chip(a[0], a[1], L(a[2]), col(a[3], C.mint));
      if (kind === 'arrow') return arrow(a[0], a[1], a[2], a[3], col(a[4], C.green), !!a[5]);
      if (kind === 'dot') return `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2] || 6}" fill="${col(a[3], C.orange)}"/>`;
      // The pieces of Spring: the same arguments as in a model, with an id that later beats can name.
      if (kind === 'bean') return bean(a[0], a[1], a[2], a[3], L(a[4]), L(a[5]), { scope: L(a[6]) });
      if (kind === 'object') return object(a[0], a[1], a[2], a[3], L(a[4]), L(a[5]));
      if (kind === 'recipe') return recipe(a[0], a[1], a[2], a[3], L(a[4]), L(a[5]));
      if (kind === 'inject') return inject(a[0], a[1], a[2], a[3], { label: L(a[4]) });
      if (kind === 'call') return call(a[0], a[1], a[2], a[3], { label: L(a[4]), back: !!a[5] });
      if (kind === 'ring') return ring(a[0], a[1], a[2], a[3], a[4], L(a[5]), { hollow: true });
      // What a terminal shows: id, x, y, w, title and the list of its lines, which are id:1, id:2...
      if (kind === 'output') return output(a[0], a[1], a[2], a[3], L(a[4]), a[5].map(L));
      return '';
    };
    return list.map((b) => ({
      text: t(b.en, b.es),
      token: b.go ? { label: L(b.go[0]), from: b.go[1], to: b.go[2], color: col(b.go[3], C.orange) } : undefined,
      add: (b.add || []).map(draw).join(''),
      mark: b.mark || [],
      at: b.at,
    }));
  }
  return { render, beats, DRAWINGS, palette, themes: Object.keys(PALETTES) };
})();

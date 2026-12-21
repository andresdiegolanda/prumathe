/* The drawing of memory: the code with the line that has just run, the stack with its frames, the
   heap with its objects and the console. It is drawn from a recording (assets/traces), which the
   kit makes by running the program of the scene step by step on the pinned JDK, so a model cannot
   show something the JDK did not do. A scene is drawn once with every step of its recording, each
   in its own group; the beats of the scene choose the step on screen. A model of this kind is data
   in assets/models.js: { show, scenes: [{ program, control }] }. show names what a lesson adds to
   the drawing: pool (the String pool, as a part of the heap), cache (the wrappers that boxing
   reuses), returned (what a call answered and no variable received) and lost (the count of the
   objects nothing reaches). Runs in Node too, for scripts/check.mjs. */
(() => {
  const root = typeof window !== 'undefined' ? window : globalThis;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const VIEW = { w: 760, h: 376 };
  const CODE = { x: 8, y: 30, w: 330, h: 258 }, STACK = { x: 344, y: 30, w: 146, h: 258 }, HEAP = { x: 496, y: 30, w: 256, h: 258 }, OUT = { x: 8, y: 296, w: 744, h: 74 };
  const MONO = 'font-family="Cascadia Code,Consolas,monospace"';
  const CODE_CHARS = 42, CODE_LINES = 16, OBJ_W = 120;
  const cut = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + '…' : String(s));
  const isRef = (v) => typeof v === 'string' && v[0] === '@';
  const text = (x, y, s, size, fill, more = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${more}>${esc(s)}</text>`;

  // The scene of a model on screen, with the program its control chose and the recording of that program.
  function sceneOf(model, frame, state = {}) {
    const scene = model.scenes[Math.min(frame, model.scenes.length - 1)];
    const chosen = scene.control && state[scene.control.key] !== undefined ? state[scene.control.key] : scene.program;
    return { scene, key: chosen, trace: (root.JAVA_TRACES || {})[chosen] };
  }

  /* The step a beat shows. after: n is the first step where line n has run to its end (a line that
     calls a method of the program first gives a step with the call open); after: [n, k] is the k-th
     time; calling: n is that step with the call open; start is the program about to run its first
     line and end is its last step. */
  function stepOf(trace, b) {
    if (!trace || trace.kind !== 'runs') return undefined;
    const steps = trace.steps;
    const nth = (sel, call) => {
      const [line, k] = Array.isArray(sel) ? sel : [sel, 1];
      let seen = 0;
      for (let i = 1; i < steps.length; i++) if (steps[i].line === line && !!steps[i].call === call && ++seen === k) return i;
      return -1;
    };
    if (b.start) return 0;
    if (b.end) return steps.length - 1;
    if (b.step !== undefined) return b.step < steps.length ? b.step : -1;
    if (b.after !== undefined) return nth(b.after, false);
    if (b.calling !== undefined) return nth(b.calling, true);
    return undefined;
  }

  const FIXED = ['line', 'out', 'code', 'stack', 'heap', 'pool', 'cache', 'lost'];
  const REGIONS = ['pool', 'cache'];
  /* Where every object of a recording goes on the heap: an object keeps its place in every step.
     The parts of the heap that have a name, when the model shows them, come first: each one is a
     region with its objects inside. The objects go down one column while it has room, so that an
     arrow from the stack crosses no other object; the second column is for what does not fit. */
  function layout(trace, show = {}) {
    const objects = new Map();
    let statics = 0;
    for (const s of trace.steps) {
      statics = Math.max(statics, s.statics.length);
      for (const o of s.heap) if (!objects.has(o.id) && (show.returned || !o.unheld)) objects.set(o.id, o);
    }
    const staticsTop = HEAP.y + HEAP.h - (statics ? 26 + 24 * statics : 0);
    const bottom = staticsTop - (show.lost ? 20 : 0);
    const list = [...objects.values()].sort((a, b) => a.id - b.id);
    const height = (o) => (o.items ? 56 : o.fields ? 22 + 24 * Math.max(1, o.fields.length) : 42);
    const place = new Map(), regions = [];
    let top = HEAP.y + 8;
    for (const kind of REGIONS) {
      const members = show[kind] ? list.filter((o) => o[kind]) : [];
      if (!members.length) continue;
      let inner = top + 20;
      for (const o of members) {
        place.set(o.id, { x: HEAP.x + 9, y: inner, w: 138, h: height(o) });
        inner += height(o) + 6;
      }
      regions.push({ kind, x: HEAP.x + 4, y: top, w: 148, h: inner - top });
      top = inner + 8;
    }
    const col = [top, top];
    for (const o of list) {
      if (place.has(o.id)) continue;
      const wide = o.items && o.items.length > 4;
      const h = height(o);
      if (wide) {
        const y = Math.max(col[0], col[1]);
        place.set(o.id, { x: HEAP.x + 4, y, w: OBJ_W * 2 + 8, h });
        col[0] = col[1] = y + h + 8;
      } else {
        const c = col[0] + h <= bottom ? 0 : 1;
        place.set(o.id, { x: HEAP.x + 4 + c * (OBJ_W + 8), y: col[c], w: OBJ_W, h });
        col[c] += h + 8;
      }
    }
    return { place, statics, staticsTop, bottom, regions, show, overflow: Math.max(col[0], col[1]) - 8 > bottom };
  }

  /* A path, as the id of what it names in step i: a variable (book), a field of the object it
     points at (book.pages), an element (nums[1], grid[1][2], shelf[0].pages), the object at the
     end of an arrow (book->, shelf[0]->), a static field (count, Main.count), an object by its
     number in the recording (@2), for the ones no variable leads to, or a part of the drawing
     (line, out, code, stack, heap, pool, cache, lost). */
  function nodeOf(trace, i, path) {
    if (FIXED.includes(path)) return `s${i}:${path}`;
    const s = trace.steps[i];
    if (/^@\d+$/.test(path)) return s.heap.some((x) => '@' + x.id === path) ? `s${i}:o:${path.slice(1)}` : null;
    const object = path.endsWith('->');
    const parts = (object ? path.slice(0, -2) : path).match(/[^.[\]]+|\[\d+\]/g) || [];
    let frame = -1, found = null;
    for (let f = s.stack.length - 1; f >= 0 && !found; f--) {
      found = s.stack[f].vars.find((v) => v[0] === parts[0]);
      if (found) frame = f;
    }
    let value, id = null, rest = parts.slice(1);
    if (found) {
      value = found[2];
      id = `s${i}:v:${frame}:${parts[0]}`;
    } else {
      const st = s.statics.find((x) => x[1] === parts[0] || (x[0] === parts[0] && x[1] === parts[1]));
      if (!st) return null;
      if (st[1] !== parts[0]) rest = parts.slice(2);
      value = st[3];
      id = `s${i}:k:${st[0]}.${st[1]}`;
    }
    for (const part of rest) {
      const o = isRef(value) && s.heap.find((x) => '@' + x.id === value);
      if (!o) return null;
      if (part[0] === '[') {
        const k = +part.slice(1, -1);
        if (!o.items || k >= o.items.length) return null;
        value = o.items[k];
        id = `s${i}:i:${o.id}:${k}`;
      } else {
        const field = o.fields && o.fields.find((x) => x[0] === part);
        if (!field) return null;
        value = field[2];
        id = `s${i}:f:${o.id}:${part}`;
      }
    }
    if (!object) return id;
    return isRef(value) && s.heap.some((x) => '@' + x.id === value) ? `s${i}:o:${value.slice(1)}` : null;
  }

  // What a beat of a scene of memory shows: its step and, as ids of that step, what it marks and where it talks.
  function beat(b, ctx, last) {
    const model = (root.JAVA_MODELS || {})[ctx.visual];
    if (!model || !model.scenes) return null;
    const { trace } = sceneOf(model, ctx.frame, ctx.sim);
    let step = stepOf(trace, b);
    if (step === undefined) step = last;
    if (step === undefined || step < 0 || !trace || trace.kind !== 'runs') {
      const fixed = (p) => (FIXED.includes(p) ? 's0:' + p : null);
      return { step: undefined, mark: (b.mark || []).map(fixed).filter(Boolean), at: b.at ? fixed(b.at) || undefined : undefined, bad: step === -1 ? ['step'] : [] };
    }
    const bad = [];
    const id = (p) => {
      const n = nodeOf(trace, step, p);
      if (!n) bad.push(p);
      return n;
    };
    const mark = (b.mark || []).map(id).filter(Boolean);
    const at = b.at ? id(b.at) : mark[0];
    return { step, mark, at: at || `s${step}:line`, bad };
  }

  function draw(trace, i, lay, env, visible) {
    const { C, t, details } = env;
    const s = trace.steps[i], prev = i > 0 ? trace.steps[i - 1] : null;
    const pre = `s${i}:`;
    const node = (id, label, info, body) => {
      details(pre + id, info);
      return `<g class="selectable" tabindex="0" role="button" aria-label="${esc(label)}" data-node="${pre + id}">${body}</g>`;
    };
    const holds = (v) => (v === 'null' ? t('null: no arrow, it points at no object', 'null: ninguna flecha, no apunta a ningún objeto') : isRef(v) ? t('an arrow to an object on the heap, not the object itself', 'una flecha hacia un objeto del montón, no el objeto') : t(`the value ${v}, right here in the box`, `el valor ${v}, acá mismo en la caja`));
    const arrows = [];
    // A value in its box: a primitive as it prints, null, or the dot an arrow starts from. owner is
    // the place of the object the box is in, for a field or an element.
    const valueBox = (x, y, w, h, v, changed, owner) => {
      const fill = changed ? C.amber : v === 'null' ? C.panel : C.mint, stroke = changed ? C.orange : C.line;
      let inner;
      if (isRef(v)) {
        inner = `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="4" fill="${C.purple}"/>`;
        arrows.push([x + w / 2, y + h / 2, +v.slice(1), owner]);
      } else {
        // A narrow box, as the ones of an array, writes smaller so that null fits.
        const size = w < 30 ? 9.5 : 11;
        inner = text(x + w / 2, y + h / 2 + size / 3, cut(v, Math.floor(w / (size * 0.58))), size, v === 'null' ? C.muted : C.ink, `text-anchor="middle" ${MONO}`);
      }
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${changed ? 2 : 1}"/>${inner}`;
    };
    let g = '';
    // The code: the line that has just run, the lines where older frames wait, and what has not run yet.
    const ran = new Set(trace.steps.slice(0, i + 1).map((x) => x.line));
    const waiting = new Set(s.stack.slice(0, -1).map((f) => f.line));
    const pitch = Math.min(15.4, (CODE.h - 12) / trace.source.length);
    let code = `<rect x="${CODE.x}" y="${CODE.y}" width="${CODE.w}" height="${CODE.h}" rx="8" fill="${C.white}" stroke="${C.line}"/>`;
    trace.source.forEach((src, n) => {
      const line = n + 1, y = CODE.y + 18 + n * pitch;
      if (line === s.line) code += `<rect x="${CODE.x + 3}" y="${y - 11.5}" width="${CODE.w - 6}" height="${pitch}" fill="${C.amber}"/><rect x="${CODE.x + 3}" y="${y - 11.5}" width="3" height="${pitch}" fill="${C.orange}"/>`;
      else if (waiting.has(line)) code += `<rect x="${CODE.x + 3}" y="${y - 11.5}" width="${CODE.w - 6}" height="${pitch}" fill="${C.mint}"/>`;
      code += text(CODE.x + 20, y, line, 8.5, C.muted, `text-anchor="end" ${MONO}`) + text(CODE.x + 28, y, src, 11.8, ran.has(line) || waiting.has(line) ? C.ink : C.muted, `class="mem-pre" ${MONO}`);
    });
    g += node('code', t('Code', 'Código'), t('The code of the program. The orange line is the one that has just run; grey lines have not run yet.', 'El código del programa. La línea naranja es la que acaba de ejecutarse; las grises todavía no corrieron.'), code);
    if (s.line) {
      const y = CODE.y + 18 + (s.line - 1) * pitch;
      g += node('line', t(`Line ${s.line}`, `Línea ${s.line}`), t(`Line ${s.line} has just run: the drawing shows memory right after it.`, `La línea ${s.line} acaba de ejecutarse: el dibujo muestra la memoria justo después.`), `<rect x="${CODE.x + 3}" y="${y - 11.5}" width="${CODE.w - 6}" height="${pitch}" fill="none" stroke="${C.orange}" stroke-width="0"/>`);
    }
    // The stack: one frame per call in progress, the oldest on top, one box per variable.
    let stack = `<rect x="${STACK.x}" y="${STACK.y}" width="${STACK.w}" height="${STACK.h}" rx="8" fill="${C.glass}" stroke="${C.line}"/>`;
    g += node('stack', t('Stack', 'Pila'), t('The stack: one frame for every call in progress. A frame keeps the local variables of its call, and goes away when the call ends.', 'La pila: un marco por cada llamada en curso. Un marco guarda las variables locales de su llamada, y se va cuando la llamada termina.'), stack);
    let fy = STACK.y + 8;
    s.stack.forEach((f, fi) => {
      const top = fi === s.stack.length - 1, x = STACK.x + 6, w = STACK.w - 12, h = 24 + 28 * f.vars.length + (f.vars.length ? 2 : 6);
      g += `<rect x="${x}" y="${fy}" width="${w}" height="${h}" rx="6" fill="${C.white}" stroke="${top ? C.green : C.line}" stroke-width="${top ? 1.5 : 1}"/>` + text(x + 8, fy + 15, f.method, 11, top ? C.green : C.muted, `font-weight="650" ${MONO}`);
      f.vars.forEach((v, vi) => {
        const ry = fy + 22 + vi * 28;
        const before = prev && prev.stack[fi] && prev.stack[fi].method === f.method ? prev.stack[fi].vars.find((p) => p[0] === v[0]) : null;
        const changed = !!prev && (!before || before[2] !== v[2]);
        g += text(x + 8, ry + 9, cut(v[1], 12), 8.5, C.blue, MONO) + text(x + 8, ry + 21, cut(v[0], 10), 11, C.ink, MONO);
        g += node(`v:${fi}:${v[0]}`, `${v[1]} ${v[0]}`, t(`Variable ${v[0]}, declared ${v[1]}, in the frame of ${f.method}. It holds ${holds(v[2])}.`, `Variable ${v[0]}, declarada ${v[1]}, en el marco de ${f.method}. Guarda ${holds(v[2])}.`), valueBox(x + w - 66, ry + 4, 60, 20, v[2], changed));
      });
      fy += h + 8;
    });
    // The heap: one box per object, with its class and one box per field.
    g += node('heap', t('Heap', 'Montón'), t('The heap: where objects live. An object stays here while something can reach it, whatever method created it.', 'El montón: donde viven los objetos. Un objeto sigue acá mientras algo pueda alcanzarlo, sin importar qué método lo creó.'), `<rect x="${HEAP.x}" y="${HEAP.y}" width="${HEAP.w}" height="${HEAP.h}" rx="8" fill="${C.glass}" stroke="${C.line}"/>`);
    for (const r of lay.regions) {
      const pool = r.kind === 'pool';
      const name = pool ? t('STRING POOL', 'POOL DE STRINGS') : t('WRAPPER CACHE', 'CACHÉ DE ENVOLTORIOS');
      const info = pool
        ? t('The String pool: the part of the heap where the JVM keeps one String object for each literal. Two literals with the same characters are the same object.', 'El pool de Strings: la parte del montón donde la JVM guarda un solo objeto String por cada literal. Dos literales con los mismos caracteres son el mismo objeto.')
        : t('The cache of the wrappers: the objects that boxing hands out again instead of creating new ones. For Integer, the values from -128 to 127.', 'La caché de los envoltorios: los objetos que el boxing vuelve a entregar en vez de crear otros. Para Integer, los valores de -128 a 127.');
      g += node(r.kind, name, info, `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="6" fill="${C.white}" stroke="${C.blue}" stroke-dasharray="5 4"/>` + text(r.x + 8, r.y + 13, name, 8.5, C.blue, `letter-spacing="1" font-weight="700" ${MONO}`));
    }
    const was = (o) => prev && prev.heap.find((p) => p.id === o.id);
    for (const o of s.heap) {
      if (!lay.place.has(o.id)) continue;
      const p = lay.place.get(o.id), old = was(o), fresh = !!prev && !old;
      const edge = o.gone ? C.muted : fresh ? C.orange : C.green;
      const state = o.unheld ? t(' A call answered with it and no variable received it: nothing can reach it.', ' Una llamada lo devolvió y ninguna variable lo recibió: nada puede alcanzarlo.') : o.gone ? t(' Nothing reaches it any more: no variable holds an arrow to it.', ' Ya nada lo alcanza: ninguna variable guarda una flecha hacia él.') : o.flight ? t(' The call has just returned it: no variable holds it until its line ends.', ' La llamada acaba de devolverlo: ninguna variable lo guarda hasta que termine su línea.') : '';
      let body = `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="6" fill="${C.white}" stroke="${edge}" stroke-width="${fresh ? 2 : 1.5}"${o.gone || o.flight ? ' stroke-dasharray="4 3"' : ''}/><path d="M${p.x + 6} ${p.y}h${p.w - 12}a6 6 0 0 1 6 6v12h-${p.w}v-12a6 6 0 0 1 6-6z" fill="${edge}"/>` + text(p.x + 7, p.y + 13, cut(o.items ? o.type.replace('[]', `[${o.items.length}]`) : o.type, Math.floor(p.w / 6.6)), 10.5, C.white, `font-weight="650" ${MONO}`);
      let inside = '';
      if (o.text !== undefined && !o.fields) {
        body += text(p.x + p.w / 2, p.y + 33, cut(o.opaque ? o.text : `"${o.text}"`, Math.floor(p.w / 6.5)), 10.5, C.ink, `text-anchor="middle" ${MONO}`);
      } else if (o.opaque) {
        body += text(p.x + p.w / 2, p.y + 33, '…', 11, C.muted, 'text-anchor="middle"');
      } else if (o.items) {
        const cw = Math.min(28, (p.w - 8) / o.items.length);
        o.items.forEach((v, k) => {
          const cx = p.x + 4 + k * cw, changed = !!old && old.items[k] !== v;
          inside += text(cx + cw / 2, p.y + 28, k, 7.5, C.muted, `text-anchor="middle" ${MONO}`) + node(`i:${o.id}:${k}`, `[${k}]`, t(`Element ${k} of the array. It holds ${holds(v)}.`, `Elemento ${k} del arreglo. Guarda ${holds(v)}.`), valueBox(cx + 1, p.y + 31, cw - 2, 19, v, changed, p));
        });
      } else {
        o.fields.forEach((f, k) => {
          const ry = p.y + 20 + k * 24, changed = !!old && old.fields[k][2] !== f[2];
          inside += text(p.x + 6, ry + 9, cut(f[1], 9), 8, C.blue, MONO) + text(p.x + 6, ry + 20, cut(f[0], 9), 10.5, C.ink, MONO);
          inside += node(`f:${o.id}:${f[0]}`, `${f[1]} ${f[0]}`, t(`Field ${f[0]} of this ${o.type} object, declared ${f[1]}${f[3] ? ' in ' + f[3] : ''}. It holds ${holds(f[2])}.`, `Campo ${f[0]} de este objeto ${o.type}, declarado ${f[1]}${f[3] ? ' en ' + f[3] : ''}. Guarda ${holds(f[2])}.`), valueBox(p.x + p.w - 59, ry + 3, 54, 18, f[2], changed, p));
        });
      }
      const what = o.items ? t(`An array ${o.type} with ${o.items.length} elements: one object on the heap, with one box per element.`, `Un arreglo ${o.type} de ${o.items.length} elementos: un objeto en el montón, con una caja por elemento.`) : o.text !== undefined && !o.fields && !o.opaque ? t(`A String object with the text "${o.text}".`, `Un objeto String con el texto "${o.text}".`) : t(`An object of class ${o.type}, on the heap.`, `Un objeto de la clase ${o.type}, en el montón.`);
      g += node(`o:${o.id}`, o.type, what + state, body) + inside;
    }
    // The count a lesson about reachability asks for: the objects of this step that nothing reaches.
    if (lay.show.lost) {
      const n = s.heap.filter((o) => o.gone && lay.place.has(o.id)).length, y = lay.bottom + 2;
      const label = n === 0 ? t('nothing to collect: every object is reached', 'nada para recolectar: se llega a todos los objetos') : n === 1 ? t('1 object that nothing reaches', '1 objeto al que ya no se llega') : t(`${n} objects that nothing reaches`, `${n} objetos a los que ya no se llega`);
      g += node('lost', label, t('An object that no variable reaches, directly or through other objects, cannot be used by the program again. The garbage collector may take its memory back; nothing says when, or that it will.', 'Un objeto al que ninguna variable llega, directamente o a través de otros objetos, no puede volver a ser usado por el programa. El recolector de basura puede recuperar su memoria; nada dice cuándo, ni que lo vaya a hacer.'), `<rect x="${HEAP.x + 6}" y="${y}" width="${HEAP.w - 12}" height="16" rx="5" fill="${n ? C.amber : C.panel}" stroke="${n ? C.orange : C.line}"/>` + text(HEAP.x + HEAP.w / 2, y + 11.5, label, 10, n ? C.ink : C.muted, 'text-anchor="middle" font-weight="650"'));
    }
    // What belongs to a class and not to an object: one box per static field.
    if (s.statics.length) {
      const y = lay.staticsTop + 4;
      g += `<rect x="${HEAP.x + 6}" y="${y}" width="${HEAP.w - 12}" height="${HEAP.y + HEAP.h - y - 6}" rx="6" fill="${C.white}" stroke="${C.blue}" stroke-dasharray="5 4"/>` + text(HEAP.x + 14, y + 13, t('CLASSES', 'CLASES'), 8.5, C.blue, `letter-spacing="1.5" font-weight="700" ${MONO}`);
      s.statics.forEach((k, n) => {
        const ry = y + 16 + n * 24, before = prev && prev.statics.find((p) => p[0] === k[0] && p[1] === k[1]);
        g += text(HEAP.x + 14, ry + 9, cut(k[2], 14), 8, C.blue, MONO) + text(HEAP.x + 14, ry + 20, cut(`${k[0]}.${k[1]}`, 24), 10.5, C.ink, MONO);
        g += node(`k:${k[0]}.${k[1]}`, `${k[0]}.${k[1]}`, t(`Static field ${k[1]} of class ${k[0]}, declared ${k[2]}: one box for the class, shared by all its objects. It holds ${holds(k[3])}.`, `Campo estático ${k[1]} de la clase ${k[0]}, declarado ${k[2]}: una sola caja de la clase, que comparten todos sus objetos. Guarda ${holds(k[3])}.`), valueBox(HEAP.x + HEAP.w - 78, ry + 3, 64, 18, k[3], !!prev && (!before || before[3] !== k[3])));
      });
    }
    // An arrow leaves the dot of its box and ends on the object it points at. From a variable it
    // enters by the side. Between two objects of the heap: straight down to the next one of its
    // column, around by the side to any other of its column (so two objects that point at each
    // other show two arrows), and under both to one on its left.
    for (const [x, y, id, owner] of arrows) {
      const p = lay.place.get(id);
      if (!p) continue;
      const other = owner && owner !== p, column = p.x < x && x < p.x + p.w;
      const below = other && column && p.y >= owner.y + owner.h && p.y - owner.y - owner.h <= 16;
      let d;
      if (below) d = `M${x} ${y}L${Math.min(Math.max(x, p.x + 8), p.x + p.w - 8)} ${p.y - 1}`;
      else if (other && p.x + p.w <= owner.x) {
        const under = Math.max(owner.y + owner.h, p.y + p.h) + 18, tx = p.x + p.w / 2;
        d = `M${x} ${y}C${x} ${under},${tx} ${under},${tx} ${p.y + p.h + 1}`;
      } else {
        const left = x < p.x, tx = left ? p.x - 1 : p.x + p.w + 1, ty = p.y + 9, bend = left ? Math.max(18, (tx - x) / 2) : 34;
        d = `M${x} ${y}C${x + bend} ${y},${left ? tx - bend : tx + bend} ${ty},${tx} ${ty}`;
      }
      g += `<path d="${d}" fill="none" stroke="${C.purple}" stroke-width="1.6" marker-end="url(#arrow-${C.purple.slice(1)})"/>`;
    }
    g += consoleBox(trace, s, env, pre);
    return `<g class="mem-step${visible ? '' : ' off'}" data-step="${i}">${g}</g>`;
  }

  function consoleBox(trace, s, env, pre) {
    const { C, t, details } = env;
    const dark = /^#[ef]/i.test(C.white) ? C.ink : '#0b1614';
    let lines = [], red = [];
    if (trace.kind === 'compile-error') red = trace.errors.map((x) => `${trace.file}:${x.line}: error: ${x.message.split('\n')[0]}`);
    else {
      lines = s.out ? s.out.replace(/\n$/, '').split('\n') : [];
      if (s.exception) red = [`Exception in thread "main" ${s.exception.type}${s.exception.message ? ': ' + s.exception.message : ''}`];
    }
    // A line longer than the console goes on in the next one, as in a terminal.
    const WIDE = 102;
    const wrap = (l) => {
      const parts = [];
      let rest = l;
      while (rest.length > WIDE) {
        const at = rest.lastIndexOf(' ', WIDE);
        const k = at > 40 ? at : WIDE;
        parts.push(rest.slice(0, k));
        rest = '    ' + rest.slice(k).trimStart();
      }
      return [...parts, rest];
    };
    const shown = [...lines.flatMap((l) => wrap(l).map((x) => [x, '#e7efdc'])), ...red.flatMap((l) => wrap(l).map((x) => [x, '#f3b2a6']))].slice(-4);
    const tight = shown.length > 3;
    let body = `<rect x="${OUT.x}" y="${OUT.y}" width="${OUT.w}" height="${OUT.h}" rx="8" fill="${dark}"/>` + text(OUT.x + 12, OUT.y + 14, t('CONSOLE', 'CONSOLA'), 8.5, '#a6bda9', `letter-spacing="1.5" ${MONO}`);
    if (!shown.length) body += text(OUT.x + 12, OUT.y + 34, t('nothing printed yet', 'todavía no imprimió nada'), 11, '#a6bda9', `class="mem-pre" ${MONO}`);
    shown.forEach(([l, color], n) => (body += text(OUT.x + 12, OUT.y + (tight ? 28 + n * 13.4 : 32 + n * 15), l, 11.5, color, `class="mem-pre" ${MONO}`)));
    details(pre + 'out', trace.kind === 'compile-error' ? t('What the compiler printed. No class file was written, so nothing runs.', 'Lo que imprimió el compilador. No se escribió ningún archivo de clase, así que nada corre.') : t('What the program has printed so far.', 'Lo que el programa imprimió hasta ahí.'));
    return `<g class="selectable" tabindex="0" role="button" aria-label="${esc(t('Console', 'Consola'))}" data-node="${pre}out">${body}</g>`;
  }

  function titles(env, compile) {
    const { C, t } = env;
    const head = (x, s) => text(x, 21, s, 9, C.muted, `letter-spacing="1.8" font-weight="700" ${MONO}`);
    return head(CODE.x + 6, t('CODE', 'CÓDIGO')) + (compile ? head(STACK.x + 6, t('COMPILER', 'COMPILADOR')) : head(STACK.x + 6, t('STACK', 'PILA')) + head(HEAP.x + 6, t('HEAP', 'MONTÓN')));
  }

  // A program the compiler stops: the code with the line of the error, and nothing in memory.
  function drawError(trace, env) {
    const { C, t, details } = env;
    const pitch = Math.min(15.4, (CODE.h - 12) / trace.source.length), bad = new Set(trace.errors.map((x) => x.line));
    let code = `<rect x="${CODE.x}" y="${CODE.y}" width="${CODE.w}" height="${CODE.h}" rx="8" fill="${C.white}" stroke="${C.line}"/>`;
    trace.source.forEach((src, n) => {
      const y = CODE.y + 18 + n * pitch;
      if (bad.has(n + 1)) code += `<rect x="${CODE.x + 3}" y="${y - 11.5}" width="${CODE.w - 6}" height="${pitch}" fill="${C.fail}"/><rect x="${CODE.x + 3}" y="${y - 11.5}" width="3" height="${pitch}" fill="${C.red}"/>`;
      code += text(CODE.x + 20, y, n + 1, 8.5, C.muted, `text-anchor="end" ${MONO}`) + text(CODE.x + 28, y, src, 11.8, C.ink, `class="mem-pre" ${MONO}`);
    });
    details('s0:code', t('The code of the program. The red line is where the compiler found the error.', 'El código del programa. La línea roja es donde el compilador encontró el error.'));
    details('s0:line', t(`Line ${trace.errors[0].line}: the compiler stops here.`, `Línea ${trace.errors[0].line}: el compilador se frena acá.`));
    details('s0:stack', t('The compiler stopped the program before it could run: there is no frame, no object and no output.', 'El compilador frenó el programa antes de que pudiera correr: no hay marco, ni objeto, ni salida.'));
    const x = STACK.x, w = HEAP.x + HEAP.w - STACK.x, y1 = CODE.y + 18 + (trace.errors[0].line - 1) * pitch;
    return `<g class="mem-step" data-step="0"><g class="selectable" tabindex="0" role="button" aria-label="${esc(t('Code', 'Código'))}" data-node="s0:code">${code}</g><g class="selectable" tabindex="0" role="button" aria-label="${esc(t('The line of the error', 'La línea del error'))}" data-node="s0:line"><rect x="${CODE.x + 3}" y="${y1 - 11.5}" width="${CODE.w - 6}" height="${pitch}" fill="none"/></g><g class="selectable" tabindex="0" role="button" aria-label="${esc(t('Compiler', 'Compilador'))}" data-node="s0:stack"><rect x="${x}" y="${STACK.y}" width="${w}" height="${STACK.h}" rx="8" fill="${C.glass}" stroke="${C.red}" stroke-dasharray="6 5"/>${text(x + w / 2, STACK.y + 112, t('Does not compile', 'No compila'), 19, C.red, 'text-anchor="middle" font-weight="650"')}${text(x + w / 2, STACK.y + 138, t('javac writes no class file: nothing runs.', 'javac no escribe ningún archivo de clase: nada corre.'), 12, C.muted, 'text-anchor="middle"')}${text(x + w / 2, STACK.y + 158, t('No frame, no object, no output.', 'Ni marco, ni objeto, ni salida.'), 12, C.muted, 'text-anchor="middle"')}</g>${consoleBox(trace, null, env, 's0:')}</g>`;
  }

  // The drawing of the scene on screen, with the control of the scene and, for a variant, its own story.
  function scene(model, frame, state, env) {
    const { scene: sc, key, trace } = sceneOf(model, frame, state);
    if (sc.control) env.toggle(sc.control.key, sc.control.label.en, sc.control.label.es, sc.control.options, key);
    const story = sc.control && sc.control.stories && key !== sc.program ? sc.control.stories[key] || null : null;
    if (!trace) return { svg: text(380, 190, env.t('This model is drawn in its lesson.', 'Este modelo se dibuja en su lección.'), 14, env.C.muted, 'text-anchor="middle"'), story, view: VIEW };
    if (trace.kind !== 'runs') return { svg: titles(env, true) + drawError(trace, env), story, view: VIEW };
    const lay = layout(trace, model.show || {}), show = state.__step !== undefined ? state.__step : trace.steps.length - 1;
    return { svg: titles(env, false) + trace.steps.map((_, i) => draw(trace, i, lay, env, i === show)).join(''), story, view: VIEW };
  }

  /* What scripts/check.mjs asks of a model of memory: every program has its recording, the code
     fits its panel, the frames and the objects fit theirs, and every beat names a step and objects
     that exist. beatsOf(frame, key) gives the beats told over that program. */
  function problems(name, model, beatsOf) {
    const out = [];
    model.scenes.forEach((sc, frame) => {
      const keys = [sc.program, ...(sc.control ? sc.control.options.map((o) => o[0]) : [])].filter((k, i, a) => a.indexOf(k) === i);
      for (const key of keys) {
        const where = `${name} scene ${frame + 1} (${key})`, trace = (root.JAVA_TRACES || {})[key];
        if (!trace) {
          out.push(`${where}: no recording; run node scripts/verify.mjs`);
          continue;
        }
        if (trace.source.length > CODE_LINES) out.push(`${where}: ${trace.source.length} lines of code, and the panel holds ${CODE_LINES}`);
        trace.source.forEach((l, n) => l.length > CODE_CHARS && out.push(`${where}: line ${n + 1} has ${l.length} characters, and the panel holds ${CODE_CHARS}`));
        if (trace.kind === 'runs') {
          if (trace.truncated) out.push(`${where}: the recording was cut for being too long`);
          if (layout(trace, model.show || {}).overflow) out.push(`${where}: its objects do not fit the heap`);
          trace.steps.forEach((s, i) => s.stack.reduce((h, f) => h + 32 + 28 * f.vars.length, 8) > STACK.h && out.push(`${where}: the frames of step ${i} do not fit the stack`));
        }
        const state = key === sc.program || !sc.control ? {} : { [sc.control.key]: key };
        let last;
        (beatsOf(frame, key) || []).forEach((b, k) => {
          const r = beat(b, { visual: name, frame, sim: state }, last);
          if (r.step !== undefined) last = r.step;
          if (trace.kind === 'runs' && r.step === undefined) out.push(`${where}: beat ${k + 1} names no step`);
          for (const p of r.bad) out.push(`${where}: beat ${k + 1} names ${p}, which is not in its step`);
        });
      }
    });
    return out;
  }

  root.JavaMemory = { scene, beat, problems, stepOf, sceneOf };
})();

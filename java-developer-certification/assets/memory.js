/* The drawing of memory: the code with the line that has just run, the stack with its frames, the
   heap with its objects and the console. It is drawn from a recording (assets/traces), which the
   kit makes by running the program of the scene step by step on the pinned JDK, so a model cannot
   show something the JDK did not do. A scene is drawn once with every step of its recording, each
   in its own group; the beats of the scene choose the step on screen. A model of this kind is data
   in assets/models.js: { show, scenes: [{ program, control }] }. show names what a lesson adds to
   the drawing: pool (the String pool, as a part of the heap), cache (the wrappers that boxing
   reuses), returned (what a call answered and no variable received), lost (the count of the
   objects nothing reaches) and classes (the class area, beside the heap: a box per initialized
   class, with its static fields). Its panel, one of PANELS, draws beside memory what a line does
   with values, where it goes, or what the compiler decides. Runs in Node too, for
   scripts/check.mjs. */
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

  /* An expression happens inside one line. A step with a tape can be told part by part: eval: k in
     a beat is the line half run, with k parts of its expression already a value. Its number is
     between the one of the step before and its own: 3.01 is step 4 with nothing evaluated yet,
     3.02 with one part. walk lists the steps of a recording with those, when the model shows them. */
  const partOf = (i, k) => Number((i - 1 + (k + 1) / 100).toFixed(2));
  const walk = (trace, show = {}) => trace.steps.flatMap((s, i) => [...(show.panel === 'tape' && i > 0 && rowsOf(s).length > 1 ? rowsOf(s).map((_, k) => partOf(i, k)) : []), i]);
  function stepAt(trace, key) {
    const i = Math.ceil(key);
    if (i === key) return { i, s: trace.steps[i], prev: i > 0 ? trace.steps[i - 1] : null };
    const k = Math.round((key - i + 1) * 100) - 1, done = trace.steps[i], prev = trace.steps[i - 1];
    // Memory is still the one of the step before, except for the variables a part has already changed.
    const now = new Map(rowsOf(done).slice(0, k).filter((r) => r.now).map((r) => r.now));
    const stack = prev.stack.map((f, n) => (n < prev.stack.length - 1 ? f : { ...f, vars: f.vars.map((v) => (now.has(v[0]) ? [v[0], v[1], now.get(v[0])] : v)) }));
    return { i, s: { ...prev, stack, line: done.line, call: undefined, tape: done.tape, shown: k }, prev };
  }

  const FIXED = ['line', 'out', 'code', 'stack', 'heap', 'pool', 'cache', 'lost'];
  const REGIONS = ['pool', 'cache'];
  /* Where every object of a recording goes on the heap: an object keeps its place in every step.
     The parts of the heap that have a name, when the model shows them, come first: each one is a
     region with its objects inside. The objects go down one column while it has room, so that an
     arrow from the stack crosses no other object; the second column is for what does not fit. */
  function layout(trace, show = {}) {
    const objects = new Map(), long = new Set(), classes = new Map();
    // With the class area, the heap is its left half, one column of objects, and the classes the right one.
    const area = show.classes ? { x: HEAP.x + 134, w: 122 } : null, heapW = area ? 128 : HEAP.w;
    let statics = 0;
    for (const s of trace.steps) {
      if (area) for (const [name] of s.classes || []) if (!/\.\d+$/.test(name)) classes.set(name, Math.max(classes.get(name) || 0, s.statics.filter((k) => k[0] === name).length));
      if (!area) statics = Math.max(statics, s.statics.length);
      for (const o of s.heap) {
        if (!objects.has(o.id) && (show.returned || !o.unheld)) objects.set(o.id, o);
        if (o.said && o.text && o.text.length > 18) long.add(o.id);
      }
    }
    // The panel of the lesson: the place of the heap when there is no object, its bottom when there is.
    const whole = !objects.size && !statics && !area, ph = !show.panel ? 0 : whole ? HEAP.h : PANELS[show.panel].min;
    const heapH = show.panel ? (whole ? 0 : HEAP.h - ph - 6) : HEAP.h;
    const panel = show.panel ? { x: HEAP.x, y: HEAP.y + HEAP.h - ph, w: HEAP.w, h: ph, whole } : null;
    const staticsTop = HEAP.y + heapH - (statics ? 26 + 24 * statics : 0);
    const bottom = staticsTop - (show.lost ? 20 : 0);
    const list = [...objects.values()].sort((a, b) => a.id - b.id);
    const height = (o) => (o.items ? 56 : o.fields ? 22 + 24 * Math.max(1, o.fields.length) : o.said || (show.panel && o.opaque) ? 37 : 42);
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
      const wide = !area && ((o.items && o.items.length > 4) || long.has(o.id));
      const h = height(o);
      if (wide) {
        const y = Math.max(col[0], col[1]);
        place.set(o.id, { x: HEAP.x + 4, y, w: OBJ_W * 2 + 8, h });
        col[0] = col[1] = y + h + 8;
      } else {
        const c = area || col[0] + h <= bottom ? 0 : 1;
        place.set(o.id, { x: HEAP.x + 4 + c * (OBJ_W + 8), y: col[c], w: OBJ_W, h });
        col[c] += h + 8;
      }
    }
    let cy = HEAP.y + 8;
    for (const [name, n] of classes) {
      const h = 20 + (n ? 24 * n + 3 : 0);
      classes.set(name, { x: area.x + 4, y: cy, w: area.w - 8, h });
      cy += h + 7;
    }
    return { place, statics, staticsTop, bottom, regions, show, panel, heapH, heapW, area, classes, overflow: Math.max(col[0], col[1]) - 8 > bottom || (!!area && cy - 7 > HEAP.y + heapH) };
  }

  /* A path, as the id of what it names in step i: a variable (book), a field of the object it
     points at (book.pages), an element (nums[1], grid[1][2], shelf[0].pages), the object at the
     end of an arrow (book->, shelf[0]->), a static field (count, Main.count), an object by its
     number in the recording (@2), for the ones no variable leads to, the box of a class (class Book),
     a part of the panel (#int, a
     rung of the ladder; #0, a row of the tape), or a part of the drawing (line, out, code, stack,
     heap, pool, cache, lost). */
  function nodeOf(trace, i, path) {
    if (FIXED.includes(path)) return `s${i}:${path}`;
    if (path[0] === '#') return `s${i}:p:${path.slice(1)}`;
    const { s } = stepAt(trace, i);
    if (path.startsWith('class ')) return (s.classes || []).some((x) => x[0] === path.slice(6)) ? `s${i}:c:${path.slice(6)}` : null;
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
      const fixed = (p) => (FIXED.includes(p) ? 's0:' + p : p[0] === '#' ? 's0:p:' + p.slice(1) : null);
      return { step: undefined, mark: (b.mark || []).map(fixed).filter(Boolean), at: b.at ? fixed(b.at) || undefined : undefined, bad: step === -1 ? ['step'] : [] };
    }
    const bad = [];
    if (b.eval !== undefined) {
      if (step > 0 && b.eval < rowsOf(trace.steps[step]).length) step = partOf(step, b.eval);
      else bad.push('eval ' + b.eval);
    }
    const id = (p) => {
      const n = nodeOf(trace, step, p);
      if (!n) bad.push(p);
      return n;
    };
    const mark = (b.mark || []).map(id).filter(Boolean);
    const at = b.at ? id(b.at) : mark[0];
    return { step, mark, at: at || `s${step}:line`, bad };
  }

  /* The panels: what a lesson about values or about flow shows beside memory. A model names one in
     show.panel. It takes the place of the heap when the program has no object to draw, and the
     bottom of it when it has. Everything a panel draws comes from the recording: tape (how each
     expression was evaluated), flow (the lines of the decisions and the loops) and zones. */
  const PANELS = {
    tape: { min: 112, en: 'EVALUATION TAPE', es: 'CINTA DE EVALUACIÓN' },
    ladder: { min: 236, en: 'LADDER OF TYPES', es: 'ESCALERA DE TIPOS' },
    block: { min: 190, en: 'TEXT BLOCK', es: 'BLOQUE DE TEXTO' },
    time: { min: 112, en: 'TIMELINE', es: 'LÍNEA DE TIEMPO' },
    rulers: { min: 116, en: 'RULERS', es: 'REGLAS' },
    flow: { min: 150, en: 'THE WAY TAKEN', es: 'EL CAMINO' },
    turns: { min: 150, en: 'TURNS', es: 'VUELTAS' },
    birth: { min: 126, en: 'BUILT STEP BY STEP', es: 'SE ARMA PASO A PASO' },
    gate: { min: 188, en: 'THE COMPILER CHOOSES', es: 'ELIGE EL COMPILADOR' },
    fences: { min: 196, en: 'WHO CAN USE IT', es: 'QUIÉN LO PUEDE USAR' },
    record: { min: 124, en: 'WHAT THE RECORD HAS', es: 'LO QUE TIENE EL RECORD' },
    filter: { min: 104, en: 'THE CONSTRUCTOR FILTERS', es: 'EL CONSTRUCTOR FILTRA' },
  };
  // The panels about what the compiler decides: they are drawn too when it stops the program.
  const DECIDES = ['gate', 'fences'];
  const rowsOf = (s) => (s.tape || []).flatMap((r) => r.rows);
  // Text of a fixed width whatever the font: n characters of w each.
  const fixed = (x, y, s, size, w, fill, more = '') => (s ? text(x, y, s, size, fill, `textLength="${(s.length * w).toFixed(1)}" lengthAdjust="spacingAndGlyphs" class="mem-pre" ${MONO} ${more}`) : '');
  const caption = (r, env, kind) => (r.whole ? '' : text(r.x + 8, r.y + 13, env.t(PANELS[kind].en, PANELS[kind].es), 8.5, env.C.blue, `letter-spacing="1" font-weight="700" ${MONO}`));

  const PANEL = {};

  // The tape: an expression on top and, under it, one row for each part that turned into a value.
  const TAPE = { size: 11.2, w: 6.5, type: 44 };
  PANEL.tape = (c) => {
    const { s, env, r, node } = c, { C, t } = env;
    const list = [];
    let left = s.shown === undefined ? Infinity : s.shown;
    for (const root of s.tape || []) {
      if (left < 0) break;
      list.push({ root });
      root.rows.slice(0, left === Infinity ? undefined : left).forEach((row, k) => list.push({ root, row, k }));
      left -= root.rows.length;
      if (left <= 0 && s.shown !== undefined) break;
    }
    const y0 = r.y + (r.whole ? 20 : 30);
    if (!list.length) return node('tape', t('Evaluation tape', 'Cinta de evaluación'), t('This line has no expression to reduce.', 'Esta línea no tiene ninguna expresión que reducir.'), text(r.x + r.w / 2, y0 + 14, t('nothing to reduce in this line', 'nada que reducir en esta línea'), 10.5, C.muted, 'text-anchor="middle"'));
    const pitch = Math.min(22, (r.y + r.h - y0 - 2) / list.length);
    let g = '';
    list.forEach(({ root, row, k }, n) => {
      const y = y0 + n * pitch, x = r.x + 10, last = n === list.length - 1;
      const str = row ? row.text : root.text;
      const next = list[n + 1] && list[n + 1].root === root && list[n + 1].row;
      let body = '';
      if (row) {
        const [a, b] = row.at;
        body += `<rect x="${x + a * TAPE.w - 2}" y="${y - 11}" width="${Math.max(1, b - a) * TAPE.w + 4}" height="15" rx="3" fill="${last ? C.amber : C.mint}" stroke="${last ? C.orange : C.line}"/>`;
      }
      const skip = next && next.skip;
      if (skip) {
        body += fixed(x, y, str.slice(0, skip[0]), TAPE.size, TAPE.w, C.ink) + fixed(x + skip[0] * TAPE.w, y, str.slice(skip[0], skip[1]), TAPE.size, TAPE.w, C.muted) + fixed(x + skip[1] * TAPE.w, y, str.slice(skip[1]), TAPE.size, TAPE.w, C.ink);
        body += `<path d="M${x + skip[0] * TAPE.w + 4} ${y - 4}H${x + skip[1] * TAPE.w}" stroke="${C.red}" stroke-width="1.5"/>`;
      } else body += fixed(x, y, str, TAPE.size, TAPE.w, C.ink, row ? '' : 'font-weight="700"');
      if (row) {
        body += text(r.x + r.w - 8, y, cut(row.type, 8), 9, C.blue, `text-anchor="end" ${MONO}`);
        if (row.now && (row.kind === 'step' || root.rows.length > 1)) body += text(r.x + r.w - TAPE.type - 6, y, `${row.now[0]}=${row.now[1]}`, 9.5, C.orange, `text-anchor="end" font-weight="700" ${MONO}`);
      }
      const says = row
        ? t(`This part gave ${row.value}, of type ${row.type}.`, `Esta parte dio ${row.value}, de tipo ${row.type}.`) + (row.now ? t(` The variable ${row.now[0]} holds ${row.now[1]} from here on.`, ` La variable ${row.now[0]} guarda ${row.now[1]} desde acá.`) : '') + (row.skip ? t(' The crossed part was not evaluated.', ' La parte tachada no se evaluó.') : '')
        : t('The expression of this line, as it is written.', 'La expresión de esta línea, como está escrita.');
      g += node(`p:${n}`, str, says, `<rect x="${r.x + 5}" y="${y - 13}" width="${r.w - 10}" height="${Math.min(19, pitch)}" rx="4" fill="${C.white}" stroke="${last ? C.orange : 'none'}" stroke-opacity="0.6"/>${body}`);
    });
    return g;
  };

  // The ladder: one rung per type, the wide ones on top. A variable of the frame stands on the
  // rung of its declared type, and an arrow says from which type to which one the line took a value.
  const RUNGS = [['double', 64], ['float', 32], ['long', 64], ['int', 32], ['short', 16], ['char', 16], ['byte', 8]];
  const BITS = { byte: 8, short: 16, int: 32, long: 64 };
  const rank = (type) => RUNGS.findIndex((x) => x[0] === type);
  // The conversions of a step: a cast, the promotion of the operands, and the variable a value goes to.
  function conversions(s, prev) {
    const list = [], add = (from, to, was, value) => rank(from) >= 0 && rank(to) >= 0 && from !== to && !list.some((c) => c.from === from && c.to === to) && list.push({ from, to, was, value });
    for (const root of s.tape || []) {
      let before = root.text;
      for (const row of root.rows) {
        if (row.kind === 'cast') add(row.of[0], row.type, before.slice(row.at[0]).replace(/^\(\w+\) ?/, '').replace(/^\((.*)\)$/, '$1'), row.value);
        if (row.kind === 'op') row.of.forEach((from) => add(from, row.type));
        if (row.kind === 'join') {
          // x += y is x = (type of x) (x + y): the sum is made in the wider type and then cut.
          const wide = row.of.reduce((a, b) => (rank(b) < rank(a) ? b : a), 'int');
          row.of.forEach((from) => add(from, wide));
          const old = prev && prev.stack.at(-1).vars.find((v) => v[0] === row.now[0]);
          const m = /(.)= (.*)$/.exec(before), sum = old && m ? { '+': +old[2] + +m[2], '-': old[2] - m[2], '*': old[2] * m[2] }[m[1]] : undefined;
          add(wide, row.type, sum === undefined ? undefined : String(sum), row.value);
        }
        before = row.text;
      }
      if (root.into) add(root.into[2], root.into[0], root.rows.length ? root.rows.at(-1).value : root.text);
    }
    return list;
  }
  PANEL.ladder = (c) => {
    const { s, prev, env, r, node } = c, { C, t } = env;
    const top = r.y + (r.whole ? 6 : 18), pitch = 23, vars = s.stack.length ? s.stack.at(-1).vars : [];
    const old = prev && prev.stack.length ? prev.stack.at(-1).vars : [];
    const moves = conversions(s, prev), on = new Set(moves.flatMap((m) => [m.from, m.to]));
    const mid = (type) => top + rank(type) * pitch + 10;
    let g = '';
    RUNGS.forEach(([type, bits], n) => {
      const y = top + n * pitch;
      let body = `<rect x="${r.x + 6}" y="${y}" width="${r.w - 34}" height="20" rx="4" fill="${C.white}" stroke="${on.has(type) ? C.orange : C.line}"/><rect x="${r.x + 6}" y="${y + 17}" width="${((r.w - 34) * bits) / 64}" height="3" rx="1.5" fill="${C.blue}" opacity="0.55"/>` + text(r.x + 12, y + 13, type, 10, C.blue, `font-weight="650" ${MONO}`) + text(r.x + 53, y + 13, bits, 8, C.muted, MONO);
      let x = r.x + 70;
      for (const v of vars.filter((x) => x[1] === type)) {
        const label = `${v[0]} ${v[2]}`, w = label.length * 5.7 + 8, was = old.find((o) => o[0] === v[0]);
        body += `<rect x="${x}" y="${y + 2}" width="${w}" height="14" rx="3" fill="${!was || was[2] !== v[2] ? C.amber : C.mint}"/>` + fixed(x + 4, y + 12.5, label, 9.8, 5.7, C.ink);
        x += w + 4;
      }
      g += node('p:' + type, type, t(`${type}: ${bits} bits. The variables of this frame declared ${type} stand here.`, `${type}: ${bits} bits. Las variables de este marco declaradas ${type} están acá.`), body);
    });
    moves.forEach((m, k) => {
      const a = mid(m.from), b = mid(m.to), x = r.x + r.w - 28, out = x + 12 + (k % 3) * 5, color = b > a ? C.red : C.green;
      g += `<path d="M${x} ${a}H${out}V${b}H${x + 2}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round" marker-end="url(#arrow-${color.slice(1)})"/>`;
    });
    // Under the ladder, what the line did to the value: the same one, or the bits that fitted.
    const y = top + RUNGS.length * pitch + 6, h = 58, x = r.x + 6, w = r.w - 12;
    const down = moves.find((m) => rank(m.to) > rank(m.from) && m.was !== undefined);
    let body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${C.white}" stroke="${down ? C.red : C.line}"/>`;
    const say = (n, str, color = C.ink, weight = 400) => text(r.x + r.w / 2, y + 15 + n * 15, str, 10.5, color, `text-anchor="middle" font-weight="${weight}"`);
    if (down) {
      const value = down.value !== undefined ? down.value : s.stack.at(-1).vars.find((v) => v[1] === down.to)?.[2];
      body += say(0, `${down.from} ${down.was} → ${down.to} ${value}`, C.red, 700);
      if (down.to === 'byte' && BITS[down.from]) {
        const n = BigInt.asUintN(16, BigInt(down.was)).toString(2).padStart(16, '0'), cw = 13.6;
        [...n].forEach((bit, i) => {
          const kept = i >= 8, bx = r.x + 19 + i * cw;
          body += `<rect x="${bx}" y="${y + 22}" width="${cw - 1.6}" height="15" rx="2" fill="${kept ? C.mint : C.ghost}"/>` + text(bx + (cw - 1.6) / 2, y + 33.5, bit, 10, kept ? C.ink : C.muted, `text-anchor="middle" ${MONO}`);
        });
        body += `<path d="M${r.x + 19 + 8 * cw - 0.8} ${y + 19}v21" stroke="${C.red}" stroke-width="1.6"/>` + text(r.x + 19 + 4 * cw, y + 50, t('cut off', 'se pierde'), 9, C.red, 'text-anchor="middle"') + text(r.x + 19 + 12 * cw, y + 50, t('the 8 bits kept', 'los 8 bits que quedan'), 9, C.green, 'text-anchor="middle"');
      } else body += say(1, BITS[down.to] && !BITS[down.from] ? t('the part after the point is dropped', 'se descarta lo que sigue al punto') : t('it keeps the bits that fit', 'quedan los bits que entran'), C.muted);
    } else if (moves.length) {
      const seen = moves.map((m) => `${m.from} → ${m.to}`).join(', ');
      body += say(0, seen, C.green, 700) + say(1, t('it goes up by itself: no cast', 'sube solo: sin cast'), C.muted);
    } else body += say(0, t('no conversion in this line', 'ninguna conversión en esta línea'), C.muted);
    g += node('p:cut', t('What the line did to the value', 'Qué le hizo la línea al valor'), t('What the conversion of this line did: going up keeps the value; going down keeps only what fits.', 'Qué hizo la conversión de esta línea: al subir, el valor se conserva; al bajar, queda solo lo que entra.'), body);
    return g;
  };

  // A text block: the lines between the marks, with the margin that every line has and the
  // compiler takes away, and under them the String that is left. problems() compares it with the one of the recording.
  function textBlock(trace) {
    const from = trace.source.findIndex((l) => /"""\s*$/.test(l));
    if (from < 0) return null;
    const to = trace.source.findIndex((l, n) => n > from && l.includes('"""'));
    const lines = trace.source.slice(from + 1, to + 1).map((l) => l.replace(/"""[^"]*$/, ''));
    const closing = lines.at(-1).trim() === '' && !/\S/.test(trace.source[to].split('"""')[0]);
    const counts = lines.filter((l, n) => /\S/.test(l) || (closing && n === lines.length - 1)).map((l) => /^ */.exec(l)[0].length);
    const margin = Math.min(...counts);
    const kept = lines.map((l) => l.slice(margin).trimEnd());
    return { lines, margin, closing, line: from + 1, value: kept.join('\n') };
  }
  PANEL.block = (c) => {
    const { trace, s, env, r, node } = c, { C, t } = env;
    const b = textBlock(trace);
    if (!b) return '';
    const cw = 8, x0 = r.x + 10, y0 = r.y + (r.whole ? 14 : 24), ph = 19;
    const cell = (x, y, ch, fill, ink) => `<rect x="${x}" y="${y}" width="${cw - 0.8}" height="15" rx="1.5" fill="${fill}"/>` + text(x + cw / 2 - 0.4, y + 11.5, ch, 10.5, ink, `text-anchor="middle" ${MONO}`);
    const row = (line, y, margin, end) => {
      const lead = /^ */.exec(line)[0].length;
      let out = [...line].map((ch, i) => cell(x0 + i * cw, y, ch === ' ' ? '·' : ch, i < margin ? C.ghost : i < lead ? C.mint : C.white, ch === ' ' ? (i < margin ? C.red : C.green) : C.ink)).join('');
      if (end) out += text(x0 + line.length * cw + 4, y + 11.5, end, 11, C.purple, MONO);
      return out;
    };
    const drop = Math.max(...b.lines.map((l) => /^ */.exec(l)[0].length)) > 14 ? 4 : 0;
    const src = b.lines.map((l) => l.slice(drop));
    let body = `<rect x="${r.x + 5}" y="${y0 - 6}" width="${r.w - 10}" height="${src.length * ph + 20}" rx="5" fill="${C.white}" stroke="${C.line}"/>`;
    src.forEach((l, n) => (body += row(l + (n === src.length - 1 ? '"""' : ''), y0 + n * ph, b.margin - drop, n === src.length - 1 ? '' : '\\n')));
    const mx = x0 + (b.margin - drop) * cw - 0.5;
    body += `<path d="M${mx} ${y0 - 4}V${y0 + src.length * ph}" stroke="${C.red}" stroke-width="1.6"/>` + text(r.x + r.w / 2, y0 + src.length * ph + 10, t(`every line loses ${b.margin} spaces`, `cada línea pierde ${b.margin} espacios`), 9.5, C.red, 'text-anchor="middle"');
    let g = node('p:margin', t('The margin', 'El margen'), t(`The block, as it is written. The margin is the smallest indentation of its lines, and the line of the closing mark counts: ${b.margin} spaces, which every line loses. The dots are spaces.`, `El bloque, como está escrito. El margen es la menor sangría de sus líneas, y la línea de la marca de cierre cuenta: ${b.margin} espacios, que pierde cada línea. Los puntos son espacios.`), body);
    if (s.line >= b.line) {
      const y = y0 + src.length * ph + 32, out = b.value.split('\n');
      let made = `<rect x="${r.x + 5}" y="${y - 14}" width="${r.w - 10}" height="${out.length * ph + 18}" rx="5" fill="${C.white}" stroke="${C.green}"/>` + text(x0, y - 4, t('THE STRING', 'EL STRING'), 8, C.green, `letter-spacing="1" font-weight="700" ${MONO}`);
      out.forEach((l, n) => (made += row(l, y + n * ph, 0, n === out.length - 1 ? '' : '\\n') + (n === out.length - 1 && !l ? text(x0, y + n * ph + 11.5, t('(nothing after the last \\n)', '(nada después del último \\n)'), 9, C.muted) : '')));
      g += node('p:result', t('The String', 'El String'), t('The String that the compiler makes from the block: \\n between its lines, whatever the file uses.', 'El String que arma el compilador con el bloque: \\n entre sus líneas, use lo que use el archivo.'), made);
    }
    return g;
  };

  // The names of the variables that hold an object, in a step.
  const holders = (s, id) => s.stack.flatMap((f) => f.vars.filter((v) => v[2] === '@' + id).map((v) => v[0]));
  /* The calls of java.time that a line made on one date to get another one, with what they were
     asked: [from, to, plusDays(14)]. moment reads a text of java.time as a number, or NaN. */
  function shifts(s, moment) {
    const list = [];
    for (const root of s.tape || []) {
      let before = root.text;
      for (const row of root.rows) {
        if (row.kind === 'call' && row.on && !Number.isNaN(moment(row.on)) && !Number.isNaN(moment(row.value))) {
          const rest = before.slice(row.at[0]), asked = rest.startsWith(row.on + '.') ? rest.slice(row.on.length + 1) : rest;
          let depth = 0, end = 0;
          for (; end < asked.length; end++) {
            if (asked[end] === '(') depth++;
            else if (asked[end] === ')' && --depth === 0) break;
          }
          list.push([row.on, row.value, asked.slice(0, end + 1)]);
        }
        before = row.text;
      }
    }
    return list;
  }
  const arcs = (c, x, y, moment, room) => {
    const { trace, i, s, env } = c, { C } = env;
    const all = trace.steps.slice(0, i).flatMap((p) => shifts(p, moment).map((a) => [...a, false])).concat(shifts(s, moment).map((a) => [...a, true]));
    const seen = new Map();
    all.forEach((a) => seen.set(a.slice(0, 3).join(), a));
    let out = '';
    [...seen.values()].sort((a, b) => a[3] - b[3]).forEach(([from, to, label, now]) => {
      const a = x(moment(from)), b = x(moment(to)), color = now ? C.orange : C.line, up = Math.min(room, 14 + Math.abs(b - a) / 6);
      out += `<path d="M${a} ${y}C${a} ${y - up * 1.3},${b} ${y - up * 1.3},${b} ${y - 5}" fill="none" stroke="${color}" stroke-width="1.8" marker-end="url(#arrow-${color.slice(1)})"/>`;
      if (now) out += text(Math.min(Math.max((a + b) / 2, c.r.x + (c.r.whole || y > c.r.y + 44 ? 8 : 80) + label.length * 2.9), c.r.x + c.r.w - 8 - label.length * 2.9), y - up - 4, label, 9.8, C.orange, `text-anchor="middle" font-weight="700" ${MONO}`);
    });
    return out;
  };

  // The timeline: one mark per date the program made, with the variables that hold it.
  const dateOf = (v) => (/^\d{4}-\d\d-\d\d$/.test(v) ? Date.parse(v + 'T00:00Z') : /^\d{4}-\d\d-\d\dT[\d:.]+$/.test(v) ? Date.parse(v + 'Z') : /^\d\d:\d\d/.test(v) ? Date.parse('1970-01-01T' + v + 'Z') : NaN);
  PANEL.time = (c) => {
    const { trace, s, prev, env, r, node } = c, { C, t } = env;
    const dates = (p) => p.heap.filter((o) => o.said && !Number.isNaN(dateOf(o.text || '')));
    const every = trace.steps.flatMap(dates).map((o) => dateOf(o.text));
    if (!every.length) return node('p:axis', t('Timeline', 'Línea de tiempo'), t('No date yet.', 'Todavía ninguna fecha.'), '');
    const min = Math.min(...every), max = Math.max(...every), pad = 38;
    const x = (v) => (max === min ? r.x + r.w / 2 : r.x + pad + ((v - min) / (max - min)) * (r.w - 2 * pad));
    const y = r.y + (r.whole ? 80 : 56);
    let g = node('p:axis', t('Timeline', 'Línea de tiempo'), t('Time goes to the right. Each mark is a date the program made; a date never moves.', 'El tiempo va hacia la derecha. Cada marca es una fecha que hizo el programa; una fecha nunca se mueve.'), `<rect x="${r.x + 8}" y="${y - 1.5}" width="${r.w - 18}" height="3" rx="1.5" fill="${C.line}"/>`);
    g += `<path d="M${r.x + r.w - 12} ${y}h4" stroke="${C.line}" stroke-width="2" marker-end="url(#arrow-${C.line.slice(1)})"/>` + arcs(c, x, y, dateOf, r.whole ? 44 : 24);
    const groups = new Map();
    for (const o of dates(s)) groups.set(o.text, [...(groups.get(o.text) || []), o]);
    const ends = [-Infinity, -Infinity, -Infinity];
    [...groups].sort((a, b) => dateOf(a[0]) - dateOf(b[0])).forEach(([label, list]) => {
      const at = x(dateOf(label)), names = list.flatMap((o) => holders(s, o.id)), lost = list.every((o) => o.gone), fresh = list.some((o) => prev && !prev.heap.some((p) => p.id === o.id));
      const w = label.length * 5.6, left = Math.max(r.x + 6, Math.min(at - w / 2, r.x + r.w - 6 - w)), level = Math.max(0, ends.findIndex((e) => e < left - 4)), ty = y + 18 + level * 23;
      ends[level] = left + w;
      const color = lost ? C.muted : fresh ? C.orange : C.green;
      const body = (level ? `<path d="M${at} ${y + 6}V${ty - 9}" stroke="${C.line}"/>` : '') + `<rect x="${at - 5}" y="${y - 5}" width="10" height="10" rx="5" fill="${lost ? C.white : color}" stroke="${color}" stroke-width="1.8"${lost ? ' stroke-dasharray="3 2"' : ''}/>` + fixed(left, ty, label, 9.4, 5.6, C.ink) + text(names.length ? left + w / 2 : Math.min(left + w / 2, r.x + r.w - 46), ty + 11, names.length ? names.join(', ') : t('nobody kept it', 'nadie la guardó'), 9.6, names.length ? C.purple : C.muted, `text-anchor="middle" font-weight="650" ${names.length ? MONO : ''}`);
      g += node('p:' + label, label, names.length ? t(`${label}, held by ${names.join(', ')}.`, `${label}, que guarda ${names.join(', ')}.`) : t(`${label}: a call answered with it and no variable kept it.`, `${label}: una llamada contestó con ella y ninguna variable la guardó.`), body);
    });
    return g;
  };

  // The rulers: the same stretch of time read in UTC and in each zone. Between two marks of the
  // ruler of a zone the clock can jump: that is a change of hour.
  const HOUR = 3600000;
  const instantOf = (v) => (/^\d{4}-\d\d-\d\dT[\d:.]+(Z|[+-]\d\d:\d\d)(\[|$)/.test(v) ? Date.parse(v.replace(/\[.*$/, '')) : NaN);
  const shift = (offset) => (offset === 'Z' ? 0 : (offset[0] === '-' ? -1 : 1) * (+offset.slice(1, 3) * HOUR + +offset.slice(4, 6) * 60000));
  const clock = (ms) => new Date(ms).toISOString().slice(11, 16);
  PANEL.rulers = (c) => {
    const { trace, s, env, r, node } = c, { C, t } = env;
    const marks = (p) => p.heap.filter((o) => o.said && !Number.isNaN(instantOf(o.text || '')) && !o.unheld);
    const every = trace.steps.flatMap(marks).map((o) => instantOf(o.text));
    if (!every.length) return node('p:utc', 'UTC', t('No instant yet.', 'Todavía ningún instante.'), '');
    const span = Math.max(...every) - Math.min(...every), pad = Math.max(1.6 * HOUR, span * 0.14);
    const min = Math.min(...every) - pad, max = Math.max(...every) + pad, zones = Object.entries(trace.zones || {});
    const x0 = r.x + 34, x = (v) => x0 + ((v - min) / (max - min)) * (r.w - 44);
    const every1 = [1, 2, 3, 4, 6, 12, 24].find((h) => (max - min) / HOUR / h <= 8) || 48;
    const top = r.y + (r.whole ? 62 : 46), gap = Math.min(40, (r.y + r.h - top - 18) / Math.max(1, zones.length));
    const ruler = (y, name, offsets) => {
      let out = text(r.x + 6, y + 3.5, name, 9, C.blue, `font-weight="700" ${MONO}`) + `<path d="M${x0} ${y}H${r.x + r.w - 8}" stroke="${C.muted}" stroke-width="1.5"/>`;
      const offset = (v) => offsets.filter((o) => Date.parse(o[0]) <= v).at(-1)[1];
      for (let v = Math.ceil(min / HOUR) * HOUR; v <= max; v += HOUR) {
        const local = v + shift(offset(v)), h = new Date(local).getUTCHours();
        if (h % every1 === 0) out += `<path d="M${x(v)} ${y - 3}v6" stroke="${C.muted}"/>` + text(x(v), y + 12, String(h).padStart(2, '0'), 8.2, C.muted, `text-anchor="middle" ${MONO}`);
      }
      return out;
    };
    let g = node('p:utc', 'UTC', t('The hours of UTC: they never jump.', 'Las horas de UTC: nunca saltan.'), `<rect x="${r.x + 4}" y="${top - 8}" width="${r.w - 8}" height="23" rx="4" fill="${C.white}"/>` + ruler(top, 'UTC', [[new Date(min - HOUR).toISOString(), 'Z']]));
    const rows = new Map();
    zones.forEach(([name, offsets], n) => {
      const y = top + gap * (n + 1), short = name.split('/').at(-1).replace(/_/g, ' ').slice(0, 5);
      rows.set(name, y);
      let body = `<rect x="${r.x + 4}" y="${y - 8}" width="${r.w - 8}" height="23" rx="4" fill="${C.white}"/>` + ruler(y, short, offsets), info = t(`The hours of the clock in ${name}.`, `Las horas del reloj en ${name}.`);
      offsets.slice(1).forEach(([at, after], k) => {
        const v = Date.parse(at), a = clock(v + shift(offsets[k][1])), b = clock(v + shift(after));
        if (v < min || v > max) return;
        const skips = b > a;
        const what = skips ? t(`${a} jumps to ${b}`, `las ${a} saltan a las ${b}`) : t(`at ${a} it goes back to ${b}`, `a las ${a} vuelve a las ${b}`);
        body += `<path d="M${x(v)} ${y - 9}v13" stroke="${C.red}" stroke-width="2"/>` + text(Math.min(Math.max(x(v), r.x + 70), r.x + r.w - 72), y + 25, what, 9.6, C.red, 'text-anchor="middle" font-weight="700"');
        info += ' ' + what[0].toUpperCase() + what.slice(1) + '.';
      });
      g += node('p:' + name, name, info, body);
    });
    g += arcs(c, x, top - 8, instantOf, r.whole ? 26 : 16);
    // One dot per object: its instant, and the clock it is read on.
    const groups = new Map();
    for (const o of marks(s)) groups.set(o.text, [...(groups.get(o.text) || []), o]);
    for (const [label, list] of groups) {
      const v = instantOf(label), zone = /\[(.+)\]/.exec(label), names = list.flatMap((o) => holders(s, o.id)).join(',');
      const y = zone ? rows.get(zone[1]) : top, ax = x(v);
      let body = `<rect x="${ax - 4.5}" y="${y - 4.5}" width="9" height="9" rx="4.5" fill="${C.purple}"/>`;
      if (zone) body = `<path d="M${ax} ${top + 15}V${y - 5}" stroke="${C.purple}" stroke-width="1.4" stroke-dasharray="3 3"/><circle cx="${ax}" cy="${top}" r="3" fill="${C.purple}"/>` + body;
      const side = groups.size > 1 && [...groups.keys()].some((k) => k !== label && instantOf(k) > v && x(instantOf(k)) - ax < 24) ? -1 : 1;
      body += text(ax + side * 7, y - 6, names, 10, C.purple, `text-anchor="${side < 0 ? 'end' : 'start'}" font-weight="700" ${MONO}`);
      g += node('p:' + (names || label), names || label, t(`${names || 'An object'} is this instant${zone ? `, and its clock reads ${label.slice(11, 16)}` : ''}.`, `${names || 'Un objeto'} es este instante${zone ? `, y su reloj marca las ${label.slice(11, 16)}` : ''}.`), body);
    }
    return g;
  };

  // What a line says without what every line of its kind has: println("late").
  const brief = (l) => l.trim().replace(/^System\.out\./, '').replace(/^case .*? -> |^default -> /, '').replace(/;$/, '');
  /* The way taken: the decision that ran last, with its tests or its cases, what each one gave and
     which ones the program went through. */
  PANEL.flow = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env;
    const flow = trace.flow || [], lines = trace.steps.map((p) => p.line);
    const ifs = flow.filter((f) => f.kind === 'if'), switches = flow.filter((f) => f.kind === 'switch');
    const inner = new Set(ifs.filter((f) => f.no && ifs.some((g) => g.line === f.no[0])).map((f) => f.no[0]));
    // An if and the ones in its else are one decision.
    const chains = ifs.filter((f) => !inner.has(f.line)).map((f) => {
      const tests = [f];
      while (tests.at(-1).no && ifs.some((g) => g.line === tests.at(-1).no[0])) tests.push(ifs.find((g) => g.line === tests.at(-1).no[0]));
      return { kind: 'if', line: f.line, tests };
    });
    const all = [...chains, ...switches.map((f) => ({ ...f, kind: 'switch' }))].sort((a, b) => a.line - b.line);
    // The last time a decision was taken: its line ran and evaluated its test.
    const ranAt = (line, test) => {
      for (let k = i; k > 0; k--) if (lines[k] === line && (trace.steps[k].tape || []).some((x) => x.text === test)) return k;
      return lines.lastIndexOf(line, i);
    };
    const taken = (d) => ranAt(d.line, d.test || d.tests[0].test);
    const shown = all.filter((d) => taken(d) > 0).sort((a, b) => taken(b) - taken(a))[0] || all[0];
    if (!shown) return node('p:way', t('The way taken', 'El camino'), t('This program decides nothing.', 'Este programa no decide nada.'), '');
    const start = taken(shown), past = start > 0 ? lines.slice(start + 1, i + 1) : [];
    const went = ([a, b]) => past.some((l) => l >= a && l <= b), here = ([a, b]) => s.line >= a && s.line <= b;
    const next = s.stack.length ? s.stack.at(-1).line : 0, enters = ([a, b]) => i > 0 && i >= start && next >= a && next <= b;
    const y0 = r.y + (r.whole ? 10 : 20);
    const tone = (range) => (here(range) ? 'now' : went(range) ? 'was' : enters(range) ? 'next' : 'no');
    const fill = { now: C.amber, was: C.mint, next: C.white, no: C.panel }, edge = { now: C.orange, was: C.green, next: C.orange, no: C.line }, ink = { now: C.ink, was: C.ink, next: C.ink, no: C.muted };
    const box = (x, y, w, h, str, k, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill[k]}" stroke="${edge[k]}" stroke-width="${k === 'no' ? 1 : 1.8}"${k === 'no' ? ' stroke-dasharray="4 3"' : ''}/>` + text(x + w / 2, y + h / 2 + 3.5, cut(str, Math.floor((w - 6) / 5.75)), 9.8, ink[k], `text-anchor="middle" ${MONO} ${more}`);
    const go = (d, on) => `<path d="${d}" fill="none" stroke="${on ? C.orange : C.line}" stroke-width="${on ? 2 : 1.3}"${on ? '' : ' stroke-dasharray="4 3"'} marker-end="url(#arrow-${(on ? C.orange : C.line).slice(1)})"/>`;
    let g = '';
    if (shown.kind === 'if') {
      const x1 = r.x + 8, w1 = 100, x2 = r.x + 138, w2 = r.w - 146, last = shown.tests.at(-1), rows = shown.tests.length + 1;
      const pitch = Math.min(62, (r.h - (y0 - r.y) - 8) / rows), h = Math.min(30, pitch - 18);
      shown.tests.forEach((f, n) => {
        const y = y0 + n * pitch, at = ranAt(f.line, f.test), ran = at >= start && start > 0 && at > 0;
        const row = ran && rowsOf(trace.steps[at]).filter((x) => x.type === 'boolean').at(-1), value = row ? row.value : null;
        g += go(`M${x1 + w1} ${y + h / 2}H${x2 - 2}`, value === 'true') + text(x1 + w1 + 15, y + h / 2 - 5, 'true', 9, value === 'true' ? C.orange : C.muted, `text-anchor="middle" ${MONO}`);
        if (n < rows - 2 || last.no) g += go(`M${x1 + w1 / 2} ${y + h}V${y + pitch - 2}`, value === 'false') + text(x1 + w1 / 2 + 6, y + h + 12, 'false', 9, value === 'false' ? C.orange : C.muted, MONO);
        g += node('p:' + f.line, f.test, value === null ? t(`The test of line ${f.line}. It was not evaluated.`, `La condición de la línea ${f.line}. No se evaluó.`) : t(`The test of line ${f.line} gave ${value}.`, `La condición de la línea ${f.line} dio ${value}.`), box(x1, y, w1, h, f.test, !ran ? 'no' : at === i ? 'now' : 'was', 'font-weight="700"'));
        g += node('p:' + f.yes[0], trace.source[f.yes[0] - 1].trim(), t(`Runs only when the test of line ${f.line} is true.`, `Corre solo cuando la condición de la línea ${f.line} es true.`), box(x2, y, w2, h, brief(trace.source[f.yes[0] - 1]), tone(f.yes)));
      });
      if (last.no) g += node('p:' + last.no[0], 'else', t('The else: runs when every test above was false.', 'El else: corre cuando todas las condiciones de arriba dieron false.'), box(x1, y0 + (rows - 1) * pitch, w1 + 14, h, brief(trace.source[last.no[0] - 1]), tone(last.no)));
    } else {
      const f = shown, rows = f.cases.length, x1 = r.x + 24, w1 = 78, x2 = x1 + w1 + 8, w2 = r.x + r.w - 34 - x2;
      const at = start > 0 ? trace.steps[start] : null, value = at && rowsOf(at).length ? rowsOf(at).at(-1).value : '';
      const pitch = Math.min(54, (r.h - (y0 - r.y) - 34) / rows), h = Math.min(28, pitch - 10), yc = (n) => y0 + 34 + n * pitch;
      g += node('p:test', f.test, t(`The selector of the switch${value ? `: ${value}` : ''}. Its value chooses where to enter.`, `El selector del switch${value ? `: ${value}` : ''}. Su valor elige por dónde entrar.`), box(x1 - 14, y0, 120, 22, value ? `${f.test} → ${value}` : f.test, !at ? 'no' : i === start ? 'now' : 'was', 'font-weight="700"'));
      const range = (k) => [k.line, k.to];
      // Where it entered: the first case with a line that ran after the selector, or the next one to run.
      const first = start > 0 ? [...past, next].map((l) => f.cases.findIndex((k) => l >= k.line && l <= k.to)).find((n) => n >= 0) : -1;
      if (first >= 0) g += go(`M${x1 - 8} ${y0 + 22}V${yc(first) + h / 2}H${x1 - 2}`, true);
      f.cases.forEach((k, n) => {
        const y = yc(n), body = trace.source.slice(k.line - 1, k.to).map((l, m) => (m === 0 ? (/->/.test(l) ? l.replace(/^.*?->\s*/, '') : '') : l)).map(brief).filter((l) => l && l !== '{' && l !== '}').join('; ');
        const tn = tone(range(k));
        g += node('p:' + k.line, k.label === 'default' ? 'default' : 'case ' + k.label, n === first ? t('The program entered here.', 'El programa entró por acá.') : tn === 'no' ? t('The program did not go through here.', 'El programa no pasó por acá.') : t('The program fell in here from the case above: nothing compared this label.', 'El programa cayó acá desde el caso de arriba: nada comparó esta etiqueta.'), box(x1, y, w1, h, k.label === 'default' ? 'default' : 'case ' + k.label, n === first ? tn : 'no', 'font-weight="650"') + box(x2, y, w2, h, body, tn));
        const falls = n > 0 && !f.arrow && tn !== 'no' && n !== first && tone(range(f.cases[n - 1])) !== 'no';
        if (falls) g += `<path d="M${x2 + w2 / 2} ${y - pitch + h}V${y - 2}" fill="none" stroke="${C.red}" stroke-width="2.2" marker-end="url(#arrow-${C.red.slice(1)})"/>` + text(x2 + w2 / 2 + 8, y - 3, t('falls', 'cae'), 9, C.red, 'font-weight="700"');
        const back = f.value && next === f.line;
        if (tn === 'now' && (next > f.end || back)) g += go(`M${x2 + w2} ${y + h / 2}H${r.x + r.w - 16}V${r.y + r.h - 8}`, true) + text(r.x + r.w - 20, r.y + r.h - 6, back ? t('its value', 'su valor') : t('out', 'sale'), 9, C.orange, 'text-anchor="end" font-weight="700"');
      });
    }
    return g;
  };

  /* The turns of the loops, in the order they started: { loop, step, vars, inside: [turns of an
     inner loop], end: how it ended (done, continue, break) }. A turn starts when the program goes
     into the body from the line that decides. */
  function turnsOf(trace, i) {
    const loops = (trace.flow || []).filter((f) => ['for', 'each', 'while', 'do'].includes(f.kind)), jumps = (trace.flow || []).filter((f) => f.kind === 'break' || f.kind === 'continue');
    const parent = (l) => loops.filter((o) => o !== l && o.line <= l.line && o.end >= l.end).sort((a, b) => b.line - a.line)[0];
    const roots = [], open = new Map(), over = new Map();
    const close = (turn, end) => turn && !turn.end && (turn.end = end);
    for (let k = 1; k <= i; k++) {
      const s = trace.steps[k], next = s.stack.length ? s.stack.at(-1).line : 0;
      const j = jumps.find((x) => x.line === s.line);
      if (j) {
        const target = loops.find((l) => l.line === j.to);
        // The loops inside the one it names are cut as well.
        if (target) for (const l of loops.filter((l) => l.line >= target.line && l.end <= target.end && l.line <= j.line && l.end >= j.line)) close(open.get(l), l === target ? j.kind : 'cut');
      }
      for (const l of loops) {
        const inBody = next >= l.body[0] && next <= l.body[1];
        const from = l.kind === 'do' ? s.line === l.at || s.line < l.line : s.line === l.line;
        if (from && inBody) {
          close(open.get(l), 'done');
          const vars = s.stack.at(-1).vars.filter((v) => l.vars.includes(v[0])).map((v) => `${v[0]}=${v[2]}`).join(' ');
          const turn = { loop: l, step: k, vars, inside: [] }, up = parent(l);
          (up && open.get(up) ? open.get(up).inside : roots).push(turn);
          open.set(l, turn);
          over.delete(l);
        } else if ((from && !inBody) || next > l.end) {
          close(open.get(l), 'done');
          if (from && !over.has(l)) over.set(l, k);
        }
      }
    }
    return { loops, roots, over, parent };
  }
  PANEL.turns = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env;
    const { loops, roots } = turnsOf(trace, i);
    if (!loops.length) return node('p:turns', t('Turns', 'Vueltas'), t('This program has no loop.', 'Este programa no tiene ningún bucle.'), '');
    // The most turns the drawing will need, so that a cell keeps its place in every step.
    const whole = turnsOf(trace, trace.steps.length - 1), nested = whole.roots.some((x) => x.inside.length);
    const count = Math.max(1, whole.roots.length), y0 = r.y + (r.whole ? 34 : 38), pitch = Math.min(40, (r.y + r.h - y0 - 26) / count), h = Math.min(26, pitch - 6);
    const mark = { done: ['✓', C.green], continue: ['continue', C.blue], break: ['break', C.red], cut: ['✗', C.red] };
    const cell = (x, y, w, turn, name) => {
      const now = !turn.end;
      return node(`p:${name}`, `${t('turn', 'vuelta')} ${name}`, t(`Turn ${name}${turn.vars ? `, with ${turn.vars}` : ''}: ${{ done: 'it ran to the end of the body', continue: 'continue sent it to the next turn', break: 'break ended the loop here', cut: 'a jump of the outer loop cut it' }[turn.end] || 'it is running'}.`, `Vuelta ${name}${turn.vars ? `, con ${turn.vars}` : ''}: ${{ done: 'corrió hasta el final del cuerpo', continue: 'continue la mandó a la vuelta siguiente', break: 'break terminó el bucle acá', cut: 'un salto del bucle de afuera la cortó' }[turn.end] || 'está corriendo'}.`), `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${now ? C.amber : turn.end === 'done' ? C.mint : C.ghost}" stroke="${now ? C.orange : turn.end === 'done' ? C.green : C.red}" stroke-width="${now ? 2 : 1.2}"/>` + text(x + w / 2, y + h / 2 + 3.6, cut(turn.vars || name, Math.floor((w - 4) / 6)), 10.2, C.ink, `text-anchor="middle" ${MONO}`));
    };
    const head = (x, l) => text(x, y0 - 10, `${l.label ? l.label + ': ' : ''}${l.kind === 'each' ? 'for' : l.kind}, ${t('line', 'línea')} ${l.line}`, 9, C.muted, MONO);
    let g = text(r.x + r.w - 10, r.y + 14, `${t('turns', 'vueltas')}: ${roots.length}`, 11, C.orange, 'text-anchor="end" font-weight="700"') + head(r.x + 10, loops[0]);
    if (nested) g += head(r.x + 122, loops[1]);
    if (!roots.length) g += node('p:none', t('No turn', 'Ninguna vuelta'), t('The body has not run.', 'El cuerpo no corrió.'), text(r.x + r.w / 2, y0 + 20, i > 0 && trace.steps.slice(0, i + 1).some((p) => p.line === (loops[0].at || loops[0].line)) ? t('no turn: the body did not run', 'ninguna vuelta: el cuerpo no corrió') : t('no turn yet', 'todavía ninguna vuelta'), 11, C.muted, 'text-anchor="middle"'));
    roots.forEach((turn, n) => {
      const y = y0 + n * pitch, w = nested ? 48 : 62;
      g += text(r.x + 10, y + h / 2 + 3.6, `${n + 1}.`, 9.5, C.muted, MONO) + cell(r.x + 28, y, w, turn, `${n + 1}`);
      if (turn.end) g += text(r.x + 28 + w + 5, y + h / 2 + 3.6, mark[turn.end][0], turn.end === 'done' ? 11 : 8, mark[turn.end][1], `font-weight="700" ${MONO}`);
      turn.inside.slice(0, 5).forEach((x, m) => (g += cell(r.x + 122 + m * 42, y, 38, x, `${n + 1}.${m + 1}`)));
      turn.inside.slice(0, 5).forEach((x, m) => x.end && x.end !== 'done' && (g += text(r.x + 122 + m * 42 + 34, y + 8, '✗', 8, C.red, 'text-anchor="middle" font-weight="700"')));
    });
    // The test that decides if there is another turn, as the line that has just run evaluated it.
    const l = loops.find((x) => (x.at || x.line) === s.line && x.test), test = l && (s.tape || []).find((x) => x.text === l.test), row = test && test.rows.at(-1);
    if (row) {
      const yes = row.value === 'true', before = test.rows.length > 1 ? test.rows.at(-2).text : test.text;
      g += node('p:test', l.test, t(`The test of the loop: ${before} is ${row.value}.`, `La condición del bucle: ${before} es ${row.value}.`), `<rect x="${r.x + 8}" y="${r.y + r.h - 25}" width="${r.w - 16}" height="19" rx="5" fill="${C.white}" stroke="${yes ? C.green : C.red}"/>` + text(r.x + r.w / 2, r.y + r.h - 12, `${before} → ${row.value}: ${yes ? t('another turn', 'otra vuelta') : t('the loop ends', 'termina el bucle')}`, 10.2, yes ? C.green : C.red, `text-anchor="middle" font-weight="650"`));
    }
    return g;
  };

  /* How an object is built, and how a class is initialized: one row for each thing that ran, in
     order, with what it left in the fields. It is read from the recording: the lines that ended
     inside a constructor or a static initialization, and the part of the class each one is in. A
     row: { key, the object (@1) or the class (Book); n, its number for that key; kind; text; fields }. */
  function birthOf(trace, i) {
    const members = trace.members || [], rows = [], count = new Map(), seen = new Set();
    const target = (f) => {
      const m = f && /^(new|static) (.+)$/.exec(f.method);
      if (!m) return null;
      const self = m[1] === 'new' ? f.vars.find((v) => v[0] === 'this') : null;
      return { key: self ? self[2] : m[2], type: m[2], made: !!self };
    };
    const boxes = (s, t) => (t.made ? ((s.heap.find((o) => '@' + o.id === t.key) || {}).fields || []).map((f) => [f[0], f[2]]) : s.statics.filter((k) => k[0] === t.type).map((k) => [k[1], k[3]])).filter((f) => !/\$/.test(f[0]));
    const shown = (s, v) => {
      const o = isRef(v) && s.heap.find((x) => '@' + x.id === v);
      return !o ? v : o.text !== undefined && !o.fields ? (o.opaque ? o.text : `"${o.text}"`) : o.name || o.type;
    };
    const add = (t, k, kind, label, fields) => {
      const n = (count.get(t.key) || 0) + 1;
      count.set(t.key, n);
      rows.push({ key: t.key, made: t.made, type: t.type, n, step: k, kind, text: label, fields });
    };
    for (let k = 1; k <= i; k++) {
      const s = trace.steps[k], prev = trace.steps[k - 1], ran = target(prev.stack.at(-1)), opens = s.call ? target(s.stack.at(-1)) : null;
      const m = ran && members.filter((x) => x.class === ran.type && s.line >= x.line && s.line <= x.to).sort((a, b) => a.to - a.line - (b.to - b.line))[0];
      if (m) {
        const src = trace.source[s.line - 1].trim(), code = brief(src.replace(/^(static )?\{\s*(?=\S)/, '').replace(/\s*\}$/, '')).replace(/[,;]$/, '').replace(/ \{$/, '');
        const old = new Map(boxes(prev, ran)), fields = boxes(s, ran).filter((f) => old.get(f[0]) !== f[1]);
        const last = rows.at(-1);
        if (s.call) {
          if (opens && opens.key === ran.key && m.kind === 'constructor' && /^this\s*\(/.test(src)) add(ran, k, 'this', code, []);
        } else if (m.kind === 'constant') add(ran, k, 'constant', code, []);
        else if (fields.length) add(ran, k, m.kind, fields.map((f) => `${f[0]} = ${shown(s, f[1])}`).join(', '), fields.map((f) => f[0]));
        else if (m.kind !== 'constructor') add(ran, k, m.kind, code, []);
        else if ((s.line !== m.line && src !== '}' && !/^this\s*\(/.test(src)) || s.out !== prev.out) add(ran, k, 'constructor', s.line === m.line ? code.replace(/^.*?\{\s*/, '') : code, []);
      }
      if (opens && !seen.has(opens.key)) {
        seen.add(opens.key);
        // A constant of the class has its value before anything runs: it was never at a default one.
        const fields = boxes(s, opens).filter((f) => /^(0|0\.0|false|null|'\u0000')$/.test(f[1]));
        if (fields.length) add(opens, k, 'default', fields.map((f) => `${f[0]} = ${f[1]}`).join(', '), fields.map((f) => f[0]));
      }
    }
    return rows;
  }
  const STAGES = {
    default: ['default values', 'valores por defecto'],
    field: ['initializer', 'inicializador'],
    block: ['block', 'bloque'],
    constructor: ['constructor', 'constructor'],
    this: ['this(...)', 'this(...)'],
    'static-field': ['static initializer', 'inicializador static'],
    'static-block': ['static block', 'bloque static'],
    constant: ['constant', 'constante'],
  };
  const badge = (x, y, n, fill, ink) => `<circle cx="${x}" cy="${y}" r="6.2" fill="${fill}"/>` + text(x, y + 2.9, n, 8.2, ink, `text-anchor="middle" font-weight="700" ${MONO}`);
  PANEL.birth = (c) => {
    const { trace, i, env, r, node } = c, { C, t } = env;
    const rows = birthOf(trace, i), pitch = 17, y0 = r.y + (r.whole ? 12 : 22), room = Math.floor((r.y + r.h - y0 - 2) / pitch);
    if (!rows.length) return node('p:none', t('Nothing yet', 'Todavía nada'), t('No object of this program is being built yet.', 'Todavía no se está armando ningún objeto de este programa.'), text(r.x + r.w / 2, y0 + 24, t('no object is being built yet', 'todavía no se arma ningún objeto'), 10.5, C.muted, 'text-anchor="middle"'));
    let g = '';
    const from = Math.max(0, rows.length - room);
    rows.slice(from).forEach((row, k) => {
      const y = y0 + k * pitch, now = row.step === i, [en, es] = STAGES[row.kind], color = now ? C.orange : row.made ? C.green : C.blue;
      const whose = row.made ? t(`Step ${row.n} of this ${row.type} object`, `Paso ${row.n} de este objeto ${row.type}`) : t(`Step ${row.n} of the initialization of class ${row.type}`, `Paso ${row.n} de la inicialización de la clase ${row.type}`);
      g += node('p:' + (from + k + 1), row.text, `${whose}: ${t(en, es)}. ${row.text}`, `<rect x="${r.x + 4}" y="${y}" width="${r.w - 8}" height="${pitch - 2}" rx="4" fill="${now ? C.amber : C.white}"/>` + badge(r.x + 13, y + 7.5, row.n, color, C.white) + text(r.x + 23, y + 11, t(en, es), 8.6, C.muted) + text(r.x + 105, y + 11, cut(row.text, 24), 9.8, C.ink, MONO));
    });
    return g;
  };

  // The call or the use of a member a panel talks about: the one of the line that has just run, the last one that ran, or the first one of the program. In a program that does not compile, the one of the error.
  function about(list, c) {
    const lines = c.trace.kind === 'runs' ? c.trace.steps.slice(0, c.i + 1).map((s) => s.line).reverse() : c.trace.errors.map((e) => e.line);
    for (const line of lines) {
      const found = list.find((x) => x.line === line);
      if (found) return found;
    }
    return list[0];
  }

  // The gate of the compiler: the methods that have the name of the call, and in which of the three phases each one applies. The first phase with one ends the search.
  PANEL.gate = (c) => {
    const { trace, env, r, node } = c, { C, t } = env;
    const call = about(trace.calls || [], c);
    if (!call) return node('p:call', t('No call', 'Ninguna llamada'), t('No method of this program has two versions.', 'Ningún método de este programa tiene dos versiones.'), '');
    const list = call.candidates, chosen = list.find((x) => x.chosen && !(trace.errors || []).some((e) => e.line === call.line));
    const phase = chosen ? chosen.phase : Math.min(4, ...list.filter((x) => x.phase).map((x) => x.phase)), tied = list.filter((x) => x.phase === phase).length;
    const y0 = r.y + (r.whole ? 8 : 18), cx = (p) => r.x + 112 + (p - 1) * 46 + 21, given = call.with.join(', ');
    let g = node('p:call', call.text, t(`The call, with the declared types of its arguments: ${given || 'none'}. The compiler looks at the types, never at the values.`, `La llamada, con los tipos declarados de sus argumentos: ${given || 'ninguno'}. El compilador mira los tipos, nunca los valores.`), `<rect x="${r.x + 6}" y="${y0}" width="${r.w - 12}" height="21" rx="5" fill="${C.white}" stroke="${C.blue}"/>` + text(r.x + 13, y0 + 14, cut(call.text, 20), 10.5, C.ink, `font-weight="700" ${MONO}`) + text(r.x + r.w - 13, y0 + 14, cut(given, 16), 10.5, C.blue, `text-anchor="end" font-weight="700" ${MONO}`));
    const names = [['as it is', 'tal cual'], ['boxing', 'boxing'], ['varargs', 'varargs']], top = y0 + 27, foot = 24;
    const says = [
      ['Phase 1: only subtypes and widening. No boxing and no variable number of arguments.', 'Fase 1: solo subtipos y ensanchamiento. Sin boxing y sin cantidad variable de argumentos.'],
      ['Phase 2: boxing and unboxing are allowed too. It is reached only when phase 1 found nothing.', 'Fase 2: también se permite boxing y unboxing. Se llega solo si la fase 1 no encontró nada.'],
      ['Phase 3: a variable number of arguments. It is reached only when the other two found nothing.', 'Fase 3: una cantidad variable de argumentos. Se llega solo si las otras dos no encontraron nada.'],
    ];
    const pitch = Math.min(34, (r.y + r.h - top - 30 - foot) / list.length), h = Math.min(26, pitch - 4), rows = top + 30;
    [1, 2, 3].forEach((p) => {
      const on = p === phase, dark = p > phase;
      g += node('p:phase' + p, t(...names[p - 1]), t(...says[p - 1]), `<rect x="${cx(p) - 21}" y="${top}" width="42" height="${30 + list.length * pitch}" rx="5" fill="${on ? C.mint : C.panel}" stroke="${on ? C.green : C.line}" stroke-width="${on ? 1.8 : 1}"${dark ? ' stroke-dasharray="4 3"' : ''}/>` + text(cx(p), top + 13, p, 11.5, dark ? C.muted : C.ink, `text-anchor="middle" font-weight="700" ${MONO}`) + text(cx(p), top + 23, t(...names[p - 1]), 8, C.muted, 'text-anchor="middle"'));
    });
    list.forEach((x, n) => {
      const y = rows + n * pitch, win = x === chosen, mid = y + h / 2 + 3.6;
      let body = `<rect x="${r.x + 6}" y="${y}" width="${r.w - 12}" height="${h}" rx="5" fill="${win ? C.amber : C.white}" fill-opacity="${win ? 1 : 0.35}" stroke="${win ? C.orange : C.line}" stroke-width="${win ? 2 : 1}"/>` + text(r.x + 11, mid, cut(x.of, 19), x.of.length > 16 ? 9 : 10, win ? C.ink : C.muted, `${win ? 'font-weight="700"' : ''} ${MONO}`);
      for (let p = 1; p <= 3; p++) {
        const [sign, color] = p > phase ? ['·', C.muted] : x.phase === p ? (win ? ['✓', C.green] : chosen ? ['✓', C.muted] : ['?', C.red]) : ['✗', C.red];
        body += text(cx(p), mid, sign, sign === '·' ? 13 : 11.5, color, 'text-anchor="middle" font-weight="700"');
      }
      const why = win ? t('This is the one the compiler chose.', 'Es el que eligió el compilador.') : !x.phase ? t('It does not apply in any phase.', 'No se aplica en ninguna fase.') : x.phase > phase ? t(`It would apply in phase ${x.phase}, and the search ended before.`, `Se aplicaría en la fase ${x.phase}, y la búsqueda terminó antes.`) : chosen ? t('It applies too, but the chosen one is more specific.', 'También se aplica, pero el elegido es más específico.') : t('It applies, and no candidate of this phase is more specific than all the others.', 'Se aplica, y ningún candidato de esta fase es más específico que todos los demás.');
      g += node('p:' + (n + 1), x.of, `${x.of}, ${t('line', 'línea')} ${x.line}. ${why}`, body);
    });
    const end = phase > 3 ? t('no phase finds a method', 'ninguna fase encuentra un método') : !chosen ? t(`phase ${phase}: ${tied} apply, none is more specific`, `fase ${phase}: se aplican ${tied}, ninguno es más específico`) : tied > 1 ? t(`phase ${phase}: ${tied} apply, the most specific wins`, `fase ${phase}: se aplican ${tied}, gana el más específico`) : phase < 3 ? t(`phase ${phase} finds it: the search ends here`, `la fase ${phase} lo encuentra: acá termina la búsqueda`) : t('only phase 3 finds it', 'recién la fase 3 lo encuentra');
    return g + node('p:result', end, end, `<rect x="${r.x + 6}" y="${r.y + r.h - foot + 1}" width="${r.w - 12}" height="18" rx="5" fill="${C.white}" stroke="${chosen ? C.green : C.red}"/>` + text(r.x + r.w / 2, r.y + r.h - foot + 13.5, end, 9.8, chosen ? C.green : C.red, 'text-anchor="middle" font-weight="650"'));
  };

  // The fences: how far a member can be seen, by its modifier, and where the class that asks for it stands.
  const FENCES = [
    ['public', 'public: everyone', 'public: todos'],
    ['protected', 'protected: and the subclasses', 'protected: y las subclases'],
    ['package', 'no modifier: the package', 'sin modificador: el paquete'],
    ['private', 'private: the class', 'private: la clase'],
  ];
  PANEL.fences = (c) => {
    const { trace, env, r, node } = c, { C, t } = env;
    const a = about(trace.access || [], c);
    if (!a) return node('p:none', t('No member of another class', 'Ningún miembro de otra clase'), t('This program uses no member of another class.', 'Este programa no usa ningún miembro de otra clase.'), '');
    const y0 = r.y + (r.whole ? 10 : 18), foot = 22, h = Math.min(206, r.y + r.h - y0 - foot), top = 15, band = (h - 4 * top - 20) / 3;
    const open = FENCES.findIndex((f) => f[0] === a.level), at = FENCES.findIndex((f) => f[0] === { package: 'package', subclass: 'protected', other: 'public' }[a.place]);
    const box = (k) => ({ x: r.x + 6 + k * 8, y: y0 + k * top, w: r.w - 12 - k * 16, h: h - k * (top + band) });
    let g = '';
    FENCES.forEach(([level, en, es], k) => {
      const b = box(k), own = k === open;
      g += node('p:' + level, t(en, es), t(`The fence of ${en}.`, `El cerco de ${es}.`) + (own ? t(` ${a.owner}.${a.member} has this one: it can be used from any place inside it.`, ` ${a.owner}.${a.member} tiene este: se puede usar desde cualquier lugar de adentro.`) : ''), `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="7" fill="${k >= open ? C.mint : C.panel}" fill-opacity="${k > open ? 0 : 1}" stroke="${own ? C.blue : C.line}" stroke-width="${own ? 2.6 : 1}"${own ? '' : ' stroke-dasharray="4 3"'}/>` + text(b.x + 7, b.y + 11, t(en, es), 8.8, own ? C.blue : C.muted, own ? 'font-weight="700"' : ''));
    });
    const inner = box(3), mx = r.x + r.w / 2, name = `${a.owner}.${a.member}`, nw = Math.min(inner.w - 12, name.length * 6 + 12), ny = inner.y + top;
    g += node('p:member', name, t(`The member ${a.member}, of class ${a.owner}${a.pack ? `, in the package ${a.pack}` : ''}. Its modifier: ${a.level === 'package' ? 'none' : a.level}.`, `El miembro ${a.member}, de la clase ${a.owner}${a.pack ? `, en el paquete ${a.pack}` : ''}. Su modificador: ${a.level === 'package' ? 'ninguno' : a.level}.`), `<rect x="${mx - nw / 2}" y="${ny}" width="${nw}" height="16" rx="4" fill="${C.white}" stroke="${C.ink}"/>` + text(mx, ny + 11.5, cut(name, Math.floor((nw - 6) / 5.9)), 9.8, C.ink, `text-anchor="middle" font-weight="700" ${MONO}`));
    const b = box(at), cy = b.y + b.h - band / 2, w = a.from.length * 6.2 + 14, color = a.ok ? C.green : C.red;
    g += `<path d="M${mx} ${cy - 8}V${ny + 18}" fill="none" stroke="${color}" stroke-width="2"${a.ok ? '' : ' stroke-dasharray="5 4"'} marker-end="url(#arrow-${color.slice(1)})"/>`;
    if (!a.ok) g += text(mx + 7, cy - 10, '✗', 13, C.red, 'font-weight="700"');
    const where = { package: t('the same package', 'el mismo paquete'), subclass: t(`a subclass, in another package`, `una subclase, en otro paquete`), other: t('another package, and not a subclass', 'otro paquete, y no es una subclase') }[a.place];
    g += node('p:from', a.from, t(`The class ${a.from} asks for it with ${a.text}. It is in ${where}.`, `La clase ${a.from} lo pide con ${a.text}. Está en ${where}.`), `<rect x="${mx - w / 2}" y="${cy - 8}" width="${w}" height="16" rx="8" fill="${C.amber}" stroke="${C.orange}" stroke-width="1.6"/>` + text(mx, cy + 3.6, a.from, 10, C.ink, `text-anchor="middle" font-weight="700" ${MONO}`));
    const barred = !a.ok && a.place === 'subclass' && a.level === 'protected';
    const end = a.ok ? t(`${a.text}: allowed`, `${a.text}: se puede`) : barred ? t(`${a.from} can, but not through ${a.through}`, `${a.from} puede, pero no por ${a.through}`) : t(`${a.text}: not allowed from ${a.from}`, `${a.text}: no se puede desde ${a.from}`);
    return g + node('p:result', end, end, `<rect x="${r.x + 6}" y="${r.y + r.h - foot + 1}" width="${r.w - 12}" height="17" rx="5" fill="${C.white}" stroke="${color}"/>` + text(r.x + r.w / 2, r.y + r.h - foot + 13, cut(end, 46), 9.6, color, 'text-anchor="middle" font-weight="650"'));
  };

  // What a record has: the members the compiler writes from its first line, and the ones the program writes itself.
  PANEL.record = (c) => {
    const { trace, env, r, node } = c, { C, t } = env, rec = (trace.records || [])[0];
    if (!rec) return '';
    const y0 = r.y + (r.whole ? 10 : 19), pitch = Math.min(17, (r.y + r.h - y0 - 3) / rec.has.length);
    return rec.has
      .map(([what, line], k) => {
        const y = y0 + k * pitch, by = line ? t(`line ${line}`, `línea ${line}`) : t('compiler', 'compilador');
        return node('p:' + what.replace(/^private final \S+ /, ''), what, line ? t(`${what}: the program writes it, in line ${line}.`, `${what}: lo escribe el programa, en la línea ${line}.`) : t(`${what}: the compiler writes it.`, `${what}: lo escribe el compilador.`), `<rect x="${r.x + 5}" y="${y}" width="${r.w - 10}" height="${pitch - 2}" rx="4" fill="${line ? C.white : C.mint}" stroke="${line ? C.ink : 'none'}"/>` + text(r.x + 11, y + pitch / 2 + 2.4, what, 9.4, C.ink, MONO) + text(r.x + r.w - 11, y + pitch / 2 + 2.4, by, 8.6, line ? C.ink : C.green, 'text-anchor="end"'));
      })
      .join('');
  };

  // The constructor of a record as a filter: what arrives in each component, what its body leaves, and what is stored in the field.
  PANEL.filter = (c) => {
    const { trace, i, env, r, node } = c, { C, t } = env, rec = (trace.records || [])[0];
    if (!rec) return '';
    const frame = (k) => trace.steps[k].stack.find((f) => f.method === 'new ' + rec.name), self = (f) => f && (f.vars.find((v) => v[0] === 'this') || [])[2];
    let last = -1;
    for (let k = i; k > 0 && last < 0; k--) if (frame(k)) last = k;
    const id = last > 0 ? self(frame(last)) : null, first = last > 0 ? trace.steps.findIndex((s, k) => self(frame(k)) === id) : -1;
    const y0 = r.y + (r.whole ? 34 : 32), pitch = Math.min(30, (r.y + r.h - y0 - 4) / rec.components.length), h = Math.min(20, pitch - 5), X = [58, 124, 192].map((x) => r.x + x), W = 56;
    const heads = [t('arrives', 'llega'), t('constructor', 'constructor'), t('field', 'campo')];
    let g = `<rect x="${X[1] - 6}" y="${y0 - 5}" width="${W + 12}" height="${rec.components.length * pitch + 4}" rx="6" fill="${C.panel}" stroke="${C.blue}" stroke-width="1.6" stroke-dasharray="4 3"/>` + heads.map((x, k) => text(X[k] + W / 2, y0 - 9, x, 8.8, k === 1 ? C.blue : C.muted, 'text-anchor="middle" font-weight="650"')).join('');
    const say = (s, v) => {
      const o = isRef(v) && s.heap.find((x) => '@' + x.id === v);
      return !o ? v : o.text !== undefined && !o.fields ? `"${o.text}"` : o.items ? o.type.replace('[]', `[${o.items.length}]`) : o.type;
    };
    rec.components.forEach(([type, name], n) => {
      const y = y0 + n * pitch, value = (k, where) => {
        if (k < 0) return null;
        const s = trace.steps[k];
        if (where === 'field') {
          const o = s.heap.find((x) => '@' + x.id === id), f = o && o.fields.find((x) => x[0] === name);
          return f ? say(s, f[2]) : null;
        }
        const v = frame(k).vars.find((x) => x[0] === name);
        return v ? say(s, v[2]) : null;
      };
      const seen = [value(first), value(last), value(last < 0 ? -1 : i, 'field')], changed = [false, seen[0] !== seen[1], false];
      let body = text(r.x + 8, y + 8, cut(type, 9), 7.6, C.blue, MONO) + text(r.x + 8, y + 18, cut(name, 8), 9.8, C.ink, MONO);
      seen.forEach((v, k) => {
        body += `<rect x="${X[k]}" y="${y}" width="${W}" height="${h}" rx="4" fill="${v === null ? C.white : changed[k] ? C.amber : C.mint}" stroke="${changed[k] ? C.orange : C.line}" stroke-width="${changed[k] ? 2 : 1}"/>` + (v === null ? '' : text(X[k] + W / 2, y + h / 2 + 3.4, cut(v, 9), 9.4, C.ink, `text-anchor="middle" ${MONO}`));
        if (k) body += `<path d="M${X[k - 1] + W + 1} ${y + h / 2}H${X[k] - 3}" stroke="${C.muted}" stroke-width="1.4" marker-end="url(#arrow-${C.muted.slice(1)})"/>`;
      });
      g += node('p:' + name, name, seen[0] === null ? t(`The component ${name}: nothing has arrived yet.`, `El componente ${name}: todavía no llegó nada.`) : t(`The component ${name}: ${seen[0]} arrives, the constructor leaves ${seen[1]}, and the field holds ${seen[2]}.`, `El componente ${name}: llega ${seen[0]}, el constructor deja ${seen[1]}, y el campo guarda ${seen[2]}.`), body);
    });
    return g;
  };

  function draw(trace, i, lay, env, visible) {

    const { C, t, details } = env;
    const { s, prev, i: at } = stepAt(trace, i), half = at !== i;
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
        inner = text(x + w / 2, y + h / 2 + size / 3, cut(v, Math.floor(w / (size * 0.62))), size, v === 'null' ? C.muted : C.ink, `text-anchor="middle" ${MONO}`);
      }
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${changed ? 2 : 1}"/>${inner}`;
    };
    let g = '';
    // The code: the line that has just run, the lines where older frames wait, and what has not run yet.
    const ran = new Set(trace.steps.slice(0, at + 1).map((x) => x.line));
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
      g += node('line', t(`Line ${s.line}`, `Línea ${s.line}`), half ? t(`Line ${s.line} is running: the tape shows how far its expression has got.`, `La línea ${s.line} está corriendo: la cinta muestra hasta dónde llegó su expresión.`) : t(`Line ${s.line} has just run: the drawing shows memory right after it.`, `La línea ${s.line} acaba de ejecutarse: el dibujo muestra la memoria justo después.`), `<rect x="${CODE.x + 3}" y="${y - 11.5}" width="${CODE.w - 6}" height="${pitch}" fill="none" stroke="${C.orange}" stroke-width="0"/>`);
    }
    // In a lesson about flow, the pointer says where it goes when it is not to the line below.
    const next = s.stack.length ? s.stack[s.stack.length - 1].line : 0;
    if (['flow', 'turns'].includes(lay.show.panel) && s.line && next && next !== s.line && !s.call) {
      const between = trace.source.slice(s.line, next - 1).some((l) => /[^\s{}]/.test(l));
      if (next < s.line || between) {
        const yOf = (n) => CODE.y + 14.5 + (n - 1) * pitch, x = CODE.x + CODE.w - 18;
        g += `<path d="M${x} ${yOf(s.line)}h8a4 4 0 0 1 4 4V${yOf(next)}h-10" fill="none" stroke="${C.orange}" stroke-width="1.8" stroke-linejoin="round" marker-end="url(#arrow-${C.orange.slice(1)})"/>`;
      }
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
        g += text(x + 8, ry + 9, cut(v[1], 13), v[1].length > 11 ? 7.3 : 8.5, C.blue, MONO) + text(x + 8, ry + 21, cut(v[0], 10), 11, C.ink, MONO);
        g += node(`v:${fi}:${v[0]}`, `${v[1]} ${v[0]}`, t(`Variable ${v[0]}, declared ${v[1]}, in the frame of ${f.method}. It holds ${holds(v[2])}.`, `Variable ${v[0]}, declarada ${v[1]}, en el marco de ${f.method}. Guarda ${holds(v[2])}.`), valueBox(x + w - 66, ry + 4, 60, 20, v[2], changed));
      });
      fy += h + 8;
    });
    // The heap: one box per object, with its class and one box per field.
    if (lay.heapH) g += node('heap', t('Heap', 'Montón'), t('The heap: where objects live. An object stays here while something can reach it, whatever method created it.', 'El montón: donde viven los objetos. Un objeto sigue acá mientras algo pueda alcanzarlo, sin importar qué método lo creó.'), `<rect x="${HEAP.x}" y="${HEAP.y}" width="${lay.heapW}" height="${lay.heapH}" rx="8" fill="${C.glass}" stroke="${C.line}"/>`);
    // The class area: one box per class that has been initialized, or is being initialized, with its static fields.
    if (lay.area) {
      g += `<rect x="${lay.area.x}" y="${HEAP.y}" width="${lay.area.w}" height="${lay.heapH}" rx="8" fill="${C.glass}" stroke="${C.line}"/>`;
      for (const [name, state] of s.classes || []) {
        const p = lay.classes.get(name);
        if (!p) continue;
        const starting = state === 'starting', fresh = !!prev && !(prev.classes || []).some((x) => x[0] === name), edge = starting || fresh ? C.orange : C.blue;
        g += node(`c:${name}`, name, starting ? t(`The class ${name} is being initialized: its static fields and blocks run now, once.`, `La clase ${name} se está inicializando: sus campos y bloques estáticos corren ahora, una sola vez.`) : t(`The class ${name}, already initialized. What is static is here, once, however many objects there are.`, `La clase ${name}, ya inicializada. Lo estático está acá, una sola vez, haya los objetos que haya.`), `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="6" fill="${C.white}" stroke="${edge}" stroke-width="${fresh ? 2 : 1.5}"${starting ? ' stroke-dasharray="5 3"' : ''}/><path d="M${p.x + 6} ${p.y}h${p.w - 12}a6 6 0 0 1 6 6v12h-${p.w}v-12a6 6 0 0 1 6-6z" fill="${edge}"/>` + text(p.x + 7, p.y + 13, cut(name, starting ? 8 : 16), 10.5, C.white, `font-weight="650" ${MONO}`) + (starting ? text(p.x + p.w - 5, p.y + 12.5, t('initializing', 'inicializando'), 7.6, C.white, 'text-anchor="end"') : ''));
        s.statics.filter((k) => k[0] === name).forEach((k, n) => {
          const ry = p.y + 20 + n * 24, before = prev && prev.statics.find((x) => x[0] === name && x[1] === k[1]), constant = k[2] === name;
          g += (constant ? '' : text(p.x + 50, ry + 9, cut(k[2], 11), 8, C.blue, MONO)) + text(p.x + 50, ry + (constant ? 16 : 20), cut(k[1], 9), 10.5, C.ink, MONO);
          g += node(`k:${name}.${k[1]}`, `${name}.${k[1]}`, t(`Static field ${k[1]} of class ${name}, declared ${k[2]}: one box for the class, shared by all its objects. It holds ${holds(k[3])}.`, `Campo estático ${k[1]} de la clase ${name}, declarado ${k[2]}: una sola caja de la clase, que comparten todos sus objetos. Guarda ${holds(k[3])}.`), valueBox(p.x + 6, ry + 3, 38, 18, k[3], !!prev && (!before || before[3] !== k[3]), 'class'));
        });
      }
    }
    // In a lesson about how an object is built, each field carries the number of the step that wrote it.
    const wrote = new Map();
    if (lay.show.panel === 'birth') for (const row of birthOf(trace, at)) for (const f of row.fields) wrote.set(`${row.key}.${f}`, row);
    if (lay.panel) {
      const r = lay.panel;
      g += `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8" fill="${C.glass}" stroke="${C.line}"/>` + caption(r, env, lay.show.panel) + PANEL[lay.show.panel]({ trace, i: at, s, prev, env, r, node });
    }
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
      // A StringBuilder is the same object with another text: the change is inside its box.
      const moved = !!old && !!o.said && old.text !== o.text;
      const edge = o.gone ? C.muted : fresh || moved ? C.orange : C.green;
      const state = o.unheld ? t(' A call answered with it and no variable received it: nothing can reach it.', ' Una llamada lo devolvió y ninguna variable lo recibió: nada puede alcanzarlo.') : o.gone ? t(' Nothing reaches it any more: no variable holds an arrow to it.', ' Ya nada lo alcanza: ninguna variable guarda una flecha hacia él.') : o.flight ? t(' The call has just returned it: no variable holds it until its line ends.', ' La llamada acaba de devolverlo: ninguna variable lo guarda hasta que termine su línea.') : '';
      let body = `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="6" fill="${C.white}" stroke="${edge}" stroke-width="${fresh ? 2 : 1.5}"${o.gone || o.flight ? ' stroke-dasharray="4 3"' : ''}/><path d="M${p.x + 6} ${p.y}h${p.w - 12}a6 6 0 0 1 6 6v12h-${p.w}v-12a6 6 0 0 1 6-6z" fill="${edge}"/>` + text(p.x + 7, p.y + 13, cut(o.items ? o.type.replace('[]', `[${o.items.length}]`) : o.name ? `${o.type.replace(/\.\d+$/, '')}.${o.name}${/\.\d+$/.test(o.type) ? ' {}' : ''}` : o.type, Math.floor(p.w / 6.6)), 10.5, C.white, `font-weight="650" ${MONO}`);
      let inside = '';
      if (o.text !== undefined && !o.fields) {
        if (moved) body += `<rect x="${p.x + 4}" y="${p.y + 20}" width="${p.w - 8}" height="${p.h - 23}" rx="4" fill="${C.amber}"/>`;
        body += text(p.x + p.w / 2, p.y + (o.said ? 31 : 33), cut((o.opaque ? o.text : `"${o.text}"`).replace(/\n/g, '\\n'), Math.floor(p.w / 6.5)), 10.5, C.ink, `text-anchor="middle" ${MONO}`);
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
          // What the compiler adds to an object of an inner or a local class: the outer object and the copies of what it captured.
          const outer = f[0].startsWith('this$'), copy = f[0].startsWith('val$'), name = outer ? `${f[1]}.this` : copy ? f[0].slice(4) : f[0], step = wrote.get(`@${o.id}.${f[0]}`);
          inside += text(p.x + 6, ry + 9, outer ? t('hidden', 'oculta') : copy ? cut(`${f[1]} ${t('copy', 'copia')}`, 11) : cut(f[1], 9), 8, outer || copy ? C.purple : C.blue, MONO) + text(p.x + 6, ry + 20, cut(name, outer ? 11 : 9), outer ? 8.6 : 10.5, C.ink, MONO);
          inside += node(`f:${o.id}:${f[0]}`, `${f[1]} ${name}`, outer ? t(`The hidden arrow of an inner object: ${name}, the ${f[1]} it was created from. It holds ${holds(f[2])}.`, `La flecha oculta de un objeto interno: ${name}, el ${f[1]} desde el que se creó. Guarda ${holds(f[2])}.`) : copy ? t(`A copy of the local variable ${name}, made when the object was created. It holds ${holds(f[2])}.`, `Una copia de la variable local ${name}, hecha al crear el objeto. Guarda ${holds(f[2])}.`) : t(`Field ${f[0]} of this ${o.type} object, declared ${f[1]}${f[3] ? ' in ' + f[3] : ''}. It holds ${holds(f[2])}.`, `Campo ${f[0]} de este objeto ${o.type}, declarado ${f[1]}${f[3] ? ' en ' + f[3] : ''}. Guarda ${holds(f[2])}.`), valueBox(p.x + p.w - 59, ry + 3, 54, 18, f[2], changed, p)) + (step ? badge(p.x + p.w - 60, ry + 12, step.n, step.step === at ? C.orange : C.green, C.white) : '');
        });
      }
      const what = o.items ? t(`An array ${o.type} with ${o.items.length} elements: one object on the heap, with one box per element.`, `Un arreglo ${o.type} de ${o.items.length} elementos: un objeto en el montón, con una caja por elemento.`) : o.text !== undefined && !o.fields && !o.opaque ? t(`A String object with the text "${o.text}".`, `Un objeto String con el texto "${o.text}".`) : t(`An object of class ${o.type}, on the heap.`, `Un objeto de la clase ${o.type}, en el montón.`) + (o.said ? t(` Its toString answers ${o.text}`, ` Su toString contesta ${o.text}`) : '');
      g += node(`o:${o.id}`, o.type, what + state, body) + inside;
    }
    // The count a lesson about reachability asks for: the objects of this step that nothing reaches.
    if (lay.show.lost) {
      const n = s.heap.filter((o) => o.gone && lay.place.has(o.id)).length, y = lay.bottom + 2;
      const label = n === 0 ? t('nothing to collect: every object is reached', 'nada para recolectar: se llega a todos los objetos') : n === 1 ? t('1 object that nothing reaches', '1 objeto al que ya no se llega') : t(`${n} objects that nothing reaches`, `${n} objetos a los que ya no se llega`);
      g += node('lost', label, t('An object that no variable reaches, directly or through other objects, cannot be used by the program again. The garbage collector may take its memory back; nothing says when, or that it will.', 'Un objeto al que ninguna variable llega, directamente o a través de otros objetos, no puede volver a ser usado por el programa. El recolector de basura puede recuperar su memoria; nada dice cuándo, ni que lo vaya a hacer.'), `<rect x="${HEAP.x + 6}" y="${y}" width="${HEAP.w - 12}" height="16" rx="5" fill="${n ? C.amber : C.panel}" stroke="${n ? C.orange : C.line}"/>` + text(HEAP.x + HEAP.w / 2, y + 11.5, label, 10, n ? C.ink : C.muted, 'text-anchor="middle" font-weight="650"'));
    }
    // What belongs to a class and not to an object: one box per static field.
    if (s.statics.length && !lay.area) {
      const y = lay.staticsTop + 4;
      g += `<rect x="${HEAP.x + 6}" y="${y}" width="${HEAP.w - 12}" height="${HEAP.y + lay.heapH - y - 6}" rx="6" fill="${C.white}" stroke="${C.blue}" stroke-dasharray="5 4"/>` + text(HEAP.x + 14, y + 13, t('CLASSES', 'CLASES'), 8.5, C.blue, `letter-spacing="1.5" font-weight="700" ${MONO}`);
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
      if (owner === 'class') {
        // From the class area, straight to the object at its left.
        const tx = p.x + p.w + 1, ty = p.y + 9;
        g += `<path d="M${x} ${y}C${x - 24} ${y},${tx + 24} ${ty},${tx} ${ty}" fill="none" stroke="${C.purple}" stroke-width="1.6" marker-end="url(#arrow-${C.purple.slice(1)})"/>`;
        continue;
      }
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

  function titles(env, compile, lay) {
    const { C, t } = env;
    const head = (x, s) => text(x, 21, s, 9, C.muted, `letter-spacing="1.8" font-weight="700" ${MONO}`);
    return head(CODE.x + 6, t('CODE', 'CÓDIGO')) + (compile ? head(STACK.x + 6, t('COMPILER', 'COMPILADOR')) + (lay && lay.decides ? head(HEAP.x + 6, t(PANELS[lay.decides].en, PANELS[lay.decides].es)) : '') : head(STACK.x + 6, t('STACK', 'PILA')) + head(HEAP.x + 6, lay.heapH ? t('HEAP', 'MONTÓN') : t(PANELS[lay.show.panel].en, PANELS[lay.show.panel].es)) + (lay.area ? head(lay.area.x + 6, t('CLASSES', 'CLASES')) : ''));
  }

  // A program the compiler stops: the code with the line of the error, and nothing in memory.
  function drawError(trace, env, decides) {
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
    const x = STACK.x, w = (decides ? STACK.x + STACK.w : HEAP.x + HEAP.w) - STACK.x, y1 = CODE.y + 18 + (trace.errors[0].line - 1) * pitch;
    // What the compiler was deciding when it stopped has its panel beside the message.
    let panel = '';
    if (decides) {
      const r = { x: HEAP.x, y: HEAP.y, w: HEAP.w, h: HEAP.h, whole: true };
      const node = (id, label, info, body) => {
        details('s0:' + id, info);
        return `<g class="selectable" tabindex="0" role="button" aria-label="${esc(label)}" data-node="s0:${id}">${body}</g>`;
      };
      panel = `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8" fill="${C.glass}" stroke="${C.line}"/>` + PANEL[decides]({ trace, i: 0, s: null, prev: null, env, r, node });
    }
    const says = decides ? [t('No class file:', 'Sin archivo de clase:'), t('nothing runs.', 'nada corre.')] : [t('javac writes no class file: nothing runs.', 'javac no escribe ningún archivo de clase: nada corre.'), t('No frame, no object, no output.', 'Ni marco, ni objeto, ni salida.')];
    return `<g class="mem-step" data-step="0"><g class="selectable" tabindex="0" role="button" aria-label="${esc(t('Code', 'Código'))}" data-node="s0:code">${code}</g><g class="selectable" tabindex="0" role="button" aria-label="${esc(t('The line of the error', 'La línea del error'))}" data-node="s0:line"><rect x="${CODE.x + 3}" y="${y1 - 11.5}" width="${CODE.w - 6}" height="${pitch}" fill="none"/></g><g class="selectable" tabindex="0" role="button" aria-label="${esc(t('Compiler', 'Compilador'))}" data-node="s0:stack"><rect x="${x}" y="${STACK.y}" width="${w}" height="${STACK.h}" rx="8" fill="${C.glass}" stroke="${C.red}" stroke-dasharray="6 5"/>${text(x + w / 2, STACK.y + 112, t('Does not compile', 'No compila'), decides ? 16 : 19, C.red, 'text-anchor="middle" font-weight="650"')}${text(x + w / 2, STACK.y + 138, says[0], 12, C.muted, 'text-anchor="middle"')}${text(x + w / 2, STACK.y + 158, says[1], 12, C.muted, 'text-anchor="middle"')}</g>${panel}${consoleBox(trace, null, env, 's0:')}</g>`;
  }

  // The drawing of the scene on screen, with the control of the scene and, for a variant, its own story.
  function scene(model, frame, state, env) {
    const { scene: sc, key, trace } = sceneOf(model, frame, state);
    if (sc.control) env.toggle(sc.control.key, sc.control.label.en, sc.control.label.es, sc.control.options, key);
    const story = sc.control && sc.control.stories && key !== sc.program ? sc.control.stories[key] || null : null;
    if (!trace) return { svg: text(380, 190, env.t('This model is drawn in its lesson.', 'Este modelo se dibuja en su lección.'), 14, env.C.muted, 'text-anchor="middle"'), story, view: VIEW };
    const shows = sc.show || model.show || {};
    if (trace.kind !== 'runs') {
      const decides = DECIDES.includes(shows.panel) ? shows.panel : null;
      return { svg: titles(env, true, { decides }) + drawError(trace, env, decides), story, view: VIEW };
    }
    const lay = layout(trace, shows), show = state.__step !== undefined ? state.__step : trace.steps.length - 1;
    return { svg: titles(env, false, lay) + walk(trace, lay.show).map((i) => draw(trace, i, lay, env, i === show)).join(''), story, view: VIEW };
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
        const wants = sc.show || model.show || {};
        for (const need of needs(wants)) if (LISTS.includes(need) && !trace[need]) out.push(`${where}: its recording has no ${need}; run node scripts/verify.mjs`);
        if (trace.kind === 'runs') {
          if (wants.classes && !trace.steps[0].classes) out.push(`${where}: its recording has no classes; run node scripts/verify.mjs`);
          if (trace.truncated) out.push(`${where}: the recording was cut for being too long`);
          const show = sc.show || model.show || {};
          for (const need of ['flow', 'zones']) if (show.panel && NEEDS[show.panel].includes(need) && !trace[need]) out.push(`${where}: its recording has no ${need}; run node scripts/verify.mjs`);
          if (layout(trace, show).overflow) out.push(`${where}: its objects do not fit the heap`);
          if (show.panel === 'tape') trace.steps.forEach((s, i) => (s.tape || []).forEach((r) => [r.text, ...r.rows.map((x) => x.text)].forEach((x) => x.length * TAPE.w > HEAP.w - 18 - (x === r.text ? 0 : TAPE.type) && out.push(`${where}: the tape of step ${i} does not fit: ${x}`))));
          if (show.panel === 'block') {
            const b = textBlock(trace), made = trace.steps.flatMap((s) => s.heap).find((o) => o.type === 'String');
            if (!b || !made || b.value !== made.text) out.push(`${where}: the text block it draws is not the String of the recording`);
          }
          trace.steps.forEach((s, i) => s.stack.reduce((h, f) => h + 32 + 28 * f.vars.length, 8) > STACK.h && out.push(`${where}: the frames of step ${i} do not fit the stack`));
        }
        const state = key === sc.program || !sc.control ? {} : { [sc.control.key]: key };
        let last;
        // The parts of a panel are known once it is drawn.
        const drawn = new Set(), C = new Proxy({}, { get: () => '#000000' });
        if (trace.kind === 'runs' || DECIDES.includes(wants.panel)) scene(model, frame, state, { C, t: (en) => en, toggle: () => {}, details: (id) => drawn.add(id) });
        (beatsOf(frame, key) || []).forEach((b, k) => {
          const r = beat(b, { visual: name, frame, sim: state }, last);
          if (r.step !== undefined) last = r.step;
          if (trace.kind === 'runs' && r.step === undefined) out.push(`${where}: beat ${k + 1} names no step`);
          for (const m of r.mark) if (m.includes(':p:') && !drawn.has(m)) out.push(`${where}: beat ${k + 1} marks ${m}, which its panel does not draw`);
          for (const p of r.bad) out.push(`${where}: beat ${k + 1} names ${p}, which is not in its step`);
        });
      }
    });
    return out;
  }

  // What the recorder has to bring for each panel, besides memory: scripts/verify.mjs asks it.
  const NEEDS = { tape: 'tape', ladder: 'tape', block: '', time: 'tape', rulers: 'tape,zones', flow: 'tape,flow', turns: 'tape,flow', birth: 'members', gate: 'calls', fences: 'access', record: 'records', filter: 'records' };
  // Those a recording has once, for the whole program, even when it does not compile.
  const LISTS = ['members', 'records', 'calls', 'access'];
  const needs = (show) => [...(show.classes ? ['classes'] : []), ...(show.panel ? NEEDS[show.panel].split(',') : [])].filter(Boolean);

  root.JavaMemory = { scene, beat, problems, stepOf, sceneOf, walk, stepAt, birthOf, needs, NEEDS };
})();

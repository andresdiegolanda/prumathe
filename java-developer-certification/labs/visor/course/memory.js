/* The drawing of memory: the code with the line that has just run, the stack with its frames, the
   heap with its objects and the console. It is drawn from a recording (assets/traces), which the
   kit makes by running the program of the scene step by step on the pinned JDK, so a model cannot
   show something the JDK did not do. A scene is drawn once with every step of its recording, each
   in its own group; the beats of the scene choose the step on screen. A model of this kind is data
   in assets/models.js: { show, scenes: [{ program, control }] }. show names what a lesson adds to
   the drawing: pool (the String pool, as a part of the heap), cache (the wrappers that boxing
   reuses), returned (what a call answered and no variable received), lost (the count of the
   objects nothing reaches), classes (the class area, beside the heap: a box per initialized
   class, with its static fields), layers (an object with a part for each class of its chain),
   labels (the declared type at the start of each arrow), unwind (a throw frame by frame, and what an
   exception carries), lambdas (what the object of a lambda captured) and threads (a stack for each
   thread, side by side over the same heap, with what each one is doing). With io, the streams of the
   program are drawn by the panel and not on the heap, and a Path as a row of names. Its panel, one of PANELS, draws beside memory what a line does
   with values, where it goes, or what the compiler decides. Runs in Node too, for
   scripts/check.mjs. */
(() => {
  const root = typeof window !== 'undefined' ? window : globalThis;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const VIEW = { w: 760, h: 376 };
  const CODE = { x: 8, y: 30, w: 330, h: 258 }, STACK = { x: 344, y: 30, w: 146, h: 258 }, HEAP = { x: 496, y: 30, w: 256, h: 258 }, OUT = { x: 8, y: 296, w: 744, h: 74 };
  const MONO = 'font-family="Cascadia Code,Consolas,monospace"';
  const CODE_CHARS = 42, CODE_LINES = 17, PROJECT_LINES = 20, OBJ_W = 120;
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
  /* A throw leaves the frames one by one, and the JVM does it at once: after the step of a throw
     come the ones with a frame less each, up to the frame where something waits for the exception or,
     when nothing does, until there is none. 7.02 is step 7 with two frames left. */
  const fallsOf = (s) => (s.thrown ? s.thrown.length - (s.thrown.at(-1)[2] ? 1 : 0) : 0);
  const fallOf = (i, k) => Number((i + k / 100).toFixed(2));
  /* A pipeline runs inside one line too: pass: k in a beat is the terminal operation half run, with
     k things already done, an element that came out of a station or one that stayed in it. Memory
     is the one of the step before, and the console, what had been printed by then. */
  const PIPES = ['stream', 'gather'];
  const passes = (trace, i, show) => {
    const run = PIPES.includes(show.panel) && i > 0 ? trace.steps[i].pipe : null;
    if (!run) return [];
    const last = trace.pipes[run.pipe].stations.length - 2;
    return [0, ...run.events.map((e, k) => (show.panel === 'stream' || e[0] === last ? k + 1 : 0)).filter(Boolean)].map((k) => partOf(i, k));
  };
  const walk = (trace, show = {}) => trace.steps.flatMap((s, i) => [...passes(trace, i, show), ...(show.panel === 'tape' && i > 0 && rowsOf(s).length > 1 ? rowsOf(s).map((_, k) => partOf(i, k)) : []), i, ...Array.from({ length: fallsOf(s) }, (_, k) => fallOf(i, k + 1))]);
  function stepAt(trace, key) {
    const i = Math.ceil(key), low = Math.floor(key);
    if (i === key) return { i, s: trace.steps[i], prev: i > 0 ? trace.steps[i - 1] : null };
    if (trace.steps[low].thrown) {
      const s = trace.steps[low], left = Math.round((key - low) * 100), stay = s.stack.length - left;
      return { i: low, s: { ...s, left, line: s.thrown[left] ? s.thrown[left][1] : s.line, stack: s.stack.map((f, n) => (n < stay ? f : { ...f, vars: [], size: f.vars.length, ghost: true })) }, prev: s };
    }
    const k = Math.round((key - i + 1) * 100) - 1, done = trace.steps[i], prev = trace.steps[i - 1];
    if (done.pipe) {
      const run = done.pipe, stations = trace.pipes[run.pipe].stations, e = k ? run.events[k - 1] : null;
      return { i, s: { ...prev, line: (e ? stations[e[0]] : stations.at(-1)).line, call: undefined, pipe: run, shown: k, out: e ? done.out.slice(0, e[2]) : prev.out }, prev };
    }
    // Memory is still the one of the step before, except for the variables a part has already changed.
    const now = new Map(rowsOf(done).slice(0, k).filter((r) => r.now).map((r) => r.now));
    const stack = prev.stack.map((f, n) => (n < prev.stack.length - 1 ? f : { ...f, vars: f.vars.map((v) => (now.has(v[0]) ? [v[0], v[1], now.get(v[0])] : v)) }));
    return { i, s: { ...prev, stack, line: done.line, call: undefined, tape: done.tape, shown: k }, prev };
  }

  const FIXED = ['line', 'out', 'code', 'stack', 'heap', 'pool', 'cache', 'lost'];
  const REGIONS = ['pool', 'cache'];
  /* The name of a field inside its object: a field that hides one of a superclass has the same name,
     and the hidden one carries its class (Item/days). */
  const fieldKey = (o, f) => (f[3] && o.fields.filter((x) => x[0] === f[0]).length > 1 ? `${f[3]}/${f[0]}` : f[0]);
  // The parts of an object, from Object down: each class with the fields it declares.
  const layersOf = (o) => o.chain.map((name, k) => [name, o.fields.map((f, n) => [f, n]).filter(([f]) => (f[3] || o.chain.at(-1)) === name && (f[3] || k === o.chain.length - 1))]);
  const LAYER = 12;
  // Beside the panels that draw the functions themselves, the object of a lambda is only its name and what it captured.
  const slim = (show) => ['pieces', 'pipe'].includes(show.panel);
  /* A collection is drawn with what it keeps inside its own box: the array of a list, with its spare
     boxes, the buckets of a map, the nodes of a tree, the row of a deque. How tall and how wide it is. */
  const levelsOf = (n) => (n ? 1 + Math.max(levelsOf(n[2]), levelsOf(n[3])) : 0);
  const boxesOf = (q) => (q.kind === 'array' ? q.room : q.cells ? q.cells.length : 0);
  const tallOf = (q) => ({ array: 52, fixed: q.version ? 65 : 52, ends: 52, view: 40, stream: 38, optional: 44, pairs: 24 + 19 * (q.rows || []).length, tree: 26 + 27 * Math.max(1, levelsOf(q.root)), buckets: 42 + 19 * Math.max(1, (q.rows || []).length) + (q.order ? 13 : 0) })[q.kind];
  const wideOf = (q) => ['array', 'pairs', 'tree', 'buckets', 'ends'].includes(q.kind) || roomy(q.cells || []) || boxesOf(q) > 4;
  // Beside the panel that shows what is gathered, a collection is only its name.
  const closed = (show, q) => show.panel === 'gather' && q.kind !== 'optional';
  // The files of the lesson that a program does not name have nothing to do with it.
  const filesOf = (trace) => {
    const code = trace.source.join('\n'), first = new Set(trace.steps[0].files.map((f) => f[0]));
    return (f) => !first.has(f[0]) || code.includes(f[0].split('/')[0]);
  };
  /* In a drawing that can be taller, a panel whose rows come from the program takes the height
     that all of them need: in the ones of the course they fit in the height the panel has. */
  let loose = false;
  const most = (list) => Math.max(1, ...list);
  const NEEDED = {
    tape: (trace) => 34 + 17 * most(trace.steps.map((s) => (s.tape || []).reduce((n, r) => n + 1 + r.rows.length, 0))),
    told: (trace) => 24 + 14 * trace.steps.reduce((n, s) => n + (s.told || []).filter((x) => x.jdk).length, 1),
    tree: (trace) => {
      const levels = [], own = (x) => 28 + 11 * (x.has.length + (['interface', 'abstract'].includes(x.kind) ? 0 : x.pending.length) + clashOf(trace, x).length);
      for (const x of trace.types || []) levels[depthOf(trace, x)] = Math.max(levels[depthOf(trace, x)] || 0, own(x));
      return 24 + levels.reduce((n, h) => n + h + 13, 0);
    },
    cast: (trace) => 58 + 14 * ((trace.types || []).length + 1),
    unwind: (trace) => 66 + 17 * most(trace.steps.map((s) => (s.thrown || []).length)),
    ways: (trace) => 44 + 24 * most((trace.tries || []).map((x) => 1 + x.catches.length + (x.finally ? 1 : 0))),
    closing: (trace) => 46 + 17 * (most((trace.tries || []).map((x) => x.resources.length)) + Math.max(0, ...trace.steps.map((s) => s.heap.filter((o) => o.throwable).length))),
    sent: (trace) => 24 + 16 * most(trace.steps.flatMap((s) => s.heap.map((o) => (o.io && o.io.sent ? o.io.sent.length : 0)))),
  };
  // The panels of the streams take the height their stations or their keys need, and the heap gets the rest.
  const panelOf = (trace, show) => {
    if (loose && NEEDED[show.panel]) return Math.max(PANELS[show.panel].min, NEEDED[show.panel](trace));
    if (show.panel === 'stream') return Math.max(94, 46 + 24 * Math.max(...trace.pipes.map((p) => p.stations.length + (p.stations.at(-1).kind === 'end' ? 0 : 1))));
    if (show.panel === 'disk') return Math.min(PANELS.disk.min, 28 + 17 * Math.max(1, new Set(trace.steps.flatMap((s) => (s.files || []).filter(filesOf(trace)).map((f) => f[0]))).size));
    return PANELS[show.panel].min;
  };
  // The boxes of a list or of an array need the whole width when their texts are long.
  const roomy = (cells) => cells.length * Math.max(0, ...cells.map((v) => String(v).length)) > 14;
  /* Where every object of a recording goes on the heap: an object keeps its place in every step.
     The parts of the heap that have a name, when the model shows them, come first: each one is a
     region with its objects inside. The objects go down one column while it has room, so that an
     arrow from the stack crosses no other object; the second column is for what does not fit. */
  function layout(trace, show = {}) {
    // A program that is a folder has no memory to show: its panel takes the place of the stack and of the heap.
    if (trace.project) return { place: new Map(), statics: 0, regions: [], show, panel: { x: STACK.x, y: STACK.y, w: HEAP.x + HEAP.w - STACK.x, h: STACK.h, whole: true }, heapH: 0, heapW: 0, area: null, classes: new Map(), lanes: null, x0: STACK.x, bottom: 0, staticsTop: 0, project: true, overflow: false };
    const objects = new Map(), long = new Set(), classes = new Map(), carries = new Map(), kept = new Map();
    // With threads, the stacks take the left half of the heap: it is one column of objects.
    const lanes = show.threads ? lanesOf(trace) : null, x0 = lanes ? HEAP.x + 128 : HEAP.x;
    // With what the collections keep, an object that no step reaches is one the JDK made on the way.
    const met = show.inside ? new Set(trace.steps.flatMap((s) => s.heap.filter((o) => !o.gone && !o.flight && !o.held).map((o) => o.id))) : null;
    // With the class area, the heap is its left half, one column of objects, and the classes the right one.
    const area = show.classes ? { x: HEAP.x + 134, w: 122 } : null, heapW = area || lanes ? 128 : HEAP.w;
    let statics = 0;
    for (const s of trace.steps) {
      if (area) for (const [name] of s.classes || []) if (!/\.\d+$/.test(name)) classes.set(name, Math.max(classes.get(name) || 0, s.statics.filter((k) => k[0] === name).length));
      if (!area) statics = Math.max(statics, s.statics.length);
      for (const o of s.heap) {
        if (met && !met.has(o.id)) continue;
        // The panels about what leaves the program draw the streams themselves.
        if (o.io || (o.bundle && show.panel === 'bundles')) continue;
        if (o.path !== undefined) long.add(o.id);
        if (o.inside) kept.set(o.id, Math.max(kept.get(o.id) || 0, closed(show, o.inside) ? 22 : tallOf(o.inside)));
        if (show.inside && (o.inside ? !closed(show, o.inside) && wideOf(o.inside) : o.items ? roomy(o.items) : o.opaque && !show.panel && o.type.length > 17)) long.add(o.id);
        if (!objects.has(o.id) && (show.returned || !o.unheld)) objects.set(o.id, o);
        if ((o.said && o.text && o.text.length > 18) || (o.throwable && (o.type.length > 17 || (o.message || '').length > 19))) long.add(o.id);
        if (o.throwable) carries.set(o.id, Math.max(carries.get(o.id) || 0, (o.suppressed ? 1 : 0) + (o.cause ? 1 : 0)));
      }
    }
    // The panel of the lesson: the place of the heap when there is no object, its bottom when there is.
    const whole = !objects.size && !statics && !area, ph = !show.panel ? 0 : whole ? HEAP.h : panelOf(trace, show);
    const heapH = show.panel ? (whole ? 0 : HEAP.h - ph - 6) : HEAP.h;
    const panel = show.panel ? { x: HEAP.x, y: HEAP.y + HEAP.h - ph, w: HEAP.w, h: ph, whole } : null;
    const staticsTop = HEAP.y + heapH - (statics ? 26 + 24 * statics : 0);
    const bottom = staticsTop - (show.lost ? 20 : 0);
    const list = [...objects.values()].sort((a, b) => a.id - b.id);
    const height = (o) => (lanes ? (lanes.owned.has(o.id) ? 15 : 0) : 0) + (o.path !== undefined ? 43 : lanes && SHARED(o) ? tallShared(o) : kept.has(o.id) ? kept.get(o.id) : o.throwable ? 37 + 24 * ((o.fields || []).length + carries.get(o.id)) : o.lambda ? (slim(show) ? 21 : 36) + 24 * o.fields.length : o.items ? 56 : show.layers && o.chain && o.fields ? 19 + LAYER * o.chain.length + 24 * o.fields.length : o.fields ? 22 + 24 * Math.max(show.panel === 'levels' ? 0 : 1, o.fields.length) : o.said || (show.panel && o.opaque) ? 37 : 42);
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
      const wide = !area && !lanes && ((o.items && o.items.length > 4) || long.has(o.id));
      const h = height(o);
      if (wide) {
        const y = Math.max(col[0], col[1]);
        place.set(o.id, { x: HEAP.x + 4, y, w: OBJ_W * 2 + 8, h });
        col[0] = col[1] = y + h + 8;
      } else {
        const c = area || lanes || col[0] + h <= bottom ? 0 : 1;
        place.set(o.id, { x: x0 + 4 + c * (OBJ_W + 8), y: col[c], w: OBJ_W, h });
        col[c] += h + 8;
      }
    }
    let cy = HEAP.y + 8;
    for (const [name, n] of classes) {
      const h = 20 + (n ? 24 * n + 3 : 0);
      classes.set(name, { x: area.x + 4, y: cy, w: area.w - 8, h });
      cy += h + 7;
    }
    return { place, statics, staticsTop, bottom, regions, show, panel, heapH, heapW, area, classes, lanes, x0, overflow: Math.max(col[0], col[1]) - 8 > bottom || (!!area && cy - 7 > HEAP.y + heapH) || (loose && !!panel && panel.h < panelOf(trace, show)) };
  }

  /* The threads of a recording: how many, how wide the stack of each one can be, whether some are
     virtual, which need the strip of the carriers, and the objects whose monitor some thread had. */
  function lanesOf(trace) {
    const all = trace.steps.at(-1).threads || [], n = Math.max(1, all.length), virtual = trace.steps.some((s) => (s.threads || []).some((th) => th.carrier)), w = (STACKS_W - 4) / n - 4;
    return { n, w: Math.min(w, 132), h: STACK.h - 10 - (virtual ? 40 : 0), virtual, owned: new Set(trace.steps.flatMap((s) => s.heap.filter((o) => o.owner !== undefined).map((o) => o.id))) };
  }
  const STACKS_W = 274;
  // The objects of the JDK that threads share, drawn with what they say of themselves.
  const SHARED = (o) => !!(o.thread || o.lock || o.pool || o.future || o.type === 'Thread.Builder' || (o.opaque && /^(CountDownLatch|Atomic)/.test(o.type)));
  const tallShared = (o) => (o.pool ? 60 : o.type === 'Thread.Builder' ? 21 : 37);
  // The name of a thread as its stack shows it.
  const laneName = (name) => name.replace(/^ForkJoinPool\.commonPool-/, '').replace(/^pool-1-/, '');
  const LANE_HEAD = 46, laneFrame = (f) => 18 + 21 * f.vars.length + (f.vars.length ? 4 : 2);

  /* What a step of a recording with threads says, in a few words: who moved and what it did. */
  function turn(s, t) {
    const who = laneName(s.threads[s.moved].name), th = s.threads[s.moved], tail = s.quits ? t(' No thread that counts is left: the program ends here.', ' No queda ningún hilo que cuente: el programa termina acá.') : s.stuck ? t(' No thread can go on: the program waits for ever.', ' Ningún hilo puede seguir: el programa espera para siempre.') : '';
    const on = th.joins !== undefined ? t(`the end of ${laneName(s.threads[th.joins].name)}`, `el final de ${laneName(s.threads[th.joins].name)}`) : th.state === 'BLOCKED' ? t('a monitor that another thread has', 'un monitor que tiene otro hilo') : '';
    if (s.how === 'waits') return t(`${who} stops at line ${s.line}: ${th.state}`, `${who} se frena en la línea ${s.line}: ${th.state}`) + (on ? t(`, it waits for ${on}`, `, espera ${on}`) : '') + '.' + tail;
    if (s.how === 'ends') return t(`${who} ends.`, `${who} termina.`) + tail;
    if (s.how === 'takes') return t(`${who} gets to line ${s.line}.`, `${who} llega a la línea ${s.line}.`);
    if (s.call) return t(`${who}: line ${s.line} calls a method of the program, and its frame is open.`, `${who}: la línea ${s.line} llama a un método del programa, y su marco está abierto.`);
    return t(`${who}: line ${s.line} has just run.`, `${who}: la línea ${s.line} acaba de ejecutarse.`) + tail;
  }

  /* A path, as the id of what it names in step i: a variable (book), one of the thread k, counting
     from main, which is 0 (1:n), the stack of a thread (thread 1), the monitor of an object
     (box.monitor), a field of the object it
     points at (book.pages), an element (nums[1], grid[1][2], shelf[0].pages), the object at the
     end of an arrow (book->, shelf[0]->), a static field (count, Main.count), an object by its
     number in the recording (@2), for the ones no variable leads to, the box of a class (class Book),
     a field that another one hides (book.Item/days), the part of an object that is of one class
     (layer book Item),
     a part of the panel (#int, a
     rung of the ladder; #0, a row of the tape), or a part of the drawing (line, out, code, stack,
     heap, pool, cache, lost). */
  function nodeOf(trace, i, path) {
    if (FIXED.includes(path)) return `s${i}:${path}`;
    if (path[0] === '#') return `s${i}:p:${path.slice(1)}`;
    const { s } = stepAt(trace, i);
    if (/^thread \d+$/.test(path)) return s.threads && s.threads[+path.slice(7)] ? `s${i}:t:${path.slice(7)}` : null;
    if (path === 'carriers') return s.threads ? `s${i}:carriers` : null;
    const lane = /^(\d+):(.+)$/.exec(path);
    if (lane) path = lane[2];
    if (path.startsWith('class ')) return (s.classes || []).some((x) => x[0] === path.slice(6)) ? `s${i}:c:${path.slice(6)}` : null;
    const layer = /^layer (\S+) (\w+)$/.exec(path);
    if (layer) {
      const id = nodeOf(trace, i, /^@/.test(layer[1]) ? layer[1] : layer[1] + '->'), o = id && s.heap.find((x) => 'o:' + x.id === id.slice(id.indexOf(':') + 1));
      return o && o.chain && o.chain.includes(layer[2]) ? `s${i}:l:${o.id}:${layer[2]}` : null;
    }
    if (/^@\d+$/.test(path)) return s.heap.some((x) => '@' + x.id === path) ? `s${i}:o:${path.slice(1)}` : null;
    const object = path.endsWith('->');
    const parts = (object ? path.slice(0, -2) : path).match(/[^.[\]]+|\[[^\]]+\]/g) || [];
    let frame = -1, found = null;
    for (let f = s.stack.length - 1; f >= 0 && !found; f--) {
      if (lane && s.stack[f].of !== +lane[1]) continue;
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
      if (part === 'monitor' && trace.steps.some((x) => x.heap.some((y) => y.id === o.id && y.owner !== undefined))) {
        value = undefined;
        id = `s${i}:m:${o.id}`;
      } else if (SHARED(o)) {
        // What it says of itself: the value of a Future, the tasks in the queue of a pool.
        const k = /^\[(\d+)\]$/.exec(part);
        if (k ? !o.pool || +k[1] >= o.pool.queue.length : !{ state: o.thread, value: o.future || o.text, holder: o.lock, queue: o.pool }[part]) return null;
        value = k ? o.pool.queue[+k[1]] : undefined;
        id = `s${i}:${k ? `q:${o.id}:${k[1]}` : part === 'queue' ? `z:${o.id}` : `f:${o.id}:value`}`;
      } else if (o.inside) {
        // list.size, what the head of a collection says, and list[2], map[13] (a bucket), tree[Dune] (a node): what it keeps.
        const found = part === 'size' ? { id: `z:${o.id}` } : part[0] === '[' ? keptAt(s, o, part.slice(1, -1)) : null;
        if (!found) return null;
        value = found.value;
        id = `s${i}:${found.id}`;
      } else if (part[0] === '[') {
        const k = +part.slice(1, -1);
        if (!o.items || k >= o.items.length) return null;
        value = o.items[k];
        id = `s${i}:i:${o.id}:${k}`;
      } else {
        const [name, owner] = part.split('/').reverse();
        const field = o.fields && [...o.fields].reverse().find((x) => x[0] === name && (!owner || x[3] === owner));
        if (!field) return null;
        value = field[2];
        id = `s${i}:f:${o.id}:${fieldKey(o, field)}`;
      }
    }
    if (!object) return id;
    return isRef(value) && s.heap.some((x) => '@' + x.id === value) ? `s${i}:o:${value.slice(1)}` : null;
  }

  // The box of a collection that a path names. A view has no boxes: they are the ones of what it looks at.
  function keptAt(s, o, name) {
    const q = o.inside, k = +name;
    if (q.kind === 'view') {
      const of = s.heap.find((x) => '@' + x.id === q.of), n = of && (of.items || (of.inside && of.inside.cells) || []).length;
      const at = q.by === 'reversed' ? n - 1 - k : k + (q.from || 0);
      return !of ? null : of.inside ? keptAt(s, of, String(at)) : of.items && at < of.items.length ? { id: `i:${of.id}:${at}`, value: of.items[at] } : null;
    }
    if (q.kind === 'buckets') return k < q.room ? { id: `b:${o.id}:${k}` } : null;
    if (q.kind === 'tree' || q.kind === 'pairs') {
      const all = q.kind === 'pairs' ? q.rows : (function flat(n) { return n ? [...flat(n[2]), n, ...flat(n[3])] : []; })(q.root), one = all.find((n) => n[0].replace(/"/g, '') === name);
      return one ? { id: `i:${o.id}:${name}`, value: one[0] } : null;
    }
    if (q.kind === 'optional') return { id: `i:${o.id}:0`, value: q.value };
    return q.cells && k < boxesOf(q) ? { id: `i:${o.id}:${k}`, value: q.cells[k] } : null;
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
    if (b.falls !== undefined) {
      if (b.falls > 0 && b.falls <= fallsOf(trace.steps[step])) step = fallOf(step, b.falls);
      else bad.push('falls ' + b.falls);
    }
    if (b.eval !== undefined) {
      if (step > 0 && b.eval < rowsOf(trace.steps[step]).length) step = partOf(step, b.eval);
      else bad.push('eval ' + b.eval);
    }
    if (b.pass !== undefined) {
      // The terminal operation of a pipeline, from the step of the beat on, with that many things done.
      step = Math.ceil(step);
      while (step < trace.steps.length && !trace.steps[step].pipe) step++;
      if (step < trace.steps.length && b.pass <= trace.steps[step].pipe.events.length) step = partOf(step, b.pass);
      else return { step: undefined, mark: [], at: undefined, bad: ['pass ' + b.pass] };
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
    dispatch: { min: 136, en: 'WHO DECIDES', es: 'QUIÉN DECIDE' },
    override: { min: 142, en: 'DOES IT OVERRIDE?', es: '¿SOBRESCRIBE?' },
    told: { min: 96, en: 'WHAT THE JDK ASKS', es: 'LO QUE PREGUNTA EL JDK' },
    tree: { min: 150, en: 'TREE OF TYPES', es: 'ÁRBOL DE TIPOS' },
    cast: { min: 126, en: 'LABELS THAT FIT', es: 'ETIQUETAS QUE LE QUEDAN' },
    funnel: { min: 146, en: 'THE FUNNEL', es: 'EL EMBUDO' },
    planes: { min: 142, en: 'TWO PLANES', es: 'DOS PLANOS' },
    through: { min: 144, en: 'WHAT GOES THROUGH', es: 'QUÉ PASA' },
    unwind: { min: 136, en: 'ON ITS WAY', es: 'EN CAMINO' },
    risks: { min: 150, en: 'WHO ANSWERS FOR IT', es: 'QUIÉN RESPONDE' },
    ways: { min: 142, en: 'THE WAYS OF A TRY', es: 'LOS CAMINOS DE UN TRY' },
    closing: { min: 132, en: 'CLOSED IN REVERSE ORDER', es: 'SE CIERRAN EN ORDEN INVERSO' },
    levels: { min: 146, en: 'TWO GATES', es: 'DOS PUERTAS' },
    shape: { min: 152, en: 'DOES IT FIT?', es: '¿ENCAJA?' },
    pieces: { min: 134, en: 'WHAT GOES IN, WHAT COMES OUT', es: 'QUÉ ENTRA, QUÉ SALE' },
    pipe: { min: 100, en: 'ONE AFTER THE OTHER', es: 'UNA DESPUÉS DE LA OTRA' },
    stream: { min: 176, en: 'THE PIPELINE', es: 'LA CADENA' },
    gather: { min: 176, en: 'WHAT IT GATHERS', es: 'LO QUE JUNTA' },
    nested: { min: 188, en: 'ONE INSIDE THE OTHER', es: 'UNO ADENTRO DEL OTRO' },
    sent: { min: 104, en: 'WHAT TRAVELS IN THE BYTES', es: 'LO QUE VIAJA EN LOS BYTES' },
    disk: { min: 112, en: 'THE FOLDER OF THE PROGRAM', es: 'LA CARPETA DEL PROGRAMA' },
    bundles: { min: 176, en: 'LADDER OF BUNDLES', es: 'ESCALERA DE BUNDLES' },
    graph: { min: 258, en: 'THE MODULES, AND WHO READS WHOM', es: 'LOS MÓDULOS, Y QUIÉN LEE A QUIÉN' },
    made: { min: 258, en: 'WHAT EACH COMMAND LEAVES', es: 'LO QUE DEJA CADA COMANDO' },
  };
  // The panels about what the compiler decides: they are drawn too when it stops the program.
  const DECIDES = ['gate', 'fences', 'dispatch', 'override', 'tree', 'cast', 'funnel', 'planes', 'through', 'risks', 'ways', 'closing', 'shape', 'pieces', 'pipe', 'stream'];
  const rowsOf = (s) => (s.tape || []).flatMap((r) => r.rows);
  // Text of a fixed width whatever the font: n characters of w each.
  const fixed = (x, y, s, size, w, fill, more = '') => (s ? text(x, y, s, size, fill, `textLength="${(s.length * w).toFixed(1)}" lengthAdjust="spacingAndGlyphs" class="mem-pre" ${MONO} ${more}`) : '');
  const caption = (r, env, kind) => (r.whole || kind === 'planes' ? '' : text(r.x + 8, r.y + 13, env.t(PANELS[kind].en, PANELS[kind].es), 8.5, env.C.blue, `letter-spacing="1" font-weight="700" ${MONO}`));

  // A panel asked for in the live viewer can have nothing to do with the program, or with the step: it says so.
  const orNothing = (drawn, r, { C, t }) => (!loose || /<(text|rect|path|circle)\b/.test(drawn) ? drawn : drawn + text(r.x + r.w / 2, r.y + r.h / 2 + 4, t('nothing to draw here', 'nada que dibujar acá'), 10.5, C.muted, 'text-anchor="middle"'));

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
        // A loop that never leaves its line calls a method from the middle of a turn, and that turn goes on.
        if (s.call && l.line === l.end && s.line === l.line) continue;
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
    const boxes = (s, t) => (t.made ? ((s.heap.find((o) => '@' + o.id === t.key) || {}).fields || []).map((f, n, all) => [fieldKey({ fields: all }, f), f[2]]) : s.statics.filter((k) => k[0] === t.type).map((k) => [k[1], k[3]])).filter((f) => !/\$/.test(f[0]));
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
      // The constructor of the superclass opens before anything else of this one, written or not.
      if (ran && opens && opens.key === ran.key && opens.type !== ran.type) add(ran, k, 'super', /^super\s*\(/.test(trace.source[s.line - 1].trim()) ? brief(trace.source[s.line - 1]) : 'super()', []);
      else if (m) {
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
    super: ['goes up', 'sube'],
    'static-field': ['static initializer', 'inicializador static'],
    'static-block': ['static block', 'bloque static'],
    constant: ['constant', 'constante'],
  };
  const badge = (x, y, n, fill, ink) => `<circle cx="${x}" cy="${y}" r="6.2" fill="${fill}"/>` + text(x, y + 2.9, n, 8.2, ink, `text-anchor="middle" font-weight="700" ${MONO}`);
  PANEL.birth = (c) => {
    const { trace, i, env, r, node, show } = c, { C, t } = env;
    const rows = birthOf(trace, i), pitch = 17, whose = show && show.layers ? 42 : 0, y0 = r.y + (r.whole ? 12 : 22), room = Math.floor((r.y + r.h - y0 - 2) / pitch);
    if (!rows.length) return node('p:none', t('Nothing yet', 'Todavía nada'), t('No object of this program is being built yet.', 'Todavía no se está armando ningún objeto de este programa.'), text(r.x + r.w / 2, y0 + 24, t('no object is being built yet', 'todavía no se arma ningún objeto'), 10.5, C.muted, 'text-anchor="middle"'));
    let g = '';
    const from = Math.max(0, rows.length - room);
    rows.slice(from).forEach((row, k) => {
      const y = y0 + k * pitch, now = row.step === i, [en, es] = STAGES[row.kind], color = now ? C.orange : row.made ? C.green : C.blue;
      const of = row.made ? t(`Step ${row.n} of this ${row.type} object`, `Paso ${row.n} de este objeto ${row.type}`) : t(`Step ${row.n} of the initialization of class ${row.type}`, `Paso ${row.n} de la inicialización de la clase ${row.type}`);
      g += node('p:' + (from + k + 1), row.text, `${of}: ${t(en, es)}. ${row.text}`, `<rect x="${r.x + 4}" y="${y}" width="${r.w - 8}" height="${pitch - 2}" rx="4" fill="${now ? C.amber : C.white}"/>` + badge(r.x + 13, y + 7.5, row.n, color, C.white) + (whose ? text(r.x + 23, y + 11, cut(row.type, 7), 9, C.blue, `font-weight="700" ${MONO}`) : '') + text(r.x + 23 + whose, y + 11, whose && row.kind === 'default' ? t('defaults', 'por defecto') : t(en, es), 8.6, C.muted) + text(r.x + (whose ? 123 : 105), y + 11, cut(row.text, whose ? 21 : 24), 9.8, C.ink, MONO));
    });
    return g;
  };

  // The call or the use of a member a panel talks about: the one of the line that has just run, the last one that ran, or the first one of the program. In a program that does not compile, the one of the error.
  function about(list, c) {
    const steps = c.trace.kind === 'runs' ? c.trace.steps.slice(0, c.i + 1).reverse() : c.trace.errors;
    for (const s of steps) {
      const here = list.filter((x) => x.line === s.line);
      // Of a line with several calls, the one whose frame is open.
      const open = s.call && s.stack.at(-1).method;
      if (here.length) return (open && here.find((x) => (x.of || x.text || '').replace(/\(.*$/, '').replace(/^.*\./, '') === open)) || here[0];
    }
    return list[0];
  }

  /* What stopped the compiler. A panel says a reason of its own only when the message of javac is the
     one that has it; for any other error it says the line, and the console has the message. */
  const errorOf = (trace) => (trace.errors || [])[0];
  const about1 = (error) => error.message.replace(/\b(?:[a-z_]\w*\.)+(?=[A-Z])/g, '');
  const stopped = (error, t) => t(`line ${error.line} does not compile: the console says why`, `la línea ${error.line} no compila: la consola dice por qué`);
  // The variable that the compiler did not find, or null when the error is another one.
  const missing = (error) => (/^compiler\.err\.cant\.resolve/.test(error.code) && (/symbol:\s+variable (\w+)/.exec(error.message) || [])[1]) || null;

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

  // The object a name led to, looked for from this step back: its class, or null when it is not known yet.
  function classOf(c, name) {
    if (c.trace.kind !== 'runs') return null;
    for (let k = c.i; k >= 0; k--) {
      const s = c.trace.steps[k];
      for (const f of [...s.stack].reverse()) {
        const v = f.vars.find((x) => x[0] === name), o = v && isRef(v[2]) && s.heap.find((x) => '@' + x.id === v[2]);
        if (o) return o.type;
      }
    }
    return null;
  }
  /* What an expression that names something held in step k: a variable, a static field or a field of
     what one of them leads to. known is false when the recording has no box for it. */
  function heldBy(c, expr) {
    if (c.trace.kind !== 'runs' || !/^\w+(\.\w+)*$/.test(expr)) return { known: false };
    const [first, ...rest] = expr.split('.');
    for (let k = c.i; k >= 0; k--) {
      const s = c.trace.steps[k], frame = [...s.stack].reverse().find((f) => f.vars.some((v) => v[0] === first)), field = s.statics.find((x) => x[1] === first), own = frame ? null : s.stack.length && s.stack.at(-1).vars.find((v) => v[0] === 'this');
      let value = frame ? frame.vars.find((v) => v[0] === first)[2] : field ? field[3] : undefined, path = rest;
      if (value === undefined && own) ((value = own[2]), (path = [first, ...rest]));
      for (const name of path) {
        const o = isRef(value) && s.heap.find((x) => '@' + x.id === value), f = o && o.fields && o.fields.find((x) => x[0] === name);
        value = f ? f[2] : undefined;
      }
      if (value === undefined) continue;
      const o = isRef(value) && s.heap.find((x) => '@' + x.id === value);
      return { known: true, cls: o ? o.type : null, nil: value === 'null' };
    }
    return { known: false };
  }
  // A line of a panel about types: it says how the question of the lesson ended.
  const verdict = (r, C, str, color, foot = 22) => `<rect x="${r.x + 6}" y="${r.y + r.h - foot + 1}" width="${r.w - 12}" height="17" rx="5" fill="${C.white}" stroke="${color}"/>` + text(r.x + r.w / 2, r.y + r.h - foot + 13, cut(str, 48), 9.6, color, 'text-anchor="middle" font-weight="650"');
  const pill = (x, y, str, fill, ink, size = 7.6) => `<rect x="${x}" y="${y}" width="${(str.length * size * 0.6 + 7).toFixed(1)}" height="12" rx="6" fill="${fill}"/>` + text(x + 3.5, y + 9, str, size, ink, `font-weight="650" ${MONO}`);

  /* Two questions about one use of a member: what the declared type offers, which is what the
     compiler looks at, and which body runs, which the class of the object says. */
  PANEL.dispatch = (c) => {
    const { trace, env, r, node } = c, { C, t } = env;
    // A field that no other class of the chain hides asks nothing: it is left out.
    const list = (trace.sends || []).filter((x) => x.kind !== 'field' || Object.values(x.runs).some((ch) => ch.filter((k) => k[1]).length > 1));
    const a = about(list, c);
    if (!a) return node('p:none', t('No call', 'Ninguna llamada'), t('This program asks nothing through a reference.', 'Este programa no pide nada a través de una referencia.'), '');
    const y0 = r.y + (r.whole ? 8 : 18), missing = a.kind === 'missing', color = missing ? C.red : C.blue;
    const has = missing ? t(`${a.type} has no ${a.of}`, `${a.type} no tiene ${a.of}`) : t(`${a.of}: there is one in ${a.owner}`, `${a.of}: hay uno en ${a.owner}`);
    let g = node('p:call', a.text, t(`While compiling, only the declared type counts: ${a.on} is ${a.type}. `, `Al compilar cuenta solo el tipo declarado: ${a.on} es ${a.type}. `) + has + '.', `<rect x="${r.x + 6}" y="${y0}" width="${r.w - 12}" height="33" rx="5" fill="${C.white}" stroke="${color}" stroke-width="${missing ? 2 : 1.2}"/>` + text(r.x + 12, y0 + 13, cut(a.text, 22), 10.5, C.ink, `font-weight="700" ${MONO}`) + text(r.x + r.w - 12, y0 + 13, cut(`${a.on}: ${a.type}`, 18), 9.6, C.blue, `text-anchor="end" font-weight="700" ${MONO}`) + text(r.x + 12, y0 + 27, `${missing ? '✗' : '✓'} ${t('compiling', 'al compilar')}: ${has}`, 9.2, missing ? C.red : C.muted));
    if (missing) {
      const where = Object.entries(a.in).map(([k, line]) => t(`${k} has it, in line ${line}`, `${k} lo tiene, en la línea ${line}`)).join(', ');
      return g + node('p:result', where, where, text(r.x + r.w / 2, y0 + 62, where, 10, C.muted, 'text-anchor="middle"') + text(r.x + r.w / 2, y0 + 78, t('the compiler does not look there', 'el compilador no mira ahí'), 10, C.muted, 'text-anchor="middle"')) + verdict(r, C, t(`the type ${a.type} does not offer ${a.of}`, `el tipo ${a.type} no ofrece ${a.of}`), C.red);
    }
    const cls = classOf(c, a.on), chain = cls && a.runs[cls], y1 = y0 + 40;
    if (!chain) return g + node('p:object', t('The object', 'El objeto'), t('There is no object to ask yet.', 'Todavía no hay un objeto al que preguntarle.'), text(r.x + r.w / 2, y1 + 32, t('the object is not here yet', 'el objeto todavía no está'), 10.2, C.muted, 'text-anchor="middle"'));
    const byObject = a.kind === 'instance';
    let at = byObject ? chain.findIndex((k) => k[3]) : chain.findIndex((k) => k[0] === a.owner && k[1]);
    if (at < 0) at = 0;
    const n = chain.length, gap = 14, bw = Math.min(92, (r.w - 12 - (n - 1) * gap) / n), x0 = r.x + (r.w - n * bw - (n - 1) * gap) / 2, top = y1 + 14, h = 33;
    g += text(r.x + 10, y1 + 8, byObject ? t(`running: the object is a ${cls}, and the search starts there`, `al correr: el objeto es un ${cls}, y se busca desde ahí`) : t(`running: the object is a ${cls}, and nobody asks it`, `al correr: el objeto es un ${cls}, y nadie le pregunta`), 9.2, C.muted);
    chain.forEach((k, m) => {
      const x = x0 + m * (bw + gap), win = m === at, passed = byObject && m < at, other = k[1] && !k[3];
      const says = win ? t('This is the one that runs.', 'Es el que corre.') : other ? t(`It has ${k[1]}, which is another signature.`, `Tiene ${k[1]}, que es otra firma.`) : k[1] ? t('It has one, and it is not the one that runs.', 'Tiene uno, y no es el que corre.') : t('It does not write one.', 'No escribe uno propio.');
      const what = k[1] || (passed ? t('none', 'ninguno') : '');
      g += node('p:' + k[0], k[0], `${k[0]}. ${says}`, `<rect x="${x}" y="${top}" width="${bw}" height="${h}" rx="5" fill="${win ? C.amber : C.white}" stroke="${win ? C.orange : C.line}" stroke-width="${win ? 2 : 1}"/>` + text(x + bw / 2, top + 13, cut(k[0], Math.floor((bw - 6) / 6)), 10, win ? C.ink : C.muted, `text-anchor="middle" font-weight="700" ${MONO}`) + text(x + bw / 2, top + 26, cut(what, Math.floor((bw - 4) / 4.9)), 8, other ? C.red : win ? C.ink : C.muted, `text-anchor="middle" ${MONO}`));
      if (m) g += `<path d="M${x - gap + 1} ${top + h / 2}H${x - 3}" stroke="${byObject && m <= at ? C.orange : C.line}" stroke-width="1.6" marker-end="url(#arrow-${(byObject && m <= at ? C.orange : C.line).slice(1)})"/>`;
    });
    const won = chain[at], line = won[2] ? t(`line ${won[2]}`, `línea ${won[2]}`) : t('in the JDK', 'del JDK');
    const end = byObject ? t(`${won[0]}'s version runs, ${line}`, `corre el de ${won[0]}, ${line}`) : { static: t(`static: ${a.type} decides, not the object`, `static: decide ${a.type}, no el objeto`), private: t(`private: only ${a.owner} knows it`, `private: solo ${a.owner} lo conoce`), field: t(`a field: ${a.type} decides, not the object`, `un campo: decide ${a.type}, no el objeto`), super: t(`super: ${a.owner}'s, whatever the object is`, `super: el de ${a.owner}, sea lo que sea el objeto`) }[a.kind];
    return g + node('p:result', end, end, verdict(r, C, end, byObject ? C.orange : C.blue));
  };

  // The rules of overriding: the method of the superclass, the one of the subclass, and the four things they are compared by.
  PANEL.override = (c) => {
    const { trace, env, r, node } = c, { C, t } = env, list = trace.overrides || [];
    const o = list.find((x) => (trace.errors || []).some((e) => e.line === x.line)) || list[0];
    if (!o) return node('p:none', t('Nothing to compare', 'Nada que comparar'), t('No method here has the name of one above it.', 'Ningún método tiene acá el nombre de uno de arriba.'), '');
    const y0 = r.y + (r.whole ? 12 : 19), pitch = Math.min(26, (r.y + r.h - y0 - 15 - 24) / 4), h = pitch - 3, X = [r.x + 66, r.x + 146], W = 76;
    let g = text(X[0] + W / 2, y0 + 7, o.parent, 9.6, C.muted, `text-anchor="middle" font-weight="700" ${MONO}`) + text(X[1] + W / 2, y0 + 7, o.class, 9.6, C.ink, `text-anchor="middle" font-weight="700" ${MONO}`);
    const names = { signature: ['signature', 'firma'], returns: ['returns', 'devuelve'], access: ['access', 'acceso'], throws: ['throws', 'throws'] };
    const rule = {
      signature: ['The same name and the same parameters. If not, it is another method.', 'El mismo nombre y los mismos parámetros. Si no, es otro método.'],
      returns: ['The same type, or a subtype of it.', 'El mismo tipo, o un subtipo.'],
      access: ['The same access or a wider one, never a narrower one.', 'El mismo acceso o uno más amplio, nunca uno más estrecho.'],
      throws: ['No checked exception that the method above does not declare.', 'Ninguna excepción verificada que el de arriba no anuncie.'],
    };
    const same = o.checks[0][3];
    o.checks.forEach(([what, up, down, ok], k) => {
      const y = y0 + 13 + k * pitch, off = !same && k > 0, say = (v) => (v === '' ? t('nothing', 'nada') : v === 'package' ? t('no modifier', 'sin modificador') : v);
      const cell = (x, v, on) => `<rect x="${x}" y="${y}" width="${W}" height="${h}" rx="4" fill="${on ? C.amber : C.white}" stroke="${on ? C.orange : C.line}"/>` + text(x + W / 2, y + h / 2 + 3.2, cut(say(v), 15), v === 'package' || v === '' ? 8.4 : 9, off ? C.muted : C.ink, `text-anchor="middle" ${v === 'package' || v === '' ? '' : MONO}`);
      g += node('p:' + what, t(...names[what]), t(...rule[what]), text(r.x + 10, y + h / 2 + 3.2, t(...names[what]), 9.4, C.blue, 'font-weight="650"') + cell(X[0], up, false) + cell(X[1], down, up !== down) + text(r.x + r.w - 17, y + h / 2 + 4, off ? '·' : ok ? '✓' : '✗', 12, off ? C.muted : ok ? C.green : C.red, 'text-anchor="middle" font-weight="700"'));
    });
    const bad = o.checks.find((x) => !x[3]), end = !bad ? t(`it overrides ${o.parent}'s`, `sobrescribe al de ${o.parent}`) : bad[0] === 'signature' ? (o.marked ? t('@Override, and there is nothing above to override', '@Override, y arriba no hay nada que sobrescribir') : t('another method: it is overloaded', 'es otro método: queda sobrecargado')) : { returns: t('the type it returns does not fit', 'el tipo que devuelve no sirve'), access: t('narrower access: it does not compile', 'acceso más estrecho: no compila'), throws: t('a new checked exception: it does not compile', 'una excepción verificada nueva: no compila') }[bad[0]];
    return g + node('p:result', end, end, verdict(r, C, end, bad ? C.red : C.green));
  };

  // What the methods of the program were asked by the JDK, and what each one answered, in order.
  PANEL.told = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, y0 = r.y + (r.whole ? 12 : 20);
    // The most rows the drawing will need, so that a row keeps its place in every step.
    const pitch = Math.min(17, (r.y + r.h - y0 - 2) / Math.max(1, trace.steps.flatMap((p) => (p.told || []).filter((x) => x.jdk)).length));
    const named = (v) => {
      if (!isRef(v)) return v;
      const f = trace.steps[i].stack[0], found = f && f.vars.find((x) => x[2] === v), o = s.heap.find((x) => '@' + x.id === v);
      return found ? found[0] : o ? o.type : v;
    };
    const rows = trace.steps.slice(0, i + 1).flatMap((p, k) => (p.told || []).filter((x) => x.jdk).map((x) => ({ text: `${named(x.on)}.${x.method}(${x.with.map(named).join(', ')})`, value: named(x.value), k })));
    // The one that is running has not answered yet.
    const top = s.stack.at(-1), self = s.stack.length > 1 && top.vars.find((v) => v[0] === 'this');
    if (self && ['equals', 'hashCode', 'toString'].includes(top.method)) rows.push({ text: `${named(self[2])}.${top.method}(${top.vars.filter((v) => v[0] === 'o').map((v) => named(v[2])).join(', ')})`, value: '…', k: i });
    if (!rows.length) return node('p:none', t('No question yet', 'Ninguna pregunta'), t('The JDK has called no method that this program writes.', 'El JDK no llamó a ningún método que escriba este programa.'), text(r.x + r.w / 2, y0 + 24, t('no method of this program was asked', 'no le preguntó a ningún método del programa'), 10, C.muted, 'text-anchor="middle"'));
    return rows
      .map((x, k) => {
        const y = y0 + k * pitch, now = x.k === i;
        return node('p:' + (k + 1), x.text, x.value === '…' ? t(`The JDK called ${x.text}, and it is running.`, `El JDK llamó a ${x.text}, y está corriendo.`) : t(`The JDK called ${x.text}, and it answered ${x.value}.`, `El JDK llamó a ${x.text}, y contestó ${x.value}.`), `<rect x="${r.x + 5}" y="${y}" width="${r.w - 10}" height="${pitch - 2}" rx="4" fill="${now ? C.amber : C.white}" stroke="${now ? C.orange : C.line}"/>` + text(r.x + 11, y + pitch / 2 + 2.5, cut(x.text, 22), 9.8, C.ink, MONO) + text(r.x + r.w - 11, y + pitch / 2 + 2.5, cut(`→ ${x.value}`, 18), 9.8, now ? C.orange : C.green, `text-anchor="end" font-weight="700" ${MONO}`));
      })
      .join('');
  };

  // How deep each type is under the ones it extends, and every type above one.
  const typeOf = (trace, name) => (trace.types || []).find((x) => x.name === name);
  const depthOf = (trace, x) => (x.up.length ? 1 + Math.max(...x.up.map((u) => depthOf(trace, typeOf(trace, u)))) : 0);
  const aboveOf = (trace, name) => (typeOf(trace, name) ? [name, ...typeOf(trace, name).up.flatMap((u) => aboveOf(trace, u))] : [name]);
  /* What a class receives twice: default methods with one signature from two interfaces, when neither
     extends the other, the class writes none and no superclass has it. */
  function clashOf(trace, x) {
    if (x.kind === 'interface') return [];
    const all = [...new Set(aboveOf(trace, x.name))].map((n) => typeOf(trace, n)), from = new Map();
    for (const u of all) for (const [of, how] of u.has) if (how === 'default') from.set(of, [...(from.get(of) || []), u.name]);
    return [...from].filter(([of, owners]) => owners.filter((o) => !owners.some((p) => p !== o && aboveOf(trace, p).includes(o))).length > 1 && !all.some((u) => u.kind !== 'interface' && u.has.some((m) => m[0] === of))).map(([of]) => of);
  }
  /* The tree of types: a box for each class and interface of the program, under what it extends or
     implements, with what it provides (●) and what it leaves pending (○). A sealed type has a bar
     under it, with a door for each subtype it permits. */
  PANEL.tree = (c) => {
    const { trace, s, env, r, node } = c, { C, t } = env, list = trace.types || [];
    const alive = new Set(s ? s.heap.filter((o) => !o.gone).map((o) => o.type) : []);
    // The method that has just run or, when a call is open, the one it went into.
    const ends = list.map((x, k) => (list[k + 1] ? list[k + 1].line - 1 : trace.source.length)), at = s ? (s.call ? s.stack.at(-1).line : s.line) : 0;
    const rows = (x) => [
      ...x.has.map(([of, how, line]) => ({ id: `${x.name}.${of}`, line, sign: how === 'abstract' ? '○' : '●', text: (['static', 'private', 'default'].includes(how) ? how + ' ' : '') + of, color: how === 'abstract' ? C.orange : how === 'default' || how === 'static' ? C.blue : C.green, how })),
      ...(['interface', 'abstract'].includes(x.kind) ? [] : x.pending.map((of) => ({ id: `${x.name}.${of}`, sign: '✗', text: of, color: C.red, how: 'pending' }))),
      ...clashOf(trace, x).map((of) => ({ id: `${x.name}.${of}`, sign: '✗', text: `${of} ×2`, color: C.red, how: 'clash' })),
    ];
    const barred = (x) => x.up.map((u) => typeOf(trace, u)).some((u) => (u.door === 'sealed' && !u.permits.includes(x.name)) || u.door === 'final'), silent = (x) => x.door === 'open' && x.up.some((u) => typeOf(trace, u).door === 'sealed');
    const tag = (x) => [x.door === 'open' || x.kind === 'record' ? '' : x.door, x.kind === 'class' ? '' : x.kind].filter(Boolean).join(' ') || (silent(x) && !barred(x) ? t('says nothing', 'no dice nada') : '');
    const levels = [];
    for (const x of list) (levels[depthOf(trace, x)] ||= []).push(x);
    // Under a parent go its own children: each level keeps the order of the one above.
    levels.forEach((l, k) => k && l.sort((a, b) => levels[k - 1].indexOf(typeOf(trace, a.up[0])) - levels[k - 1].indexOf(typeOf(trace, b.up[0]))));
    const box = new Map(), tall = (x) => 16 + (tag(x) ? 9 : 0) + rows(x).length * 11 + (rows(x).length ? 3 : 1);
    let y = r.y + (r.whole ? 10 : 18);
    const used = levels.reduce((n, l) => n + Math.max(...l.map(tall)), 0), gap = levels.length < 2 ? 21 : Math.max(13, Math.min(21, (r.y + r.h - 3 - y - used) / (levels.length - 1)));
    for (const l of levels) {
      const w = Math.min(118, (r.w - 12 - (l.length - 1) * 7) / l.length), x0 = r.x + (r.w - l.length * w - (l.length - 1) * 7) / 2;
      // In the live viewer each one goes under its parent, as far as there is room: a program can have a child of only one of several.
      const mid = (x) => box.get(x.up[0]).x + box.get(x.up[0]).w / 2, like = (x) => l.filter((o) => o.up[0] === x.up[0]);
      const at = l.map((x, k) => (loose && x.up.length ? mid(x) - w / 2 + (like(x).indexOf(x) - (like(x).length - 1) / 2) * (w + 7) : x0 + k * (w + 7)));
      at.forEach((v, k) => (at[k] = Math.max(v, k ? at[k - 1] + w + 7 : r.x + 6)));
      for (let k = at.length - 1; k >= 0; k--) at[k] = Math.min(at[k], (k + 1 < at.length ? at[k + 1] - 7 : r.x + r.w - 6) - w);
      l.forEach((x, k) => box.set(x.name, { x: at[k], y, w, h: tall(x) }));
      y += Math.max(...l.map(tall)) + gap;
    }
    let g = '';
    for (const x of list) {
      const b = box.get(x.name), kids = list.filter((k) => k.up.includes(x.name));
      if (x.door === 'sealed' && kids.length) {
        const from = Math.min(b.x, ...kids.map((k) => box.get(k.name).x + 6)), to = Math.max(b.x + b.w, ...kids.map((k) => box.get(k.name).x + box.get(k.name).w - 6));
        g += `<path d="M${from} ${b.y + b.h + 9}H${to}" stroke="${C.blue}" stroke-width="3.4" stroke-linecap="round"/>`;
      }
      for (const k of kids) {
        const p = box.get(k.name), kx = p.x + p.w / 2, px = Math.min(Math.max(kx, b.x + 8), b.x + b.w - 8), bottom = b.y + b.h, shut = x.door === 'final' || (x.door === 'sealed' && !x.permits.includes(k.name));
        const same = x.up.length || kids.length > 1 || k.up.length > 1 ? px : b.x + b.w / 2;
        if (shut) g += `<path d="M${kx} ${p.y - 1}V${x.door === 'final' ? bottom + 9 : bottom + 13}" stroke="${C.red}" stroke-width="1.8" stroke-dasharray="4 3"/>` + text(kx + 9, p.y - 2, '✗', 12, C.red, 'text-anchor="middle" font-weight="700"');
        else g += `<path d="M${kx} ${p.y - 1}V${bottom + 9}L${same} ${bottom + 2}" fill="none" stroke="${C.muted}" stroke-width="1.5" marker-end="url(#arrow-${C.muted.slice(1)})"/>` + (x.door === 'sealed' ? `<circle cx="${kx}" cy="${bottom + 9}" r="4" fill="${C.white}" stroke="${C.blue}" stroke-width="1.6"/>` : '');
      }
    }
    const doors = { final: t(' final: nothing can extend it.', ' final: nada lo puede extender.'), sealed: t(' sealed: only the types it permits can extend it.', ' sealed: solo lo pueden extender los tipos que permite.'), 'non-sealed': t(' non-sealed: anyone can extend it again.', ' non-sealed: otra vez lo puede extender cualquiera.'), open: '' };
    const kinds = { class: t('A class.', 'Una clase.'), abstract: t('An abstract class: it cannot have objects of its own.', 'Una clase abstracta: no puede tener objetos propios.'), interface: t('An interface.', 'Una interfaz.'), record: t('A record.', 'Un record.'), enum: t('An enum.', 'Un enum.') };
    const what = { abstract: t('left pending: whoever wants to have objects writes it', 'queda pendiente: lo escribe quien quiera tener objetos'), body: t('provided, with its body', 'aportado, con su cuerpo'), default: t('provided by the interface, with its body', 'aportado por la interfaz, con su cuerpo'), static: t('of the type itself: it is not inherited from an interface', 'del tipo mismo: de una interfaz no se hereda'), private: t('only for the type that writes it', 'solo para el tipo que lo escribe'), pending: t('pending, and this class is not abstract', 'pendiente, y esta clase no es abstracta'), clash: t('received twice, and nobody chooses', 'recibido dos veces, y nadie elige') };
    list.forEach((x, k) => {
      const b = box.get(x.name), bad = barred(x) || silent(x), on = alive.has(x.name), color = bad ? C.red : on ? C.green : C.blue, label = tag(x);
      g += node('p:' + x.name, x.name, `${x.name}. ${kinds[x.kind]}${doors[x.door]}${on ? t(' There is an object of it on the heap.', ' Hay un objeto suyo en el montón.') : ''}`, `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="5" fill="${C.white}" stroke="${color}" stroke-width="${x.door === 'open' ? 1.2 : 2.2}"${x.kind === 'interface' || x.kind === 'abstract' ? ' stroke-dasharray="5 3"' : ''}/><path d="M${b.x + 5} ${b.y}h${b.w - 10}a5 5 0 0 1 5 5v9h-${b.w}v-9a5 5 0 0 1 5-5z" fill="${color}"/>` + text(b.x + b.w / 2, b.y + 11, cut(x.name, Math.floor((b.w - 6) / 5.9)), 9.8, C.white, `text-anchor="middle" font-weight="700" ${MONO}`) + (label ? text(b.x + b.w / 2, b.y + 22.5, label, 8, bad ? C.red : C.muted, 'text-anchor="middle"') : ''));
      rows(x).forEach((m, n) => {
        const ry = b.y + 16 + (label ? 9 : 0) + n * 11, last = x.has.filter((h) => h[2] <= at).at(-1), runs = m.line && at >= x.line && at <= ends[k] && last && last[2] === m.line;
        g += node('p:' + m.id, m.text, `${m.id}: ${what[m.how]}.`, `<rect x="${b.x + 2}" y="${ry}" width="${b.w - 4}" height="10.5" rx="3" fill="${runs ? C.amber : C.white}"/>` + text(b.x + 6, ry + 8.4, m.sign, 8.4, m.color, 'font-weight="700"') + text(b.x + 16, ry + 8.4, cut(m.text, Math.floor((b.w - 19) / 5.05)), 8.4, m.color === C.red ? C.red : C.ink, MONO));
      });
    });
    return g;
  };

  // The name of a type with no arguments, which is all there is of it while running.
  const bare = (name) => name.replace(/<.*>/, '');
  // The types a class has above it: the ones the recorder asked for, with the ones of the JDK, or the ones of the program.
  const labelsOf = (trace, cls) => new Set(['Object', ...((trace.above || {})[cls] || aboveOf(trace, cls))]);
  // Whether step k ended in the exception of a cast: nothing caught it, it is on its way, or the next step finds it in the variable of a catch.
  const badCast = (trace, k) => {
    const x = trace.steps[k], next = trace.steps[k + 1], bad = (o) => o.type === 'ClassCastException';
    return !!((x.exception && /ClassCastException$/.test(x.exception.type)) || x.heap.some((o) => o.id === x.flying && bad(o)) || (next && next.heap.some((o) => bad(o) && !x.heap.some((y) => y.id === o.id))));
  };
  /* The last time the program went into some lines, up to step i: the step where it did, how many
     frames there were, and the steps that ran in that frame until it was out of them. A method that
     is called again, or a loop, goes into them another time, with nothing of the one before. */
  function lastRun(trace, i, from, to) {
    const frames = [0], inside = new Map();
    let run = null, opened = 0;
    for (let k = 1; k < trace.steps.length && (k <= i || (run && !run.over)); k++) {
      const x = trace.steps[k], depth = trace.steps[k - 1].stack.length, frame = frames[depth - 1], here = x.line >= from && x.line <= to;
      if (k <= i && here && !inside.get(frame)) run = { from: k, frame, depth, own: [], over: false };
      if (run && !run.over && frame === run.frame) here ? run.own.push(k) : (run.over = true);
      inside.set(frame, here);
      if (run && x.stack.length < run.depth) run.over = true;
      for (let d = depth; d < x.stack.length; d++) frames[d] = ++opened;
    }
    return run;
  }
  // The labels an object accepts: the types it has above it. A cast or an instanceof asks for one of them.
  PANEL.cast = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, a = about(trace.tests || [], c);
    if (!a) return node('p:none', t('No question', 'Ninguna pregunta'), t('This program has no cast and no instanceof.', 'Este programa no tiene ningún cast ni ningún instanceof.'), '');
    const types = [...(trace.types || [])].filter((x) => x.kind !== 'interface' || x.name === a.from || x.name === a.to).sort((x, y) => depthOf(trace, x) - depthOf(trace, y)).map((x) => x.name);
    // What the object has above it: the recorder asked for it, and the arguments of a type are gone by then.
    const held = heldBy(c, a.on), cls = held.cls || null, error = errorOf(trace), fits = cls ? labelsOf(trace, cls) : null;
    const jdk = [...(cls && !types.includes(cls) ? [cls] : []), ...(cls && a.from !== a.to && !/^(\w|\?)$/.test(a.from) ? [a.from] : [])].filter((x) => !types.includes(x) && x !== 'Object' && x !== a.to), list = ['Object', ...types, ...(a.to === 'Object' || types.includes(a.to) ? [] : [a.to]), ...jdk.filter((x, k) => jdk.indexOf(x) === k)];
    // How it ended comes from the recording: the line threw, or it went on.
    const ranAt = s ? trace.steps.findLastIndex((x, k) => k > 0 && k <= i && x.line === a.line && !x.call) : -1, done = ranAt > 0, threw = done && badCast(trace, ranAt);
    const y0 = r.y + (r.whole ? 10 : 18), pitch = Math.min(22, (r.y + r.h - y0 - 14 - 24) / list.length), h = pitch - 3;
    let g = text(r.x + 10, y0 + 8, cls ? t(`the object is a ${cls}: these labels fit`, `el objeto es un ${cls}: le quedan estas etiquetas`) : held.nil ? t(`${a.on} is null: there is no object`, `${a.on} es null: no hay ningún objeto`) : done ? t('the drawing has no box for its object', 'el dibujo no tiene una caja para su objeto') : t('no object yet: only the declared types', 'todavía sin objeto: solo los tipos declarados'), 9.2, C.muted);
    list.forEach((name, k) => {
      const y = y0 + 14 + k * pitch, asked = name === a.to, declared = name === a.from, ok = fits && fits.has(bare(name)), px = r.x + Math.max(66, 13 + name.length * 6 + 5);
      let body = `<rect x="${r.x + 6}" y="${y}" width="${r.w - 12}" height="${h}" rx="4" fill="${ok ? C.mint : C.white}" stroke="${asked ? C.orange : C.line}" stroke-width="${asked ? 2 : 1}"/>` + text(r.x + 13, y + h / 2 + 3.4, name, 10, fits && !ok ? C.muted : C.ink, `font-weight="650" ${MONO}`) + text(r.x + r.w - 17, y + h / 2 + 4, fits ? (ok ? '✓' : '✗') : '·', 11.5, !fits ? C.muted : ok ? C.green : C.red, 'text-anchor="middle" font-weight="700"');
      if (declared) body += pill(px, y + h / 2 - 6, cut(a.on, 14), C.blue, C.white);
      if (asked) body += pill(px + (declared ? 44 : 0), y + h / 2 - 6, cut(a.kind === 'cast' ? `(${name})` : `instanceof ${name}`, Math.min(22, Math.floor((r.x + r.w - 32 - px - (declared ? 44 : 0)) / 4.6))), C.orange, C.white);
      g += node('p:' + name, name, (fits ? (ok ? t(`A ${cls} is also a ${bare(name)}.`, `Un ${cls} también es un ${bare(name)}.`) : t(`A ${cls} is not a ${bare(name)}.`, `Un ${cls} no es un ${bare(name)}.`)) : name + '.') + (declared ? t(` It is the declared type of ${a.on}.`, ` Es el tipo declarado de ${a.on}.`) : '') + (asked ? t(` It is the one ${a.text} asks for.`, ` Es el que pide ${a.text}.`) : ''), body);
    });
    const never = !!error && error.line === a.line && about1(error).includes(`${a.from} cannot be converted to ${a.to}`), born = a.name && s && s.stack.some((f) => f.vars.some((v) => v[0] === a.name));
    const ok = a.kind === 'cast' ? !threw : fits ? fits.has(bare(a.to)) : !!born, sure = a.kind === 'cast' || !!fits || held.nil || !!a.name;
    const end = never ? t(`no ${a.from} can be a ${a.to}: it does not compile`, `ningún ${a.from} puede ser un ${a.to}: no compila`) : error && a.name && missing(error) === a.name ? t(`${a.name} exists only where the test gave true`, `${a.name} existe solo donde la condición dio true`) : error ? stopped(error, t) : !done ? t(`line ${a.line} has not asked yet`, `la línea ${a.line} todavía no preguntó`) : a.kind === 'cast' ? (threw ? (cls ? t(`a ${cls} is not a ${a.to}: exception`, `un ${cls} no es un ${a.to}: excepción`) : t(`it is not a ${a.to}: exception`, `no es un ${a.to}: excepción`)) : held.nil ? t('null goes through any cast', 'null pasa por cualquier cast') : t(`the same object, with the label ${a.to}`, `el mismo objeto, con la etiqueta ${a.to}`)) : !sure ? t(`line ${a.line} has asked`, `la línea ${a.line} ya preguntó`) : ok ? t(`true${a.name ? `: ${a.name} gets the arrow, labeled ${a.to}` : ''}`, `true${a.name ? `: ${a.name} recibe la flecha, como ${a.to}` : ''}`) : a.name ? t('false: no variable is born', 'false: no nace ninguna variable') : t('false', 'false');
    return g + node('p:result', end, end, verdict(r, C, end, error || (done && sure && !ok) ? C.red : done && sure ? C.green : C.muted));
  };

  // The switch with patterns as a funnel: the object goes down case by case, and the first one it fits takes it.
  PANEL.funnel = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, all = trace.funnels || [], error = errorOf(trace), within = (x, l) => l >= x.line && l <= x.to;
    // The switch of the error or, when the program runs, the last one it went into.
    const reached = s ? trace.steps.slice(1, i + 1).map((x) => all.find((x2) => within(x2, x.line))).filter(Boolean).at(-1) : error && all.find((x) => within(x, error.line)), f = reached || all[0];
    if (!f) return node('p:none', t('No switch with patterns', 'Ningún switch con patrones'), t('This program has no switch with patterns.', 'Este programa no tiene ningún switch con patrones.'), '');
    const y0 = r.y + (r.whole ? 10 : 18), n = f.cases.length, pitch = Math.min(38, (r.y + r.h - y0 - 24 - 24) / n), h = Math.min(26, pitch - 5), inside = ([a, b], l) => l >= a && l <= b;
    // Another call of its method, that has not got to the switch yet, has nothing of the one before.
    const went = s ? lastRun(trace, i, f.line, f.to) : null, called = (k) => trace.steps[k].stack.filter((x) => x.method === trace.steps[went.from - 1].stack[went.depth - 1].method).length;
    const run = went && !trace.steps.some((_, k) => k > went.from && k <= i && called(k) > called(k - 1)) ? went : null, inFrame = run && (!run.over || run.own.at(-1) > i) && s.stack.length >= run.depth ? s.stack[run.depth - 1].line : 0;
    // The cases the program went into, in order: each one it left for another had a when that gave false.
    const into = (list) => list.map((l) => f.cases.findIndex((k) => inside([k.line, k.to], l))).filter((k) => k >= 0);
    const ranIn = (upTo) => run.own.filter((k) => k <= upTo).map((k) => trace.steps[k].line), seen = run ? into([...ranIn(i), inFrame]) : [];
    // Back at the first line of the switch from a case that is not the one it ends in: its when gave false, and the next one is still to be tried.
    const last = run ? into(ranIn(Infinity)).at(-1) : -1;
    const left = seen.length && seen.at(-1) !== last && inFrame === f.line ? seen.at(-1) : -1, at = left >= 0 || !seen.length ? -1 : seen.at(-1), hit = error ? f.cases.findIndex((k) => error.line >= k.line && error.line <= k.to) : -1, dead = error && /dominated|unconditional/.test(error.code) ? hit : -1, loose = !!error && /not\.exhaustive/.test(error.code) && within(f, error.line), cut2 = s && s.exception && s.line === f.line;
    const on = s ? heldBy(c, f.on) : { known: false }, value = on.cls || (on.nil ? 'null' : '');
    let g = node('p:test', f.on, t(`What goes into the switch: ${f.on}, declared ${f.type}${value ? `, and now ${value === 'null' ? 'null' : 'a ' + value}` : ''}.`, `Lo que entra al switch: ${f.on}, declarada ${f.type}${value ? `, y ahora ${value === 'null' ? 'null' : 'un ' + value}` : ''}.`), `<rect x="${r.x + 6}" y="${y0}" width="${r.w - 12}" height="19" rx="5" fill="${C.white}" stroke="${C.blue}"/>` + text(r.x + 13, y0 + 13, `${f.on}: ${f.type}`, 10, C.blue, `font-weight="700" ${MONO}`) + (value ? text(r.x + r.w - 13, y0 + 13, value === 'null' ? 'null' : t(`a ${value}`, `un ${value}`), 10, C.ink, `text-anchor="end" font-weight="700" ${MONO}`) : ''));
    const top = y0 + 23, side = (k) => 6 + (k * 26) / n;
    g += `<path d="M${r.x + side(0) - 3} ${top - 1}L${r.x + side(n) - 3} ${top + n * pitch}M${r.x + r.w - side(0) + 3} ${top - 1}L${r.x + r.w - side(n) + 3} ${top + n * pitch}" stroke="${C.muted}" stroke-width="2"/>`;
    f.cases.forEach((k, m) => {
      const y = top + m * pitch, x = r.x + side(m) + 2, w = r.w - 2 * side(m) - 4, on = m === at, past = at >= 0 ? m < at : m <= left, bad = m === hit;
      const failed = past && seen.includes(m), label = k.label + (k.when ? ` when ${k.when}` : '');
      const says = m === dead ? t('No object ever gets here: a case above takes them all.', 'Ningún objeto llega hasta acá: un caso de arriba se los queda a todos.') : bad ? t(`Line ${error.line} does not compile.`, `La línea ${error.line} no compila.`) : on ? t('The object fits here, and goes no further.', 'El objeto entra acá, y no sigue.') : failed ? t(`The type fits, but ${k.when} gave false.`, `El tipo coincide, pero ${k.when} dio false.`) : past ? t('The object is not of this type.', 'El objeto no es de este tipo.') : at >= 0 ? t('Nobody looked at this one.', 'A este no lo miró nadie.') : t('Not tried yet.', 'Todavía no se probó.');
      g += node('p:' + k.line, 'case ' + label, `case ${label}. ${says}`, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${on ? C.amber : bad ? C.fail : C.white}" stroke="${on ? C.orange : bad ? C.red : C.line}" stroke-width="${on || bad ? 2 : 1}"${at >= 0 && m > at ? ' stroke-dasharray="4 3"' : ''}/>` + text(x + 8, y + h / 2 + 3.4, cut(label, 29), 9.8, (at >= 0 && m > at) || past ? C.muted : C.ink, `font-weight="${on ? 700 : 500}" ${MONO}`) + text(x + w - 10, y + h / 2 + 4, on ? '✓' : past || bad ? '✗' : '·', 11.5, on ? C.green : past || bad ? C.red : C.muted, 'text-anchor="middle" font-weight="700"'));
    });
    const end = dead >= 0 ? t(`line ${error.line}: nothing would ever reach it`, `línea ${error.line}: nada llegaría nunca hasta ahí`) : loose ? t('an object could fall through: it does not compile', 'un objeto podría pasar de largo: no compila') : error ? stopped(error, t) : cut2 ? (/NullPointerException$/.test(s.exception.type) ? t('null fits none: NullPointerException', 'null no entra en ninguno: NullPointerException') : s.exception.type.replace(/^.*\./, '')) : at >= 0 ? t(`the first that fits: line ${f.cases[at].line}`, `el primero que coincide: línea ${f.cases[at].line}`) : t('the cases are tried from the top down', 'los casos se prueban de arriba hacia abajo');
    return g + node('p:result', end, end, verdict(r, C, end, dead >= 0 || error || cut2 ? C.red : at >= 0 ? C.green : C.muted));
  };

  // Two planes: the types the compiler works with, and what is left of them when the program runs.
  PANEL.planes = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, all = trace.generics || [];
    const seen = (g) => g.what === 'field' || !s || s.stack.some((f) => f.vars.some((v) => v[0] === g.name));
    const rows = all.filter((g) => g.what === 'field' || g.what === 'var').filter(seen).slice(0, 4), max = Math.min(4, all.filter((g) => g.what === 'field' || g.what === 'var').length);
    const ran = s ? new Set(trace.steps.slice(0, i + 1).map((x) => x.line)) : null, casts = all.filter((g) => g.what === 'cast' && ran && ran.has(g.line)), cast = casts.at(-1);
    const h = 17 + max * 12, y1 = r.y + 6, y2 = y1 + h + 7, x = r.x + 6, w = r.w - 12, slant = 7;
    const plane = (y, color, fill) => `<path d="M${x + slant} ${y}H${x + w}L${x + w - slant} ${y + h}H${x}Z" fill="${fill}" stroke="${color}" stroke-width="1.5"/>`;
    let g = node('p:compiling', t('While compiling', 'Al compilar'), t('What the compiler knows: every type with its argument.', 'Lo que sabe el compilador: cada tipo con su argumento.'), plane(y1, C.blue, C.white) + text(x + 14, y1 + 11, t('WHILE COMPILING', 'AL COMPILAR'), 8, C.blue, `letter-spacing="1" font-weight="700" ${MONO}`));
    g += node('p:running', t('While running', 'Al correr'), t('What is left when the program runs: the arguments are gone.', 'Lo que queda cuando el programa corre: los argumentos no están.'), plane(y2, C.green, C.white) + text(x + 14, y2 + 11, t('WHILE RUNNING', 'AL CORRER'), 8, C.green, `letter-spacing="1" font-weight="700" ${MONO}`));
    rows.forEach((v, k) => {
      const a = y1 + 22.5 + k * 12, b = y2 + 22.5 + k * 12, raw = v.what === 'var' && v.type === v.plain, gone = v.type.slice(v.plain.length);
      g += node('p:' + v.name, v.name, raw ? t(`${v.name} is declared ${v.type}, with no argument: a raw type. The compiler checks nothing about what goes in.`, `${v.name} está declarada ${v.type}, sin argumento: un tipo crudo. El compilador no comprueba nada de lo que entra.`) : t(`${v.name} is ${v.type} for the compiler, and ${v.plain} while running.`, `${v.name} es ${v.type} para el compilador, y ${v.plain} al correr.`), text(x + 14, a, cut(v.name, 9), 9.8, C.ink, MONO) + text(x + 84, a, cut(v.type, 24), 9.8, raw ? C.red : C.blue, `font-weight="700" ${MONO}`) + text(x + 10, b, cut(v.name, 9), 9.8, C.ink, MONO) + text(x + 80, b, v.plain, 9.8, C.green, `font-weight="700" ${MONO}`) + (v.what === 'var' && gone ? text(x + 80 + v.plain.length * 5.9 + 3, b, cut(gone, 20), 9.8, C.muted, `opacity="0.45" ${MONO}`) + `<path d="M${x + 80 + v.plain.length * 5.9 + 2} ${b - 3}h${Math.min(20, gone.length) * 5.9 + 3}" stroke="${C.red}" stroke-width="1.3"/>` : ''));
    });
    if (cast) {
      const y = y2 + h + 5, bad = s.exception && s.line === cast.line, color = bad ? C.red : C.orange;
      const label = t(`line ${cast.line}, javac adds: (${cast.to}) ${cast.text}`, `línea ${cast.line}, javac agrega: (${cast.to}) ${cast.text}`);
      g += node('p:cast', label, t(`The field gives an ${cast.plain}. The compiler writes a cast to ${cast.to}, and it is checked while running.`, `El campo da un ${cast.plain}. El compilador escribe un cast a ${cast.to}, que se comprueba al correr.`), `<rect x="${x}" y="${y}" width="${w}" height="16" rx="5" fill="${C.white}" stroke="${color}"/>` + text(x + w / 2, y + 11.5, cut(label, 46), 9, color, 'text-anchor="middle" font-weight="650"'));
    }
    return g;
  };

  // What a variable with one type argument lets through: which boxes it could be pointing at, what can be put in and what comes out.
  PANEL.through = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, all = (trace.generics || []).filter((g) => g.what === 'through');
    const reach = trace.errors ? trace.errors[0].line : Math.max(0, ...trace.steps.slice(0, i + 1).filter((x) => x.stack.length === 1).map((x) => x.line)), a = all.filter((g) => g.line <= reach).at(-1) || all[0];
    if (!a) return '';
    const y0 = r.y + (r.whole ? 10 : 18), plain = a.type.replace(/<.*$/, ''), pitch = Math.min(24, (r.y + r.h - y0 - 33 - 24) / a.rows.length), h = pitch - 2.5, X = [r.x + 118, r.x + 171, r.x + 224];
    let g = node('p:' + a.name, a.type, t(`${a.name} is declared ${a.type}.`, `${a.name} está declarada ${a.type}.`), `<rect x="${r.x + 6}" y="${y0}" width="${r.w - 12}" height="18" rx="5" fill="${C.white}" stroke="${C.blue}"/>` + text(r.x + 13, y0 + 12.5, `${a.type} ${a.name}`, 10.2, C.blue, `font-weight="700" ${MONO}`));
    [t('may be', 'puede ser'), t('goes in', 'entra'), t('comes out', 'sale')].forEach((x, k) => (g += text(X[k], y0 + 28, x, 8.6, C.muted, 'text-anchor="middle" font-weight="650"')));
    a.rows.forEach(([name, may, put], k) => {
      const y = y0 + 32 + k * pitch, mid = y + h / 2 + 3.6, sign = (x, ok) => text(x, mid, ok ? '✓' : '✗', 11, ok ? C.green : C.red, 'text-anchor="middle" font-weight="700"'), out = name === a.out;
      g += node('p:' + name, name, t(`${a.name} ${may ? 'may' : 'cannot'} point at a ${plain}<${name}>. A ${name} ${put ? 'can' : 'cannot'} be put in through it.${out ? ` What comes out is known to be a ${name}.` : ''}`, `${a.name} ${may ? 'puede' : 'no puede'} apuntar a un ${plain}<${name}>. Un ${name} ${put ? 'puede' : 'no puede'} entrar por ella.${out ? ` De lo que sale se sabe que es un ${name}.` : ''}`), `<rect x="${r.x + 6}" y="${y}" width="${r.w - 12}" height="${h}" rx="4" fill="${put || may || out ? C.mint : C.white}" fill-opacity="${put || may || out ? 0.6 : 1}" stroke="${C.line}"/>` + text(r.x + 11, mid, `${plain}<${name}>`, 9.4, C.ink, MONO) + sign(X[0], may) + sign(X[1], put) + (out ? text(X[2], mid, name, 9.4, C.purple, `text-anchor="middle" font-weight="700" ${MONO}`) : ''));
    });
    const into = a.rows.filter((x) => x[2]).map((x) => x[0]).join(', '), end = t(`in: ${into || 'nothing but null'}. Out: ${a.out}`, `entra: ${into || 'nada más que null'}. Sale: ${a.out}`);
    return g + node('p:result', end, end, verdict(r, C, end, C.blue));
  };

  // ---- The panels of exceptions, resources, loggers and functions.

  // The last step, up to one, where something was thrown: -1 when nothing was.
  const thrownAt = (trace, i) => {
    for (let k = i; k >= 0; k--) if (trace.steps[k].thrown) return k;
    return -1;
  };
  const flown = (step) => step.heap.find((o) => o.id === step.flying);
  const endOf = (a) => (a.finally ? a.finally[1] : a.catches.length ? a.catches.at(-1).to : a.body[1]);
  // The try a panel talks about: the smallest one around a line or, when there is none, the first one of the program.
  const tryAt = (list, line) => list.filter((a) => line >= a.line && line <= endOf(a)).sort((a, b) => endOf(a) - a.line - (endOf(b) - b.line))[0] || list[0];

  /* The step where what counts for a try begins: the one before the last time the program went into
     it, or the one that opened the last call of its method, when that one has not got there yet. */
  function sinceOf(trace, i, a) {
    const calls = (k) => trace.steps[k].stack.filter((f) => f.method === a.in).length, run = lastRun(trace, i, a.line, endOf(a));
    let opened = 0;
    for (let k = 1; k <= i; k++) if (calls(k) > calls(k - 1)) opened = k;
    return { from: Math.max(opened, run ? run.from - 1 : 0), run };
  }

  // The way of an exception: the frames it goes through, from the one that threw it, and the one where something waits for it.
  PANEL.unwind = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, y0 = r.y + (r.whole ? 10 : 19), from = thrownAt(trace, i), mid = r.x + r.w / 2;
    if (from < 0) return node('p:none', t('No exception yet', 'Todavía ninguna excepción'), t('No line has thrown anything yet.', 'Ninguna línea tiró nada todavía.'), text(mid, y0 + 34, t('no line has thrown anything yet', 'ninguna línea tiró nada todavía'), 10.2, C.muted, 'text-anchor="middle"'));
    const step = trace.steps[from], path = step.thrown, ex = flown(step), last = path.at(-1), lands = last[2] > 0;
    const gone = s.left !== undefined ? s.left : from === i ? 0 : path.length - 1, here = lands && gone === path.length - 1;
    const a = lands && (trace.tries || []).filter((x) => x.in === last[0]).sort((x, y) => y.line - x.line).find((x) => last[1] >= x.line && last[1] <= endOf(x)), takes = a && a.catches.some((k) => k.line === last[2]), late = a && !takes && a.finally && last[2] >= a.finally[0];
    let g = node('p:exception', ex.type, t(`What travels: an object of class ${ex.type}.`, `Lo que viaja: un objeto de la clase ${ex.type}.`), `<rect x="${r.x + 6}" y="${y0}" width="${r.w - 12}" height="17" rx="5" fill="${C.white}" stroke="${C.red}"/>` + text(r.x + 13, y0 + 12, cut(`${ex.type}${ex.message ? ': ' + ex.message : ''}`, 38), 9.8, C.red, `font-weight="700" ${MONO}`));
    const top = y0 + 21, pitch = Math.min(24, (r.y + r.h - top - 24) / path.length), h = pitch - 3;
    path.forEach(([method, line], k) => {
      const y = top + k * pitch, end = k === path.length - 1, left = k < gone, now = k === gone, ok = now && here;
      const right = left ? t('no catch: it leaves', 'sin catch: se va') : ok ? (takes ? t(`catch in line ${last[2]}`, `catch en la línea ${last[2]}`) : late ? t(`finally first, line ${last[2]}`, `primero el finally, línea ${last[2]}`) : t('closes its resources', 'cierra sus recursos')) : now ? t('is there a catch here?', '¿hay un catch acá?') : '';
      const says = left ? t(`${method} had nothing waiting for it. Its frame is gone, and the line where it was is not finished.`, `${method} no tenía nada que la esperara. Su marco se fue, y la línea en la que estaba no se termina.`) : ok ? t(`${method} has something for it, and its frame stays.`, `${method} tiene algo para ella, y su marco se queda.`) : t(`${method} is in line ${line}.`, `${method} está en la línea ${line}.`);
      g += node('p:' + method, method, says, `<rect x="${r.x + 6}" y="${y}" width="${r.w - 12}" height="${h}" rx="4" fill="${ok ? C.mint : now ? C.amber : C.white}" stroke="${ok ? C.green : now ? C.orange : left ? C.red : C.line}" stroke-width="${now ? 1.8 : 1}"${left ? ' stroke-dasharray="4 3"' : ''}/>` + text(r.x + 13, y + h / 2 + 3.4, cut(method, 11), 10, left ? C.muted : C.ink, `font-weight="650" ${MONO}`) + text(r.x + 84, y + h / 2 + 3.2, t(`line ${line}`, `línea ${line}`), 8.8, C.muted) + text(r.x + r.w - 26, y + h / 2 + 3.2, right, 9, left ? C.red : ok ? C.green : C.ink, 'text-anchor="end"') + text(r.x + r.w - 16, y + h / 2 + 4, left ? '✗' : ok ? '✓' : end && !now ? '·' : '', 11.5, left ? C.red : ok ? C.green : C.muted, 'text-anchor="middle" font-weight="700"'));
    });
    const out = !lands && gone === path.length;
    const end = out ? t('no frame is left: the thread ends', 'no queda ningún marco: el hilo termina') : here ? (takes ? t(`the catch takes it, and the program goes on`, `el catch la toma, y el programa sigue`) : t('it stops for a moment, and then goes on', 'se detiene un momento, y después sigue')) : t('it goes down the stack, frame by frame', 'baja por la pila, marco por marco');
    return g + node('p:result', end, end, verdict(r, C, end, out ? C.red : here ? C.green : C.orange));
  };

  // Who answers for an exception: the classes above it, which say whether it is checked, and what each method does about it.
  PANEL.risks = (c) => {
    const { trace, env, r, node } = c, { C, t } = env, list = trace.risks || [], error = (trace.errors || [])[0], y0 = r.y + (r.whole ? 12 : 20);
    const useless = error && /never\.thrown/.test(error.code) ? (trace.tries || []).flatMap((a) => a.catches).find((k) => k.line === error.line) : undefined;
    // The exception of the panel: the one nobody answers for, the one of the last line that ran and can throw, or the first that is thrown.
    const kinds = new Set(list.map((x) => x.type)), ran = c.s && kinds.size > 1 ? trace.steps.slice(1, c.i + 1).map((x) => list.find((y) => y.line === x.line && y.what === 'throw') || list.find((y) => y.line === x.line)).filter(Boolean).at(-1) : null;
    const first = (error && list.find((x) => x.line === error.line && x.checked && !x.catch && !x.declared)) || ran || list.find((x) => x.what === 'throw') || list[0], chain = (first ? first.chain : useless ? useless.above[0] : ['Throwable']).slice().reverse();
    const free = chain.includes('RuntimeException') || chain.includes('Error'), W = r.w - 12;
    // The classes, from Throwable down to the one that is thrown.
    const gap = 9, bw = (W - gap * (chain.length - 1)) / chain.length;
    let g = '';
    chain.forEach((name, k) => {
      const x = r.x + 6 + k * (bw + gap), end = k === chain.length - 1, frees = name === 'RuntimeException' || name === 'Error', size = Math.min(9.6, (bw - 6) / (name.length * 0.6));
      g += node('p:' + name, name, end ? t(`${name}, the class of the exception.`, `${name}, la clase de la excepción.`) : frees ? t(`Everything under ${name} is unchecked.`, `Todo lo que está debajo de ${name} es no verificado.`) : t(`${name}, above it.`, `${name}, arriba de ella.`), `<rect x="${x}" y="${y0}" width="${bw}" height="20" rx="5" fill="${end ? C.amber : frees ? C.mint : C.white}" stroke="${end ? C.orange : frees ? C.green : C.line}" stroke-width="${end || frees ? 1.8 : 1}"/>` + text(x + bw / 2, y0 + 13.4, name, size.toFixed(1), end || frees ? C.ink : C.muted, `text-anchor="middle" font-weight="650" ${MONO}`));
      if (k) g += `<path d="M${x - 1} ${y0 + 10}H${x - gap + 2}" stroke="${C.muted}" stroke-width="1.4" marker-end="url(#arrow-${C.muted.slice(1)})"/>`;
    });
    const kind = free ? t('unchecked: the compiler asks nobody about it', 'no verificada: el compilador no le pregunta a nadie') : t('checked: somebody has to answer for it', 'verificada: alguien tiene que responder por ella');
    g += node('p:kind', kind, free ? t('Under RuntimeException or Error, an exception is unchecked.', 'Debajo de RuntimeException o de Error, una excepción es no verificada.') : t('It has neither RuntimeException nor Error above it: it is checked.', 'No tiene arriba ni RuntimeException ni Error: es verificada.'), text(r.x + r.w / 2, y0 + 34, kind, 9.8, free ? C.green : C.blue, 'text-anchor="middle" font-weight="650"'));
    const rows = list.filter((x) => x.type === (first && first.type)).slice(0, 3), top = y0 + 41, pitch = Math.min(38, (r.y + r.h - top - 24) / Math.max(1, rows.length)), h = pitch - 4;
    rows.forEach((x, k) => {
      const y = top + k * pitch, ok = x.catch > 0 || x.declared, bad = !ok && !free;
      const cell = (cx, on, label) => `<rect x="${cx}" y="${y + h / 2 - 8}" width="74" height="16" rx="8" fill="${on ? C.mint : C.panel}" stroke="${on ? C.green : C.line}"/>` + text(cx + 37, y + h / 2 + 3.2, label, 8.8, on ? C.ink : C.muted, `text-anchor="middle" ${MONO}`);
      const says = free ? t('Nobody has to say anything.', 'Nadie tiene que decir nada.') : x.catch > 0 ? t(`The catch in line ${x.catch} answers.`, `Responde el catch de la línea ${x.catch}.`) : x.declared ? t('It declares it with throws: whoever calls it has to answer.', 'La declara con throws: tiene que responder quien lo llame.') : t('Neither a catch nor throws.', 'Ni un catch ni throws.');
      g += node('p:' + x.in, `${x.in}, ${t('line', 'línea')} ${x.line}`, `${x.in}, ${t('line', 'línea')} ${x.line}: ${x.text}. ${says}`, `<rect x="${r.x + 6}" y="${y}" width="${W}" height="${h}" rx="5" fill="${C.white}" stroke="${bad ? C.red : C.line}" stroke-width="${bad ? 2 : 1}"/>` + text(r.x + 13, y + h / 2 + 3.4, cut(x.in, 7), 10, C.ink, `font-weight="700" ${MONO}`) + text(r.x + 58, y + h / 2 + 3, t(`l. ${x.line}`, `l. ${x.line}`), 8.6, C.muted) + cell(r.x + 82, x.catch > 0, 'catch') + cell(r.x + 160, x.declared, 'throws') + text(r.x + r.w - 14, y + h / 2 + 4, free && !ok ? '·' : ok ? '✓' : '✗', 11.5, free && !ok ? C.muted : ok ? C.green : C.red, 'text-anchor="middle" font-weight="700"'));
    });
    if (useless && !rows.length) g += node('p:catch', t(`catch, line ${useless.line}`, `catch, línea ${useless.line}`), t('The try has no line that can throw it.', 'El try no tiene ninguna línea que la pueda tirar.'), `<rect x="${r.x + 6}" y="${top}" width="${W}" height="30" rx="5" fill="${C.fail}" stroke="${C.red}" stroke-width="2"/>` + text(r.x + 13, top + 19, cut(`catch (${useless.types.join(' | ')})`, 32), 9.8, C.ink, `font-weight="650" ${MONO}`) + text(r.x + r.w - 16, top + 19, '✗', 11.5, C.red, 'text-anchor="middle" font-weight="700"'));
    if (!list.length && !useless) return node('p:none', t('Nothing to answer for', 'Nada por lo que responder'), t('No line of this program throws or declares an exception.', 'Ninguna línea de este programa tira ni declara una excepción.'), text(r.x + r.w / 2, y0 + 34, t('no line throws or declares an exception', 'ninguna línea tira ni declara una excepción'), 10, C.muted, 'text-anchor="middle"')) + (error ? node('p:result', stopped(error, t), stopped(error, t), verdict(r, C, stopped(error, t), C.red)) : '');
    const loose = rows.find((x) => !x.catch && !x.declared), blamed = loose && !free, end = useless ? t('no line of the try can throw it', 'ninguna línea del try la puede tirar') : blamed ? t(`${loose.in}: nobody answers in line ${loose.line}`, `${loose.in}: nadie responde en la línea ${loose.line}`) : error ? stopped(error, t) : free ? t('it compiles, whoever answers', 'compila, responda quien responda') : t('every method on its way answers', 'todos los métodos del camino responden');
    return g + node('p:result', end, end, verdict(r, C, end, useless || blamed || error ? C.red : C.green));
  };

  // A try as the ways through it: its block, each catch and the finally, with the ones the program went through, what each catch said and the value that waits to be returned.
  PANEL.ways = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, error = (trace.errors || [])[0], a = tryAt(trace.tries || [], error ? error.line : s.line);
    if (!a) return '';
    const y0 = r.y + (r.whole ? 10 : 19), blocks = [{ id: 'try', from: a.body[0], to: a.body[1], tail: a.body[0] === a.body[1] }, ...a.catches.map((k, n) => ({ id: String(k.line), from: k.line, to: k.to, k, n, tail: !a.finally && n === a.catches.length - 1 })), ...(a.finally ? [{ id: 'finally', from: a.finally[0], to: a.finally[1], tail: true }] : [])];
    // The method can be called more than once, and a loop goes through it again: what counts is the last time.
    const { from: opened, run } = s ? sinceOf(trace, i, a) : { from: 0, run: null };
    // A catch runs when an exception lands on it: the line where it starts is also the one where the block above ends.
    const inside = (b, l) => l >= b.from && (b.tail ? l <= b.to : l < b.to), steps = s ? trace.steps.slice(opened + 1, i + 1) : [], went = (b) => (b.k ? steps.some((x) => x.thrown && x.thrown.some((p) => p[0] === a.in && p[2] === b.k.line)) : steps.some((x) => inside(b, x.line)));
    // What was thrown inside the block, and the catch that took it: the ones before it said no.
    // One that a try inside the block took never left the block.
    const ev = steps.filter((x) => x.thrown && x.thrown.some((p) => p[0] === a.in && inside(blocks[0], p[1]) && !(p[2] && inside(blocks[0], p[2])))).at(-1), entry = ev && ev.thrown.find((p) => p[0] === a.in && inside(blocks[0], p[1])), type = ev && flown(ev).type, took = entry ? a.catches.findIndex((k) => k.line === entry[2]) : -1;
    // The value of a return: the one its variable had when the line ran. One cut by an exception, which is on its way when its line is left, gives none; the finally has its own.
    const fin = blocks.at(-1).id === 'finally' ? blocks.at(-1) : null;
    // A return can share its line with the if that decides it: it ran when its frame is gone or, with a finally ahead, when the method then leaves from that same line, or from the finally.
    const leaves = (line, k) => {
      const top = trace.steps[k].stack[run.depth - 1];
      if (!top || trace.steps[k].stack.length < run.depth) return true;
      if (!fin || inside(fin, line) || !inside(fin, top.line)) return false;
      const out = trace.steps.find((x, n) => n > k && x.stack.length < run.depth);
      return !out || out.line === line || inside(fin, out.line);
    };
    const returned = (test, late) => {
      const x = a.returns.filter((y) => test(y.line)).map((y) => ({ ...y, step: steps.findIndex((z, n) => z.line === y.line && !z.call && !z.thrown && !z.exception && (late || z.flying === undefined) && leaves(y.line, opened + 1 + n)) })).filter((y) => y.step >= 0).at(-1);
      if (!x) return null;
      const before = trace.steps[opened + x.step], f = before && before.stack.at(-1), v = f && f.vars.find((y) => y[0] === x.text), told = trace.steps.slice(opened).flatMap((p) => p.told || []).find((m) => m.method === a.in), arrow = isRef(v ? v[2] : told && told.value);
      // What the method answered is the value of this return only when the finally has none of its own.
      const own = told && !a.returns.some((y) => a.finally && y.line >= a.finally[0] && y.line <= a.finally[1]), value = v ? v[2] : own ? told.value : x.text;
      return { ...x, value: arrow ? t('an arrow', 'una flecha') : value, it: arrow ? t('the arrow', 'la flecha') : t(`the ${value}`, `el ${value}`) };
    };
    const first = returned((l) => !fin || !inside(fin, l)), second = fin && returned((l) => inside(fin, l), true);
    const pitch = Math.min(36, (r.y + r.h - y0 - 24) / blocks.length), h = Math.min(27, pitch - 5), x0 = r.x + 26, w = r.w - 32, ended = !!s && steps.some((x) => (x.told || []).some((m) => m.method === a.in)), nowAt = s && !ended ? blocks.findIndex((b) => inside(b, s.line)) : -1;
    let g = '', rail = null;
    blocks.forEach((b, n) => {
      const y = y0 + n * pitch, mid = y + h / 2, ran = went(b), now = n === nowAt && ran, bad = error && b.k && error.line >= b.from && (b.tail ? error.line <= b.to : error.line < b.to);
      const said = !b.k || error ? '' : took === b.n ? 'yes' : ev && (took < 0 || b.n < took) ? 'no' : 'unasked';
      const label = b.k ? `catch ${b.k.types.join(' | ')}` : b.id, split = b.k && b.k.types.length > 1;
      // A return goes in the block it is written in: the try or the catch that ran.
      const ret = b.id === 'finally' ? second : first && inside(b, first.line) ? first : null, lost = ret && ret === first && second;
      const right = ret ? `return ${ret.value}` : b.id === 'try' && ev ? cut(type, 22) : '', rx = x0 + w - (b.k ? 24 : 8), size = b.k ? Math.min(9.6, (rx - x0 - 14 - right.length * 5.7) / (Math.max(...(split ? b.k.types.map((x) => x.length + 6) : [label.length])) * 0.6)).toFixed(1) : 10.4;
      const says = b.id === 'try' ? (ev ? t(`The block was cut by a ${type}.`, `Al bloque lo cortó una ${type}.`) : ran ? t('The block ran, and nothing was thrown.', 'El bloque corrió, y no se tiró nada.') : t('The block has not run.', 'El bloque no corrió.')) : b.id === 'finally' ? t('It runs whatever the way was.', 'Corre sea cual sea el camino.') : bad ? (!/\{/.test(trace.source.slice(b.from - 1, error.line - 1).join(' ').replace(/^.*?\bcatch\b/, '')) || /already|subclass/.test(error.message) ? t('The compiler does not accept this catch.', 'El compilador no acepta este catch.') : t(`Line ${error.line}, inside it, does not compile.`, `La línea ${error.line}, adentro, no compila.`)) : said === 'yes' ? t('It accepts the exception: it runs, and no other catch does.', 'Acepta la excepción: corre, y ningún otro catch lo hace.') : said === 'no' ? t('The exception is not of this type.', 'La excepción no es de este tipo.') : t('Nobody asked it.', 'Nadie le preguntó.');
      if (ran) {
        if (rail !== null) g += `<path d="M${r.x + 15} ${rail + 7}V${mid - 8}" stroke="${C.orange}" stroke-width="2" marker-end="url(#arrow-${C.orange.slice(1)})"/>`;
        rail = mid;
      }
      g += `<circle cx="${r.x + 15}" cy="${mid}" r="5.5" fill="${now ? C.orange : ran ? C.green : C.white}" stroke="${ran ? 'none' : C.muted}"${ran ? '' : ' stroke-dasharray="2 2"'}/>`;
      g += node('p:' + b.id, label, says, `<rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="5" fill="${bad ? C.fail : now ? C.amber : ran ? C.mint : C.white}" stroke="${bad ? C.red : now ? C.orange : ran ? C.green : C.line}" stroke-width="${bad || now ? 2 : 1.2}"${ran || error ? '' : ' stroke-dasharray="4 3"'}/>` + text(x0 + 8, split ? mid - 1.8 : mid + 3.5, split ? `catch ${b.k.types[0]}` : label, size, ran || error ? C.ink : C.muted, `font-weight="700" ${MONO}`) + (split ? text(x0 + 8, mid + 9, `    | ${b.k.types.slice(1).join(' | ')}`, size, ran || error ? C.ink : C.muted, `class="mem-pre" font-weight="700" ${MONO}`) : '') + (right ? text(rx, mid + 3.5, right, 9.4, ret ? (lost ? C.muted : C.purple) : C.red, `text-anchor="end" font-weight="700" ${MONO}`) : '') + (lost ? `<path d="M${rx - right.length * 5.7} ${mid}H${rx + 1}" stroke="${C.red}" stroke-width="1.5"/>` : '') + (b.k ? text(x0 + w - 12, mid + 4, bad ? '✗' : said === 'yes' ? '✓' : said === 'no' ? '✗' : '', 11.5, said === 'yes' ? C.green : C.red, 'text-anchor="middle" font-weight="700"') : ''));
    });
    const entered = went(blocks[0]);
    const end = error ? (/already/.test(error.message) ? t(`line ${error.line}: a catch above already takes it`, `línea ${error.line}: un catch de arriba ya se la queda`) : /subclass/.test(error.message) ? t('one of the two already includes the other', 'una de las dos ya incluye a la otra') : stopped(error, t)) : !entered ? t('the block has not started', 'el bloque todavía no empezó') : second ? (ev && took < 0 ? t(`it returns ${second.value}: the exception is lost`, `devuelve ${second.value}: la excepción se pierde`) : first ? t(`it returns ${second.value}: ${first.it} is lost`, `devuelve ${second.value}: ${first.it} se pierde`) : t(`it returns ${second.value}`, `devuelve ${second.value}`)) : first ? (ended ? t(`it returns ${first.value}`, `devuelve ${first.value}`) : t(`${first.it} is ready, and waits for finally`, `${first.it} ya está, y espera al finally`)) : ev && took >= 0 ? t(`the catch in line ${a.catches[took].line} takes it`, `la toma el catch de la línea ${a.catches[took].line}`) : ev ? t('no catch takes it: it goes on to the caller', 'ningún catch la toma: sigue hacia quien llamó') : t('nothing thrown: no catch runs', 'no se tiró nada: no corre ningún catch');
    return g + node('p:result', end, end, verdict(r, C, end, error || (ev && took < 0) || second ? C.red : entered ? C.green : C.muted));
  };

  // The resources of a try, the last one opened on top, how each one is, and the exceptions around them: the one that goes out, the ones it carries and the one that is lost.
  PANEL.closing = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, all = trace.tries || [], withs = all.filter((x) => x.resources.length), error = (trace.errors || [])[0], y0 = r.y + (r.whole ? 12 : 19), upTo = s ? Math.max(...trace.steps.slice(0, i + 1).filter((p) => p.stack.length).map((p) => p.stack.at(-1).line)) : 0;
    // The try with resources of the error, or the last one the program got to.
    const got = (x) => trace.steps.findLastIndex((p, k) => k <= i && p.stack.some((f) => f.line >= x.line && f.line <= endOf(x))), been = s ? withs.filter((x) => x.line <= upTo && got(x) >= 0) : [];
    const a = withs.find((x) => error && error.line >= x.line && error.line <= endOf(x)) || been.reduce((x, y) => (x && endOf(x) < y.line && got(x) > got(y) ? x : y), undefined) || withs[0] || all[0];
    if (!a) return node('p:none', t('No try', 'Ningún try'), t('This program has no try.', 'Este programa no tiene ningún try.'), '');
    // The program can go through it again, in a loop or in another call: what counts is the last time.
    const steps = s ? trace.steps.slice(sinceOf(trace, i, a).from, i + 1) : [], ever = s ? trace.steps.slice(0, i + 1) : [], inTry = (f) => f.method === a.in, list = a.resources.map((x) => {
      let id = null, seen = false;
      for (const p of steps) for (const f of p.stack.filter(inTry)) for (const v of f.vars) if (v[0] === x.name) ((seen = true), (id = v[2]));
      const closes = (p) => p.stack.length > 1 && p.stack.at(-1).method === 'close' && p.stack.at(-1).vars.some((v) => v[0] === 'this' && v[2] === id);
      // The close() of a class of the JDK has no frame here. It has run once the program is out of the block: its variable is gone or, when it was declared before, the line is another one.
      const inBlock = (p) => p.stack.some((f) => inTry(f) && (x.here ? f.vars.some((v) => v[0] === x.name) : f.line >= a.body[0] && f.line <= a.body[1])), jdk = x.jdk && !trace.steps.some(closes), into = jdk && id && id !== 'null' ? steps.findIndex(inBlock) : -1, out = into >= 0 ? steps.findIndex((p, k) => k > into && !inBlock(p)) : -1;
      const start = jdk ? out : id && id !== 'null' ? steps.findIndex(closes) : -1, over = start >= 0 && (jdk || !closes(steps.at(-1))), failed = start >= 0 && steps.some((p, k) => k >= start && p.thrown && p.thrown[0][0] === 'close' && closes(p));
      return { ...x, state: error ? 'none' : !seen ? 'none' : id === 'null' ? 'null' : over ? 'closed' : start >= 0 ? 'closing' : 'open', start, failed };
    });
    // Two that closed in the same step did it in the order of the language: the last one opened, first.
    const order = list.filter((x) => x.start >= 0).sort((x, y) => x.start - y.start || list.indexOf(y) - list.indexOf(x)), heap = s ? s.heap.filter((o) => o.throwable) : [], most = Math.max(0, ...(trace.steps || []).map((p) => p.heap.filter((o) => o.throwable).length));
    const n = Math.max(1, list.length) + most, pitch = Math.min(24, (r.y + r.h - y0 - 24) / n), h = pitch - 3, plain = (x) => (trace.errors || []).some((e) => e.line === x.line && /AutoCloseable/.test(e.message)), bad = error && list.find(plain), loud = error && (trace.risks || []).find((x) => x.what === 'close' && x.checked && !x.catch && !x.declared && x.line === error.line && /unreported/.test(error.code)), scoped = error && list.find((x) => x.here && missing(error) === x.name);
    const row = (k, id, name, right, says, fill, edge, ink, dash) => node('p:' + id, name, says, `<rect x="${r.x + 6}" y="${y0 + k * pitch}" width="${r.w - 12}" height="${h}" rx="5" fill="${fill}" stroke="${edge}" stroke-width="1.5"${dash ? ' stroke-dasharray="4 3"' : ''}/>` + text(r.x + 13, y0 + k * pitch + h / 2 + 3.4, cut(loose && name.length > 24 ? name.replace(/^\w+: (?=.)/, '') : name, 24), 9.8, C.ink, `font-weight="700" ${MONO}`) + text(r.x + r.w - 13, y0 + k * pitch + h / 2 + 3.4, right, 9.2, ink, 'text-anchor="end" font-weight="650"'));
    let g = '';
    [...list].reverse().forEach((x, k) => {
      const nth = order.indexOf(x) + 1, S = { none: ['', C.white, C.line, C.muted], null: [t('null: nothing to close', 'null: nada que cerrar'), C.panel, C.line, C.muted], open: [t('open', 'abierto'), C.mint, C.green, C.green], closing: [x.failed ? t('close() throws', 'close() tira') : t('closing', 'cerrándose'), C.amber, C.orange, x.failed ? C.red : C.ink], closed: [x.failed ? t(`${nth}: close() threw`, `${nth}: close() tiró`) : t(`closed: number ${nth}`, `cerrado: número ${nth}`), C.white, x.failed ? C.red : C.muted, x.failed ? C.red : C.ink] }[x.state];
      const right = error ? (loud ? `close() throws ${loud.type}` : bad ? (plain(x) ? t('not AutoCloseable', 'no es AutoCloseable') : '') : x.here ? t('only inside the try', 'solo adentro del try') : /^\w+$/.test(x.name) ? t('declared before the try', 'declarada antes del try') : /^[\w.]+$/.test(x.name) ? t('a field', 'un campo') : '') : S[0], wrong = error && (plain(x) || (loud && loud.line === x.line));
      g += row(k, x.name, `${x.name}: ${x.type}`, right, `${x.name}. ${right}.`, error ? (wrong ? C.fail : C.white) : S[1], error ? (wrong ? C.red : C.line) : S[2], error ? (wrong ? C.red : C.muted) : S[3], x.state === 'closed' || x.state === 'null');
    });
    const hand = a.finally ? trace.source.findIndex((l, k) => k + 1 >= a.finally[0] && k + 1 <= a.finally[1] && /\.close\(\)/.test(l)) + 1 : 0;
    if (!list.length) g += row(0, 'hand', t('no resource', 'ningún recurso'), hand ? t(`close() by hand, line ${hand}`, `close() a mano, línea ${hand}`) : '', hand ? t('The program calls close() by itself, in the finally.', 'El programa llama a close() por su cuenta, en el finally.') : t('This try opens no resource.', 'Este try no abre ningún recurso.'), C.white, C.line, C.muted, false);
    const held = (o) => ever.some((p) => p.stack.some((f) => f.vars.some((v) => v[2] === '@' + o.id))), carried = (o) => heap.some((p) => (p.suppressed || []).includes('@' + o.id));
    const role = (o) => (carried(o) ? 'carried' : s.flying === o.id || (held(o) && !o.gone) ? 'out' : o.gone && !held(o) ? 'lost' : o.gone ? 'done' : 'waits');
    const later = s ? trace.steps.slice(i + 1) : [], again = heap.some((o) => role(o) === 'waits' && later.some((p) => p.flying === o.id));
    heap.forEach((o, k) => {
      const what = role(o), dead = what === 'lost' || (what === 'waits' && !later.some((p) => p.flying === o.id)), words = dead ? t('lost', 'perdida') : { carried: t('suppressed', 'suprimida'), out: again ? t('thrown by close()', 'la tiró close()') : t('the one that gets out', 'la que sale'), waits: t('waits', 'espera'), done: t('handled', 'atendida') }[what];
      g += row(Math.max(1, list.length) + k, o.message || o.type, `${o.type}: ${o.message || ''}`, words, `${o.type}: ${o.message || ''}. ${words}.`, dead ? C.fail : what === 'carried' ? C.panel : C.white, dead ? C.red : what === 'out' ? C.orange : C.line, dead ? C.red : what === 'out' ? C.orange : C.muted, what === 'waits' || dead);
    });
    const lost = heap.some((o) => role(o) === 'lost' || (role(o) === 'waits' && !later.some((p) => p.flying === o.id))), open = list.filter((x) => x.state === 'open').length, closing = list.some((x) => x.state === 'closing');
    const end = loud ? t('nobody answers for its close()', 'nadie responde por su close()') : bad ? t('the compiler does not know how to close it', 'el compilador no sabe cómo cerrarlo') : scoped ? t('the catch is outside: they are closed by then', 'el catch está afuera: ya se cerraron') : error ? stopped(error, t) : lost ? t('the first exception is lost', 'la primera excepción se pierde') : heap.some(carried) ? (heap.filter(carried).length > 1 ? t('the first one gets out, and carries the others', 'sale la primera, y lleva a las otras') : t('the first one gets out, and carries the other', 'sale la primera, y lleva a la otra')) : again ? t('the first one waits: it is not forgotten', 'la primera espera: no se olvida') : !list.length ? (hand ? t('nobody helps: it is all in your hands', 'nadie ayuda: todo queda en tus manos') : t('this try opens no resource', 'este try no abre ningún recurso')) : order.length && !open && !closing ? t('closed, before any catch or finally', 'cerrados, antes de cualquier catch o finally') : order.length ? t('the last one opened is the first one closed', 'el último en abrirse es el primero en cerrarse') : open ? t(`${open} open`, `${open} ${open > 1 ? 'abiertos' : 'abierto'}`) : t('nothing is open yet', 'todavía no se abrió nada');
    return g + node('p:result', end, end, verdict(r, C, end, error || lost ? C.red : order.length ? C.green : C.muted));
  };

  // The levels, and the gates a message has to go through: the one of its logger and the one of each handler. A gate is open from its level up.
  const LEVELS = [['SEVERE', 1000], ['WARNING', 900], ['INFO', 800], ['CONFIG', 700], ['FINE', 500], ['FINER', 400], ['FINEST', 300]];
  const levelOf = (name) => (name === 'OFF' ? Infinity : name === 'ALL' ? -Infinity : (LEVELS.find((x) => x[0] === name) || [0, 0])[1]);
  // The gates of a message: its logger, and then its handlers and the ones of its parents, while each logger passes it up.
  function gatesOf(s, log) {
    const f = s.stack.find((x) => x.vars.some((v) => v[0] === log.on)), k = !f && s.statics.find((x) => x[1] === log.on || `${x[0]}.${x[1]}` === log.on), at = f ? f.vars.find((x) => x[0] === log.on)[2] : k ? k[3] : null, o = at && s.heap.find((x) => '@' + x.id === at), list = s.loggers || [], own = o && list.find((x) => x.name === o.text);
    if (!own) return null;
    const handlers = [];
    for (let l = own; l; l = l.up && l.parent !== null ? list.find((x) => x.name === l.parent) : null) for (const [name, level] of l.handlers) handlers.push({ name, level, of: l.name });
    let from = own;
    while (from.level === null && from.parent !== null) from = list.find((x) => x.name === from.parent);
    return { logger: { name: own.name, level: own.counts, from: from.name }, handlers, passes: levelOf(log.level) >= levelOf(own.counts) };
  }
  // The first variable that holds a logger, for a program that sends no message.
  const loggerIn = (s) => [...s.stack.flatMap((f) => f.vars.map((v) => [v[0], v[2]])), ...s.statics.map((x) => [x[1], x[3]])].filter(([, v]) => isRef(v) && s.heap.some((o) => '@' + o.id === v && o.type === 'Logger')).map(([name]) => name)[0];
  PANEL.levels = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, y0 = r.y + (r.whole ? 10 : 19), log = about(trace.logs || [], c) || { on: loggerIn(s), level: null }, sent = !!log.line && trace.steps.slice(1, i + 1).some((x) => x.line === log.line), G = gatesOf(s, log);
    const top = y0 + 27, pitch = Math.min(15, (r.y + r.h - top - 24) / 7), rowY = (k) => top + k * pitch, at = LEVELS.findIndex((x) => x[0] === log.level), cols = G ? [{ ...G.logger, logger: true }, ...G.handlers] : [], cw = Math.min(78, 176 / Math.max(2, cols.length)), cx = (k) => r.x + 70 + k * cw;
    const root = (name) => name || t('root', 'raíz'), lets = (level) => (level === 'OFF' ? t('is at OFF: none of the seven levels goes through', 'está en OFF: no pasa ninguno de los siete niveles') : level === 'ALL' ? t('lets every message through', 'deja pasar todos los mensajes') : t(`lets through ${level} and above`, `deja pasar ${level} y lo que está arriba`));
    let g = '';
    LEVELS.forEach(([name], k) => (g += text(r.x + 10, rowY(k) + pitch / 2 + 3, name, 8.6, sent && k === at ? C.orange : C.muted, `${sent && k === at ? 'font-weight="700"' : ''} ${MONO}`)));
    let reached = 0;
    cols.forEach((q, k) => {
      const x = cx(k) + 3, w = cw - 8, bar = levelOf(q.level), open = LEVELS.filter((l) => l[1] >= bar).length, asked = q.logger || G.passes, ok = asked && levelOf(log.level) >= bar;
      if (!q.logger && ok) reached++;
      const says = q.logger ? t(`The logger ${root(q.name)} ${lets(q.level)}${q.from !== q.name ? `, a level that it takes from ${root(q.from)}` : ''}.`, `El logger ${root(q.name)} ${lets(q.level)}${q.from !== q.name ? `, un nivel que toma de ${root(q.from)}` : ''}.`) : t(`${q.name}, a handler of ${root(q.of)}, ${lets(q.level)}.`, `${q.name}, un manejador de ${root(q.of)}, ${lets(q.level)}.`);
      g += node('p:' + (q.logger ? 'logger' : k === 1 ? 'handler' : 'handler' + k), q.name, says, `<rect x="${x}" y="${y0}" width="${w}" height="${27 + 7 * pitch}" rx="5" fill="${C.white}" stroke="${q.logger ? C.blue : C.green}" stroke-width="1.4"/>` + (open ? `<rect x="${x + 2}" y="${top}" width="${w - 4}" height="${open * pitch}" rx="3" fill="${C.mint}"/>` : '') + (open < 7 ? `<path d="M${x + 1} ${top + open * pitch}H${x + w - 1}" stroke="${C.red}" stroke-width="2"/>` : '') + text(x + w / 2, y0 + 11, cut(root(q.name), Math.floor((w - 4) / 5.6)), 9.2, q.logger ? C.blue : C.green, `text-anchor="middle" font-weight="700" ${MONO}`) + text(x + w / 2, y0 + 21.5, cut(q.level + (q.logger && q.from !== q.name ? (cols.length > 2 ? '←' : ' ← ') + root(q.from) : ''), Math.floor((w - 2) / 4.2)), 7, C.muted, `text-anchor="middle" ${MONO}`) + (sent && asked ? text(x + w / 2, rowY(at) + pitch / 2 + 4, ok ? '✓' : '✗', 12, ok ? C.green : C.red, 'text-anchor="middle" font-weight="700"') : ''));
    });
    if (!cols.length) {
      const none = sent ? t('no variable holds its logger', 'ninguna variable guarda su logger') : t('no logger yet', 'todavía ningún logger');
      return g + node('p:none', none, sent ? t(`${log.on} is not a variable: the drawing cannot say which gates it has.`, `${log.on} no es una variable: el dibujo no puede decir qué puertas tiene.`) : t('No variable of this program holds a logger yet.', 'Ninguna variable de este programa guarda todavía un logger.'), text(r.x + 160, top + 40, none, 10, C.muted, 'text-anchor="middle"'));
    }
    if (sent) {
      const y = rowY(at) + pitch / 2, go = (x1, x2) => `<path d="M${x1} ${y}H${x2}" stroke="${C.orange}" stroke-width="2.4" marker-end="url(#arrow-${C.orange.slice(1)})"/>`;
      g += node('p:message', log.text, t(`The message "${log.text}", of level ${log.level}.`, `El mensaje "${log.text}", de nivel ${log.level}.`), go(r.x + 50, cx(0) + 2) + (G.passes ? cols.slice(1).map((_, k) => go(cx(k) + cw - 5, cx(k + 1) + 2)).join('') : ''));
    }
    const stops = G.handlers.length - reached, end = !sent ? t('a gate is open from its level up', 'una puerta está abierta de su nivel para arriba') : !G.passes ? t(`"${log.text}" stops at the logger`, `"${log.text}" se queda en el logger`) : !G.handlers.length ? t('no handler: it goes nowhere', 'ningún manejador: no va a ningún lado') : reached === 0 ? t(`"${log.text}" passes the logger and no handler`, `"${log.text}" pasa el logger y ningún manejador`) : reached === 1 && !stops ? t(`"${log.text}" gets through both`, `"${log.text}" pasa por las dos`) : stops ? t(`"${log.text}" gets through ${reached} of ${reached + stops} handlers`, `"${log.text}" pasa por ${reached} de ${reached + stops} manejadores`) : t(`"${log.text}" gets through ${reached} handlers`, `"${log.text}" pasa por ${reached} manejadores`);
    return g + node('p:result', end, end, verdict(r, C, end, !sent ? C.muted : reached ? C.green : C.red));
  };

  // A method reference written as the lambda it stands for: its parameters and its body.
  function asLambda(f) {
    if (f.kind === 'lambda') return { params: f.params, body: f.text.replace(/^.*?->\s*/, '') };
    const used = new Map(), params = (f.in || []).map((type) => {
      const n = type[0].toLowerCase(), k = (used.get(n) || 0) + 1;
      used.set(n, k);
      return k > 1 ? n + k : n;
    });
    const [first, ...rest] = params;
    return { params, body: { new: `new ${f.on}(${params.join(', ')})`, static: `${f.on}.${f.name}(${params.join(', ')})`, bound: `${f.on}.${f.name}(${params.join(', ')})`, unbound: `${first}.${f.name}(${rest.join(', ')})` }[f.kind] };
  }
  // The shape of an interface over the one of a lambda or of a method reference: what goes in, the method, and what comes out.
  PANEL.shape = (c) => {
    const { trace, env, r, node } = c, { C, t } = env, f = about(trace.functions || [], c), error = (trace.errors || [])[0];
    if (!f) return '';
    const y0 = r.y + (r.whole ? 26 : 24), X = [r.x + 7, r.x + 76, r.x + 182], W = [64, 101, 67], like = asLambda(f), h = 25, y1 = y0 + 58, fit = (str, w, max = 10) => Math.min(max, (w - 7) / (Math.max(1, str.length) * 0.6)).toFixed(1);
    const name = r.whole ? [r.x + 9, y0 - 5, `font-weight="700" ${MONO}`] : [r.x + r.w - 9, r.y + 13, `text-anchor="end" font-weight="700" ${MONO}`];
    const box = (k, y, str, fill, edge, dash) => `<rect x="${X[k]}" y="${y}" width="${W[k]}" height="${h}" rx="${k === 1 ? 5 : 11}" fill="${fill}" stroke="${edge}" stroke-width="1.6"${dash ? ' stroke-dasharray="4 3"' : ''}/>` + text(X[k] + W[k] / 2, y + h / 2 + 3.4, str, fit(str, W[k]), C.ink, `text-anchor="middle" font-weight="650" ${MONO}`);
    const go = (y, color) => [X[1], X[2]].map((x) => `<path d="M${x - 5} ${y + h / 2}h3" stroke="${color}" stroke-width="1.6"/>`).join('');
    let g = '';
    const target = f.target;
    if (target) {
      const into = f.in.join(', ') || t('nothing', 'nada');
      g += node('p:target', target, t(`${target} has one abstract method, ${f.method}: it receives ${into} and gives ${f.out}.`, `${target} tiene un solo método abstracto, ${f.method}: recibe ${into} y da ${f.out}.`), text(name[0], name[1], target, 9.6, C.blue, name[2]) + box(0, y0, f.in.join(', ') || '( )', C.white, C.blue) + box(1, y0, f.method, C.white, C.blue) + box(2, y0, f.out, C.white, C.blue) + go(y0, C.blue));
    } else g += node('p:target', t('No interface', 'Ninguna interfaz'), t('var takes its type from what is on its right, and a lambda has no type of its own.', 'var toma su tipo de lo que tiene a la derecha, y una lambda no tiene un tipo propio.'), text(name[0], name[1], 'var', 9.6, C.red, name[2]) + `<rect x="${X[0]}" y="${y0}" width="${r.w - 14}" height="${h}" rx="5" fill="${C.white}" stroke="${C.red}" stroke-width="1.6" stroke-dasharray="5 4"/>` + text(r.x + r.w / 2, y0 + h / 2 + 3.4, t('which interface?', '¿qué interfaz?'), 10.5, C.red, 'text-anchor="middle" font-weight="650"'));
    // Two methods can fit a reference, and then the compiler takes neither: what goes in and what comes out are right.
    const vague = !!error && f.kind !== 'lambda' && /ambiguous/.test(error.message), edge = (ok) => (ok ? C.green : C.red), F = vague ? { in: true, out: true, throws: true } : f.fits, body = vague ? t('which one?', '¿cuál?') : cut(like.body, 22);
    g += node('p:lambda', f.text, f.kind === 'lambda' ? t(`The lambda: ${f.text}.`, `La lambda: ${f.text}.`) : vague ? t(`${f.text} could be ${f.on}.${f.name}(${like.params[0]}) or ${like.params[0]}.${f.name}().`, `${f.text} podría ser ${f.on}.${f.name}(${like.params[0]}) o ${like.params[0]}.${f.name}().`) : t(`${f.text} means ${like.params.length === 1 ? like.params[0] : `(${like.params.join(', ')})`} -> ${like.body}.`, `${f.text} quiere decir ${like.params.length === 1 ? like.params[0] : `(${like.params.join(', ')})`} -> ${like.body}.`), box(0, y1, like.params.join(', ') || '( )', F.in ? C.mint : C.fail, edge(F.in)) + box(1, y1, body, F.throws && !vague ? C.amber : C.fail, F.throws && !vague ? C.orange : C.red) + box(2, y1, f.gives || (vague ? f.out : '…'), F.out ? C.mint : C.fail, edge(F.out)) + go(y1, C.orange) + text(r.x + 9, y1 + h + 12, cut(f.text, 36), 9.6, C.orange, `font-weight="700" ${MONO}`));
    if (target)
      [[0, F.in, t('what goes in', 'lo que entra')], [2, F.out, t('what comes out', 'lo que sale')]].forEach(([k, ok, says]) => {
        const x = X[k] + W[k] / 2;
        g += node(k ? 'p:out' : 'p:in', says, ok ? t(`${says}: it fits.`, `${says}: encaja.`) : t(`${says}: it does not fit.`, `${says}: no encaja.`), `<path d="M${x} ${y0 + h + 2}V${y1 - 2}" stroke="${edge(ok)}" stroke-width="1.6"${ok ? '' : ' stroke-dasharray="3 3"'}/><circle cx="${x}" cy="${(y0 + h + y1) / 2}" r="8" fill="${C.white}" stroke="${edge(ok)}"/>` + text(x, (y0 + h + y1) / 2 + 4, ok ? '✓' : '✗', 11.5, edge(ok), 'text-anchor="middle" font-weight="700"'));
      });
    if (!F.throws) g += node('p:throws', F.loose, t(`The body can throw ${F.loose}, a checked exception, and ${f.method} does not declare it.`, `El cuerpo puede tirar ${F.loose}, una excepción verificada, y ${f.method} no la declara.`), text(X[1] + W[1] / 2, y1 - 11, `✗ throws ${F.loose}`, 9, C.red, `text-anchor="middle" font-weight="700" ${MONO}`));
    const other = error && F.in && F.out && F.throws, end = !target ? t('no interface says which shape it has', 'ninguna interfaz dice qué forma tiene') : vague ? t('two methods fit: it is ambiguous', 'encajan dos métodos: es ambigua') : other ? (/already defined/.test(error.message) ? t('its parameter has the name of a local variable', 'su parámetro se llama como una variable local') : /effectively final/.test(error.message) ? t('it captures a variable that changes', 'captura una variable que cambia') : t(`line ${error.line} does not compile`, `la línea ${error.line} no compila`)) : !F.in ? t('what goes in does not fit', 'lo que entra no encaja') : !F.throws ? t(`${f.method} does not declare ${F.loose}`, `${f.method} no declara ${F.loose}`) : !F.out ? t('what comes out does not fit', 'lo que sale no encaja') : t(`it fits: the object is a ${target.replace(/<.*$/, '')}`, `encaja: el objeto es un ${target.replace(/<.*$/, '')}`);
    return g + node('p:result', end, end, verdict(r, C, end, error ? C.red : C.green));
  };

  // What went into a function of the program and what came out, the last time it ran up to a step.
  function valuesOf(trace, i, f) {
    const say = (v, p) => {
      const o = isRef(v) && p.heap.find((x) => '@' + x.id === v);
      return !o ? v : o.fields && o.type === 'Integer' ? o.fields[0][2] : o.text !== undefined ? `"${o.text}"` : o.type;
    };
    for (let k = i; k > 0; k--) {
      const p = trace.steps[k], q = (p.told || []).filter((x) => x.at === f.body && (x.method === 'lambda' || x.method === f.name || f.kind === 'new')).at(-1);
      if (q) return { k, in: q.with.map((v) => say(v, p)).join(', '), out: say(q.value, p) };
      if (p.stack.at(-1).method === 'lambda' && p.stack.at(-1).line === f.body && p.call) return { k, in: p.stack.at(-1).vars.filter((v) => !(f.captures || []).includes(v[0])).map((v) => say(v[2], p)).join(', '), out: f.out === 'void' ? null : '…' };
    }
    return null;
  }
  // The functions of the program as pieces: the variable, what goes in, the method that is called and what comes out, with the values of its last call.
  PANEL.pieces = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, list = (trace.functions || []).filter((f) => f.target).slice(0, 5), y0 = r.y + (r.whole ? 12 : 19), pitch = Math.min(34, (r.y + r.h - y0 - 4) / list.length), h = pitch - 4;
    const cell = (x, y, w, str, fill, edge, ink, round) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="${fill}" stroke="${edge}" stroke-width="1.3"/>` + text(x + w / 2, y + h / 2 + 3.3, str, Math.min(9.6, (w - 6) / (Math.max(1, str.length) * 0.6)).toFixed(1), ink, `text-anchor="middle" font-weight="650" ${MONO}`);
    return list
      .map((f, k) => {
        const y = y0 + k * pitch, v = s ? valuesOf(trace, i, f) : null, now = v && (v.k === i || s.line === f.body), into = f.in.join(', '), bad = (trace.errors || []).some((e) => e.line >= f.line && e.line <= f.to);
        const says = t(`${f.variable || f.text} is a ${f.target}: ${f.method} receives ${into || 'nothing'} and gives ${f.out}.`, `${f.variable || f.text} es un ${f.target}: ${f.method} recibe ${into || 'nada'} y da ${f.out}.`) + (v ? t(` Last call: ${v.in || 'nothing'} in, ${v.out === null ? 'nothing' : v.out} out.`, ` Última llamada: entró ${v.in || 'nada'}, salió ${v.out === null ? 'nada' : v.out}.`) : '');
        return node('p:' + (f.variable || k + 1), f.target, says, `<rect x="${r.x + 4}" y="${y - 1.5}" width="${r.w - 8}" height="${h + 3}" rx="6" fill="${bad ? C.fail : now ? C.amber : C.white}" stroke="${bad ? C.red : now ? C.orange : 'none'}"/>` + text(r.x + 9, y + h / 2 + 3.3, cut(f.variable || f.text, 8), 9.6, C.ink, `font-weight="700" ${MONO}`) + cell(r.x + 57, y, 62, v && v.in ? v.in : into || '( )', v && v.in ? C.mint : C.panel, v && v.in ? C.green : C.blue, v && v.in ? C.ink : C.blue, 9) + cell(r.x + 124, y, 56, f.method, C.white, C.line, C.ink, 4) + cell(r.x + 185, y, 62, v && v.out !== null ? v.out : f.out, v && v.out !== null ? C.mint : C.panel, v && v.out !== null ? C.green : C.blue, v && v.out !== null ? C.ink : C.blue, 9));
      })
      .join('');
  };

  // ---- The panels about what leaves the program.

  // The stream that another one wraps, also after closing it, when its own field no longer says so.
  const overOf = (trace, i, id) => {
    for (let k = i; k >= 0; k--) {
      const o = trace.steps[k].heap.find((x) => x.id === id);
      if (!o) return null;
      if (o.io && o.io.over) return +o.io.over.slice(1);
    }
    return null;
  };
  // The bytes of a text in UTF-8, one text per character.
  const utf8 = (c) => encodeURIComponent(c).replace(/%([0-9A-F]{2})|./g, (m, h) => ` ${h ? parseInt(h, 16) : m.charCodeAt(0)}`).trim().split(' ');

  // The streams of the program, each one around the one it wraps, and the files they lead to, with their characters and their bytes.
  PANEL.nested = ({ trace, i, s, prev, env, r, node }) => {
    const { C, t } = env, all = s.heap.filter((o) => o.io && !o.gone), was = (id) => prev && prev.heap.find((o) => o.id === id);
    const inner = new Set(all.map((o) => overOf(trace, i, o.id)).filter((x) => x !== null)), named = (id) => holders(s, id)[0], parts = new Map();
    let y = r.y + 22, g = '';
    for (const top of all.filter((o) => !inner.has(o.id))) {
      const chain = [top];
      for (let id = overOf(trace, i, top.id); id !== null; id = overOf(trace, i, id)) {
        const o = s.heap.find((x) => x.id === id);
        if (!o || !o.io) break;
        chain.push(o);
      }
      const n = chain.length, tall = 22 * n + 7 * (n - 1) + 2;
      chain.forEach((o, k) => {
        const x = r.x + 8 + 9 * k, w = r.w - 16 - 18 * k, yy = y + 22 * k, h = tall - 29 * k, old = was(o.id), fresh = !!prev && !old, shut = o.io.closed, changed = fresh || (old && old.io && (old.io.closed !== shut || old.io.held !== o.io.held || old.io.size !== o.io.size || old.io.trouble !== o.io.trouble));
        // The one it wraps can be of a class of the program, which has its own box on the heap.
        const over = k === n - 1 ? overOf(trace, i, o.id) : null, wraps = k < n - 1 ? chain[k + 1].type : over !== null ? (s.heap.find((x) => x.id === over) || {}).type : null;
        const name = named(o.id), state = shut ? t('closed', 'cerrado') : o.io.trouble ? t('an error, kept', 'un error, guardado') : o.io.held && /^Buffered/.test(o.type) ? t(`holds ${o.io.held}`, `retiene ${o.io.held}`) : o.type === 'ByteArrayOutputStream' && o.io.size ? `${o.io.size} bytes` : '';
        const part = name || o.type, times = (parts.get(part) || 0) + 1;
        parts.set(part, times);
        g += node(`p:${part}${times > 1 ? times : ''}`, `${o.type}`, (wraps ? t(`A ${o.type}: what is asked of it, it asks of the one inside, ${wraps}.`, `Un ${o.type}: lo que se le pide, se lo pide al de adentro, ${wraps}.`) : /^String/.test(o.type) ? t(`A ${o.type}: the innermost, over a text in memory.`, `Un ${o.type}: el de más adentro, sobre un texto en memoria.`) : t(`A ${o.type}: the innermost, the one that touches the bytes.`, `Un ${o.type}: el de más adentro, el que toca los bytes.`)) + (shut ? t(' It is closed.', ' Está cerrado.') : '') + (o.io.held && !shut && /^Buffered/.test(o.type) ? t(` It has ${o.io.held} in its buffer.`, ` Tiene ${o.io.held} en su buffer.`) : '') + (o.io.text ? t(` What was written in it: ${JSON.stringify(o.io.text)}.`, ` Lo que se le escribió: ${JSON.stringify(o.io.text)}.`) : ''),
          `<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="6" fill="${changed ? C.amber : k % 2 ? C.panel : C.white}" stroke="${shut ? C.muted : changed ? C.orange : C.green}" stroke-width="${changed ? 2 : 1.4}"${shut ? ' stroke-dasharray="4 3"' : ''}/>` + text(x + 7, yy + 14.5, (name ? name + ': ' : '') + o.type, 10, shut ? C.muted : C.ink, `font-weight="650" ${MONO}`) + (state ? text(x + w - 7, yy + 14.5, state, 9, shut ? C.muted : o.io.trouble ? C.red : C.blue, 'text-anchor="end" font-weight="650"') : ''));
      });
      y += tall + 9;
    }
    if (!all.length) {
      // Three different things: it has not made any, it let go of the ones it made, or they are not of the ones the recording opens.
      const ran = new Set(trace.steps.slice(1, i + 1).map((x) => x.line)), makes = trace.source.some((l, k) => ran.has(k + 1) && /\bnew \w*(Stream|Reader|Writer)\b|\bnew\s*$|Files\.new\w+\(/.test(l)) || s.heap.some((o) => new RegExp(`\\bclass ${o.type.replace(/^.*\./, '')} extends \\w*(Stream|Reader|Writer)\\b`).test(trace.source.join(' ')));
      g += text(r.x + r.w / 2, y + 18, s.heap.some((o) => o.io) ? t('no variable holds a stream any more', 'ya ninguna variable guarda un flujo') : makes ? t('no variable holds a stream of java.io', 'ninguna variable guarda un flujo de java.io') : t('no stream yet', 'todavía ningún flujo'), 10.5, C.muted, 'text-anchor="middle"');
    }
    const used = new Set(trace.steps.flatMap((x) => x.heap.filter((o) => o.io && o.io.file).map((o) => o.io.file)));
    let fy = r.y + r.h - 8;
    for (const [name, , held] of (s.files || []).filter((f) => used.has(f[0])).reverse()) {
      const chars = [...(held || '')], bytes = chars.map(utf8), total = bytes.flat().length, cw = Math.min(24, (r.w - 24) / Math.max(1, total)), old = prev && (prev.files || []).find((f) => f[0] === name), changed = !!prev && (!old || old[2] !== held);
      fy -= 62;
      let x = r.x + 12, body = `<rect x="${r.x + 6}" y="${fy}" width="${r.w - 12}" height="58" rx="6" fill="${C.white}" stroke="${changed ? C.orange : C.blue}" stroke-width="${changed ? 2 : 1.3}"/>` + text(r.x + 13, fy + 13, name, 10, C.blue, `font-weight="700" ${MONO}`) + (total ? '' : text(r.x + r.w / 2, fy + 37, t('empty', 'vacío'), 10.5, C.muted, 'text-anchor="middle"'));
      let n = 0;
      chars.forEach((c, k) => {
        const w = cw * bytes[k].length;
        body += `<rect x="${(x + 0.7).toFixed(1)}" y="${fy + 18}" width="${(w - 1.4).toFixed(1)}" height="16" rx="3" fill="${C.mint}" stroke="${C.line}"/>` + text((x + w / 2).toFixed(1), fy + 30, c === '\n' ? '↵' : c === ' ' ? '␣' : c, 10.5, C.ink, `text-anchor="middle" ${MONO}`);
        bytes[k].forEach((b, m) => (body += text((x + cw * (m + 0.5)).toFixed(1), fy + 47, b, Math.min(8.6, cw / 2.05).toFixed(1), C.muted, `text-anchor="middle" ${MONO}`)));
        x += w;
        n++;
      });
      g += node(`p:${name}`, name, t(`The file ${name}, as it is on disk after this line: its characters, and under them the bytes they are in UTF-8.`, `El archivo ${name}, como está en el disco después de esta línea: sus caracteres, y abajo los bytes que son en UTF-8.`), body);
    }
    return g;
  };

  // What ObjectOutputStream wrote, read back from its bytes: each object once, and a mark where it appears again.
  PANEL.sent = ({ trace, i, s, prev, env, r, node }) => {
    const { C, t } = env, box = (x) => x && x.heap.find((o) => o.io && o.type === 'ByteArrayOutputStream'), o = box(s), old = box(prev), list = o && o.io.sent, before = JSON.stringify(old && old.io.sent);
    let g = o && o.io.size ? text(r.x + r.w - 9, r.y + 13, `${o.io.size} bytes`, 9, C.muted, `text-anchor="end" ${MONO}`) : '';
    if (!list) {
      // An exception leaves the object it cut in the middle; without one, the bytes are of a kind that the recording does not open.
      const cutHere = s.exception && o && o.io.size && !o.io.text && (!old || old.io.sent || !old.io.size);
      const says = cutHere ? t('it was cut halfway', 'quedó cortado por la mitad') : !o || !o.io.size ? t('no bytes yet', 'todavía ningún byte') : o.io.text ? t(`a text, with no object: ${cut(JSON.stringify(o.io.text), 22)}`, `un texto, sin ningún objeto: ${cut(JSON.stringify(o.io.text), 22)}`) : t('there are bytes, and the recording does not open them', 'hay bytes, y la grabación no los abre');
      return g + text(r.x + r.w / 2, r.y + r.h / 2 + 6, says, 10.5, cutHere ? C.red : C.muted, 'text-anchor="middle"');
    }
    if (!list.length) return g + text(r.x + r.w / 2, r.y + r.h / 2 + 6, o.io.size === 4 ? t('only its first four bytes: no object yet', 'solo sus primeros cuatro bytes: todavía ningún objeto') : t('no object among its bytes', 'ningún objeto entre sus bytes'), 10, C.muted, 'text-anchor="middle"');
    const fresh = JSON.stringify(list) !== before, pitch = Math.min(25, (r.h - 23) / list.length), size = Math.min(10, pitch * 0.66);
    list.forEach((x, k) => {
      // The elements of an array or of a list go with no name, and so does a String that travels by itself.
      const y = r.y + 21 + k * pitch, held = (v) => (v[0] === '#' ? '→ ' + v : v), words = x.fields.every((f) => /^\d*$/.test(f[0])) ? x.fields.map((f) => held(f[1])).join(', ') : x.fields.map((f) => `${f[0]} ${held(f[1])}`).join('   '), none = /\[\]$|List$/.test(x.type) ? t('no element', 'ningún elemento') : t('no field', 'ningún campo');
      g += node(`p:${k}`, x.type, t(`Object ${k} of the bytes, of class ${x.type}. An arrow with a number is a mark: the object of that row, which travels once.`, `El objeto ${k} de los bytes, de la clase ${x.type}. Una flecha con un número es una marca: el objeto de esa fila, que viaja una sola vez.`), `<rect x="${r.x + 8}" y="${y.toFixed(1)}" width="${r.w - 16}" height="${(pitch - Math.min(4, pitch / 6)).toFixed(1)}" rx="5" fill="${fresh ? C.amber : C.white}" stroke="${fresh ? C.orange : C.line}"/>` + text(r.x + 15, (y + pitch * 0.56).toFixed(1), '#' + k, Math.min(9.5, size).toFixed(1), C.blue, `font-weight="700" ${MONO}`) + text(r.x + 36, (y + pitch * 0.56).toFixed(1), x.type, size.toFixed(1), C.ink, `font-weight="650" ${MONO}`) + text(r.x + r.w - 15, (y + pitch * 0.56).toFixed(1), words || none, Math.min(size, (r.w - 60 - x.type.length * 6.2) / (Math.max(1, (words || none).length) * 0.62)).toFixed(1), words ? C.ink : C.muted, `text-anchor="end" ${MONO}`));
    });
    return g;
  };

  // The folder where the program runs, as it is on disk after the line.
  PANEL.disk = ({ trace, i, s, prev, env, r, node }) => {
    const mine = filesOf(trace);
    const { C, t } = env, now = (s.files || []).filter(mine), old = new Map((prev && prev.files ? prev.files : []).map((f) => [f[0], f[2]]));
    const gone = prev ? (prev.files || []).filter((f) => mine(f) && !now.some((x) => x[0] === f[0])) : [], rows = [...now.map((f) => [f[0], f[1], f[2], false]), ...gone.map((f) => [f[0], f[1], f[2], true])].sort((a, b) => (a[0] < b[0] ? -1 : 1));
    if (!rows.length) {
      const had = trace.steps.slice(0, i + 1).some((x) => (x.files || []).some(mine));
      return text(r.x + r.w / 2, r.y + r.h / 2 + 6, had ? t('empty again: what there was is gone', 'vacía otra vez: lo que había ya no está') : t('there is nothing in it', 'no hay nada en ella'), 10.5, C.muted, 'text-anchor="middle"');
    }
    const pitch = Math.min(20, (r.h - 26) / rows.length);
    return rows.map(([name, kind, held, left], k) => {
      const y = r.y + 21 + k * pitch, deep = name.split('/').length - 1, x = r.x + 10 + deep * 18, fresh = !!prev && !left && (!old.has(name) || old.get(name) !== held), last = name.slice(name.lastIndexOf('/') + 1) + (kind === 'dir' ? '/' : '');
      const ink = left ? C.red : kind === 'dir' ? C.blue : C.ink;
      return node(`p:${name}`, name, left ? t(`${name}: this line took it away.`, `${name}: esta línea lo sacó.`) : kind === 'dir' ? t(`The directory ${name}.`, `El directorio ${name}.`) : t(`The file ${name}.`, `El archivo ${name}.`), (fresh || left ? `<rect x="${r.x + 6}" y="${y}" width="${r.w - 12}" height="${pitch - 2}" rx="4" fill="${left ? 'none' : C.amber}" stroke="${left ? C.red : C.orange}"${left ? ' stroke-dasharray="4 3"' : ''}/>` : `<rect x="${r.x + 6}" y="${y}" width="${r.w - 12}" height="${pitch - 2}" rx="4" fill="none"/>`) + text(x, y + pitch / 2 + 3, last, 10.2, ink, `font-weight="${kind === 'dir' ? 700 : 500}" ${MONO}${left ? ' text-decoration="line-through"' : ''}`) + (kind === 'file' && held ? text(r.x + r.w - 12, y + pitch / 2 + 3, cut(JSON.stringify(held), 18), 9, C.muted, `text-anchor="end" ${MONO}`) : ''));
    }).join('');
  };

  /* The bundles as a ladder: the candidates for the Locale that was asked for, from the most specific
     to the language, then the same for the default Locale, and the root. The ones that have a file
     are rungs, and the arrows are the parents that the bundle itself holds. */
  const rungsOf = (trace, i) => {
    const { s } = stepAt(trace, i), files = trace.steps[0].files.map((f) => f[0]), all = s.heap.filter((o) => o.bundle);
    // Which rungs there are is known at the end: the Locale that was asked for and the default one do not change after that.
    const last = trace.steps.filter((x) => x.stack.length).at(-1), named = last.stack.flatMap((f) => f.vars).map((v) => last.heap.find((o) => '@' + o.id === v[2])).find((o) => o && o.type === 'Locale'), base = /getBundle\(\s*"(\w+)"/.exec(trace.source.join(' '))[1], asked = { locale: named ? named.text : '', fallback: last.locale || '' };
    const chain = (l) => (l ? (l.includes('_') ? [l, l.split('_')[0]] : [l]) : []);
    // A program that keeps no Locale in a variable does not say which one it asked for: its rungs are the bundles that it loaded.
    const met = named ? [] : trace.steps.flatMap((x) => x.heap.filter((o) => o.bundle).map((o) => o.bundle.locale)).filter((l) => l && !chain(asked.fallback).includes(l));
    const names = [...chain(asked.locale), ...met, ...chain(asked.fallback), ''].filter((x, k, a) => a.indexOf(x) === k);
    return names.map((l) => ({ name: base + (l ? '_' + l : ''), locale: l, file: files.includes(`${base}${l ? '_' + l : ''}.properties`), by: chain(asked.locale).includes(l) || met.includes(l) ? 'asked' : l ? 'default' : 'root', o: all.find((o) => o.bundle.locale === l) }));
  };
  PANEL.bundles = ({ trace, i, s, prev, env, r, node }) => {
    const { C, t } = env, rungs = rungsOf(trace, i), pitch = Math.min(27, (r.h - 24) / rungs.length), top = r.y + 21;
    const key = i ? /(?:(\w+)\.)?getString\("([\w.]+)"\)/.exec(trace.source[s.line - 1] || '') : null, held = key && s.stack.length ? s.stack.at(-1).vars.find((v) => v[0] === key[1]) : null;
    // The search starts in the bundle of the variable, when the drawing has it, and goes up by its parents.
    const reach = [];
    for (let at = held && held[2]; isRef(at); ) {
      const o = s.heap.find((x) => '@' + x.id === at && x.bundle);
      if (o) reach.push(o.id);
      at = o && o.bundle.parent;
    }
    const from = key && rungs.find((x) => x.o && (!reach.length || reach.includes(x.o.id)) && x.o.bundle.keys.some((k) => k[0] === key[2]));
    return rungs.map((x, k) => {
      const y = top + k * pitch, on = !!x.o, fresh = on && !(prev && prev.heap.some((o) => o.id === x.o.id)), hit = from === x, edge = hit || fresh ? C.orange : on ? C.green : C.line;
      const keys = on ? x.o.bundle.keys.map((q) => `${q[0]}=${q[1]}`).join('  ') : x.file ? (s.heap.some((o) => o.bundle) ? t('not needed', 'no hizo falta') : '') : t('no file', 'no hay archivo');
      const why = { asked: t('for the Locale that was asked for', 'por el Locale pedido'), default: t('for the default Locale', 'por el Locale por defecto'), root: t('the root, for everybody', 'la raíz, para todos') }[x.by];
      return node(`p:${x.name}`, x.name, `${x.name}.properties: ${why}. ${on ? t('It was loaded.', 'Se cargó.') : x.file ? t('It exists, and it is not loaded.', 'Existe, y no está cargado.') : t('It does not exist.', 'No existe.')}`,
        `<rect x="${r.x + 7}" y="${y}" width="${r.w - 14}" height="${pitch - 5}" rx="5" fill="${hit ? C.amber : on ? C.white : 'none'}" stroke="${edge}" stroke-width="${hit || fresh ? 2 : 1}"${x.file ? '' : ' stroke-dasharray="4 3"'}/>` + text(r.x + 14, y + pitch / 2 + 1, x.name, 10, x.file ? (on ? C.ink : C.muted) : C.muted, `font-weight="650" ${MONO}`) + text(r.x + r.w - 13, y + pitch / 2 + 1, cut(keys, 30), Math.min(9, 150 / (Math.max(1, Math.min(30, keys.length)) * 0.6)).toFixed(1), on ? C.ink : C.muted, `text-anchor="end" ${on ? MONO : ''}`)) +
        (on && k < rungs.length - 1 && x.o.bundle.parent !== null ? `<path d="M${r.x + r.w / 2 - 22} ${y + pitch - 5}V${top + rungs.findIndex((q) => q.o && '@' + q.o.id === x.o.bundle.parent) * pitch - 1}" stroke="${C.purple}" stroke-width="1.6" marker-end="url(#arrow-${C.purple.slice(1)})"/>` : '');
    }).join('');
  };

  // The modules of a project: what each one declares, as the compiler read it, and who reads whom, as the JDK resolved it.
  const cpOf = (run) => ((/(?:^|\s)(?:-cp|--class-path)\s+(\S+)/.exec(run || '') || [])[1] || '').split(':').filter(Boolean);
  function modulesOf(trace) {
    const all = new Map(trace.declared.map((m) => [m.name, { ...m }]));
    for (const s of trace.steps) for (const m of s.reads || []) if (!all.has(m.name)) all.set(m.name, { name: m.name, automatic: m.automatic, packages: [], requires: [], exports: [], opens: [], provides: [], uses: [] });
    const cp = trace.steps.filter((s) => cpOf(s.run).length).at(-1);
    if (cp) all.set('', { name: '', unnamed: true, packages: [], requires: [], exports: [], opens: [], provides: [], uses: [], holds: cpOf(cp.run) });
    const list = [...all.values()], level = (m, seen = []) => Math.max(0, ...list.filter((x) => !seen.includes(x.name) && x.requires.some((q) => q[0] === m.name)).map((x) => 1 + level(x, [...seen, m.name])));
    // A provider needs what the service is in, and nobody requires it: it goes beside the consumer. The unnamed module goes on top: nobody can require it.
    list.forEach((m) => (m.level = m.unnamed ? -1 : level(m)));
    return list;
  }
  PANEL.graph = ({ trace, i, s, prev, env, r, node }) => {
    const { C, t } = env, list = modulesOf(trace), levels = [...new Set(list.map((m) => m.level))].sort((a, b) => a - b);
    // The arrow of what is passed on goes round on the right: the module it gets to is the last one of its row.
    const passed = new Set(trace.steps.flatMap((x) => (x.reads || []).flatMap((m) => m.reads.filter((to) => list.some((d) => d.name === m.name && !d.automatic && !d.requires.some((q) => q[0] === to))))));
    const rows = levels.map((l) => list.filter((m) => m.level === l).sort((a, b) => passed.has(a.name) - passed.has(b.name)));
    const lines = (m) => m.packages.length + m.uses.length + m.provides.length + (m.holds ? m.holds.length : 0) + (m.automatic ? 1 : 0), tall = (m) => 25 + 15 * Math.max(1, lines(m)), free = r.h - 30 - rows.reduce((h, row) => h + Math.max(...row.map(tall)), 0), gap = rows.length > 1 ? Math.min(46, free / (rows.length - 1)) : 0;
    let y = r.y + 22 + Math.max(0, (free - gap * (rows.length - 1)) / 3), g = '';
    for (const row of rows) {
      const w = Math.min(190, (r.w - 16) / row.length - 34), step = (r.w - 8) / row.length;
      row.forEach((m, k) => ((m.w = w), (m.h = tall(m)), (m.x = r.x + 4 + step * (k + 0.5) - w / 2), (m.y = y)));
      y += Math.max(...row.map(tall)) + gap;
    }
    const at = (name) => list.find((m) => m.name === name), now = s.reads || [], failed = !!s.exit;
    const links = [];
    for (const m of list) {
      const real = (now.find((x) => x.name === m.name) || {}).reads || [];
      for (const [to, how] of m.requires) if (at(to)) links.push([m, at(to), how || 'direct', real.includes(to)]);
      if (!m.automatic) for (const to of real) if (at(to) && !m.requires.some((q) => q[0] === to)) links.push([m, at(to), 'implied', true]);
    }
    // The unnamed module reads all the ones that are in the run.
    const loose = list.find((m) => m.unnamed);
    if (loose && !failed && cpOf(s.run).length) for (const m of list) if (!m.unnamed && now.some((x) => x.name === m.name)) links.push([loose, m, 'unnamed', true]);
    for (const [a, b, how, real] of links) {
      const side = a.level === b.level, x1 = side ? (a.x < b.x ? a.x + a.w : a.x) : a.x + a.w / 2 + (b.x + b.w / 2 - a.x - a.w / 2) * 0.12, y1 = side ? a.y + a.h / 2 : a.y + a.h, x2 = side ? (a.x < b.x ? b.x - 2 : b.x + b.w + 2) : b.x + b.w / 2 + (a.x + a.w / 2 - b.x - b.w / 2) * 0.12 + (how === 'implied' ? 16 : 0), y2 = side ? b.y + b.h / 2 : b.y - 2;
      const far = Math.abs(a.level - b.level) > 1, ink = how === 'implied' || how === 'unnamed' ? C.orange : real ? C.purple : C.muted, bend = far ? Math.max(a.x + a.w, b.x + b.w) + 34 : 0;
      const what = /transitive/.test(how) ? 'requires ' + how : how === 'implied' || how === 'unnamed' ? t('reads', 'lee') : 'requires', tx = far ? a.x + a.w + 10 : (x1 + x2) / 2 + 6, ty = far ? a.y + a.h / 2 - 5 : (y1 + y2) / 2 + 3;
      g += node(`p:${a.name || 'unnamed'}>${b.name}`, `${a.name || t('unnamed', 'sin nombre')} > ${b.name}`, how === 'unnamed' ? t(`The class path reads ${b.name}, as it reads every module of the run. It uses what ${b.name} exports.`, `El classpath lee ${b.name}, como lee todos los módulos de la corrida. Usa lo que ${b.name} exporta.`) : how === 'implied' ? t(`${a.name} reads ${b.name} without asking for it: the module it requires passes it on, with transitive.`, `${a.name} lee ${b.name} sin pedirlo: se lo pasa el módulo que requiere, con transitive.`) : t(`${a.name} requires ${b.name}.`, `${a.name} requiere ${b.name}.`) + (real ? t(' The JDK resolved it: it reads it.', ' El JDK lo resolvió: lo lee.') : ''), `<path d="${far ? `M${(a.x + a.w).toFixed(1)} ${a.y + a.h / 2}C${bend} ${a.y + a.h / 2},${bend} ${b.y + 12},${(b.x + b.w + 2).toFixed(1)} ${b.y + 12}` : `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`}" fill="none" stroke="${ink}" stroke-width="1.8"${real ? '' : ' stroke-dasharray="5 4"'} marker-end="url(#arrow-${ink.slice(1)})"/>` + (side ? '' : text(tx.toFixed(1), ty.toFixed(1), what, 8.8, ink, 'font-weight="650"')));
    }
    for (const m of list) {
      const inRun = now.some((x) => x.name === m.name) || (m.unnamed && cpOf(s.run).length > 0), before = prev && ((prev.reads || []).some((x) => x.name === m.name) || (m.unnamed && cpOf(prev.run).length > 0)), edge = failed ? C.line : inRun ? (before ? C.green : C.orange) : C.line;
      const title = m.unnamed ? t('the unnamed module', 'el módulo sin nombre') : m.name, kind = m.automatic ? t('An automatic module: a JAR with no module-info.class, on the module path. It exports everything and reads everybody.', 'Un módulo automático: un JAR sin module-info.class, en el module path. Exporta todo y lee a todos.') : m.unnamed ? t('The unnamed module: everything that is on the class path. It reads every module, and no named module can require it.', 'El módulo sin nombre: todo lo que está en el classpath. Lee todos los módulos, y ningún módulo con nombre lo puede requerir.') : t(`The module ${m.name}.`, `El módulo ${m.name}.`);
      g += node(`p:${m.name || 'unnamed'}`, title, kind, `<rect x="${m.x.toFixed(1)}" y="${m.y.toFixed(1)}" width="${m.w.toFixed(1)}" height="${m.h}" rx="7" fill="${C.white}" stroke="${edge}" stroke-width="${edge === C.orange ? 2.2 : 1.5}"${m.unnamed || m.automatic ? ' stroke-dasharray="6 3"' : ''}/><path d="M${(m.x + 7).toFixed(1)} ${m.y.toFixed(1)}h${(m.w - 14).toFixed(1)}a7 7 0 0 1 7 7v12h-${m.w.toFixed(1)}v-12a7 7 0 0 1 7 -7z" fill="${edge === C.line ? C.muted : edge}"/>` + text((m.x + 8).toFixed(1), (m.y + 13.5).toFixed(1), title, 10.5, C.white, `font-weight="700" ${m.unnamed ? '' : MONO}`));
      let ly = m.y + 33;
      const row = (id, left, right, ink, about) => {
        g += node(`p:${m.name}/${id}`, left, about, `<rect x="${(m.x + 4).toFixed(1)}" y="${(ly - 10.5).toFixed(1)}" width="${(m.w - 8).toFixed(1)}" height="14" rx="3" fill="none"/>` + text((m.x + 9).toFixed(1), ly.toFixed(1), left, Math.min(9.6, (m.w - 24 - right.length * 5) / (Math.max(1, left.length) * 0.61)).toFixed(1), C.ink, MONO) + (right ? text((m.x + m.w - 8).toFixed(1), ly.toFixed(1), right, 8.8, ink, 'text-anchor="end" font-weight="700"') : ''));
        ly += 15;
      };
      for (const p of m.packages) {
        const out = m.exports.find((e) => e[0] === p), open = m.open || m.opens.find((e) => e[0] === p), to = out && out[1].length ? t(' to ', ' a ') + out[1].join(', ') : '';
        row(p, p, (out ? 'exports' + to : '') + (open ? (out ? ' + ' : '') + 'opens' : '') || t('closed', 'cerrado'), out || open ? C.green : C.muted, out ? t(`The package ${p} is exported${to}: its public types can be used from another module that reads this one.`, `El paquete ${p} está exportado${to}: sus tipos públicos se pueden usar desde otro módulo que lea a este.`) : open ? t(`The package ${p} is open to reflection.`, `El paquete ${p} está abierto a la reflexión.`) : t(`The package ${p} is only for this module, even its public types.`, `El paquete ${p} es solo para este módulo, también sus tipos públicos.`));
      }
      for (const u of m.uses) row('uses', u, 'uses', C.blue, t(`This module asks ServiceLoader for implementations of ${u}.`, `Este módulo le pide a ServiceLoader implementaciones de ${u}.`));
      for (const [what, by] of m.provides) row('provides', by.join(', '), 'provides', C.blue, t(`This module offers ${by.join(', ')} as an implementation of ${what}.`, `Este módulo ofrece ${by.join(', ')} como implementación de ${what}.`));
      for (const h of m.holds || []) row(h, h, '', C.ink, t(`${h} is on the class path.`, `${h} está en el classpath.`));
      if (m.automatic) row('automatic', t('automatic', 'automático'), 'exports *', C.green, kind);
    }
    /* The way from a provider to the one that uses the service, with no name on it: across, between two
       that are side by side; under the row, when another one is in the middle; from one row to the
       next, along the side where no other arrow goes; and round the left, when a row is in the middle. */
    const served = (b, a) => {
      const to = (...p) => p.map((v) => (typeof v === 'number' ? v.toFixed(1) : v)).join(' '), right = b.x + b.w / 2 >= a.x + a.w / 2, end = (m) => (right ? m.x + m.w - 14 : m.x + 14), down = b.y < a.y;
      if (a.level === b.level) {
        const between = list.some((m) => m.level === a.level && m !== a && m !== b && m.x > Math.min(a.x, b.x) && m.x < Math.max(a.x, b.x)), yy = Math.min(a.y + a.h, b.y + b.h) - 8;
        if (!between) return to('M', right ? b.x : b.x + b.w, yy, 'L', right ? a.x + a.w : a.x, yy);
        const low = Math.max(...list.filter((m) => m.level === a.level).map((m) => m.y + m.h)) + 24;
        return to('M', b.x + b.w / 2, b.y + b.h, 'C', b.x + b.w / 2, low, a.x + a.w / 2, low, a.x + a.w / 2, a.y + a.h + 2);
      }
      if (Math.abs(levels.indexOf(a.level) - levels.indexOf(b.level)) === 1) return to('M', end(b), down ? b.y + b.h : b.y, 'L', end(a), down ? a.y - 2 : a.y + a.h + 2);
      const out = Math.max(r.x + 3, Math.min(a.x, b.x) - 22);
      return to('M', b.x, b.y + 18, 'C', out, b.y + 18, out, a.y + 18, a.x - 2, a.y + 18);
    };
    /* ServiceLoader joins the ones that ask it for a service with the ones that provide it, among the
       modules of the run. A module can say that it uses one and never ask: when the code that asks is
       in sight, only its module does. */
    const files = trace.source.join('\n').split(/^(?=\/\/ \S+$)/m), asks = (m) => {
      const own = files.find((x) => new RegExp(`^\\s*(?:open\\s+)?module\\s+${(m.name || '').replace(/\./g, '\\.')}\\s*\\{`, 'm').test(x)), at = own && /^\/\/ (.*\/)?module-info\.java/.exec(own);
      return !!at && files.some((x) => x.startsWith('// ' + (at[1] || '')) && x.includes('ServiceLoader'));
    };
    const askers = list.some(asks) ? list.filter(asks) : list;
    for (const a of askers) for (const u of a.uses) for (const b of list) if (b.provides.some((p) => p[0] === u) && now.some((x) => x.name === b.name) && /^java /.test(s.run || '') && !failed) {
      g += node(`p:${b.name}=${a.name}`, 'ServiceLoader', t(`ServiceLoader found the provider of ${b.name} for ${a.name}: ${b.requires.some((x) => x[0] === a.name) ? `${a.name} does not name it` : 'neither of them names the other'}.`, `ServiceLoader encontró el proveedor de ${b.name} para ${a.name}: ${b.requires.some((x) => x[0] === a.name) ? `${a.name} no lo nombra` : 'ninguno de los dos nombra al otro'}.`), `<path d="${served(b, a)}" fill="none" stroke="${C.orange}" stroke-width="2.4" marker-end="url(#arrow-${C.orange.slice(1)})"/>`);
    }
    return g;
  };

  // What there is in the folder after each command: the sources, and one more thing each time.
  const topOf = (f) => (f.includes('/') ? f.slice(0, f.indexOf('/') + 1) : f);
  function madeOf(trace) {
    const rows = [], seen = new Set();
    trace.steps.forEach((x, k) => {
      const fresh = [...new Set(x.files.map(topOf))].filter((f) => !seen.has(f));
      if (!k || fresh.length) for (const f of fresh) rows.push({ name: f, step: k, run: x.run });
      else rows.push({ run: x.run, step: k, only: true });
      fresh.forEach((f) => seen.add(f));
    });
    return rows;
  }
  PANEL.made = ({ trace, i, s, prev, env, r, node }) => {
    const { C, t } = env, rows = madeOf(trace), pitch = Math.min(46, (r.h - 26) / rows.length);
    return rows.map((x, k) => {
      const y = r.y + 22 + k * pitch, there = x.step <= i, now = x.step === i && i > 0, bad = now && !!s.exit, h = pitch - 8, inside = x.only ? [] : s.files.filter((f) => topOf(f) === x.name).map((f) => (f === x.name ? '' : f.slice(x.name.length))).filter(Boolean);
      const tool = x.run ? x.run.split(' ')[0].split('/').pop() : '', edge = bad ? C.red : now ? C.orange : there ? C.green : C.line;
      const arrow = x.run ? `<rect x="${r.x + 8}" y="${y}" width="66" height="${h}" rx="${h / 2}" fill="${now ? (bad ? C.fail : C.amber) : there ? C.panel : 'none'}" stroke="${edge}"/>` + text(r.x + 41, y + h / 2 + 3.6, tool, 10.5, there ? C.ink : C.muted, `text-anchor="middle" font-weight="700" ${MONO}`) + `<path d="M${r.x + 76} ${y + h / 2}h16" stroke="${edge}" stroke-width="1.8" marker-end="url(#arrow-${edge.slice(1)})"/>` : '';
      const says = x.only ? (there ? (trace.steps[x.step].exit ? t('it ends with an error', 'termina con un error') : t('it runs, and leaves no file', 'corre, y no deja ningún archivo')) : '') : inside.join('  ');
      return node(`p:${x.only ? tool + x.step : x.name}`, x.name || tool, (x.run ? t(`The command: ${x.run}`, `El comando: ${x.run}`) + '. ' : t('The sources, before any command. ', 'Las fuentes, antes de cualquier comando. ')) + (x.only ? '' : t(`It is ${x.name}`, `Es ${x.name}`)), arrow + `<rect x="${r.x + 96}" y="${y}" width="${r.w - 104}" height="${h}" rx="6" fill="${x.only ? 'none' : there ? C.white : 'none'}" stroke="${x.only ? 'none' : edge}" stroke-width="${now ? 2 : 1.3}"${there ? '' : ' stroke-dasharray="4 3"'}/>` + (x.only ? '' : text(r.x + 104, y + Math.min(h / 2 + 3.5, 14), x.name, 10.5, there ? C.ink : C.muted, `font-weight="700" ${MONO}`)) + (there && says ? text(x.only ? r.x + 104 : r.x + r.w - 14, y + (x.only ? h / 2 + 3.5 : h - 6.5), cut(says, 58), Math.min(9.2, (x.only ? 280 : 284) / (Math.min(58, says.length) * 0.6)).toFixed(1), x.only && trace.steps[x.step].exit ? C.red : C.muted, x.only ? '' : `text-anchor="end" ${MONO}`) : ''));
    }).join('');
  };

  // Two functions made into one: the value that goes in, the one that runs first, what it hands to the other, and what comes out.
  /* Of two compositions, the one a step is about: the one that the last line that names it asked for,
     and from which step on what went through is its own. */
  function joinAt(trace, i, s) {
    const all = trace.joins || [], names = (line, j) => line === j.line || (j.variable && new RegExp(`\\b${j.variable}\\b`).test(trace.source[line - 1] || ''));
    if (!s || all.length < 2) return { j: all[0], from: 0 };
    for (let k = i; k > 0; k--) {
      const x = trace.steps[k], j = all.find((y) => names(x.line, y));
      if (!j) continue;
      // Its line opened a call when the first function ran.
      for (let m = k; m > 0 && (m === k || trace.steps[m].line !== x.line || trace.steps[m].call); m--) if (trace.steps[m].line === x.line && trace.steps[m].call) return { j, from: m };
      return { j, from: k };
    }
    return { j: all[0], from: 0 };
  }
  PANEL.pipe = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, { j, from } = joinAt(trace, i, s), several = (trace.joins || []).length, error = errorOf(trace);
    if (!j) return node('p:none', t('No composition', 'Ninguna composición'), t('This program does not join two functions.', 'Este programa no une dos funciones.'), '');
    const y0 = r.y + (r.whole ? 30 : 20), W = [42, 52, 42, 52, 42], gap = (r.w - 12 - W.reduce((a, b) => a + b, 0)) / 4, X = W.map((_, k) => r.x + 6 + W.slice(0, k).reduce((a, b) => a + b + gap, 0)), y1 = y0 + 25, h = 26;
    const run = (q) => {
      const f = (trace.functions || []).find((x) => x.variable === q[0]);
      const v = f && s ? valuesOf(trace, i, f) : null;
      return v && v.k >= from ? v : null;
    };
    const a = run(j.first), b = run(j.second), size = (str, w) => Math.min(9.8, (w - 5) / (Math.max(1, str.length) * 0.6)).toFixed(1);
    const at = [a && a.in, null, a && a.out !== '…' && a.out, null, b && b.out !== '…' && b.out], types = [j.first[1], '', j.first[2], '', j.second[2]];
    let g = node('p:text', j.text, t(`${j.text}: ${j.first[0]} runs first, and what it gives goes into ${j.second[0]}.`, `${j.text}: primero corre ${j.first[0]}, y lo que da entra en ${j.second[0]}.`), text(r.x + r.w / 2, y0 + 8, j.text, 10.6, C.blue, `text-anchor="middle" font-weight="700" ${MONO}`));
    [0, 2, 4].forEach((k) => {
      const on = !!at[k], bad = k === 2 && !j.fits, str = on ? at[k] : types[k];
      g += node(['p:in', '', 'p:middle', '', 'p:out'][k], str, k === 0 ? t(`What goes in: ${types[0]}.`, `Lo que entra: ${types[0]}.`) : k === 4 ? t(`What comes out: ${types[4]}.`, `Lo que sale: ${types[4]}.`) : bad ? t(`${j.first[0]} gives ${types[2]}, and ${j.second[0]} receives ${j.second[1]}.`, `${j.first[0]} da ${types[2]}, y ${j.second[0]} recibe ${j.second[1]}.`) : t(`What ${j.first[0]} hands to ${j.second[0]}: ${types[2]}.`, `Lo que ${j.first[0]} le pasa a ${j.second[0]}: ${types[2]}.`), `<rect x="${X[k]}" y="${y1}" width="${W[k]}" height="${h}" rx="11" fill="${bad ? C.fail : on ? C.mint : C.panel}" stroke="${bad ? C.red : on ? C.green : C.blue}" stroke-width="1.5"/>` + text(X[k] + W[k] / 2, y1 + h / 2 + 3.3, str, size(str, W[k]), on ? C.ink : bad ? C.red : C.blue, `text-anchor="middle" font-weight="650" ${MONO}`));
    });
    [[1, j.first, a], [3, j.second, b]].forEach(([k, q, v]) => {
      const now = v && v.k === i;
      g += node('p:' + q[0], q[0], t(`${q[0]}: ${q[1]} in, ${q[2]} out.`, `${q[0]}: entra ${q[1]}, sale ${q[2]}.`), `<rect x="${X[k]}" y="${y1 - 3}" width="${W[k]}" height="${h + 6}" rx="5" fill="${now ? C.amber : C.white}" stroke="${v ? C.orange : C.line}" stroke-width="${now ? 2 : 1.4}"/>` + text(X[k] + W[k] / 2, y1 + h / 2 + 3.4, q[0], size(q[0], W[k]), C.ink, `text-anchor="middle" font-weight="700" ${MONO}`));
    });
    [0, 1, 2, 3].forEach((k) => {
      const x = X[k] + W[k] + 0.5, bad = k === 2 && !j.fits;
      g += bad ? text(x + gap / 2, y1 + h / 2 + 4, '✗', 11, C.red, 'text-anchor="middle" font-weight="700"') : `<path d="M${x} ${y1 + h / 2}h${gap - 1}" stroke="${C.orange}" stroke-width="1.8"/>`;
    });
    if (several > 1) g += text(r.x + r.w - 9, r.y + 13, t(`${trace.joins.indexOf(j) + 1} of ${several}, line ${j.line}`, `${trace.joins.indexOf(j) + 1} de ${several}, línea ${j.line}`), 8.8, C.muted, 'text-anchor="end"');
    const end = !j.fits ? t(`${j.first[0]} gives ${j.first[2]}, ${j.second[0]} wants ${j.second[1]}`, `${j.first[0]} da ${j.first[2]}, ${j.second[0]} quiere ${j.second[1]}`) : error ? stopped(error, t) : t(`first ${j.first[0]}, then ${j.second[0]}`, `primero ${j.first[0]}, después ${j.second[0]}`);
    return g + node('p:result', end, end, verdict(r, C, end, j.fits && !error ? C.green : C.red));
  };

  // ---- The panels of the streams.

  /* The pipeline a step is about: the one whose terminal operation runs in it, with how much of it is
     done; if none does, the last one that ran or that was put together; if there is none, the first one. */
  function pipeAt(trace, i, s) {
    const all = trace.pipes || [];
    if (s && s.pipe) return { p: all[s.pipe.pipe], run: s.pipe, n: s.shown === undefined ? s.pipe.events.length : s.shown, done: s.shown === undefined };
    for (let k = s ? i : -1; k >= 0; k--) {
      const step = trace.steps[k], made = all.find((q) => q.variable && step.line >= q.line && step.line <= q.to);
      if (step.pipe) return { p: all[step.pipe.pipe], run: step.pipe, n: step.pipe.events.length, done: true };
      if (made) return { p: made, run: null, n: 0, made: true };
    }
    return { p: all[0], run: null, n: 0 };
  }
  // Which pipeline the panel shows, when the program runs more than one: each one has its terminal operation.
  const whichPipe = (c, p) => {
    const all = (c.trace.pipes || []).filter((x) => x.stations.at(-1).kind === 'end'), k = all.indexOf(p) + 1, line = p.stations.at(-1).line;
    return all.length < 2 || !k ? '' : text(c.r.x + c.r.w - 9, c.r.y + (c.r.whole ? 8 : 13), c.env.t(`${k} of ${all.length}, line ${line}`, `${k} de ${all.length}, línea ${line}`), 8.8, c.env.C.muted, 'text-anchor="end"');
  };
  const noPipe = ({ r, node, env: { C, t } }) => node('p:none', t('No stream', 'Ningún stream'), t('This program puts no stream together.', 'Este programa no arma ningún stream.'), text(r.x + r.w / 2, r.y + r.h / 2 + 4, t('this program has no stream', 'este programa no tiene ningún stream'), 10.5, C.muted, 'text-anchor="middle"'));
  const bareText = (v) => String(v).replace(/^"(.*)"$/, '$1');
  // A result as it prints: a text, a list with its elements, a map with its keys.
  const plain = (r) => (r === undefined || r === null ? '' : typeof r === 'string' ? bareText(r) : r.fails ? r.fails : r.list ? `[${r.list.map(bareText).join(', ')}]` : `{${r.map.map(([k, v]) => `${bareText(k)}=${plain(v)}`).join(', ')}}`);
  /* What each station has let out after n events: an element keeps the column of the one it comes from,
     until a station gives them in another order or in another number. */
  function travel(p, run, n) {
    const rows = p.stations.map(() => []), last = p.stations.length - 2;
    let now = null;
    (run ? run.events.slice(0, n) : []).forEach(([a, v, , part]) => {
      const from = a > 0 ? rows[a - 1].at(-1) : null, same = from && !['holds', 'many'].includes(p.stations[a].does);
      const chip = { v: v === null ? from.v : v, drop: v === null, col: same ? from.col : rows[a].length, from, a, part };
      rows[a].push(chip);
      now = chip;
      if (a === last && v !== null) rows[a + 1].push({ v, part, col: chip.col, from: chip, a: a + 1 });
    });
    return { rows, now, last };
  }
  // What has just happened inside a pipeline, in a few words.
  function passed(trace, s, t) {
    const p = trace.pipes[s.pipe.pipe], { now, last } = travel(p, s.pipe, s.shown), end = p.stations.at(-1);
    if (!now) return t(`${end.name} asks for the elements`, `${end.name} pide los elementos`);
    const v = bareText(now.v), name = p.stations[now.a].name, next = p.stations[now.a + 1];
    if (now.drop) return t(`${v} stays in ${name}`, `${v} se queda en ${name}`);
    if (now.a === last) return t(`${v} gets to ${end.name}`, `${v} llega a ${end.name}`);
    if (next && next.does === 'holds') return t(`${v} waits in ${next.name}`, `${v} espera en ${next.name}`);
    if (now.a === 0) return t(`${v} comes out of the source`, `${v} sale de la fuente`);
    return t(`${v} comes out of ${name}`, `${v} sale de ${name}`);
  }
  // How it ended, in a few words.
  function ended(run, p, t) {
    if (run.fails) return run.fails.replace(/^.*\.(\w+)(:.*)?$/s, '$1').replace(/:.*$/s, '');
    if (run.result !== undefined && run.result !== null) return t('result: ', 'resultado: ') + cut(plain(run.result), 34);
    return run.events.length ? t('there are no more elements', 'no hay más elementos') : t('no element had to travel', 'ningún elemento tuvo que viajar');
  }
  const chipText = (x, y, w, h, v, fill, edge, ink, more = '') => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(7, h / 2).toFixed(1)}" fill="${fill}" stroke="${edge}" stroke-width="1.3" ${more}/>` + text((x + w / 2).toFixed(1), (y + h / 2 + 3.2).toFixed(1), v, Math.min(9.6, (w - 5) / (Math.max(1, v.length) * 0.6)).toFixed(1), ink, `text-anchor="middle" font-weight="650" ${MONO}`);
  // The stations of a pipeline, one under the other, and what has come out of each one. The element that has just moved is the orange one.
  PANEL.stream = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, { p: found, run, n, done, made } = pipeAt(trace, i, s), error = (trace.errors || [])[0];
    // The operation that the compiler did not find, by the name its message gives.
    const lostName = error && /^compiler\.err\.cant\.(resolve|apply)/.test(error.code) && (/method (?:<[^>]*>)?(\w+)\(/.exec(error.message) || [])[1], unknown = (q) => !!error && q.name === lostName && /cant\.resolve/.test(error.code) && q.line === error.line;
    const p = (error && (trace.pipes || []).find((x) => x.stations.some((q) => q.line === error.line))) || found;
    if (!p) return noPipe(c);
    const { rows, now } = travel(p, run, n), whole = travel(p, run, Infinity), open = p.stations.at(-1).kind !== 'end', count = p.stations.length + (open ? 1 : 0);
    const y0 = r.y + (r.whole ? 10 : 19), pitch = Math.min(29, (r.y + r.h - y0 - 24) / count), h = pitch - 5, cols = Math.max(3, ...whole.rows.flat().map((x) => x.col + 1)), X = r.x + 76, cw = Math.min(46, (r.w - 82) / cols), seen = new Map(), mid = (chip) => X + (chip.col + 0.5) * cw, yOf = (a) => y0 + a * pitch + 2.5;
    let g = '', lines = '', chips = '';
    p.stations.forEach((q, a) => {
      const k = (seen.get(q.name) || 0) + 1, id = q.name + (k > 1 ? k : ''), bad = unknown(q), here = !done && now && now.a === a;
      seen.set(q.name, k);
      const says = { source: t('The source: it gives the elements, one at a time.', 'La fuente: da los elementos, de a uno.'), end: t('The terminal operation: it is the one that asks for the elements.', 'La operación terminal: es la que pide los elementos.'), middle: q.does === 'drops' ? t('An intermediate operation: some elements go on, others stay here.', 'Una operación intermedia: unos elementos siguen, otros se quedan acá.') : q.does === 'holds' ? t('An intermediate operation that needs all the elements before giving the first one.', 'Una operación intermedia que necesita todos los elementos antes de dar el primero.') : t('An intermediate operation: every element that goes in gives what comes out.', 'Una operación intermedia: cada elemento que entra da lo que sale.') }[q.kind];
      g += node('p:' + id, q.text, `${q.text}. ${says}`, `<rect x="${r.x + 5}" y="${yOf(a) - 1.5}" width="${r.w - 10}" height="${h + 3}" rx="6" fill="${bad ? C.fail : here ? C.panel : C.white}" stroke="${bad ? C.red : here ? C.orange : C.line}" stroke-width="${here || bad ? 1.6 : 1}"/>` + text(r.x + 11, (yOf(a) + h / 2 + 3.4).toFixed(1), q.name, Math.min(10, 60 / (q.name.length * 0.6)).toFixed(1), bad ? C.red : q.kind === 'end' ? C.green : q.kind === 'source' ? C.purple : C.blue, `font-weight="700" ${MONO}`));
    });
    if (open) g += node('p:none', t('No terminal operation', 'Sin operación terminal'), t('Nothing asks for the elements: the pipeline is only put together.', 'Nada pide los elementos: la cadena solo está armada.'), `<rect x="${r.x + 5}" y="${yOf(count - 1) - 1.5}" width="${r.w - 10}" height="${h + 3}" rx="6" fill="none" stroke="${C.muted}" stroke-dasharray="4 3"/>` + text(r.x + r.w / 2, yOf(count - 1) + h / 2 + 3.4, t('no terminal operation yet', 'todavía sin operación terminal'), 9.4, C.muted, 'text-anchor="middle"'));
    rows.forEach((row, a) => {
      row.forEach((x) => {
        const cur = !done && (x === now || (now && x.from === now)), waits = p.stations[a + 1] && p.stations[a + 1].does === 'holds' && !rows[a + 1].length;
        if (x.from) lines += `<path d="M${mid(x.from).toFixed(1)} ${yOf(x.from.a) + h}L${mid(x).toFixed(1)} ${yOf(a)}" stroke="${cur ? C.orange : C.line}" stroke-width="${cur ? 2 : 1.2}"/>`;
        const said = bareText(x.v);
        chips += x.drop ? text(mid(x).toFixed(1), (yOf(a) + h / 2 + 4).toFixed(1), '✗', 11, C.red, 'text-anchor="middle" font-weight="700"') : chipText(X + x.col * cw + 1.5, yOf(a), cw - 3, h, said, cur ? C.amber : C.mint, cur ? C.orange : C.green, C.ink);
        if (waits) chips += chipText(X + x.col * cw + 1.5, yOf(a + 1), cw - 3, h, '…', C.panel, C.muted, C.muted, 'stroke-dasharray="3 3"');
      });
    });
    g += whichPipe(c, p);
    const end = error ? (p.stations.some(unknown) ? t('the compiler does not find this operation', 'el compilador no encuentra esta operación') : stopped(error, t)) : !run ? (open || made ? t('nothing has moved', 'nada se movió') : t('it has not run yet', 'todavía no corrió')) : done ? ended(run, p, t) : passed(trace, s, t);
    return g + lines + (chips ? node('p:now', end, `${end}.`, chips) : '') + node('p:result', end, end, verdict(r, C, end, error || (run && done && run.fails) ? C.red : done ? C.green : now ? C.orange : C.muted));
  };

  // What a terminal operation has after each element that gets to it: a number that grows, or a map with a box per key.
  PANEL.gather = (c) => {
    const { trace, i, s, env, r, node } = c, { C, t } = env, { p, run, n, done } = pipeAt(trace, i, s);
    if (!p) return noPipe(c);
    const { rows, now } = travel(p, run, n), whole = travel(p, run, Infinity), came = rows.at(-1), all = whole.rows.at(-1), y0 = r.y + (r.whole ? 12 : 20), end = p.stations.at(-1), X = r.x + 58, cw = Math.min(40, (r.w - 64) / Math.max(3, all.length)), h = 18;
    const last = came.at(-1), part = done && run && run.result !== undefined ? run.result : last && last.part, grows = all.some((x) => typeof x.part === 'string');
    let g = node('p:came', t('What gets there', 'Lo que llega'), t(`The elements that get to ${end.name}, in order.`, `Los elementos que llegan a ${end.name}, en orden.`), text(r.x + 9, y0 + 12.5, t('arrive', 'llegan'), 9.4, C.muted) + came.map((x, k) => chipText(X + k * cw, y0, cw - 3, h, bareText(x.v), !done && x === last ? C.amber : C.mint, !done && x === last ? C.orange : C.green, C.ink)).join(''));
    if (grows) {
      g += node('p:sofar', t('What it has', 'Lo que tiene'), t(`What ${end.name} has after each element.`, `Lo que tiene ${end.name} después de cada elemento.`), text(r.x + 9, y0 + 52.5, t('it has', 'tiene'), 9.4, C.muted) + came.map((x, k) => `<path d="M${X + k * cw + cw / 2 - 1.5} ${y0 + h + 1}v19" stroke="${x === last && !done ? C.orange : C.line}" stroke-width="1.6"/>` + (k ? `<path d="M${X + k * cw - 4} ${y0 + 49}h5" stroke="${C.muted}" stroke-width="1.6"/>` : '') + chipText(X + k * cw, y0 + 39, cw - 3, 21, plain(x.part).replace(/^Optional\w*\[(.*)\]$/, '$1'), x === last ? C.amber : C.white, x === last ? C.orange : C.line, C.ink)).join(''));
      if (came.some((x) => /^Optional/.test(x.part))) g += text(r.x + r.w / 2, y0 + 78, t('inside an Optional', 'adentro de un Optional'), 9.4, C.muted, 'text-anchor="middle"');
    } else {
      // The one that made it fail did not get in: what there was stays on screen.
      const failed = !!(run && done && run.fails) || !!(part && part.fails), held = failed && came.length > 1 ? came.at(-2).part : part;
      const map = held && held.map ? held.map : [], y1 = y0 + h + 10, most = Math.max(1, ...all.map((x) => (x.part && x.part.map ? x.part.map.length : 1))), rh = Math.min(26, (r.y + r.h - y1 - 24) / most);
      const before = came.length > 1 ? came.at(-2).part : null, old = new Map(((before && before.map) || []).map(([k, v]) => [k, JSON.stringify(v)]));
      map.forEach(([k, v], m) => {
        const y = y1 + m * rh, fresh = !done && !failed && old.get(k) !== JSON.stringify(v), key = bareText(k), list = v && v.list;
        g += node('p:' + key, key, t(`The key ${key}: ${plain(v)}.`, `La clave ${key}: ${plain(v)}.`), `<rect x="${r.x + 6}" y="${y}" width="${r.w - 12}" height="${rh - 4}" rx="5" fill="${C.white}" stroke="${fresh ? C.orange : C.line}" stroke-width="${fresh ? 1.8 : 1}"/><rect x="${r.x + 6}" y="${y}" width="46" height="${rh - 4}" rx="5" fill="${C.blue}"/>` + text(r.x + 29, y + (rh - 4) / 2 + 3.3, cut(key, 8), 9.4, C.white, `text-anchor="middle" font-weight="700" ${MONO}`) + (list ? list.map((x, q) => chipText(X + q * Math.min(44, (r.w - 68) / list.length), y + 2.5, Math.min(44, (r.w - 68) / list.length) - 3, rh - 9, bareText(x), fresh && q === list.length - 1 ? C.amber : C.mint, fresh && q === list.length - 1 ? C.orange : C.green, C.ink)).join('') : text(X + 2, y + (rh - 4) / 2 + 3.5, cut(plain(v), 30), 10.2, C.ink, `font-weight="650" ${MONO}`)));
      });
      if (!map.length && !failed) g += text(r.x + r.w / 2, y1 + 22, t('no key yet', 'todavía ninguna clave'), 10, C.muted, 'text-anchor="middle"');
      if (last && !done && last.part && last.part.list) g += chipText(r.x + 8, y1, r.w - 16, 20, plain(last.part), C.white, C.orange, C.ink);
      if (failed) g += text(r.x + r.w / 2, y1 + map.length * rh + 14, /Duplicate key/.test((run && run.fails) || '') || (part && /^IllegalState/.test(part.fails)) ? t('the key was already there', 'la clave ya estaba') : t('an exception cut it here', 'acá lo cortó una excepción'), 10, C.red, 'text-anchor="middle" font-weight="650"');
    }
    g += whichPipe(c, p);
    const says = !run ? t('it has not run yet', 'todavía no corrió') : done ? ended(run, p, t) : passed(trace, s, t);
    return g + node('p:result', says, says, verdict(r, C, says, run && done && run.fails ? C.red : done ? C.green : now ? C.orange : C.muted));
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
    // The arrows of the threads that did not move are drawn lighter.
    let faint = false;
    // A value in its box: a primitive as it prints, null, or the dot an arrow starts from. owner is
    // the place of the object the box is in, for a field or an element.
    const valueBox = (x, y, w, h, v, changed, owner, label) => {
      const fill = changed ? C.amber : v === 'null' ? C.panel : C.mint, stroke = changed ? C.orange : C.line;
      let inner;
      if (isRef(v)) {
        // With labels, the declared type goes at the start of the arrow: it is what the compiler sees of the object.
        const said = lay.show.labels && label && w >= 50 ? cut(label, Math.floor((w - 20) / 4.6)) : '', dot = said ? x + w - 8 : x + w / 2;
        inner = `<circle cx="${dot}" cy="${y + h / 2}" r="4" fill="${C.purple}"/>` + (said ? `<rect x="${x + 2.5}" y="${y + h / 2 - 6.5}" width="${w - 17}" height="13" rx="3" fill="${C.blue}"/>` + text(x + 2.5 + (w - 17) / 2, y + h / 2 + 2.8, said, 7.6, C.white, `text-anchor="middle" font-weight="700" ${MONO}`) : '');
        arrows.push([dot, y + h / 2, +v.slice(1), owner, faint]);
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
    // With threads, the lines where a thread waits and the ones with a call open in any stack.
    const waiting = new Set(s.threads ? s.stack.filter((f, n) => (s.stack[n + 1] && s.stack[n + 1].of === f.of) || /WAITING|BLOCKED/.test(s.threads[f.of].state)).map((f) => f.line) : s.stack.slice(0, -1).map((f) => f.line));
    const rows = rowsOfCode(trace.source), pitch = Math.min(15.4, (CODE.h - (trace.others && trace.others.length ? 26 : 12)) / rows.total);
    // The lines of a program of several files can be closer together.
    const rise = trace.project ? pitch * 0.76 : 11.5;
    let code = `<rect x="${CODE.x}" y="${CODE.y}" width="${CODE.w}" height="${CODE.h}" rx="8" fill="${C.white}" stroke="${C.line}"/>`;
    trace.source.forEach((_, n) => {
      const line = n + 1, { at, parts } = rows.lines[n], y = CODE.y + 18 + at * pitch, tall = pitch * parts.length;
      if (line === s.line) code += `<rect x="${CODE.x + 3}" y="${(y - rise).toFixed(1)}" width="${CODE.w - 6}" height="${tall}" fill="${C.amber}"/><rect x="${CODE.x + 3}" y="${(y - rise).toFixed(1)}" width="3" height="${tall}" fill="${C.orange}"/>`;
      else if (waiting.has(line)) code += `<rect x="${CODE.x + 3}" y="${y - 11.5}" width="${CODE.w - 6}" height="${tall}" fill="${C.mint}"/>`;
      code += text(CODE.x + 20, y, line, 8.5, C.muted, `text-anchor="end" ${MONO}`);
      parts.forEach((src, k) => (code += text(CODE.x + 28, y + k * pitch, src, trace.project ? Math.min(11.8, pitch * 0.9).toFixed(1) : 11.8, trace.project ? (src.startsWith('// ') ? C.blue : C.ink) : ran.has(line) || waiting.has(line) ? C.ink : C.muted, `class="mem-pre" ${MONO}`)));
    });
    g += node('code', t('Code', 'Código'), t('The code of the program. The orange line is the one that has just run; grey lines have not run yet.', 'El código del programa. La línea naranja es la que acaba de ejecutarse; las grises todavía no corrieron.'), code);
    if (s.line) {
      const { at, parts } = rows.lines[s.line - 1], y = CODE.y + 18 + at * pitch;
      g += node('line', t(`Line ${s.line}`, `Línea ${s.line}`), trace.project ? t(`javac stops at line ${s.line}.`, `javac se detiene en la línea ${s.line}.`) : s.threads ? turn(s, t) : s.left ? t(`The exception gets here: line ${s.line} was waiting for a call to end, and it is not going to.`, `La excepción llega acá: la línea ${s.line} esperaba que terminara una llamada, y no va a terminar.`) : half && s.pipe ? t(`Line ${s.line} is running, as part of the pipeline.`, `La línea ${s.line} está corriendo, como parte de la cadena.`) : half ? t(`Line ${s.line} is running: the tape shows how far its expression has got.`, `La línea ${s.line} está corriendo: la cinta muestra hasta dónde llegó su expresión.`) : t(`Line ${s.line} has just run: the drawing shows memory right after it.`, `La línea ${s.line} acaba de ejecutarse: el dibujo muestra la memoria justo después.`), `<rect x="${CODE.x + 3}" y="${(y - rise).toFixed(1)}" width="${CODE.w - 6}" height="${pitch * parts.length}" fill="none" stroke="${C.orange}" stroke-width="0"/>`);
    }
    // In a lesson about flow, the pointer says where it goes when it is not to the line below.
    const next = s.stack.length ? s.stack[s.stack.length - 1].line : 0;
    if (['flow', 'turns'].includes(lay.show.panel) && s.line && next && next !== s.line && !s.call) {
      const between = trace.source.slice(s.line, next - 1).some((l) => /[^\s{}]/.test(l));
      if (next < s.line || between) {
        const yOf = (n) => CODE.y + 14.5 + rows.lines[n - 1].at * pitch, x = CODE.x + CODE.w - 18;
        g += `<path d="M${x} ${yOf(s.line)}h8a4 4 0 0 1 4 4V${yOf(next)}h-10" fill="none" stroke="${C.orange}" stroke-width="1.8" stroke-linejoin="round" marker-end="url(#arrow-${C.orange.slice(1)})"/>`;
      }
    }
    const L = lay.lanes, waits = [];
    // With threads: a stack for each one, with its name, its state and the line it is at, side by side.
    if (L) {
      g += node('stack', t('Stacks', 'Pilas'), t('One stack for each thread. The heap is one, and all of them share it.', 'Una pila por cada hilo. El montón es uno solo, y lo comparten todos.'), `<rect x="${STACK.x}" y="${STACK.y}" width="${STACKS_W}" height="${STACK.h}" rx="8" fill="${C.glass}" stroke="${C.line}"/>`);
      const color = { RUNNABLE: C.green, BLOCKED: C.red, WAITING: C.blue, TIMED_WAITING: C.blue };
      s.threads.forEach((th, k) => {
        const x = STACK.x + 4 + k * (L.w + 4), y = STACK.y + 5, over = th.state === 'TERMINATED', moved = k === s.moved && i > 0, ink = color[th.state] || C.muted, name = laneName(th.name);
        const about = over ? t('it has ended', 'terminó') : th.joins !== undefined ? t(`waits for ${laneName(s.threads[th.joins].name)}`, `espera a ${laneName(s.threads[th.joins].name)}`) : th.at ? t(`line ${th.at}`, `línea ${th.at}`) : '';
        const size = (str, max) => Math.min(max, (L.w - 10) / (str.length * 0.62)).toFixed(1);
        g += node(`t:${k}`, name, t(`The thread ${th.name}: ${th.state}.`, `El hilo ${th.name}: ${th.state}.`) + (th.virtual ? t(' It is a virtual thread', ' Es un hilo virtual') + (th.carrier ? t(`, mounted on carrier ${th.carrier}.`, `, montado en el portador ${th.carrier}.`) : t(', on no carrier now.', ', ahora sin portador.')) : ''),
          `<rect x="${x.toFixed(1)}" y="${y}" width="${L.w.toFixed(1)}" height="${L.h}" rx="7" fill="${over ? 'none' : C.white}" fill-opacity="0.55" stroke="${moved ? C.orange : C.line}" stroke-width="${moved ? 2 : 1}"${over ? ' stroke-dasharray="4 3"' : ''}/>` +
          text((x + L.w / 2).toFixed(1), y + 13, name, size(name, 11), moved ? C.orange : over ? C.muted : C.ink, `text-anchor="middle" font-weight="700" ${MONO}`) +
          `<rect x="${(x + 4).toFixed(1)}" y="${y + 17.5}" width="${(L.w - 8).toFixed(1)}" height="12.5" rx="6" fill="${ink}"/>` + text((x + L.w / 2).toFixed(1), y + 26.8, th.state, size(th.state, 8.2), C.white, `text-anchor="middle" font-weight="700" ${MONO}`) +
          text((x + L.w / 2).toFixed(1), y + 40, about, size(about, 8.8), C.muted, 'text-anchor="middle"'));
        if (th.waits) waits.push([x + L.w - 4, y + 24, +th.waits.slice(1)]);
        let fy = y + LANE_HEAD;
        const own = s.stack.map((f, fi) => [f, fi]).filter(([f]) => f.of === k), older = prev ? prev.stack.filter((f) => f.of === k) : [];
        faint = k !== s.moved;
        own.forEach(([f, fi], n) => {
          const fx = x + 4, w = L.w - 8, h = laneFrame(f), top = n === own.length - 1;
          g += `<rect x="${fx.toFixed(1)}" y="${fy}" width="${w.toFixed(1)}" height="${h}" rx="5" fill="${C.white}" stroke="${top ? C.green : C.line}" stroke-width="${top ? 1.4 : 1}"/>` + text((fx + 5).toFixed(1), fy + 13, cut(f.method, Math.floor((w - 8) / 6.1)), 10, top ? C.green : C.muted, `font-weight="650" ${MONO}`);
          f.vars.forEach((v, vi) => {
            const ry = fy + 18 + vi * 21, before = older[n] && older[n].method === f.method ? older[n].vars.find((p) => p[0] === v[0]) : null, bw = isRef(v[2]) ? 22 : Math.min(50, w * 0.5);
            g += text((fx + 5).toFixed(1), ry + 13, cut(v[0], Math.floor((w - bw - 8) / 6)), 10, C.ink, MONO);
            g += node(`v:${fi}:${v[0]}`, `${v[1]} ${v[0]}`, t(`Variable ${v[0]}, declared ${v[1]}, in the frame of ${f.method}, on the stack of the thread ${name}: no other thread sees it. It holds ${holds(v[2])}.`, `Variable ${v[0]}, declarada ${v[1]}, en el marco de ${f.method}, en la pila del hilo ${name}: ningún otro hilo la ve. Guarda ${holds(v[2])}.`), valueBox(+(fx + w - bw - 3).toFixed(1), ry + 1, +bw.toFixed(1), 18, v[2], !!prev && (!before || before[2] !== v[2]), undefined, v[1]));
          });
          fy += h + 5;
        });
        faint = false;
      });
      // The carriers of the virtual threads: the few threads of the system they take turns on.
      if (L.virtual) {
        const y = STACK.y + STACK.h - 38, free = t('free', 'libre');
        let body = `<rect x="${STACK.x + 4}" y="${y}" width="${STACKS_W - 8}" height="33" rx="6" fill="${C.white}" fill-opacity="0.55" stroke="${C.line}"/>` + text(STACK.x + 10, y + 13, t('CARRIERS', 'PORTADORES'), 8.5, C.blue, `letter-spacing="1" font-weight="700" ${MONO}`) + text(STACK.x + 10, y + 27, t('carrier threads', 'hilos portadores'), 8.5, C.muted);
        for (const c of [1, 2]) {
          const on = s.threads.find((th) => th.carrier === c), was = prev && (prev.threads.find((th) => th.carrier === c) || {}).name, x = STACK.x + 92 + (c - 1) * 90, changed = !!prev && was !== (on ? on.name : undefined);
          body += `<rect x="${x}" y="${y + 3}" width="84" height="27" rx="6" fill="${changed ? C.amber : on ? C.mint : C.panel}" stroke="${changed ? C.orange : C.line}" stroke-width="${changed ? 2 : 1}"/>` + text(x + 7, y + 20, c, 9, C.muted, `font-weight="700" ${MONO}`) + text(x + 46, y + 20.5, on ? cut(on.name, 9) : free, 11, on ? C.ink : C.muted, `text-anchor="middle" ${on ? 'font-weight="700" ' + MONO : ''}`);
        }
        g += node('carriers', t('Carrier threads', 'Hilos portadores'), t('The carriers: threads of the system on which the virtual threads take turns. The recording fixes them at two; the JDK uses, by default, as many as processors.', 'Los portadores: hilos del sistema en los que los hilos virtuales se turnan. La grabación los fija en dos; el JDK usa, si nadie le dice otra cosa, tantos como procesadores.'), body);
      }
    }
    // What the folder has besides what fits here.
    if (trace.others && trace.others.length) g += text(CODE.x + 10, CODE.y + CODE.h - 5, cut(t('and also: ', 'y además: ') + trace.others.join(', '), 74), 8, C.muted, '');
    // The stack: one frame per call in progress, the oldest on top, one box per variable.
    let stack = L || lay.project ? '' : `<rect x="${STACK.x}" y="${STACK.y}" width="${STACK.w}" height="${STACK.h}" rx="8" fill="${C.glass}" stroke="${C.line}"/>`;
    if (!L && !lay.project) g += node('stack', t('Stack', 'Pila'), t('The stack: one frame for every call in progress. A frame keeps the local variables of its call, and goes away when the call ends.', 'La pila: un marco por cada llamada en curso. Un marco guarda las variables locales de su llamada, y se va cuando la llamada termina.'), stack);
    let fy = STACK.y + 8;
    if (!L) s.stack.forEach((f, fi) => {
      const size = f.size ?? f.vars.length, top = fi === s.stack.length - 1 - (s.left || 0), x = STACK.x + 6, w = STACK.w - 12, h = 24 + 28 * size + (size ? 2 : 6);
      // A frame the exception has just gone through: it is no longer there.
      if (f.ghost) {
        g += `<rect x="${x}" y="${fy}" width="${w}" height="${h}" rx="6" fill="none" stroke="${C.red}" stroke-width="1.4" stroke-dasharray="5 4"/>` + text(x + 8, fy + 15, f.method, 11, C.muted, `font-weight="650" ${MONO}`) + text(x + w - 8, fy + 15, t('gone', 'se fue'), 9.5, C.red, 'text-anchor="end" font-weight="650"');
        fy += h + 8;
        return;
      }
      g += `<rect x="${x}" y="${fy}" width="${w}" height="${h}" rx="6" fill="${C.white}" stroke="${top ? C.green : C.line}" stroke-width="${top ? 1.5 : 1}"/>` + text(x + 8, fy + 15, f.method, 11, top ? C.green : C.muted, `font-weight="650" ${MONO}`);
      f.vars.forEach((v, vi) => {
        const ry = fy + 22 + vi * 28;
        const before = prev && prev.stack[fi] && prev.stack[fi].method === f.method ? prev.stack[fi].vars.find((p) => p[0] === v[0]) : null;
        const changed = !!prev && (!before || before[2] !== v[2]);
        g += text(x + 8, ry + 9, cut(v[1], 13), v[1].length > 11 ? 7.3 : 8.5, C.blue, MONO) + text(x + 8, ry + 21, cut(v[0], 10), 11, C.ink, MONO);
        g += node(`v:${fi}:${v[0]}`, `${v[1]} ${v[0]}`, t(`Variable ${v[0]}, declared ${v[1]}, in the frame of ${f.method}. It holds ${holds(v[2])}.`, `Variable ${v[0]}, declarada ${v[1]}, en el marco de ${f.method}. Guarda ${holds(v[2])}.`), valueBox(x + w - 66, ry + 4, 60, 20, v[2], changed, undefined, v[1]));
      });
      fy += h + 8;
    });
    // The heap: one box per object, with its class and one box per field.
    if (lay.heapH) g += node('heap', t('Heap', 'Montón'), t('The heap: where objects live. An object stays here while something can reach it, whatever method created it.', 'El montón: donde viven los objetos. Un objeto sigue acá mientras algo pueda alcanzarlo, sin importar qué método lo creó.'), `<rect x="${lay.x0}" y="${HEAP.y}" width="${lay.heapW}" height="${lay.heapH}" rx="8" fill="${C.glass}" stroke="${C.line}"/>`);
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
      g += `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8" fill="${C.glass}" stroke="${C.line}"/>` + caption(r, env, lay.show.panel) + orNothing(PANEL[lay.show.panel]({ trace, i: at, s, prev, env, r, node, show: lay.show }), r, env);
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
    // One box of a collection: an element with its text, or its arrow when it is an object of the program.
    const cell = (id, label, info, x, y, w, h, v, changed, owner) => {
      if (isRef(v)) return node(id, label, info, valueBox(x, y, w, h, v, changed, owner));
      const spare = v === undefined;
      return node(id, label, info, `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="4" fill="${spare ? 'none' : changed ? C.amber : v === 'null' ? C.panel : C.mint}" stroke="${spare ? C.muted : changed ? C.orange : C.line}" stroke-width="${changed && !spare ? 2 : 1}"${spare ? ' stroke-dasharray="2.5 2.5"' : ''}/>` + (spare ? '' : text((x + w / 2).toFixed(1), y + h / 2 + 3.4, v, Math.min(10.5, (w - 4) / (v.length * 0.6)).toFixed(1), v === 'null' ? C.muted : C.ink, `text-anchor="middle" ${MONO}`)));
    };
    // Where the box k of a list or of an array is.
    const boxAt = (p, n, k, own) => {
      const w = Math.min(44, (p.w - 8) / n);
      return { x: p.x + 4 + k * w, y: p.y + (own ? 29 : 31), w: w - 2, h: 19 };
    };
    // What a collection keeps, inside its box.
    const keeps = (o, p, old) => {
      const q = o.inside, was = old && old.inside, plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
      const head = L ? '' : q.kind === 'array' ? t(`size ${q.size} · capacity ${q.room}`, `tamaño ${q.size} · capacidad ${q.room}`) : q.kind === 'buckets' ? t(`size ${q.size} · ${plural(q.room, 'bucket', 'buckets')}`, `tamaño ${q.size} · ${plural(q.room, 'cubeta', 'cubetas')}`) : q.kind === 'tree' ? t(`size ${q.size}`, `tamaño ${q.size}`) : q.kind === 'fixed' ? (p.w > 130 ? t('no changes', 'sin cambios') : '') : '';
      const about = q.kind === 'array' ? t(`${q.size} elements, in an inner array of ${q.room} boxes. The rest is spare room.`, `${q.size} elementos, en un arreglo interno de ${q.room} cajas. Lo demás es lugar de sobra.`) : q.kind === 'buckets' ? t(`${q.size} entries in ${q.room} buckets.`, `${q.size} entradas en ${q.room} cubetas.`) : head;
      let g = head ? node(`z:${o.id}`, head, about, text(p.x + p.w - 7, p.y + 12.6, head, 8.6, C.white, `text-anchor="end" ${was && (was.size !== q.size || was.room !== q.room) ? 'font-weight="700"' : ''}`)) : '';
      if (q.cells) {
        const n = Math.max(1, boxesOf(q)), end = q.kind === 'ends';
        for (let k = 0; k < boxesOf(q); k++) {
          const b = boxAt(p, n, k, true), v = q.cells[k], label = !end ? k : k === 0 ? (boxesOf(q) === 1 ? t('first, last', 'primero, último') : t('first', 'primero')) : k === boxesOf(q) - 1 ? t('last', 'último') : '';
          // In a row what matters is who comes in and who leaves: the others only move along.
          const fresh = !!was && (end ? !was.cells.includes(v) || was.cells.length < q.cells.length && ((k === 0 && was.cells[0] !== v) || (k === q.cells.length - 1 && was.cells.at(-1) !== v)) : was.cells[k] !== v);
          g += text((b.x + b.w / 2).toFixed(1), p.y + 25.6, label, 7.4, end ? C.blue : C.muted, `text-anchor="middle" ${end ? 'font-weight="700"' : MONO}`) + cell(`i:${o.id}:${k}`, `[${k}]`, v === undefined ? t(`Box ${k} of the inner array: spare room, not an element of the list.`, `Caja ${k} del arreglo interno: lugar de sobra, no es un elemento de la lista.`) : end ? t(`Element ${k + 1} of the row, counting from the first.`, `Elemento ${k + 1} de la fila, contando desde el primero.`) : t(`Element ${k} of the list. The box holds an arrow to it.`, `Elemento ${k} de la lista. La caja guarda una flecha hacia él.`), b.x, b.y, b.w, b.h, v, fresh && v !== undefined, p);
        }
        if (q.version) g += text(p.x + p.w / 2, p.y + p.h - 5, t(`inner array no. ${q.version}`, `arreglo interno n.º ${q.version}`), 8.8, was && was.version !== q.version ? C.orange : C.muted, 'text-anchor="middle" font-weight="650"');
        if (!boxesOf(q)) g += text(p.x + p.w / 2, p.y + 38, end ? t('empty: neither first nor last', 'vacía: ni primero ni último') : t('no box yet', 'todavía ninguna caja'), 9.6, C.muted, 'text-anchor="middle"');
      } else if (q.kind === 'view') {
        const from = q.from || 0, words = q.by === 'reversed' ? t('from the end:', 'desde el final:') : q.by === 'unmodifiable' ? t('only to read:', 'solo para leer:') : q.size === 0 ? t('no box of', 'ninguna caja de') : q.size === 1 ? t(`box ${from} of`, `la caja ${from} de`) : t(`boxes ${from} to ${from + q.size - 1} of`, `cajas ${from} a ${from + q.size - 1} de`);
        g += text(p.x + 7, p.y + 32, words, 9.2, C.ink) + node(`f:${o.id}:of`, words, t('A view keeps no elements: it has an arrow to the one that does.', 'Una vista no guarda elementos: tiene una flecha hacia quien los guarda.'), valueBox(p.x + p.w - 28, p.y + 20.5, 24, 16, q.of, false, p));
      } else if (q.kind === 'optional') {
        g += q.value === null ? node(`i:${o.id}:0`, t('empty', 'vacío'), t('An empty Optional: there is no value.', 'Un Optional vacío: no hay valor.'), `<rect x="${p.x + 14}" y="${p.y + 21}" width="${p.w - 28}" height="19" rx="4" fill="none" stroke="${C.muted}" stroke-dasharray="3 3"/>` + text(p.x + p.w / 2, p.y + 34, t('empty', 'vacío'), 10, C.muted, 'text-anchor="middle"')) : cell(`i:${o.id}:0`, q.value, t('An Optional with a value.', 'Un Optional con un valor.'), p.x + 14, p.y + 21, p.w - 28, 19, q.value, !old, p);
      } else if (q.kind === 'stream') {
        g += text(p.x + p.w / 2, p.y + 31, q.used ? t('already used', 'ya se usó') : t('not used yet', 'todavía sin usar'), 9.8, q.used ? C.red : C.muted, 'text-anchor="middle" font-weight="650"');
      } else if (q.kind === 'pairs') {
        q.rows.forEach(([key, v], k) => (g += cell(`i:${o.id}:${key}`, key, key, p.x + 6, p.y + 22 + k * 19, 60, 17, key, false, p) + cell(`e:${o.id}:${key}`, v, v, p.x + 72, p.y + 22 + k * 19, p.w - 78, 17, v, false, p)));
      } else if (q.kind === 'tree') {
        const flat = (n, d, up) => {
          if (!n) return [];
          const me = { n, d, up };
          return [...flat(n[2], d + 1, me), me, ...flat(n[3], d + 1, me)];
        };
        const all = flat(q.root, 0, null), gap = (p.w - 8) / Math.max(1, all.length), w = Math.min(62, gap + (all.length > 3 ? 8 : -6)), had = was ? new Set(flat(was.root, 0, null).map((x) => x.n[0] + x.n[1])) : null;
        all.forEach((x, k) => ((x.x = p.x + 4 + (k + 0.5) * gap), (x.y = p.y + 23 + x.d * 27)));
        for (const x of all) if (x.up) g += `<path d="M${x.up.x.toFixed(1)} ${x.up.y + 18}L${x.x.toFixed(1)} ${x.y}" stroke="${C.muted}" stroke-width="1.4"/>`;
        for (const x of all) g += cell(`i:${o.id}:${x.n[0].replace(/"/g, '')}`, x.n[0], t('A node of the tree: what goes before it hangs on its left, what goes after it, on its right.', 'Un nodo del árbol: a la izquierda cuelga lo que va antes, a la derecha, lo que va después.'), x.x - w / 2, x.y, w, 18, isRef(x.n[0]) || x.n[1] === null ? x.n[0] : `${x.n[0]} → ${x.n[1]}`, !!had && !had.has(x.n[0] + x.n[1]), p);
        if (!all.length) g += text(p.x + p.w / 2, p.y + 38, t('empty', 'vacío'), 9.6, C.muted, 'text-anchor="middle"');
      } else if (q.kind === 'buckets') {
        const bw = (p.w - 8) / Math.max(1, q.room), full = new Map(q.rows), old = new Set(was ? was.rows.flatMap(([b, list]) => list.map((e) => `${b} ${e[0]} ${e[1]}`)) : []);
        for (let b = 0; b < q.room; b++) g += node(`b:${o.id}:${b}`, t(`Bucket ${b}`, `Cubeta ${b}`), full.has(b) ? t(`Bucket ${b}: ${full.get(b).length === 1 ? 'one entry' : full.get(b).length + ' entries'}.`, `Cubeta ${b}: ${full.get(b).length === 1 ? 'una entrada' : full.get(b).length + ' entradas'}.`) : t(`Bucket ${b}: empty.`, `Cubeta ${b}: vacía.`), `<rect x="${(p.x + 4 + b * bw).toFixed(1)}" y="${p.y + 21}" width="${(bw - 1).toFixed(1)}" height="14" rx="2.5" fill="${full.has(b) ? C.blue : C.panel}" stroke="${C.line}" stroke-width="0.8"/>` + (bw > 11 ? text((p.x + 4 + (b + 0.5) * bw).toFixed(1), p.y + 31, b, 7.6, full.has(b) ? C.white : C.muted, `text-anchor="middle" ${MONO}`) : ''));
        if (!q.room) g += text(p.x + p.w / 2, p.y + 34, t('no bucket yet', 'todavía ninguna cubeta'), 9.6, C.muted, 'text-anchor="middle"');
        q.rows.forEach(([b, list], k) => {
          const y = p.y + 40 + k * 19, w = Math.min(q.set ? 92 : 104, (p.w - 36) / list.length - 8);
          g += text(p.x + 24, y + 12, b, 9.6, C.blue, `text-anchor="end" font-weight="700" ${MONO}`) + `<path d="M${p.x + 27} ${y + 8.5}h7" stroke="${C.blue}" stroke-width="1.5"/>`;
          list.forEach(([key, v, hash], m) => {
            const x = p.x + 35 + m * (w + 8), fresh = !!was && !old.has(`${b} ${key} ${v}`), info = t(`In bucket ${b}. The hash that sent it here is ${hash}.`, `En la cubeta ${b}. El hash que lo mandó acá es ${hash}.`), id = `e:${o.id}:${b}.${m}`;
            if (m) g += `<path d="M${x - 8} ${y + 8.5}h7" stroke="${C.muted}" stroke-width="1.5"/>`;
            g += v === null || !isRef(key) ? cell(id, key, info, x, y, w, 17, v === null ? key : `${key} → ${v}`, fresh, p) : cell(id, key, info, x, y, 22, 17, key, fresh, p) + cell(id + 'v', v, info, x + 24, y, w - 24, 17, v, fresh, p);
          });
        });
        if (q.order) g += text(p.x + 7, p.y + p.h - 5, cut(t('in order: ', 'en orden: ') + q.order.map(bareText).join(', '), 44), 8.8, C.purple, 'font-weight="650"');
      }
      return g;
    };
    for (const o of s.heap) {
      if (!lay.place.has(o.id)) continue;
      // A wrapper that a lambda received and that no collection keeps: with it gone there is nothing to see.
      if (lay.show.inside && (o.gone || o.flight || o.held) && o.fields && /^(Integer|Long|Double|Character|Boolean)$/.test(o.type)) continue;
      const p = lay.place.get(o.id), old = was(o), fresh = !!prev && !old;
      // A StringBuilder is the same object with another text: the change is inside its box.
      const moved = !!old && !!o.said && old.text !== o.text;
      // One that a catch already had is not on its way again when its method returns.
      const caught = o.flight && trace.steps.slice(0, at).some((x) => x.stack.some((f) => f.vars.some((v) => v[2] === '@' + o.id && v[0] !== 'this')));
      const flying = s.flying === o.id || (!!o.throwable && !o.gone && !o.held && !caught && !s.stack.some((f) => f.vars.some((v) => v[2] === '@' + o.id)) && !s.heap.some((x) => (x.suppressed || []).includes('@' + o.id) || x.cause === '@' + o.id));
      const edge = o.gone ? C.muted : flying ? C.red : fresh || moved ? C.orange : o.inside && o.inside.kind === 'view' ? C.blue : C.green;
      // An object of the JDK still has it: its box is as any other, and beside its name goes who has it.
      const keeper = o.held && o.held !== true ? ((s.heap.find((x) => '@' + x.id === o.held) || {}).type || '').replace(/^ImmutableCollections\.(List|Set|Map).*/, '$1') : null, whose = !o.held ? '' : keeper ? t(`in ${keeper}`, `en ${keeper}`) : t('in the for', 'en el for');
      const state = flying ? t(' No variable holds it: it is on its way.', ' Ninguna variable la guarda: está en camino.') : o.held ? (keeper ? t(` No arrow of the drawing leads to it, but it is not lost: the ${keeper} has it inside.`, ` Ninguna flecha del dibujo lleva a él, pero no está perdido: lo tiene adentro el ${keeper}.`) : t(' No arrow of the drawing leads to it, but it is not lost: what the for goes over has it.', ' Ninguna flecha del dibujo lleva a él, pero no está perdido: lo tiene lo que recorre el for.')) : o.unheld && !o.flight ? t(' A call answered with it and no variable received it: nothing can reach it.', ' Una llamada lo devolvió y ninguna variable lo recibió: nada puede alcanzarlo.') : o.gone ? t(' Nothing reaches it any more: no variable holds an arrow to it.', ' Ya nada lo alcanza: ninguna variable guarda una flecha hacia él.') : o.flight ? t(' No variable holds it, and the line that is using it has not ended.', ' Ninguna variable lo guarda, y la línea que lo está usando no terminó.') : '';
      let body = `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="6" fill="${C.white}" stroke="${edge}" stroke-width="${fresh || flying ? 2 : 1.5}"${o.gone || o.flight || flying ? ' stroke-dasharray="4 3"' : ''}/><path d="M${p.x + 6} ${p.y}h${p.w - 12}a6 6 0 0 1 6 6v12h-${p.w}v-12a6 6 0 0 1 6-6z" fill="${edge}"/>` + text(p.x + 7, p.y + 13, cut(o.lambda ? 'λ ' + o.type : o.inside && o.inside.kind === 'view' ? t(`${o.type}: a view`, `${o.type}: una vista`) : o.items ? o.type.replace('[]', `[${o.items.length}]`) : o.name ? `${o.type.replace(/\.\d+$/, '')}.${o.name}${/\.\d+$/.test(o.type) ? ' {}' : ''}` : o.type, L ? 24 : Math.floor(p.w / 6.6)), L ? Math.min(10.5, (p.w - 12) / (Math.min(24, o.type.length) * 0.62)).toFixed(1) : 10.5, C.white, `font-weight="650" ${MONO}`) + (whose && !L && o.type.length * 6.4 + whose.length * 4.6 < p.w - 18 ? text(p.x + p.w - 6, p.y + 12.5, whose, 8.4, C.white, 'text-anchor="end"') : '');
      let inside = '';
      const thin = slim(lay.show), lower = o.throwable ? 17 : o.lambda ? (thin ? 1 : 16) : 0;
      if (o.throwable) body += text(p.x + p.w / 2, p.y + 31, o.message === undefined ? t('no message', 'sin mensaje') : cut(`"${o.message}"`, Math.floor(p.w / 6.4)), 10, o.message === undefined ? C.muted : C.ink, `text-anchor="middle" ${o.message === undefined ? '' : MONO}`);
      if (o.lambda && !thin) body += text(p.x + 7, p.y + 30, o.lambda.text && !o.lambda.text.includes('->') ? cut(o.lambda.text, 20) : o.lambda.line ? t(`body: line ${o.lambda.line}`, `cuerpo: línea ${o.lambda.line}`) : t('made by the JDK', 'la arma el JDK'), 9.4, C.muted);
      // What an exception carries: the one that caused it, and the ones that were suppressed.
      if (o.throwable)
        [...(o.cause ? [[t('cause', 'causa'), [o.cause], 'cause']] : []), ...(o.suppressed ? [[t('suppressed', 'suprimidas'), o.suppressed, 'suppressed']] : [])].forEach(([name, list, id], k) => {
          const ry = p.y + 37 + 24 * ((o.fields || []).length + k), w = 54 / list.length;
          inside += text(p.x + 6, ry + 14, name, 9, C.purple, 'font-weight="650"') + node(`f:${o.id}:${id}`, name, id === 'cause' ? t('The exception that caused this one: getCause gives it.', 'La excepción que causó esta: la da getCause.') : t('The exceptions that were thrown while the resources were closed: getSuppressed gives them.', 'Las excepciones que se tiraron al cerrar los recursos: las da getSuppressed.'), list.map((v, n) => valueBox(p.x + p.w - 59 + n * w, ry + 1, w - (list.length > 1 ? 2 : 0), 18, v, !!old && !old[id], p)).join(''));
        });
      // The monitor of an object: a token that one thread has, or none.
      if (L && L.owned.has(o.id)) {
        const has = o.owner !== undefined, before = !!old && (old.owner !== o.owner), said = has ? t(`monitor: ${laneName(s.threads[o.owner].name)}`, `monitor: ${laneName(s.threads[o.owner].name)}`) : t('monitor: free', 'monitor: libre');
        inside += node(`m:${o.id}`, said, has ? t(`The thread ${s.threads[o.owner].name} has the monitor of this object: another one that asks for it is BLOCKED.`, `El hilo ${s.threads[o.owner].name} tiene el monitor de este objeto: otro que lo pida queda BLOCKED.`) : t('Nobody has the monitor of this object: the first thread that asks for it takes it.', 'Nadie tiene el monitor de este objeto: lo toma el primer hilo que lo pida.'), `<rect x="${p.x + 5}" y="${p.y + p.h - 17}" width="${p.w - 10}" height="13.5" rx="6.7" fill="${before ? C.amber : has ? C.blue : C.panel}" stroke="${before ? C.orange : C.line}"/>` + text(p.x + p.w / 2, p.y + p.h - 7.2, cut(said, 22), 8.6, before ? C.ink : has ? C.white : C.muted, `text-anchor="middle" font-weight="700" ${MONO}`));
      }
      if (L && SHARED(o)) {
        const mid = p.x + p.w / 2, line = (str, ink, size = 10.2) => text(mid, p.y + 31, str, Math.min(size, (p.w - 22) / (str.length * 0.6)).toFixed(1), ink, `text-anchor="middle" ${MONO}`), differs = !!old && JSON.stringify([old.thread, old.lock, old.future, old.text]) !== JSON.stringify([o.thread, o.lock, o.future, o.text]);
        const back = differs ? `<rect x="${p.x + 4}" y="${p.y + 20}" width="${p.w - 8}" height="15" rx="4" fill="${C.amber}"/>` : '';
        if (o.thread) inside += node(`f:${o.id}:value`, o.thread.state, t(`The object of the thread ${o.thread.name}: ${o.thread.state}.${o.thread.state === 'NEW' ? ' It has no stack yet: start gives it one.' : ''}`, `El objeto del hilo ${o.thread.name}: ${o.thread.state}.${o.thread.state === 'NEW' ? ' Todavía no tiene pila: se la da start.' : ''}`), back + line(`${laneName(o.thread.name)}: ${o.thread.state}`, C.ink));
        else if (o.lock) inside += node(`f:${o.id}:value`, 'lock', t('A lock says who has it and how many times it took it.', 'Un lock dice quién lo tiene y cuántas veces lo tomó.'), back + line(o.lock.owner === undefined ? t('free', 'libre') : t(`held by ${laneName(s.threads[o.lock.owner].name)}`, `lo tiene ${laneName(s.threads[o.lock.owner].name)}`), o.lock.owner === undefined ? C.muted : C.ink));
        else if (o.future) {
          const f = o.future, str = f.state === 'empty' ? t('empty', 'vacío') : f.state === 'cancelled' ? t('cancelled', 'cancelado') : f.holds.split(':')[0];
          inside += node(`f:${o.id}:value`, str, f.state === 'empty' ? t('The task has not ended: get waits.', 'La tarea no terminó: get espera.') : f.state === 'failed' ? t(`The task threw ${f.holds}: get throws an ExecutionException with it as its cause.`, `La tarea tiró ${f.holds}: get tira una ExecutionException que la lleva como causa.`) : t(`The result of the task: ${f.holds}.`, `El resultado de la tarea: ${f.holds}.`), `<rect x="${p.x + 8}" y="${p.y + 19.5}" width="${p.w - 16}" height="15" rx="4" fill="${differs ? C.amber : f.state === 'empty' ? 'none' : f.state === 'failed' ? C.fail : C.mint}" stroke="${differs ? C.orange : C.line}"${f.state === 'empty' ? ' stroke-dasharray="3 3"' : ''}/>` + line(str, f.state === 'empty' ? C.muted : f.state === 'failed' ? C.red : C.ink));
        } else if (o.pool) {
          const q = o.pool.queue, state = `${o.pool.state} · ${o.pool.threads} ${o.pool.threads === 1 ? t('thread', 'hilo') : t('threads', 'hilos')}`, moved = !!old && old.pool.state !== o.pool.state;
          inside += (moved ? `<rect x="${p.x + 4}" y="${p.y + 20}" width="${p.w - 8}" height="14" rx="4" fill="${C.amber}"/>` : '') + text(mid, p.y + 30.5, state, Math.min(9.2, (p.w - 10) / (state.length * 0.6)).toFixed(1), C.ink, `text-anchor="middle" ${MONO}`);
          inside += node(`z:${o.id}`, t('queue', 'cola'), t(`The queue of the executor: ${q.length} tasks wait for a thread.`, `La cola del ejecutor: ${q.length} tareas esperan un hilo.`), `<rect x="${p.x + 5}" y="${p.y + 37}" width="${p.w - 10}" height="19" rx="4" fill="${C.panel}" stroke="${C.line}" stroke-dasharray="3 3"/>` + text(p.x + 10, p.y + 50, q.length ? t('queue', 'cola') : t('queue: empty', 'cola: vacía'), 8.8, C.muted));
          q.slice(0, 3).forEach((v, k) => (inside += node(`q:${o.id}:${k}`, t('task', 'tarea'), t(`Task ${k + 1} of the queue: no thread has taken it yet.`, `Tarea ${k + 1} de la cola: ningún hilo la tomó todavía.`), valueBox(p.x + 42 + k * 24, p.y + 39, 22, 15, v, !!old && !old.pool.queue.includes(v), p))));
        } else if (o.text !== undefined) inside += node(`f:${o.id}:value`, o.text, o.type === 'CountDownLatch' ? t(`The latch opens at 0. It is at ${o.text}.`, `El latch se abre en 0. Va por ${o.text}.`) : t(`Its value: ${o.text}.`, `Su valor: ${o.text}.`), back + line(o.text, C.ink));
      } else if (o.inside && closed(lay.show, o.inside)) {
        // Its name is enough: the panel shows the rest.
      } else if (o.inside) {
        inside += keeps(o, p, old);
      } else if (o.path !== undefined) {
        // A Path: its names, one after the other, and a bar at the start when it is absolute.
        const names = o.path.split('/').filter(Boolean), root = o.path[0] === '/', all = root ? ['/', ...names] : names, room = (p.w - 14 - 5 * (all.length - 1)) / all.reduce((n, x) => n + x.length + 1.6, 0), one = Math.min(6.4, room);
        let x = p.x + 7;
        all.forEach((n, k) => {
          const w = (n.length + 1.6) * one, odd = n === '..' || n === '.' || (root && !k);
          body += `<rect x="${x.toFixed(1)}" y="${p.y + 21}" width="${w.toFixed(1)}" height="16" rx="4" fill="${odd ? C.amber : C.mint}" stroke="${C.line}"/>` + text((x + w / 2).toFixed(1), p.y + 32.5, n, Math.min(10.2, one / 0.6).toFixed(1), C.ink, `text-anchor="middle" ${MONO}`);
          x += w + 5;
        });
      } else if (o.throwable && !o.fields) {
        // An exception of the JDK: its message is all it shows.
      } else if (o.text !== undefined && !o.fields) {
        if (moved) body += `<rect x="${p.x + 4}" y="${p.y + 20}" width="${p.w - 8}" height="${p.h - 23}" rx="4" fill="${C.amber}"/>`;
        body += text(p.x + p.w / 2, p.y + (o.said ? 31 : 33), cut((o.opaque ? o.text : `"${o.text}"`).replace(/\n/g, '\\n'), Math.floor(p.w / 6.5)), 10.5, C.ink, `text-anchor="middle" ${MONO}`);
      } else if (o.opaque) {
        body += text(p.x + p.w / 2, p.y + 33, '…', 11, C.muted, 'text-anchor="middle"');
      } else if (o.items) {
        const cw = Math.min(lay.show.inside ? 44 : 28, (p.w - 8) / o.items.length);
        o.items.forEach((v, k) => {
          const cx = p.x + 4 + k * cw, changed = !!old && old.items[k] !== v;
          if (lay.show.inside) inside += text(cx + cw / 2, p.y + 28, k, 7.5, C.muted, `text-anchor="middle" ${MONO}`) + cell(`i:${o.id}:${k}`, `[${k}]`, t(`Element ${k} of the array.`, `Elemento ${k} del arreglo.`), cx + 1, p.y + 31, cw - 2, 19, v, changed, p);
          else inside += text(cx + cw / 2, p.y + 28, k, 7.5, C.muted, `text-anchor="middle" ${MONO}`) + node(`i:${o.id}:${k}`, `[${k}]`, t(`Element ${k} of the array. It holds ${holds(v)}.`, `Elemento ${k} del arreglo. Guarda ${holds(v)}.`), valueBox(cx + 1, p.y + 31, cw - 2, 19, v, changed, p));
        });
      } else {
        // With layers, each class of the chain has its part of the object, from Object down, with the fields it declares.
        const place = new Map();
        if (lay.show.layers && o.chain) {
          let ly = p.y + 18;
          for (const [name, own] of layersOf(o)) {
            const h = LAYER + 24 * own.length;
            inside += node(`l:${o.id}:${name}`, name, own.length ? t(`The part of the object that is of ${name}: ${own.map(([f]) => f[0]).join(', ')}.`, `La parte del objeto que es de ${name}: ${own.map(([f]) => f[0]).join(', ')}.`) : t(`The part of the object that is of ${name}. It declares no field${name === 'Object' ? ' that is seen here' : ''}.`, `La parte del objeto que es de ${name}. No declara ningún campo${name === 'Object' ? ' que se vea acá' : ''}.`), `<rect x="${p.x + 2}" y="${ly + 0.5}" width="${p.w - 4}" height="${h - 1}" rx="3" fill="${C.panel}" fill-opacity="0.75" stroke="${C.line}" stroke-width="0.8"/>` + text(p.x + 6, ly + 9.4, name, 8, C.muted, `font-weight="700" ${MONO}`));
            own.forEach(([, n], m) => place.set(n, ly + LAYER - 1 + m * 24));
            ly += h;
          }
        }
        o.fields.forEach((f, k) => {
          const ry = place.has(k) ? place.get(k) : p.y + 20 + lower + k * 24, changed = !!old && old.fields[k][2] !== f[2];
          // What the compiler adds to an object of an inner or a local class: the outer object and the copies of what it captured.
          const outer = f[0].startsWith('this$'), copy = f[0].startsWith('val$') || !!(o.lambda && o.lambda.line), name = outer ? `${f[1]}.this` : f[0].startsWith('val$') ? f[0].slice(4) : f[0], step = wrote.get(`@${o.id}.${fieldKey(o, f)}`);
          inside += text(p.x + 6, ry + 9, outer ? t('hidden', 'oculta') : copy ? cut(`${f[1]} ${t('copy', 'copia')}`, 11) : cut(f[1], 9), 8, outer || copy ? C.purple : C.blue, MONO) + text(p.x + 6, ry + 20, cut(name, outer ? 11 : 9), outer ? 8.6 : 10.5, C.ink, MONO);
          inside += node(`f:${o.id}:${fieldKey(o, f)}`, `${f[1]} ${name}`, outer ? t(`The hidden arrow of an inner object: ${name}, the ${f[1]} it was created from. It holds ${holds(f[2])}.`, `La flecha oculta de un objeto interno: ${name}, el ${f[1]} desde el que se creó. Guarda ${holds(f[2])}.`) : copy ? t(`A copy of the local variable ${name}, made when the object was created. It holds ${holds(f[2])}.`, `Una copia de la variable local ${name}, hecha al crear el objeto. Guarda ${holds(f[2])}.`) : t(`Field ${f[0]} of this ${o.type} object, declared ${f[1]}${f[3] ? ' in ' + f[3] : ''}. It holds ${holds(f[2])}.`, `Campo ${f[0]} de este objeto ${o.type}, declarado ${f[1]}${f[3] ? ' en ' + f[3] : ''}. Guarda ${holds(f[2])}.`), valueBox(p.x + p.w - 59, ry + 3, 54, 18, f[2], changed, p, f[1])) + (step ? badge(p.x + p.w - 60, ry + 12, step.n, step.step === at ? C.orange : C.green, C.white) : '');
        });
      }
      const what = o.lambda ? t(`The object that a lambda gives: its class implements ${o.type}.`, `El objeto que da una lambda: su clase implementa ${o.type}.`) + (o.lambda.line ? t(` Its body is in line ${o.lambda.line}, and it has not run because of being here.`, ` Su cuerpo está en la línea ${o.lambda.line}, y no corrió por estar acá.`) : '') : o.items ? t(`An array ${o.type} with ${o.items.length} elements: one object on the heap, with one box per element.`, `Un arreglo ${o.type} de ${o.items.length} elementos: un objeto en el montón, con una caja por elemento.`) : o.text !== undefined && !o.fields && !o.opaque ? t(`A String object with the text "${o.text}".`, `Un objeto String con el texto "${o.text}".`) : t(`An object of class ${o.type}, on the heap.`, `Un objeto de la clase ${o.type}, en el montón.`) + (o.said ? t(` Its toString answers ${o.text}`, ` Su toString contesta ${o.text}`) : '');
      g += node(`o:${o.id}`, o.type, what + state, body) + inside;
    }
    // A view has no boxes of its own: the ones it sees are framed where they are.
    for (const o of s.heap) {
      const q = o.inside, of = q && q.kind === 'view' && !o.gone && s.heap.find((x) => '@' + x.id === q.of), p = of && lay.place.get(of.id);
      if (!p) continue;
      const own = !!of.inside, n = own ? boxesOf(of.inside) : of.items ? of.items.length : 0, from = q.from || 0, size = q.size === undefined ? (own ? (of.inside.cells || []).length : n) : q.size;
      if (!n || !size) continue;
      const a = boxAt(p, n, from, own), b = boxAt(p, n, from + size - 1, own);
      g += `<rect x="${(a.x - 2).toFixed(1)}" y="${a.y - 2}" width="${(b.x + b.w - a.x + 4 + (own ? 0 : 1)).toFixed(1)}" height="${a.h + 4.5}" rx="5" fill="none" stroke="${C.blue}" stroke-width="1.7" stroke-dasharray="6 3"/>`;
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
    for (const [x, y, id, owner, light] of arrows) {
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
      // A view and what it looks at, which is above: straight up.
      if (lay.show.inside && other && column && p.y + p.h <= owner.y) d = `M${x} ${y}V${p.y + p.h + 1}`;
      else if (below) d = `M${x} ${y}L${Math.min(Math.max(x, p.x + 8), p.x + p.w - 8)} ${p.y - 1}`;
      else if (other && p.x + p.w <= owner.x) {
        const under = Math.max(owner.y + owner.h, p.y + p.h) + 18, tx = p.x + p.w / 2;
        d = `M${x} ${y}C${x} ${under},${tx} ${under},${tx} ${p.y + p.h + 1}`;
      } else {
        // Around by the right it stays inside the drawing: a curve gets to three quarters of its bend.
        const left = x < p.x, tx = left ? p.x - 1 : p.x + p.w + 1, ty = p.y + 9, bend = left ? Math.max(18, (tx - x) / 2) : Math.min(34, ((HEAP.x + HEAP.w + 6 - Math.max(x, tx)) * 4) / 3);
        d = `M${x} ${y}C${x + bend} ${y},${left ? tx - bend : tx + bend} ${ty},${tx} ${ty}`;
      }
      g += `<path d="${d}" fill="none" stroke="${C.purple}" stroke-width="1.6"${light ? ' stroke-opacity="0.35"' : ''} marker-end="url(#arrow-${C.purple.slice(1)})"/>`;
    }
    // What a thread is waiting for: the object, when it has one.
    for (const [x, y, id] of waits) {
      const p = lay.place.get(id);
      if (p) g += `<path d="M${x.toFixed(1)} ${y}C${(x + 24).toFixed(1)} ${y},${p.x - 24} ${p.y + p.h - 9},${p.x - 1} ${p.y + p.h - 9}" fill="none" stroke="${C.red}" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#arrow-${C.red.slice(1)})"/>`;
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
      // A command of a project: itself, and the first lines it printed.
      if (s.run && s.exit && lines.length > 1) lines = [lines[0] + ' …', ...lines.filter((l) => /^ {2}\(/.test(l)).slice(0, 1).map((l) => l + ' …')];
      if (s.run) lines = ['$ ' + s.run, ...(lines.length > 3 ? [...lines.slice(0, 2), lines[2] + ' …'] : lines)];
      // While the frames are leaving, the end of the thread has not printed anything yet.
      if (s.exception && (s.left || 0) >= fallsOf(s)) red = [`Exception in thread "main" ${s.exception.type}${s.exception.message ? ': ' + s.exception.message : ''}`];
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
    // How a program with threads stops, when no line of it says so.
    const last = s && s.stuck ? t('(no thread can go on: the program keeps waiting, and the recording is cut here)', '(ningún hilo puede seguir: el programa se queda esperando, y la grabación se corta acá)') : s && s.quits ? t('(only daemon threads are left: the program ends)', '(solo quedan hilos daemon: el programa termina)') : '';
    const shown = [...lines.flatMap((l) => wrap(l).map((x) => [x, '#e7efdc'])), ...(last ? [[last, '#a6bda9']] : []), ...red.flatMap((l) => wrap(l).map((x) => [x, '#f3b2a6']))].slice(-4);
    const tight = shown.length > 3;
    let body = `<rect x="${OUT.x}" y="${OUT.y}" width="${OUT.w}" height="${OUT.h}" rx="8" fill="${dark}"/>` + text(OUT.x + 12, OUT.y + 14, t('CONSOLE', 'CONSOLA'), 8.5, '#a6bda9', `letter-spacing="1.5" ${MONO}`);
    if (!shown.length) body += text(OUT.x + 12, OUT.y + 34, trace.project ? t('no command has run yet', 'todavía no corrió ningún comando') : t('nothing printed yet', 'todavía no imprimió nada'), 11, '#a6bda9', `class="mem-pre" ${MONO}`);
    shown.forEach(([l, color], n) => (body += text(OUT.x + 12, OUT.y + (tight ? 28 + n * 13.4 : 32 + n * 15), l, 11.5, color, `class="mem-pre" ${MONO}`)));
    details(pre + 'out', trace.kind === 'compile-error' ? t('What the compiler printed. No class file was written, so nothing runs.', 'Lo que imprimió el compilador. No se escribió ningún archivo de clase, así que nada corre.') : t('What the program has printed so far.', 'Lo que el programa imprimió hasta ahí.'));
    return `<g class="selectable" tabindex="0" role="button" aria-label="${esc(t('Console', 'Consola'))}" data-node="${pre}out">${body}</g>`;
  }

  function titles(env, compile, lay) {
    const { C, t } = env;
    const head = (x, s) => text(x, 21, s, 9, C.muted, `letter-spacing="1.8" font-weight="700" ${MONO}`);
    return head(CODE.x + 6, t('CODE', 'CÓDIGO')) + (compile ? head(STACK.x + 6, t('COMPILER', 'COMPILADOR')) + (lay && lay.decides ? head(HEAP.x + 6, t(PANELS[lay.decides].en, PANELS[lay.decides].es)) : '') : lay.project ? head(STACK.x + 6, t(PANELS[lay.show.panel].en, PANELS[lay.show.panel].es)) : head(STACK.x + 6, lay.lanes ? t('STACKS, ONE PER THREAD', 'PILAS, UNA POR HILO') : t('STACK', 'PILA')) + head(lay.x0 + 6, lay.heapH ? t('HEAP', 'MONTÓN') : t(PANELS[lay.show.panel].en, PANELS[lay.show.panel].es)) + (lay.area ? head(lay.area.x + 6, t('CLASSES', 'CLASES')) : ''));
  }

  /* The rows of the code: one for each line, and one more for each part of a line that is wider
     than the panel. What does not fit goes on under it, indented and with no number. */
  const WIDEST = 42;
  function rowsOfCode(source) {
    let total = 0;
    const lines = source.map((src) => {
      const parts = [], margin = /^ */.exec(src)[0] + '    ';
      let rest = src;
      while (rest.length > WIDEST) {
        const from = /^ */.exec(rest)[0].length + 1;
        // After an operator or a comma; when there is none, where a word ends.
        const last = (ends) => { for (let k = WIDEST; k > from; k--) if (ends(k)) return k; return 0; };
        const cut = last((k) => /[+,] $/.test(rest.slice(0, k))) || last((k) => /[ (]/.test(rest[k - 1]) || rest[k] === '.') || WIDEST;
        parts.push(rest.slice(0, cut).trimEnd());
        rest = margin + rest.slice(cut).trimStart();
      }
      const at = total;
      total += parts.push(rest);
      return { at, parts };
    });
    return { lines, total };
  }
  // A program the compiler stops: the code with the line of the error, and nothing in memory.
  function drawError(trace, env, decides) {
    const { C, t, details } = env;
    // A file that ends too soon has its error after its last line: the drawing points at the last one it has.
    const lineOf = (n) => Math.min(Math.max(1, n), trace.source.length), past = trace.errors[0].line > trace.source.length;
    const rows = rowsOfCode(trace.source), pitch = Math.min(15.4, (CODE.h - 12) / rows.total), bad = new Set(trace.errors.map((x) => lineOf(x.line)));
    let code = `<rect x="${CODE.x}" y="${CODE.y}" width="${CODE.w}" height="${CODE.h}" rx="8" fill="${C.white}" stroke="${C.line}"/>`;
    rows.lines.forEach(({ at, parts }, n) => {
      const y = CODE.y + 18 + at * pitch, tall = pitch * parts.length;
      if (bad.has(n + 1)) code += `<rect x="${CODE.x + 3}" y="${y - 11.5}" width="${CODE.w - 6}" height="${tall}" fill="${C.fail}"/><rect x="${CODE.x + 3}" y="${y - 11.5}" width="3" height="${tall}" fill="${C.red}"/>`;
      code += text(CODE.x + 20, y, n + 1, 8.5, C.muted, `text-anchor="end" ${MONO}`);
      parts.forEach((src, k) => (code += text(CODE.x + 28, y + k * pitch, src, 11.8, C.ink, `class="mem-pre" ${MONO}`)));
    });
    details('s0:code', t('The code of the program. The red line is where the compiler found the error.', 'El código del programa. La línea roja es donde el compilador encontró el error.'));
    details('s0:line', past ? t(`Line ${trace.errors[0].line}, after the last one: the file ends before the program does.`, `Línea ${trace.errors[0].line}, después de la última: el archivo termina antes que el programa.`) : t(`Line ${trace.errors[0].line}: the compiler stops here.`, `Línea ${trace.errors[0].line}: el compilador se frena acá.`));
    details('s0:stack', t('The compiler stopped the program before it could run: there is no frame, no object and no output.', 'El compilador frenó el programa antes de que pudiera correr: no hay marco, ni objeto, ni salida.'));
    const x = STACK.x, w = (decides ? STACK.x + STACK.w : HEAP.x + HEAP.w) - STACK.x, stop = rows.lines[lineOf(trace.errors[0].line) - 1], y1 = CODE.y + 18 + stop.at * pitch;
    // What the compiler was deciding when it stopped has its panel beside the message.
    let panel = '';
    if (decides) {
      const r = { x: HEAP.x, y: HEAP.y, w: HEAP.w, h: HEAP.h, whole: true };
      const node = (id, label, info, body) => {
        details('s0:' + id, info);
        return `<g class="selectable" tabindex="0" role="button" aria-label="${esc(label)}" data-node="s0:${id}">${body}</g>`;
      };
      panel = `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8" fill="${C.glass}" stroke="${C.line}"/>` + orNothing(PANEL[decides]({ trace, i: 0, s: null, prev: null, env, r, node }), r, env);
    }
    const says = decides ? [t('No class file:', 'Sin archivo de clase:'), t('nothing runs.', 'nada corre.')] : [t('javac writes no class file: nothing runs.', 'javac no escribe ningún archivo de clase: nada corre.'), t('No frame, no object, no output.', 'Ni marco, ni objeto, ni salida.')];
    return `<g class="mem-step" data-step="0"><g class="selectable" tabindex="0" role="button" aria-label="${esc(t('Code', 'Código'))}" data-node="s0:code">${code}</g><g class="selectable" tabindex="0" role="button" aria-label="${esc(t('The line of the error', 'La línea del error'))}" data-node="s0:line"><rect x="${CODE.x + 3}" y="${y1 - 11.5}" width="${CODE.w - 6}" height="${pitch * stop.parts.length}" fill="none"/></g><g class="selectable" tabindex="0" role="button" aria-label="${esc(t('Compiler', 'Compilador'))}" data-node="s0:stack"><rect x="${x}" y="${STACK.y}" width="${w}" height="${STACK.h}" rx="8" fill="${C.glass}" stroke="${C.red}" stroke-dasharray="6 5"/>${text(x + w / 2, STACK.y + 112, t('Does not compile', 'No compila'), decides ? 16 : 19, C.red, 'text-anchor="middle" font-weight="650"')}${text(x + w / 2, STACK.y + 138, says[0], 12, C.muted, 'text-anchor="middle"')}${text(x + w / 2, STACK.y + 158, says[1], 12, C.muted, 'text-anchor="middle"')}</g>${panel}${consoleBox(trace, null, env, 's0:')}</g>`;
  }

  /* The programs of the course fit in one height. One that is longer, or that leaves more objects
     or more frames, is drawn in a taller drawing: the live viewer asks for it with __tall, how much
     more, which roomFor works out. */
  const TALL = [[VIEW, 'h'], [CODE, 'h'], [STACK, 'h'], [HEAP, 'h'], [OUT, 'y']];
  function taller(more, draw) {
    const before = loose;
    loose = more !== null;
    TALL.forEach(([box, side]) => (box[side] += more));
    try {
      return draw();
    } finally {
      loose = before;
      TALL.forEach(([box, side]) => (box[side] -= more));
    }
  }
  const PITCH = 13;
  function roomFor(trace, show = {}) {
    if (!trace.source) return 0;
    let more = Math.max(0, Math.ceil(rowsOfCode(trace.source).total * (trace.project ? 11 : PITCH) + 14 - CODE.h));
    if (trace.kind !== 'runs') return more;
    const lanes = show.threads && lanesOf(trace);
    for (const s of trace.steps) more = Math.max(more, ...(lanes ? s.threads.map((_, k) => LANE_HEAD + s.stack.filter((f) => f.of === k).reduce((h, f) => h + laneFrame(f) + 5, 0) - lanes.h) : [s.stack.reduce((h, f) => h + 32 + 28 * f.vars.length, 8) - STACK.h]));
    while (more < 6000 && taller(more, () => layout(trace, show).overflow)) more += 40;
    return more;
  }

  // The drawing of the scene on screen, with the control of the scene and, for a variant, its own story.
  const scene = (model, frame, state, env) => taller(state.__tall ?? null, () => sceneNow(model, frame, state, env));
  function sceneNow(model, frame, state, env) {
    const { scene: sc, key, trace } = sceneOf(model, frame, state);
    if (sc.control) env.toggle(sc.control.key, sc.control.label.en, sc.control.label.es, sc.control.options, key);
    const story = sc.control && sc.control.stories && key !== sc.program ? sc.control.stories[key] || null : null;
    if (!trace) return { svg: text(380, 190, env.t('This model is drawn in its lesson.', 'Este modelo se dibuja en su lección.'), 14, env.C.muted, 'text-anchor="middle"'), story, view: VIEW };
    const shows = sc.show || model.show || {};
    if (trace.kind !== 'runs') {
      const decides = DECIDES.includes(shows.panel) ? shows.panel : null;
      return { svg: titles(env, true, { decides }) + drawError(trace, env, decides), story, view: { ...VIEW } };
    }
    // With __only, that step and no other: a recording can have hundreds.
    const lay = layout(trace, shows), steps = state.__only !== undefined ? [state.__only] : walk(trace, lay.show), show = state.__step !== undefined ? state.__step : steps.at(-1);
    return { svg: titles(env, false, lay) + steps.map((i) => draw(trace, i, lay, env, i === show)).join(''), story, view: { ...VIEW } };
  }

  /* What a step says, in one sentence, where a recording is walked with no story of its own: key is
     the step, as walk gives it, and k its place. */
  function sentence(trace, key, k, t) {
    if (trace.kind !== 'runs') return t('The compiler stops this code: there are no steps to walk.', 'El compilador frena este código: no hay pasos que recorrer.');
    const { s } = stepAt(trace, key);
    // A program that is a folder is walked command by command.
    if (trace.project) return !k ? t('The files are there, and no command has run yet.', 'Los archivos están, y todavía no corrió ningún comando.') : s.exit ? t(`Command ${k} ends with an error.`, `El comando ${k} termina con un error.`) : t(`Command ${k} has run.`, `Corrió el comando ${k}.`);
    if (!k) return t('The program is about to run its first line.', 'El programa está por ejecutar su primera línea.');
    // A throw is walked frame by frame when the lesson shows how the stack unwinds.
    if (s.thrown && s.left) return s.left === s.thrown.length ? t('No frame is left to ask: the program ends here.', 'No queda ningún marco al que preguntarle: el programa termina acá.') : t(`${s.thrown[s.left - 1][0]} has no catch for it, and its frame goes away.`, `${s.thrown[s.left - 1][0]} no tiene un catch para ella, y su marco se va.`);
    if (s.thrown) return t(`Line ${s.line} throws a ${s.heap.find((o) => o.id === s.flying).type}.`, `La línea ${s.line} tira una ${s.heap.find((o) => o.id === s.flying).type}.`);
    if (s.exception) return t(`Line ${s.line} throws ${s.exception.type}, and nothing catches it: the program ends here.`, `La línea ${s.line} tira ${s.exception.type}, y nada la captura: el programa termina acá.`);
    // With threads, each step says whose turn it was.
    if (s.threads) return turn(s, t);
    // A pipeline is walked element by element.
    if (key % 1 && s.pipe) return `${passed(trace, s, t)}.`;
    if (key % 1) return t(`Line ${s.line} is running.`, `La línea ${s.line} está corriendo.`);
    if (s.call) return t(`Line ${s.line} calls a method of the program: its frame is open.`, `La línea ${s.line} llama a un método del programa: su marco está abierto.`);
    return t(`Line ${s.line} has just run.`, `La línea ${s.line} acaba de ejecutarse.`);
  }

  /* What scripts/check.mjs asks of a model of memory: every program has its recording, the code
     fits its panel, the frames and the objects fit theirs, and every beat names a step and objects
     that exist. beatsOf(frame, key) gives the beats told over that program. With tall, the model is
     a program of a lab, which the live viewer draws with the height that it needs. */
  const problems = (name, model, beatsOf) => {
    const [sc] = model.scenes, trace = model.tall && (root.JAVA_TRACES || {})[sc.program];
    return taller(trace ? roomFor(trace, sc.show || model.show) : null, () => problemsOf(name, model, beatsOf));
  };
  function problemsOf(name, model, beatsOf) {
    const out = [];
    model.scenes.forEach((sc, frame) => {
      const keys = [sc.program, ...(sc.control ? sc.control.options.map((o) => o[0]) : [])].filter((k, i, a) => a.indexOf(k) === i);
      for (const key of keys) {
        const where = `${name} scene ${frame + 1} (${key})`, trace = (root.JAVA_TRACES || {})[key];
        if (!trace) {
          out.push(`${where}: no recording; run node scripts/verify.mjs`);
          continue;
        }
        const lines = trace.project ? PROJECT_LINES : CODE_LINES;
        if (!model.tall && trace.source.length > lines) out.push(`${where}: ${trace.source.length} lines of code, and the panel holds ${lines}`);
        if (!model.tall) trace.source.forEach((l, n) => l.length > CODE_CHARS && out.push(`${where}: line ${n + 1} has ${l.length} characters, and the panel holds ${CODE_CHARS}`));
        const wants = sc.show || model.show || {};
        for (const need of needs(wants)) if (LISTS.includes(need) && !trace[need]) out.push(`${where}: its recording has no ${need}; run node scripts/verify.mjs`);
        // Without its threads there is nothing to draw.
        if (wants.threads && trace.kind === 'runs' && !trace.steps.every((s) => s.threads)) {
          out.push(`${where}: its recording has no threads; run node scripts/verify.mjs`);
          continue;
        }
        // Without its pipelines there is nothing to draw, and it has been said.
        if (PIPES.includes(wants.panel) && !trace.pipes) continue;
        if (trace.kind === 'runs') {
          if (wants.classes && !trace.steps[0].classes) out.push(`${where}: its recording has no classes; run node scripts/verify.mjs`);
          if (wants.panel === 'levels') {
            if (!trace.steps[0].loggers) out.push(`${where}: its recording has no loggers; run node scripts/verify.mjs`);
            // The gates the panel draws, against what came out: one line for each handler of the program that lets the message through. A program that sends its errors to the output also shows there what the one of the console lets through.
            else if (!trace.source.some((l) => l.includes('System.setErr(')))
              for (const log of trace.logs) {
                const j = trace.steps.findIndex((s) => s.line === log.line), k = trace.steps.findIndex((s, n) => n >= j && s.stack.length === 1), G = j > 0 && gatesOf(trace.steps[k], log), lines = (s) => s.out.split('\n').length;
                if (G && lines(trace.steps[k]) - lines(trace.steps[j - 1]) !== (G.passes ? G.handlers.filter((h) => h.name !== 'ConsoleHandler' && levelOf(log.level) >= levelOf(h.level)).length : 0)) out.push(`${where}: the gates of line ${log.line} do not agree with what the program printed`);
              }
          }
          if (wants.inside && !wants.panel && !JSON.stringify(trace.steps.at(-1)).includes('"inside"') && !trace.steps.some((s) => s.heap.some((o) => o.items || o.inside))) out.push(`${where}: its recording has no collection; run node scripts/verify.mjs`);
          if (PIPES.includes(wants.panel)) trace.steps.forEach((s) => s.pipe && s.pipe.events.length > 97 && out.push(`${where}: more than 97 things happen in one pipeline`));
          if (trace.truncated) out.push(`${where}: the recording was cut for being too long`);
          const show = sc.show || model.show || {};
          for (const need of ['flow', 'zones']) if (show.panel && NEEDS[show.panel].includes(need) && !trace[need]) out.push(`${where}: its recording has no ${need}; run node scripts/verify.mjs`);
          if (layout(trace, show).overflow) out.push(`${where}: its objects do not fit the heap`);
          if (show.panel === 'tape') trace.steps.forEach((s, i) => (s.tape || []).forEach((r) => [r.text, ...r.rows.map((x) => x.text)].forEach((x) => x.length * TAPE.w > HEAP.w - 18 - (x === r.text ? 0 : TAPE.type) && out.push(`${where}: the tape of step ${i} does not fit: ${x}`))));
          // Who keeps an object that no arrow reaches is an object that something reaches.
          trace.steps.forEach((s, i) => s.heap.forEach((o) => typeof o.held === 'string' && !s.heap.some((x) => '@' + x.id === o.held && x !== o && !x.gone && !x.flight) && out.push(`${where}: in step ${i}, @${o.id} is kept by ${o.held}, which nothing reaches`)));
          // One that is lost does not come back: a String or a wrapper can, because the JDK keeps some, and so can what only the JDK had in a program with threads.
          if (!trace.steps[0].threads) {
            const lost = new Map();
            trace.steps.forEach((s, i) => s.heap.forEach((o) => {
              if (o.gone) lost.has(o.id) || lost.set(o.id, i);
              else if (lost.has(o.id) && !/^(String|Integer|Long|Short|Byte|Character|Boolean)$/.test(o.type)) {
                out.push(`${where}: step ${lost.get(o.id)} gives @${o.id}, ${o.type}, as lost, and in step ${i} it is there`);
                lost.delete(o.id);
              }
            }));
          }
          // The labels of the panel, against what the line did: a cast that went through asked for one of them, and so did an instanceof whose variable was born.
          if (show.panel === 'cast')
            for (const a of trace.tests) {
              const k = trace.steps.findIndex((s) => s.line === a.line && !s.call), was = k > 0 && heldBy({ trace, i: k - 1 }, a.on), fits = was && was.cls && labelsOf(trace, was.cls).has(bare(a.to)), born = a.name && k > 0 && trace.steps[k].stack.some((f) => f.vars.some((v) => v[0] === a.name));
              if (was && was.cls && (a.kind === 'cast' ? fits === badCast(trace, k) : born && !fits)) out.push(`${where}: the labels of line ${a.line} do not agree with what it did: ${was.cls}, ${a.to}`);
            }
          if (show.panel === 'block') {
            const b = textBlock(trace), made = trace.steps.flatMap((s) => s.heap).find((o) => o.type === 'String');
            if (!b || !made || b.value !== made.text) out.push(`${where}: the text block it draws is not the String of the recording`);
          }
          const lanes = show.threads && lanesOf(trace);
          if (lanes && lanes.n > 4) out.push(`${where}: its recording has more than four threads`);
          if (lanes) trace.steps.forEach((s, i) => s.threads.forEach((th, k) => LANE_HEAD + s.stack.filter((f) => f.of === k).reduce((h, f) => h + laneFrame(f) + 5, 0) > lanes.h && out.push(`${where}: the frames of ${th.name} in step ${i} do not fit its stack`)));
          else trace.steps.forEach((s, i) => s.stack.reduce((h, f) => h + 32 + 28 * f.vars.length, 8) > STACK.h && out.push(`${where}: the frames of step ${i} do not fit the stack`));
        }
        const state = key === sc.program || !sc.control ? {} : { [sc.control.key]: key };
        let last;
        // The parts of a panel are known once it is drawn.
        const drawn = new Set(), info = {}, C = new Proxy({}, { get: () => '#000000' });
        try {
          scene(model, frame, state, { C, t: (en) => en, toggle: () => {}, details: (id, said) => ((info[id] = said), drawn.add(id)) });
        } catch (e) {
          out.push(`${where}: its drawing fails: ${e.message}`);
          continue;
        }
        // A program that got to its end left its try: no resource is open there.
        const last1 = trace.kind === 'runs' && wants.panel === 'closing' && !trace.truncated ? trace.steps.length - 1 : -1;
        if (last1 >= 0 && !trace.steps[last1].exception) for (const id of drawn) if (id.startsWith(`s${last1}:p:`) && / open\.$/.test(info[id])) out.push(`${where}: its panel leaves a resource open at the end: ${info[id]}`);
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
  const NEEDS = { tape: 'tape', ladder: 'tape', block: '', time: 'tape', rulers: 'tape,zones', flow: 'tape,flow', turns: 'tape,flow', birth: 'members', gate: 'calls', fences: 'access', record: 'records', filter: 'records', dispatch: 'sends', override: 'overrides', told: 'told', tree: 'types', cast: 'tests,types', funnel: 'funnels', planes: 'generics', through: 'generics', unwind: 'tries', risks: 'risks,tries', ways: 'tries,told,unwind', closing: 'risks,tries,unwind', levels: 'loggers,logs', shape: 'functions,lambdas', pieces: 'functions,lambdas,told', pipe: 'functions,joins,lambdas,told', stream: 'pipes', gather: 'pipes', nested: 'io', sent: 'io', disk: 'io', bundles: 'io', graph: '', made: '' };
  // Those a recording has once, for the whole program, even when it does not compile.
  const LISTS = ['members', 'records', 'calls', 'access', 'types', 'sends', 'overrides', 'tests', 'funnels', 'generics', 'tries', 'risks', 'functions', 'joins', 'logs', 'pipes'];
  const needs = (show) => [...(show.io ? ['io'] : []), ...(show.threads ? ['threads', 'lambdas'] : []), ...(show.inside ? ['inside'] : []), ...(show.classes ? ['classes'] : []), ...(show.layers ? ['chain'] : []), ...(show.unwind ? ['unwind'] : []), ...(show.lambdas ? ['lambdas'] : []), ...(show.panel ? NEEDS[show.panel].split(',') : [])].filter(Boolean);

  root.JavaMemory = { scene, beat, problems, stepOf, sceneOf, walk, stepAt, birthOf, passed, turn, sentence, roomFor, needs, NEEDS, PANELS };
})();

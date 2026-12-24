/* The magnifiers of the big picture: a piece opened to show how it works inside, step by step.
   A magnifier sits on its piece; a stop can open it on one of its steps (lupa: [id, step] in
   assets/big-picture-data.js). Almost every step is one step of a recording (assets/traces): the
   code with the line that has just run, the stack, the heap, the classes and the console, drawn
   small. So a magnifier cannot show something the pinned JDK did not do. A step is
   run(program, which, sees, en, es): which chooses the step of the recording as a beat of a model
   does (after, calling, start: assets/memory.js), and sees lists what its text says, as path and
   value, for scripts/check.mjs to compare with the recording. Drawn with the lm- classes of
   assets/java.css, with no ids and no inline styles. Runs in Node too, for the build and the check. */
window.JAVA_LUPAS = (() => {
  const { B, svg, box, label, arrow, fig } = window.JAVA_FIGURES;
  const traces = window.JAVA_TRACES || {}, stepOf = window.JavaMemory.stepOf;
  const X = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const r1 = (v) => Math.round(v * 10) / 10;
  const isRef = (v) => typeof v === 'string' && v[0] === '@';
  const W = 440, CODE = { x: 2, w: 206 }, STACK = { x: 214, w: 104 }, HEAP = { x: 328, w: 100 }, TOP = 14;
  const LINE = 10.6, ROW = 16, HEAD = 13, PART = 11, PIPE = 15, BAND = 12, GUARD = 23, CARRIERS = 27, WIDE = 0.6;
  const txt = (x, y, s, size, cls, more = '') => `<text x="${r1(x)}" y="${r1(y)}" font-size="${r1(size)}" class="${cls}"${more}>${X(s)}</text>`;
  const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  /* The lines worth their room, because the box has to fit beside its piece on a small screen:
     everything but blank lines, lone braces, the import, the header of the main class, the
     signature of main and the classes after it, whose fields the objects show; a brace stays when a
     step of the magnifier is on it, and so does a line that a step names in shows: [10]. The body
     of main loses its four spaces, and a method or a field of the class its two. */
  function rowsOf(trace, used) {
    const rows = [], ondisk = !!trace.steps?.[0]?.files;
    let inMain = false, inClass = true, helper = false;
    trace.source.forEach((s, k) => {
      const n = k + 1, main = /static void main\(/.test(s);
      // A program that leaves files: its method that writes them is not drawn, the files are.
      if (ondisk && (helper || /^ {2}static void (?!main\()/.test(s))) {
        helper = !/^ {2}\}$/.test(s);
        return;
      }
      if (/^class /.test(s)) inClass = false;
      if (!used.has(n) && (main || !inClass || /^\s*\}?$/.test(s) || /^(import|public class| {6}throws) /.test(s))) {
        if (main) inMain = true;
        else if (/^ {2}\}$/.test(s)) inMain = false;
        return;
      }
      rows.push([n, s.slice(Math.min(/^ */.exec(s)[0].length, inMain ? 4 : inClass ? 2 : 0))]);
      if (/^ {2}\}$/.test(s)) inMain = false;
    });
    return rows;
  }
  const fold = (l, cls, room = 40) => {
    const out = [];
    let rest = l;
    while (rest.length > room) {
      const at = rest.lastIndexOf(' ', room), k = at > 14 ? at : room;
      out.push([rest.slice(0, k), cls]);
      rest = rest.slice(k).trimStart();
    }
    return [...out, [rest, cls]];
  };
  // The console: what the program printed, and the error in red, cut in lines that fit.
  function consoleOf(trace, s) {
    if (trace.kind === 'compile-error') return trace.errors.flatMap((x) => fold(`${trace.file}:${x.line}: error: ${x.message.split('\n')[0]}`, 'lm-bad'));
    const out = s.out ? s.out.replace(/\n$/, '').split('\n').map((l) => [l, 'lm-out']) : [];
    return s.exception ? [...out, ...fold(`${s.exception.type}: ${s.exception.message}`, 'lm-bad')] : out;
  }
  // The wrappers that only went through a collection or a stream are not drawn: no variable held them.
  const shown = (s) => {
    const own = s.pipe || s.heap.some((o) => o.inside);
    const all = s.heap.filter((o) => !(s.exception && s.exception.ref === o.id) && !(own && (o.gone || o.held) && o.type === 'Integer'));
    return s.files ? all.filter((o) => !o.gone && !within(s, o)).map((o) => ({ ...o, rows: keptIn(s, o), fields: o.fields?.map((f) => f.slice(0, 3)) })) : all;
  };
  /* In a program that reads or writes files: a stream that only another stream reaches is drawn in
     the box of that one; and the box of a stream, a path, a Locale or a bundle has rows, a text or
     an arrow with its name. */
  const held = (s, o) => s.stack.some((f) => f.vars.some((v) => v[2] === '@' + o.id));
  const within = (s, o) => !!o.io && !held(s, o) && s.heap.some((x) => !x.gone && x.io?.over === '@' + o.id);
  const sentIn = (o) => o.io.sent.map((x) => `${x.type} ${x.fields.map((f) => f.join('=')).join(' ')}`);
  const bundleName = (b) => b.name + (b.locale && '_' + b.locale);
  function keptIn(s, o) {
    if (o.path !== undefined) return [[o.path]];
    if (o.type === 'Locale') return [[o.text]];
    if (o.bundle) return [...o.bundle.keys.map((k) => [k.join('=')]), ...(o.bundle.parent ? [['parent', o.bundle.parent]] : [])];
    if (!o.io) return undefined;
    const inner = o.io.over && s.heap.find((x) => '@' + x.id === o.io.over);
    if (inner) return within(s, inner) ? [['→ ' + inner.type], [inner.io.file ?? '…']] : [['over', o.io.over]];
    return o.io.sent?.length ? sentIn(o).map((x) => [x]) : [['…']];
  }
  // What a collection keeps, drawn in its box: boxes in a row, the buckets of a map or, of a stream, whether it was used.
  const insideTall = (q) => (q.kind === 'buckets' ? 11 + ROW * Math.max(1, q.rows.reduce((n, r) => n + r[1].length, 0)) : q.kind === 'stream' ? 16 : 26);
  // The classes the fields of the object come from, from the top down, when they are more than one.
  const partsOf = (o) => (o.fields?.some((f) => f[3]) ? o.chain.filter((c) => o.fields.some((f) => (f[3] ?? o.type) === c)) : []);
  const rowTall = (r) => (r.length > 1 ? ROW : PART);
  const tall = (o) => HEAD + (o.rows ? 3 + o.rows.reduce((h, r) => h + rowTall(r), 0) : o.inside ? insideTall(o.inside) : o.lambda ? (o.lambda.text ? 14 : 3) + ROW * o.fields.length : o.items ? 26 : o.fields ? 3 + ROW * o.fields.length + PART * partsOf(o).length : 16);

  /* With several threads: a stack for each one, one below the other, with its name, its state and the
     line it is at; the carriers of the virtual ones under them; and on the heap, who has the monitor
     of an object and who waits for it, and what a Future, a latch or an executor says of itself. */
  const laneName = (name) => name.replace(/^pool-1-/, '');
  const framesOf = (s, k) => s.stack.filter((f) => f.of === k);
  // A stack with one frame says its method only when the name of the thread does not say it already.
  const headed = (f) => f.method !== 'main' && f.method !== 'lambda';
  const frameTall = (f) => (headed(f) ? HEAD : 2) + ROW * f.vars.length + 2;
  const laneTall = (s, k) => BAND + framesOf(s, k).reduce((h, f) => h + frameTall(f), 0);
  const TYPES = { ThreadPerTaskExecutor: 'ExecutorService' };
  const waitersOf = (s, o) => s.threads.filter((th) => th.state === 'BLOCKED' && th.waits === '@' + o.id).map((th) => laneName(th.name));
  const sharedOf = (s, o, t) => {
    if (o.thread) return laneName(o.thread.name) + ' · ' + o.thread.state;
    if (o.future) return o.future.state === 'empty' ? t('empty', 'vacío') : o.future.state === 'cancelled' ? t('cancelled', 'cancelado') : cut(o.future.holds.replace(/: .*/, ''), 19);
    if (o.pool) return `${o.pool.state} · ${t('queue', 'cola')} ${o.pool.queue.length}`;
    if (o.type === 'CountDownLatch') return t('count: ', 'cuenta: ') + o.text;
    return o.text ? cut(o.text.replace(/: .*/, '').replace(/^.*\./, ''), 19) : '…';
  };
  function lanesOf(s, prev, lay, value, t) {
    let out = '';
    s.threads.forEach((th, k) => {
      const y = lay.lanes[k], name = laneName(th.name), over = th.state === 'TERMINATED', cls = th.state === 'BLOCKED' ? 'lm-red' : 'lm-mute';
      out += `<g data-box="" class="lm-frame${k === s.moved ? ' lm-top' : ''}"><rect x="${STACK.x}" y="${r1(y)}" width="${STACK.w}" height="${laneTall(s, k)}" rx="4"/>${txt(STACK.x + 5, y + 9, name, 8, 'lm-method')}${txt(STACK.x + 10 + name.length * 4.8, y + 9, over || !framesOf(s, k).length ? th.state : `${th.state} ${th.at}`, 6.8, cls)}</g>`;
      let fy = y + BAND;
      framesOf(s, k).forEach((f, i) => {
        const old = prev?.stack.filter((q) => q.of === k)[i], same = old?.method === f.method ? old : null;
        if (headed(f)) out += txt(STACK.x + 5, fy + 9, f.method, 8.2, 'lm-type');
        fy += headed(f) ? HEAD : 2;
        f.vars.forEach(([v, , x]) => {
          out += txt(STACK.x + 6, fy + 10, v, 8.8, 'lm-code') + value(STACK.x + STACK.w - 49, fy + 1, 44, 13, x, !!prev && same?.vars.find((q) => q[0] === v)?.[2] !== x);
          fy += ROW;
        });
        fy += 2;
      });
    });
    if (!lay.carriers) return out;
    const y = lay.under;
    out += `<g data-box="" class="lm-statics"><rect x="${STACK.x}" y="${r1(y)}" width="${STACK.w}" height="${CARRIERS}" rx="4"/>${txt(STACK.x + 5, y + 9, t('carriers', 'portadores'), 7.8, 'lm-type')}</g>`;
    for (let c = 1; c <= lay.carriers; c++) {
      const on = s.threads.find((th) => th.carrier === c), was = prev?.threads?.find((th) => th.carrier === c), each = (STACK.w - 4) / lay.carriers, x = STACK.x + 3 + each * (c - 1);
      out += txt(x + 1, y + 21, c, 7, 'lm-num') + `<g data-box="" class="${!on ? 'lm-null' : prev && on.name !== was?.name ? 'lm-new' : 'lm-val'}"><rect x="${r1(x + 7)}" y="${r1(y + 12)}" width="${r1(each - 9)}" height="12" rx="3"/>${txt(x + 7 + (each - 9) / 2, y + 21, on ? on.name : t('free', 'libre'), 7.2, on ? 'lm-code' : 'lm-mute', ' text-anchor="middle"')}</g>`;
    }
    return out;
  }
  // Under the object whose monitor some thread takes: who has it, and who is at the door.
  const guardOf = (s, o, p, t) => {
    const y = p.y + p.h - GUARD, who = o.owner === undefined ? t('free', 'libre') : laneName(s.threads[o.owner].name), at = waitersOf(s, o);
    return txt(p.x + 6, y + 9, `monitor: ${who}`, 8.4, o.owner === undefined ? 'lm-mute' : 'lm-type') + (at.length ? txt(p.x + 6, y + 20, `${t('blocked', 'bloqueado')}: ${at.join(', ')}`, 8.4, 'lm-red') : '');
  };

  /* Under the stack of a program with files: what there is on the disk or, once getBundle has
     answered, the files it looks for, in order: the ones of the Locale asked for and, if none of
     them is there, the ones of the default Locale, and the base one, the parent, at the end. */
  const localesOf = (name, tag) => tag.split('_').map((_, k, all) => name + '_' + all.slice(0, all.length - k).join('_'));
  function underOf(s) {
    const files = s.files.map(([name, , text]) => [name.replace(/\.properties$/, ''), text ?? '']), last = s.locale ? [['default ' + s.locale]] : [];
    const found = s.heap.find((o) => !o.gone && o.bundle && held(s, o))?.bundle;
    if (!found) return [...files, ...last];
    const asked = localesOf(found.name, s.heap.find((o) => !o.gone && o.type === 'Locale').text), at = bundleName(found);
    const names = [...asked, ...(asked.includes(at) ? [] : localesOf(found.name, s.locale)), found.name];
    return [...names.map((n) => [n, files.find((f) => f[0] === n)?.[1], n === at]), ...last];
  }
  function diskOf(s, lay, t) {
    const rows = underOf(s), y = lay.pipe + 2, search = rows.some((r) => r.length > 2);
    if (!rows.length) return '';
    return `<g data-box="" class="lm-statics"><rect x="${STACK.x}" y="${r1(y)}" width="${STACK.w}" height="${13 + PART * rows.length}" rx="4"/>${txt(STACK.x + 6, y + 9, search ? t('the search', 'la búsqueda') : t('on the disk', 'en el disco'), 7.8, 'lm-type')}${rows.map(([name, text, on], k) => {
      const ry = y + 19 + k * PART;
      if (name.startsWith('default ')) return txt(STACK.x + 6, ry, t('default: ', 'por defecto: ') + name.slice(8), 7.4, 'lm-mute');
      return (on ? `<g><rect class="lm-row-on" x="${STACK.x + 1}" y="${r1(ry - 8)}" width="${STACK.w - 2}" height="${PART}"/></g>` : '') + txt(STACK.x + 6, ry, name, 7.4, text === undefined ? 'lm-mute' : 'lm-code') + txt(STACK.x + STACK.w - 20, ry, text ?? t('no file', 'no está'), 7, text === undefined ? 'lm-mute' : 'lm-code', ' text-anchor="end"');
    }).join('')}</g>`;
  }

  /* What the steps of one program share, so that nothing moves from one to the next: the rows of
     the code, the place of every object and the height of the drawing. */
  function layout(trace, steps, named = []) {
    const used = new Set([...steps.map((s) => s.line), ...named]);
    const rows = rowsOf(trace, used), chars = Math.max(...rows.map((r) => r[1].length));
    const size = Math.min(9.2, (CODE.w - 22) / (chars * WIDE));
    const place = new Map();
    const objects = new Map(steps.flatMap(shown).map((o) => [o.id, o])), guarded = new Set(steps.flatMap((s) => s.heap).filter((o) => o.owner !== undefined).map((o) => o.id));
    let y = TOP;
    for (const o of [...objects.values()].sort((a, b) => a.id - b.id)) {
      // A collection can grow from one step to another: its box has the height of the tallest one.
      const h = o.inside || o.rows ? Math.max(...steps.flatMap(shown).filter((q) => q.id === o.id).map(tall)) : tall(o) + (guarded.has(o.id) ? GUARD : 0);
      place.set(o.id, { x: HEAP.x, y, w: HEAP.w, h });
      y += h + 9;
    }
    const statics = Math.max(0, ...steps.map((s) => s.statics.length)), classes = y;
    if (statics) y += 15 + ROW * statics + 9;
    const lines = Math.max(1, ...steps.map((s) => consoleOf(trace, s).length));
    const code = TOP + rows.length * LINE + 8;
    // Each thread has its place, the one of its tallest step, and the carriers go under the last one.
    const lanes = [], carriers = Math.max(0, ...steps.flatMap((s) => (s.threads ?? []).map((th) => th.carrier ?? 0)));
    let under = TOP;
    for (let k = 0; steps.some((s) => s.threads?.[k]); k++) {
      lanes.push(under);
      under += Math.max(...steps.filter((s) => s.threads?.[k]).map((s) => laneTall(s, k))) + 5;
    }
    const stack = lanes.length ? under + (carriers ? CARRIERS : 0) : Math.max(...steps.map((s) => TOP + s.stack.reduce((h, f) => h + HEAD + 4 + ROW * f.vars.length + 6, 0)));
    const stations = Math.max(0, ...(trace.pipes || []).map((p) => p.stations.length + (p.stations.at(-1).kind === 'end' ? 0 : 1)));
    const files = Math.max(0, ...steps.filter((s) => s.files).map((s) => underOf(s).length));
    const h = Math.max(code + 6 + lines * 10.5 + 8, stack + (stations ? 16 + PIPE * stations : files ? 17 + PART * files : 0), y - 9) + 3;
    return { rows, size, place, classes, code, h, pipe: stack, lanes, under, carriers, guarded };
  }

  function codeOf(trace, lay, line, waiting, bad) {
    const at = (k) => TOP + 11 + k * LINE;
    return `<g data-box="" class="lm-panel"><rect x="${CODE.x}" y="${TOP}" width="${CODE.w}" height="${lay.code - TOP}" rx="4"/>${lay.rows.map(([n, s], k) => {
      const cls = n === line ? (bad ? 'lm-row-bad' : 'lm-row-on') : waiting.has(n) ? 'lm-row-wait' : '';
      return `${cls ? `<rect class="${cls}" x="${CODE.x + 1}" y="${r1(at(k) - 8.4)}" width="${CODE.w - 2}" height="${r1(LINE)}"/>` : ''}${txt(CODE.x + 14, at(k), n, 7.5, 'lm-num', ' text-anchor="end"')}${txt(CODE.x + 19, at(k), s, lay.size, 'lm-code')}`;
    }).join('')}</g>`;
  }
  function consoleBox(trace, s, lay, t) {
    const y = lay.code + 6, h = lay.h - y - 1, lines = consoleOf(trace, s);
    return `<g data-box="" class="lm-console"><rect x="${CODE.x}" y="${r1(y)}" width="${CODE.w}" height="${r1(h)}" rx="4"/>${lines.length ? lines.map(([l, cls], k) => txt(CODE.x + 7, y + 11.5 + k * 10.5, l, 8.4, cls)).join('') : txt(CODE.x + 7, y + 11.5, t('nothing printed yet', 'todavía no imprimió nada'), 8.4, 'lm-mute')}</g>`;
  }

  // The inside of a collection. The spare boxes of an array are drawn empty, and the ends of a deque have their name.
  function insideOf(o, p, old, value, t) {
    const q = o.inside, was = old?.inside, y = p.y + HEAD;
    if (q.kind === 'stream') return txt(p.x + p.w / 2, y + 10.5, q.used ? t('already used', 'ya se usó') : t('not used yet', 'todavía sin usar'), 8.4, 'lm-code', ' text-anchor="middle"');
    if (q.kind === 'buckets') {
      const full = new Set(q.rows.map((r) => r[0])), w = (p.w - 10) / Math.max(1, q.room);
      let out = q.room ? '' : txt(p.x + p.w / 2, y + 11, t('no bucket yet', 'ninguna cubeta'), 8.4, 'lm-mute', ' text-anchor="middle"'), k = 0;
      for (let b = 0; b < q.room; b++) out += `<g class="${full.has(b) ? 'lm-new' : 'lm-null'}"><rect x="${r1(p.x + 5 + b * w)}" y="${r1(y + 3)}" width="${r1(w - 1)}" height="6" rx="1"/></g>`;
      for (const [b, entries] of q.rows) for (const [key, v] of entries) {
        const ry = y + 11 + k++ * ROW, before = was?.rows.flatMap((r) => r[1]).find((e) => e[0] === key);
        out += txt(p.x + 5, ry + 10, b, 7, 'lm-num') + value(p.x + 17, ry + 1, 25, 13, key, !!was && !before) + value(p.x + 45, ry + 1, p.w - 50, 13, v, !!was && before?.[1] !== v);
      }
      return out;
    }
    const room = q.room ?? q.cells.length, cw = Math.min(30, (p.w - 8) / Math.max(1, room));
    let out = '';
    for (let k = 0; k < room; k++) {
      const x = p.x + 4 + k * cw, v = q.cells[k];
      const name = q.kind !== 'ends' ? k : k === 0 ? t('first', 'primero') : k === room - 1 ? t('last', 'último') : '';
      out += txt(x + cw / 2, y + 7, name, 7, 'lm-num', ' text-anchor="middle"');
      out += v === undefined ? `<g data-box="" class="lm-null"><rect x="${r1(x + 1)}" y="${r1(y + 9)}" width="${r1(cw - 2)}" height="14" rx="3"/></g>` : value(x + 1, y + 9, cw - 2, 14, v, !!was && was.cells[k] !== v);
    }
    return room ? out : txt(p.x + p.w / 2, y + 15, t('empty', 'vacío'), 8.4, 'lm-mute', ' text-anchor="middle"');
  }
  // The object of a lambda: its body, which has not run, and the copies it captured. The one the JDK makes for andThen keeps the other two.
  function lambdaOf(o, p, value, t) {
    const own = o.lambda.text, y = p.y + HEAD;
    return (own ? txt(p.x + 6, y + 10, own, 8.2, 'lm-code') : '') + o.fields.map(([field, , v], k) => txt(p.x + 6, y + (own ? 24 : 11) + k * ROW, own ? field : t(['first', 'then'][k], ['primero', 'después'][k]), 8.8, 'lm-code') + value(p.x + p.w - 47, y + (own ? 15 : 2) + k * ROW, 42, 13, v, false, p)).join('');
  }
  /* The stations of a pipeline, under the stack, from the source to the terminal operation. Before
     that one asks, they are only names; in a step with seen, the last element that left the source
     is in the stations it has gone through, with a cross where it stayed; and when the operation has
     ended, its result is in the last one. */
  function pipeOf(trace, s, lay, t) {
    const run = s.pipe, p = run ? trace.pipes[run.pipe] : (trace.pipes || []).find((x) => x.to === s.line);
    if (!p) return '';
    const at = new Map(), done = run && s.seen === undefined, events = run ? run.events.slice(0, s.seen) : [], end = p.stations.length - 1, list = (v) => (v?.list ? `[${v.list.join(', ')}]` : v?.replace?.(/^Optional\[(.*)\]$/, '$1') ?? v);
    if (!done) for (const e of events) {
      if (!e[0]) for (let k = 0; k < end; k++) at.delete(k);
      at.set(e[0], e[1] ?? '✗');
      if (e[3] !== undefined) at.set(end, list(e[3]));
    }
    if (done) at.set(end, list(run.result));
    const y = lay.pipe + 2, rows = p.stations.map((x) => x.name), last = events.at(-1)?.[0];
    if (p.stations[end].kind !== 'end') rows.push(null);
    let out = `<g data-box="" class="lm-frame lm-top"><rect x="${STACK.x}" y="${r1(y)}" width="${STACK.w}" height="${12 + PIPE * rows.length}" rx="4"/>${txt(STACK.x + 6, y + 9, t('stations', 'estaciones'), 7.8, 'lm-type')}</g>`;
    rows.forEach((name, k) => {
      const ry = y + 11 + k * PIPE, v = at.get(k), x = STACK.x + 54, w = STACK.w - 58;
      out += txt(STACK.x + 6, ry + 9.5, name ?? t('nobody asks', 'nadie pide'), 8.2, name ? 'lm-code' : 'lm-mute');
      if (name) out += `<g data-box="" class="${v === undefined ? 'lm-null' : k === last || done ? 'lm-new' : 'lm-val'}"><rect x="${x}" y="${r1(ry + 1)}" width="${w}" height="12" rx="3"/>${v === undefined ? '' : txt(x + w / 2, ry + 10, v, 8, v === '✗' ? 'lm-red' : 'lm-code', ' text-anchor="middle"')}</g>`;
    });
    return out;
  }
  function memory(trace, s, prev, lay, t) {
    let out = codeOf(trace, lay, s.line, new Set(s.threads ? s.threads.filter((th, k) => k !== s.moved && th.at).map((th) => th.at) : s.stack.slice(0, -1).map((f) => f.line))) + consoleBox(trace, s, lay, t);
    const arrows = [];
    const value = (x, y, w, h, v, fresh, owner) => {
      const cls = fresh ? 'lm-new' : v === 'null' ? 'lm-null' : 'lm-val';
      if (isRef(v)) arrows.push([x + w / 2, y + h / 2, +v.slice(1), owner]);
      const inner = isRef(v) ? `<circle class="lm-dot" cx="${r1(x + w / 2)}" cy="${r1(y + h / 2)}" r="3"/>` : txt(x + w / 2, y + h / 2 + 3, v, w < 26 ? 7.8 : 8.6, v === 'null' ? 'lm-mute' : 'lm-code', ' text-anchor="middle"');
      return `<g data-box="" class="${cls}"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${h}" rx="3"/>${inner}</g>`;
    };
    // The stack: the oldest frame on top, one box per variable.
    let y = TOP;
    if (s.threads) out += lanesOf(s, prev, lay, value, t);
    else s.stack.forEach((f, i) => {
      const old = prev?.stack[i]?.method === f.method ? prev.stack[i] : null, h = HEAD + 4 + ROW * f.vars.length;
      out += `<g data-box="" class="lm-frame${i === s.stack.length - 1 ? ' lm-top' : ''}"><rect x="${STACK.x}" y="${r1(y)}" width="${STACK.w}" height="${h}" rx="4"/>${txt(STACK.x + 6, y + 10, f.method, 8.8, 'lm-method')}</g>`;
      f.vars.forEach(([name, , v], k) => {
        const ry = y + HEAD + k * ROW, before = old?.vars.find((p) => p[0] === name);
        out += txt(STACK.x + 6, ry + 10, name, 8.8, 'lm-code') + value(STACK.x + STACK.w - 49, ry + 1, 44, 13, v, !!prev && before?.[2] !== v);
      });
      y += h + 6;
    });
    // The heap: one box per object, with its class in the header.
    for (const o of shown(s)) {
      const p = lay.place.get(o.id), old = prev?.heap.find((q) => q.id === o.id), shared = o.pool && !o.pool.state ? 'pool' : o.cache ? t('cache', 'caché') : '';
      const cls = o.gone ? 'lm-lost' : prev && !old ? 'lm-born' : shared ? 'lm-shared' : 'lm-obj';
      const parts = partsOf(o), bands = parts.map((c, k) => [c, p.y + HEAD + k * PART + ROW * o.fields.findIndex((f) => (f[3] ?? o.type) === c)]);
      const name = (o.bundle ? 'bundle ' + bundleName(o.bundle) : o.items ? o.type.replace('[]', `[${o.items.length}]`) : s.threads ? TYPES[o.type] ?? o.type : o.type) + (shared ? ' · ' + shared : o.gone ? t(' · lost', ' · perdido') : '');
      out += `<g data-box="" class="${cls}"><rect x="${p.x}" y="${r1(p.y)}" width="${p.w}" height="${p.h}" rx="4"/><path class="lm-head" d="M${p.x} ${r1(p.y + HEAD - 1)}v${-(HEAD - 5)}a4 4 0 0 1 4 -4h${p.w - 8}a4 4 0 0 1 4 4v${HEAD - 5}z"/>${txt(p.x + 6, p.y + 9.5, cut(name, 19), 8.4, 'lm-class')}${bands.map(([c, by]) => `<path class="lm-head" d="M${p.x} ${r1(by + 1)}h${p.w}v${PART - 1}h-${p.w}z"/>${txt(p.x + 6, by + 9, t('from ', 'de ') + c, 7.8, 'lm-class')}`).join('')}${s.threads && o.opaque ? txt(p.x + p.w / 2, p.y + HEAD + 10.5, sharedOf(s, o, t), o.pool?.state ? 7.4 : 8.4, 'lm-code', ' text-anchor="middle"') : o.rows ? '' : o.text !== undefined && !o.fields ? txt(p.x + p.w / 2, p.y + HEAD + 10.5, `"${o.text}"`, 8.8, 'lm-code', ' text-anchor="middle"') : o.opaque && !o.inside ? txt(p.x + p.w / 2, p.y + HEAD + 10.5, '…', 9, 'lm-mute', ' text-anchor="middle"') : ''}</g>`;
      if (lay.guarded.has(o.id)) out += guardOf(s, o, p, t);
      if (o.rows) {
        let ry = p.y + HEAD + 1;
        for (const [text, to] of o.rows) {
          out += txt(p.x + 6, ry + (to ? 10 : 8.5), !to ? text : text === 'over' ? t('over', 'sobre') : t('parent', 'padre'), Math.min(8.2, (p.w - 10) / (text.length * WIDE)), 'lm-code') + (to ? value(p.x + p.w - 47, ry + 1, 42, 13, to, false, p) : '');
          ry += to ? ROW : PART;
        }
      } else if (o.inside) out += insideOf(o, p, old, value, t);
      else if (o.lambda) out += lambdaOf(o, p, value, t);
      else if (o.items) {
        const cw = Math.min(30, (p.w - 8) / o.items.length);
        o.items.forEach((v, k) => {
          out += txt(p.x + 4 + k * cw + cw / 2, p.y + HEAD + 7, k, 7, 'lm-num', ' text-anchor="middle"') + value(p.x + 5 + k * cw, p.y + HEAD + 9, cw - 2, 14, v, !!old && old.items[k] !== v, p);
        });
      } else if (o.fields) {
        o.fields.forEach(([field, , v, from], k) => {
          const ry = p.y + HEAD + 1 + k * ROW + PART * (parts.indexOf(from ?? o.type) + 1);
          out += txt(p.x + 6, ry + 10, field, 8.8, 'lm-code') + value(p.x + p.w - 47, ry + 1, 42, 13, v, !!old && old.fields[k][2] !== v, p);
        });
      }
    }
    out += pipeOf(trace, s, lay, t);
    if (s.files) out += diskOf(s, lay, t);
    // The classes: one box per static field, for the class and not for an object.
    if (s.statics.length) {
      out += `<g data-box="" class="lm-statics"><rect x="${HEAP.x}" y="${r1(lay.classes)}" width="${HEAP.w}" height="${15 + ROW * s.statics.length}" rx="4"/>${txt(HEAP.x + 6, lay.classes + 10, t('class ', 'clase ') + s.statics[0][0], 8.4, 'lm-type')}</g>`;
      s.statics.forEach(([type, name, , v], k) => {
        const ry = lay.classes + 12 + k * ROW, before = prev?.statics.find((q) => q[0] === type && q[1] === name);
        out += txt(HEAP.x + 6, ry + 10, name, 8.8, 'lm-code') + value(HEAP.x + HEAP.w - 47, ry + 1, 42, 13, v, !!prev && before?.[3] !== v, { x: HEAP.x, y: lay.classes, w: HEAP.w, h: 15 });
      });
    }
    // An arrow enters its object by the left from the stack; from the heap, straight down to the
    // object right below a row of boxes, or around by the right.
    for (const [x, y0, id, owner] of arrows) {
      const p = lay.place.get(id);
      if (!p) continue;
      const ty = p.y + 6.5;
      if (!owner) out += `<path class="lm-arrow" d="M${r1(x)} ${r1(y0)}C${r1(x + 24)} ${r1(y0)},${p.x - 18} ${r1(ty)},${p.x - 6} ${r1(ty)}"/><path class="lm-tip" d="M${p.x - 1} ${r1(ty)}l-6.5 -3v6z"/>`;
      else if (p.y > owner.y && p.y - owner.y - owner.h < 12 && y0 > owner.y + 24 && x < p.x + 40) out += `<path class="lm-arrow" d="M${r1(x)} ${r1(y0)}V${r1(p.y - 6)}"/><path class="lm-tip" d="M${r1(x)} ${r1(p.y - 1)}l-3 -6.5h6z"/>`;
      else out += `<path class="lm-arrow" d="M${r1(x)} ${r1(y0)}C${r1(x + 38)} ${r1(y0)},${r1(p.x + p.w + 14)} ${r1(ty)},${p.x + p.w + 6} ${r1(ty)}"/><path class="lm-tip" d="M${p.x + p.w + 1} ${r1(ty)}l6.5 -3v6z"/>`;
    }
    return out;
  }
  const heads = (t, compile) => label(CODE.x + 4, 9, t('CODE', 'CÓDIGO'), 'gl-s gl-m') + (compile ? label(STACK.x + 4, 9, t('COMPILER', 'COMPILADOR'), 'gl-s gl-m') : label(STACK.x + 4, 9, t('STACK', 'PILA'), 'gl-s gl-m') + label(HEAP.x + 4, 9, t('HEAP', 'MONTÓN'), 'gl-s gl-m'));

  const run = (key, which, sees, en, es) => ({ key, which, sees, caption: B(en, es) });
  /* A terminal operation runs inside one line. A step with seen: k shows it half run, with k things
     already moved: memory is the one of the step before, and the line, the one of the station. */
  function passed(trace, index, seen) {
    const s = trace.steps[index];
    if (seen === undefined) return s;
    const e = s.pipe.events[seen - 1];
    const before = trace.steps[index - 1], heap = before.heap.map((o) => (o.inside?.kind === 'stream' ? s.heap.find((x) => x.id === o.id) : o));
    return { ...before, heap, line: trace.pipes[s.pipe.pipe].stations[e[0]].line, pipe: s.pipe, seen, out: s.out.slice(0, e[2]) };
  }
  /* A program that is a folder of modules, after one of its commands: the lines that matter of the
     files it shows, with the number they have in their file; the command and what it printed; each
     module with what it exports, uses and provides, and an arrow to each module it reads; and what
     the commands left, when it is more than class files. */
  function linesIn(trace) {
    const rows = [];
    let n = 0, main = false;
    trace.source.forEach((s, k) => {
      const file = /^\/\/ (.*)$/.exec(s)?.[1];
      if (file) {
        main = !file.endsWith('module-info.java');
        n = 0;
        return rows.push([k + 1, '', file]);
      }
      n++;
      if (!/^\s*\}?$|^package |^public class |static void main\(/.test(s)) rows.push([k + 1, n, s.slice(main ? 4 : 0)]);
    });
    return rows;
  }
  const saidBy = (s) => (!s.run ? [] : [...fold('$ ' + s.run, 'lm-mute', 38), ...(s.exit ? fold(s.out.split('\n')[0].replace(/^.*\//, ''), 'lm-bad', 38) : s.out ? s.out.trimEnd().split('\n').map((l) => [l, 'lm-out']) : [])]);
  const leftBy = (trace, s) => [...new Set(s.files.filter((f) => ![...trace.others, ...trace.source.map((l) => l.slice(3))].includes(f)).map((f) => f.replace(/\/.*/, '/')))];
  function modulesOf(trace, s, t) {
    if (/^java -cp /.test(s.run)) return [{ name: t('unnamed module', 'módulo sin nombre'), rows: [[s.run.split(' ')[2], 'lm-code']] }];
    const own = s.reads?.find((m) => m.automatic);
    if (own) return [{ name: own.name, rows: [[t('automatic', 'automático'), 'lm-type']] }];
    const first = trace.declared.find((m) => m.name === 'shop') ?? trace.declared[0], near = first.requires.map((r) => r[0]);
    const used = new Set(trace.declared.flatMap((m) => m.uses)), rank = (m) => (m === first ? 0 : near.includes(m.name) ? 1 : 2);
    return [...trace.declared].sort((a, b) => rank(a) - rank(b)).map((m) => ({
      name: m.name,
      found: /^java /.test(s.run) && m.provides.some((p) => used.has(p[0])),
      reads: s.run ? s.reads?.find((r) => r.name === m.name)?.reads ?? m.requires.map((r) => r[0]) : [],
      rows: [
        ...(m.exports.length ? m.packages.map((p) => (m.exports.some((e) => e[0] === p) ? ['exports ' + p, 'lm-code'] : [p + t(' · closed', ' · cerrado'), 'lm-red'])) : [[t('exports nothing', 'no exporta nada'), 'lm-mute']]),
        ...m.uses.map((u) => ['uses ' + u, 'lm-type']), ...m.provides.flatMap((p) => ['provides ' + p[0], '  with ' + p[1].join(', ')].map((x) => [x, 'lm-type'])),
      ],
    }));
  }
  function projectFig(trace, s, steps) {
    const rows = linesIn(trace), code = TOP + rows.length * LINE + 8, size = Math.min(9.2, (CODE.w - 22) / (Math.max(...rows.map((r) => r[2].length)) * WIDE));
    const lines = Math.max(1, ...steps.map((x) => saidBy(x).length)), extra = steps.some((x) => leftBy(trace, x).some((f) => f !== 'out/')), high = (m) => HEAD + 4 + PART * m.rows.length;
    const same = (en) => en, under = Math.max(...steps.map((x) => modulesOf(trace, x, same).reduce((y, m, k) => (k === 1 ? Math.max(y, TOP + high(m)) : k > 1 ? y + 18 + high(m) : TOP + high(m)), 0)));
    const h = Math.max(code + 6 + lines * 10.5 + 8, under + (extra ? 34 : 0)) + 3;
    return (t) => {
      const at = (k) => TOP + 11 + k * LINE, said = saidBy(s), y = code + 6, boxes = new Map(), left = leftBy(trace, s), was = steps[steps.indexOf(s) - 1];
      let out = label(CODE.x + 4, 9, t('CODE', 'CÓDIGO'), 'gl-s gl-m') + label(STACK.x + 4, 9, t('MODULES', 'MÓDULOS'), 'gl-s gl-m');
      out += `<g data-box="" class="lm-panel"><rect x="${CODE.x}" y="${TOP}" width="${CODE.w}" height="${r1(code - TOP)}" rx="4"/>${rows.map(([k, n, l], i) => (n === '' ? txt(CODE.x + 6, at(i), l, 7.8, 'lm-type') : (k === s.line ? `<rect class="lm-row-bad" x="${CODE.x + 1}" y="${r1(at(i) - 8.4)}" width="${CODE.w - 2}" height="${LINE}"/>` : '') + txt(CODE.x + 14, at(i), n, 7.5, 'lm-num', ' text-anchor="end"') + txt(CODE.x + 19, at(i), l, size, 'lm-code'))).join('')}</g>`;
      out += `<g data-box="" class="lm-console"><rect x="${CODE.x}" y="${r1(y)}" width="${CODE.w}" height="${r1(h - y - 1)}" rx="4"/>${said.length ? said.map(([l, cls], k) => txt(CODE.x + 7, y + 11.5 + k * 10.5, l, 8.4, cls)).join('') : txt(CODE.x + 7, y + 11.5, t('no command has run', 'no corrió ningún comando'), 8.4, 'lm-mute')}</g>`;
      let my = TOP;
      modulesOf(trace, s, t).forEach((m, k) => {
        const x = k ? HEAP.x : STACK.x, w = k ? HEAP.w : STACK.w, b = { x, y: k > 1 ? my + 18 : TOP, w, h: high(m), m };
        if (k) my = b.y + b.h;
        boxes.set(m.name, b);
        out += `<g data-box="" class="${m.found ? 'lm-born' : 'lm-obj'}"><rect x="${x}" y="${r1(b.y)}" width="${w}" height="${b.h}" rx="4"/><path class="lm-head" d="M${x} ${r1(b.y + HEAD - 1)}v${-(HEAD - 5)}a4 4 0 0 1 4 -4h${w - 8}a4 4 0 0 1 4 4v${HEAD - 5}z"/>${txt(x + 6, b.y + 9.5, m.name, 8.4, 'lm-class')}${m.rows.map(([l, cls], i) => txt(x + 6, b.y + HEAD + 9 + i * PART, l, Math.min(8, (w - 9) / (l.length * WIDE)), cls)).join('')}</g>`;
      });
      for (const a of boxes.values()) for (const name of a.m.reads ?? []) {
        const b = boxes.get(name);
        if (!b) continue;
        const x = a.x + a.w / 2, down = b.y > a.y;
        if (a.x === b.x) out += `<path class="lm-arrow" d="M${x} ${r1(down ? a.y + a.h : a.y)}V${r1(down ? b.y - 6 : b.y + b.h + 6)}"/><path class="lm-tip" d="M${x} ${r1(down ? b.y - 1 : b.y + b.h + 1)}l-3 ${down ? -6.5 : 6.5}h6z"/>`;
        else if (b.y === a.y) out += `<path class="lm-arrow" d="M${a.x + a.w} ${r1(a.y + 6.5)}H${b.x - 6}"/><path class="lm-tip" d="M${b.x - 1} ${r1(b.y + 6.5)}l-6.5 -3v6z"/>`;
        else out += `<path class="lm-arrow" d="M${x} ${r1(a.y + a.h)}V${r1(b.y + 6.5)}H${b.x - 6}"/><path class="lm-tip" d="M${b.x - 1} ${r1(b.y + 6.5)}l-6.5 -3v6z"/>`;
      }
      if (extra) {
        out += `<g data-box="" class="lm-statics"><rect x="${STACK.x}" y="${r1(under + 8)}" width="${HEAP.x + HEAP.w - STACK.x}" height="25" rx="4"/>${txt(STACK.x + 6, under + 17, t('on the disk', 'en el disco'), 7.8, 'lm-type')}`;
        let x = STACK.x + 6;
        for (const f of left) {
          out += txt(x, under + 28, f, 8.2, was && !leftBy(trace, was).includes(f) ? 'lm-type' : 'lm-code');
          x += f.length * 4.95 + 12;
        }
        out += '</g>';
      }
      return svg(W, r1(h), out);
    };
  }
  // The steps of a magnifier, drawn: the ones of the same program share their layout.
  function drawn(steps) {
    const at = (s) => passed(traces[s.key], stepOf(traces[s.key], s.which), s.which.seen);
    return steps.map((st, i) => {
      if (!st.key) return st;
      const trace = traces[st.key];
      if (trace.project) {
        const mine = steps.filter((x) => x.key === st.key).map((x) => trace.steps[stepOf(trace, x.which)]), index = stepOf(trace, st.which), s = trace.steps[index];
        return { ...fig(projectFig(trace, s, mine), st.caption), run: { key: st.key, step: index, line: s.line && linesIn(trace).find((r) => r[0] === s.line)[1], sees: st.sees } };
      }
      if (trace.kind === 'compile-error') {
        // The message goes beside the code, and not below: the box has to fit next to its piece.
        const line = trace.errors[0].line, empty = { line, out: '', stack: [], heap: [], statics: [] }, lay = layout(trace, [empty]);
        const w = W - STACK.x - 4, said = consoleOf(trace, empty), y = TOP + said.length * 10.5 + 11, h = Math.max(lay.code, y + 16);
        return {
          ...fig((t) => svg(W, r1(h + 1), heads(t, true) + codeOf(trace, lay, line, new Set(), true) + `<g data-box="" class="lm-console"><rect x="${STACK.x}" y="${TOP}" width="${w}" height="${r1(y - TOP - 3)}" rx="4"/>${said.map(([l, cls], k) => txt(STACK.x + 7, TOP + 11.5 + k * 10.5, l, 8.4, cls)).join('')}</g><g data-box="" class="lm-stop"><rect x="${STACK.x}" y="${r1(y)}" width="${w}" height="${r1(h - y)}" rx="4"/>${txt(STACK.x + w / 2, (y + h) / 2 + 3, t('Does not compile: there is no class file', 'No compila: no hay archivo de clase'), 9, 'lm-red', ' text-anchor="middle"')}</g>`), st.caption),
          run: { key: st.key, sees: st.sees },
        };
      }
      const lay = layout(trace, steps.filter((x) => x.key === st.key).map(at), steps.filter((x) => x.key === st.key).flatMap((x) => x.which.shows ?? [])), index = stepOf(trace, st.which), s = at(st);
      const before = steps[i - 1]?.key === st.key ? at(steps[i - 1]) : index > 0 ? trace.steps[index - 1] : null;
      return { ...fig((t) => svg(W, r1(lay.h), heads(t) + memory(trace, s, before, lay, t)), st.caption), run: { key: st.key, step: index, line: s.line, sees: st.sees } };
    });
  }

  /* What a step of a recording holds at a path, as text, for scripts/check.mjs: a variable of a
     frame (main.pages), of a field (main.book.pages) or of a box of an array (main.days[0]), a
     static field (Library.loans); out, the console; frames, the calls in progress; lost, how many
     objects nothing reaches; heap.Book, how many objects of that class there are; and a == b, for
     whether two places hold the same arrow. An arrow reads as what is at its end. Of a collection:
     list.size, list.room and list[0]; of a map, titles.<3>, what a key leads to, and titles.bucket<3>;
     of a stream, big.used. And of a pipeline, event 2, the second thing that moved in it, sofar 2,
     what the terminal operation had by then, and result.
     With several threads, thread t, its state; thread t.line, the line it is at; thread t.frames,
     its calls; t/n, a variable of its last frame; main.box.monitor, who has it, and main.box.blocked,
     who waits for it; main.f.value, what a Future holds; main.pool.state and main.pool.queue; and
     carrier 1, the thread mounted on it.
     In a program with files: disk, their names; default, the default Locale; main.p.path;
     main.out.wraps, the stream it writes to or reads from, and main.in.wraps.file; main.bytes.sent,
     the objects that went in the bytes with the fields that did; main.b.name, main.b.parent and
     main.b.<hi>, the text that the bundle itself has for a key. In one that is a folder: run, exit
     and out, of the command; error, the first one that javac gave; shop reads, the modules it reads;
     old automatic; and file hi.jar, whether it is there. */
  function look(s, path) {
    if (path === 'out') return s.out;
    if (s.files) {
      const module = /^(\S+) (reads|automatic)$/.exec(path), m = module && s.reads?.find((x) => x.name === module[1]);
      if (module) return module[2] === 'reads' ? m?.reads.join(', ') : m && String(!!m.automatic);
      if (path.startsWith('file ')) return String(s.files.some((f) => f === path.slice(5)));
      if (path === 'disk') return s.files.map((f) => f[0]).join(', ');
      if (path === 'default') return s.locale;
      if (path === 'run') return s.run;
      if (path === 'exit') return String(s.exit);
      if (path === 'error') return /error: (.*)/.exec(s.out)?.[1];
    }
    if (path === 'frames') return s.stack.map((f) => f.method).join(' > ');
    if (path === 'lost') return String(s.heap.filter((o) => o.gone).length);
    if (path === 'exception') return s.exception?.type.replace(/^.*\./, '');
    if (path.startsWith('heap.')) return String(s.heap.filter((o) => o.type === path.slice(5)).length);
    if (s.threads) {
      const lane = (name) => s.threads.findIndex((th) => laneName(th.name) === name), whole = /^thread (.+?)(?:\.(line|frames))?$/.exec(path), on = /^carrier (\d)$/.exec(path);
      if (on) return s.threads.find((th) => th.carrier === +on[1])?.name ?? 'free';
      if (whole) {
        const k = lane(whole[1]), th = s.threads[k];
        return !th ? undefined : whole[2] === 'line' ? String(th.at) : whole[2] === 'frames' ? framesOf(s, k).map((f) => f.method).join(' > ') : th.state;
      }
    }
    const event = /^(event|sofar) (\d+)$/.exec(path), end = (v) => (v?.list ? `[${v.list.join(', ')}]` : v);
    if (path === 'result') return end(s.pipe?.result);
    if (event) {
      const e = s.pipe?.events[event[2] - 1];
      return event[1] === 'sofar' ? end(e?.[3]) : e && `${e[1] ?? 'nothing'} from ${e[0]}`;
    }
    const kept = (q, [part, ...rest]) => {
      if (part[0] === '[') return q.cells?.[+part.slice(1, -1)];
      const key = /^(bucket)?<(.*)>$/.exec(part), row = key && q.rows?.find((r) => r[1].some((x) => x[0] === key[2]));
      if (key) return key[1] ? row && String(row[0]) : row?.[1].find((x) => x[0] === key[2])[1];
      return part === 'size' && q.cells && q.size === undefined ? String(q.cells.length) : q[part] === undefined ? undefined : String(q[part]);
    };
    const raw = (p) => {
      // With threads, t/n is the variable n of the last frame of the thread t.
      const own = s.threads && /^(.+?)\/(.+)$/.exec(p);
      if (own) {
        const f = framesOf(s, s.threads.findIndex((th) => laneName(th.name) === own[1])).at(-1), [first, ...rest] = own[2].split('.'), v0 = f?.vars.find((x) => x[0] === first)?.[2];
        return rest.length ? s.heap.find((x) => '@' + x.id === v0)?.fields?.find((x) => x[0] === rest[0])?.[2] : v0;
      }
      const parts = p.match(/[^.[\]]+|\[\d+\]/g), frame = s.stack.find((f) => f.method === parts[0]);
      let v = frame ? frame.vars.find((x) => x[0] === parts[1])?.[2] : s.statics.find((x) => x[0] === parts[0] && x[1] === parts[1])?.[3];
      for (const part of parts.slice(2)) {
        const o = s.heap.find((x) => '@' + x.id === v);
        if (s.threads && o && part === 'monitor') return o.owner === undefined ? 'free' : laneName(s.threads[o.owner].name);
        if (s.threads && o && part === 'blocked') return waitersOf(s, o).join(', ') || 'nobody';
        if (o?.future && part === 'value') return o.future.holds ?? 'empty';
        if (o?.pool && part === 'state') return o.pool.state;
        if (o?.pool && part === 'queue') return String(o.pool.queue.length);
        if (o?.path !== undefined && part === 'path') return o.path;
        if (o?.io && part === 'file') return o.io.file;
        if (o?.io && part === 'sent') return sentIn(o).join(', ');
        if (o?.bundle && part === 'name') return bundleName(o.bundle);
        if (o?.bundle && part[0] === '<') return o.bundle.keys.find((k) => k[0] === part.slice(1, -1))?.[1];
        if (o?.io && part === 'wraps') { v = o.io.over; continue; }
        if (o?.bundle && part === 'parent') { v = o.bundle.parent; continue; }
        if (o?.inside) return kept(o.inside, parts.slice(parts.indexOf(part)));
        v = part[0] === '[' ? o?.items?.[+part.slice(1, -1)] : o?.fields?.find((f) => f[0] === part)?.[2];
      }
      return v;
    };
    if (path.includes(' == ')) return String(new Set(path.split(' == ').map(raw)).size === 1);
    const v = raw(path), o = isRef(v) && s.heap.find((x) => '@' + x.id === v);
    if (!o) return v;
    if (o.bundle) return bundleName(o.bundle);
    if (o.text !== undefined && !o.fields) return `"${o.text}"${o.pool ? ' in the pool' : ''}`;
    if (s.threads && TYPES[o.type]) return TYPES[o.type];
    return o.type === 'Integer' ? `Integer ${o.fields[0][2]}${o.cache ? ' in the cache' : ''}` : o.type;
  }

  /* The way from the source to a running program. */
  const way = (s, en, es) => ({
    ...fig((t) => {
      let out = box(8, 20, 118, 44, [['Hello.java', 'gl-m gl-b'], [t('the source, text', 'el fuente, texto'), 'gl-s']], s.at === 0 ? 'gl-warn' : '');
      out += arrow(126, 42, 158, 42) + box(160, 20, 118, 44, [['javac', 'gl-m'], [t('the compiler', 'el compilador'), 'gl-s']], 'gl-key');
      out += arrow(278, 42, 310, 42) + box(312, 20, 120, 44, [['Hello.class', 'gl-m gl-b'], [t('the class file', 'el archivo de clase'), 'gl-s']], s.at === 0 ? 'gl-next' : 'gl-warn');
      const rows = [[t('names and types', 'nombres y tipos'), t('each name exists; each value fits its variable', 'cada nombre existe; cada valor entra en su variable')], [t('assigned locals', 'locales asignadas'), t('no line reads a local before one assigns it', 'ninguna línea lee una local antes de asignarla')]];
      rows.forEach(([a, b], i) => { out += box(8, 82 + i * 28, 118, 22, [[a, 'gl-s']], 'gl-hot') + label(134, 96 + i * 28, b, 'gl-s'); });
      return svg(W, 140, out);
    }, B(en, es)),
  });

  const lupa = (node, title, steps) => ({ node, title, steps: drawn(steps) });
  return Object.defineProperty({
    start: lupa('compiler', B('From the source to main', 'Del fuente a main'), [
      way({ at: 0 }, 'javac reads the source and checks it before it writes anything. Two of its checks: every name and every type makes sense, and no line reads a local variable that may have no value.', 'javac lee el fuente y lo comprueba antes de escribir nada. Dos de sus comprobaciones: que cada nombre y cada tipo tenga sentido, y que ninguna línea lea una variable local que puede no tener valor.'),
      run('00/Stops', {}, { error: 'variable total might not have been initialized' }, 'Line 4 reads total, and no line gave it a value. javac prints the error and stops: with no class file there is no stack and no heap to draw.', 'La línea 4 lee total, y ninguna línea le dio un valor. javac imprime el error y se frena: sin archivo de clase no hay pila ni montón que dibujar.'),
      way({ at: 1 }, 'Hello.java passes, and javac writes Hello.class. That file, and not the source, is what the JVM loads.', 'Hello.java pasa, y javac escribe Hello.class. Ese archivo, y no el fuente, es lo que carga la JVM.'),
      run('00/Hello', { start: true }, { frames: 'main', out: '', 'heap.String': '0' }, 'The JVM has called main: its frame is on the stack, with no variable yet. No line has run.', 'La JVM llamó a main: su marco está en la pila, todavía sin variables. No corrió ninguna línea.'),
      run('00/Hello', { after: 3 }, { 'main.version': '21' }, 'Line 3 has run. version is a primitive variable: the 21 is in its box, in the frame of main.', 'Corrió la línea 3. version es una variable primitiva: el 21 está en su caja, en el marco de main.'),
      run('00/Hello', { after: 4 }, { 'main.name': '"Java" in the pool' }, 'Line 4 has run. "Java" is an object on the heap, and name holds the arrow to it.', 'Corrió la línea 4. "Java" es un objeto del montón, y name guarda la flecha hacia él.'),
      run('00/Hello', { after: 6 }, { out: 'Java\n21\n' }, 'Lines 5 and 6 have printed. The program reaches the end of main, and it is over.', 'Las líneas 5 y 6 imprimieron. El programa llega al final de main, y termina.'),
    ]),
    checks: lupa('compiler', B('The checks of the compiler', 'Las comprobaciones del compilador'), [
      run('picture/After', {}, { error: 'cannot find symbol\n  symbol:   variable i\n  location: class After' }, 'Names. i belongs to the for of line 3, and ends with it. On line 6 there is no i.', 'Nombres. i es del for de la línea 3, y termina con él. En la línea 6 no hay ninguna i.'),
      run('08/SumByte', {}, { error: 'incompatible types: possible lossy conversion from int to byte' }, 'Types. On line 5, byte + byte gives an int, and it does not go into a byte without a cast.', 'Tipos. En la línea 5, byte + byte da un int, y no entra en un byte sin un cast.'),
      run('27/LabelNever', {}, { error: 'incompatible types: Item cannot be converted to java.lang.String' }, 'Casts. Line 4 wants a String from an Item. No object can be both: String is not in Item\'s tree, and it is final.', 'Casts. La línea 4 quiere un String de un Item. Ningún objeto puede ser las dos cosas: String no está en el árbol de Item, y es final.'),
      run('28/WildPlain', {}, { error: 'incompatible types: Box<Book> cannot be converted to Box<Item>' }, 'Generics. A Book is an Item. On line 5, a Box<Book> is not a Box<Item>.', 'Genéricos. Un Book es un Item. En la línea 5, un Box<Book> no es un Box<Item>.'),
      run('picture/Both', {}, { error: 'reference to show is ambiguous\n  both method show(java.lang.String) in Both and method show(java.lang.Integer) in Both match' }, 'Overloading. On line 3, null fits String and Integer, and neither is more specific than the other.', 'Sobrecarga. En la línea 3, null entra en String y en Integer, y ninguno es más específico que el otro.'),
      run('picture/Half', {}, { error: 'variable days might not have been initialized' }, 'Definite assignment. If the test of line 4 is false, line 6 finds days with no value.', 'Asignación definitiva. Si la condición de la línea 4 es false, la línea 6 encuentra a days sin valor.'),
      run('picture/Endless', {}, { error: 'unreachable statement' }, 'Unreachable code. The loop of line 4 has no way out, so line 7 can never run.', 'Código inalcanzable. El bucle de la línea 4 no tiene salida, así que la línea 7 no puede correr nunca.'),
      run('picture/NoCopies', {}, { error: 'unreported exception java.lang.Exception; must be caught or declared to be thrown' }, 'Checked exceptions. Line 7 throws an Exception, and lend neither catches it nor declares it.', 'Excepciones verificadas. La línea 7 tira una Exception, y lend no la captura ni la declara.'),
      run('picture/Days', {}, { error: 'the switch expression does not cover all possible input values' }, 'Exhaustiveness. The switch of line 4 gives a value, and only 1 and 2 have one. It needs a default.', 'Exhaustividad. El switch de la línea 4 da un valor, y solo el 1 y el 2 tienen uno. Le falta un default.'),
      run('picture/Turned', { start: true }, { frames: 'main', out: '' }, 'This one passes: an Item can be a Disc, so the cast of line 4 is accepted. No line has run yet.', 'Este pasa: un Item puede ser un Disc, así que el cast de la línea 4 se acepta. Todavía no corrió ninguna línea.'),
      run('picture/Turned', { after: 4 }, { 'main.item': 'Book', exception: 'ClassCastException' }, 'Line 4 runs, and the object is a Book: ClassCastException. javac knew the type of the variable, not its object.', 'Corre la línea 4, y el objeto es un Book: ClassCastException. javac conocía el tipo de la variable, no su objeto.'),
    ]),
    value: lupa('stack', B('A value is copied, an arrow too', 'Un valor se copia, una flecha también'), [
      run('03/ByValue', { after: 3 }, { 'main.pages': '310' }, 'Line 3: pages holds 310, in the frame of main.', 'Línea 3: pages guarda 310, en el marco de main.'),
      run('03/ByValue', { calling: 4 }, { frames: 'main > grow', 'main.pages': '310', 'grow.n': '310' }, 'Line 4 calls grow. Its parameter n is another box, in another frame, with a copy of the 310.', 'La línea 4 llama a grow. Su parámetro n es otra caja, en otro marco, con una copia del 310.'),
      run('03/ByValue', { after: 9 }, { 'main.pages': '310', 'grow.n': '400' }, 'Line 9 stores 400 in n. Only that box changes: pages still holds 310.', 'La línea 9 guarda 400 en n. Cambia solo esa caja: pages sigue guardando 310.'),
      run('03/ByValue', { after: 5 }, { frames: 'main', 'main.pages': '310', out: '310\n' }, 'The frame of grow is gone, with n in it. Line 5 prints pages: 310.', 'El marco de grow se fue, con n adentro. La línea 5 imprime pages: 310.'),
      run('03/ByArrow', { calling: 5 }, { frames: 'main > grow', 'main.book == grow.b': 'true', 'main.book.pages': '310', 'heap.Book': '1' }, 'Line 5 of another program: the variable holds an arrow, so the arrow is what is copied. Two frames, two arrows, one Book.', 'Línea 5 de otro programa: la variable guarda una flecha, así que lo que se copia es la flecha. Dos marcos, dos flechas, un Book.'),
      run('03/ByArrow', { after: 10 }, { 'grow.b.pages': '400', 'main.book.pages': '400' }, 'Line 10 follows the copy of the arrow and stores 400 in the Book. There is only one, so main will see it.', 'La línea 10 sigue la copia de la flecha y guarda 400 en el Book. Hay uno solo, así que main lo va a ver.'),
      run('03/ByArrow', { after: 6 }, { out: '400\n', frames: 'main' }, 'Line 6 prints 400. The frame of grow went away; the object it changed did not.', 'La línea 6 imprime 400. El marco de grow se fue; el objeto que cambió, no.'),
    ]),
    frame: lupa('stack', B('A frame of the stack, inside', 'Un marco de la pila por dentro'), [
      run('picture/Frames', { start: true }, { frames: 'main' }, 'main has just been called, and none of its variables has a value. The drawing shows the box of a local variable from the line that gives it one.', 'Acaban de llamar a main, y ninguna de sus variables tiene valor. El dibujo muestra la caja de una variable local desde la línea que le da uno.'),
      run('picture/Frames', { after: 3 }, { 'main.pages': '310' }, 'Line 3. A primitive variable holds its value: the 310 is in the box.', 'Línea 3. Una variable primitiva guarda su valor: el 310 está en la caja.'),
      run('picture/Frames', { after: 4 }, { 'main.book': 'Book', 'main.book.pages': '0' }, 'Line 4. A reference variable holds an arrow: the Book is on the heap, not in the frame.', 'Línea 4. Una variable de referencia guarda una flecha: el Book está en el montón, no en el marco.'),
      run('picture/Frames', { after: 5 }, { 'main.other': 'null', 'heap.Book': '1' }, 'Line 5. Or it holds null: the box is there, with no arrow.', 'Línea 5. O guarda null: la caja está, sin flecha.'),
      run('picture/Frames', { calling: 6 }, { frames: 'main > lend', 'main.book == lend.b': 'true', 'lend.n': '310' }, 'Line 6 calls lend: a new frame. Its parameters are copies of what the two boxes held, an arrow and a 310.', 'La línea 6 llama a lend: un marco nuevo. Sus parámetros son copias de lo que había en las dos cajas, una flecha y un 310.'),
      run('picture/Frames', { after: 12 }, { 'main.book.pages': '310' }, 'Line 12 follows the arrow of b: the field pages of the Book goes from 0 to 310.', 'La línea 12 sigue la flecha de b: el campo pages del Book pasa de 0 a 310.'),
      run('picture/Frames', { after: 13 }, { 'lend.n': '0', 'main.pages': '310' }, 'Line 13 stores 0 in n, its own box. pages still holds 310.', 'La línea 13 guarda 0 en n, su propia caja. pages sigue en 310.'),
      run('picture/Frames', { after: 14 }, { 'lend.b': 'null', 'main.book': 'Book' }, 'Line 14 stores null in b. That erases the copy: book, in main, keeps its arrow.', 'La línea 14 guarda null en b. Eso borra la copia: book, en main, conserva su flecha.'),
      run('picture/Frames', { after: 15 }, { frames: 'main', 'main.book.pages': '310' }, 'Line 15 ends lend. Its frame goes away with b and n; the change to the Book stays.', 'La línea 15 termina lend. Su marco se va con b y n; el cambio en el Book queda.'),
      run('picture/Frames', { after: 8 }, { out: '310\n310\n' }, 'Lines 7 and 8 print the two values: 310 in the frame, 310 in the object.', 'Las líneas 7 y 8 imprimen los dos valores: 310 en el marco, 310 en el objeto.'),
    ]),
    object: lupa('object', B('An object, inside', 'Un objeto por dentro'), [
      run('01/Arrow', { after: 3 }, { 'main.pages': '310', 'heap.Book': '0' }, 'Line 3 has run. The heap is still empty: a primitive in a local variable needs no object.', 'Corrió la línea 3. El montón sigue vacío: una primitiva en una variable local no necesita ningún objeto.'),
      run('01/Arrow', { calling: 4 }, { 'heap.Book': '1', 'new Book.this.title': 'null', 'new Book.this.pages': '0', 'main.book': undefined }, 'Line 4, halfway: new Book() has made the object, one box per field, each at its default value. book does not hold the arrow yet.', 'Línea 4, a mitad de camino: new Book() creó el objeto, una caja por campo, cada una en su valor por defecto. book todavía no guarda la flecha.'),
      run('01/Arrow', { after: 4 }, { 'main.book': 'Book', 'main.book.title': 'null', 'main.book.pages': '0' }, 'Line 4 has finished: book holds the arrow. No line has assigned a field, and still none is empty: null and 0.', 'Terminó la línea 4: book guarda la flecha. Ninguna línea asignó un campo, y aun así ninguno está vacío: null y 0.'),
      run('01/Arrow', { after: 5 }, { 'main.book.pages': '310' }, 'Line 5 copies the 310 into the field. An int field holds its value inside the object, on the heap.', 'La línea 5 copia el 310 en el campo. Un campo int guarda su valor adentro del objeto, en el montón.'),
      run('01/Arrow', { after: 6 }, { 'main.book.title': '"Dune" in the pool' }, 'Line 6 stores an arrow in title: the text is another object. An object never holds another one inside, only its arrow.', 'La línea 6 guarda una flecha en title: el texto es otro objeto. Un objeto nunca tiene a otro adentro, solo su flecha.'),
      run('01/Arrow', { after: 7 }, { out: 'Dune\n' }, 'Line 7 follows two arrows, book and then title, and prints Dune.', 'La línea 7 sigue dos flechas, book y después title, e imprime Dune.'),
      run('picture/Layered', { calling: 3, shows: [13] }, { frames: 'main > new Book', 'heap.Book': '1', 'heap.Item': '0', 'new Book.this.days': '0', 'new Book.this.pages': '0' }, 'In Layered.java, Book extends Item. Line 3 makes one object, with the fields of the two classes: days, from Item, and pages, from Book.', 'En Layered.java, Book extiende Item. La línea 3 hace un solo objeto, con los campos de las dos clases: days, de Item, y pages, de Book.'),
      run('picture/Layered', { calling: 15 }, { frames: 'main > new Book > new Item', 'new Book.this == new Item.this': 'true' }, 'The constructor of line 15 writes no super(...), so the compiler adds super(): the one in Item goes first, with the same object.', 'El constructor de la línea 15 no escribe super(...), así que el compilador agrega super(): va primero el de Item, con el mismo objeto.'),
      run('picture/Layered', { after: 7 }, { 'new Item.this.days': '7', 'new Item.this.pages': '0' }, 'The initializers of Item: line 7 stores 7 in days. The field pages waits, at 0.', 'Los inicializadores de Item: la línea 7 guarda 7 en days. El campo pages espera, en 0.'),
      run('picture/Layered', { after: 19, shows: [9] }, { frames: 'main > new Book > new Item > show', out: '0\n', 'show.this.pages': '0' }, 'Line 9, in the constructor of Item, calls show(). The one in Book runs, and line 19 prints pages, still at 0.', 'La línea 9, en el constructor de Item, llama a show(). Corre el de Book, y la línea 19 imprime pages, que sigue en 0.'),
      run('picture/Layered', { after: 16, shows: [14] }, { frames: 'main > new Book', 'new Book.this.pages': '310', 'new Book.this.days': '21' }, 'Then the part of Book: its initializer, line 14, and the body of its constructor, line 16.', 'Después la parte de Book: su inicializador, la línea 14, y el cuerpo de su constructor, la línea 16.'),
      run('picture/Layered', { after: 3 }, { frames: 'main', 'main.item': 'Book' }, 'Line 3 stores the arrow in item, declared Item. The object is a Book, whole.', 'La línea 3 guarda la flecha en item, declarada Item. El objeto es un Book, entero.'),
    ]),
    array: lupa('array', B('An array, inside', 'Un arreglo por dentro'), [
      run('picture/Cells', { after: 3 }, { 'main.days': 'int[]', 'main.days[0]': '0', 'main.days[1]': '0', 'main.days[2]': '0' }, 'Line 3 creates one object: a row of three boxes, numbered 0, 1 and 2, each at the default value of int, 0.', 'La línea 3 crea un objeto: una fila de tres cajas, numeradas 0, 1 y 2, cada una en el valor por defecto de int, 0.'),
      run('picture/Cells', { after: 4 }, { 'main.days[0]': '21', 'main.days[1]': '0' }, 'Line 4 stores 21 in box 0. The boxes hold the values themselves, because the type of the row is a primitive.', 'La línea 4 guarda 21 en la caja 0. Las cajas guardan los valores mismos, porque el tipo de la fila es una primitiva.'),
      run('picture/Cells', { after: 5 }, { 'main.shelf': 'Book[]', 'main.shelf[0]': 'null', 'main.shelf[1]': 'null', 'heap.Book': '0' }, 'Line 5 creates a row for arrows: two boxes at null, and no Book at all.', 'La línea 5 crea una fila para flechas: dos cajas en null, y ningún Book.'),
      run('picture/Cells', { after: 6 }, { 'main.shelf[0]': 'Book', 'main.shelf[1]': 'null', 'heap.Book': '1' }, 'Line 6 creates a Book and stores its arrow in box 0. The Book is outside the row.', 'La línea 6 crea un Book y guarda su flecha en la caja 0. El Book está afuera de la fila.'),
      run('picture/Cells', { after: 7 }, { out: '3\n' }, 'Line 7 reads the length of days, 3. It was fixed when the array was created.', 'La línea 7 lee el largo de days, 3. Quedó fijo cuando se creó el arreglo.'),
      run('picture/Cells', { after: 8 }, { out: '3\nnull\n', 'main.shelf[1]': 'null' }, 'Line 8 reads box 1 of shelf and prints what it holds: null.', 'La línea 8 lee la caja 1 de shelf e imprime lo que guarda: null.'),
      run('picture/Cells', { after: 9 }, { exception: 'ArrayIndexOutOfBoundsException', out: '3\nnull\n' }, 'Line 9 asks for box 3, and the last one is 2. The index is checked while running: an exception, and line 10 never prints.', 'La línea 9 pide la caja 3, y la última es la 2. El índice se comprueba al correr: una excepción, y la línea 10 nunca imprime.'),
    ]),
    unwind: lupa('stack', B('An exception goes up', 'Una excepción sube'), [
      run('picture/Thrown', { calling: 12 }, { frames: 'main > lend > check', 'heap.Late': '0' }, 'main called lend, and lend called check. There are three calls in progress, and two of them wait.', 'main llamó a lend, y lend llamó a check. Hay tres llamadas en curso, y dos esperan.'),
      run('picture/Thrown', { after: 16 }, { 'check.late': 'Late', 'heap.Late': '1' }, 'Line 16 creates the exception. It is an object on the heap, like any other: nothing has been thrown yet.', 'La línea 16 crea la excepción. Es un objeto del montón, como cualquier otro: todavía no se tiró nada.'),
      run('picture/Thrown', { after: 17 }, { frames: 'main', 'heap.Late': '1', 'main.e': undefined, out: '' }, 'Line 17 throws it. check has no catch, and lend has none either: their two frames go away. Line 13 never runs.', 'La línea 17 la tira. check no tiene un catch, y lend tampoco: sus dos marcos se van. La línea 13 no corre nunca.'),
      run('picture/Thrown', { after: 7 }, { frames: 'main', 'main.e': 'Late' }, 'The catch of line 5 does not take a Late. The next one does, because Late extends RuntimeException. e receives the arrow.', 'El catch de la línea 5 no acepta un Late. El siguiente sí, porque Late extiende RuntimeException. e recibe la flecha.'),
      run('picture/Thrown', { after: 8 }, { out: 'caught\n', lost: '1' }, 'Line 8, the body of that catch, prints. With the catch over, e no longer exists, and nothing reaches the object.', 'La línea 8, el cuerpo de ese catch, imprime. Terminado el catch, e ya no existe, y nada llega al objeto.'),
    ]),
    resources: lupa('object', B('A try with resources, inside', 'Un try con recursos por dentro'), [
      run('picture/Doors', { after: 3 }, { 'main.a.number': '1', 'heap.Door': '1' }, 'Line 3, in the parentheses of the try, opens the first resource. a holds the arrow to it.', 'La línea 3, en los paréntesis del try, abre el primer recurso. a guarda la flecha hacia él.'),
      run('picture/Doors', { after: 4 }, { 'main.b.number': '2', 'heap.Door': '2' }, 'Line 4 opens the second one. They are opened in the order in which they are written.', 'La línea 4 abre el segundo. Se abren en el orden en que están escritos.'),
      run('picture/Doors', { after: 5 }, { frames: 'main', 'main.a.number': '1', 'main.b.number': '2', out: '' }, 'The block throws, on line 5. The catch has to wait: first the two resources have to be closed.', 'El bloque tira, en la línea 5. El catch tiene que esperar: antes hay que cerrar los dos recursos.'),
      run('picture/Doors', { after: 18 }, { frames: 'main > close', 'close.this.number': '2', out: 'close 2\n' }, 'Nobody wrote this call: the try calls close(). It starts with b, the last one opened.', 'Esta llamada no la escribió nadie: a close() la llama el try. Empieza por b, el último que se abrió.'),
      run('picture/Doors', { after: [18, 2] }, { frames: 'main > close', 'close.this.number': '1', out: 'close 2\nclose 1\n' }, 'That close() ended by throwing another exception. a is closed all the same.', 'Ese close() terminó tirando otra excepción. a se cierra igual.'),
      run('picture/Doors', { after: 6 }, { 'main.e': '"body"', 'main.a': undefined, 'main.b': undefined, lost: '2' }, 'Only now does the catch begin. e is the exception from the block, the first one. The names a and b do not exist here.', 'Recién ahora empieza el catch. e es la excepción del bloque, la primera. Los nombres a y b acá no existen.'),
      run('picture/Doors', { after: 7 }, { 'main.e': '"body"', 'main.first': '"door 2"' }, 'The ones from close() were not lost: they are suppressed, inside e. Line 7 asks for the first: it comes from the resource that was closed first.', 'Las de close() no se perdieron: quedaron suprimidas, adentro de e. La línea 7 pide la primera: es la del recurso que se cerró primero.'),
      run('picture/Doors', { after: 10 }, { out: 'close 2\nclose 1\ndoor 2\nfinally\n' }, 'The finally comes last. Block, close(), catch, finally: always in that order.', 'El finally va al final. Bloque, close(), catch, finally: siempre en ese orden.'),
    ]),
    log: lupa('logging', B('A message goes to the log', 'Un mensaje va al log'), [
      run('picture/Noted', { after: 8 }, { 'main.log': 'Logger', 'main.out': 'Screen' }, 'Line 7 gives the logger a handler, Screen, and line 8 sets its level at INFO.', 'La línea 7 le da al logger un handler, Screen, y la línea 8 le pone el nivel INFO.'),
      run('picture/Noted', { after: 10 }, { 'main.e': '"late"' }, 'The catch of line 10 has the exception, and it wants to leave a record of it.', 'El catch de la línea 10 tiene la excepción, y quiere dejar registro de ella.'),
      run('picture/Noted', { after: 11 }, { frames: 'main', 'heap.LogRecord': '0' }, 'Line 11 sends a message at level FINE, below INFO. The logger drops it: the handler does not hear about it.', 'La línea 11 manda un mensaje con nivel FINE, por debajo de INFO. El logger lo descarta: el handler no se entera.'),
      run('picture/Noted', { calling: 12 }, { frames: 'main > publish', 'publish.this == main.out': 'true', 'publish.r': 'LogRecord' }, 'Line 12 sends one at WARNING, and it passes. The logger puts it in a LogRecord and calls publish() on the handler.', 'La línea 12 manda uno con WARNING, y pasa. El logger lo pone en un LogRecord y llama a publish() sobre el handler.'),
      run('picture/Noted', { after: 18 }, { frames: 'main > publish', out: '' }, 'Line 18 calls the publish() in ConsoleHandler, which looks at its own level and writes in System.err. System.out gets nothing.', 'La línea 18 llama al publish() de ConsoleHandler, que mira su propio nivel y escribe en System.err. A System.out no llega nada.'),
    ]),
    grows: lupa('object', B('An ArrayList that grows', 'Un ArrayList que crece'), [
      run('picture/Room', { after: 4 }, { 'main.list.size': '0', 'main.list.room': '2' }, 'Line 4 asks for a list with room for two. Inside it has an array: two boxes, and no element yet.', 'La línea 4 pide una lista con lugar para dos. Adentro tiene un arreglo: dos cajas, y ningún elemento todavía.'),
      run('picture/Room', { after: 5 }, { 'main.list.size': '1', 'main.list[0]': '21' }, 'Line 5 stores 21 in the first free box. What it keeps is the arrow to an Integer: the drawing writes its number.', 'La línea 5 guarda 21 en la primera caja libre. Lo que guarda es la flecha hacia un Integer: el dibujo escribe su número.'),
      run('picture/Room', { after: 6 }, { 'main.list.size': '2', 'main.list.room': '2' }, 'Line 6 fills the second one. The array has no room left.', 'La línea 6 llena la segunda. En el arreglo no queda lugar.'),
      run('picture/Room', { after: 7 }, { 'main.list.size': '3', 'main.list[2]': '7' }, 'Line 7 adds one more. An array does not grow, so the list changes it for a longer one, with the elements copied. By how much is not promised.', 'La línea 7 agrega uno más. Un arreglo no crece, así que la lista lo cambia por uno más largo, con los elementos copiados. Cuánto más no está prometido.'),
      run('picture/Room', { after: 8 }, { 'main.list.size': '2', 'main.list[0]': '14', 'main.list[1]': '7' }, 'Line 8 removes the one at index 0. The others move one place to the left.', 'La línea 8 saca el del índice 0. Los demás se corren un lugar a la izquierda.'),
      run('picture/Room', { after: 9 }, { out: '[14, 7]\n' }, 'Line 9 prints the elements, not the boxes.', 'La línea 9 imprime los elementos, no las cajas.'),
    ]),
    buckets: lupa('object', B('A HashMap with its buckets', 'Un HashMap con sus cubetas'), [
      run('picture/Titles', { after: 4 }, { 'main.titles.size': '0' }, 'Line 4 creates an empty map. Its keys are Integer and its values are String.', 'La línea 4 crea un mapa vacío. Sus claves son Integer y sus valores son String.'),
      run('picture/Titles', { after: 5 }, { 'main.titles.<3>': '"Dune"', 'main.titles.size': '1' }, 'Line 5 puts the key 3. Its hashCode says in which bucket the entry goes, among the small boxes on top.', 'La línea 5 pone la clave 3. Su hashCode dice a qué cubeta va la entrada, entre las cajitas de arriba.'),
      run('picture/Titles', { after: 6 }, { 'main.titles.<19>': '"Emma"', 'main.titles.size': '2' }, 'Line 6 puts the key 19. Here it fell in the same bucket as the 3: that can happen, and equals tells them apart.', 'La línea 6 pone la clave 19. Acá cayó en la misma cubeta que el 3: puede pasar, y equals las distingue.'),
      run('picture/Titles', { after: 7 }, { 'main.titles.<3>': '"Odas"', 'main.titles.size': '2', 'main.old': '"Dune" in the pool' }, 'Line 7 puts the 3 again. The key was there, so only its value changes, and put answers with the old one.', 'La línea 7 vuelve a poner el 3. La clave ya estaba, así que solo cambia su valor, y put contesta con el de antes.'),
      run('picture/Titles', { after: 8 }, { 'main.got': '"Emma" in the pool' }, 'Line 8 looks for the 19: first its bucket, by the hashCode, and then the key, with equals.', 'La línea 8 busca el 19: primero su cubeta, por el hashCode, y después la clave, con equals.'),
      run('picture/Titles', { after: 9 }, { out: 'Dune Emma\n' }, 'Line 9 prints the two values. In what order a HashMap gives its keys is not promised.', 'La línea 9 imprime los dos valores. En qué orden da un HashMap sus claves no está prometido.'),
    ]),
    ends: lupa('object', B('A Deque, stack and queue', 'Un Deque, pila y cola'), [
      run('picture/Ends', { after: 5 }, { 'main.row[0]': '21', 'main.row.size': '1' }, 'Line 5 puts 21 in an empty row, with push.', 'La línea 5 pone 21 en una fila vacía, con push.'),
      run('picture/Ends', { after: 6 }, { 'main.row[0]': '14', 'main.row[1]': '21' }, 'Line 6, push again: the 14 goes in at the beginning, ahead of the 21.', 'La línea 6, push otra vez: el 14 entra al principio, delante del 21.'),
      run('picture/Ends', { after: 7 }, { 'main.top': '14', 'main.row[0]': '21' }, 'Line 7, pop, takes out the first one: the last that went in. Like that it is a stack.', 'La línea 7, pop, saca el primero: el último que entró. Así es una pila.'),
      run('picture/Ends', { after: 8 }, { 'main.row[0]': '21', 'main.row[1]': '7' }, 'Line 8, offer, goes in at the other end: the 7 is behind the 21.', 'La línea 8, offer, entra por el otro extremo: el 7 queda detrás del 21.'),
      run('picture/Ends', { after: 9 }, { 'main.next': '21', 'main.row[0]': '7', 'main.row.size': '1' }, 'Line 9, poll, takes out the first one too: the one that had waited the longest. Like that it is a queue.', 'La línea 9, poll, también saca el primero: el que más esperó. Así es una cola.'),
      run('picture/Ends', { after: 10 }, { out: '14 21\n' }, 'Line 10 prints 14 and 21. pop and poll both take out at the beginning: what changes is the end where push and offer put.', 'La línea 10 imprime 14 y 21. pop y poll sacan los dos por el principio: lo que cambia es el extremo por donde ponen push y offer.'),
    ]),
    pipeline: lupa('object', B('A stream pipeline', 'Una cadena de streams'), [
      run('picture/Flow', { after: 4 }, { 'main.pages[0]': '310', 'main.pages[1]': '96', 'main.pages[2]': '474' }, 'Line 4 makes the source: a list with three elements.', 'La línea 4 arma la fuente: una lista con tres elementos.'),
      run('picture/Flow', { after: 7 }, { 'main.big.used': 'false', out: '' }, 'Lines 5 to 7 only put the stations together. big is a stream, and no element has moved.', 'Las líneas 5 a 7 solo arman las estaciones. big es un stream, y no se movió ningún elemento.'),
      run('picture/Flow', { after: 8, seen: 3 }, { 'event 1': '310 from 0', 'event 2': '310 from 1', 'event 3': '31 from 2', 'sofar 3': '[31]' }, 'toList, on line 8, asks. The 310 leaves the source, passes the filter, and map turns it into 31. The others have not left yet.', 'toList, en la línea 8, pide. El 310 sale de la fuente, pasa el filter, y map lo convierte en 31. Los otros todavía no salieron.'),
      run('picture/Flow', { after: 8, seen: 5 }, { 'event 4': '96 from 0', 'event 5': 'nothing from 1' }, 'The next one is the 96. The filter of line 6 leaves it out, and map does not see it.', 'El que sigue es el 96. El filter de la línea 6 lo deja afuera, y map no lo ve.'),
      run('picture/Flow', { after: 8 }, { result: '[31, 47]', 'main.list[1]': '47', 'main.big.used': 'true' }, 'After the 474 there are no more. toList hands over the list, and big cannot be used again.', 'Después del 474 no hay más. toList entrega la lista, y big no se puede volver a usar.'),
      run('picture/Early', { after: 6, seen: 4 }, { 'event 1': '1 from 0', 'event 2': 'nothing from 1', 'event 3': '3 from 0', 'event 4': 'nothing from 1' }, 'In Early.java the source has no end: 1, 3, 9, 27 and so on. The filter has left out the first two.', 'En Early.java la fuente no tiene fin: 1, 3, 9, 27 y así. El filter dejó afuera a los dos primeros.'),
      run('picture/Early', { after: 6 }, { 'event 6': '9 from 1', 'event 7': undefined, 'main.n': '9' }, 'The 9 passes, and findFirst needs no more. The 27 is never asked for, and the program goes on.', 'El 9 pasa, y findFirst no necesita más. El 27 no se pide nunca, y el programa sigue.'),
      run('picture/Total', { after: 6, seen: 2 }, { 'event 2': '310 from 1', 'sofar 2': '310' }, 'In Total.java, reduce starts at 0 and adds each one that arrives. With the first, it has 310.', 'En Total.java, reduce empieza en 0 y suma cada uno que llega. Con el primero, tiene 310.'),
      run('picture/Total', { after: 6 }, { result: '784', 'main.total': '784' }, 'The 96 stayed in the filter, and the 474 arrived. Many went in, and one value comes out: 784.', 'El 96 quedó en el filter, y el 474 llegó. Entraron varios, y sale un solo valor: 784.'),
    ]),
    lambda: lupa('lambda', B('A lambda is an object', 'Una lambda es un objeto'), [
      run('picture/Kept', { after: 4 }, { 'main.days': '7' }, 'Line 4: days is a local variable, and nobody assigns it again.', 'Línea 4: days es una variable local, y nadie la vuelve a asignar.'),
      run('picture/Kept', { after: 5 }, { 'main.add': 'IntUnaryOperator', 'main.add.days': '7', 'main.a': undefined }, 'Line 5 does not add anything: it leaves an object, with a copy of the 7.', 'La línea 5 no suma nada: deja un objeto, con una copia del 7.'),
      run('picture/Kept', { calling: 6 }, { frames: 'main > lambda', 'lambda.n': '14', 'lambda.days': '7' }, 'Line 6 calls applyAsInt: the body runs, in its own frame.', 'La línea 6 llama a applyAsInt: corre el cuerpo, en su marco.'),
      run('picture/Kept', { after: 6 }, { frames: 'main', 'main.a': '21', 'main.add': 'IntUnaryOperator' }, 'The body has ended, and a holds 21. The object is still there.', 'El cuerpo terminó, y a guarda 21. El objeto sigue ahí.'),
      run('picture/Kept', { after: 8 }, { 'main.both': 'IntUnaryOperator', 'heap.IntUnaryOperator': '3', 'main.both == main.add': 'false' }, 'Line 8, andThen, makes a third object, with arrows to the other two.', 'La línea 8, andThen, arma un tercer objeto, con flechas a los otros dos.'),
      run('picture/Kept', { after: 10 }, { out: '21 42\n', 'main.b': '42' }, 'Line 9 called both: first add, 21, and then twice, 42. Line 10 prints the two results.', 'La línea 9 llamó a both: primero add, 21, y después twice, 42. La línea 10 imprime los dos resultados.'),
    ]),
    threads: lupa('threads', B('Each thread, its stack', 'Cada hilo, su pila'), [
      run('picture/Own', { after: 10 }, { 'main.box': 'Own', 'main.t': 'Thread', 'thread t': undefined }, 'Line 10 makes an object, a Thread. It is NEW: it has a task, and no stack.', 'La línea 10 hace un objeto, un Thread. Está NEW: tiene una tarea, y ninguna pila.'),
      run('picture/Own', { calling: 11 }, { 'thread main.frames': 'main > add', 'thread t': undefined }, 'Line 11, run(), is an ordinary call: add is on the stack of main.', 'La línea 11, run(), es una llamada común: add está en la pila de main.'),
      run('picture/Own', { after: 12 }, { 'thread main.frames': 'main', 'thread t.frames': 'add', 'thread t': 'RUNNABLE', 'main.box.count': '1' }, 'Line 12, start(), gives t a stack of its own, with its own add.', 'La línea 12, start(), le da a t una pila propia, con su propio add.'),
      run('picture/Own', { after: [4, 2] }, { 'thread main': 'WAITING', 'thread main.line': '13', 't/n': '1', 'main.box == t/this': 'true' }, 'main waits in join. Line 4 runs on the stack of t: its n is there, and the two arrows go to the same box.', 'main espera en join. La línea 4 corre en la pila de t: ahí está su n, y las dos flechas van al mismo box.'),
      run('picture/Own', { after: 14 }, { 'thread t': 'TERMINATED', 'main.box.count': '2', out: '2\n' }, 't has ended, and its stack is gone. Line 14 prints 2: join returned when all of that had been done.', 't terminó, y su pila ya no está. La línea 14 imprime 2: join volvió cuando todo eso ya estaba hecho.'),
    ]),
    monitor: lupa('object', B('The monitor of an object', 'El monitor de un objeto'), [
      run('picture/Lost', { after: [6, 2] }, { 'main/n': '0', 't/n': '0', 'main.box.count': '0' }, 'In Lost.java both holds the two until both have read. After line 6 there are two copies of the 0.', 'En Lost.java, both los frena hasta que los dos leyeron. Después de la línea 6 hay dos copias del 0.'),
      run('picture/Lost', { after: [8, 2] }, { 'main.box.count': '1', 'main/n': '0', 'thread t': 'TERMINATED' }, 'Line 8 ran on the two stacks, and each one wrote its 0 + 1. One update was lost.', 'La línea 8 corrió en las dos pilas, y cada una escribió su 0 + 1. Una actualización se perdió.'),
      run('picture/Guard', { after: 13 }, { 'main.box.monitor': 'main', 'thread t': 'RUNNABLE' }, 'In Guard.java, line 13 takes the monitor of box, which here was still free.', 'En Guard.java, la línea 13 toma el monitor de box, que acá todavía estaba libre.'),
      run('picture/Guard', { after: 4 }, { 'main.box.monitor': 'main', 'main.box.blocked': 't', 'thread t': 'BLOCKED', 'main.box == t/this': 'true' }, 'On line 4, t is BLOCKED: main has it until it leaves its block.', 'En la línea 4, t queda BLOCKED: main lo tiene hasta salir.'),
      run('picture/Guard', { after: [4, 2] }, { 'main.box.monitor': 't', 'main.box.blocked': 'nobody', 'main.box.count': '1', 'thread t': 'RUNNABLE' }, 'main left its block and gave it back. Line 4 goes on: now t has it.', 'main salió de su bloque y lo devolvió. La línea 4 sigue: ahora lo tiene t.'),
      run('picture/Guard', { after: 17 }, { 'main.box.count': '2', 'main.box.monitor': 'free', out: '2\n' }, 'Line 17 prints 2, whichever of the two had taken it first.', 'La línea 17 imprime 2, lo haya tomado primero cual lo haya tomado.'),
    ]),
    task: lupa('object', B('A task and its Future', 'Una tarea y su Future'), [
      run('picture/Task', { after: 7 }, { 'main.f.value': 'empty', 'thread thread-1': 'RUNNABLE', 'main.pool.queue': '0' }, 'Line 7 hands over a task. submit returns a Future right away, still empty, and a thread of the pool has the task.', 'La línea 7 entrega una tarea. submit devuelve enseguida un Future, todavía vacío, y la tarea la tiene un hilo del pool.'),
      run('picture/Task', { after: 8 }, { 'thread main': 'WAITING', 'thread main.line': '8', 'main.f.value': 'empty' }, 'Line 8, f.get(), asks for the result. Here it is not there yet: main waits.', 'La línea 8, f.get(), pide el resultado. Acá todavía no está: main espera.'),
      run('picture/Task', { after: [8, 2] }, { 'main.f.value': '42', 'main.n': '42', 'thread thread-1': 'WAITING' }, 'The task ended and left 42 in the Future. Line 8 can finish. The thread stays, waiting for another task.', 'La tarea terminó y dejó 42 en el Future. La línea 8 puede terminar. El hilo se queda, esperando otra tarea.'),
      run('picture/Task', { after: 10 }, { 'main.pool.state': 'SHUTDOWN', 'main.pool.queue': '1', 'main.g.value': 'empty' }, 'Line 10, shutdown(): the pool takes no more tasks, and it will still do the one in its queue.', 'La línea 10, shutdown(): el pool no acepta más tareas, y la que está en su cola la va a hacer igual.'),
      run('picture/Task', { after: [12, 2] }, { 'main.g.value': 'ArithmeticException: / by zero', 'main.pool.state': 'TERMINATED', 'thread thread-1': 'TERMINATED' }, 'That task threw, and its Future keeps the exception. Line 12, g.get(), throws another one. With no tasks left, the thread ended.', 'Esa tarea tiró, y su Future guarda la excepción. La línea 12, g.get(), tira otra. Sin más tareas, el hilo terminó.'),
      run('picture/Task', { after: 14 }, { out: 'java.lang.ArithmeticException: / by zero\n' }, 'get threw an ExecutionException, and its cause is what the task threw: line 14 prints it.', 'get tiró una ExecutionException, y su causa es lo que tiró la tarea: lo imprime la línea 14.'),
    ]),
    carrier: lupa('virtual', B('A virtual thread and its carrier', 'Un hilo virtual y su portador'), [
      run('picture/Ride', { after: 8 }, { 'thread virtual 1': 'RUNNABLE', 'carrier 1': 'virtual 1', 'main.f': 'Future' }, 'The task of line 8 runs on a virtual thread, mounted on a carrier.', 'La tarea de la línea 8 corre en un hilo virtual, sobre un portador.'),
      run('picture/Ride', { after: 11 }, { 'carrier 2': 'virtual 2', 'thread main': 'WAITING' }, 'The task of line 11 has another one, here on the other carrier.', 'La tarea de la línea 11 tiene otro, acá en el otro portador.'),
      run('picture/Ride', { after: 9 }, { 'thread virtual 1': 'WAITING', 'carrier 1': 'free', 'main.gate == virtual 1/gate': 'true' }, 'On line 9 it has to wait: it leaves its carrier, and keeps its stack.', 'En la línea 9 tiene que esperar: deja su portador, y conserva su pila.'),
      run('picture/Ride', { after: 12 }, { 'thread virtual 1': 'RUNNABLE', 'carrier 1': 'free', 'carrier 2': 'free' }, 'Line 12 opens the gate. virtual 1 can go on: it needs a carrier.', 'La línea 12 abre la puerta. virtual 1 puede seguir: falta un portador.'),
      run('picture/Ride', { after: [9, 2] }, { 'carrier 2': 'virtual 1', 'carrier 1': 'free', 'thread virtual 1.line': '10' }, 'Line 9 is done, here on the other carrier. The code does not notice.', 'La línea 9 terminó, acá en el otro portador. El código no se entera.'),
      run('picture/Ride', { after: [13, 2] }, { out: '42\n', 'thread virtual 1': 'TERMINATED', 'carrier 2': 'free', 'main.f.value': '42' }, 'The task has ended and left its 42 in the Future, and its thread has ended too. Line 13 prints it.', 'La tarea terminó y dejó su 42 en el Future, y su hilo también terminó. La línea 13 lo imprime.'),
      run('picture/Ride', { after: 14 }, { 'thread virtual 1': 'TERMINATED', 'thread virtual 2': 'TERMINATED', 'thread main': 'RUNNABLE' }, 'close, on line 14, waits for the tasks that are left: here, none.', 'close, en la línea 14, espera las tareas que falten: acá, ninguna.'),
    ]),
    pool: lupa('pool', B('The String pool, inside', 'El pool de Strings por dentro'), [
      run('picture/Texts', { after: 3 }, { 'main.a': '"Dune" in the pool' }, 'Line 3: the literal "Dune" is a String object in the pool, and a holds an arrow to it.', 'Línea 3: el literal "Dune" es un objeto String del pool, y a guarda una flecha hacia él.'),
      run('picture/Texts', { after: 4 }, { 'main.a == main.b': 'true', 'heap.String': '1' }, 'Line 4 writes the same literal: no new object. a and b hold the same arrow.', 'La línea 4 escribe el mismo literal: ningún objeto nuevo. a y b guardan la misma flecha.'),
      run('picture/Texts', { after: 5 }, { 'main.c': '"Dune"', 'main.a == main.c': 'false', 'heap.String': '2' }, 'Line 5: new always creates an object. Same characters, another String, outside the pool.', 'Línea 5: new siempre crea un objeto. Los mismos caracteres, otro String, fuera del pool.'),
      run('picture/Texts', { after: 6 }, { 'main.part': '"Du" in the pool' }, 'Line 6: another literal, "Du", and its own object in the pool.', 'Línea 6: otro literal, "Du", y su propio objeto en el pool.'),
      run('picture/Texts', { after: 7 }, { 'main.d': '"Dune"', 'main.a == main.d': 'false', 'main.part': '"Du" in the pool' }, 'Line 7 joins a variable and a literal while the program runs: a new String, outside the pool. "Du" has not changed.', 'La línea 7 une una variable y un literal mientras el programa corre: un String nuevo, fuera del pool. "Du" no cambió.'),
      run('picture/Texts', { after: 8 }, { out: 'true\n', 'main.a == main.b': 'true' }, 'Line 8: a == b compares two arrows. They are the same: true.', 'Línea 8: a == b compara dos flechas. Son la misma: true.'),
      run('picture/Texts', { after: 10 }, { out: 'true\nfalse\nfalse\n' }, 'Lines 9 and 10: c and d are other objects, so == gives false twice, though the text is the same.', 'Líneas 9 y 10: c y d son otros objetos, así que == da false dos veces, aunque el texto sea el mismo.'),
      run('picture/Texts', { after: 11 }, { out: 'true\nfalse\nfalse\ntrue\n' }, 'Line 11: equals compares the characters: true.', 'Línea 11: equals compara los caracteres: true.'),
    ]),
    cache: lupa('cache', B('The wrapper cache, inside', 'La caché de envoltorios por dentro'), [
      run('picture/Boxes', { after: 3 }, { 'main.a': 'Integer 127 in the cache' }, 'Line 3 boxes 127. Integer always keeps an object for that value, and a gets the arrow to it.', 'La línea 3 envuelve 127. Integer siempre guarda un objeto para ese valor, y a recibe la flecha hacia él.'),
      run('picture/Boxes', { after: 4 }, { 'main.a == main.b': 'true', 'heap.Integer': '1' }, 'Line 4 boxes 127 again and gets the same object.', 'La línea 4 vuelve a envolver 127 y recibe el mismo objeto.'),
      run('picture/Boxes', { after: 6 }, { 'main.c': 'Integer 128', 'main.d': 'Integer 128', 'main.c == main.d': 'false', 'heap.Integer': '3' }, 'Lines 5 and 6 box 128, outside the range that is always kept. Here each one got an object of its own.', 'Las líneas 5 y 6 envuelven 128, fuera del rango que siempre se guarda. Acá cada una recibió un objeto propio.'),
      run('picture/Boxes', { after: 7 }, { out: 'true\n' }, 'Line 7 compares the arrows of a and b: the same one, true.', 'La línea 7 compara las flechas de a y b: la misma, true.'),
      run('picture/Boxes', { after: 8 }, { out: 'true\nfalse\n' }, 'Line 8 compares the arrows of c and d: two objects, false.', 'La línea 8 compara las flechas de c y d: dos objetos, false.'),
      run('picture/Boxes', { after: 9 }, { out: 'true\nfalse\ntrue\n' }, 'Line 9: equals compares the numbers inside: true.', 'Línea 9: equals compara los números de adentro: true.'),
      run('picture/Boxes', { after: 10 }, { 'main.none': 'null' }, 'Line 10: an Integer variable holds an arrow, so it can hold null.', 'Línea 10: una variable Integer guarda una flecha, así que puede guardar null.'),
      run('picture/Boxes', { after: 11 }, { exception: 'NullPointerException', 'main.n': undefined }, 'Line 11 needs an int, so none is unboxed, and there is no object to ask: NullPointerException. n never gets its box.', 'La línea 11 necesita un int, así que hay que desenvolver none, y no hay objeto al que pedírselo: NullPointerException. n nunca recibe su caja.'),
    ]),
    boxing: lupa('cache', B('An int goes into a list', 'Un int entra en una lista'), [
      run('picture/IntoList', { after: 5 }, { 'main.n': '127' }, 'Line 5: n is an int, and its 127 is in its box.', 'Línea 5: n es un int, y su 127 está en su caja.'),
      run('picture/IntoList', { after: 6 }, { 'main.list': 'ArrayList' }, 'Line 6 creates the list, one more object on the heap. The recording does not open it: the dots stand for what it holds.', 'La línea 6 crea la lista, un objeto más del montón. La grabación no la abre: los puntos están por lo que guarda.'),
      run('picture/IntoList', { after: 7 }, { 'main.boxed': 'Integer 127 in the cache' }, 'Line 7 boxes the 127: boxed holds an arrow to an Integer object, the one in the cache.', 'La línea 7 envuelve el 127: boxed guarda una flecha hacia un objeto Integer, el de la caché.'),
      run('picture/IntoList', { after: 8 }, { 'heap.Integer': '1', 'heap.ArrayList': '1' }, 'Line 8 hands the arrow to the list. No object is created.', 'La línea 8 le entrega la flecha a la lista. No se crea ningún objeto.'),
      run('picture/IntoList', { after: 9 }, { 'main.first == main.boxed': 'true' }, 'Line 9 gets the arrow back: first and boxed reach the same Integer.', 'La línea 9 recibe la flecha de vuelta: first y boxed llegan al mismo Integer.'),
      run('picture/IntoList', { after: 10 }, { 'main.back': '127' }, 'Line 10 unboxes: back is an int with its own copy of the 127.', 'La línea 10 desenvuelve: back es un int con su propia copia del 127.'),
      run('picture/IntoList', { after: 12 }, { out: 'true\n127\n' }, 'Line 11 printed true, one object; line 12 prints 127.', 'La línea 11 imprimió true, un solo objeto; la línea 12 imprime 127.'),
    ]),
    classes: lupa('classes', B('The class area, inside', 'La zona de clases por dentro'), [
      run('picture/Library', { start: true }, { 'Library.loans': '0', frames: 'main', out: '' }, 'main has not run a line, and the class Library already has the box of its static field: loans, at the default value of int, 0.', 'main no corrió ninguna línea, y la clase Library ya tiene la caja de su campo estático: loans, en el valor por defecto de int, 0.'),
      run('picture/Library', { calling: 12 }, { 'Library.loans': '0', frames: 'main > lend' }, 'Line 12 calls lend. The new frame has b and n, and no box for loans: there is one, the one of the class, still at 0.', 'La línea 12 llama a lend. El marco nuevo tiene b y n, y ninguna caja para loans: hay una sola, la de la clase, todavía en 0.'),
      run('picture/Library', { after: 19 }, { 'Library.loans': '1', frames: 'main > lend' }, 'Line 19, in lend, stores a 1 in the box of the class.', 'La línea 19, en lend, guarda un 1 en la caja de la clase.'),
      run('picture/Library', { after: 20 }, { 'Library.loans': '1', frames: 'main' }, 'Line 20 ends lend. Its frame goes away with b and n; loans is not in it, and still holds 1.', 'La línea 20 termina lend. Su marco se va con b y n; loans no está ahí, y sigue guardando 1.'),
      run('picture/Library', { after: 14 }, { 'Library.loans': '1', out: '310\n1\n' }, 'Line 14, in main, reads the same box and prints 1.', 'La línea 14, en main, lee la misma caja e imprime 1.'),
    ]),
    dispatch: lupa('classes', B('The dispatch of a method', 'El despacho de un método'), [
      run('picture/Call', { after: 3, shows: [17] }, { 'main.item': 'Book' }, 'item is declared Item, and its arrow goes to a Book. The class of the object is Book.', 'item está declarada Item, y su flecha va a un Book. La clase del objeto es Book.'),
      run('picture/Call', { calling: 4 }, { frames: 'main > lend', 'lend.this': 'Book', 'lend.n': '14' }, 'Line 4 calls lend(long), the signature that the compiler chose. The search for its body starts in Book.', 'La línea 4 llama a lend(long), la firma que eligió el compilador. La búsqueda de su cuerpo empieza en Book.'),
      run('picture/Call', { calling: 18 }, { frames: 'main > lend > say', 'say.s': '"long, in Book" in the pool' }, 'Book writes lend(long), on line 18. The search ends there, and that body runs.', 'Book escribe lend(long), en la línea 18. La búsqueda termina ahí, y corre ese cuerpo.'),
      run('picture/Call', { calling: 5 }, { frames: 'main > lend', 'lend.x': 'Double', 'lend.this': 'Book' }, 'Line 5 calls lend(Object). The search starts in Book again, and Book does not write it.', 'La línea 5 llama a lend(Object). La búsqueda empieza otra vez en Book, y Book no lo escribe.'),
      run('picture/Call', { calling: 13 }, { frames: 'main > lend > say', 'say.s': '"Object" in the pool' }, 'So it goes up to Item, the superclass. The body is there, on line 13.', 'Entonces sube a Item, la superclase. El cuerpo está ahí, en la línea 13.'),
      run('picture/Fixed', { after: 4, shows: [10, 17, 18] }, { 'main.item': 'Book', 'main.item.days': '21', out: '21 ' }, 'In Fixed.java, the two classes write days. Line 4 reads the one in Item, the declared type.', 'En Fixed.java, las dos clases escriben days. La línea 4 lee el de Item, el tipo declarado.'),
      run('picture/Fixed', { after: 5, shows: [11, 19] }, { out: '21 3 ' }, 'A static method does not ask the object. Line 5 runs max() in Item, line 11.', 'Un método static no le pregunta al objeto. La línea 5 corre max() de Item, la línea 11.'),
      run('picture/Fixed', { after: 14, shows: [12, 20] }, { frames: 'main > show', 'show.this': 'Book', out: '21 3 1\n' }, 'Nor does a private one: line 14 runs code() in Item, line 12.', 'Y uno private, tampoco: la línea 14 corre code() de Item, la línea 12.'),
    ]),
    init: lupa('loading', B('A class is initialized, an object is built', 'Se inicializa una clase, se arma un objeto'), [
      run('picture/First', { after: 3 }, { 'main.loan': 'null', 'Loan.count': undefined }, 'Line 3 declares a variable of type Loan and stores null. That does not use the class yet: nothing of Loan has run.', 'La línea 3 declara una variable de tipo Loan y guarda null. Eso todavía no usa la clase: no corrió nada de Loan.'),
      run('picture/First', { calling: 4 }, { frames: 'main > static Loan', 'heap.Loan': '0' }, 'Line 4 uses Loan for the first time: the class is initialized.', 'La línea 4 usa Loan por primera vez: se inicializa la clase.'),
      run('picture/First', { calling: 9 }, { frames: 'main > static Loan > new Loan', 'new Loan.d': '7', 'new Loan.this.days': '0' }, 'What is static runs in the order of the text. Line 9 is first, and it needs a Loan: this thread is already initializing the class, and it goes on.', 'Lo que es static corre en el orden del texto. La línea 9 es la primera, y necesita un Loan: este hilo ya está inicializando la clase, y sigue.'),
      run('picture/First', { calling: [4, 2], shows: [10] }, { frames: 'main > new Loan', 'Loan.first': 'Loan', 'Loan.count': '5', 'new Loan.this.days': '0' }, 'The class is ready: line 10 left count at 5. Now line 4 has its object, with days at its default value, 0, and the constructor begins.', 'La clase está lista: la línea 10 dejó count en 5. Ahora la línea 4 tiene su objeto, con days en su valor por defecto, 0, y empieza el constructor.'),
      run('picture/First', { calling: 14 }, { frames: 'main > new Loan > new Loan', 'new Loan.this.days': '0' }, 'First the arguments, then this(...). Line 14 passes 21 to the other constructor, which starts over with the same object.', 'Primero los argumentos, después this(...). La línea 14 le pasa 21 al otro constructor, que empieza de nuevo con el mismo objeto.'),
      run('picture/First', { after: [11, 2] }, { 'new Loan.this.days': '14' }, 'First the constructor of the superclass, Object. Then the initializers, in the order of the text: line 11 stores 14 in days.', 'Primero, el constructor de la superclase, Object. Después, los inicializadores, en el orden del texto: la línea 11 guarda 14 en days.'),
      run('picture/First', { after: [12, 2] }, { 'new Loan.this.days': '10' }, 'The block of line 12 comes next in the text, and it stores 10 over the 14.', 'El bloque de la línea 12 es lo que viene después en el texto, y guarda 10 encima del 14.'),
      run('picture/First', { after: [18, 2], shows: [17] }, { 'new Loan.this.days': '21', 'Loan.count': '6' }, 'Last, the rest of the body. Line 17 stored 21 in days, and line 18 adds 1 to count: 6.', 'Al final, el resto del cuerpo. La línea 17 guardó 21 en days, y la línea 18 le suma 1 a count: 6.'),
      run('picture/First', { after: 4 }, { frames: 'main', 'main.loan': 'Loan', 'main.loan.days': '21' }, 'The two constructors have ended. Only now does line 4 store the arrow in loan.', 'Los dos constructores terminaron. Recién ahora la línea 4 guarda la flecha en loan.'),
      run('picture/First', { after: 5 }, { out: '6\n', 'Loan.count': '6' }, 'Line 5 uses Loan again and prints 6. A class is initialized once: line 10 does not store its 5 again.', 'La línea 5 usa Loan otra vez e imprime 6. Una clase se inicializa una sola vez: la línea 10 no vuelve a guardar su 5.'),
    ]),
    program: lupa('source', B('Library.java, line by line', 'Library.java, línea por línea'), [
      run('picture/Library', { start: true }, { 'Library.loans': '0', frames: 'main' }, 'Before the first line of main, the static field loans already has its box, at its default value, 0.', 'Antes de la primera línea de main, el campo estático loans ya tiene su caja, en su valor por defecto, 0.'),
      run('picture/Library', { after: 5 }, { 'main.pages': '310' }, 'Line 5: a value in the frame of main.', 'Línea 5: un valor en el marco de main.'),
      run('picture/Library', { after: 6 }, { 'main.title': '"Dune" in the pool' }, 'Line 6: an arrow to the literal, in the pool.', 'Línea 6: una flecha hacia el literal, en el pool.'),
      run('picture/Library', { after: 7 }, { 'main.copies': 'Integer 3 in the cache' }, 'Line 7: an arrow to the Integer of the cache with a 3 inside.', 'Línea 7: una flecha hacia el Integer de la caché con un 3 adentro.'),
      run('picture/Library', { after: 8 }, { 'main.book': 'Book', 'main.book.title': 'null', 'main.book.pages': '0' }, 'Line 8: a new Book, with null and 0, and its arrow in book.', 'Línea 8: un Book nuevo, con null y 0, y su flecha en book.'),
      run('picture/Library', { after: 9 }, { 'main.book.title == main.title': 'true' }, 'Line 9 copies the arrow of title into the field: two arrows to the same text.', 'La línea 9 copia la flecha de title en el campo: dos flechas hacia el mismo texto.'),
      run('picture/Library', { after: 11 }, { 'main.days[0]': '21', 'main.days[1]': '0' }, 'Lines 10 and 11: a row of three boxes, and 21 in the first one.', 'Líneas 10 y 11: una fila de tres cajas, y 21 en la primera.'),
      run('picture/Library', { calling: 12 }, { frames: 'main > lend', 'main.book == lend.b': 'true', 'lend.n': '310' }, 'Line 12 calls lend: a frame with its two copies, the arrow in b and the 310 in n.', 'La línea 12 llama a lend: un marco con sus dos copias, la flecha en b y el 310 en n.'),
      run('picture/Library', { after: 18 }, { 'main.book.pages': '310' }, 'Line 18 stores 310 in the object that both frames reach.', 'La línea 18 guarda 310 en el objeto al que llegan los dos marcos.'),
      run('picture/Library', { after: 19 }, { 'Library.loans': '1', frames: 'main > lend' }, 'Line 19 changes the box of the class: loans goes from 0 to 1. It is in no frame and in no object.', 'La línea 19 cambia la caja de la clase: loans pasa de 0 a 1. No está en ningún marco ni en ningún objeto.'),
      run('picture/Library', { after: 14 }, { out: '310\n1\n', 'Library.loans': '1', frames: 'main' }, 'lend ended and its frame is gone; the box of the class stays. Line 14, in main, prints the 1 that lend stored.', 'lend terminó y su marco se fue; la caja de la clase queda. La línea 14, en main, imprime el 1 que guardó lend.'),
    ]),
    collector: lupa('collector', B('What the collector can take', 'Qué puede llevarse el recolector'), [
      run('picture/Roots', { after: 6 }, { 'heap.Book': '2', lost: '0' }, 'Lines 5 and 6: two Books, each one reached from a variable of the stack.', 'Líneas 5 y 6: dos Books, a cada uno se llega desde una variable de la pila.'),
      run('picture/Roots', { after: 7 }, { lost: '1', 'main.a == main.b': 'true' }, 'Line 7 copies the arrow of b into a. Nothing leads to the first Book any more: the collector may take its memory back.', 'La línea 7 copia la flecha de b en a. Ya nada lleva al primer Book: el recolector puede recuperar su memoria.'),
      run('picture/Roots', { after: 8 }, { 'Roots.best == main.b': 'true', lost: '1' }, 'Line 8 stores the arrow in best, a static field. The second Book is reached from the stack and from the class.', 'La línea 8 guarda la flecha en best, un campo estático. Al segundo Book se llega desde la pila y desde la clase.'),
      run('picture/Roots', { after: 10 }, { 'main.a': 'null', 'main.b': 'null', 'Roots.best': 'Book', lost: '1' }, 'After lines 9 and 10 no variable of the stack leads to the second Book. The static field does: it stays.', 'Después de las líneas 9 y 10 ninguna variable de la pila lleva al segundo Book. El campo estático sí: se queda.'),
      run('picture/Roots', { after: 11 }, { 'Roots.best': 'null', lost: '2' }, 'Line 11 erases the last arrow: now both can be collected.', 'La línea 11 borra la última flecha: ahora los dos se pueden recolectar.'),
      run('picture/Roots', { after: 12 }, { out: 'done\n', lost: '2' }, 'Line 12 prints, as if nothing had happened: the program cannot reach the two objects, nor tell when their memory is taken back.', 'La línea 12 imprime como si nada: el programa no puede llegar a los dos objetos, ni saber cuándo se recupera su memoria.'),
    ]),
    saved: lupa('bytes', B('An object, its bytes and the way back', 'Un objeto, sus bytes y la vuelta'), [
      run('picture/Save', { after: 9 }, { 'main.book.pages': '310', 'main.book.mark': '40', 'Save.made': '1' }, 'Line 9: an object with two fields, pages and mark. made is static: it is in the class, not in the object.', 'Línea 9: un objeto con dos campos, pages y mark. made es static: está en la clase, no en el objeto.'),
      run('picture/Save', { after: 11 }, { 'main.out.wraps': 'ByteArrayOutputStream', 'main.bytes.sent': '' }, 'Line 11 puts one stream around another: what out writes goes to bytes, which keeps it in memory.', 'La línea 11 pone un flujo alrededor de otro: lo que escribe out va a bytes, que lo guarda en memoria.'),
      run('picture/Save', { after: 12 }, { 'main.bytes.sent': 'Save pages=310', 'main.book.mark': '40', 'Save.made': '1' }, 'Line 12 writes the object: pages goes in the bytes. mark is transient and made is static: by default they do not go.', 'La línea 12 escribe el objeto: pages va en los bytes. mark es transient y made es static: por defecto no van.'),
      run('picture/Save', { after: 14 }, { 'main.p.path': 'book.ser', disk: 'book.ser' }, 'Line 13 makes a Path, which only names the file. Line 14 writes the bytes in it.', 'La línea 13 hace un Path, que solo nombra el archivo. La línea 14 escribe ahí los bytes.'),
      run('picture/Load', { after: 14, shows: [2, 21] }, { 'main.in.wraps': 'FileInputStream', 'main.in.wraps.file': 'book.ser', 'main.book.shelf': '7' }, 'Load.java saved a book with shelf at 7, a field of Item, which is not Serializable. Line 14 opens the file to read it.', 'Load.java guardó un book con shelf en 7, un campo de Item, que no es Serializable. La línea 14 abre el archivo para leerlo.'),
      run('picture/Load', { calling: 16, shows: [2, 21] }, { frames: 'main > new Item', 'heap.Load': '2' }, 'Line 16 reads. There is a new object, and the constructor that runs is not the one of Load: it is the one of Item.', 'La línea 16 lee. Hay un objeto nuevo, y el constructor que corre no es el de Load: es el de Item.'),
      run('picture/Load', { after: 16, shows: [2, 21] }, { 'main.back.shelf': '1', 'main.back.pages': '310', 'main.book.shelf': '7' }, 'pages came in the bytes. shelf did not: the constructor of Item left it at 1.', 'pages vino en los bytes. shelf no: el constructor de Item lo dejó en 1.'),
      run('picture/Load', { after: 18, shows: [2, 21] }, { out: 'false\n', 'main.back == main.book': 'false' }, 'Line 18 compares the arrows: two objects, false.', 'La línea 18 compara las flechas: dos objetos, false.'),
    ]),
    modules: lupa('module', B('Who reads whom', 'Quién lee a quién'), [
      run('picture/Reads', { start: true }, { 'file shop/module-info.java': 'true', 'file tax/module-info.java': 'true' }, 'Two modules, each one with its declaration. shop requires tax, and tax exports one of its two packages.', 'Dos módulos, cada uno con su declaración. shop requiere tax, y tax exporta uno de sus dos paquetes.'),
      run('picture/Reads', { after: [0, 1] }, { exit: '0', 'shop reads': 'tax', 'tax reads': '' }, 'javac accepts it: shop reads tax, because it requires it, and Main uses an exported package. tax does not read shop.', 'javac lo acepta: shop lee tax, porque lo requiere, y Main usa un paquete exportado. tax no lee shop.'),
      run('picture/Reads', { after: [0, 2] }, { exit: '0', out: '21\n' }, 'java starts at shop and finds tax in out, the module path. main prints 21.', 'java empieza en shop y encuentra tax en out, el module path. main imprime 21.'),
      run('picture/Closed', { after: 10 }, { exit: '1', error: 'package tax.rates is not visible' }, 'Here line 5 of Main uses tax.rates. Its class is public and shop reads tax, but the package is not exported: javac refuses it.', 'Acá la línea 5 de Main usa tax.rates. Su clase es pública y shop lee tax, pero el paquete no se exporta: javac lo rechaza.'),
      run('picture/Passed', { after: [0, 2] }, { 'shop reads': 'money, orders', 'orders reads': 'money', out: '1250\n' }, 'shop requires only orders. orders requires money with transitive: that is why shop reads money too.', 'shop requiere solo orders. orders requiere money con transitive: por eso shop también lee money.'),
    ]),
    service: lupa('module', B('A service and its provider', 'Un servicio y su proveedor'), [
      run('picture/Asks', { start: true }, { 'file spain/module-info.java': 'true' }, 'tax has the interface. shop says that it uses it, and spain, that it provides it with its class Iva. shop does not name spain.', 'tax tiene la interfaz. shop dice que la usa, y spain, que la provee con su clase Iva. shop no nombra a spain.'),
      run('picture/Asks', { after: [0, 1] }, { exit: '0', 'shop reads': 'tax', 'spain reads': 'tax' }, 'Compiled. shop and spain read tax, where the interface is, and neither reads the other.', 'Compilado. shop y spain leen tax, donde está la interfaz, y ninguno lee al otro.'),
      run('picture/Asks', { after: [0, 2] }, { exit: '0', out: 'IVA\nend\n' }, 'ServiceLoader finds in out the module that provides tax.Tax, and gives an Iva. main prints its name.', 'ServiceLoader encuentra en out el módulo que provee tax.Tax, y da un Iva. main imprime su nombre.'),
      run('picture/Alone', { after: [0, 2] }, { exit: '0', out: 'end\n' }, 'The same program without spain. There is no provider and no error: the for has nothing to go through.', 'El mismo programa sin spain. No hay proveedor y no hay error: el for no tiene nada que recorrer.'),
    ]),
    bundle: lupa('bundle', B('The search of a bundle', 'La búsqueda de un bundle'), [
      run('picture/Speak', { after: 14 }, { disk: 'Msg.properties, Msg_en.properties, Msg_es.properties', default: 'en_US' }, 'Three files: the base one, one in English and one in Spanish. Line 14 makes en_US the default Locale.', 'Tres archivos: el base, uno en inglés y uno en español. La línea 14 deja en_US como Locale por defecto.'),
      run('picture/Speak', { after: 15 }, { 'main.asked': '"es_AR"' }, 'Line 15: the Locale to ask for, Spanish from Argentina.', 'Línea 15: el Locale que se va a pedir, español de Argentina.'),
      run('picture/Speak', { after: 16 }, { 'main.b.name': 'Msg_es', 'main.b.parent': 'Msg' }, 'Line 16 looks for Msg_es_AR, which is not there, and then for Msg_es, which is. Its parent is the base one, Msg.', 'La línea 16 busca Msg_es_AR, que no está, y después Msg_es, que sí. Su padre es el base, Msg.'),
      run('picture/Speak', { after: 18 }, { 'main.b.<hi>': 'Hola', out: 'Hola\n' }, 'Line 18 asks for the key hi. Msg_es has it: Hola.', 'La línea 18 pide la clave hi. Msg_es la tiene: Hola.'),
      run('picture/Speak', { after: 19 }, { 'main.b.<bye>': undefined, 'main.bye': '"Bye, {0}"' }, 'Line 19 asks for bye. Msg_es does not have it, and the parent answers.', 'La línea 19 pide bye. Msg_es no la tiene, y contesta el padre.'),
      run('picture/Speak', { after: [20, 2] }, { out: 'Hola\nBye, Ana\n' }, 'Line 20 prints the text with its argument: MessageFormat put Ana in the place of {0}.', 'La línea 20 imprime el texto con su argumento: MessageFormat puso Ana en el lugar de {0}.'),
      run('picture/Abroad', { after: 16 }, { 'main.asked': '"fr_FR"', 'main.b.name': 'Msg_en', default: 'en_US' }, 'Abroad.java asks for fr_FR, and there is nothing in French. Before the base one, line 16 tries the default Locale: Msg_en.', 'Abroad.java pide fr_FR, y no hay nada en francés. Antes que el base, la línea 16 prueba con el Locale por defecto: Msg_en.'),
      run('picture/Abroad', { after: 18 }, { out: 'Hello\n' }, 'Line 18 prints Hello, the text of Msg_en.', 'La línea 18 imprime Hello, el texto de Msg_en.'),
    ]),
    packed: lupa('path', B('One JAR, two paths', 'Un JAR, dos paths'), [
      run('picture/Pack', { after: [0, 2] }, { exit: '0', 'file hi.jar': 'true' }, 'jar puts in hi.jar what javac left in out. With module-info.class in its root, it is a modular JAR.', 'jar pone en hi.jar lo que javac dejó en out. Con module-info.class en su raíz, es un JAR modular.'),
      run('picture/Pack', { after: [0, 3] }, { exit: '0', 'file image/': 'true' }, 'jlink takes the module hi and writes image: a runtime with it and the modules it needs.', 'jlink toma el módulo hi y escribe image: un entorno con él y los módulos que necesita.'),
      run('picture/Pack', { after: [0, 4] }, { exit: '0', out: 'null\n' }, 'On the class path, hi.jar is one more JAR. The name is null: Main is in the unnamed module.', 'En el class path, hi.jar es un JAR más. El nombre es null: Main está en el módulo sin nombre.'),
      run('picture/Pack', { after: [0, 5] }, { exit: '0', out: 'hi\n', 'hi automatic': 'false' }, 'The same file on the module path: now it is the module hi.', 'El mismo archivo en el module path: ahora es el módulo hi.'),
      run('picture/Pack', { after: [0, 7] }, { exit: '0', out: 'old\n', 'old automatic': 'true' }, 'old-1.0.jar has no module-info.class. On the module path it is an automatic module, and its name comes from the file: old.', 'old-1.0.jar no tiene module-info.class. En el module path es un módulo automático, y su nombre sale del archivo: old.'),
    ]),
  }, 'look', { value: look });
})();

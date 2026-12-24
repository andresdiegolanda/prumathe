/* The pieces the exam layer is written with, and what the browser keeps of it. The content is in
   assets/bank/NN.js, one file per lesson: its traps, its review cards and its part of the bank.
   docs/TEACHING.md says how each one is written. scripts/check.mjs loads this file too, to compare
   what every option states with the record of its fragment. */
window.JavaBank = (() => {
  const lessons = {};
  const B = (en, es) => ({ en, es });
  // What an option states, for the check to compare: see "agrees" below.
  const is = {
    prints: (out) => ({ kind: 'prints', out: out + '\n' }),
    // The program ends its output without a line break.
    printsRaw: (out) => ({ kind: 'prints', out }),
    noCompile: { kind: 'compile-error' },
    // An exception of java.lang goes by its name; one of another package, by its whole name.
    throws: (exception, out = '') => ({ kind: 'throws', exception: exception.includes('.') ? exception : 'java.lang.' + exception, out }),
    line: (n, says) => ({ line: n, says }),
    thrownAt: (n) => ({ thrownAt: n }),
    errorAt: (n) => ({ errorAt: n }),
    lost: (what, after) => ({ lost: what, after }),
    count: (type, n, after) => ({ count: type, n, after }),
    // The option is a line of code: what the program does with it is in a fragment of its own.
    ran: (letter, state) => ({ ran: letter, ...state }),
    // What no run can show: the source says it.
    cites: (source) => ({ cites: source }),
  };
  /* An option: its text, what it states and its feedback, why it is right or why it is wrong. */
  const O = (text, state, feedback) => ({ text: typeof text === 'string' ? B(text, text) : text, is: state, feedback });
  // The endings that many questions share.
  const say = {
    prints: (out) => B('It prints ' + out, 'Imprime ' + out),
    noCompile: B('It does not compile', 'No compila'),
    throws: (e) => B(`It throws ${e}`, `Tira ${e}`),
    printsThenThrows: (out, e) => B(`It prints ${out}, and then throws ${e}`, `Imprime ${out}, y después tira ${e}`),
    line: (n) => B('Line ' + n, 'La línea ' + n),
  };
  const RESULT = B('What is the result?', '¿Cuál es el resultado?');
  const PRINTS = B('What does it print?', '¿Qué imprime?');
  const WORDS = { 2: B('Choose two.', 'Elegí dos.'), 3: B('Choose three.', 'Elegí tres.') };

  /* The stem, the options and the kind of a question, of the bank or of an exam form (assets/forms.js):
     the right option is written with yes(...), the others with O(...). */
  function asks(ask, options) {
    const right = options.flatMap((o, i) => (o.right ? [i] : []));
    const kind = right.length > 1 ? 'several' : ask === RESULT ? 'result' : 'one';
    const stem = kind === 'several' ? B(`${ask.en} ${WORDS[right.length].en}`, `${ask.es} ${WORDS[right.length].es}`) : ask;
    return { kind, stem, options, right };
  }
  const yes = (...a) => ({ ...O(...a), right: true });
  const pieces = { B, O, yes, is, say, RESULT, PRINTS };

  /** A lesson of the bank: add(number, slug, (kit) => ({ objective, exams, traps, cards, bank })). */
  function add(number, slug, build) {
    const nn = String(number).padStart(2, '0');
    const T = (id, program, name, rule, source, see) => ({ id, fragment: `traps/${nn}/${program}`, name, rule, source, see });
    const C = (id, front, back, source, rows) => ({ id: `${slug}/${id}`, front, back, source, rows });
    const Q = (id, trap, ask, options, source, see) => ({ id: `${slug}/${id}`, fragment: `bank/${nn}/${id}`, trap, ...asks(ask, options), source: [].concat(source), see });
    const made = build({ ...pieces, T, C, Q });
    const bank = made.bank.map((q) => ({ ...q, lesson: number, objective: made.objective, exams: made.exams }));
    lessons[number] = { ...made, number, slug, bank, cards: made.cards.map((c) => ({ ...c, lesson: number })), traps: made.traps.map((t) => ({ ...t, lesson: number })) };
  }
  /** The fragment an option was run in: its own, or the one of its question. */
  const fragmentOf = (q, option) => (option?.is.ran ? q.fragment + option.is.ran : q.fragment);
  /** Whether what an option states is what the pinned JDK did. record is the line of the record of
      its fragment, trace its recording, and memory the reader of recordings. */
  function agrees(state, record, trace, memory) {
    const out = (record.out ?? '').split('\n');
    const after = () => trace.steps[memory.stepOf(trace, { after: state.after })];
    if (state.kind && (state.kind !== record.kind || (state.out !== undefined && state.out !== record.out) || (state.exception && state.exception !== record.exception))) return false;
    if (state.line !== undefined && out[state.line - 1] !== state.says) return false;
    if (state.thrownAt !== undefined && !(record.kind === 'throws' && record.line === state.thrownAt)) return false;
    if (state.errorAt !== undefined && !(record.kind === 'compile-error' && record.errors.some((e) => e.line === state.errorAt))) return false;
    if (state.lost !== undefined) {
      if (trace?.kind !== 'runs') return false;
      const gone = after().heap.filter((o) => o.gone && !o.unheld).map((o) => o.type);
      if (typeof state.lost === 'number' ? gone.length !== state.lost : gone.sort().join() !== state.lost) return false;
    }
    if (state.count !== undefined && after().heap.filter((o) => o.type === state.count).length !== state.n) return false;
    return true;
  }

  /* What the browser keeps, under one key of its own. q: for each question, n, how many right
     answers in a row it has on different days (2 is mastered), day, the day of the last one, and
     bad, whether the last answer was wrong. A mastered question comes back when it is failed.
     nightly: the round of the day, how many days in a row, the most there were and the last one.
     uncaught: the run, its record and how many there were. exams: for each form, sitting, the exam
     whose clock is running, last, the last one handed in, and passed, the day it was first passed.
     What an earlier version kept has none of the three, and stays as it is. */
  const KEY = 'java-course-practice';
  const empty = () => ({ v: 1, xp: 0, q: {}, cards: {}, boss: {}, round: null, english: false, nightly: { run: null, streak: 0, best: 0, last: null }, uncaught: { run: null, record: 0, tries: 0 }, exams: {} });
  /** What was kept, with the parts it lacks. A part that is damaged is read as an empty one, and the
      others stay: a page never stops at it. */
  function sound(s) {
    const none = empty(), plain = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
    const run = (r) => (Array.isArray(r?.ids) && Array.isArray(r.answers) ? r : null);
    const game = (name) => ({ ...none[name], ...plain(s[name]), run: run(s[name]?.run) });
    const exam = (x) => ({ ...x, sitting: x.sitting?.end > 0 && x.sitting.picked && Array.isArray(x.sitting.marked) ? x.sitting : null, last: x.last?.picked && x.last.total ? x.last : null });
    return { ...none, ...s, xp: Number(s.xp) || 0, q: plain(s.q), cards: plain(s.cards), boss: plain(s.boss), round: run(s.round), nightly: game('nightly'), uncaught: game('uncaught'), exams: Object.fromEntries(Object.entries(plain(s.exams)).map(([form, x]) => [form, exam(plain(x))])) };
  }
  // When the browser keeps nothing, it lasts while the page is open.
  let held = null;
  function load() {
    if (held) return held;
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s?.v === 1) return sound(s);
    } catch {}
    return empty();
  }
  /** Says whether the browser kept it. */
  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      held = null;
    } catch {
      held = state;
    }
    return !held;
  }
  // The day where the reader is, not in UTC.
  function today(now = new Date()) {
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }
  const mastered = (state, id) => state.q[id]?.n >= 2;
  const pending = (state, ids) => ids.filter((id) => !mastered(state, id)).length;
  const POINTS = { right: 10, streak: 5, from: 3 };
  /** Writes down an answer and says what it was worth. streak counts this answer. */
  function answered(state, id, ok, streak, day = today()) {
    const was = state.q[id] ?? { n: 0 }, before = was.n;
    if (!ok) state.q[id] = { n: 0, bad: true, day: was.day };
    else if (was.bad || !was.n) state.q[id] = { n: 1, day };
    else if (was.n === 1 && was.day !== day) state.q[id] = { n: 2, day };
    const xp = ok ? POINTS.right + (streak >= POINTS.from ? POINTS.streak : 0) : 0;
    state.xp += xp;
    return { xp, mastered: before < 2 && state.q[id].n >= 2, back: before >= 2 && !ok };
  }
  /** The questions of a round: the failed ones first, then the new ones, then the ones that wait
      for their second day, then the rest. In each group the lessons take turns. */
  function pick(state, questions, size, day = today()) {
    const place = (q) => {
      const s = state.q[q.id];
      return !s ? 1 : s.bad ? 0 : s.n === 1 && s.day !== day ? 2 : s.n === 1 ? 3 : 4;
    };
    return [0, 1, 2, 3, 4].flatMap((p) => inTurns(questions.filter((q) => place(q) === p))).slice(0, size);
  }
  function inTurns(list) {
    const rows = new Map();
    for (const q of list) rows.set(q.lesson, [...(rows.get(q.lesson) ?? []), q]);
    const out = [];
    for (let i = 0; out.length < list.length; i++) for (const row of rows.values()) if (row[i]) out.push(row[i]);
    return out;
  }
  /** The questions of the boss: every lesson of the unit is in it, and each try brings others. */
  function pickBoss(questions, size, tries) {
    const rows = [...new Set(questions.map((q) => q.lesson))].map((n) => questions.filter((q) => q.lesson === n));
    // Neighbours in a file tend to set the same trap: one in two goes first.
    const mixed = rows.map((row) => [...row.filter((_, i) => i % 2 === 0), ...row.filter((_, i) => i % 2)]);
    const turned = mixed.map((row) => row.map((_, i) => row[(i + tries * 2) % row.length]));
    const first = turned.map((r) => r[0]), more = inTurns(turned.flatMap((r) => r.slice(1)));
    const start = (tries * (size - first.length)) % rows.length;
    const second = [...more.slice(start, rows.length), ...more.slice(0, start), ...more.slice(rows.length)];
    return [...first, ...second].slice(0, size);
  }

  // A number from 0 to 1 that depends only on the text: the same in every browser and on every day.
  function draw(text) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
    return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
  }
  /** Several lists of questions made into one, [[name, questions], ...]: each list is shuffled by the
      identifier of its questions and spread evenly from the first place to the last, and one that
      would follow another of its list lets the next one go first. Another seed gives another order. */
  function spread(lists, seed = '') {
    const placed = lists.flatMap(([name, list]) => {
      const mixed = list.map((q) => [draw(seed + q.id), q]).sort((a, b) => a[0] - b[0]);
      return mixed.map(([, q], i) => [(i + draw(seed + name)) / mixed.length, q, name]);
    });
    const left = placed.sort((a, b) => a[0] - b[0] || (a[1].id < b[1].id ? -1 : 1)), out = [];
    while (left.length) out.push(...left.splice(Math.max(0, left.findIndex((x) => x[2] !== out[out.length - 1]?.[2])), 1));
    return out.map((x) => x[1]);
  }

  /** The nightly build: five questions, each of another lesson. They depend on the date and on the
      bank, and on nothing the browser keeps, so they are the same for everybody. */
  const NIGHT = 5;
  function nightly(questions, day) {
    const mixed = questions.map((q) => [draw(`${day}/${q.id}`), q]).sort((a, b) => a[0] - b[0] || (a[1].id < b[1].id ? -1 : 1)), seen = new Set();
    return mixed.flatMap(([, q]) => (seen.has(q.lesson) ? [] : (seen.add(q.lesson), [q]))).slice(0, NIGHT);
  }
  const days = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
  const dayBefore = (day) => days(day, -1), dayAfter = (day) => days(day, 1);
  /** Writes down that the nightly build of a day was finished: the streak goes on, or starts again. One
      of a later day may be done already, after midnight or by whoever travels west, and nothing
      changes; later than tomorrow, it was the clock of the machine, and the streak starts again. */
  function built(state, day, now = today()) {
    const n = state.nightly;
    if (n.last === day || (n.last > day && n.last <= dayAfter(now))) return;
    n.streak = n.last === dayBefore(day) ? n.streak + 1 : 1;
    n.best = Math.max(n.best, n.streak);
    n.last = day;
  }
  /** The streak as it is today: it holds until the end of the day after the last one. */
  const nights = (state, day = today()) => ([dayBefore(day), day, dayAfter(day)].includes(state.nightly.last) ? state.nightly.streak : 0);

  /** The order of an uncaught exception: the whole bank, with its lessons mixed. */
  const mixed = (questions, seed) => spread([...new Set(questions.map((q) => q.lesson))].map((n) => [`lesson ${n}`, questions.filter((q) => q.lesson === n)]), `${seed}/`);

  /* The ranks, the way of the big picture: what part of the bank has to be mastered for each one, and
     how many exam forms passed. The first asks for nothing, and the last one for everything. */
  const RANKS = [
    { name: B('Source', 'Fuente'), part: 0, forms: 0 },
    { name: B('Bytecode', 'Bytecode'), part: 1 / 16, forms: 0 },
    { name: B('Loaded class', 'Clase cargada'), part: 1 / 4, forms: 0 },
    { name: B('Main thread', 'Hilo main'), part: 1 / 2, forms: 0 },
    { name: B('Hot code', 'Código caliente'), part: 3 / 4, forms: 1 },
    { name: B('Runtime image', 'Imagen de ejecución'), part: 1, forms: 2 },
  ];
  /** The six ranks for a bank of so many questions. */
  const ranks = (total) => RANKS.map(({ name, part, forms }) => ({ name, mastered: Math.ceil(part * total), forms }));
  /** The place of the rank of whoever has so many questions mastered and so many forms passed. */
  const rankAt = (list, mastered, forms) => list.findLastIndex((r) => mastered >= r.mastered && forms >= r.forms);
  const passed = (state) => Object.values(state.exams).filter((x) => x.passed).length;

  return { lessons, add, pieces, asks, fragmentOf, agrees, KEY, load, save, today, mastered, pending, answered, pick, pickBoss, draw, spread, nightly, built, nights, mixed, ranks, rankAt, passed, POINTS, ROUND: 8, NIGHT, BOSS: { size: 10, lives: 3, win: 8 } };
})();

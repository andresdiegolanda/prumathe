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

  /** A lesson of the bank: add(number, slug, (kit) => ({ objective, exams, traps, cards, bank })). */
  function add(number, slug, build) {
    const nn = String(number).padStart(2, '0');
    const T = (id, program, name, rule, source, see) => ({ id, fragment: `traps/${nn}/${program}`, name, rule, source, see });
    const C = (id, front, back, source, rows) => ({ id: `${slug}/${id}`, front, back, source, rows });
    const Q = (id, trap, ask, options, source, see) => {
      const right = options.flatMap((o, i) => (o.right ? [i] : []));
      const kind = right.length > 1 ? 'several' : ask === RESULT ? 'result' : 'one';
      const stem = kind === 'several' ? B(`${ask.en} ${WORDS[right.length].en}`, `${ask.es} ${WORDS[right.length].es}`) : ask;
      return { id: `${slug}/${id}`, fragment: `bank/${nn}/${id}`, trap, kind, stem, options, right, source: [].concat(source), see };
    };
    // The right option is written with yes(...), the others with O(...).
    const yes = (...a) => ({ ...O(...a), right: true });
    const made = build({ B, T, C, Q, O, yes, is, say, RESULT, PRINTS });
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
     bad, whether the last answer was wrong. A mastered question comes back when it is failed. */
  const KEY = 'java-course-practice';
  const empty = () => ({ v: 1, xp: 0, q: {}, cards: {}, boss: {}, round: null, english: false });
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && s.v === 1 && typeof s.q === 'object') return { ...empty(), ...s };
    } catch {}
    return empty();
  }
  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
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
  return { lessons, add, fragmentOf, agrees, load, save, today, mastered, pending, answered, pick, pickBoss, POINTS, ROUND: 8, BOSS: { size: 10, lives: 3, win: 8 } };
})();

/* The screens of the exam layer: the entrance (practice.html), the page of a unit
   (practice-unit-N.html) with its round, its boss, its traps and its cards, the page of the whole
   course (practice-course.html) with the nightly build and the uncaught exception, and what a lesson
   shows of its own part. The page of an exam form has its screens in assets/exam-room.js, which takes
   from here how a question is shown. The content is in assets/bank/NN.js, what the browser keeps in
   assets/bank.js. assets/app.js draws the page around it and gives it the pieces it shares: the
   language, the skin, the dialog, the glossary and the drawing of a recording. */
window.JavaPractice = (kit) => {
  'use strict';
  const { t, L, e, gloss, course } = kit;
  const Bank = window.JavaBank, INDEX = window.JAVA_BANK_INDEX || { lessons: {} };
  // The exam forms that can be offered, and nothing of the others.
  const FORMS = window.JAVA_FORMS_INDEX || {}, EXAM = window.JAVA_EXAM;
  const query = new URLSearchParams(location.search);
  const unit = document.body.dataset.unit === undefined ? null : Number(document.body.dataset.unit);
  // The page of the whole course has the questions of every unit.
  const whole = document.body.dataset.scope === 'course', form = document.body.dataset.form;
  // What a page can show. The address asks for one of them, and the first is the one it opens on.
  const VIEWS = whole ? ['nightly', 'uncaught'] : ['unit', 'round', 'boss', 'traps', 'cards'];
  let state = Bank.load(),
    view = VIEWS.includes(query.get('view')) ? query.get('view') : VIEWS[0],
    picked = [],
    // Why the options that nobody chose are wrong: closed until asked for.
    others = false,
    // Which code the model of a question shows: '' is its own, a letter is the one of an option.
    variant = null,
    gained = null,
    card = null;
  const two = (n) => String(n).padStart(2, '0');
  const entries = (u) => Object.entries(INDEX.lessons).map(([n, x]) => ({ n: Number(n), ...x, lesson: course.lessons[n] })).filter((x) => u === null || u === undefined || x.lesson.unit === u);
  const idsOf = (u) => entries(u).flatMap((x) => x.questions);
  const units = () => [...new Set(entries().map((x) => x.lesson.unit))];
  const params = (o) => '?' + new URLSearchParams({ ...o, lang: kit.lang(), theme: kit.theme() });
  const page = (u, o = {}) => `${kit.prefix}practice-unit-${u}.html${params(o)}`;
  const home = () => `${kit.prefix}practice.html${params({})}`;
  const everywhere = (mode) => `${kit.prefix}practice-course.html${params({ view: mode, new: 1 })}`;
  const formPage = (f, o = {}) => `${kit.prefix}exam-form-${f}.html${params(o)}`;
  const only = (slug) => (slug ? entries().find((x) => x.slug === slug) : null);
  const target = only(query.get('lesson'));
  const questions = () => entries(unit).flatMap((x) => Bank.lessons[x.n].bank);
  let known = null;
  const byId = (id) => (known ??= new Map(questions().map((q) => [q.id, q]))).get(id);
  const trapOf = (q) => Bank.lessons[q.lesson].traps.find((x) => x.id === q.trap);
  const unitOf = (q) => course.lessons[q.lesson].unit;
  // A question of an exam form can have a source of its own.
  const source = (key, q = null) => {
    const [title, url] = q?.form ? window.JavaForms.rule(q, key) : kit.refs.rules[key];
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${e(title)} ↗</a>`;
  };

  /* What is kept. The run on the screen is the one of this page; the rest is read again before each
     change, because another tab may have saved something: what it answered stays. */
  const PLAYS = ['round', 'boss', 'nightly', 'uncaught'];
  const playing = () => (whole || unit !== null) && PLAYS.includes(view);
  const run = () => (whole ? state[view].run : state.round);
  function setRun(s, r) {
    if (whole) s[view].run = r;
    else s.round = r;
  }
  function change(f) {
    const mine = playing() ? run() : null;
    state = Bank.load();
    if (mine) setRun(state, mine);
    f(state);
    return Bank.save(state);
  }
  // Going back in the browser shows a page as it was left. If something else was kept since then, it is
  // read again; if not, it stays as it was, with what was chosen and not checked.
  window.addEventListener('pageshow', (ev) => {
    if (ev.persisted && JSON.stringify(Bank.load()) !== JSON.stringify(state)) location.reload();
  });

  // ------------------------------------------------------------------ what is left to master
  function groups(ids) {
    const n = { done: 0, half: 0, bad: 0, new: 0 };
    for (const id of ids) {
      const s = state.q[id];
      n[!s ? 'new' : s.bad ? 'bad' : s.n >= 2 ? 'done' : 'half']++;
    }
    return n;
  }
  const NAMES = () => ({ done: t('mastered', 'dominadas'), half: t('one right answer', 'con un acierto'), bad: t('to do again', 'para rehacer'), new: t('new', 'nuevas') });
  function bar(ids, legend = false) {
    const n = groups(ids), names = NAMES(), said = Object.keys(n).filter((k) => n[k]).map((k) => `${n[k]} ${names[k]}`).join(', ');
    return `<span class="pr-bar" role="img" aria-label="${e(said)}">${Object.keys(n).filter((k) => n[k]).map((k) => `<i class="is-${k}" style="flex-grow:${n[k]}"></i>`).join('')}</span>${legend ? `<span class="pr-legend">${Object.keys(n).map((k) => `<span><i class="is-${k}"></i>${n[k]} ${names[k]}</span>`).join('')}</span>` : ''}`;
  }
  const exitCode = (ids) => `<span class="pr-exit${Bank.pending(state, ids) ? '' : ' zero'}">exit code <b>${Bank.pending(state, ids)}</b></span>`;
  const masterNote = () => t('A question is mastered with two right answers on different days. If you fail it later, it comes back.', 'Una pregunta se domina con dos aciertos en días distintos. Si después la fallás, vuelve.');

  // ------------------------------------------------------------------ the entrance and the unit
  function entrance() {
    const built = units();
    const row = (u, i) => {
      const name = `<span class="num">${two(i)}</span><span><strong>${e(L(u))}</strong>`;
      return built.includes(i)
        ? `<a class="unit-row" href="${page(i)}">${name}<small>${idsOf(i).length} ${t('questions', 'preguntas')} · ${entries(i).reduce((n, x) => n + x.traps.length, 0)} ${t('traps', 'trampas')}</small>${bar(idsOf(i))}</span>${exitCode(idsOf(i))}</a>`
        : `<span class="unit-row unit-later">${name}</span><span class="unit-soon">${t('soon', 'pronto')}</span></span>`;
    };
    const rules = [
      ['exit code', t('What you still have to master. The exam is a program that has to end with exit code 0. ', 'Lo que te falta dominar. El examen es un programa que tiene que terminar con exit code 0. ') + masterNote()],
      [t('Incremental compilation', 'Compilación incremental'), t(`A round of up to ${Bank.ROUND} questions, of a lesson or of a whole unit: first the ones you failed, then the new ones.`, `Una ronda de hasta ${Bank.ROUND} preguntas, de una lección o de una unidad entera: primero las que fallaste, después las nuevas.`)],
      [t('Module release', 'Release del módulo'), t(`The boss of a unit: ${Bank.BOSS.size} questions and ${Bank.BOSS.lives} catch. Each mistake spends one. It is beaten with ${Bank.BOSS.win}.`, `El jefe de una unidad: ${Bank.BOSS.size} preguntas y ${Bank.BOSS.lives} catch. Cada error gasta uno. Se vence con ${Bank.BOSS.win}.`)],
      ['XP', t(`${Bank.POINTS.right} for each right answer, and ${Bank.POINTS.streak} more from the third one in a row.`, `${Bank.POINTS.right} por acierto, y ${Bank.POINTS.streak} más desde el tercero seguido.`)],
    ];
    rules.splice(3, 0, [t('Nightly build', 'Build nocturno'), t(`${Bank.NIGHT} questions fixed by the date, the same for everybody. Finishing them keeps the streak: a day without them, and it starts again.`, `${Bank.NIGHT} preguntas fijas por fecha, iguales para todos. Terminarlas sostiene la racha: un día sin ellas, y vuelve a empezar.`)], [t('Uncaught exception', 'Excepción sin capturar'), t('Every module mixed. It ends at the first mistake, and it keeps the record.', 'Todos los módulos mezclados. Termina en el primer error, y guarda el récord.')]);
    const start = built[0];
    return `<main class="about pr" id="main"><div class="about-inner"><span class="eyebrow">${t('THE EXAM LAYER', 'LA CAPA DE EXAMEN')}</span><h1>${t('Reach exit code 0.', 'Llegá a exit code 0.')}</h1><p class="about-lead">${t('First the concept, in its lesson. Then this: questions in the shape of the exam, each one with a trap that has a name. Be the compiler, then be the machine.', 'Primero el concepto, en su lección. Después esto: preguntas con la forma del examen, cada una con una trampa que tiene nombre. Sé el compilador, y después sé la máquina.')}</p><div class="pr-total">${exitCode(idsOf())}<span>${state.xp} XP</span></div>${bar(idsOf(), true)}<div class="home-actions"><a class="btn primary" href="${page(start, { view: 'round', new: 1 })}">▶ ${t('Start a round', 'Empezá una ronda')}</a><a class="btn" href="${kit.coverageLink()}">${t('The coverage matrix', 'La matriz de cobertura')}</a></div>${examDoors()}<section class="about-section"><h2>${t('With every unit', 'Con todas las unidades')}</h2><div class="pr-doors">${wholeDoors()}</div></section>${ranks()}<section class="about-section pr-units"><h2>${t('The units', 'Las unidades')}</h2>${course.units.map((u, i) => (i ? row(u, i) : '')).join('')}</section><section class="about-section"><h2>${t('How it is played', 'Cómo se juega')}</h2><div class="about-grid">${rules.map(([a, b]) => `<article><h3>${a}</h3><p>${b}</p></article>`).join('')}</div><p class="pr-note">${t('Your progress stays in this browser. The questions were written for this course: none is from the real exam.', 'Tu avance queda en este navegador. Las preguntas se escribieron para este curso: ninguna es del examen real.')}</p></section></div></main>`;
  }
  const door = (href, name, text, main) => `<a class="pr-door${main ? ' main' : ''}" href="${href}"><strong>${name}</strong><span>${text}</span></a>`;
  const daysText = (n) => `${n} ${n === 1 ? t('day', 'día') : t('days', 'días')}`;
  function wholeDoors() {
    const n = Bank.nights(state), done = n > 0 && state.nightly.last >= Bank.today(), record = state.uncaught.record;
    const streak = done
      ? t(`Today's is done: a streak of ${daysText(n)}. Tomorrow there is another one.`, `El de hoy está hecho: una racha de ${daysText(n)}. Mañana hay otro.`)
      : n
        ? t(`Your streak: ${daysText(n)}. Today's is still to be done.`, `Tu racha: ${daysText(n)}. Falta el de hoy.`)
        : t('Finish it today and the streak starts.', 'Terminalo hoy y empieza la racha.');
    return door(everywhere('nightly'), `☾ ${t('Nightly build', 'Build nocturno')}`, `${t(`${Bank.NIGHT} questions, the same for everybody today.`, `${Bank.NIGHT} preguntas, hoy las mismas para todos.`)} ${streak}`, !done) + door(everywhere('uncaught'), `✗ ${t('Uncaught exception', 'Excepción sin capturar')}`, `${t('Every module mixed, until the first mistake.', 'Todos los módulos mezclados, hasta el primer error.')} ${record ? t(`Your record: ${record}.`, `Tu récord: ${record}.`) : t('There is no record yet.', 'Todavía no hay récord.')}`);
  }
  const formName = (f) => `${t('Exam form', 'Forma de examen')} ${f.toUpperCase()}`;
  /* The exam forms that can be taken. Of one that is not published it says nothing. */
  function examDoors() {
    const doors = Object.entries(FORMS).map(([f, { questions: n }]) => {
      const { sitting, last } = state.exams[f] ?? {};
      const said = sitting
        ? sitting.end > Date.now() ? t('Yours is open and its clock is running: go on with it.', 'La tuya está abierta y su reloj corre: seguila.') : t('The time of yours is over: see the result.', 'A la tuya se le terminó el tiempo: mirá el resultado.')
        : last ? t(`The last time: ${last.right} of ${last.total} right.`, `La última vez: ${last.right} de ${last.total} bien.`) : t('With the clock, and no feedback until the end.', 'Con el reloj, y sin devolución hasta el final.');
      return door(formPage(f), `◷ ${formName(f)}`, `${t(`${n} questions, ${EXAM.minutes} minutes, ${EXAM.pass} % to pass.`, `${n} preguntas, ${EXAM.minutes} minutos, ${EXAM.pass} % para aprobar.`)} ${said}`, true);
    });
    return doors.length ? `<section class="about-section"><h2>${t('A whole exam', 'Un examen entero')}</h2><div class="pr-doors">${doors.join('')}</div></section>` : '';
  }
  /* The way of the big picture: the six ranks, with what each one asks for. The rank is not kept: it is
     worked out from what is mastered and from the forms passed. */
  function ranks() {
    const ids = idsOf(), list = Bank.ranks(ids.length), done = ids.length - Bank.pending(state, ids), forms = Bank.passed(state), at = Bank.rankAt(list, done, forms), next = list[at + 1];
    const asks = (r) => {
      const bank = !r.mastered ? t('where everybody starts', 'donde empieza todo el mundo') : r.mastered === ids.length ? t(`the ${r.mastered} questions mastered`, `las ${r.mastered} preguntas dominadas`) : t(`${r.mastered} questions mastered`, `${r.mastered} preguntas dominadas`);
      return bank + (!r.forms ? '' : r.forms === 1 ? t(' and one exam form passed', ' y una forma de examen aprobada') : t(` and the ${r.forms} exam forms passed`, ` y las ${r.forms} formas de examen aprobadas`));
    };
    const lacks = (n, one, many) => (n > 0 ? [`${n} ${n === 1 ? one : many}`] : []);
    const missing = next && [...lacks(next.mastered - done, t('question to master', 'pregunta por dominar'), t('questions to master', 'preguntas por dominar')), ...lacks(next.forms - forms, t('exam form to pass', 'forma de examen por aprobar'), t('exam forms to pass', 'formas de examen por aprobar'))].join(t(' and ', ' y '));
    const waiting = list.at(-1).forms - Object.keys(FORMS).length;
    return `<section class="about-section pr-way"><h2>${t('The way of the big picture', 'El camino del panorama')}</h2><p>${t('Your rank is where a program would be on its way to run:', 'Tu rango es dónde estaría un programa en su camino a ejecutarse:')} <strong>${e(L(list[at].name))}</strong>. ${next ? t(`To the next one, ${missing}.`, `Para el siguiente, ${missing}.`) : t('It is the last one.', 'Es el último.')}</p><ol class="pr-ranks">${list.map((r, i) => `<li class="${i < at ? 'past' : i === at ? 'here' : ''}"${i === at ? ' aria-current="step"' : ''}><b aria-hidden="true">${i < at ? '✓' : i + 1}</b><span><strong>${e(L(r.name))}</strong><small>${asks(r)}</small></span></li>`).join('')}</ol><p class="pr-note">${t('If you fail a question that was mastered it stops counting, and the rank can go down. A form counts from the first time it is passed.', 'Si fallás una pregunta que estaba dominada deja de contar, y el rango puede bajar. Una forma cuenta desde la primera vez que se aprueba.')}${waiting > 0 ? ' ' + (waiting === 1 ? t('One of the exam forms is not published yet.', 'Una de las formas de examen todavía no está publicada.') : t('The exam forms are not published yet.', 'Las formas de examen todavía no están publicadas.')) : ''}</p></section>`;
  }
  const beaten = (u) => state.boss[u]?.won;
  function crumbs(here) {
    return `<nav class="pr-crumbs" aria-label="${t('Where you are', 'Dónde estás')}"><a href="${home()}">${t('The exam layer', 'La capa de examen')}</a> / ${unit === null ? `<span>${here}</span>` : here ? `<a href="${page(unit)}">${e(L(course.units[unit]))}</a> / <span>${here}</span>` : `<span>${e(L(course.units[unit]))}</span>`}</nav>`;
  }
  function unitView() {
    const list = entries(unit), ids = idsOf(unit), traps = list.reduce((n, x) => n + x.traps.length, 0), cards = list.reduce((n, x) => n + x.cards, 0);
    const open = state.round && !state.round.done && state.round.unit === unit ? state.round : null;
    return `<main class="about pr" id="main"><div class="about-inner">${crumbs()}<h1>${e(L(course.units[unit]))}</h1><div class="pr-total">${exitCode(ids)}<span>${state.xp} XP</span>${beaten(unit) ? `<span class="pr-won">✓ ${t('Release done', 'Release hecho')}</span>` : ''}</div>${bar(ids, true)}${open ? `<p class="pr-open">${t('You left a round half way.', 'Dejaste una ronda por la mitad.')} <a class="btn primary" href="${page(unit, open.lesson ? { view: open.mode, lesson: open.lesson } : { view: open.mode })}">${t('Go on with it', 'Seguila')} →</a></p>` : ''}<div class="pr-doors">${door(page(unit, { view: 'round', new: 1 }), `▶ ${t('Round of the unit', 'Ronda de la unidad')}`, t(`Incremental compilation: ${Bank.ROUND} questions of its lessons, mixed.`, `Compilación incremental: ${Bank.ROUND} preguntas de sus lecciones, mezcladas.`), true)}${door(page(unit, { view: 'boss', new: 1 }), `◆ ${t('The boss: module release', 'El jefe: release del módulo')}`, t(`${Bank.BOSS.size} questions, ${Bank.BOSS.lives} catch. It is beaten with ${Bank.BOSS.win}.`, `${Bank.BOSS.size} preguntas, ${Bank.BOSS.lives} catch. Se vence con ${Bank.BOSS.win}.`))}${door(page(unit, { view: 'traps' }), `${traps} ${t('traps', 'trampas')}`, t('Each one with its name, its rule and its drawing.', 'Cada una con su nombre, su regla y su dibujo.'))}${door(page(unit, { view: 'cards' }), `${cards} ${t('review cards', 'fichas de repaso')}`, t('What has to be known by heart.', 'Lo que hay que saber de memoria.'))}</div><section class="about-section"><h2>${t('Lesson by lesson', 'Lección por lección')}</h2>${list.map((x) => `<div class="pr-row"><span class="num">${two(x.n)}</span><span><a href="${kit.link(x.lesson)}">${e(L(x.lesson.title))}</a>${bar(x.questions)}</span><span class="pr-row-go">${exitCode(x.questions)}<a class="btn" href="${page(unit, { view: 'round', lesson: x.slug, new: 1 })}">▶ ${t('Round', 'Ronda')}</a></span></div>`).join('')}<p class="pr-note">${masterNote()}</p></section></div></main>`;
  }

  // ------------------------------------------------------------------ the round, the boss and the two of the whole course
  const MODES = () => ({ round: t('Incremental compilation', 'Compilación incremental'), boss: t('Module release', 'Release del módulo'), nightly: t('Nightly build', 'Build nocturno'), uncaught: t('Uncaught exception', 'Excepción sin capturar') });
  function start(mode) {
    const all = questions(), of = target ? all.filter((q) => q.lesson === target.n) : all;
    const scope = target && mode === 'round' ? target.questions : idsOf(unit), day = Bank.today();
    change((s) => {
      // An uncaught exception has no list: the next question comes when this one is right.
      const own = mode === 'nightly' ? { day } : mode === 'uncaught' ? { seed: `${day}/${++s.uncaught.tries}`, record: s.uncaught.record } : {};
      const list = mode === 'nightly' ? Bank.nightly(all, day) : mode === 'uncaught' ? Bank.mixed(all, own.seed).slice(0, 1) : mode === 'boss' ? Bank.pickBoss(all, Bank.BOSS.size, s.boss[unit]?.tries ?? 0) : Bank.pick(s, of, Bank.ROUND);
      setRun(s, { mode, unit, lesson: mode === 'round' && target ? target.slug : null, ...own, ids: list.map((q) => q.id), answers: [], at: 0, streak: 0, best: 0, xp: 0, mastered: 0, before: Bank.pending(s, scope), done: false });
    });
  }
  /** The question that follows in an uncaught exception, while one is left. */
  const following = (r) => Bank.mixed(questions(), r.seed).find((q) => !r.ids.includes(q.id));
  /** Whether the answer just given is the last one of the run. */
  const over = (r) => (r.mode === 'uncaught' ? !r.answers[r.at].ok || !following(r) : r.at === r.ids.length - 1 || (r.mode === 'boss' && !lives(r)));
  const hits = (r) => r.answers.filter((a) => a.ok).length;
  const mine = (r, mode) => r && r.mode === mode && r.unit === unit && r.lesson === (mode === 'round' && target ? target.slug : null) && r.ids.every(byId);
  function enter(mode) {
    // A round left half way goes on where it was; a finished one gives way to a new one. There is one
    // nightly build a day: finished, it stays until the next day.
    const r = run();
    if (!mine(r, mode) || (mode === 'nightly' ? r.day !== Bank.today() : r.done && query.has('new'))) start(mode);
    if (query.has('new')) {
      query.delete('new');
      kit.address(query);
    }
  }
  const lives = (r) => Bank.BOSS.lives - r.answers.filter((a) => !a.ok).length;
  function strip(r) {
    const cell = (_, i) => {
      const a = r.answers[i], now = i === r.at && !r.done;
      return `<i class="${a ? (a.ok ? 'ok' : 'no') : ''}${now ? ' now' : ''}">${a ? (a.ok ? '✓' : '✗') : i + 1}</i>`;
    };
    const right = r.answers.filter((a) => a.ok).length;
    return `<div class="pr-strip" role="img" aria-label="${t(`Question ${Math.min(r.at + 1, r.ids.length)} of ${r.ids.length}, ${right} right`, `Pregunta ${Math.min(r.at + 1, r.ids.length)} de ${r.ids.length}, ${right} bien`)}">${r.ids.map(cell).join('')}</div>`;
  }
  const catches = (r) => `<span class="pr-catches" role="img" aria-label="${t(`${lives(r)} catch left`, `Quedan ${lives(r)} catch`)}">${Array.from({ length: Bank.BOSS.lives }, (_, i) => `<code class="${i < lives(r) ? '' : 'spent'}">catch</code>`).join('')}</span>`;
  // The words of a question: in English while the reader asks for it, whatever the course is read in.
  const inEnglish = () => kit.lang() === 'es' && state.english;
  const W = (x) => (inEnglish() ? x.en : L(x));
  // The glossary marks the words of the language of the page.
  const rich = (x) => (inEnglish() ? e(x.en) : gloss(L(x)));
  const say = (en, es) => (inEnglish() ? en : t(en, es));
  const code = (fragment) => `<pre class="quiz-code"><code>${window.JAVA_FRAGMENTS[fragment].code.replace(/\n$/, '').split('\n').map((line) => (line.startsWith('$ ') ? `<span class="cmd">${e(line)}</span>` : `<span class="ln">${e(line)}</span>\n`)).join('').trimEnd()}</code></pre>`;
  const shown = (q) => window.JAVA_FRAGMENTS[q.fragment];
  const letter = (i) => String.fromCharCode(65 + i);
  // An option that is the same in both languages is code when it, or another one of its question, looks like code: they all look alike.
  const same = (o) => o.text.en === o.text.es, inCode = (q, o) => same(o) && q.options.some((x) => same(x) && /[;=]/.test(x.text.en));
  function option(q, o, i, a, chosen = picked) {
    const on = (a ? a.picked : chosen).includes(i), right = q.right.includes(i);
    const open = a && (on || right || others);
    const mark = !a ? (on ? '●' : letter(i)) : right ? '✓' : on ? '✗' : letter(i);
    const text = `<span class="letter" aria-hidden="true">${mark}</span><span class="${inCode(q, o) ? 'pr-code' : ''}">${e(W(o.text))}</span>`;
    if (!a) return `<button class="answer${on ? ' chosen' : ''}" data-pick="${i}" role="${q.kind === 'several' ? 'checkbox' : 'radio'}" aria-checked="${on}">${text}</button>`;
    const verdict = right ? (on ? t('Right.', 'Bien.') : t('This one was right.', 'Esta era correcta.')) : on ? t('Not this one.', 'Esta no.') : '';
    return `<div class="answer done${right ? ' selected' : on ? ' incorrect' : ''}">${text}${open ? `<p>${verdict ? `<strong>${verdict}</strong> ` : ''}${rich(o.feedback)}${o.is.cites ? ` ${source(o.is.cites, q)}` : ''}</p>` : ''}</div>`;
  }
  function modelPanel(q) {
    const variants = q.options.map((o, i) => [o.is.ran, i]).filter(([k]) => k);
    // It opens on the option that was right: the code of the question has just been read.
    if (variant === null) variant = variants.length ? variants.find(([, i]) => q.right.includes(i))[0] : '';
    const tabs = variants.length ? `<div class="pr-variants" role="group" aria-label="${t('The code of each option', 'El código de cada opción')}">${(shown(q) ? [['', -1], ...variants] : variants).map(([k, i]) => `<button class="btn${variant === k ? ' active' : ''}" data-variant="${k}" aria-pressed="${variant === k}">${i < 0 ? t('The code', 'El código') : letter(i)}</button>`).join('')}</div>` : '';
    return `<section class="pr-model" aria-label="${t('The question, step by step', 'La pregunta, paso a paso')}">${tabs}<div class="diagram" id="pr-diagram"></div><div class="diagram-tools" id="pr-tools"></div><p id="pr-caption" aria-live="polite"></p></section>`;
  }
  const english = () => (kit.lang() === 'es' ? `<button class="btn pr-en" data-english aria-pressed="${state.english}">${state.english ? 'Ver en español' : 'Ver en inglés'}</button>` : '');
  function round(mode) {
    const r = run();
    if (r.done) return ending(r);
    const q = byId(r.ids[r.at]), a = r.answers[r.at], trap = trapOf(q);
    const title = MODES()[mode], what = mode === 'nightly' ? r.day : mode === 'uncaught' ? '' : r.lesson ? `${two(target.n)} ${e(L(target.lesson.title))}` : e(L(course.units[unit]));
    const so = mode === 'uncaught' ? `<span class="pr-run"><b>${hits(r)}</b> ${t('right', 'bien')}${state.uncaught.record ? ` · ${t('record', 'récord')} ${state.uncaught.record}` : ''}</span>` : strip(r);
    const status = `<div class="pr-status">${so}<span class="pr-counts">${mode === 'boss' ? catches(r) : ''}${r.streak > 1 ? `<span class="pr-streak">${r.streak} ${t('in a row', 'seguidas')}</span>` : ''}<span>${r.xp} XP</span></span></div>`;
    const stance = `<ol class="pr-stance"><li>${t('Does it compile? Be the compiler: read every type, before anything runs.', '¿Compila? Sé el compilador: leé cada tipo, antes de que algo corra.')}</li><li>${t('Does it throw? Be the machine: follow the arrows, line by line.', '¿Tira una excepción? Sé la máquina: seguí las flechas, línea por línea.')}</li><li>${t('What does it print?', '¿Qué imprime?')}</li></ol>`;
    const missed = a && q.options.some((o, i) => !a.picked.includes(i) && !q.right.includes(i));
    const rule = a ? `<div class="pr-trap"><span class="eyebrow">${t('THE TRAP', 'LA TRAMPA')}</span><p><strong>${e(W(trap.name))}.</strong> ${rich(trap.rule)}</p><p class="pr-links"><a href="${page(unitOf(q), { view: 'traps', trap: trap.id })}" target="_blank">${t('See its smallest example', 'Ver su ejemplo mínimo')}</a>${q.source.map((k) => source(k)).join('')}</p></div>` : '';
    const need = q.right.length, ready = picked.length === need;
    const act = !a
      ? `<span class="pr-hint">${need > 1 ? t(`${picked.length} of ${need} chosen`, `${picked.length} de ${need} elegidas`) : ''}</span><button class="btn primary" data-check ${ready ? '' : 'disabled'}>${t('Check', 'Comprobar')} <kbd>Enter</kbd></button>`
      : `<span class="pr-verdict ${a.ok ? 'ok' : 'no'}" aria-live="polite">${a.ok ? `✓ ${t('Right', 'Bien')} <b>+${a.xp} XP</b>${gained?.mastered ? ` · ${t('mastered', 'dominada')}` : ''}` : mode === 'boss' ? (lives(r) ? `✗ ${t('A catch took it', 'La tomó un catch')}` : `✗ ${t('No catch left', 'No queda ningún catch')}`) : mode === 'uncaught' ? `✗ ${t('Nothing caught it', 'Nadie la capturó')}` : `✗ ${t('It comes back in your next round', 'Vuelve en tu próxima ronda')}`}</span><button class="btn primary" data-next>${over(r) ? t('See how it ended', 'Mirá cómo terminó') : t('Next', 'Siguiente')} → <kbd>Enter</kbd></button>`;
    return `<main class="about pr pr-play${a ? ' answered' : ''}" id="main"><div class="pr-top">${crumbs(what ? `${title}: ${what}` : title)}${status}</div><div class="pr-question"><h1 class="quiz-question" ${inEnglish() ? 'lang="en"' : ''}>${e(W(q.stem))}</h1>${english()}</div><div class="pr-grid"><div class="pr-left">${shown(q) ? code(q.fragment) : ''}${a ? '' : stance}</div><div class="pr-options" ${a ? '' : `role="${q.kind === 'several' ? 'group' : 'radiogroup'}"`} aria-label="${t('Options', 'Opciones')}" ${inEnglish() ? 'lang="en"' : ''}>${q.options.map((o, i) => option(q, o, i, a)).join('')}${missed && !others ? `<button class="btn" data-others>${t('Why not the others', 'Por qué no las otras')}</button>` : ''}${rule}</div>${a ? modelPanel(q) : ''}</div><div class="pr-act">${act}</div></main>`;
  }
  function check() {
    const r = run(), q = byId(r.ids[r.at]);
    if (r.answers[r.at] || picked.length !== q.right.length) return;
    const ok = picked.every((i) => q.right.includes(i));
    change((s) => {
      r.streak = ok ? r.streak + 1 : 0;
      r.best = Math.max(r.best, r.streak);
      gained = Bank.answered(s, q.id, ok, r.streak);
      r.xp += gained.xp;
      r.mastered += gained.mastered ? 1 : 0;
      r.answers[r.at] = { picked: [...picked].sort(), ok, xp: gained.xp };
      // The day counts with its last answer, and the record with each right one: closing loses neither.
      if (r.mode === 'nightly' && r.answers.length === r.ids.length) Bank.built(s, r.day);
      if (r.mode === 'uncaught') s.uncaught.record = Math.max(s.uncaught.record, hits(r));
    });
    draw('[data-next]');
  }
  function next() {
    const r = run();
    change((s) => {
      if (over(r)) {
        r.done = true;
        if (r.mode === 'boss') s.boss[unit] = { tries: (s.boss[unit]?.tries ?? 0) + 1, won: hits(r) >= Bank.BOSS.win || !!s.boss[unit]?.won };
      } else {
        if (r.mode === 'uncaught') r.ids.push(following(r).id);
        r.at++;
      }
    });
    picked = [];
    others = false;
    variant = null;
    gained = null;
    draw('h1', true);
  }
  function ending(r) {
    const right = hits(r), scope = r.lesson ? target.questions : idsOf(unit), after = Bank.pending(state, scope);
    const won = right >= Bank.BOSS.win, boss = r.mode === 'boss', failed = r.answers.filter((a) => !a.ok).length;
    const wait = r.ids.filter((id) => state.q[id]?.n === 1).length;
    const nightly = r.mode === 'nightly', uncaught = r.mode === 'uncaught', best = uncaught && right > r.record, days = Bank.nights(state);
    // The midnight may have passed with the nightly build open: it counts for its day, and there is another.
    const late = nightly && r.day !== Bank.today();
    const title = uncaught
      ? !failed ? t('The whole bank, and no exception.', 'Todo el banco, y ninguna excepción.') : best ? t(`${right} before the exception: a new record.`, `${right} antes de la excepción: récord nuevo.`) : t(`${right} before the exception.`, `${right} antes de la excepción.`)
      : boss ? (won ? t('Released.', 'Publicado.') : t('Uncaught exception.', 'Excepción sin capturar.')) : !after ? 'exit code 0.' : !failed ? t('Clean build.', 'Compiló limpio.') : t(`${right} of ${r.ids.length}. The rest has a name.`, `${right} de ${r.ids.length}. Lo demás tiene nombre.`);
    const lead = uncaught
      ? (best || !state.uncaught.record ? '' : t(`Your record is ${state.uncaught.record}. `, `Tu récord es ${state.uncaught.record}. `)) + (failed ? t('The question that ended it comes first in the next round of its unit.', 'La pregunta que la terminó va primero en la próxima ronda de su unidad.') : '')
      : nightly
        ? (days ? t(`A streak of ${daysText(days)}. `, `Una racha de ${daysText(days)}. `) : '') + (late ? t(`This was the one of ${r.day}: today's is there already.`, `Este era el del ${r.day}: el de hoy ya está.`) : t('Tomorrow there is another one, with other questions.', 'Mañana hay otro, con otras preguntas.'))
      : boss
      ? won
        ? t('The unit holds. Its questions go on living in the rounds, until the exit code says 0.', 'La unidad aguanta. Sus preguntas siguen viviendo en las rondas, hasta que el exit code diga 0.')
        : t('Three mistakes and no catch left. The ones you failed come first in your next round: do it and come back.', 'Tres errores y ningún catch. Las que fallaste van primero en tu próxima ronda: hacela y volvé.')
      : !after
        ? t('Nothing is left to master here. A question that you fail later, in any round, comes back.', 'Acá no queda nada por dominar. Una pregunta que falles más adelante, en cualquier ronda, vuelve.')
      : !failed
        ? t('Every distinction, named. Come back another day: the second right answer is the one that masters a question.', 'Todas las distinciones, nombradas. Volvé otro día: el segundo acierto es el que domina una pregunta.')
        : t('A mistake here is worth more than a right answer: it tells you which rule to look at.', 'Un error acá vale más que un acierto: te dice qué regla mirar.');
    // Of a long run, its last ones.
    const from = uncaught ? Math.max(0, r.ids.length - 8) : 0;
    const log = r.ids.slice(from).map((id, k) => {
      const i = from + k;
      const a = r.answers[i], trap = trapOf(byId(id));
      return `<div class="${a ? (a.ok ? 'ok' : 'no') : 'skip'}"><b>${a ? (a.ok ? 'PASS' : uncaught ? 'THROW' : 'FAIL') : 'SKIP'}</b><span>${e(L(trap.name))}</span></div>`;
    }).join('');
    const see = [...new Map(r.answers.flatMap((a, i) => (a.ok ? [] : [[byId(r.ids[i]).trap, byId(r.ids[i])]]))).values()];
    const again = r.lesson ? { view: 'round', lesson: r.lesson, new: 1 } : { view: r.mode, new: 1 };
    const command = nightly ? `build --nightly ${r.day}` : uncaught ? 'run --every-module' : `${boss ? 'release' : 'build --incremental'} ${r.lesson ? two(target.n) + ' ' + target.slug : 'unit-' + unit}`;
    const own = nightly ? [[days, t('streak, in days', 'racha, en días')], [state.nightly.best, t('longest streak', 'racha más larga')]] : uncaught ? [[state.uncaught.record, t('record', 'récord')]] : [[r.best, t('best streak', 'mejor racha')]];
    const tiles = [[`+${r.xp}`, 'XP'], ...own, [uncaught ? right : `${right} / ${r.ids.length}`, t('right', 'bien')], [wait, t('one day away from mastered', 'a un día de dominarse')]];
    const go = late
      ? `<a class="btn primary" href="${everywhere('nightly')}">☾ ${t("Today's", 'El de hoy')}</a>`
      : nightly
      ? `<a class="btn primary" href="${everywhere('uncaught')}">✗ ${MODES().uncaught}</a>`
      : `<a class="btn primary" href="${uncaught ? everywhere('uncaught') : page(unit, again)}">▶ ${uncaught ? t('Run it again', 'Corré otra vez') : boss ? t('Face it again', 'Enfrentalo otra vez') : t('Another round', 'Otra ronda')}</a>`;
    const back = whole ? `<a class="btn" href="${home()}">${t('The exam layer', 'La capa de examen')}</a>` : `<a class="btn" href="${page(unit)}">${t('Back to the unit', 'Volvé a la unidad')}</a>`;
    const upcoming = r.lesson ? entries(unit).find((x) => x.n === target.n + 1) : null;
    return `<main class="about pr" id="main"><div class="about-inner">${crumbs(MODES()[r.mode])}<h1>${title}</h1><p class="about-lead">${lead}</p><div class="pr-log" role="group" aria-label="${t('The round, question by question', 'La ronda, pregunta por pregunta')}"><p>$ ${command}</p>${from ? `<p>${t(`${from} right before these`, `${from} bien antes de estas`)}</p>` : ''}${log}<p>${right} ${right === 1 ? t('passed', 'pasó') : t('passed', 'pasaron')}, ${failed} ${failed === 1 ? t('failed', 'falló') : t('failed', 'fallaron')}</p><p>exit code ${after}${after < r.before ? ` (${t('it was', 'era')} ${r.before})` : ''}</p></div><div class="pr-score">${tiles.map(([n, name]) => `<div><b>${n}</b><span>${name}</span></div>`).join('')}</div>${see.length ? `<section class="about-section"><h2>${t('What to look at now', 'Qué mirar ahora')}</h2>${see.map((q) => `<div class="pr-row"><span class="num">✗</span><span><a href="${page(unitOf(q), { view: 'traps', trap: q.trap })}">${e(L(trapOf(q).name))}</a><small>${e(L(trapOf(q).rule))}</small></span><span class="pr-row-go"><a class="btn" href="${kit.link(course.lessons[q.lesson])}">${t('Lesson', 'Lección')} ${two(q.lesson)}</a></span></div>`).join('')}</section>` : ''}<div class="home-actions">${go}${upcoming ? `<a class="btn" href="${page(unit, { view: 'round', lesson: upcoming.slug, new: 1 })}">${t('Round of lesson', 'Ronda de la lección')} ${two(upcoming.n)} →</a>` : ''}${back}</div></div></main>`;
  }

  // ------------------------------------------------------------------ the catalog of traps
  function trapsView() {
    const all = entries(unit).filter((x) => !target || x.n === target.n), one = query.get('trap');
    const list = entries(unit).flatMap((x) => Bank.lessons[x.n].traps), at = list.findIndex((x) => x.id === one), trap = list[at];
    if (trap) {
      const near = (x, text) => (x ? `<a class="btn" href="${page(unit, { view: 'traps', trap: x.id })}">${text}</a>` : '');
      const ids = questions().filter((q) => q.trap === trap.id).map((q) => q.id);
      return `<main class="about pr" id="main"><div class="about-inner pr-wide">${crumbs(`<a href="${page(unit, { view: 'traps' })}">${t('Traps', 'Trampas')}</a>`)}<span class="eyebrow">${t('TRAP', 'TRAMPA')} ${at + 1} / ${list.length} · ${t('LESSON', 'LECCIÓN')} ${two(trap.lesson)}</span><h1>${e(L(trap.name))}</h1><div class="pr-trap-grid"><section class="pr-model"><div class="diagram" id="pr-diagram"></div><div class="diagram-tools" id="pr-tools"></div><p id="pr-caption" aria-live="polite"></p></section><section><div class="principle"><span class="eyebrow">${t('THE RULE', 'LA REGLA')}</span>${gloss(L(trap.rule))}</div><p class="pr-links">${source(trap.source)}</p><p><strong>${t('Where it shows.', 'Dónde se ve.')}</strong> ${gloss(L(trap.see))}</p><p>${ids.length === 1 ? t('One question of the bank sets this trap.', 'Una pregunta del banco pone esta trampa.') : t(`${ids.length} questions of the bank set this trap.`, `${ids.length} preguntas del banco ponen esta trampa.`)}</p>${bar(ids)}<div class="home-actions"><a class="btn" href="${kit.link(course.lessons[trap.lesson])}">${t('Its lesson', 'Su lección')} ${two(trap.lesson)}</a>${near(list[at - 1], '← ' + t('Previous', 'Anterior'))}${near(list[at + 1], t('Next trap', 'Otra trampa') + ' →')}</div></section></div></div></main>`;
    }
    return `<main class="about pr" id="main"><div class="about-inner">${crumbs(t('Traps', 'Trampas'))}<h1>${t('The catalog of traps', 'El catálogo de trampas')}</h1><p class="about-lead">${t('A trap is a place where the code invites you to read something else. Each one has a name, so that you can say it when you see it.', 'Una trampa es un lugar donde el código te invita a leer otra cosa. Cada una tiene un nombre, para que puedas decirlo cuando la veas.')}</p>${all.map((x) => `<section class="about-section"><h2>${two(x.n)} ${e(L(x.lesson.title))}</h2>${Bank.lessons[x.n].traps.map((tr) => `<a class="pr-row" href="${page(unit, { view: 'traps', trap: tr.id })}"><span class="num">!</span><span><strong>${e(L(tr.name))}</strong><small>${e(L(tr.rule))}</small></span><span class="unit-arrow" aria-hidden="true">↗</span></a>`).join('')}</section>`).join('')}</div></main>`;
  }

  // ------------------------------------------------------------------ the review cards
  function cardsView() {
    const deck = entries(unit).filter((x) => !target || x.n === target.n).flatMap((x) => Bank.lessons[x.n].cards);
    if (!card) card = { left: deck.map((c) => c.id), open: false, total: deck.length };
    const c = deck.find((x) => x.id === card.left[0]);
    const cell = (x) => e(typeof x === 'string' ? x : L(x));
    const known = card.total - card.left.length;
    const body = c
      ? `<div class="pr-card${card.open ? ' open' : ''}"><span class="eyebrow">${t('LESSON', 'LECCIÓN')} ${two(c.lesson)} · ${e(L(course.lessons[c.lesson].title))}</span><h2>${e(L(c.front))}</h2>${card.open ? `${c.rows ? `<dl${c.rows.length > 5 ? ' class="long"' : ''}>${c.rows.map(([a, b]) => `<div><dt>${cell(a)}</dt><dd>${cell(b)}</dd></div>`).join('')}</dl>` : ''}<p>${gloss(L(c.back))}</p><p class="pr-links">${source(c.source)}</p>` : `<p class="pr-hint">${t('Say it out loud before you turn it.', 'Decilo en voz alta antes de darla vuelta.')}</p>`}</div><div class="pr-act">${card.open ? `<button class="btn" data-card="again">${t('Not yet', 'Todavía no')} <kbd>1</kbd></button><button class="btn primary" data-card="known">${t('I knew it', 'La sabía')} <kbd>2</kbd></button>` : `<button class="btn primary" data-card="turn">${t('Turn it', 'Dala vuelta')} <kbd>Enter</kbd></button>`}</div>`
      : `<p class="about-lead">${t(`All ${card.total} cards came out as known. Do them again tomorrow: what is remembered after a night stays.`, `Las ${card.total} fichas salieron como sabidas. Hacelas otra vez mañana: lo que se recuerda después de una noche queda.`)}</p><div class="home-actions"><button class="btn primary" data-card="restart">${t('Again', 'Otra vez')}</button><a class="btn" href="${page(unit)}">${t('Back to the unit', 'Volvé a la unidad')}</a></div>`;
    return `<main class="about pr pr-cards" id="main"><div class="about-inner">${crumbs(t('Review cards', 'Fichas de repaso'))}<div class="pr-total"><h1>${c ? t('By heart', 'De memoria') : t('All known.', 'Todas sabidas.')}</h1><span>${known} / ${card.total}</span></div><p class="pr-note">${t('You mark each card: it stays in this browser.', 'Cada ficha la marcás vos: queda en este navegador.')}</p>${body}</div></main>`;
  }
  function turnCard(what) {
    if (what === 'turn') card.open = true;
    else if (what === 'restart') card = null;
    else {
      const id = card.left.shift();
      card.open = false;
      if (what === 'again') card.left.push(id);
      change((s) => {
        if (what === 'known') s.cards[id] = Bank.today();
        else delete s.cards[id];
      });
    }
    draw('.pr-act .primary');
  }

  // ------------------------------------------------------------------ what a lesson shows
  /* Lesson 00 presents the catalog and how the code of a question is read; a lesson with its part
     of the bank names its traps and opens its round. Nothing for the others. */
  const READS = () => [
    t('If the code shows no package and no import, that is not the error. Take them as being there.', 'Si el código no muestra package ni import, ese no es el error. Dalos por puestos.'),
    t('If nobody says in which file or folder a class is, it is where it has to be.', 'Si nadie dice en qué archivo o carpeta está una clase, está donde tiene que estar.'),
    t('A line cut by the width of the page is still one line.', 'Una línea cortada por el ancho de la página sigue siendo una línea.'),
    t('A piece of code without its class or its main belongs to a program that has them.', 'Un pedazo de código sin su clase o sin su main es de un programa que los tiene.'),
    t('A comment that says what goes in a place stands for that code.', 'Un comentario que dice qué va en un lugar está por ese código.'),
  ];
  const forLesson = (l) => (l.id === 0 && units().length > 0) || !!INDEX.lessons[l.id];
  function lessonView(l) {
    const x = INDEX.lessons[l.id] && entries().find((y) => y.n === l.id);
    if (!x) {
      const X = window.JAVA_EXAM;
      return `<section class="source-card"><span class="eyebrow">${t('AFTER EACH LESSON', 'DESPUÉS DE CADA LECCIÓN')}</span><h2>${t('Every trap has a name.', 'Cada trampa tiene un nombre.')}</h2><p>${t('A trap is a place where the code invites you to read something else: a field that looks empty, a copy that seems to link. The catalog keeps each one with its name, the official rule that explains it, its smallest example, which was run, and the step of the drawing where it shows. Each lesson names its own.', 'Una trampa es un lugar donde el código te invita a leer otra cosa: un campo que parece vacío, una copia que parece unir. El catálogo guarda cada una con su nombre, la regla oficial que la explica, su ejemplo mínimo, que se ejecutó, y el paso del dibujo donde se ve. Cada lección nombra las suyas.')}</p>${units().map((u) => `<a href="${page(u, { view: 'traps' })}">${t('The catalog of unit', 'El catálogo de la unidad')} ${u}, ${e(L(course.units[u]))}: ${entries(u).reduce((n, y) => n + y.traps.length, 0)} ${t('traps', 'trampas')} →</a>`).join('<br>')}</section><section class="source-card"><span class="eyebrow">${t('BEFORE THE FIRST QUESTION', 'ANTES DE LA PRIMERA PREGUNTA')}</span><h2>${t('How the code of a question is read.', 'Cómo se lee el código de una pregunta.')}</h2><p>${t('Oracle asks to assume five things, unless a question says otherwise. Under each one, how this course reads it. They tell you where not to look for the error.', 'Oracle pide suponer cinco cosas, salvo que una pregunta diga otra. Debajo de cada una, cómo la lee este curso. Te dicen dónde no buscar el error.')}</p><ol class="pr-assume">${X.assumptions.map((a, i) => `<li><strong lang="en">${e(a)}</strong><span>${READS()[i]}</span></li>`).join('')}</ol><a href="${X.source}" target="_blank" rel="noopener noreferrer">${e(X.name)} (${e(X.code)}) ↗</a></section><section class="source-card"><h2>${t('Where it is trained.', 'Dónde se entrena.')}</h2><p>${t(`The exam layer has rounds, a boss for each unit, ${Bank.NIGHT} questions a day, a run that ends at the first mistake, six ranks and one number to bring down: the exit code.`, `La capa de examen tiene rondas, un jefe por unidad, ${Bank.NIGHT} preguntas por día, una corrida que termina en el primer error, seis rangos y un número para bajar: el exit code.`)}${Object.keys(FORMS).length ? ' ' + t('And whole exams, with as many questions and minutes as the real one.', 'Y exámenes enteros, con la cantidad de preguntas y los minutos del real.') : ''}</p><a class="btn primary" href="${home()}">${t('See the exam layer', 'Mirá la capa de examen')} →</a></section>`;
    }
    const u = l.unit;
    return `<section class="source-card"><span class="eyebrow">${t('INCREMENTAL COMPILATION', 'COMPILACIÓN INCREMENTAL')}</span><h2>${t('The round of this lesson.', 'La ronda de esta lección.')}</h2><div class="pr-total">${exitCode(x.questions)}<span>${x.questions.length} ${t('questions', 'preguntas')}</span></div>${bar(x.questions, true)}<p>${masterNote()}</p><div class="home-actions"><a class="btn primary" href="${page(u, { view: 'round', lesson: x.slug, new: 1 })}">▶ ${t('Start the round', 'Empezá la ronda')}</a><a class="btn" href="${page(u, { view: 'cards', lesson: x.slug })}">${x.cards} ${t('review cards', 'fichas de repaso')}</a><a class="btn" href="${page(u)}">${t('The whole unit', 'Toda la unidad')}</a></div></section><section class="source-card"><span class="eyebrow">${t('ITS TRAPS', 'SUS TRAMPAS')}</span><h2>${t('What this lesson has to teach you to see.', 'Lo que esta lección te tiene que enseñar a ver.')}</h2>${x.traps.map((tr) => `<a class="pr-row" href="${page(u, { view: 'traps', trap: tr.id })}"><span class="num">!</span><span><strong>${e(L(tr.name))}</strong></span><span class="unit-arrow" aria-hidden="true">↗</span></a>`).join('')}</section>`;
  }

  // ------------------------------------------------------------------ the page
  const TITLES = () => ({ ...MODES(), traps: t('Traps', 'Trampas'), cards: t('Review cards', 'Fichas de repaso') });
  if (playing()) enter(view);
  // The page of an exam form, with how a question is shown.
  const room = form && window.JavaExamRoom.open(kit, form, { state: () => state, change, refresh: () => (state = Bank.load()), draw, params, home, crumbs, option, code, shown, W, inEnglish, english, modelPanel, source, two, letter, unitPage: page, unitOf, formPage, formName, others: () => others, trapName: (q) => INDEX.lessons[q.lesson]?.traps.find((x) => x.id === q.trap)?.name });
  function screen() {
    if (room) return room.screen();
    if (playing()) return round(view);
    if (unit === null) return entrance();
    if (view === 'traps') return trapsView();
    if (view === 'cards') return cardsView();
    return unitView();
  }
  const title = () => (room ? formName(form) : whole ? TITLES()[view] : unit === null ? t('The exam layer', 'La capa de examen') : `${TITLES()[view] ? TITLES()[view] + ' · ' : ''}${L(course.units[unit])}`);
  // The page is drawn again: the scroll stays, and the focus goes where the reader goes on.
  function draw(focus, top = false) {
    const scroller = document.querySelector('.pr'), at = scroller?.scrollTop ?? 0, y = window.scrollY;
    kit.render();
    const now = document.querySelector('.pr');
    if (now) now.scrollTop = top ? 0 : at;
    window.scrollTo(0, top ? 0 : y);
    const el = focus && document.querySelector(focus);
    if (el?.tagName === 'H1') el.tabIndex = -1;
    el?.focus({ preventScroll: true });
    // An option chosen with its letter may be under the bar of the buttons, or out of the window.
    if (!top) el?.scrollIntoView({ block: 'nearest' });
  }
  /* A script of assets/traces, with the recordings of a lesson. The page of a unit has its own; the ones
     of the whole course and of an exam form are brought when a question needs them, also from a file. */
  const asked = new Map();
  function bring(file) {
    if (!asked.has(file))
      asked.set(file, new Promise((ready) => {
        const el = document.createElement('script');
        el.src = `${kit.prefix}assets/${file}`;
        el.onload = el.onerror = ready;
        document.head.append(el);
      }));
    return asked.get(file);
  }
  const recordingOf = (q) => (q.form ? window.JavaForms.recording(q) : `traces/bank-${two(q.lesson)}.js`);
  const onScreen = () => (room ? room.seen() : byId(run().ids[run().at]));
  /* The drawing of the question or of the trap on screen, open at the step where it shows. */
  function mount() {
    const area = document.querySelector('#pr-diagram');
    // While a question is read, its recording is on its way.
    if (!area && whole && !run().done) bring(recordingOf(onScreen()));
    if (!area) return;
    let fragment, see, lesson, q = null;
    if (view === 'traps') {
      const trap = entries(unit).flatMap((x) => Bank.lessons[x.n].traps).find((x) => x.id === query.get('trap'));
      ({ fragment, see, lesson } = trap);
    } else {
      q = onScreen();
      lesson = q.lesson;
      fragment = q.fragment + variant;
      see = variant ? q.options.find((o) => o.is.ran === variant).is : q.see;
      // It can name a panel and no step.
      if (see && see.after === undefined && !see.show) see = null;
    }
    const tools = document.querySelector('#pr-tools'), caption = document.querySelector('#pr-caption');
    const here = () => window.JAVA_TRACES?.[fragment];
    if (q && !here()) {
      caption.textContent = t('The drawing is on its way.', 'El dibujo está en camino.');
      bring(recordingOf(q)).then(() => {
        if (!area.isConnected) return;
        if (here()) mount();
        else caption.textContent = t('The drawing did not arrive. Reload the page to ask for it again.', 'El dibujo no llegó. Recargá la página para volver a pedirlo.');
      });
      return;
    }
    const m = kit.modelOf(fragment, course.lessons[lesson].visual, see);
    area.innerHTML = m.svg;
    // The program of an option opens at its end, when it does not say at which step it shows.
    let k = variant && see?.after === undefined ? Math.max(0, m.total - 1) : m.start;
    tools.innerHTML = m.total ? `<button class="btn step-btn" data-pr-step="-1">◀ ${t('Step', 'Paso')}</button><button class="btn primary step-btn" data-pr-step="1">${t('Step', 'Paso')} ▶</button><span class="step-count"></span>` : '';
    const show = () => {
      m.show(area, k);
      if (m.total) {
        tools.querySelector('.step-count').textContent = `${t('step', 'paso')} ${k + 1} / ${m.total}`;
        tools.querySelector('[data-pr-step="-1"]').disabled = k === 0;
        tools.querySelector('[data-pr-step="1"]').disabled = k === m.total - 1;
      }
      caption.textContent = m.caption(k);
    };
    tools.querySelectorAll('[data-pr-step]').forEach((el) => (el.onclick = () => ((k = Math.max(0, Math.min(m.total - 1, k + Number(el.dataset.prStep)))), show())));
    show();
    // On a phone the drawing scrolls inside its frame: a line above it says so, and the keyboard
    // reaches the frame, which has a name. Turning the phone can change it.
    area.insertAdjacentHTML('beforebegin', `<p class="pr-sideways" hidden>${t('The drawing goes on to the right: slide it.', 'El dibujo sigue hacia la derecha: deslizalo.')} <span aria-hidden="true">→</span></p>`);
    const says = area.previousElementSibling, named = { tabindex: 0, role: 'group', 'aria-label': t('The drawing. It scrolls sideways.', 'El dibujo. Se desplaza hacia los costados.') };
    const fit = () => {
      const wide = area.scrollWidth > area.clientWidth;
      says.hidden = !wide;
      for (const [k, v] of Object.entries(named)) wide ? area.setAttribute(k, v) : area.removeAttribute(k);
    };
    fit();
    new ResizeObserver(fit).observe(area);
    m.bind(area);
  }
  function bind() {
    const on = (selector, f) => document.querySelectorAll(selector).forEach((el) => (el.onclick = () => f(el)));
    if (room) room.bind(on);
    else on('[data-pick]', (el) => choose(Number(el.dataset.pick)));
    on('[data-check]', check);
    on('[data-next]', next);
    on('[data-others]', () => ((others = true), draw()));
    on('[data-variant]', (el) => ((variant = el.dataset.variant), draw(`[data-variant="${el.dataset.variant}"]`)));
    on('[data-english]', () => {
      const now = !state.english;
      change((s) => (s.english = now));
      draw('[data-english]');
    });
    on('[data-card]', (el) => turnCard(el.dataset.card));
    mount();
  }
  function choose(i) {
    const r = run(), q = byId(r.ids[r.at]);
    if (!q.options[i] || r.answers[r.at]) return;
    if (q.kind !== 'several') picked = [i];
    else picked = picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i].slice(-q.right.length);
    draw(`[data-pick="${i}"]`);
  }
  /** A key on the page: a letter or a number chooses, Enter checks and goes on. True when it was used. */
  function key(ev) {
    if (room) return room.key(ev);
    if (unit === null && !whole) return false;
    const control = ev.target.closest?.('a, button, summary');
    if (view === 'cards') {
      if (ev.key === 'Enter' && !control && !card.open && card.left.length) return turnCard('turn'), true;
      if (card.open && ['1', '2'].includes(ev.key)) return turnCard(ev.key === '1' ? 'again' : 'known'), true;
      return false;
    }
    if (!playing() || run().done) return false;
    const answered = run().answers[run().at], n = /^[1-9]$/.test(ev.key) ? Number(ev.key) - 1 : /^[a-e]$/i.test(ev.key) ? ev.key.toLowerCase().charCodeAt(0) - 97 : -1;
    if (n >= 0 && !answered) return choose(n), true;
    // On an option already chosen Enter checks it; on any other control it is a click.
    const chosen = control?.dataset.pick !== undefined && picked.includes(Number(control.dataset.pick));
    if (ev.key === 'Enter' && !answered && picked.length && (!control || chosen)) return check(), true;
    if (ev.key === 'Enter' && answered && !control) return next(), true;
    return false;
  }
  return { screen, title, bind, key, forLesson, lessonView, home };
};

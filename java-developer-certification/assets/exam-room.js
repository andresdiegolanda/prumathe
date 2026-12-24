/* The room where a whole exam form is taken (exam-form-a.html, exam-form-b.html): before it starts, the
   exam with its clock, the result, and each question that went wrong. The questions are read from
   assets/forms.js and the numbers from assets/exam.js; what the browser keeps is in assets/bank.js.
   assets/practice.js opens it, gives it how a question is shown, and draws the page.
   score() and needed() touch no page: scripts/check.mjs calls them too. */
window.JavaExamRoom = (() => {
  'use strict';
  const MINUTE = 60000;
  /** How many right answers the exam asks for. */
  const needed = (exam) => Math.ceil((exam.questions * exam.pass) / 100);
  /** A question is answered when it has as many options chosen as it asks for. */
  const answered = (q, chosen = []) => chosen.length === q.right.length;
  /** It is right when they are the right ones, all of them and no other. */
  const right = (q, chosen = []) => answered(q, chosen) && chosen.every((i) => q.right.includes(i));
  /** The score of a sheet: answers has, by the identifier of each question, the options chosen. */
  function score(questions, answers, exam) {
    const sum = (list) => ({ right: list.filter((q) => right(q, answers[q.id])).length, total: list.length });
    const all = sum(questions);
    const topics = exam.topics.map(({ id, title, objectives }) => ({ id, title, ...sum(questions.filter((q) => q.topic === id)), objectives: objectives.map((o) => ({ id: o.id, text: o.text, ...sum(questions.filter((q) => q.counts === o.id)) })) }));
    return { ...all, percent: Math.floor((all.right * 100) / all.total), pass: all.right * 100 >= exam.pass * all.total, blank: questions.filter((q) => !answered(q, answers[q.id])).length, topics, missed: questions.filter((q) => !right(q, answers[q.id])) };
  }

  function open(kit, form, parts) {
    const { t, e, L, course } = kit, exam = window.JAVA_EXAM, Bank = window.JavaBank, Forms = window.JavaForms;
    const query = new URLSearchParams(location.search), list = Forms.questions(form), name = () => parts.formName(form);
    const kept = () => parts.state().exams[form] ?? {}, sitting = () => kept().sitting;
    // Answers and marks go by the identifier of the question: correcting a form does not mix them.
    const chosenOf = (q) => sitting()?.picked[q.id] ?? [];
    const placeOf = () => Math.max(0, list.findIndex((q) => q.id === sitting()?.at));
    let at = placeOf(),
      view = query.get('view') === 'result' ? 'result' : 'before',
      // Whether it is being asked if the exam is handed in, and whether the list of questions is open.
      asking = false,
      listed = window.innerWidth > 760,
      // The time that was left when the clock was last looked at.
      before = Infinity,
      lost = false;

    // What has to be said apart from the page, which is drawn again with each change.
    const voice = document.createElement('div');
    voice.className = 'sr-only';
    voice.setAttribute('role', 'status');
    document.body.append(voice);

    // ---------------------------------------------------------------- what is kept
    const left = () => Math.max(0, Math.min(sitting().end - Date.now(), exam.minutes * MINUTE));
    const address = (o) => {
      query.delete('q');
      kit.address(new URLSearchParams(parts.params(o)));
    };
    function start() {
      const now = Date.now();
      asking = false;
      before = Infinity;
      voice.textContent = '';
      // One that is open in another tab goes on: it is not started over it.
      lost = !parts.change((s) => {
        if (!(s.exams[form]?.sitting?.end > now)) s.exams[form] = { ...s.exams[form], sitting: { start: now, end: now + exam.minutes * MINUTE, at: list[0].id, picked: {}, marked: [] } };
      });
      at = placeOf();
      address({});
      parts.draw('h1', true);
    }
    /* Writes in the exam that is open. With the time over it writes nothing: the exam is handed in as it
       was. And another tab may have handed it in already. */
    function write(f) {
      if (Date.now() < (sitting()?.end ?? 0)) lost = !parts.change((s) => s.exams[form]?.sitting && f(s.exams[form].sitting));
      return !closed();
    }
    /** Hands in the exam whose time is over, and goes to the result when there is no exam open. */
    function closed() {
      if (sitting() && Date.now() >= sitting().end) handIn();
      else if (sitting()) return false;
      toResult();
      return true;
    }
    function handIn() {
      parts.change((s) => {
        const own = s.exams[form], sheet = own?.sitting;
        if (!sheet) return;
        const now = Date.now(), made = score(list, sheet.picked, exam);
        own.last = { picked: sheet.picked, start: sheet.start, closed: Math.min(now, sheet.end), out: now >= sheet.end, right: made.right, total: made.total };
        if (made.pass) own.passed ??= Bank.today();
        own.sitting = null;
      });
    }
    function toResult() {
      asking = false;
      view = kept().last ? 'result' : 'before';
      address(view === 'result' ? { view } : {});
      parts.draw('h1', true);
      if (kept().last?.out) voice.textContent = t('The time is over. The exam was handed in with the answers it had.', 'Se terminó el tiempo. El examen se entregó con las respuestas que tenía.');
    }

    // ---------------------------------------------------------------- the clock
    const two = parts.two;
    const clock = (ms) => {
      const s = Math.ceil(ms / 1000);
      return `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
    };
    // A screen reader hears the clock when little is left, not at every second.
    const SAID = [30, 10, 5, 1], SHORT = 10 * MINUTE;
    function tick() {
      if (!sitting()) return;
      if (Date.now() >= sitting().end) return closed();
      const now = left(), el = document.querySelector('#ex-clock');
      if (el) {
        el.textContent = clock(now);
        el.classList.toggle('short', now <= SHORT);
      }
      const mark = SAID.findLast((m) => before > m * MINUTE && now <= m * MINUTE);
      if (mark && before < Infinity) voice.textContent = mark === 1 ? t('One minute left.', 'Queda un minuto.') : t(`${mark} minutes left.`, `Quedan ${mark} minutos.`);
      before = now;
    }
    setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    // Another tab handed it in, or started it.
    window.addEventListener('storage', (ev) => {
      if (ev.key !== Bank.KEY) return;
      const was = sitting()?.start;
      parts.refresh();
      if (sitting()?.start === was) return;
      if (!sitting()) return toResult();
      at = placeOf();
      asking = false;
      parts.draw('h1', true);
    });

    // ---------------------------------------------------------------- before it starts
    function beforeView() {
      const { last } = kept(), n = exam.questions, pass = needed(exam);
      const rules = [
        t(`${n} questions in ${exam.minutes} minutes. It takes ${exam.pass} % to pass: ${pass} right.`, `${n} preguntas en ${exam.minutes} minutos. Se aprueba con el ${exam.pass} %: ${pass} bien.`),
        t('The clock runs until a fixed time. Closing or reloading the page does not stop it, and your answers are still there when you come back. At zero the exam is handed in by itself.', 'El reloj corre hasta una hora fija. Cerrar o recargar la página no lo frena, y tus respuestas siguen ahí cuando volvés. Al llegar a cero el examen se entrega solo.'),
        t('Nothing says what is right until the end. Until then you can go to any question, change its answer and mark it to review.', 'Nada dice qué está bien hasta el final. Hasta entonces podés ir a cualquier pregunta, cambiar su respuesta y marcarla para revisar.'),
        t('When a question has several right options, it says how many, and it counts only if they are exactly those. A question without its whole answer counts as wrong. The page of the exam does not say how these are scored: this is the rule of this course.', 'Cuando una pregunta tiene varias opciones correctas, dice cuántas, y vale solo si son exactamente esas. Una pregunta sin su respuesta completa cuenta como mal. La página del examen no dice cómo se puntúan: esta es la regla de este curso.'),
      ];
      return `<main class="about pr" id="main"><div class="about-inner">${parts.crumbs(name())}<span class="eyebrow">${t('A WHOLE EXAM', 'UN EXAMEN ENTERO')}</span><h1>${name()}</h1>${last ? `<p class="pr-open">${t(`The last time: ${last.right} of ${last.total} right.`, `La última vez: ${last.right} de ${last.total} bien.`)} <a class="btn" href="${parts.formPage(form, { view: 'result' })}">${t('See that result', 'Ver ese resultado')} →</a></p>` : ''}<ul class="ex-rules">${rules.map((r) => `<li>${r}</li>`).join('')}</ul><div class="home-actions"><button class="btn primary" data-start>▶ ${last ? t('Take it again: the clock starts', 'Rendila otra vez: arranca el reloj') : t('Start: the clock starts', 'Empezá: arranca el reloj')}</button></div><p class="pr-note"><span class="ex-keys">${t('With the keyboard, the letter of an option chooses it, R marks the question, and the arrows go to the next one or the one before.', 'Con el teclado, la letra de una opción la elige, R marca la pregunta, y las flechas van a la siguiente o a la anterior.')} </span>${kit.lang() === 'es' ? 'Cada pregunta tiene un botón que la muestra en inglés. ' : ''}${t('The questions were written for this course: none is from the real exam. They are not in the rounds either.', 'Las preguntas se escribieron para este curso: ninguna es del examen real. Tampoco están en las rondas.')}</p></div></main>`;
    }

    // ---------------------------------------------------------------- the exam
    function counts() {
      const done = list.filter((q) => answered(q, chosenOf(q))).length;
      return { done, blank: list.length - done, marked: list.filter((q) => sitting().marked.includes(q.id)).length };
    }
    const said = ({ done, blank, marked }) => [
      `<span><i class="is-answered"></i>${done} ${done === 1 ? t('answered', 'contestada') : t('answered', 'contestadas')}</span>`,
      `<span><i></i>${blank} ${t('without an answer', 'sin contestar')}</span>`,
      `<span><i class="is-marked"></i>${marked} ${marked === 1 ? t('marked', 'marcada') : t('marked', 'marcadas')}</span>`,
    ].join('');
    const cells = () => list.map((q, i) => {
      const done = answered(q, chosenOf(q)), marked = sitting().marked.includes(q.id);
      const words = [`${t('Question', 'Pregunta')} ${i + 1}`, done ? t('answered', 'contestada') : t('without an answer', 'sin contestar'), marked ? t('marked to review', 'marcada para revisar') : ''].filter(Boolean).join(', ');
      return `<button class="ex-cell${done ? ' is-answered' : ''}${marked ? ' is-marked' : ''}" data-go="${i}" aria-label="${words}"${i === at ? ' aria-current="true"' : ''} tabindex="${i === at ? 0 : -1}">${i + 1}</button>`;
    }).join('');
    function askPanel({ blank, marked }) {
      const says = [
        !blank ? t('Every question has its answer.', 'Todas las preguntas tienen su respuesta.') : blank === 1 ? t('One question has no answer, and it counts as wrong.', 'Una pregunta quedó sin contestar, y cuenta como mal.') : t(`${blank} questions have no answer, and they count as wrong.`, `${blank} preguntas quedaron sin contestar, y cuentan como mal.`),
        !marked ? '' : marked === 1 ? t('One is marked to review.', 'Una está marcada para revisar.') : t(`${marked} are marked to review.`, `${marked} están marcadas para revisar.`),
        t('Once handed in, no answer can be changed.', 'Una vez entregado, ninguna respuesta se puede cambiar.'),
      ].filter(Boolean).join(' ');
      return `<p class="ex-ask" id="ex-ask"><strong>${t('Hand in the exam?', '¿Entregás el examen?')}</strong> ${says}</p><button class="btn" data-stay aria-describedby="ex-ask">${t('Go on with the exam', 'Seguí con el examen')} <kbd>Esc</kbd></button><button class="btn primary" data-hand-in>${t('Hand it in', 'Entregalo')}</button>`;
    }
    const inOther = () => (parts.inEnglish() ? ' lang="en"' : '');
    const heading = (q) => `<div class="pr-question"><h1 class="quiz-question"><span class="eyebrow">${t('QUESTION', 'PREGUNTA')} ${list.indexOf(q) + 1} / ${list.length}</span><span${inOther()}>${e(parts.W(q.stem))}</span></h1>${parts.english()}</div>`;
    function examView() {
      const q = list[at], chosen = chosenOf(q), need = q.right.length, n = counts(), marked = sitting().marked.includes(q.id);
      const act = asking
        ? askPanel(n)
        : `<button class="btn" data-ask>${t('Hand in', 'Entregar')}</button><span class="pr-hint">${need > 1 ? t(`${chosen.length} of ${need} chosen`, `${chosen.length} de ${need} elegidas`) : ''}</span><button class="btn${marked ? ' active' : ''}" data-mark aria-pressed="${marked}">${t('Mark to review', 'Marcar para revisar')} <kbd>R</kbd></button><button class="btn" data-go="${at - 1}" ${at ? '' : 'disabled'}>← ${t('Previous', 'Anterior')}</button><button class="btn primary" data-go="${at + 1}" ${list[at + 1] ? '' : 'disabled'}>${t('Next', 'Siguiente')} →</button>`;
      return `<main class="about pr pr-play ex-play" id="main"><div class="pr-top">${parts.crumbs(name())}<span class="ex-time">${t('Time left', 'Tiempo que queda')} <b id="ex-clock" role="timer"${left() <= SHORT ? ' class="short"' : ''}>${clock(left())}</b></span></div>${lost ? `<p class="pr-open">${t('This browser is not keeping your answers: do not reload or close the page.', 'Este navegador no está guardando tus respuestas: no recargues ni cierres la página.')}</p>` : ''}<details class="ex-list"${listed ? ' open' : ''}><summary>${said(n)}</summary><div class="ex-cells" role="group" aria-label="${t('The questions of the exam', 'Las preguntas del examen')}">${cells()}</div></details>${heading(q)}<div class="pr-grid"><div class="pr-left">${parts.shown(q) ? parts.code(q.fragment) : ''}</div><div class="pr-options" role="${need > 1 ? 'group' : 'radiogroup'}" aria-label="${t('Options', 'Opciones')}"${inOther()}>${q.options.map((o, i) => parts.option(q, o, i, null, chosen)).join('')}</div></div><div class="pr-act">${act}</div></main>`;
    }
    function go(n) {
      if (!list[n]) return;
      asking = false;
      at = n;
      if (write((s) => (s.at = list[n].id))) parts.draw('h1', true);
    }
    function choose(i) {
      const q = list[at];
      if (!q.options[i]) return false;
      asking = false;
      const done = write((s) => {
        const was = s.picked[q.id] ?? [];
        // Of several, one more than it asks for takes the place of the first one chosen.
        const now = q.kind !== 'several' ? [i] : was.includes(i) ? was.filter((x) => x !== i) : [...was, i].slice(-q.right.length);
        if (now.length) s.picked[q.id] = now;
        else delete s.picked[q.id];
      });
      if (done) parts.draw(`[data-pick="${i}"]`);
      return true;
    }
    function mark() {
      const { id } = list[at];
      asking = false;
      if (write((s) => (s.marked = s.marked.includes(id) ? s.marked.filter((x) => x !== id) : [...s.marked, id]))) parts.draw('[data-mark]');
    }
    function ask(yes) {
      asking = yes;
      parts.draw(yes ? '[data-stay]' : '[data-ask]');
    }

    // ---------------------------------------------------------------- the result
    const made = () => score(list, kept().last.picked, exam);
    const seeing = (q) => parts.formPage(form, { view: 'result', q: q.id.split('/')[1] });
    const near = (q, text) => (q ? `<a class="btn" href="${seeing(q)}">${text}</a>` : '');
    // What was answered to a question that went wrong.
    function given(q) {
      const chosen = [...(kept().last.picked[q.id] ?? [])].sort();
      if (!chosen.length) return t('Without an answer', 'Sin contestar');
      return `${t('Your answer:', 'Tu respuesta:')} ${chosen.map(parts.letter).join(', ')}${answered(q, chosen) ? '' : ` (${t(`${chosen.length} of ${q.right.length}`, `${chosen.length} de ${q.right.length}`)})`}`;
    }
    const lessonTitle = (q) => e(L(course.lessons[q.lesson].title));
    function resultView() {
      const { last } = kept(), r = made(), pass = needed(exam), minutes = Math.max(1, Math.round((last.closed - last.start) / MINUTE));
      const share = (x) => `<span class="pr-bar" aria-hidden="true">${x.right ? `<i class="is-done" style="flex-grow:${x.right}"></i>` : ''}${x.total - x.right ? `<i class="is-bad" style="flex-grow:${x.total - x.right}"></i>` : ''}</span>`;
      const of = (x) => t(`${x.right} of ${x.total}`, `${x.right} de ${x.total}`);
      const topic = (x) => `<li><div class="ex-topic"><strong lang="en">${x.id}. ${e(x.title)}</strong><span>${of(x)}</span></div>${share(x)}<ul>${x.objectives.map((o) => `<li><b>${e(o.id)}</b><span lang="en">${e(o.text)}</span><span class="${o.right === o.total ? 'ok' : 'no'}">${o.right === o.total ? '✓ ' : ''}${of(o)}</span></li>`).join('')}</ul></li>`;
      const row = (q) => {
        const trap = parts.trapName(q);
        return `<div class="pr-row"><span class="num">${list.indexOf(q) + 1}</span><span><a href="${seeing(q)}">${trap ? e(L(trap)) : lessonTitle(q)}</a><small>${e(L(q.stem))} ${given(q)}.</small></span><span class="pr-row-go"><a class="btn" href="${kit.link(course.lessons[q.lesson])}">${t('Lesson', 'Lección')} ${two(q.lesson)}</a></span></div>`;
      };
      const tiles = [[`${r.right} / ${r.total}`, t('right', 'bien')], [`${r.percent} %`, t(`it takes ${exam.pass} %`, `se aprueba con ${exam.pass} %`)], [r.blank, t('without a whole answer', 'sin respuesta completa')], [`${minutes} min`, t(`of ${exam.minutes}`, `de ${exam.minutes}`)]];
      const lead = [
        last.out ? t('The time ran out, and the exam was handed in with the answers it had.', 'Se terminó el tiempo, y el examen se entregó con las respuestas que tenía.') : '',
        r.pass ? t(`${r.right} right, and it takes ${pass}.`, `${r.right} bien, y se aprueba con ${pass}.`) : t(`${r.right} right, and it takes ${pass}: ${pass - r.right} more.`, `${r.right} bien, y se aprueba con ${pass}: ${pass - r.right} más.`),
      ].filter(Boolean).join(' ');
      const wrong = `<section class="about-section"><h2>${t('What to look at now', 'Qué mirar ahora')}</h2><p class="pr-note">${t('Each one goes by the name of its trap or, when it sets none of the catalog, by the title of its lesson. It opens with its options explained, its drawing, and the way to its model and its lesson.', 'Cada una lleva el nombre de su trampa o, cuando no pone ninguna del catálogo, el título de su lección. Se abre con sus opciones explicadas, su dibujo, y el camino a su modelo y a su lección.')}</p>${r.missed.map(row).join('')}</section>`;
      return `<main class="about pr" id="main"><div class="about-inner">${parts.crumbs(name())}<span class="eyebrow">${t('THE RESULT', 'EL RESULTADO')}</span><h1>${r.pass ? t('You passed.', 'Aprobaste.') : t('Not enough yet.', 'Todavía no alcanza.')}</h1><p class="about-lead">${lead}</p><div class="pr-score">${tiles.map(([n, x]) => `<div><b>${n}</b><span>${x}</span></div>`).join('')}</div><section class="about-section"><h2>${t('Topic by topic', 'Tema por tema')}</h2><p class="pr-note">${t('In this course, logging counts in 4.1, annotations in 3.5 and generics in 5.1.', 'En este curso, logging cuenta en 4.1, las anotaciones en 3.5 y los genéricos en 5.1.')}</p><ol class="ex-topics">${r.topics.map(topic).join('')}</ol></section>${r.missed.length ? wrong : ''}<div class="home-actions"><a class="btn primary" href="${parts.formPage(form)}">${t('Take it again', 'Rendila otra vez')}</a><a class="btn" href="${parts.home()}">${t('The exam layer', 'La capa de examen')}</a></div></div></main>`;
    }
    /** The question of the result that the address names. */
    const seen = () => (view === 'result' && !sitting() && kept().last ? made().missed.find((q) => q.id === `form-${form}/${query.get('q')}`) : undefined);
    function missedView(q) {
      const missed = made().missed, k = missed.indexOf(q), chosen = kept().last.picked[q.id] ?? [], trap = parts.trapName(q), lesson = kit.link(course.lessons[q.lesson]);
      const rest = q.options.some((o, i) => !chosen.includes(i) && !q.right.includes(i));
      const objective = [...exam.topics.flatMap((x) => x.objectives), ...exam.expected].find((o) => o.id === q.objective);
      const links = `<div class="pr-trap">${trap ? `<p><strong>${t('The trap:', 'La trampa:')}</strong> <a href="${parts.unitPage(parts.unitOf(q), { view: 'traps', trap: q.trap })}">${e(L(trap))}</a></p>` : ''}<p><strong>${t('Its lesson:', 'Su lección:')}</strong> <a href="${lesson}">${two(q.lesson)} ${lessonTitle(q)}</a> · <a href="${lesson}&view=learn">${t('its model', 'su modelo')}</a></p><p><strong>${t('Objective', 'Objetivo')} ${e(q.objective)}:</strong> <span lang="en">${e(objective.text)}</span></p><p class="pr-links">${q.source.map((key) => parts.source(key, q)).join('')}</p></div>`;
      return `<main class="about pr pr-play answered" id="main"><div class="pr-top">${parts.crumbs(`<a href="${parts.formPage(form, { view: 'result' })}">${name()}</a>`)}<div class="pr-status"><span>${t(`${k + 1} of ${missed.length} to look at`, `${k + 1} de ${missed.length} para mirar`)}</span></div></div>${heading(q)}<div class="pr-grid"><div class="pr-left">${parts.shown(q) ? parts.code(q.fragment) : ''}</div><div class="pr-options" role="group" aria-label="${t('Options', 'Opciones')}"${inOther()}>${q.options.map((o, i) => parts.option(q, o, i, { picked: chosen })).join('')}${rest && !parts.others() ? `<button class="btn" data-others>${t('Why not the others', 'Por qué no las otras')}</button>` : ''}${links}</div>${parts.modelPanel(q)}</div><div class="pr-act"><span class="pr-verdict no">✗ ${given(q)}</span>${near(missed[k - 1], '← ' + t('Previous', 'Anterior'))}<a class="btn" href="${parts.formPage(form, { view: 'result' })}">${t('The result', 'El resultado')}</a>${near(missed[k + 1], t('Next', 'Siguiente') + ' →')}</div></main>`;
    }

    // ---------------------------------------------------------------- the page
    function screen() {
      if (sitting()) return examView();
      if (view !== 'result' || !kept().last) return beforeView();
      const q = seen();
      return q ? missedView(q) : resultView();
    }
    function bind(on) {
      on('[data-start]', start);
      on('[data-pick]', (el) => choose(Number(el.dataset.pick)));
      on('[data-go]', (el) => go(Number(el.dataset.go)));
      on('[data-mark]', mark);
      on('[data-ask]', () => ask(true));
      on('[data-stay]', () => ask(false));
      on('[data-hand-in]', () => {
        handIn();
        toResult();
      });
      const box = document.querySelector('.ex-list');
      if (box) box.ontoggle = () => (listed = box.open);
    }
    function key(ev) {
      if (!sitting()) return false;
      if (ev.key === 'Escape' && asking) return ask(false), true;
      const control = ev.target.closest?.('a, button, summary'), cell = ev.target.closest?.('.ex-cell');
      // In the list the arrows move along it, and Enter goes to the question.
      const by = cell && { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1, Home: -list.length, End: list.length }[ev.key];
      if (by) {
        const all = [...document.querySelectorAll('.ex-cell')], to = all[Math.max(0, Math.min(all.length - 1, all.indexOf(cell) + by))];
        all.forEach((x) => (x.tabIndex = x === to ? 0 : -1));
        to.focus();
        return true;
      }
      const n = /^[1-9]$/.test(ev.key) ? Number(ev.key) - 1 : /^[a-f]$/i.test(ev.key) ? ev.key.toLowerCase().charCodeAt(0) - 97 : -1;
      if (n >= 0) return choose(n);
      if (ev.key.toLowerCase() === 'r') return mark(), true;
      if (ev.key === 'ArrowRight' || (ev.key === 'Enter' && !control)) return go(at + 1), true;
      if (ev.key === 'ArrowLeft') return go(at - 1), true;
      return false;
    }
    // The time may have ended with the page closed.
    if (sitting() && Date.now() >= sitting().end) {
      handIn();
      view = 'result';
      query.delete('q');
    }
    return { screen, bind, key, seen };
  }
  return { needed, answered, right, score, open };
})();

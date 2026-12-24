/* The coverage matrix (coverage.html): for every objective of the exam, the lessons that teach it and
   what each one has. count() puts together the four places that know it: assets/exam.js, the
   objectives; assets/curriculum.js, the lessons; assets/bank/index.js, their part of the exam layer;
   and assets/coverage-data.js, which the build writes with the objective each bank goes to and the
   programs of each lab. scripts/build.mjs uses it for the text notes, and scripts/check.mjs compares
   its totals with the ones of the course. view() draws the page with the pieces assets/app.js gives. */
window.JavaCoverage = (() => {
  const two = (n) => String(n).padStart(2, '0');
  const KEYS = ['programs', 'questions', 'bank', 'traps', 'cards'];
  // What a list of lessons adds up to.
  const add = (rows) => ({ lessons: rows.length, ...Object.fromEntries(KEYS.map((k) => [k, rows.reduce((n, r) => n + (Array.isArray(r[k]) ? r[k].length : r[k]), 0)])) });
  /* A lesson adds its numbers to one objective, the one its bank goes to, so that nothing is counted
     twice: own has those lessons, and also the others that teach the objective. The total of the
     course is the sum of what the page shows: the topics, and the lessons that come before them. */
  function count(course, exam, index, data) {
    const rows = course.lessons.map((lesson) => {
      const layer = index.lessons[lesson.id], kept = data.lessons[lesson.id];
      return { lesson, main: kept.objective, scenes: lesson.frames.length, programs: kept.programs, questions: lesson.quiz.length, bank: layer?.questions ?? [], traps: layer?.traps.length ?? 0, cards: layer?.cards ?? 0 };
    });
    const group = (topic, list) => {
      const objectives = list.map((o) => {
        const teach = rows.filter((r) => r.lesson.objectives.includes(o.id)), own = teach.filter((r) => r.main === o.id);
        return { ...o, own, also: teach.filter((r) => r.main !== o.id), total: add(own) };
      });
      return { ...topic, objectives, total: add(objectives.flatMap((o) => o.own)) };
    };
    const topics = [...exam.topics.map(({ id, title, objectives }) => group({ id, title }, objectives)), group({ id: null, title: null }, exam.expected)];
    const before = rows.filter((r) => !r.main);
    return { topics, before, total: add([...topics.flatMap((x) => x.objectives.flatMap((o) => o.own)), ...before]) };
  }

  // The words of the numbers, for the page and for the notes. The lesson gives none to a zero.
  const WORDS = {
    lessons: { en: ['lesson', 'lessons'], es: ['lección', 'lecciones'] },
    programs: { en: ['lab program', 'lab programs'], es: ['programa de laboratorio', 'programas de laboratorio'] },
    questions: { en: ['checkpoint question', 'checkpoint questions'], es: ['pregunta de control', 'preguntas de control'] },
    bank: { en: ['bank question', 'bank questions'], es: ['pregunta del banco', 'preguntas del banco'] },
    traps: { en: ['trap', 'traps'], es: ['trampa', 'trampas'] },
    cards: { en: ['review card', 'review cards'], es: ['ficha de repaso', 'fichas de repaso'] },
  };
  const word = (key, n, lang) => `${n} ${WORDS[key][lang][n === 1 ? 0 : 1]}`;
  const said = (total, lang) => ['lessons', ...KEYS].filter((k) => total[k]).map((k) => word(k, total[k], lang));

  function view(kit) {
    const { t, L, e, link, practiceUnit, aboutLink, practiceLink, badge } = kit, lang = kit.lang();
    const made = count(kit.course, window.JAVA_EXAM, window.JAVA_BANK_INDEX, window.JAVA_COVERAGE_DATA);
    // What the reader already masters, from what the exam layer keeps. With nothing mastered it says nothing.
    const Bank = window.JavaBank, kept = Bank.load();
    const mastered = (rows) => {
      const n = rows.flatMap((r) => r.bank).filter((id) => Bank.mastered(kept, id)).length, of = add(rows).bank;
      return n ? `<span class="cov-mastered">✓ ${t(`${n} of ${of} mastered`, `${n} de ${of} dominadas`)}</span>` : '';
    };
    const totals = (total, rows) => `<p class="cov-total">${said(total, lang).map((x) => `<span>${x}</span>`).join('')}${mastered(rows)}</p>`;
    const at = (l, tab) => `${link(l)}&view=${tab}`;
    const named = (r) => `<a href="${link(r.lesson)}">${two(r.lesson.id)} ${e(L(r.lesson.title))}</a>`;
    const row = (r) => {
      const l = r.lesson, train = (view, more = {}) => practiceUnit(l.unit, { view, lesson: l.slug, ...more });
      const part = (href, text) => `<a href="${href}">${text}</a>`;
      const layer = r.bank.length ? part(train('round', { new: 1 }), `▶ ${word('bank', r.bank.length, lang)}`) + part(train('traps'), word('traps', r.traps, lang)) + part(train('cards'), word('cards', r.cards, lang)) : '';
      return `<li><div class="cov-name">${named(r)}${badge(l)}</div><div class="cov-parts">${part(at(l, 'learn'), t(`Model, ${r.scenes} scenes`, `Modelo, ${r.scenes} escenas`))}${part(at(l, 'lab'), word('programs', r.programs.length, lang))}${part(at(l, 'check'), word('questions', r.questions, lang))}${layer}</div><p class="cov-programs"><span class="sr-only">${t('Programs of the lab:', 'Programas del laboratorio:')} </span>${r.programs.map(e).join(' · ')}</p></li>`;
    };
    const list = (rows) => `<ul class="cov-lessons">${rows.map(row).join('')}</ul>`;
    const objective = (o) => {
      const also = o.also.map((r) => `${named(r)} (${r.main})`).join(', ');
      // An objective with no bank of its own is taught, and trained, inside others.
      const body = o.own.length
        ? totals(o.total, o.own) + list(o.own) + (also ? `<p class="cov-also">${t('Also taught in, and counted in the objective in brackets:', 'También se enseña en, y se cuenta en el objetivo entre paréntesis:')} ${also}.</p>` : '')
        : `<p class="cov-also">${t('It is taught and trained inside other objectives. What its lessons have is counted there:', 'Se enseña y se entrena adentro de otros objetivos. Lo que tienen sus lecciones se cuenta ahí:')} ${o.also.map((r) => `${two(r.lesson.id)} (${r.main})`).join(', ')}.</p>${list(o.also)}`;
      return `<article class="cov-objective" id="o-${o.id}"><h3><span class="cov-id">${e(o.id)}</span> <span lang="en">${e(o.text)}</span></h3>${body}</article>`;
    };
    const topic = (x) => {
      const rows = x.objectives.flatMap((o) => o.own);
      return `<section class="about-section"><h2>${x.id ? `<span lang="en">${x.id}. ${e(x.title)}</span>` : t('Candidates are also expected to', 'También se espera que quien rinde sepa')}</h2>${x.objectives.length > 1 ? `<div class="cov-sum"><strong>${t('The whole topic', 'Todo el tema')}</strong>${totals(x.total, rows)}</div>` : ''}${x.objectives.map(objective).join('')}</section>`;
    };
    const all = [...made.topics.flatMap((x) => x.objectives.flatMap((o) => o.own)), ...made.before];
    return `<main class="about cov" id="main"><div class="about-inner"><span class="eyebrow">${t('OBJECTIVE BY OBJECTIVE', 'OBJETIVO POR OBJETIVO')}</span><h1>${t('The coverage matrix', 'La matriz de cobertura')}</h1><p class="about-lead">${t('Every objective of the exam, in Oracle’s words, with the lessons that teach it and what each one has: its model, its lab, its checkpoint and its part of the exam layer.', 'Cada objetivo del examen, con las palabras de Oracle, con las lecciones que lo enseñan y lo que tiene cada una: su modelo, su laboratorio, su control y su parte de la capa de examen.')}</p><p class="cov-note">${t('A lesson can teach more than one objective. Its numbers are added once, in its main one.', 'Una lección puede enseñar más de un objetivo. Sus números se suman una sola vez, en el principal.')}</p><div class="home-actions"><a class="btn" href="${aboutLink()}">${t('The exam', 'El examen')}</a><a class="btn" href="${practiceLink()}">${t('The exam layer', 'La capa de examen')}</a></div>${made.topics.map(topic).join('')}${made.before.length ? `<section class="about-section"><h2>${t('Before the objectives', 'Antes de los objetivos')}</h2><article class="cov-objective"><p class="cov-also">${t('It teaches no objective: it presents the exam, the drawing and the kit.', 'No enseña ningún objetivo: presenta el examen, el dibujo y el kit.')}</p>${totals(add(made.before), made.before)}${list(made.before)}</article></section>` : ''}<section class="about-section"><h2>${t('The whole course', 'Todo el curso')}</h2><div class="cov-sum cov-all">${totals(made.total, all)}</div></section></div></main>`;
  }

  /** The matrix as text, for the notes. */
  function notes(course, exam, index, data, lang) {
    const made = count(course, exam, index, data), en = lang === 'en';
    const line = (r) => `${two(r.lesson.id)} ${r.lesson.title[lang]}`;
    let text = `${en ? 'THE COVERAGE MATRIX' : 'LA MATRIZ DE COBERTURA'}\n${'='.repeat(65)}\n${en ? 'The lessons that teach each objective, and what they have. The numbers of a lesson are added once, in its main objective.' : 'Las lecciones que enseñan cada objetivo, y lo que tienen. Los números de una lección se suman una sola vez, en su objetivo principal.'}\n\n`;
    for (const x of made.topics) {
      text += `${x.id ? `${x.id}. ${x.title}` : en ? 'Also expected' : 'También se espera'}\n`;
      for (const o of x.objectives) {
        text += `  ${o.id} ${o.text}\n`;
        for (const r of o.own) text += `    ${line(r)}: ${said(add([r]), lang).slice(1).join(', ')}\n`;
        for (const r of o.also) text += `    ${line(r)}: ${en ? 'counted in' : 'se cuenta en'} ${r.main}\n`;
        if (o.own.length) text += `    Total: ${said(o.total, lang).join(', ')}\n`;
      }
      text += `  ${en ? 'The whole topic' : 'Todo el tema'}: ${said(x.total, lang).join(', ')}\n\n`;
    }
    for (const r of made.before) text += `${en ? 'Before the objectives' : 'Antes de los objetivos'}\n    ${line(r)}: ${said(add([r]), lang).slice(1).join(', ')}\n\n`;
    return `${text}${en ? 'The whole course' : 'Todo el curso'}: ${said(made.total, lang).join(', ')}\n`;
  }
  return { count, view, notes };
})();

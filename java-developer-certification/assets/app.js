(() => {
  'use strict';
  const course = window.JAVA_COURSE,
    refs = window.JAVA_REFERENCE,
    $ = (s) => document.querySelector(s);
  const id = document.body.dataset.lesson,
    about = document.body.dataset.page === 'about',
    practising = document.body.dataset.page === 'practice',
    covering = document.body.dataset.page === 'coverage',
    home = id === undefined && !about && !practising && !covering,
    prefix = id === undefined ? '' : '../';
  let lang = 'en',
    progress = {},
    currentTab = 'learn',
    frame = 0,
    labStep = 0,
    answers = {},
    sim = {},
    surface = 'visual',
    inspected = null,
    glossaryIndex = 0,
    glossarySearch = '',
    mapUnit = id === undefined ? 0 : course.lessons[Number(id)].unit,
    lastFocus = null,
    homeUnit = 0,
    visorOpened = false,
    // What the reader had changed in the model when a scene went back to its own drawing to be told.
    undoSim = null;
  try {
    lang = localStorage.getItem('java-course-language') || 'en';
    progress = JSON.parse(localStorage.getItem('java-course-progress') || '{}');
    if (!progress || typeof progress !== 'object' || Array.isArray(progress)) progress = {};
  } catch {}
  /* What the first answer to the first question of each checkpoint was, by lesson slug: true or
     false. It is written once and does not change. It has a key of its own, apart from the marks
     of a lesson: it stays in this browser and is not part of what the site keeps on its server. */
  const FIRST = 'java-course-first';
  const readFirst = () => {
    try {
      const kept = JSON.parse(localStorage.getItem(FIRST) || '{}');
      return Object.fromEntries(Object.entries(kept || {}).filter(([, v]) => typeof v === 'boolean'));
    } catch {
      return {};
    }
  };
  let first = readFirst();
  // Whoever passed the checkpoint before this was kept has answered already: it is not the first time.
  const canTry = (l) => first[l.slug] === undefined && !progress[l.slug]?.quiz;
  function noteFirst(right) {
    first = { ...first, ...readFirst() };
    if (!canTry(lesson)) return false;
    first[lesson.slug] = right;
    try {
      localStorage.setItem(FIRST, JSON.stringify(first));
    } catch {}
    return true;
  }
  /* The state of a lesson: done, with its two marks; known, when the first answer to its first
     question was right and it is not done yet; or none. Each one has its mark and its word. */
  const stateOf = (l) => (progress[l.slug]?.quiz && progress[l.slug]?.lab ? 'done' : first[l.slug] === true ? 'known' : '');
  const STATE = { done: { mark: '✓', en: 'completed', es: 'completada' }, known: { mark: '»', en: 'known', es: 'sabida' } };
  const stateBadge = (l) => {
    const s = stateOf(l);
    return s ? `<span class="lesson-state is-${s}">${STATE[s].mark} ${STATE[s][lang]}</span>` : '';
  };
  if (!['en', 'es'].includes(lang)) lang = 'en';
  // The skin. assets/theme.js already put the chosen one on <html data-theme> before the
  // stylesheet was applied; here it only has to be read, shown in the picker and saved.
  const THEMES = ['light', 'dark', 'reading', 'projector'];
  let theme = document.documentElement.dataset.theme;
  if (!THEMES.includes(theme)) theme = 'light';
  const reading = () => theme === 'reading' && id !== undefined;
  const query = new URLSearchParams(location.search);
  if (['en', 'es'].includes(query.get('lang'))) lang = query.get('lang');
  if (id !== undefined) {
    if (['learn', 'lab', 'check', 'exam', 'sources'].includes(query.get('view')))
      currentTab = query.get('view');
    frame = Math.max(0, Math.min(2, Number(query.get('step')) || 0));
  }
  if (currentTab === 'lab') surface = 'notes';
  const lesson = id === undefined ? null : course.lessons[Number(id)];
  const t = (a, b) => (lang === 'es' ? b : a),
    L = (x) => x?.[lang] || '',
    e = (s) =>
      String(s ?? '').replace(
        /[&<>"']/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
      );
  /* The Prumathe mark: an Etruscan-style open P drawn as one stroke, with a flame on the stem, in
     the palette of the active skin. */
  const icon = `<svg viewBox="99 21 142 298" aria-hidden="true"><path d="M131 313V133C176 133 217 159 217 199" fill="none" stroke="var(--green)" stroke-width="36" stroke-linecap="butt" stroke-linejoin="round"/><path d="M131 27C103 59 105 91 131 117C157 91 159 59 131 27Z" fill="var(--orange)"/></svg>`;
  const themeName = (x) =>
    ({
      light: t('Classic', 'Clásico'),
      dark: t('Dark', 'Oscuro'),
      reading: t('Reading', 'Lectura'),
      projector: t('Projector', 'Proyector'),
    })[x];
  const MONTHS = {
    en: 'January February March April May June July August September October November December'.split(
      ' ',
    ),
    es: 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(
      ' ',
    ),
  };
  function dateText() {
    const [y, m, d] = course.date.split('-').map(Number);
    return lang === 'es' ? `${d} de ${MONTHS.es[m - 1]} de ${y}` : `${d} ${MONTHS.en[m - 1]} ${y}`;
  }
  function link(l) {
    return `${prefix}lessons/${l.slug}.html?lang=${lang}&theme=${theme}`;
  }
  function homeLink() {
    return `${prefix}index.html?lang=${lang}&theme=${theme}`;
  }
  function pictureLink() {
    return `${prefix}big-picture.html?lang=${lang}&theme=${theme}`;
  }
  function aboutLink() {
    return `${prefix}the-exam.html?lang=${lang}&theme=${theme}`;
  }
  function coverageLink() {
    return `${prefix}coverage.html?lang=${lang}&theme=${theme}`;
  }
  /* The exam layer (assets/practice.js), in its own pages and in the lessons that have a part of it. */
  const practice = window.JavaPractice
    ? window.JavaPractice({ t, L, e, gloss, course, refs, prefix, link, coverageLink, lang: () => lang, theme: () => theme, render: () => render(), modelOf, address: (q) => { try { history.replaceState({}, '', '?' + q); } catch {} } })
    : null;
  const examTab = lesson && practice?.forLesson(lesson);
  if (currentTab === 'exam' && !examTab) currentTab = 'learn';
  const TABS = ['learn', 'lab', 'check', ...(examTab ? ['exam'] : []), 'sources'];
  function practiceLink() {
    return `${prefix}practice.html?lang=${lang}&theme=${theme}`;
  }
  function coverageView() {
    return window.JavaCoverage.view({ t, L, e, course, link, aboutLink, practiceLink, badge: stateBadge, lang: () => lang, practiceUnit: (u, o) => e(`${prefix}practice-unit-${u}.html?${new URLSearchParams({ ...o, lang, theme })}`) });
  }
  function save() {
    try {
      localStorage.setItem('java-course-language', lang);
      localStorage.setItem('java-course-theme', theme);
      localStorage.setItem('java-course-progress', JSON.stringify(progress));
    } catch {}
  }
  function setTheme(value) {
    theme = THEMES.includes(value) ? value : 'light';
    document.documentElement.dataset.theme = theme;
    save();
    render();
    updateURL();
  }
  function score() {
    return course.lessons.filter((l) => stateOf(l) === 'done').length;
  }
  // The known lessons are counted apart from the completed ones, and only when there is one.
  function knownCount() {
    const n = course.lessons.filter((l) => stateOf(l) === 'known').length;
    return n ? ` · <span class="known-count">» ${n} ${n === 1 ? t('known', 'sabida') : t('known', 'sabidas')}</span>` : '';
  }
  function header() {
    return `<header><span class="brand"><a class="brand-site" href="https://prumathe.com/" aria-label="${t('Prumathe: all courses', 'Prumathe: todos los cursos')}" title="${t('Prumathe: all courses', 'Prumathe: todos los cursos')}">${icon}</a><a class="brand-course" href="${homeLink()}" aria-label="${t('Course home', 'Inicio del curso')}"><span><strong>Java SE 21 Developer</strong><small>${t('Exam 1Z0-830 · a visual guide', 'Examen 1Z0-830 · una guía visual')}</small></span></a></span><span class="header-meta">${course.lessons.length} ${t('LESSONS', 'LECCIONES')} / JAVA SE 21 · 1Z0-830</span><div class="header-actions"><button class="btn drawer-only" data-action="map">${t('Course', 'Curso')}</button><a class="btn extra" href="${aboutLink()}">${t('The exam', 'El examen')}</a><a class="btn extra" href="${practiceLink()}">${t('Practice', 'Entrenar')}</a><button class="btn extra" data-action="faq">${t('FAQ', 'Preguntas')}</button><button class="btn extra" data-action="glossary">${t('Glossary', 'Glosario')} <span aria-hidden="true">↗</span></button><a class="btn extra" href="${prefix}downloads/java-labs.zip" download>${t('Download labs', 'Descargar labs')} ↓</a><label class="theme-pick"><span class="sr-only">${t('Skin', 'Apariencia')}</span><select data-theme-pick aria-label="${t('Skin', 'Apariencia')}">${THEMES.map((x) => `<option value="${x}" ${x === theme ? 'selected' : ''}>${themeName(x)}</option>`).join('')}</select></label><div class="language" role="group" aria-label="${t('Language', 'Idioma')}"><button data-lang="en" aria-pressed="${lang === 'en'}" lang="en">EN</button><button data-lang="es" aria-pressed="${lang === 'es'}" lang="es-AR" title="Español rioplatense">ES</button></div><button class="btn extra" data-action="help" aria-label="${t('Help and keyboard shortcuts', 'Ayuda y atajos de teclado')}">?</button></div></header>`;
  }
  // The published version, when the site build wrote it into the page: date and commit,
  // shown on the course home in place of the motto.
  function published() {
    const meta = (name) => document.querySelector(`meta[name="prumathe-published-${name}"]`)?.content || '';
    const at = meta('at'), commit = meta('commit');
    if (!at) return '';
    return `${t('Published', 'Publicado')} ${e(at)}${commit ? ` · commit <a href="https://github.com/andresdiegolanda/prumathe/commit/${e(commit)}">${e(commit.slice(0, 7))}</a>` : ''}`;
  }
  function footer() {
    return `<footer class="footer"><span>${(home && published()) || t('Built to understand. Designed to experiment.', 'Hecho para entender. Diseñado para experimentar.')}</span><span class="center">${lesson ? String(lesson.id).padStart(2, '0') + ' / ' + course.lessons.length : 'JAVA SE 21 / 1Z0-830'}</span><div class="footer-nav">${!home ? `<a href="${homeLink()}">${t('All lessons', 'Todas las lecciones')}</a>` : ''}<button class="btn" data-action="help">${t('Help', 'Ayuda')}</button>${lesson && lesson.id < course.lessons.length - 1 ? `<a href="${link(course.lessons[lesson.id + 1])}">${t('Next lesson', 'Siguiente')} →</a>` : ''}</div></footer>`;
  }
  function sidebar() {
    const unit = lesson.unit;
    return `<aside class="sidebar"><span class="eyebrow">${t('Your learning path', 'Tu recorrido')}</span><label class="sr-only" for="unit-select">${t('Select unit', 'Elegí una unidad')}</label><select id="unit-select" class="unit-select">${course.units.map((u, i) => !course.lessons.some((l) => l.unit === i) ? '' : `<option value="${i}" ${i === unit ? 'selected' : ''}>${String(i).padStart(2, '0')} / ${e(L(u))}</option>`).join('')}</select><h2>${e(L(course.units[unit]))}</h2><nav aria-label="${t('Lessons in this unit', 'Lecciones de esta unidad')}">${lessonLinks(unit)}</nav><div class="sidebar-bottom"><span>${score()} / ${course.lessons.length} ${t('completed', 'completadas')}${knownCount()}</span><div class="progress-track"><span style="width:${(score() / course.lessons.length) * 100}%"></span></div>${t('A lesson is complete after its checkpoint and hands-on lab. Progress stays on this browser.', 'Una lección se completa con su control y laboratorio. El avance queda en este navegador.')}<button class="btn" data-action="map">${t('Explore all ' + course.units.length + ' units', 'Explorá las ' + course.units.length + ' unidades')} ↗</button></div></aside>`;
  }
  function lessonLinks(unit) {
    return course.lessons
      .filter((l) => l.unit === unit)
      .map(
        (l) =>
          `<a class="lesson-link ${lesson?.id === l.id ? 'current' : ''} ${{ done: 'completed', known: 'known' }[stateOf(l)] ?? ''}" ${lesson?.id === l.id ? 'aria-current="page"' : ''} href="${link(l)}"><span>${stateOf(l) ? STATE[stateOf(l)].mark : String(l.id).padStart(2, '0')}</span><span>${e(L(l.title))}${stateOf(l) === 'known' ? ` <span class="known-word">${STATE.known[lang]}</span>` : stateOf(l) ? `<span class="sr-only"> ${STATE.done[lang]}</span>` : ''}</span></a>`,
      )
      .join('');
  }
  /* When the lessons of a unit do not fit in the sidebar the list scrolls inside it. The open lesson
     is in sight from the start, and a lesson that is only half inside is not drawn until the list
     moves, so no title is ever cut. */
  function fitLessons() {
    const list = document.querySelector('.sidebar nav');
    if (!list || !list.clientHeight) return;
    const items = [...list.children];
    list.style.paddingBottom = '';
    const place = (el) => [el.offsetTop - items[0].offsetTop, el.offsetTop - items[0].offsetTop + el.offsetHeight];
    const show = () => {
      const top = list.scrollTop, bottom = top + list.clientHeight;
      items.forEach((el) => el.classList.toggle('half', place(el)[0] < top - 1 || place(el)[1] > bottom + 1));
    };
    const open = items.find((el) => el.classList.contains('current'));
    if (open) {
      const next = open.nextElementSibling || open;
      // The one after it too, when there is room: the list says that it goes on.
      const last = place(next)[1] - place(open)[0] <= list.clientHeight ? next : open;
      const first = items.find((el) => place(el)[0] >= place(last)[1] - list.clientHeight) || open;
      // It starts at a whole lesson; a little room at the end lets it get there.
      const missing = place(first)[0] + list.clientHeight - list.scrollHeight;
      if (missing > 0 && first !== items[0]) list.style.paddingBottom = missing + 'px';
      list.scrollTop = place(first)[0];
    }
    list.onscroll = show;
    show();
  }
  window.addEventListener('resize', fitLessons);
  function homeView() {
    // The next one to do: a known lesson can be skipped.
    const next = course.lessons.find((l) => !stateOf(l)) || course.lessons.find((l) => stateOf(l) !== 'done') || course.lessons[0];
    const states = (group) => {
      const n = (s) => group.filter((l) => stateOf(l) === s).length, line = (s, one, many) => (n(s) ? `<span class="is-${s}">${STATE[s].mark} ${n(s)} ${n(s) === 1 ? one : many}</span>` : '');
      const said = line('done', t('completed', 'completada'), t('completed', 'completadas')) + line('known', t('known', 'sabida'), t('known', 'sabidas'));
      return said ? `<span class="unit-state">${said}</span>` : '';
    };
    const planned = course.planned || [], total = course.lessons.length + planned.length;
    // A unit with lessons links to its first one; a unit that is not written yet says so.
    const row = (u, i) => {
      const group = course.lessons.filter((l) => l.unit === i), all = [...group, ...planned.filter((l) => l.unit === i)];
      const range = all.length === 1 ? e(L(all[0].intro)) : e(L(all[0].title)) + ' → ' + e(L(all.at(-1).title));
      const body = `<span class="num">${String(i).padStart(2, '0')}</span><span><strong>${e(L(u))}</strong><small>${range}</small></span>`;
      return group.length
        ? `<a class="unit-row ${i === homeUnit ? 'mobile-active' : ''}" href="${link(group[0])}">${body}<span class="unit-end">${states(group)}<span class="unit-arrow" aria-hidden="true">↗</span></span></a>`
        : `<span class="unit-row unit-later ${i === homeUnit ? 'mobile-active' : ''}">${body}<span class="unit-soon">${t('soon', 'pronto')}</span></span>`;
    };
    return `<main class="home" id="main"><section class="home-intro"><span class="eyebrow">${t('FROM WHAT A VARIABLE HOLDS TO EXAM 1Z0-830', 'DE QUÉ GUARDA UNA VARIABLE AL EXAMEN 1Z0-830')}</span><h1>${t('Learn Java.<br>See every<br><em>box and arrow.</em>', 'Aprendé Java.<br>Mirá cada<br><em>caja y flecha.</em>')}</h1><p class="home-lead">${t('Follow a value. Copy an arrow. Watch the compiler stop a line. Then answer what the exam asks: what does this code do?', 'Seguí un valor. Copiá una flecha. Mirá cómo el compilador frena una línea. Y después respondé lo que pregunta el examen: ¿qué hace este código?')}</p><div class="home-actions"><a class="btn primary" href="${link(next)}">${course.lessons.some(stateOf) ? t('Continue learning', 'Seguí aprendiendo') : t('Start from zero', 'Empezá desde cero')} <span aria-hidden="true">→</span></a><a class="btn picture" href="${pictureLink()}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M7.4 6h9.2M6.2 8.1l4.6 7.8M17.8 8.1l-4.6 7.8"/></svg>${t('Big picture', 'Panorama')}</a><a class="btn" href="${practiceLink()}">▶ ${t('Train for the exam', 'Entrená para el examen')}</a><a class="btn" href="${aboutLink()}">${t('The exam', 'El examen')}</a><a class="btn" href="${prefix}downloads/java-labs.zip" download>${t('Get the lab kit', 'Descargá el kit')} ↓</a></div><div class="home-tag"><span>${course.lessons.length} ${t('OF', 'DE')} ${total} ${t('LESSONS', 'LECCIONES')}</span><span>JDK ${e(course.jdk.split('+')[0])}</span><span>EN / ES</span></div><div class="hero-art" aria-hidden="true">${hero()}</div></section><section class="home-curriculum" aria-label="${t('Course curriculum', 'Programa del curso')}"><div class="eyebrow"><span>${t('THE LEARNING PATH', 'EL RECORRIDO')}</span><span>00 ${t('to', 'a')} ${String(total - 1).padStart(2, '0')}</span></div>${course.units.map(row).join('')}<div class="home-mobile-pager"><button class="btn" data-home-prev aria-label="${t('Previous unit', 'Unidad anterior')}">←</button><span>${t('Unit', 'Unidad')} ${String(homeUnit).padStart(2, '0')} / ${String(course.units.length - 1).padStart(2, '0')}</span><button class="btn" data-home-next aria-label="${t('Next unit', 'Siguiente unidad')}">→</button></div><p class="home-footnote">${t('No account. No external scripts, except the discussion of a lesson when you open it. Open locally or host anywhere.<br>Docker is required for the labs, not for exploring the models. An independent course: the exam is Oracle’s.', 'Sin cuenta ni scripts externos, salvo la discusión de una lección cuando la abrís. Abrilo localmente o publicalo donde quieras.<br>Docker es necesario para los laboratorios, no para explorar los modelos. Un curso independiente: el examen es de Oracle.')}</p></section></main>`;
  }
  /* The page of the exam: its sheet and its topics as Oracle publishes them (assets/exam.js), and
     next to every objective the lessons that teach it. */
  let aboutModel = null;
  function aboutView() {
    const X = window.JAVA_EXAM, all = [...course.lessons, ...(course.planned || [])];
    const section = (title, body) => `<section class="about-section"><h2>${title}</h2>${body}</section>`;
    const num = (l) => String(l.id).padStart(2, '0');
    const ref = (l) => (l.id < course.lessons.length ? `<a href="${link(l)}" title="${e(L(l.title))}">${num(l)}</a>` : `<span class="later" title="${e(L(l.title))}">${num(l)}</span>`);
    const lessonsOf = (o) => all.filter((l) => l.objectives.includes(o)).map(ref).join(' ') || '·';
    const [y, m, d] = X.read.split('-').map(Number);
    const read = lang === 'es' ? `${d} de ${MONTHS.es[m - 1]} de ${y}` : `${d} ${MONTHS.en[m - 1]} ${y}`;
    const sheet = section(
      t('The sheet', 'La ficha'),
      `<div class="about-grid">${[[X.questions, t('questions', 'preguntas')], [X.minutes, t('minutes', 'minutos')], [X.pass + ' %', t('to pass', 'para aprobar')], [e(X.format), t('format', 'formato')], [e(X.delivery), t('delivery', 'modalidad')]].map(([a, b]) => `<article><h3>${a}</h3><p>${b}</p></article>`).join('')}</div><p>${t('Read on Oracle’s page on', 'Leído en la página de Oracle el')} ${read}: <a href="${X.source}" target="_blank" rel="noopener noreferrer">${e(X.name)} (${e(X.code)}) ↗</a>. ${t('That day the page did not state the price, the language, whether a question can have more than one answer, the weight of each topic or the retake policy.', 'Ese día la página no decía el precio, el idioma, si una pregunta puede tener más de una respuesta, el peso de cada tema ni la política de reintentos.')}</p>`,
    );
    const table = (rows) => `<div class="exam-table" role="table"><div class="head" role="columnheader">${t('Objective, in Oracle’s words', 'Objetivo, con las palabras de Oracle')}</div><div class="head" role="columnheader">${t('Lessons', 'Lecciones')}</div>${rows.map((o) => `<div class="case" role="cell"><strong>${e(o.id)}</strong> <span lang="en">${e(o.text)}</span></div><div class="why" role="cell">${lessonsOf(o.id)}</div>`).join('')}</div>`;
    const topics = section(
      t('The topics, and where each objective is taught', 'El temario, y dónde se enseña cada objetivo'),
      `<p>${t('Ten topics, in Oracle’s words. Next to each objective, the lessons that teach it; a grey number is a lesson that is not published yet.', 'Diez temas, con las palabras de Oracle. Al lado de cada objetivo, las lecciones que lo enseñan; un número gris es una lección que todavía no está publicada.')}</p><p><a class="btn" href="${coverageLink()}">${t('The coverage matrix: what each lesson has', 'La matriz de cobertura: qué tiene cada lección')} →</a></p>${X.topics.map((tp) => `<h3 class="exam-topic" lang="en">${tp.id}. ${e(tp.title)}</h3>${table(tp.objectives)}`).join('')}<h3 class="exam-topic">${t('Candidates are also expected to', 'También se espera que quien rinde sepa')}</h3>${table(X.expected)}`,
    );
    const assume = section(
      t('How the code of a question is read', 'Cómo se lee el código de una pregunta'),
      `<p>${t('Oracle asks to assume the following, unless a question says otherwise:', 'Oracle pide suponer lo siguiente, salvo que una pregunta diga otra cosa:')}</p><ol class="about-questions">${X.assumptions.map((a) => `<li lang="en">${e(a)}</li>`).join('')}</ol>`,
    );
    const how = section(
      t('How this course prepares it', 'Cómo lo prepara este curso'),
      `<p>${t('First the concept, then the exam. Every lesson draws its concept on the same picture: the code, the stack, the heap and the console. Every fragment is compiled and run on the pinned JDK before it is published, and answering a question is walking that picture to one of three endings: the compiler stops it, it throws an exception, or it prints.', 'Primero el concepto, después el examen. Cada lección dibuja su concepto en el mismo dibujo: el código, la pila, el montón y la consola. Cada fragmento se compila y se ejecuta en el JDK fijado antes de publicarse, y responder una pregunta es recorrer ese dibujo hasta uno de tres finales: el compilador lo frena, tira una excepción o imprime.')}</p><p>${t('This is an independent course. It is not an Oracle product, and it uses no question of the real exam.', 'Es un curso independiente. No es un producto de Oracle, y no usa ninguna pregunta del examen real.')}</p><div class="home-actions"><a class="btn primary" href="${link(course.lessons[0])}">${t('Start with lesson 00', 'Empezá por la lección 00')} <span aria-hidden="true">→</span></a><a class="btn" href="${homeLink()}">${t('Back to the course', 'Volvé al curso')}</a></div>`,
    );
    return `<main class="about" id="main"><div class="about-inner"><span class="eyebrow">${e(X.code)} · ${e(X.credential)}</span><h1>${t('The exam', 'El examen')}</h1><p class="about-lead">${t(`${X.questions} questions, ${X.minutes} minutes, ${X.pass} % to pass. What it asks, in Oracle’s words, and where this course teaches each thing.`, `${X.questions} preguntas, ${X.minutes} minutos, ${X.pass} % para aprobar. Qué pregunta, con las palabras de Oracle, y dónde enseña este curso cada cosa.`)}</p>${sheet}${topics}${assume}${how}</div></main>`;
  }
  function hero() {
    const P = JavaVisuals.palette(theme);
    const mono = 'font-family="Consolas,monospace"';
    return `<svg viewBox="0 0 620 235" xmlns="http://www.w3.org/2000/svg"><text x="40" y="26" ${mono} font-size="10" letter-spacing="2" fill="${P.muted}">${t('STACK', 'PILA')}</text><text x="376" y="26" ${mono} font-size="10" letter-spacing="2" fill="${P.muted}">${t('HEAP', 'MONTÓN')}</text><rect x="40" y="38" width="210" height="150" rx="10" fill="${P.white}" stroke="${P.green}" stroke-width="1.5"/><text x="56" y="62" ${mono} font-size="12" fill="${P.green}">main</text><text x="56" y="94" ${mono} font-size="10" fill="${P.blue}">int</text><text x="56" y="110" ${mono} font-size="14" fill="${P.ink}">pages</text><rect x="150" y="90" width="80" height="28" rx="5" fill="${P.mint}" stroke="${P.line}"/><text x="190" y="109" text-anchor="middle" ${mono} font-size="14" fill="${P.ink}">310</text><text x="56" y="144" ${mono} font-size="10" fill="${P.blue}">Book</text><text x="56" y="160" ${mono} font-size="14" fill="${P.ink}">book</text><rect x="150" y="140" width="80" height="28" rx="5" fill="${P.mint}" stroke="${P.line}"/><circle cx="190" cy="154" r="5" fill="${P.purple}"/><path d="M190 154C290 154 300 67 368 67" fill="none" stroke="${P.purple}" stroke-width="2"/><path d="M376 67l-10 -5v10z" fill="${P.purple}"/><rect x="376" y="38" width="200" height="150" rx="10" fill="${P.white}" stroke="${P.green}" stroke-width="1.5"/><path d="M386 38h180a10 10 0 0 1 10 10v20h-200v-20a10 10 0 0 1 10-10z" fill="${P.green}"/><text x="392" y="59" ${mono} font-size="13" fill="${P.white}">Book</text><text x="392" y="98" ${mono} font-size="10" fill="${P.blue}">String</text><text x="392" y="114" ${mono} font-size="14" fill="${P.ink}">title</text><rect x="480" y="94" width="80" height="28" rx="5" fill="${P.panel}" stroke="${P.line}"/><text x="520" y="113" text-anchor="middle" ${mono} font-size="12" fill="${P.muted}">null</text><text x="392" y="146" ${mono} font-size="10" fill="${P.blue}">int</text><text x="392" y="162" ${mono} font-size="14" fill="${P.ink}">pages</text><rect x="480" y="142" width="80" height="28" rx="5" fill="${P.amber}" stroke="${P.orange}" stroke-width="2"/><text x="520" y="161" text-anchor="middle" ${mono} font-size="14" fill="${P.ink}">310</text><text x="310" y="218" text-anchor="middle" ${mono} font-size="13" fill="${P.orange}">book.pages = pages;</text></svg>`;
  }
  /* Over the title: the state of the lesson, or how to find out whether it can be skipped. */
  function headingTop() {
    const s = stateOf(lesson);
    const hint = s === 'known'
      ? `${t('Your first answer to the first question was right: you can skip this lesson.', 'Tu primera respuesta a la primera pregunta fue correcta: podés saltear esta lección.')}`
      : !s && canTry(lesson)
        ? `${t('Do you know this already?', '¿Ya sabés esto?')} <button type="button" data-action="try-first">${t('Try the first question of the checkpoint', 'Probá la primera pregunta del control')}</button>${t('. If your first answer is right, you can skip the lesson.', '. Si tu primera respuesta es correcta, podés saltear la lección.')}`
        : '';
    return `<div class="lesson-top"><span class="eyebrow">${t('UNIT', 'UNIDAD')} ${lesson.unit} / ${e(L(course.units[lesson.unit]))}</span>${stateBadge(lesson)}${hint ? `<span class="lesson-hint">${hint}</span>` : ''}</div>`;
  }
  function mainView() {
    if (reading()) return documentView();
    return `<div class="workspace">${sidebar()}<main class="lesson-main" id="main" tabindex="-1"><div class="lesson-heading"><div>${headingTop()}<h1>${e(L(lesson.title))}</h1><p>${gloss(L(lesson.intro))}</p></div><span class="lesson-number" aria-hidden="true">${String(lesson.id).padStart(2, '0')}</span></div><nav class="tabs${examTab ? ' five' : ''}" role="tablist" aria-label="${t('Lesson sections', 'Secciones de la lección')}">${[
      ['learn', t('Understand', 'Entendé'), '3'],
      ['lab', t('Lab', 'Laboratorio'), lesson.lab.length],
      ['check', t('Checkpoint', 'Control'), progress[lesson.slug]?.quiz ? '✓' : lesson.quiz.length],
      ...(examTab ? [['exam', t('Exam', 'Examen'), '▶']] : []),
      ['sources', t('Go deeper', 'Profundizá'), '↗'],
    ]
      .map(
        ([a, b, c]) =>
          `<button role="tab" id="tab-${a}" aria-controls="lesson-panel" aria-selected="${currentTab === a}" tabindex="${currentTab === a ? 0 : -1}" data-tab="${a}">${b}<span class="tab-count">${c}</span></button>`,
      )
      .join(
        '',
      )}</nav><div id="lesson-panel" class="${['learn', 'lab'].includes(currentTab) ? 'content-grid ' + (currentTab === 'lab' ? 'lab-grid' : '') : currentTab === 'check' ? 'quiz-wrap' : 'reference-wrap'}" role="tabpanel" aria-labelledby="tab-${currentTab}" data-surface="${surface}">${panelContent()}</div></main></div>`;
  }
  function panelContent() {
    if (currentTab === 'check') return quizView();
    if (currentTab === 'sources') return sourcesView();
    if (currentTab === 'exam') return practice.lessonView(lesson);
    const data = window.JavaVisuals.render(lesson.visual, frame, sim, lang, theme);
    return `<div class="mobile-surface"><button data-surface="visual" class="${surface === 'visual' ? 'active' : ''}">${t('Visual model', 'Modelo visual')}</button><button data-surface="notes" class="${surface === 'notes' ? 'active' : ''}">${currentTab === 'lab' ? t('Lab steps', 'Pasos del lab') : t('Explanation', 'Explicación')}</button></div><section class="scene-column" aria-label="${t('Interactive model', 'Modelo interactivo')}"><div class="scene-top"><span><i class="live-dot"></i>${t('ILLUSTRATIVE MODEL', 'MODELO ILUSTRATIVO')}</span><span>${t('Select an object to inspect', 'Seleccioná un objeto para inspeccionar')}</span></div><div class="diagram" id="diagram">${data.svg}</div><div class="diagram-tools">${controlsHTML(data.controls)}<button class="btn" data-action="animate" title="${t('Watch the model tell this scene, beat by beat', 'Mirá cómo el modelo cuenta esta escena, paso a paso')}">▶ ${playLabel()}</button><button class="btn step-btn" data-anim-step="-1" aria-label="${t('Previous step', 'Paso anterior')}">◀ ${t('Step', 'Paso')}</button><button class="btn primary step-btn" data-anim-step="1" aria-label="${t('Next step', 'Paso siguiente')}">${t('Step', 'Paso')} ▶</button><span class="step-count"></span>${restoreButton()}<button class="btn" data-action="expand" aria-label="${t('Expand the visual model', 'Ampliá el modelo visual')}" title="${t('Expand the visual model', 'Ampliá el modelo visual')}">⤢</button><button class="btn" data-action="reset-model" title="${t('Reset visual model', 'Reiniciá el modelo visual')}">↺</button></div><p class="model-note">${t('This model plays in your browser, from a recording of its code on the pinned JDK. The lab is real code that runs on your machine.', 'Este modelo se reproduce en tu navegador, desde una grabación de su código en el JDK fijado. El laboratorio es código real que corre en tu máquina.')}</p>${currentTab === 'lab' ? `<div class="lab-context">${labContext()} <a href="${prefix}downloads/java-labs.zip" download>${t('Download kit', 'Descargá el kit')} ↓</a></div>` : ''}</section><section class="inspector" aria-label="${currentTab === 'lab' ? t('Lab activity', 'Actividad de laboratorio') : t('Explanation', 'Explicación')}">${currentTab === 'lab' ? labView() : frameView()}</section>`;
  }
  function controlsHTML(controls) {
    return controls
      .map((c) =>
        c.kind === 'button'
          ? `<button class="btn" data-sim-action="${c.action}">${e(c.label)}</button>`
          : c.kind === 'range'
            ? `<label>${e(c.label)} <input type="range" data-sim="${c.key}" min="${c.min}" max="${c.max}" value="${c.value}" aria-label="${e(c.label)}"><output>${c.value}</output></label>`
            : c.kind === 'text'
              ? `<label>${e(c.label)} <input type="text" data-sim="${c.key}" value="${e(c.value)}" maxlength="40" spellcheck="false"></label>`
              : c.kind === 'toggle'
                ? `<fieldset class="seg"><legend>${e(c.label)}</legend><span class="seg-options">${c.options.map((o) => `<label><input type="radio" name="seg-${c.key}" data-seg="${c.key}" value="${e(JSON.stringify(o.value))}"${o.value === c.value ? ' checked' : ''}><span>${e(o.label)}</span></label>`).join('')}</span></fieldset>`
                : `<label>${e(c.label)} <select data-sim="${c.key}">${c.options.map((x) => `<option ${x === c.value ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`,
      )
      .join('');
  }
  // The text of a scene: its beats, each one a button that shows that moment in the model.
  // The beats of scene i: those of curriculum.js or, once the reader changed the model of the scene on
  // screen, the ones the model tells over that state, when it can (k.story in assets/models.js).
  function storyOf(i) {
    if (i === frame && Object.keys(sim).length) {
      const own = JavaVisuals.render(lesson.visual, i, sim, lang, theme).story;
      if (own) return own;
    }
    return lesson.frames[i].beats;
  }
  function story(f, i) {
    if (!f.beats) return `<p>${gloss(L(f.text))}</p>`;
    // A term is marked once per scene; inside a beat, which is a control, it takes no focus of its own.
    const seen = new Set();
    return `<p class="story">${storyOf(i).map((b, k) => `<span class="beat" role="button" tabindex="0" data-scene="${i}" data-beat="${k}">${gloss(L(b), { seen, inside: true })}</span>`).join(' ')}</p>`;
  }
  function playLabel() {
    return t('Watch the scene', 'Mirá la escena');
  }
  // After a scene was told from its own drawing, the way back to what the reader had changed.
  function restoreButton() {
    return undoSim && undoSim.frame === frame
      ? `<button class="btn" data-action="restore-model" title="${t('The scene was told from its own drawing; this brings back what you had changed', 'La escena se contó desde su propio dibujo; esto vuelve a lo que habías cambiado')}">↩ ${t('Back to my changes', 'Volver a mis cambios')}</button>`
      : '';
  }
  function frameView() {
    const f = lesson.frames[frame];
    return `<div class="frame-label"><span>${t('SCENE', 'ESCENA')} ${frame + 1} / 3</span><div class="steps">${lesson.frames.map((_, i) => `<button class="step-dot ${i === frame ? 'active' : ''}" data-frame="${i}" aria-label="${t('Scene', 'Escena')} ${i + 1}" aria-pressed="${i === frame}"></button>`).join('')}</div></div><h2>${e(L(f.title))}</h2>${story(f, frame)}<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(f.rule))}</div><div class="experiment-tip"><strong>${t('Try the model.', 'Probá el modelo.')}</strong> ${gloss(L(lesson.experiment))}</div><div class="scene-navigation"><button class="btn" data-action="prev" ${frame === 0 ? 'disabled' : ''}>← ${t('Back', 'Atrás')}</button><button class="btn primary" data-action="next">${frame === 2 ? t('Open the lab', 'Abrí el laboratorio') : t('Next scene', 'Siguiente escena')} →</button></div>`;
  }
  function labContext() {
    return lesson.slug === 'before-you-start'
      ? t(
          'Check Docker first. Download and extract the kit, then enter its <strong>labs</strong> folder in step 2. When you finish the course, the cleanup of the kit guide (<strong>labs/README.md</strong>) erases what it left in Docker.',
          'Primero verificá Docker. Descargá y descomprimí el kit; en el paso 2, entrá a su carpeta <strong>labs</strong>. Cuando termines el curso, la limpieza de la guía del kit (<strong>labs/README.md</strong>) borra lo que dejó en Docker.',
        )
      : t(
          'Run one step at a time. The first step opens the terminal of the kit, from the extracted <strong>labs</strong> folder; the rest is typed inside it, where <code>java</code> and <code>javac</code> are the ones of the pinned JDK.',
          'Ejecutá un paso por vez. El primer paso abre la terminal del kit, desde la carpeta <strong>labs</strong> descomprimida; el resto se escribe ahí adentro, donde <code>java</code> y <code>javac</code> son los del JDK fijado.',
        );
  }
  // The kit has no live viewer yet: a lesson has no link to one.
  function labView() {
    const s = lesson.lab[labStep];
    return `<div class="frame-label"><span>${t('STEP', 'PASO')} ${labStep + 1} / ${lesson.lab.length}</span>${visorLink() || '<span>TERMINAL / JDK</span>'}</div>${visorHint()}<h2>${e(L(s.title))}</h2><p>${gloss(L(s.text))}</p><div class="lab-command"><div class="command-title"><span>TERMINAL</span><button data-action="copy">${t('Copy', 'Copiar')} ⧉</button></div><pre><code>${e(s.command)}</code></pre></div>${observeBlock(s)}${commandParts(s)}<div class="scene-navigation"><button class="btn" data-action="prev" ${labStep === 0 ? 'disabled' : ''}>← ${t('Back', 'Atrás')}</button><button class="btn primary" data-action="next">${labStep === lesson.lab.length - 1 ? t('Go to the checkpoint', 'Pasá al control') : t('Next step', 'Siguiente paso')} →</button></div>${labStep === lesson.lab.length - 1 ? labMark() : ''}`;
  }
  // The two marks of a lesson say who states what: the learner marks the lab, because the page
  // cannot see a terminal; the page marks the checkpoint, when every answer of one attempt is right.
  const markNote = () => `<span class="mark-note">${t('You mark it: the site cannot see your terminal.', 'Lo marcás vos: el sitio no ve tu terminal.')}</span>`;
  const labMarked = () => `<span class="eyebrow">✓ ${t('Lab marked as done', 'Laboratorio marcado como hecho')}</span>`;
  function labMark() {
    return `<div class="lab-mark">${progress[lesson.slug]?.lab ? labMarked() : `<button class="btn" data-action="lab-done">${t('Mark the lab as done', 'Marcá el laboratorio como hecho')}</button>`}${markNote()}</div>`;
  }
  // What each part of the command does, line by line, with a drawing of what it connects. A step
  // of several lines opens the first one; the others open on a click.
  function commandParts(s) {
    const lines = window.JAVA_COMMANDS ? window.JAVA_COMMANDS.explainCommand(s.command) : [];
    if (!lines.length) return '';
    const body = (x) => `<div class="cmd-figure">${x.figure[lang]}</div><dl class="cmd-parts">${x.parts.map((p) => `<div><dt><code>${e(p.text)}</code></dt><dd>${gloss(L(p.about))}</dd></div>`).join('')}</dl>${codeBlock(x.line)}`;
    const title = t('What this command does', 'Qué hace este comando');
    return `<section class="cmd-explain" aria-label="${title}"><strong class="cmd-explain-title">${title}</strong>${
      lines.length === 1
        ? `<div class="cmd-line">${body(lines[0])}</div>`
        : lines.map((x, i) => `<details class="cmd-line"${i === 0 ? ' open' : ''}><summary><code>${e(x.line)}</code></summary>${body(x)}</details>`).join('')
    }</section>`;
  }
  // The code a line runs, from assets/code.js, which the build reads from the kit: the method of the
  // lab client that a command calls, and the block of compose.yaml of each service it starts or runs.
  function codeKeys(line) {
    const C = window.JAVA_CODE || {}, keys = [];
    const run = /\brun\s+(?:--rm\s+)?(?:-d\s+)?([\w-]+)(?:\s+([\w-]+))?/.exec(line);
    if (run) keys.push(run[1] === 'lab' ? 'lab:' + run[2] : 'service:' + run[1]);
    // up or start with no service named: the services without a profile, the three brokers.
    const up = /\b(?:up|start|restart)\b(.*)$/.exec(line);
    const named = up ? up[1].trim().split(/\s+/).filter((s) => s && !s.startsWith('-')) : [];
    if (up) keys.push(...(named.length ? named.map((s) => 'service:' + s) : ['service:brokers']));
    return [...new Set(keys)].filter((k) => C[k]);
  }
  // Comments dimmed, as an editor shows them: whole comment lines, and a comment at the end of a line
  // when it starts outside quotes.
  function highlight(c) {
    const mark = c.lang === 'yaml' ? '#' : '//';
    return c.text
      .split('\n')
      .map((l) => {
        if (c.lang === 'java' ? /^\s*(\/\/|\/\*|\*)/.test(l) : /^\s*#/.test(l)) return `<span class="cc">${e(l)}</span>`;
        for (let i = l.indexOf(' ' + mark); i >= 0; i = l.indexOf(' ' + mark, i + 1))
          if ((l.slice(0, i).match(/"/g) || []).length % 2 === 0) return e(l.slice(0, i)) + `<span class="cc">${e(l.slice(i))}</span>`;
        return e(l);
      })
      .join('\n');
  }
  function codeBlock(line) {
    return codeKeys(line)
      .map((key) => {
        const c = window.JAVA_CODE[key];
        return `<details class="cmd-code"><summary>${t('See the code', 'Ver el código')} · <code>${e(c.file.split('/').pop())}</code>, ${t('lines', 'líneas')} ${c.from} ${t('to', 'a')} ${c.to}</summary><div class="cmd-code-body"><button class="btn" data-copy-code="${e(key)}">${t('Copy', 'Copiar')} ⧉</button><pre><code>${highlight(c)}</code></pre></div></details>`;
      })
      .join('');
  }
  // What to observe after the step, in each place it shows: the terminal, the viewer, the console.
  function observeBlock(s) {
    const places = { terminal: t('In the terminal', 'En la terminal'), visor: t('In the viewer', 'En el visor'), console: t('In the console', 'En la consola') };
    return `<div class="expected"><strong>${t('What to observe', 'Qué observar')}</strong>${s.observe.map((o) => `<div class="observe observe-${o.where}"><span class="observe-where">${places[o.where]}</span><p>${gloss(L(o))}</p></div>`).join('')}</div>`;
  }
  function practiceTopic() {
    return '';
  }
  function visorLink() {
    return '';
  }
  function visorHint() {
    return '';
  }
  /* The checkpoint in English while the course is read in Spanish, as in the exam layer and with the
     same choice, which that layer keeps: whoever asked for it there finds it here too. */
  let english = !!window.JavaBank?.load().english;
  const inEnglish = () => lang === 'es' && english;
  const W = (x) => (inEnglish() ? x.en : L(x));
  // The glossary marks the words of the language of the page.
  const rich = (x) => (inEnglish() ? e(x.en) : gloss(L(x)));
  const say = (a, b) => (inEnglish() ? a : t(a, b));
  function quizQuestion(q, qi) {
    const chosen = answers[qi],
      done = chosen !== undefined,
      correct = chosen === q.correct;
    // A wrong option says why it is wrong and invites another try; the right one gets the explanation.
    const why = correct ? null : q.why?.[chosen];
    const feedback = why ? `${rich(why)} <span class="quiz-retry">${say('Try another option.', 'Probá otra opción.')}</span>` : rich(q.explanation);
    const own = inEnglish() ? ' lang="en"' : '';
    return `<div class="quiz-block"><span class="eyebrow">${t('QUESTION', 'PREGUNTA')} ${qi + 1} / ${lesson.quiz.length}</span><div class="quiz-ask"><h2 class="quiz-question"${own}>${e(W(q.question))}</h2>${lang === 'es' ? `<button class="btn" data-quiz-english="${qi}" aria-pressed="${english}">${english ? 'Ver en español' : 'Ver en inglés'}</button>` : ''}</div>${fragmentOf(q) ? `<pre class="quiz-code"><code>${fragmentOf(q).code.replace(/\n$/, '').split('\n').map((line) => (line.startsWith('$ ') ? `<span class="cmd">${e(line)}</span>` : `<span class="ln">${e(line)}</span>\n`)).join('').trimEnd()}</code></pre>` : ''}${q.options.map((o, i) => `<button class="answer ${chosen === i ? (correct ? 'selected' : 'incorrect') : ''}" data-answer="${qi}:${i}" aria-pressed="${chosen === i}"${own}><span class="letter" aria-hidden="${chosen === i}">${chosen === i ? (correct ? '✓' : '✗') : String.fromCharCode(65 + i)}</span>${e(W(o))}</button>`).join('')}${done ? `<div class="quiz-feedback ${correct ? 'right' : 'wrong'}" aria-live="polite"${own}><span class="sr-only">${correct ? say('Correct.', 'Correcto.') : say('Incorrect.', 'Incorrecto.')} </span>${feedback}</div>${q.fragment && (window.JAVA_TRACES || {})[q.fragment] ? `<button class="btn question-model-btn" data-question-model="${qi}">▶ ${t('See it step by step', 'Miralo paso a paso')}</button>` : ''}` : ''}</div>`;
  }
  // The code of a question, as assets/fragments.js has it from the fragment that was run.
  function fragmentOf(q) {
    return q.fragment && window.JAVA_FRAGMENTS ? window.JAVA_FRAGMENTS[q.fragment] : null;
  }
  /* A question opens its model: the recording of its own fragment, with the drawing of the course,
     step by step. It is offered once the question has an answer. */
  /* The recording of a fragment, drawn with what its lesson adds to the drawing: how many steps it
     is walked in, what each one says, and at which one it opens, see, as a beat names it. */
  function modelOf(fragment, visual, see = null) {
    const trace = (window.JAVA_TRACES || {})[fragment];
    // A question can ask for a panel of its own: asks, in its model.
    const model = window.JAVA_MODELS[visual] || {}, shows = see?.show || (model.asks || {})[fragment] || model.show;
    const name = 'question:' + fragment;
    window.JAVA_MODELS[name] = { show: shows, scenes: [{ program: fragment }] };
    const v = JavaVisuals.render(name, 0, {}, lang, theme);
    // A line that evaluates an expression is walked part by part when the lesson shows its tape.
    const keys = trace.kind === 'runs' ? JavaMemory.walk(trace, shows) : [];
    const steps = keys.map((key) => JavaMemory.stepAt(trace, key).s);
    const beat = see && steps.length ? JavaVisuals.beats([{ en: '', es: '', ...see }], lang, theme, { visual: name, frame: 0, sim: {} })[0] : null;
    const caption = (k) => {
      if (!steps.length) return t('The compiler stops this code: there are no steps to walk.', 'El compilador frena este código: no hay pasos que recorrer.');
      const s = steps[k];
      // A program that is a folder is walked command by command.
      if (trace.project) return !k ? t('The files are there, and no command has run yet.', 'Los archivos están, y todavía no corrió ningún comando.') : s.exit ? t(`Command ${k} ends with an error.`, `El comando ${k} termina con un error.`) : t(`Command ${k} has run.`, `Corrió el comando ${k}.`);
      if (!k) return t('The program is about to run its first line.', 'El programa está por ejecutar su primera línea.');
      // A throw is walked frame by frame when the lesson shows how the stack unwinds.
      if (s.thrown && s.left) return s.left === s.thrown.length ? t('No frame is left to ask: the program ends here.', 'No queda ningún marco al que preguntarle: el programa termina acá.') : t(`${s.thrown[s.left - 1][0]} has no catch for it, and its frame goes away.`, `${s.thrown[s.left - 1][0]} no tiene un catch para ella, y su marco se va.`);
      if (s.thrown) return t(`Line ${s.line} throws a ${s.heap.find((o) => o.id === s.flying).type}.`, `La línea ${s.line} tira una ${s.heap.find((o) => o.id === s.flying).type}.`);
      if (s.exception) return t(`Line ${s.line} throws ${s.exception.type}, and nothing catches it: the program ends here.`, `La línea ${s.line} tira ${s.exception.type}, y nada la captura: el programa termina acá.`);
      // With threads, each step says whose turn it was.
      if (s.threads) return JavaMemory.turn(s, t);
      // A pipeline is walked element by element.
      if (keys[k] % 1 && s.pipe) return `${JavaMemory.passed(trace, s, t)}.`;
      if (keys[k] % 1) return t(`Line ${s.line} is running.`, `La línea ${s.line} está corriendo.`);
      if (s.call) return t(`Line ${s.line} calls a method of the program: its frame is open.`, `La línea ${s.line} llama a un método del programa: su marco está abierto.`);
      return t(`Line ${s.line} has just run.`, `La línea ${s.line} acaba de ejecutarse.`);
    };
    return {
      svg: v.svg,
      total: steps.length,
      start: beat ? Math.max(0, keys.indexOf(beat.step)) : 0,
      caption,
      show: (area, k) => {
        if (steps.length) area.querySelectorAll('.mem-step').forEach((g) => g.classList.toggle('off', +g.dataset.step !== keys[k]));
        area.querySelectorAll('.anim-mark').forEach((n) => n.classList.remove('anim-mark'));
        if (beat && keys[k] === beat.step) (beat.mark || []).forEach((m) => area.querySelector(`[data-node="${m}"]`)?.classList.add('anim-mark'));
      },
      bind: (area) => bindObjects(v, area),
    };
  }
  function openQuestionModel(qi) {
    const q = lesson.quiz[qi];
    if (!(window.JAVA_TRACES || {})[q.fragment]) return;
    const m = modelOf(q.fragment, lesson.visual);
    let k = 0;
    dialog(
      t('The question, step by step', 'La pregunta, paso a paso'),
      `<div class="expanded-model question-model" id="qmodel">${m.svg}</div><div class="diagram-tools">${m.total ? `<button class="btn step-btn" data-q-step="-1">◀ ${t('Step', 'Paso')}</button><button class="btn primary step-btn" data-q-step="1">${t('Step', 'Paso')} ▶</button><span class="step-count" id="q-count"></span>` : ''}</div><p id="q-caption" aria-live="polite"></p>`,
    );
    $('#dialog').classList.add('wide-dialog');
    const show = () => {
      m.show($('#qmodel'), k);
      if ($('#q-count')) $('#q-count').textContent = `${t('step', 'paso')} ${k + 1} / ${m.total}`;
      $('#q-caption').textContent = m.caption(k);
    };
    document.querySelectorAll('[data-q-step]').forEach(
      (el) =>
        (el.onclick = () => {
          k = Math.max(0, Math.min(m.total - 1, k + +el.dataset.qStep));
          show();
        }),
    );
    show();
    m.bind($('#qmodel'));
  }
  function quizCompletion() {
    return `<div class="quiz-completion"><span class="eyebrow">${progress[lesson.slug]?.lab ? t('✓ Lab, marked by you', '✓ Laboratorio, marcado por vos') : t('○ Lab', '○ Laboratorio')} &nbsp; ${progress[lesson.slug]?.quiz ? t('✓ Checkpoint, passed', '✓ Control, aprobado') : t('○ Checkpoint', '○ Control')}</span>${reading() ? '' : `<button class="btn" data-tab="lab">${t('Return to lab', 'Volvé al laboratorio')}</button>`}${progress[lesson.slug]?.lab && progress[lesson.slug]?.quiz && lesson.id < course.lessons.length - 1 ? `<a class="btn primary" href="${link(course.lessons[lesson.id + 1])}">${t('Next lesson', 'Siguiente lección')} →</a>` : ''}</div>`;
  }
  // The mark of a passed checkpoint and the attempt in progress, each with its name.
  function quizMark() {
    if (!progress[lesson.slug]?.quiz) return '';
    return `<div class="quiz-mark"><span class="eyebrow">${t('YOUR MARK', 'TU MARCA')}</span><p class="quiz-mark-title">✓ ${t('Checkpoint passed', 'Control aprobado')}</p><p class="mark-note">${t('You passed it once. A new attempt does not change the mark.', 'Lo aprobaste una vez. Un intento nuevo no cambia la marca.')}</p></div><span class="eyebrow quiz-attempt">${t('THIS ATTEMPT', 'ESTE INTENTO')}</span>`;
  }
  function quizView() {
    const total = lesson.quiz.length,
      right = lesson.quiz.filter((q, i) => answers[i] === q.correct).length,
      answered = Object.keys(answers).length;
    const headline =
      answered === 0
        ? t('Make a prediction.', 'Hacé una predicción.')
        : right === total
          ? t('Every distinction, named.', 'Todas las distinciones, nombradas.')
          : answered < total
            ? t('Keep going.', 'Seguí.')
            : t('Revisit the boundaries you missed.', 'Revisá los límites que fallaste.');
    return `<div class="quiz-layout"><section><span class="eyebrow">${t('RETRIEVE IT. THEN EXPLAIN IT.', 'RECORDALO. DESPUÉS EXPLICALO.')}</span>${lesson.quiz.map(quizQuestion).join('')}${quizCompletion()}</section><aside class="feedback">${quizMark()}<p class="quiz-score" aria-live="polite">${right} / ${total}</p><h2>${headline}</h2><p>${t('Choose an answer before looking back at the model. The explanation matters more than the score; a wrong answer can be tried again.', 'Elegí una respuesta antes de volver al modelo. La explicación importa más que el puntaje; una respuesta incorrecta se puede volver a intentar.')}</p><p>${t('Afterward, explain your answers aloud as if you were teaching a teammate.', 'Después, explicá tus respuestas en voz alta como si se las enseñaras a alguien de tu equipo.')}</p>${reading() ? '' : `<button class="btn" data-tab="learn">${t('Revisit the model', 'Volvé al modelo')} ↗</button>`}</aside></div>`;
  }
  function documentView() {
    const data = JavaVisuals.render(lesson.visual, frame, sim, lang, theme);
    const sections = [
      ['model', t('Model', 'Modelo')],
      ['learn', t('Understand', 'Entendé')],
      ['lab', t('Lab', 'Laboratorio')],
      ['check', t('Checkpoint', 'Control')],
      ...(examTab ? [['exam', t('Exam', 'Examen')]] : []),
      ['sources', t('Go deeper', 'Profundizá')],
    ];
    const heading = `<div class="lesson-heading"><div>${headingTop()}<h1>${e(L(lesson.title))}</h1><p>${gloss(L(lesson.intro))}</p></div><span class="lesson-number" aria-hidden="true">${String(lesson.id).padStart(2, '0')}</span></div><nav class="doc-nav" aria-label="${t('Lesson sections', 'Secciones de la lección')}">${sections.map(([a, b]) => `<a href="#doc-${a}">${b}</a>`).join('')}</nav>`;
    const model = `<section class="doc-section doc-model" id="doc-model" aria-label="${t('Interactive model', 'Modelo interactivo')}"><div class="scene-top"><span><i class="live-dot"></i>${t('ILLUSTRATIVE MODEL', 'MODELO ILUSTRATIVO')}</span><span>${t('Select an object to inspect', 'Seleccioná un objeto para inspeccionar')}</span></div><div class="diagram" id="diagram">${data.svg}</div><div class="diagram-tools">${controlsHTML(data.controls)}<button class="btn" data-action="animate" title="${t('Watch the model tell this scene, beat by beat', 'Mirá cómo el modelo cuenta esta escena, paso a paso')}">▶ ${playLabel()}</button><button class="btn step-btn" data-anim-step="-1" aria-label="${t('Previous step', 'Paso anterior')}">◀ ${t('Step', 'Paso')}</button><button class="btn primary step-btn" data-anim-step="1" aria-label="${t('Next step', 'Paso siguiente')}">${t('Step', 'Paso')} ▶</button><span class="step-count"></span>${restoreButton()}<button class="btn" data-action="expand" aria-label="${t('Expand the visual model', 'Ampliá el modelo visual')}" title="${t('Expand the visual model', 'Ampliá el modelo visual')}">⤢</button><button class="btn" data-action="reset-model" title="${t('Reset visual model', 'Reiniciá el modelo visual')}">↺</button></div><div class="doc-scenes"><span>${t('SCENE', 'ESCENA')} ${frame + 1} / 3</span>${lesson.frames.map((_, i) => `<button class="step-dot ${i === frame ? 'active' : ''}" data-frame="${i}" aria-label="${t('Scene', 'Escena')} ${i + 1}" aria-pressed="${i === frame}"></button>`).join('')}<span>${e(L(lesson.frames[frame].title))}</span></div><p class="model-note">${t('This model plays in your browser, from a recording of its code on the pinned JDK. The lab is real code that runs on your machine.', 'Este modelo se reproduce en tu navegador, desde una grabación de su código en el JDK fijado. El laboratorio es código real que corre en tu máquina.')}</p></section>`;
    const learn = `<section class="doc-section" id="doc-learn"><h2 class="doc-title">${t('Understand', 'Entendé')}</h2>${lesson.frames.map((f, i) => `<article class="doc-frame"><span class="eyebrow">${t('SCENE', 'ESCENA')} ${i + 1} / 3</span><h3>${e(L(f.title))}</h3>${f.beats ? `<button class="btn play-scene" data-play-scene="${i}">▶ ${t('Watch the scene', 'Mirá la escena')}</button>` : ''}${story(f, i)}<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(f.rule))}</div></article>`).join('')}<div class="experiment-tip"><strong>${t('Try the model.', 'Probá el modelo.')}</strong> ${gloss(L(lesson.experiment))}</div></section>`;
    const lab = `<section class="doc-section" id="doc-lab"><h2 class="doc-title">${t('Lab', 'Laboratorio')}</h2><div class="lab-context">${labContext()} <a href="${prefix}downloads/java-labs.zip" download>${t('Download kit', 'Descargá el kit')} ↓</a> ${visorLink()}</div>${visorHint()}${lesson.lab.map((st, i) => `<article class="doc-step"><span class="eyebrow">${t('STEP', 'PASO')} ${i + 1} / ${lesson.lab.length}</span><h3>${e(L(st.title))}</h3><p>${gloss(L(st.text))}</p><div class="lab-command"><div class="command-title"><span>TERMINAL</span><button data-copy="${i}">${t('Copy', 'Copiar')} ⧉</button></div><pre><code>${e(st.command)}</code></pre></div>${observeBlock(st)}${commandParts(st)}</article>`).join('')}<div class="lab-done">${progress[lesson.slug]?.lab ? labMarked() : `<button class="btn primary" data-action="lab-done">${t('I ran & understood it', 'Lo ejecuté y entendí')} ✓</button>`}${markNote()}</div></section>`;
    const check = `<section class="doc-section" id="doc-check"><h2 class="doc-title">${t('Checkpoint', 'Control')}</h2>${quizView()}</section>`;
    const exam = examTab ? `<section class="doc-section" id="doc-exam"><h2 class="doc-title">${t('Exam', 'Examen')}</h2><div class="reference-wrap">${practice.lessonView(lesson)}</div></section>` : '';
    const sources = `<section class="doc-section" id="doc-sources"><h2 class="doc-title">${t('Go deeper', 'Profundizá')}</h2><div class="reference-wrap">${sourcesView()}</div></section>`;
    return `<div class="workspace"><main class="lesson-main document" id="main" tabindex="-1">${heading}${model}${learn}${lab}${check}${exam}${sources}</main></div>`;
  }
  function sourcesView() {
    const source = refs.sources[lesson.source];
    return `<section class="source-card"><span class="eyebrow">${t('PRIMARY REFERENCE', 'REFERENCIA PRIMARIA')}</span><h2>${t('Follow the idea to its source.', 'Seguí la idea hasta su fuente.')}</h2><p>${t(`Course baseline: Java SE 21, on JDK ${course.jdk}. Official references were checked on ${dateText()}. The lessons are written independently, from the specification and the API documentation; no question of the real exam is used.`, `Base del curso: Java SE 21, sobre el JDK ${course.jdk}. Referencias oficiales verificadas el ${dateText()}. Las lecciones son originales, escritas desde la especificación y la documentación de la API; no se usa ninguna pregunta del examen real.`)}</p><a href="${source[1]}" target="_blank" rel="noopener noreferrer">${e(source[0])} ↗</a>${(refs.further?.[lesson.slug] || []).map(([title, url]) => `<br><a href="${url}" target="_blank" rel="noopener noreferrer">${e(title)} ↗</a>`).join('')}</section><section class="source-card"><h2>${t('Read the experiment itself.', 'Leé el experimento por dentro.')}</h2><p>${t('Every program of the lab is in the kit, under labs/lessons, with the record of what the pinned JDK did with it: what it printed, which exception it threw or which error the compiler gave. The models of this lesson are drawn from recordings of real runs.', 'Cada programa del laboratorio está en el kit, en labs/lessons, con el registro de lo que el JDK fijado hizo con él: qué imprimió, qué excepción tiró o qué error dio el compilador. Los modelos de esta lección se dibujan desde grabaciones de corridas reales.')}</p><a href="${prefix}labs/compose.yaml" download>compose.yaml ↓</a> &nbsp; <a href="${prefix}downloads/java-labs.zip" download>${t('Complete lab kit', 'Kit completo')} ↓</a></section><section class="source-card"><h2>${t('Make it stick.', 'Hacé que te quede.')}</h2><p>${t('Before each command, predict its ending: the compiler stops it, it throws an exception, or it prints, and what. Keep a small notebook: prediction, observed result and the rule that explains it. Repeat the lab after a day without reading the steps first.', 'Antes de cada comando, predecí su final: lo frena el compilador, tira una excepción o imprime, y qué. Llevá un cuaderno breve: predicción, resultado observado y la regla que lo explica. Repetí el laboratorio al día siguiente sin leer primero los pasos.')}</p><button class="btn" data-action="glossary">${t('Explore the visual glossary', 'Explorá el glosario visual')} →</button></section><section class="source-card forum-card"><span class="eyebrow">${t('DISCUSSION', 'DISCUSIÓN')}</span><h2>${t('Talk about this lesson.', 'Hablá de esta lección.')}</h2><p>${t('Questions, what you observed, what did not match the model. The thread of this lesson lives in GitHub Discussions; reading is open, posting needs a GitHub account. Nothing is loaded from the forum until you open it.', 'Preguntas, lo que observaste, lo que no coincidió con el modelo. El hilo de esta lección vive en GitHub Discussions; leer es abierto, publicar pide una cuenta de GitHub. No se carga nada del foro hasta que lo abrís.')}</p><div class="forum" id="forum"><button class="btn primary" data-action="forum">${t('Open the discussion', 'Abrir la discusión')} →</button></div></section>`;
  }
  function render() {
    document.documentElement.lang = lang === 'es' ? 'es-AR' : 'en';
    document.documentElement.dataset.theme = theme;
    document.title = about
      ? t('The exam', 'El examen') + ' · Java SE 21 Developer'
      : covering
        ? t('The coverage matrix', 'La matriz de cobertura') + ' · Java SE 21 Developer'
      : practising
        ? practice.title() + ' · Java SE 21 Developer'
      : home
        ? t('Java SE 21 Developer. A visual guide to exam 1Z0-830', 'Java SE 21 Developer. Una guía visual del examen 1Z0-830')
        : L(lesson.title) + ' · Java SE 21 Developer';
    const scrolled = window.scrollY;
    stopAnimation();
    $('#app').innerHTML =
      `<a class="skip-link" href="#main">${t('Skip to lesson', 'Ir a la lección')}</a><div class="shell">${header()}${about ? aboutView() : covering ? coverageView() : practising ? practice.screen() : home ? homeView() : mainView()}${footer()}</div><dialog class="dialog" id="dialog"></dialog><div class="sr-only" aria-live="polite" id="announce"></div>`;
    bind();
    fitLessons();
    // The reading skin scrolls the document; a re-render must not send the reader back to the top.
    if (theme === 'reading' && scrolled) window.scrollTo(0, scrolled);
  }
  function updateURL() {
    if (!lesson && !practising) return;
    const u = new URL(location.href);
    u.searchParams.set('lang', lang);
    u.searchParams.set('theme', theme);
    if (lesson) u.searchParams.set('view', currentTab);
    if (lesson && currentTab === 'learn') u.searchParams.set('step', frame);
    else u.searchParams.delete('step');
    try {
      history.replaceState({}, '', u);
    } catch {}
  }
  function updatePanel() {
    inspected = null;
    render();
    updateURL();
  }
  function bind() {
    if (document.querySelector('[data-home-prev]'))
      document.querySelector('[data-home-prev]').onclick = () => {
        homeUnit = (homeUnit + course.units.length - 1) % course.units.length;
        render();
      };
    if (document.querySelector('[data-home-next]'))
      document.querySelector('[data-home-next]').onclick = () => {
        homeUnit = (homeUnit + 1) % course.units.length;
        render();
      };
    document
      .querySelectorAll('[data-theme-pick]')
      .forEach((el) => (el.onchange = () => setTheme(el.value)));
    document
      .querySelectorAll('[data-copy]')
      .forEach((el) => (el.onclick = () => copyText(lesson.lab[+el.dataset.copy].command)));
    document.querySelectorAll('[data-copy-code]').forEach((el) => (el.onclick = () => copyText(window.JAVA_CODE[el.dataset.copyCode].text)));
    // The link opens the viewer in a new tab as usual; the page only adds the hint beside it.
    document.querySelectorAll('.visor-link').forEach((el) => {
      const show = () => {
        visorOpened = true;
        document.querySelectorAll('.visor-hint').forEach((h) => (h.hidden = false));
      };
      el.onclick = show;
      el.onauxclick = (event) => event.button === 1 && show();
    });
    // Closed, the note stays away until the link is used again.
    document.querySelectorAll('[data-visor-close]').forEach(
      (el) =>
        (el.onclick = () => {
          visorOpened = false;
          document.querySelectorAll('.visor-hint').forEach((h) => (h.hidden = true));
          document.querySelector('.visor-link')?.focus();
        }),
    );
    document.querySelectorAll('[data-lang]').forEach(
      (el) =>
        (el.onclick = () => {
          lang = el.dataset.lang;
          save();
          render();
          updateURL();
        }),
    );
    document.querySelectorAll('[data-tab]').forEach(
      (el) =>
        (el.onclick = () => {
          currentTab = el.dataset.tab;
          surface = currentTab === 'lab' ? 'notes' : 'visual';
          updatePanel();
        }),
    );
    document.querySelectorAll('[data-question-model]').forEach((el) => (el.onclick = () => openQuestionModel(+el.dataset.questionModel)));
    bindBeats();
    // The steps of the scene on screen, one beat at a time, without leaving the model.
    document.querySelectorAll('[data-anim-step]').forEach(
      (el) =>
        (el.onclick = () => {
          const d = +el.dataset.animStep;
          if (!anim) return playScene(frame, 0);
          moment(Math.max(0, Math.min(anim.moments.length - 1, anim.i + d)));
        }),
    );
    document.querySelectorAll('[data-play-scene]').forEach((el) => (el.onclick = () => playScene(+el.dataset.playScene, 0)));
    document.querySelectorAll('[data-frame]').forEach(
      (el) =>
        (el.onclick = () => {
          frame = +el.dataset.frame;
          sim = {};
          updatePanel();
          playScene(frame, 0);
        }),
    );
    document.querySelectorAll('[data-surface]').forEach((el) => {
      if (el.tagName === 'BUTTON')
        el.onclick = () => {
          surface = el.dataset.surface;
          updatePanel();
        };
    });
    document.querySelectorAll('[data-quiz-english]').forEach(
      (el) =>
        (el.onclick = () => {
          english = !english;
          if (window.JavaBank) window.JavaBank.save({ ...window.JavaBank.load(), english });
          const top = $('#lesson-panel')?.scrollTop || 0;
          render();
          const panel = $('#lesson-panel');
          if (panel) panel.scrollTop = top;
          $(`[data-quiz-english="${el.dataset.quizEnglish}"]`)?.focus({ preventScroll: true });
        }),
    );
    document.querySelectorAll('[data-answer]').forEach(
      (el) =>
        (el.onclick = () => {
          const [qi, choice] = el.dataset.answer.split(':').map(Number);
          answers[qi] = choice;
          // Before the mark of the checkpoint is written: it says whether this was the first time.
          const told = qi === 0 && noteFirst(choice === lesson.quiz[0].correct) && stateOf(lesson) === 'known';
          if (lesson.quiz.every((q, i) => answers[i] === q.correct)) {
            progress[lesson.slug] = { ...progress[lesson.slug], quiz: true };
            save();
          }
          // The page is drawn again: the panel keeps its scroll and the chosen option keeps the focus.
          const top = $('#lesson-panel')?.scrollTop || 0;
          render();
          const panel = $('#lesson-panel');
          if (panel) panel.scrollTop = top;
          $(`[data-answer="${qi}:${choice}"]`)?.focus({ preventScroll: true });
          if (told && stateOf(lesson) === 'known') announce(t('This lesson is known: you can skip it.', 'Esta lección queda sabida: podés saltearla.'));
        }),
    );
    document
      .querySelectorAll('[data-action]')
      .forEach((el) => (el.onclick = () => action(el.dataset.action)));
    document.querySelectorAll('[data-sim-action]').forEach(
      (el) =>
        (el.onclick = () => {
          const a = el.dataset.simAction;
          // A scene's model can start from a state of its own: the action moves from there.
          Object.assign(sim, { ...JavaVisuals.render(lesson.visual, frame, sim, lang, theme).values, ...sim });
          undoSim = null;
          sim[a] = (sim[a] || 0) + 1;
          refreshModel();
        }),
    );
    document.querySelectorAll('[data-sim]').forEach(
      (el) =>
        (el.oninput = () => {
          undoSim = null;
          sim[el.dataset.sim] = el.type === 'range' ? +el.value : el.value;
          const out = el.nextElementSibling;
          if (out?.tagName === 'OUTPUT') out.textContent = el.value;
          refreshSVG();
        }),
    );
    document.querySelectorAll('[data-seg]').forEach(
      (el) =>
        (el.onchange = () => {
          undoSim = null;
          const key = el.dataset.seg;
          sim[key] = JSON.parse(el.value);
          const scenes = (window.JAVA_MODELS[lesson.visual] || {}).scenes;
          if (!scenes) return refreshSVG();
          // In a scene of memory, another option is another program: another recording with its
          // own story, told from its first beat. The option of the scene itself is the scene.
          if (sim[key] === scenes[frame]?.program) delete sim[key];
          updatePanel();
          playScene(frame, 0);
          document.querySelector(`[data-seg="${key}"]:checked`)?.focus();
        }),
    );
    if ($('#unit-select'))
      $('#unit-select').onchange = (event) => {
        location.href = link(course.lessons.find((l) => l.unit === +event.target.value));
      };
    bindObjects();
    if (practising) practice.bind();
  }
  function bindObjects(model = null, target = null) {
    (target || document).querySelectorAll('[data-node]').forEach((el) => {
      el.onclick = () => inspect(el.dataset.node, model, target, el);
      el.onkeydown = (event) => {
        if (['Enter', ' '].includes(event.key)) {
          event.preventDefault();
          inspect(el.dataset.node, model, target, el);
        }
      };
    });
  }
  function refreshSVG() {
    const v = JavaVisuals.render(lesson.visual, frame, sim, lang, theme);
    $('#diagram').innerHTML = v.svg;
    bindObjects();
    refreshStory();
  }
  // The text of the scene follows the model when the model tells it over what the reader changed.
  function refreshStory() {
    const told = document.querySelector(`.beat[data-scene="${frame}"]`)?.closest('.story');
    if (!told) return;
    told.outerHTML = story(lesson.frames[frame], frame);
    bindBeats();
  }
  // ------------------------------------------------------------------ the story of a scene
  // The beats of the scene on screen, from JavaVisuals.beats(): in each one a token moves from one
  // place of the model to another, what the beat adds is drawn, a bubble beside it says what
  // happens and the text of the scene marks the beat. With reduced motion nothing moves by itself:
  // the token jumps and the bubble steps on a click.
  let anim = null;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  function stopAnimation() {
    if (!anim) return;
    clearTimeout(anim.fade);
    anim.layer.remove();
    anim.bubble.remove();
    anim.svg.querySelectorAll('.anim-mark').forEach((n) => n.classList.remove('anim-mark'));
    document.querySelectorAll('.beat.active').forEach((n) => n.classList.remove('active'));
    anim = null;
  }
  // A token that travels once between two objects of the model, in the color of the one it reaches;
  // nothing when the model has no such objects or the reader asked for reduced motion.
  function flash(label, from, to) {
    const svg = $('#diagram svg');
    const box = (id) => svg?.querySelector(`[data-node="${id}"] rect`);
    if (!box(from) || !box(to) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const mid = (r) => [Number(r.getAttribute('x')) + Number(r.getAttribute('width')) / 2, Number(r.getAttribute('y')) + Number(r.getAttribute('height')) / 2];
    const [x1, y1] = mid(box(from)), [x2, y2] = mid(box(to));
    const g = document.createElementNS(SVG_NS, 'g'), w = 16 + label.length * 7.2;
    g.setAttribute('class', 'anim-token');
    g.innerHTML = `<rect x="${-w / 2}" y="-12" width="${w}" height="24" rx="12" fill="${box(to).getAttribute('stroke') || '#21664e'}"/><text y="4.5" text-anchor="middle">${e(label)}</text>`;
    g.style.transform = `translate(${x1}px, ${y1}px)`;
    svg.appendChild(g);
    g.getBoundingClientRect();
    g.style.transform = `translate(${x2}px, ${y2}px)`;
    setTimeout(() => g.classList.add('arrived'), 1200);
    setTimeout(() => g.remove(), 2000);
  }
  function sceneMoments() {
    return JavaVisuals.beats(storyOf(frame) || [], lang, theme, { visual: lesson.visual, frame, sim });
  }
  // Shows a scene of the story from one of its beats; a scene that is not on screen is drawn first.
  function playScene(i, beat) {
    // Another scene starts from its own drawing. In the scene on screen, a model the reader changed
    // keeps that state when the model can tell the scene over it, and its text follows; otherwise the
    // model goes back to the drawing of the scene, and the reader can return to the changes.
    const changed = Object.keys(sim).length > 0;
    if (i !== frame) {
      frame = i;
      sim = {};
      undoSim = null;
      updatePanel();
    } else if (lesson.frames[i].beats && changed) {
      if (!JavaVisuals.render(lesson.visual, i, sim, lang, theme).story) {
        undoSim = { state: { ...sim }, frame };
        sim = {};
      }
      updatePanel();
    }
    if (!lesson.frames[frame].beats) return;
    // On a phone the model and the text take turns: a beat brings the model back.
    if (surface === 'notes' && !$('#diagram')?.offsetParent) {
      surface = 'visual';
      updatePanel();
    }
    animate($('#diagram'), beat);
  }
  function animate(area, start = 0) {
    stopAnimation();
    const svg = area && area.querySelector('svg');
    const moments = svg ? sceneMoments() : [];
    if (!moments.length) return;
    area.querySelector('.object-info')?.remove();
    const layer = document.createElementNS(SVG_NS, 'g');
    layer.setAttribute('class', 'anim-layer');
    svg.appendChild(layer);
    const bubble = document.createElement('div');
    bubble.className = 'anim-bubble';
    area.appendChild(bubble);
    anim = { moments, layer, bubble, svg, area };
    moment(Math.max(0, Math.min(moments.length - 1, start)));
  }
  // A place of the model: a point of its drawing, or the centre of one of its objects.
  function place(p) {
    if (Array.isArray(p)) return p;
    const r = anim.svg.querySelector(`[data-node="${p}"] rect`);
    if (!r) return [380, 230];
    return [Number(r.getAttribute('x')) + Number(r.getAttribute('width')) / 2, Number(r.getAttribute('y')) + Number(r.getAttribute('height')) / 2];
  }
  function moment(i) {
    const a = anim;
    if (!a) return;
    clearTimeout(a.fade);
    const m = a.moments[i], total = a.moments.length;
    a.i = i;
    // A scene of memory is drawn once with every step of its recording: the moment shows its own.
    if (m.step !== undefined) a.svg.querySelectorAll('.mem-step').forEach((g) => g.classList.toggle('off', +g.dataset.step !== m.step));
    document.querySelectorAll('.step-count').forEach((n) => (n.textContent = `${t('step', 'paso')} ${i + 1} / ${total}`));
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // What the earlier moments added stays, so a moment can be reached from any other.
    a.layer.innerHTML = a.moments.slice(0, i + 1).map((x) => x.add || '').join('');
    a.svg.querySelectorAll('.anim-mark').forEach((n) => n.classList.remove('anim-mark'));
    (m.mark || []).forEach((id) => a.svg.querySelector(`[data-node="${id}"]`)?.classList.add('anim-mark'));
    // The text of the scene marks the beat being shown.
    document.querySelectorAll('.beat').forEach((n) => n.classList.toggle('active', +n.dataset.scene === frame && +n.dataset.beat === i));
    // The beat being shown stays in sight in its column, without moving the page.
    const shown = document.querySelector('.beat.active'), column = shown?.closest('.inspector');
    if (shown && column && column.scrollHeight > column.clientHeight) column.scrollTop = Math.max(0, shown.offsetTop - column.offsetTop - 60);
    // A token whose moment draws what it brings leaves once it arrives; with reduced motion it is not drawn.
    if (m.token && !(still && m.add)) {
      const [x1, y1] = place(m.token.from), [x2, y2] = place(m.token.to);
      const g = document.createElementNS(SVG_NS, 'g');
      const w = 16 + m.token.label.length * 7.2;
      g.setAttribute('class', 'anim-token');
      g.innerHTML = `<rect x="${-w / 2}" y="-12" width="${w}" height="24" rx="12" fill="${m.token.color}"/><text y="4.5" text-anchor="middle">${e(m.token.label)}</text>`;
      g.style.transform = `translate(${still ? x2 : x1}px, ${still ? y2 : y1}px)`;
      a.layer.appendChild(g);
      if (!still) {
        g.getBoundingClientRect();
        g.style.transform = `translate(${x2}px, ${y2}px)`;
        if (m.add) a.fade = setTimeout(() => g.classList.add('arrived'), 1400);
      }
    }
    a.bubble.innerHTML = `<p>${gloss(m.text)}</p><div class="anim-bar"><span>${i + 1} / ${total}</span><button type="button" data-anim="prev" aria-label="${t('Previous moment', 'Momento anterior')}" ${i === 0 ? 'disabled' : ''}>‹</button><button type="button" data-anim="next" aria-label="${i === total - 1 ? t('Play it again', 'Verla de nuevo') : t('Next moment', 'Momento siguiente')}">${i === total - 1 ? '↺' : '›'}</button><button type="button" data-anim="close" aria-label="${t('Close the animation', 'Cerrá la animación')}">×</button></div>`;
    a.bubble.querySelector('[data-anim="prev"]').onclick = () => moment(i - 1);
    a.bubble.querySelector('[data-anim="next"]').onclick = () => moment(i === total - 1 ? 0 : i + 1);
    a.bubble.querySelector('[data-anim="close"]').onclick = stopAnimation;
    // The bubble goes beside the object it talks about, wherever it covers least of that object, of
    // what the beat marks and of what the animation has drawn.
    const at = m.at || (m.token && m.token.to) || [380, 230];
    const [x, y] = place(at);
    const ctm = a.svg.getScreenCTM(), box = a.area.getBoundingClientRect();
    a.bubble.dataset.at = typeof at === 'string' ? at : '';
    if (ctm) {
      const sx = ctm.a * x + ctm.e - box.left, sy = ctm.d * y + ctm.f - box.top;
      // The object the bubble talks about: the bubble goes beside it, never on it.
      const node = typeof at === 'string' ? a.svg.querySelector(`[data-node="${at}"]`) : null;
      // An object and its label, when the object has no text of its own and its label is drawn right after it.
      const whole = (n) => {
        const r = n.getBoundingClientRect(), l = n.nextElementSibling;
        if (n.querySelector('text') || !l || l.tagName !== 'text') return r;
        const q = l.getBoundingClientRect();
        return { left: Math.min(r.left, q.left), right: Math.max(r.right, q.right), top: Math.min(r.top, q.top), bottom: Math.max(r.bottom, q.bottom) };
      };
      const own = node ? whole(node) : { left: sx + box.left - 12, right: sx + box.left + 12, top: sy + box.top - 12, bottom: sy + box.top + 12 };
      const obj = { left: own.left - box.left, right: own.right - box.left, top: own.top - box.top, bottom: own.bottom - box.top };
      // What the bubble must not cover: what the beats drew, and the token where it arrives, which
      // counts ten times as much.
      const drawn = [...a.layer.children].filter((n) => !n.classList.contains('anim-token')).map((n) => [n.getBoundingClientRect(), 1]);
      // The object it talks about counts ten times, and each object the beat marks six.
      drawn.push([own, 10]);
      a.svg.querySelectorAll('.anim-mark').forEach((n) => n !== node && drawn.push([whole(n), 6]));
      if (m.token) {
        // A margin of 4 units keeps the bubble from even touching it.
        const [tx, ty] = place(m.token.to), tw = 12 + m.token.label.length * 3.6;
        drawn.push([{ left: ctm.a * (tx - tw) + ctm.e, right: ctm.a * (tx + tw) + ctm.e, top: ctm.d * (ty - 16) + ctm.f, bottom: ctm.d * (ty + 16) + ctm.f }, 10]);
      }
      // Under the object, over it, to its right or to its left, then a corner of the model: the first
      // that covers least. When every place covers something, a wider bubble is shorter and may fit.
      let best = null;
      for (const width of [340, 440, 540, 640, box.width]) {
        a.bubble.style.width = Math.min(width, box.width - 16) + 'px';
        const bw = a.bubble.offsetWidth, bh = a.bubble.offsetHeight;
        const covered = ([left, top]) => drawn.reduce((s, [r, w]) => s + w * Math.max(0, Math.min(r.right - box.left, left + bw) - Math.max(r.left - box.left, left)) * Math.max(0, Math.min(r.bottom - box.top, top + bh) - Math.max(r.top - box.top, top)), 0);
        const cx = (v) => Math.max(8, Math.min(v, box.width - bw - 8)), cy = (v) => Math.max(8, Math.min(v, box.height - bh - 8));
        const mx = (obj.left + obj.right) / 2, my = (obj.top + obj.bottom) / 2;
        for (const p of [[cx(mx - bw / 2), cy(obj.bottom + 12)], [cx(mx - bw / 2), cy(obj.top - bh - 12)], [cx(obj.right + 12), cy(my - bh / 2)], [cx(obj.left - bw - 12), cy(my - bh / 2)], [cx(8), cy(8)], [cx(box.width), cy(8)], [cx(8), cy(box.height)], [cx(box.width), cy(box.height)]]) {
          const c = covered(p);
          if (!best || c < best.c) best = { p, c, width: a.bubble.style.width };
        }
        if (best.c === 0) break;
      }
      a.bubble.style.width = best.width;
      a.bubble.style.left = best.p[0] + 'px';
      a.bubble.style.top = best.p[1] + 'px';
    }
    // The bubble stays in sight, also below a header that sticks to the top of the page.
    const head = document.querySelector('header');
    const cover = head && getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0;
    a.bubble.style.scrollMarginTop = cover + 8 + 'px';
    a.bubble.style.scrollMarginBottom = '8px';
    a.bubble.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
    $('#announce').textContent = m.text;
  }
  function bindBeats() {
    document.querySelectorAll('.beat').forEach((el) => {
      el.onclick = () => playScene(+el.dataset.scene, +el.dataset.beat);
      el.onkeydown = (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        playScene(+el.dataset.scene, +el.dataset.beat);
      };
    });
  }
  function refreshModel() {
    stopAnimation();
    const focused = document.activeElement?.dataset.simAction;
    const v = JavaVisuals.render(lesson.visual, frame, sim, lang, theme);
    $('#diagram').innerHTML = v.svg;
    bindObjects();
    refreshStory();
    if (focused) document.querySelector(`[data-sim-action="${focused}"]`)?.focus();
  }
  function inspect(key, model = null, area = null, el = null) {
    const v = model || aboutModel || JavaVisuals.render(lesson.visual, frame, sim, lang, theme),
      text = v.details[key];
    if (!text) return;
    const target = area || $('#dialog[open] .expanded-model') || $('#diagram');
    target.querySelector('.object-info')?.remove();
    const div = document.createElement('div');
    div.className = 'object-info';
    div.innerHTML = `${gloss(text)}<button aria-label="${t('Close details', 'Cerrá los detalles')}">×</button>`;
    target.appendChild(div);
    // The text goes at the bottom of the model, or at the top when the bottom would cover the object it describes.
    if (el) {
      const o = el.getBoundingClientRect();
      const over = () => {
        const r = div.getBoundingClientRect();
        return Math.max(0, Math.min(o.right, r.right) - Math.max(o.left, r.left)) * Math.max(0, Math.min(o.bottom, r.bottom) - Math.max(o.top, r.top));
      };
      const below = over();
      if (below > 0) {
        div.style.top = '14px';
        div.style.bottom = 'auto';
        if (over() >= below) {
          div.style.top = '';
          div.style.bottom = '';
        }
      }
    }
    div.querySelector('button').onclick = () => div.remove();
    $('#announce').textContent = text;
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast(t('Copied to clipboard', 'Copiado al portapapeles'));
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      toast(
        ok
          ? t('Copied to clipboard', 'Copiado al portapapeles')
          : t(
              'Select and copy the command text manually.',
              'Seleccioná y copiá el comando manualmente.',
            ),
      );
    }
  }
  async function action(a) {
    if (a === 'animate') return playScene(frame, 0);
    if (a === 'try-first') {
      // The reading skin has the checkpoint further down in the same page.
      if (reading()) $('#doc-check')?.scrollIntoView({ block: 'start' });
      else {
        currentTab = 'check';
        updatePanel();
      }
      $('[data-answer]')?.focus({ preventScroll: true });
      return;
    }
    if (reading() && (a === 'next' || a === 'prev')) {
      // In the reading skin the arrows only move the model between its three scenes.
      frame = Math.max(0, Math.min(2, frame + (a === 'next' ? 1 : -1)));
      sim = {};
      updatePanel();
      playScene(frame, 0);
      return;
    }
    if (a === 'lab-done') {
      progress[lesson.slug] = { ...progress[lesson.slug], lab: true };
      save();
      // The page is drawn again: the panel stays where the mark is.
      const top = $('.inspector')?.scrollTop || 0;
      updatePanel();
      const panel = $('.inspector');
      if (panel) panel.scrollTop = top;
      return;
    }
    if (a === 'next') {
      // Arriving at a scene plays its story.
      const scene = currentTab === 'learn' && frame < 2;
      if (currentTab === 'learn') {
        if (frame < 2) {
          frame++;
          sim = {};
        } else {
          currentTab = 'lab';
          surface = 'notes';
        }
      } else if (currentTab === 'lab') {
        // Moving on marks nothing: the lab is marked only with its own button.
        if (labStep < lesson.lab.length - 1) labStep++;
        else currentTab = 'check';
      }
      updatePanel();
      if (scene) playScene(frame, 0);
    } else if (a === 'prev') {
      if (currentTab === 'learn') frame = Math.max(0, frame - 1);
      if (currentTab === 'lab') labStep = Math.max(0, labStep - 1);
      updatePanel();
      if (currentTab === 'learn') playScene(frame, 0);
    } else if (a === 'reset-model') {
      sim = {};
      undoSim = null;
      updatePanel();
    } else if (a === 'restore-model') {
      if (undoSim) sim = undoSim.state;
      undoSim = null;
      stopAnimation();
      updatePanel();
    } else if (a === 'copy') {
      copyText(lesson.lab[labStep].command);
    } else if (a === 'glossary') {
      glossaryIndex = 0;
      glossarySearch = '';
      openGlossary();
    } else if (a === 'expand') {
      const v = JavaVisuals.render(lesson.visual, frame, sim, lang, theme);
      dialog(
        L(lesson.title),
        '<div class="expanded-model">' + v.svg + '</div><p>' + gloss(L(lesson.experiment)) + '</p>',
      );
      $('#dialog').classList.add('wide-dialog');
      bindObjects();
    } else if (a === 'faq') openFaq();
    else if (a === 'map') openMap();
    else if (a === 'help') openHelp();
    else if (a === 'forum') openForum();
  }
  function toast(text) {
    document.querySelector('.toast')?.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.role = 'status';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }
  function dialog(title, body) {
    const d = $('#dialog');
    d.classList.remove('wide-dialog', 'glossary-dialog');
    if (!d.open) lastFocus = document.activeElement;
    d.innerHTML = `<div class="dialog-head"><h2>${e(title)}</h2><button class="btn" data-close aria-label="${t('Close', 'Cerrar')}">×</button></div><div class="dialog-body">${body}</div>`;
    d.querySelector('[data-close]').onclick = () => d.close();
    d.onclose = () => lastFocus?.focus();
    d.onclick = (event) => {
      if (event.target === d) {
        const r = d.getBoundingClientRect();
        if (
          event.clientX < r.left ||
          event.clientX > r.right ||
          event.clientY < r.top ||
          event.clientY > r.bottom
        )
          d.close();
      }
    };
    if (!d.open) d.showModal();
  }
  /* The words of the glossary in the texts of the course, linked as the big picture links them:
     whole words, longest first, the first mention of each term in a text; a word with a capital
     letter matches only as written, and a skip phrase links nothing. */
  const TERM_WORDS = {};
  function termWords() {
    if (TERM_WORDS[lang]) return TERM_WORDS[lang];
    const list = [];
    for (const g of window.JAVA_GLOSSARY || []) {
      for (const w of g.match?.[lang] || []) list.push([w, g.id]);
      for (const w of g.skip?.[lang] || []) list.push([w, null]);
    }
    list.sort((a, b) => b[0].length - a[0].length);
    const byLower = new Map();
    for (const [w, id] of list) byLower.set(w.toLowerCase(), [...(byLower.get(w.toLowerCase()) || []), [w, id]]);
    const alt = list.map(([w]) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const re = list.length ? new RegExp(`(?<![\\p{L}\\p{N}_.@-])(?:${alt})(?![\\p{L}\\p{N}_]|[.-][\\p{L}\\p{N}])`, 'giu') : null;
    return (TERM_WORDS[lang] = { re, byLower });
  }
  /* A text, escaped, with the first mention of each term marked. A mark can be reached with Tab
     and opens with Enter, unless it is inside another control. */
  function gloss(str, { seen = new Set(), inside = false } = {}) {
    const { re, byLower } = termWords();
    str = String(str ?? '');
    if (!re) return e(str);
    let out = '', last = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(str))) {
      const hit = byLower.get(m[0].toLowerCase())?.find(([w]) => w === m[0] || w === w.toLowerCase());
      if (!hit) {
        re.lastIndex = m.index + 1;
        continue;
      }
      if (hit[1] === null || seen.has(hit[1])) continue;
      seen.add(hit[1]);
      out += e(str.slice(last, m.index)) + `<span class="term" data-term="${hit[1]}"${inside ? '' : ' role="button" tabindex="0"'}>${e(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    return out + e(str.slice(last));
  }
  /* The summary of a term, next to its word: after a short pause under the pointer, or at once
     when the word gets the keyboard focus. It stays while the pointer is over it, and goes with
     Escape, a click or a scroll. A touch screen has no pointing, so a tap opens the card. */
  let pop = null, popFor = null, popShow = 0, popHide = 0;
  function hideTerm() {
    clearTimeout(popShow);
    clearTimeout(popHide);
    if (pop) pop.hidden = true;
    popFor?.removeAttribute('aria-describedby');
    popFor = null;
  }
  const hideTermSoon = () => {
    clearTimeout(popHide);
    popHide = setTimeout(hideTerm, 160);
  };
  function showTerm(word) {
    const g = (window.JAVA_GLOSSARY || []).find((x) => x.id === word.dataset.term);
    if (!g || !word.isConnected) return;
    clearTimeout(popHide);
    // An open dialog is drawn above the page: a word inside it keeps its summary inside it too.
    const host = word.closest('dialog') || document.body;
    if (!pop?.isConnected || pop.parentNode !== host) {
      pop?.remove();
      pop = document.createElement('div');
      pop.className = 'term-pop';
      pop.id = 'term-pop';
      pop.setAttribute('role', 'tooltip');
      pop.addEventListener('pointerenter', () => clearTimeout(popHide));
      pop.addEventListener('pointerleave', hideTermSoon);
      host.appendChild(pop);
    }
    popFor?.removeAttribute('aria-describedby');
    popFor = word;
    word.setAttribute('aria-describedby', pop.id);
    pop.innerHTML = `<p class="term-pop-title"><strong>${e(L(g.term))}</strong></p><p>${e(L(g.short))}</p><small>${t('Click the word for its card in the glossary', 'Hacé clic en la palabra para ver su ficha en el glosario')}</small>`;
    pop.hidden = false;
    // Under the word, or over it when there is more room above; never over the word itself.
    const r = word.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, m = 8, gap = 8;
    const below = innerHeight - r.bottom - gap - m, above = r.top - gap - m;
    const x = Math.max(m, Math.min(innerWidth - w - m, r.left + r.width / 2 - w / 2));
    const y = h <= below || below >= above ? Math.min(r.bottom + gap, innerHeight - h - m) : Math.max(m, r.top - gap - h);
    pop.style.left = `${Math.round(x)}px`;
    pop.style.top = `${Math.round(Math.max(m, y))}px`;
  }
  // The card of a term: the glossary, open on it.
  function openTerm(id) {
    const i = (window.JAVA_GLOSSARY || []).findIndex((x) => x.id === id);
    if (i < 0) return;
    hideTerm();
    glossarySearch = '';
    glossaryIndex = i;
    openGlossary();
  }
  /* The glossary of assets/glossary.js, the same terms that the big picture links. A term with a
     figure of its own shows it; the others show the model of the lesson that teaches them. The
     search ignores accents and looks at both names and the definition; a term whose name matches
     comes first. */
  function openGlossary() {
    const fold = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(),
      q = fold(glossarySearch),
      named = (g) => (fold(g.term.en + ' ' + g.term.es).includes(q) ? 1 : 0);
    const entries = window.JAVA_GLOSSARY.filter((g) =>
      fold([g.term.en, g.term.es, g.short.en, g.short.es].join(' ')).includes(q),
    ).sort((a, b) => named(b) - named(a));
    glossaryIndex = Math.max(0, Math.min(glossaryIndex, entries.length - 1));
    const g = entries[glossaryIndex],
      lesson = g ? course.lessons.find((l) => l.slug === g.lessons[0]) : null,
      model = g && !g.figure ? JavaVisuals.render(lesson.visual, 0, {}, lang, theme) : null;
    dialog(
      t('Visual glossary', 'Glosario visual'),
      `<label class="sr-only" for="glossary-search">${t('Search glossary', 'Buscá en el glosario')}</label><input type="search" id="glossary-search" placeholder="${t('Find a concept…', 'Buscá un concepto…')}" value="${e(glossarySearch)}">${g ? `<span class="eyebrow">${glossaryIndex + 1} / ${entries.length}</span><h3 class="glossary-term">${e(L(g.term))}</h3><p>${e(L(g.short))}</p>${g.more ? `<p>${e(L(g.more))}</p>` : ''}<div class="glossary-art${g.figure ? ' glossary-figure' : ''}">${g.figure ? L(g.figure.svg) : model.svg}</div><a href="${link(lesson)}">${t('See it in lesson', 'Miralo en la lección')} ${String(lesson.id).padStart(2, '0')}: ${e(L(lesson.title))} →</a><div class="dialog-footer"><button class="btn" id="gloss-prev" ${glossaryIndex === 0 ? 'disabled' : ''}>← ${t('Previous', 'Anterior')}</button><button class="btn" id="gloss-next" ${glossaryIndex === entries.length - 1 ? 'disabled' : ''}>${t('Next', 'Siguiente')} →</button></div>` : `<p>${t('No matching concept. Try another term.', 'No hay coincidencias. Probá con otro término.')}</p>`}`,
    );
    $('#dialog').classList.add('glossary-dialog');
    if (model) bindObjects(model, $('.glossary-art'));
    const input = $('#glossary-search');
    input.oninput = () => {
      const pos = input.selectionStart;
      glossarySearch = input.value;
      glossaryIndex = 0;
      openGlossary();
      $('#glossary-search').focus();
      try {
        $('#glossary-search').setSelectionRange(pos, pos);
      } catch {}
    };
    if ($('#gloss-prev'))
      $('#gloss-prev').onclick = () => {
        glossaryIndex--;
        openGlossary();
      };
    if ($('#gloss-next'))
      $('#gloss-next').onclick = () => {
        glossaryIndex++;
        openGlossary();
      };
  }
  function openMap() {
    dialog(
      t('Your learning path', 'Tu recorrido'),
      `<div class="map-units" role="group" aria-label="${t('Units', 'Unidades')}">${course.units.map((u, i) => `<button class="btn ${i === mapUnit ? 'active' : ''}" data-unit="${i}" aria-label="${e(L(u))}">${i}</button>`).join('')}</div><span class="eyebrow">${t('UNIT', 'UNIDAD')} ${mapUnit}</span><h3 class="glossary-term">${e(L(course.units[mapUnit]))}</h3><nav>${lessonLinks(mapUnit)}</nav><p>${score()} / ${course.lessons.length} ${t('lessons complete. Progress is stored on this browser only.', 'lecciones completas. El avance queda solo en este navegador.')}${knownCount()}</p>`,
    );
    document.querySelectorAll('[data-unit]').forEach(
      (el) =>
        (el.onclick = () => {
          mapUnit = +el.dataset.unit;
          openMap();
        }),
    );
  }
  /* The discussion of the lesson: giscus over GitHub Discussions, loaded on demand. Only the
     published site (http or https) can embed it; a local copy gets the link to the thread list. */
  function openForum() {
    const F = window.JAVA_FORUM;
    const box = $('#forum');
    if (!F || !box) return;
    const term = `${F.term}/${lesson.slug}`;
    const list = `https://github.com/${F.repo}/discussions`;
    if (!F.enabled || !F.repoId || !F.categoryId || !/^https?:$/.test(location.protocol)) {
      box.innerHTML = `<p class="forum-note">${t('The embedded discussion works on the published site. Until then, the threads are on GitHub:', 'La discusión incrustada funciona en el sitio publicado. Mientras tanto, los hilos están en GitHub:')} <a href="${list}" target="_blank" rel="noopener noreferrer">${e(F.repo)} ↗</a></p>`;
      return;
    }
    const giscusTheme = { light: 'light', dark: 'dark_dimmed', reading: 'light', projector: 'light_high_contrast' }[theme] || 'light';
    const script = document.createElement('script');
    const attrs = {
      src: 'https://giscus.app/client.js',
      'data-repo': F.repo,
      'data-repo-id': F.repoId,
      'data-category': F.category,
      'data-category-id': F.categoryId,
      'data-mapping': 'specific',
      'data-term': term,
      'data-strict': '1',
      'data-reactions-enabled': '1',
      'data-emit-metadata': '0',
      'data-input-position': 'top',
      'data-theme': giscusTheme,
      'data-lang': lang,
      'data-loading': 'eager',
      crossorigin: 'anonymous',
    };
    for (const [k, v] of Object.entries(attrs)) script.setAttribute(k, v);
    script.async = true;
    box.innerHTML = `<p class="forum-note">${t('Thread', 'Hilo')}: <code>${e(term)}</code> · <a href="${list}" target="_blank" rel="noopener noreferrer">GitHub Discussions ↗</a></p>`;
    box.appendChild(script);
    announce(t('Discussion loaded', 'Discusión cargada'));
  }
  function announce(text) {
    const live = $('#announce');
    if (live) live.textContent = text;
  }
  // The frequently asked questions of the course, each with the lessons that teach what it answers.
  function openFaq() {
    const lessonLink = (slug) => {
      const l = course.lessons.find((x) => x.slug === slug);
      return l ? `<a href="${link(l)}">${String(l.id).padStart(2, '0')} ${e(L(l.title))}</a>` : '';
    };
    dialog(
      t('Frequently asked questions', 'Preguntas frecuentes'),
      `<div class="faq">${course.faq
        .map(
          (f) =>
            `<details><summary>${e(L(f.question))}</summary><p>${gloss(L(f.answer))}</p>${f.command ? `<pre class="faq-command"><code>${e(f.command)}</code></pre>` : ''}${f.see ? `<p class="faq-see">${t('Lessons:', 'Lecciones:')} ${f.see.map(lessonLink).join(' · ')}</p>` : ''}</details>`,
        )
        .join('')}</div>`,
    );
    $('#dialog').classList.add('wide-dialog');
  }
  function openHelp() {
    dialog(
      t('A small guide to the guide', 'Una guía breve de la guía'),
      `<p>${t('Each lesson has three visual scenes, a real activity on the pinned JDK, and a checkpoint with three questions. A scene is told step by step: each step shows memory right after one line of its code. Use the language switch at any time; your place stays the same.', 'Cada lección tiene tres escenas visuales, una actividad real sobre el JDK fijado y un control de tres preguntas. Una escena se cuenta paso a paso: cada paso muestra la memoria justo después de una línea de su código. Podés cambiar el idioma cuando quieras sin perder tu lugar.')}</p><p>${t('The skin picker next to the language offers Classic, Dark, Reading and Projector. Reading turns each lesson into one scrolling page with larger type; Projector enlarges everything for a classroom screen.', 'El selector de apariencia junto al idioma ofrece Clásico, Oscuro, Lectura y Proyector. Lectura convierte cada lección en una página que se desplaza, con letra más grande; Proyector agranda todo para una pantalla de aula.')}</p>${[
        [t('Next / previous scene or lab step', 'Siguiente / anterior escena o paso'), '→ / ←'],
        [t('Open the course map', 'Abrí el mapa del curso'), 'M'],
        [t('Open the glossary', 'Abrí el glosario'), 'G'],
        [t('Open the frequently asked questions', 'Abrí las preguntas frecuentes'), 'F'],
        [t('Close a dialog', 'Cerrá una ventana'), 'Esc'],
      ]
        .map(([a, b]) => `<div class="help-row"><span>${a}</span><kbd>${b}</kbd></div>`)
        .join('')}<p>${t('Progress is self-reported for labs: completing a checkpoint does not prove that a command ran. It stays in this browser; on the published site, signing in with GitHub, from the Prumathe home page, also keeps it on the server. There is no telemetry. The models work offline; the first download of the JDK image needs internet.', 'El avance de laboratorios lo declarás vos: resolver un control no prueba que se ejecutó un comando. Queda en este navegador; en el sitio publicado, entrar con GitHub, desde la portada de Prumathe, lo guarda también en el servidor. No hay telemetría. Los modelos funcionan sin internet; la primera descarga de la imagen del JDK necesita conexión.')}</p><p>${t('A lesson is completed (✓) with its lab and its checkpoint. It is known (») when your first answer to its first checkpoint question is right: you can skip it, or do it and complete it. Which lessons are known stays only in this browser.', 'Una lección queda completada (✓) con su laboratorio y su control. Queda sabida (») cuando tu primera respuesta a su primera pregunta de control es correcta: la podés saltear, o hacerla y completarla. Qué lecciones son sabidas queda solo en este navegador.')}</p><p>${t('Each lesson has a discussion in the Go deeper tab: threads on GitHub Discussions, shown only when you open them on the published site; posting needs a GitHub account.', 'Cada lección tiene una discusión en la pestaña Profundizá: hilos en GitHub Discussions, que se muestran solo cuando los abrís en el sitio publicado; publicar pide una cuenta de GitHub.')}</p><a class="btn primary" href="${prefix}downloads/java-labs.zip" download>${t('Download the complete lab kit', 'Descargá el kit completo')} ↓</a>`,
    );
  }
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && anim) {
      stopAnimation();
      return;
    }
    if (
      $('#dialog')?.open ||
      /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName) ||
      ev.ctrlKey ||
      ev.metaKey ||
      ev.altKey
    )
      return;
    if (ev.target.getAttribute('role') === 'tab' && ['ArrowRight', 'ArrowLeft'].includes(ev.key)) {
      ev.preventDefault();
      currentTab = TABS[(TABS.indexOf(currentTab) + (ev.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
      surface = currentTab === 'lab' ? 'notes' : 'visual';
      updatePanel();
      $('#tab-' + currentTab)?.focus();
      return;
    }
    if (practising && practice.key(ev)) {
      ev.preventDefault();
      return;
    }
    if (ev.key.toLowerCase() === 'g') openGlossary();
    else if (ev.key.toLowerCase() === 'f') openFaq();
    else if (ev.key.toLowerCase() === 'm') openMap();
    else if (
      lesson &&
      ['learn', 'lab'].includes(currentTab) &&
      ['ArrowRight', 'ArrowLeft'].includes(ev.key)
    ) {
      ev.preventDefault();
      action(ev.key === 'ArrowRight' ? 'next' : 'prev');
    } else if (ev.key === '?') openHelp();
  });
  // The words of the glossary, wherever a text marks them.
  document.addEventListener(
    'click',
    (ev) => {
      const w = ev.target.closest?.('.term');
      if (!w) return;
      ev.preventDefault();
      ev.stopPropagation();
      openTerm(w.dataset.term);
    },
    true,
  );
  document.addEventListener(
    'keydown',
    (ev) => {
      const w = ev.target.closest?.('.term');
      if (ev.key === 'Escape' && pop && !pop.hidden) {
        ev.stopPropagation();
        hideTerm();
        return;
      }
      if (!w || !['Enter', ' '].includes(ev.key)) return;
      ev.preventDefault();
      ev.stopPropagation();
      openTerm(w.dataset.term);
    },
    true,
  );
  document.addEventListener('pointerover', (ev) => {
    const w = ev.target.closest?.('.term');
    if (!w || ev.pointerType === 'touch') return;
    clearTimeout(popHide);
    if (w === popFor) return;
    clearTimeout(popShow);
    popShow = setTimeout(() => showTerm(w), pop && !pop.hidden ? 0 : 280);
  });
  document.addEventListener('pointerout', (ev) => {
    const w = ev.target.closest?.('.term');
    if (w && !w.contains(ev.relatedTarget)) {
      clearTimeout(popShow);
      hideTermSoon();
    }
  });
  document.addEventListener('focusin', (ev) => {
    const w = ev.target.closest?.('.term');
    if (w && w.matches(':focus-visible')) showTerm(w);
  });
  document.addEventListener('focusout', (ev) => {
    if (ev.target.closest?.('.term') === popFor) hideTermSoon();
  });
  window.addEventListener('scroll', hideTerm, true);
  render();
  // A lesson opens with its first scene already telling its first beat.
  if (lesson && currentTab === 'learn' && !reading()) playScene(frame, 0);
})();

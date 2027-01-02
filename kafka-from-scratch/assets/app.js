(() => {
  'use strict';
  const course = window.KAFKA_COURSE,
    refs = window.KAFKA_REFERENCE,
    $ = (s) => document.querySelector(s);
  const id = document.body.dataset.lesson,
    page = document.body.dataset.page,
    about = ['about', 'streams', 'videos'].includes(page),
    home = id === undefined && !about,
    prefix = id === undefined ? '' : '../';
  let lang = 'en',
    progress = {},
    currentTab = 'learn',
    frame = 0,
    labStep = 0,
    answers = {},
    tips = {},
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
    lang = localStorage.getItem('kafka-course-language') || 'en';
    progress = JSON.parse(localStorage.getItem('kafka-course-progress') || '{}');
    if (!progress || typeof progress !== 'object' || Array.isArray(progress)) progress = {};
    // Version 1.1 stored indices 0 to 28. Those lessons are named here by slug, in their 1.1 order,
    // because later versions inserted lessons before and among them.
    const legacy = ['start', 'event-log', 'record', 'partitions', 'keys-order', 'producer', 'consumer-groups', 'offsets', 'rebalances', 'replication', 'durability', 'kraft', 'retention', 'compaction', 'delivery', 'idempotence', 'transactions', 'schemas', 'connect', 'cdc-outbox', 'streams', 'time-windows', 'security', 'operations', 'scaling', 'mirroring', 'share-groups', 'capstone', 'spring-java'];
    let migrated = false;
    for (const key of Object.keys(progress)) {
      if (!/^(0|[1-9]\d*)$/.test(key) || Number(key) > 28) continue;
      const slug = legacy[Number(key)];
      progress[slug] = { ...progress[key], ...progress[slug] };
      delete progress[key];
      migrated = true;
    }
    if (migrated) localStorage.setItem('kafka-course-progress', JSON.stringify(progress));
  } catch {}
  if (!['en', 'es'].includes(lang)) lang = 'en';
  // The skin. assets/theme.js already put the chosen one on <html data-theme> before the
  // stylesheet was applied; here it only has to be read, shown in the picker and saved.
  const THEMES = ['light', 'dark', 'reading', 'projector'];
  let theme = document.documentElement.dataset.theme;
  if (!THEMES.includes(theme)) theme = 'light';
  const reading = () => theme === 'reading' && id !== undefined;
  // The discussion has its tab only in a course whose threads are set up (assets/forum.js).
  const forumOn = !!window.KAFKA_FORUM?.enabled;
  const TABS = ['learn', 'lab', 'check', 'sources', ...(forumOn ? ['forum'] : [])];
  const query = new URLSearchParams(location.search);
  if (['en', 'es'].includes(query.get('lang'))) lang = query.get('lang');
  if (id !== undefined) {
    if (TABS.includes(query.get('view')))
      currentTab = query.get('view');
    frame = Math.max(0, Math.min(course.lessons[Number(id)].frames.length - 1, Number(query.get('step')) || 0));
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
  function dateText(date = course.date) {
    const [y, m, d] = date.split('-').map(Number);
    return lang === 'es' ? `${d} de ${MONTHS.es[m - 1]} de ${y}` : `${d} ${MONTHS.en[m - 1]} ${y}`;
  }
  function link(l) {
    return `${prefix}lessons/${l.slug}.html?lang=${lang}&theme=${theme}`;
  }
  function homeLink() {
    return `${prefix}index.html?lang=${lang}&theme=${theme}`;
  }
  // The big picture; from a lesson, on the journey that explains it (assets/code.js). The lessons of
  // Kafka Streams have a big picture of their own.
  const streamsUnit = () => !!(lesson && window.KAFKA_STREAMS_JOURNEY_OF?.[lesson.slug]);
  function pictureLink(streams = streamsUnit()) {
    const at = lesson && (streams ? window.KAFKA_STREAMS_JOURNEY_OF : window.KAFKA_JOURNEY_OF)?.[lesson.slug];
    return `${prefix}${streams ? 'streams' : 'big'}-picture.html?lang=${lang}&theme=${theme}${at ? `&j=${at[0]}&s=${at[1]}` : ''}`;
  }
  // The patterns; from a lesson, on the one that is built with what it teaches.
  function patternsLink() {
    const id = lesson && window.KAFKA_PATTERN_OF?.[lesson.slug];
    return `${prefix}patterns.html?lang=${lang}&theme=${theme}${id ? `&p=${id}` : ''}`;
  }
  function aboutLink() {
    return `${prefix}what-kafka-is.html?lang=${lang}&theme=${theme}`;
  }
  function streamsLink() {
    return `${prefix}what-kafka-streams-is.html?lang=${lang}&theme=${theme}`;
  }
  function videosLink() {
    return `${prefix}videos.html?lang=${lang}&theme=${theme}`;
  }
  // The line under the title. In the unit of Kafka Streams it ends with the way to the page that introduces it,
  // and in lesson 00, with the way to the page that says when Kafka is worth it.
  const intro = () => `<p>${gloss(L(lesson.intro))}${lesson.primer ? ` <a class="primer" href="${streamsLink()}">${t('What Kafka Streams is', 'Qué es Kafka Streams')} →</a>` : lesson.id === 0 ? ` <a class="primer" href="${aboutLink()}">${t('Why Kafka and not a database?', '¿Por qué Kafka y no una base de datos?')} →</a>` : ''}</p>`;
  // What the lesson is for: beside the title or, where there is no room there, over the text of the first scene.
  const purpose = (cls) => `<aside class="lesson-purpose ${cls}"><span class="eyebrow">${t('WHAT IT IS FOR', 'PARA QUÉ SIRVE')}</span><p>${gloss(L(lesson.purpose))}</p></aside>`;
  function save() {
    try {
      localStorage.setItem('kafka-course-language', lang);
      localStorage.setItem('kafka-course-theme', theme);
      localStorage.setItem('kafka-course-progress', JSON.stringify(progress));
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
    return course.lessons.filter((l) => progress[l.slug]?.quiz && progress[l.slug]?.lab).length;
  }
  // It opens in a tab of its own, so that the step of the lab stays where it was.
  const pictureButton = (cls) => `<a class="${cls}" href="${pictureLink()}" target="_blank" rel="noopener">${t('Big picture', 'Panorama')}${streamsUnit() ? '<span class="picture-own"> · Streams</span>' : ''} <span aria-hidden="true">↗</span></a>`;
  // The posters to print, in the language of the page or in another one: scripts/posters.mjs writes them.
  const postersLink = (l = lang) => `${prefix}posters/kafka-posters-${l}.pdf`;
  const patternsButton = (cls) => `<a class="${cls}" href="${patternsLink()}" target="_blank" rel="noopener">${t('Patterns', 'Patrones')} <span aria-hidden="true">↗</span></a>`;
  function header() {
    return `<header><span class="brand"><a class="brand-site" href="https://prumathe.com/" aria-label="${t('Prumathe: all courses', 'Prumathe: todos los cursos')}" title="${t('Prumathe: all courses', 'Prumathe: todos los cursos')}">${icon}</a><a class="brand-course" href="${homeLink()}" aria-label="${t('Course home', 'Inicio del curso')}"><span><strong>Kafka from scratch</strong><small>${t('A visual field guide', 'Una guía visual de campo')}</small></span></a></span><span class="header-meta">${course.lessons.length} ${t('LESSONS', 'LECCIONES')} / APACHE KAFKA ${course.kafka}</span><div class="header-actions"><button class="btn drawer-only" data-action="map">${t('Course', 'Curso')}</button>${home ? '' : pictureButton('btn extra picture-btn') + patternsButton('btn extra picture-btn patterns-btn')}<button class="btn extra" data-action="faq">${t('FAQ', 'Preguntas')}</button><button class="btn extra" data-action="glossary">${t('Glossary', 'Glosario')} <span aria-hidden="true">↗</span></button><a class="btn extra" href="${prefix}downloads/kafka-labs.zip" download>${t('Download labs', 'Descargar labs')} ↓</a><label class="theme-pick"><span class="sr-only">${t('Skin', 'Apariencia')}</span><select data-theme-pick aria-label="${t('Skin', 'Apariencia')}">${THEMES.map((x) => `<option value="${x}" ${x === theme ? 'selected' : ''}>${themeName(x)}</option>`).join('')}</select></label><div class="language" role="group" aria-label="${t('Language', 'Idioma')}"><button data-lang="en" aria-pressed="${lang === 'en'}" lang="en">EN</button><button data-lang="es" aria-pressed="${lang === 'es'}" lang="es-AR" title="Español rioplatense">ES</button></div><button class="btn extra" data-action="help" aria-label="${t('Help and keyboard shortcuts', 'Ayuda y atajos de teclado')}">?</button></div></header>`;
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
    return `<footer class="footer"><span>${(home && published()) || t('Built to understand. Designed to experiment.', 'Hecho para entender. Diseñado para experimentar.')}</span><span class="center">${lesson ? String(lesson.id).padStart(2, '0') + ' / ' + course.lessons.length : 'KAFKA / FROM SCRATCH'}</span><div class="footer-nav">${!home ? `<a href="${homeLink()}">${t('All lessons', 'Todas las lecciones')}</a>` : ''}<button class="btn" data-action="help">${t('Help', 'Ayuda')}</button>${lesson && lesson.id < course.lessons.length - 1 ? `<a href="${link(course.lessons[lesson.id + 1])}">${t('Next lesson', 'Siguiente')} →</a>` : ''}</div></footer>`;
  }
  function sidebar() {
    const unit = lesson.unit;
    return `<aside class="sidebar"><span class="eyebrow">${t('Your learning path', 'Tu recorrido')}</span><label class="sr-only" for="unit-select">${t('Select unit', 'Elegí una unidad')}</label><select id="unit-select" class="unit-select">${course.units.map((u, i) => `<option value="${i}" ${i === unit ? 'selected' : ''}>${String(i).padStart(2, '0')} / ${e(L(u))}</option>`).join('')}</select><h2>${e(L(course.units[unit]))}</h2><nav aria-label="${t('Lessons in this unit', 'Lecciones de esta unidad')}">${lessonLinks(unit)}</nav><div class="sidebar-bottom"><span>${score()} / ${course.lessons.length} ${t('completed', 'completadas')}</span><div class="progress-track"><span style="width:${(score() / course.lessons.length) * 100}%"></span></div>${t('A lesson is complete after its checkpoint and hands-on lab. Progress stays on this browser.', 'Una lección se completa con su control y laboratorio. El avance queda en este navegador.')}<button class="btn" data-action="map">${t('Explore all ' + course.units.length + ' units', 'Explorá las ' + course.units.length + ' unidades')} ↗</button></div></aside>`;
  }
  function lessonLinks(unit) {
    return course.lessons
      .filter((l) => l.unit === unit)
      .map(
        (l) =>
          `<a class="lesson-link ${lesson?.id === l.id ? 'current' : ''} ${progress[l.slug]?.quiz && progress[l.slug]?.lab ? 'completed' : ''}" ${lesson?.id === l.id ? 'aria-current="page"' : ''} href="${link(l)}"><span>${progress[l.slug]?.quiz && progress[l.slug]?.lab ? '✓' : String(l.id).padStart(2, '0')}</span><span>${e(L(l.title))}</span></a>`,
      )
      .join('');
  }
  function homeView() {
    const next =
      course.lessons.find((l) => !progress[l.slug]?.quiz || !progress[l.slug]?.lab) ||
      course.lessons[0];
    return `<main class="home" id="main"><section class="home-intro"><span class="eyebrow">${t('FROM YOUR FIRST EVENT TO A RESILIENT SYSTEM', 'DE TU PRIMER EVENTO A UN SISTEMA RESISTENTE')}</span><h1>${t('Learn Kafka.<br>See every<br><em>moving part.</em>', 'Aprendé Kafka.<br>Entendé cada<br><em>pieza.</em>')}</h1><p class="home-lead">${t('Follow an event. Move a bookmark. Break a broker. Build an intuition you can test in a real Docker lab.', 'Seguí un evento. Mové un señalador. Hacé caer un broker. Construí una intuición que puedas probar en un laboratorio Docker real.')}</p><div class="home-actions"><a class="btn primary" href="${link(next)}">${score() ? t('Continue learning', 'Seguí aprendiendo') : t('Start from zero', 'Empezá desde cero')} <span aria-hidden="true">→</span></a><a class="btn picture" href="${pictureLink()}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M7.4 6h9.2M6.2 8.1l4.6 7.8M17.8 8.1l-4.6 7.8"/></svg>${t('Big picture', 'Panorama')}</a><a class="btn" href="${pictureLink(true)}">${t('Streams picture', 'Panorama de Streams')}</a><a class="btn" href="${patternsLink()}">${t('Patterns', 'Patrones')}</a><a class="btn" href="${videosLink()}">${t('Videos', 'Videos')}</a><a class="btn" href="${postersLink()}" download title="${t('Thirty pages to print, in A2 or A3', 'Treinta hojas para imprimir, en A2 o A3')}">${t('Posters', 'Pósters')} ↓</a><a class="btn" href="${aboutLink()}">${t('What Kafka is', '¿Qué es Kafka?')}</a><a class="btn" href="${prefix}downloads/kafka-labs.zip" download>${t('Get the lab kit', 'Descargá el kit')} ↓</a></div><div class="home-tag"><span>${course.lessons.length} ${t('VISUAL LESSONS', 'LECCIONES VISUALES')}</span><span>${course.lessons.length} ${t('DOCKER LABS', 'LABS DOCKER')}</span><span>EN / ES</span></div><div class="hero-art" aria-hidden="true">${hero()}</div></section><section class="home-curriculum" aria-label="${t('Course curriculum', 'Programa del curso')}"><div class="eyebrow"><span>${t('THE LEARNING PATH', 'EL RECORRIDO')}</span><span>00 ${t('to', 'a')} ${String(course.lessons.at(-1).id).padStart(2, '0')}</span></div>${course.units.map((u, i) => `<a class="unit-row ${i === homeUnit ? 'mobile-active' : ''}" href="${link(course.lessons.find((l) => l.unit === i))}"><span class="num">${String(i).padStart(2, '0')}</span><span><strong>${e(L(u))}</strong><small>${(() => { const group = course.lessons.filter((l) => l.unit === i); return group.length === 1 ? e(L(group[0].intro)) : e(L(group[0].title)) + ' → ' + e(L(group.at(-1).title)); })()}</small></span><span class="unit-arrow" aria-hidden="true">↗</span></a>`).join('')}<div class="home-mobile-pager"><button class="btn" data-home-prev aria-label="${t('Previous unit', 'Unidad anterior')}">←</button><span>${t('Unit', 'Unidad')} ${String(homeUnit).padStart(2, '0')} / ${String(course.units.length - 1).padStart(2, '0')}</span><button class="btn" data-home-next aria-label="${t('Next unit', 'Siguiente unidad')}">→</button></div><p class="home-footnote">${t('No account. No external scripts, except the discussion of a lesson when you open it. Open locally or host anywhere.<br>Docker is required for the labs, not for exploring the visual models.', 'Sin cuenta ni scripts externos, salvo la discusión de una lección cuando la abrís. Abrilo localmente o publicalo donde quieras.<br>Docker es necesario para los laboratorios, no para explorar los modelos.')}</p></section></main>`;
  }
  /* The "What Kafka is" page: one scrolling document built from assets/about.js, with the log
     model of lesson 02 as its only interactive piece. */
  let aboutModel = null;
  // A table of three columns: the case, and what each of the other two says of it.
  // In a table that names things of other tools, such as the JOIN of SQL, a word is not the term of the glossary: e.
  const aboutTable = (headers, rows, cls = '', words = gloss) => `<div class="about-table ${cls}" role="table">${headers.map((h) => `<div class="head" role="columnheader">${e(L(h))}</div>`).join('')}${rows.map((r) => `<div class="case" role="cell">${e(L(r[0]))}</div><div class="why" role="cell" data-label="${e(L(headers[1]))}">${words(L(r[1]))}</div><div class="instead" role="cell" data-label="${e(L(headers[2]))}">${words(L(r[2]))}</div>`).join('')}</div>`;
  // A drawing of one of these pages, which answers for its own objects.
  const aboutFigure = (model, step, note) => `<div class="about-model"><div class="diagram" data-about-model="${model}" data-about-step="${step}">${KafkaVisuals.render(model, step, {}, lang, theme).svg}</div><p class="model-note">${e(L(note))}</p></div>`;
  // The problems that Kafka, a database and a message queue solve, as three areas that cross: assets/about.js has the texts.
  function spacesMap(M) {
    const P = KafkaVisuals.palette(theme), ink = { kafka: P.green, database: P.blue, queue: P.orange };
    const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-family="Segoe UI,system-ui,sans-serif" font-size="${o.size || 15}" font-weight="${o.w || 400}" fill="${o.fill || P.ink}">${e(s)}</text>`;
    // Each problem in as many lines as its area allows, and a little more room before the next one.
    const lines = (s, wide) => s.split(' ').reduce((l, w) => { if (l.length && (l.at(-1) + ' ' + w).length <= wide) l[l.length - 1] += ' ' + w; else l.push(w); return l; }, []);
    const list = (items, x, y, wide, o = {}) => items.reduce(([svg, yy], it) => lines(L(it), wide).reduce(([a, b], l) => [a + text(x, b, l, o), b + 18], [svg, yy + 6]), ['', y - 6])[0];
    const areas = [['kafka', 450, 190], ['database', 300, 392], ['queue', 600, 392]].map(([k, x, y]) => `<ellipse data-area="${k}" cx="${x}" cy="${y}" rx="265" ry="170" fill="${ink[k]}" fill-opacity=".13" stroke="${ink[k]}" stroke-width="2.5"/>`).join('');
    const name = (k, x, y) => text(x, y, L(M[k].name), { w: 700, size: 17, fill: ink[k] });
    const none = M.none.items.map((it, i) => `<rect x="${i ? 716 : 8}" y="12" width="176" height="84" rx="10" fill="none" stroke="${P.line}" stroke-width="1.5" stroke-dasharray="5 4"/>` + text(i ? 804 : 96, 34, L(M.none.name), { size: 11, w: 700, fill: P.muted }) + list([it], i ? 804 : 96, 58, 21)).join('');
    return `<svg viewBox="0 0 900 572" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t('The problems that Kafka, a database and a message queue solve', 'Los problemas que resuelven Kafka, una base de datos y una cola de mensajes')}">${areas}${none}${name('kafka', 450, 60)}${list(M.kafka.items, 450, 92, 40)}${name('database', 188, 376)}${list(M.database.items, 188, 406, 24)}${name('queue', 712, 376)}${list(M.queue.items, 712, 406, 24)}${list(M.kafkaDatabase.items, 320, 254, 15)}${list(M.kafkaQueue.items, 580, 254, 15)}${list(M.all.items, 450, 296, 15)}${list(M.databaseQueue.items, 450, 420, 20)}</svg>`;
  }
  // What each of the three keeps of the same order, from the moment it is placed: a row for each one, and time from left to right.
  function spacesLife(F) {
    const P = KafkaVisuals.palette(theme), x0 = 172, dx = 112, at = (i) => x0 + i * dx, end = at(6) + 34;
    const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'start'}" font-family="Segoe UI,system-ui,sans-serif" font-size="${o.size || 14}" font-weight="${o.w || 400}" fill="${o.fill || P.ink}"${o.over ? ` stroke="${P.white}" stroke-width="5" paint-order="stroke"` : ''}>${e(s)}</text>`;
    const bar = (a, b, y, color, more = '') => `<rect x="${a}" y="${y}" width="${b - a}" height="38" rx="5" fill="${color}" fill-opacity=".2" stroke="${color}" stroke-width="2"${more}/>`;
    const row = (k, y, color) => text(12, y + 17, L(F[k].name), { size: 17, w: 700, fill: color }) + text(12, y + 36, L(F[k].what), { size: 13, fill: P.muted });
    const axis = F.ticks.map((k, i) => `<path d="M${at(i)} 34V330" stroke="${P.line}" stroke-width="1"/>` + text(at(i), 22, L(k), { a: 'middle', size: 13, w: 600, fill: P.muted })).join('');
    const reads = F.kafka.reads.map((r, i) => { const x = [at(0) + 14, at(2), at(3), at(4)][i]; return `<path d="M${x} 176V198" stroke="${P.purple}" stroke-width="2.5" fill="none"/><path d="M${x} 206l-5.5 -9h11z" fill="${P.purple}"/>` + text(x, 222, L(r), { a: i ? 'middle' : 'start', size: 13, fill: P.purple, over: 1 }).replace('<text x="' + x, '<text x="' + (i ? x : x - 14)); }).join('');
    const states = [[0, 1], [1, 2], [2, 6]].map(([a, b], i) => bar(at(a) + (i ? 2 : 0), b === 6 ? end : at(b) - 2, 262, P.blue) + text(at(a) + (i === 2 ? 14 : dx / 2), 286, L(F.database.states[i]), { a: i === 2 ? 'start' : 'middle', size: 13.5 })).join('');
    return `<svg viewBox="0 0 900 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t('What a queue, Kafka and a database keep of the same order over time', 'Qué guardan una cola, Kafka y una base de datos del mismo pedido a lo largo del tiempo')}">${axis}${row('queue', 52, P.orange)}${bar(at(0), at(1), 52, P.orange)}${text(at(0) + dx / 2, 76, L(F.queue.bar), { a: 'middle', size: 13 })}${text(at(1) + 14, 76, L(F.queue.end), { fill: P.muted, over: 1 })}${row('kafka', 134, P.green)}${bar(at(0), at(5), 134, P.green)}${text(at(0) + 14, 158, L(F.kafka.bar), { size: 14, w: 600 })}${bar(at(5) + 3, end, 134, P.green, ' stroke-dasharray="5 4"').replace('fill-opacity=".2"', 'fill-opacity="0"')}${text(end, 190, L(F.kafka.end), { a: 'end', size: 13, fill: P.muted, over: 1 })}${reads}${row('database', 262, P.blue)}${states}<path d="M${end + 2} 281h9" stroke="${P.blue}" stroke-width="2.5"/><path d="M${end + 17} 281l-8 -5.5v11z" fill="${P.blue}"/></svg>`;
  }
  function aboutView() {
    const A = window.KAFKA_ABOUT;
    aboutModel = KafkaVisuals.render('event-log', 0, {}, lang, theme);
    const P = KafkaVisuals.palette(theme);
    const points = A.origin.timeline;
    const stepX = 640 / (points.length - 1);
    const timeline = `<svg viewBox="0 0 720 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t('Timeline', 'Línea de tiempo')}"><path d="M40 52H680" stroke="${P.line}" stroke-width="2"/>${points
      .map(
        (p, i) =>
          `<circle cx="${40 + i * stepX}" cy="52" r="7" fill="${i === points.length - 1 ? P.orange : P.green}"/><text x="${40 + i * stepX}" y="28" text-anchor="middle" font-family="Consolas,monospace" font-size="14" fill="${P.ink}">${p.year}</text><text x="${40 + i * stepX}" y="86" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="12" fill="${P.muted}">${e(L(p.label))}</text>`,
      )
      .join('')}</svg>`;
    const section = (title, body, cls = '') =>
      `<section class="about-section ${cls}"><h2>${e(L(title))}</h2>${body}</section>`;
    const paras = (list) => list.map((p) => `<p>${gloss(L(p))}</p>`).join('');
    const principle = (r) => `<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(r))}</div>`;
    const D = A.database;
    const database = section(
      D.title,
      paras(D.one) + aboutFigure('why-kafka', 0, D.oneNote) + paras(D.many) + aboutFigure('why-kafka', 1, D.manyNote) + aboutTable(D.headers, D.rows, 'both') + `<p class="after">${gloss(L(D.after))}</p>` + principle(D.rule),
    );
    const what = section(
      A.what.title,
      `${paras(A.what.text)}<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(A.what.rule))}</div><div class="about-model"><div class="diagram" id="diagram">${aboutModel.svg}</div><p class="model-note">${e(L(A.what.modelNote))}</p></div>`,
    );
    const S = A.spaces;
    const wide = (svg, note) => `<div class="about-model"><div class="about-wide" tabindex="0">${svg}</div><p class="model-note">${e(L(note))}</p></div>`;
    const spaces = section(
      S.title,
      paras(S.text) + wide(spacesMap(S.map), S.mapNote) + paras(S.after) + wide(spacesLife(S.life), S.lifeNote) + aboutTable(S.headers, S.rows, 'both') + principle(S.rule),
    );
    const origin = section(
      A.origin.title,
      `${paras(A.origin.text)}<div class="about-timeline">${timeline}</div><ol class="about-milestones">${points.map((p) => `<li><strong>${p.year} · ${e(L(p.label))}</strong>${e(L(p.text))}</li>`).join('')}</ol>`,
    );
    const fits = section(
      A.fits.title,
      `<p>${gloss(L(A.fits.intro))}</p><div class="about-grid">${A.fits.items.map((x) => `<article><h3>${e(L(x.title))}</h3><p>${gloss(L(x.text))}</p></article>`).join('')}</div>`,
    );
    const misfits = section(
      A.misfits.title,
      `<p>${gloss(L(A.misfits.intro))}</p><div class="about-table" role="table">${A.misfits.headers.map((h) => `<div class="head" role="columnheader">${e(L(h))}</div>`).join('')}${A.misfits.items.map((x) => `<div class="case" role="cell">${e(L(x.title))}</div><div class="why" role="cell">${e(L(x.why))}</div><div class="instead" role="cell" data-label="${e(L(A.misfits.headers[2]))}">${e(L(x.instead))}</div>`).join('')}</div>`,
    );
    const decide = section(
      A.decide.title,
      `<ol class="about-questions">${A.decide.questions.map((q) => `<li>${e(L(q))}</li>`).join('')}</ol><p>${e(L(A.decide.closing))}</p><div class="home-actions"><a class="btn primary" href="${link(course.lessons[0])}">${e(L(A.decide.start))} <span aria-hidden="true">→</span></a><a class="btn" href="${homeLink()}">${e(L(A.decide.back))}</a></div>`,
    );
    const sources = section(
      A.sources.title,
      `<p>${e(L(A.sources.intro))} ${dateText()}.</p><ul>${A.sources.items.map(([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${e(name)} ↗</a></li>`).join('')}</ul>`,
      'about-sources',
    );
    return `<main class="about" id="main"><div class="about-inner"><span class="eyebrow">${e(L(A.eyebrow))}</span><h1>${e(L(A.title))}</h1><p class="about-lead">${gloss(L(A.lead))}</p>${database}${what}${spaces}${origin}${fits}${misfits}${decide}${sources}</div></main>`;
  }
  /* The page of the videos, from assets/videos.js. The voice is in Spanish, so the page in English shows the
     subtitles from the start; a page opened from a folder cannot load them, and the video goes without. */
  function videosView() {
    const V = window.KAFKA_VIDEOS, local = location.protocol === 'file:';
    const track = (l, name) => (local ? '' : `<track kind="subtitles" srclang="${l}" label="${name}" src="${prefix}videos/@.${l}.vtt"${l === 'en' && lang === 'en' ? ' default' : ''}>`);
    const card = (v) => `<article id="${v.slug}"><video controls playsinline preload="none" poster="${prefix}videos/${v.slug}.jpg" aria-label="${e(L(v.title))}"><source src="${prefix}videos/${v.slug}.mp4" type="video/mp4">${(track('en', 'English') + track('es', 'Español')).replaceAll('@', v.slug)}</video><h2>${e(L(v.title))} <small>${Math.floor(v.seconds / 60)}:${String(v.seconds % 60).padStart(2, '0')}</small></h2><p>${gloss(L(v.text))}</p><p class="video-see">${e(L(V.lessons))} ${v.see.map((slug) => course.lessons.find((l) => l.slug === slug)).map((l) => `<a href="${link(l)}">${String(l.id).padStart(2, '0')} ${e(L(l.title))}</a>`).join(' · ')}</p></article>`;
    return `<main class="about videos" id="main"><div class="about-inner"><span class="eyebrow">${e(L(V.eyebrow))}</span><h1>${e(L(V.title))}</h1><p class="about-lead">${e(L(V.lead))} ${e(L(V.voice))}</p><div class="video-grid">${V.items.map(card).join('')}</div><div class="home-actions"><a class="btn" href="${homeLink()}">${t('Course home', 'Inicio del curso')}</a></div></div></main>`;
  }
  /* The "What Kafka Streams is" page, from assets/about-streams.js, with the two drawings of the model
     'streams-about': the same job by hand and with the library. */
  function streamsView() {
    const A = window.KAFKA_ABOUT_STREAMS;
    const section = (title, body, cls = '') => `<section class="about-section ${cls}"><h2>${e(L(title))}</h2>${body}</section>`;
    const paras = (list) => list.map((p) => `<p>${gloss(L(p))}</p>`).join('');
    const rule = (r) => `<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(r))}</div>`;
    const figure = (step, note) => aboutFigure('streams-about', step, note);
    const cards = (items) => `<div class="about-grid">${items.map((x) => `<article><h3>${e(L(x.title))}</h3><p>${gloss(L(x.text))}</p></article>`).join('')}</div>`;
    const table = aboutTable;
    const lessons = A.path.lessons.map(([slug, text]) => [course.lessons.find((l) => l.slug === slug), text]);
    const number = (l) => String(l.id).padStart(2, '0');
    return `<main class="about" id="main"><div class="about-inner"><span class="eyebrow">${e(L(A.eyebrow))}</span><h1>${e(L(A.title))}</h1><p class="about-lead">${gloss(L(A.lead))}</p>${
      section(A.problem.title, paras(A.problem.text) + figure(0, A.problem.note) + rule(A.problem.rule)) +
      section(A.what.title, paras(A.what.text) + figure(1, A.what.note) + rule(A.what.rule)) +
      section(A.compare.title, table(A.compare.headers, A.compare.rows, 'both')) +
      section(A.not.title, cards(A.not.items)) +
      section(A.duality.title, paras(A.duality.text) + table(A.duality.headers, A.duality.rows, 'both values') + `<p class="after">${gloss(L(A.duality.after))}</p>` + rule(A.duality.rule)) +
      section(A.known.title, paras(A.known.text) + table(A.known.headers, A.known.rows, 'both', e) + `<p class="after">${gloss(L(A.known.after))}</p>`) +
      section(A.groups.title, cards(A.groups.items)) +
      section(A.database.title, paras(A.database.text) + table(A.database.headers, A.database.rows, 'both') + `<p class="after">${gloss(L(A.database.after))}</p>` + rule(A.database.rule)) +
      section(A.fits.title, cards(A.fits.items)) +
      section(A.misfits.title, `<p>${gloss(L(A.misfits.intro))}</p>` + table(A.misfits.headers, A.misfits.rows)) +
      section(A.keep.title, `<p>${gloss(L(A.keep.intro))}</p><ol class="about-questions">${A.keep.ideas.map((x) => `<li>${gloss(L(x))}</li>`).join('')}</ol>`) +
      section(A.path.title, `<ul class="about-lessons">${lessons.map(([l, text]) => `<li><a href="${link(l)}">${number(l)} · ${e(L(l.title))}</a>${e(L(text))}</li>`).join('')}</ul><div class="home-actions"><a class="btn primary" href="${link(lessons[0][0])}">${e(L(A.path.start))} ${number(lessons[0][0])} <span aria-hidden="true">→</span></a><a class="btn" href="${pictureLink(true)}&story=1">${e(L(A.path.story))}</a><a class="btn" href="${pictureLink(true)}">${e(L(A.path.picture))}</a><a class="btn" href="${homeLink()}">${e(L(A.path.back))}</a></div>`) +
      section(A.sources.title, `<p>${e(L(A.sources.intro))} ${dateText(A.sources.checked)}.</p><ul>${A.sources.items.map(([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${e(name)} ↗</a></li>`).join('')}</ul>`, 'about-sources')
    }</div></main>`;
  }
  function hero() {
    const P = KafkaVisuals.palette(theme);
    return `<svg viewBox="0 0 620 235" xmlns="http://www.w3.org/2000/svg"><path d="M30 90H590M30 150H590" stroke="${P.line}" stroke-width="1" stroke-dasharray="4 5"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${48 + i * 88}" y="70" width="68" height="43" rx="5" fill="${i === 4 ? P.amber : P.mint}" stroke="${P.green}"/><text x="${82 + i * 88}" y="97" text-anchor="middle" font-family="Consolas,monospace" font-size="13" fill="${P.ink}">${String(i).padStart(2, '0')}</text>`).join('')}<path d="M254 162v-38l-6 9m6-9 6 9" stroke="${P.orange}" stroke-width="2" fill="none"/><text x="254" y="187" font-family="Segoe UI,system-ui" font-size="12" text-anchor="middle" fill="${P.orange}">${t('your next event', 'tu próximo evento')}</text><text x="51" y="46" font-family="Consolas,monospace" font-size="10" letter-spacing="2" fill="${P.muted}">orders / partition 0</text><text x="510" y="143" font-family="Consolas,monospace" font-size="10" fill="${P.muted}">append →</text></svg>`;
  }
  function mainView() {
    if (reading()) return documentView();
    return `<div class="workspace">${sidebar()}<main class="lesson-main" id="main" tabindex="-1"><div class="lesson-heading"><div><span class="eyebrow">${t('UNIT', 'UNIDAD')} ${lesson.unit} / ${e(L(course.units[lesson.unit]))} / <strong class="lesson-here">${t('LESSON', 'LECCIÓN')} ${String(lesson.id).padStart(2, '0')}</strong></span><h1>${e(L(lesson.title))}</h1>${intro()}</div>${purpose('beside')}</div><nav class="tabs" role="tablist" aria-label="${t('Lesson sections', 'Secciones de la lección')}">${[
      ['learn', t('Understand', 'Entendé'), lesson.frames.length],
      ['lab', t('Docker lab', 'Laboratorio'), lesson.lab.length],
      ['check', t('Checkpoint', 'Control'), progress[lesson.slug]?.quiz ? '✓' : lesson.quiz.length],
      ['sources', t('Go deeper', 'Profundizá'), '↗'],
      ...(forumOn ? [['forum', t('Discussion', 'Discusión'), '']] : []),
    ]
      .map(
        ([a, b, c]) =>
          `<button role="tab" id="tab-${a}" aria-controls="lesson-panel" aria-selected="${currentTab === a}" tabindex="${currentTab === a ? 0 : -1}" data-tab="${a}">${b}${c === '' ? '' : `<span class="tab-count${c === '✓' ? ' tab-done' : ''}">${c}</span>`}</button>`,
      )
      .join(
        '',
      )}</nav><div id="lesson-panel" class="${['learn', 'lab'].includes(currentTab) ? 'content-grid ' + (currentTab === 'lab' ? 'lab-grid' : '') : currentTab === 'check' ? 'quiz-wrap' : 'reference-wrap'}" role="tabpanel" aria-labelledby="tab-${currentTab}" data-surface="${surface}">${panelContent()}</div></main></div>`;
  }
  function panelContent() {
    if (currentTab === 'check') return quizView();
    if (currentTab === 'sources') return sourcesView();
    if (currentTab === 'forum') return forumView();
    const data = window.KafkaVisuals.render(lesson.visual, frame, sim, lang, theme);
    return `<div class="mobile-surface"><button data-surface="visual" class="${surface === 'visual' ? 'active' : ''}">${t('Visual model', 'Modelo visual')}</button><button data-surface="notes" class="${surface === 'notes' ? 'active' : ''}">${currentTab === 'lab' ? t('Lab steps', 'Pasos del lab') : t('Explanation', 'Explicación')}</button></div><section class="scene-column" aria-label="${t('Interactive model', 'Modelo interactivo')}"><div class="scene-top"><span><i class="live-dot"></i>${t('ILLUSTRATIVE MODEL', 'MODELO ILUSTRATIVO')}</span><span>${t('Select an object to inspect', 'Seleccioná un objeto para inspeccionar')}</span></div><div class="diagram" id="diagram">${data.svg}</div><div class="diagram-tools">${controlsHTML(data.controls)}<button class="btn" data-action="animate" title="${t('Watch the model tell this scene, beat by beat', 'Mirá cómo el modelo cuenta esta escena, paso a paso')}">▶ ${playLabel()}</button>${restoreButton()}<button class="btn" data-action="expand" aria-label="${t('Expand the visual model', 'Ampliá el modelo visual')}" title="${t('Expand the visual model', 'Ampliá el modelo visual')}">⤢</button><button class="btn" data-action="reset-model" title="${t('Reset visual model', 'Reiniciá el modelo visual')}">↺</button></div><p class="model-note">${t('This model runs in your browser. The Docker lab is a separate, real experiment.', 'Este modelo corre en tu navegador. El laboratorio Docker es un experimento real y separado.')}</p>${currentTab === 'lab' ? `<div class="lab-context">${labContext()} <a href="${prefix}downloads/kafka-labs.zip" download>${t('Download kit', 'Descargá el kit')} ↓</a></div>` : ''}</section><section class="inspector" aria-label="${currentTab === 'lab' ? t('Docker activity', 'Actividad Docker') : t('Explanation', 'Explicación')}">${currentTab === 'lab' ? labView() : frameView()}</section>`;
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
      const own = KafkaVisuals.render(lesson.visual, i, sim, lang, theme).story;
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
    return `<div class="frame-label"><span>${t('SCENE', 'ESCENA')} ${frame + 1} / ${lesson.frames.length}</span><div class="steps">${lesson.frames.map((_, i) => `<button class="step-dot ${i === frame ? 'active' : ''}" data-frame="${i}" aria-label="${t('Scene', 'Escena')} ${i + 1}" aria-pressed="${i === frame}"></button>`).join('')}</div></div>${frame === 0 ? purpose('inside') : ''}<h2>${e(L(f.title))}</h2>${story(f, frame)}<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(f.rule))}</div><div class="experiment-tip"><strong>${t('Try the model.', 'Probá el modelo.')}</strong> ${gloss(L(lesson.experiment))}</div>${inPicture(false)}<div class="scene-navigation"><button class="btn" data-action="prev" ${frame === 0 ? 'disabled' : ''}>← ${t('Back', 'Atrás')}</button><button class="btn primary" data-action="next">${frame === lesson.frames.length - 1 ? t('Open Docker lab', 'Abrí el laboratorio') : t('Next scene', 'Siguiente escena')} →</button></div>`;
  }
  function labContext() {
    const viewerLesson = String(course.lessons.find((l) => l.slug === 'start').id).padStart(2, '0');
    return lesson.slug === 'before-you-start'
      ? t(
          'Check Docker first. Download and extract the kit, then enter its <strong>labs</strong> folder in step 2. When you finish the course, the cleanup of the kit guide (<strong>labs/README.md</strong>) erases everything it left in Docker: containers, volumes, network and images.',
          'Primero verificá Docker. Descargá y descomprimí el kit; en el paso 2, entrá a su carpeta <strong>labs</strong>. Cuando termines el curso, la limpieza de la guía del kit (<strong>labs/README.md</strong>) borra todo lo que dejó en Docker: contenedores, volúmenes, red e imágenes.',
        )
      : t('Run one step at a time in your terminal, from the extracted <strong>labs</strong> folder. Commands work in PowerShell, bash and zsh.', 'Ejecutá un paso por vez en tu terminal, desde la carpeta <strong>labs</strong> descomprimida. Los comandos funcionan en PowerShell, bash y zsh.') +
        (practiceTopic() ? t(` The live viewer starts in lesson ${viewerLesson}.`, ` El visor en vivo se levanta en la lección ${viewerLesson}.`) : '');
  }
  // Where the whole scenario is told: the journeys of the big pictures that go through this lesson. They open from
  // their first stop, since a stop in the middle does not say what came before. In a lab, only those with a command of it.
  function inPicture(lab) {
    const l = (window.KAFKA_JOURNEYS?.[lesson.slug] || []).filter((j) => !lab || j.labs).slice(0, 3);
    const one = (j) => `<a href="${prefix}${j.page}.html?lang=${lang}&amp;j=${j.id}&amp;s=1">${t('journey', 'recorrido')} ${j.id}, <em>${e(L(j.title))}</em></a>${j.page === 'streams-picture' ? ' (Kafka Streams)' : ''}`;
    return l.length ? `<p class="in-picture">${t('This is seen in the big picture:', 'Esto se ve en el panorama:')} ${one(l[0])}${l.length > 1 ? `<small>${t('Also in', 'También en')} ${l.slice(1).map(one).join(t(' and ', ' y '))}</small>` : ''}</p>` : '';
  }
  function labView() {
    const s = lesson.lab[labStep];
    return `<div class="frame-label"><span>${t('STEP', 'PASO')} ${labStep + 1} / ${lesson.lab.length}</span>${visorLink() || '<span>DOCKER / CLI</span>'}</div>${visorHint()}${inPicture(true)}<h2>${e(L(s.title))}</h2><p>${labText(s)}</p>${stepAsks(s)}${stepWhy(s)}${kitFile(s)}<div class="lab-command"><div class="command-title"><span>TERMINAL</span><button data-action="copy">${t('Copy', 'Copiar')} ⧉</button></div><pre><code>${commandLines(s.command)}</code></pre></div>${observeBlock(s)}${commandParts(s)}${labStep === lesson.lab.length - 1 ? takeaway() : ''}<div class="scene-navigation"><button class="btn" data-action="prev" ${labStep === 0 ? 'disabled' : ''}>← ${t('Back', 'Atrás')}</button><button class="btn primary" data-action="next">${labStep === lesson.lab.length - 1 ? t('Go to the checkpoint', 'Pasá al control') : t('Next step', 'Siguiente paso')} →</button></div>${labStep === lesson.lab.length - 1 ? labMark() + askLab() : ''}`;
  }
  // The lesson in plain words, closing its lab.
  // The last lesson before Kafka Streams says that the subject changes (lesson.bridge).
  const bridge = () => (lesson.bridge ? `<p class="bridge">${gloss(L(lesson.bridge))} <a href="${streamsLink()}">${t('What Kafka Streams is', 'Qué es Kafka Streams')} →</a></p>` : '');
  const takeaway = () => `<div class="principle takeaway"><span class="eyebrow">${t('THE WHOLE LESSON, IN PLAIN WORDS', 'PARA LLEVARTE')}</span>${gloss(L(lesson.takeaway))}</div>${bridge()}`;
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
    const lines = window.KAFKA_COMMANDS ? window.KAFKA_COMMANDS.explainCommand(s.command) : [];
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
    const C = window.KAFKA_CODE || {}, keys = [];
    const run = /\brun\s+(?:--rm\s+)?(?:-d\s+)?([\w-]+)(?:\s+([\w-]+))?/.exec(line);
    if (run) keys.push(run[1] === 'lab' ? 'lab:' + run[2] : 'service:' + run[1]);
    // up or start with no service named: the services without a profile, the three brokers.
    const up = /\b(?:up|start|restart)\b(.*)$/.exec(line);
    const named = up ? up[1].trim().split(/\s+/).filter((s) => s && !s.startsWith('-')) : [];
    if (up) keys.push(...(named.length ? named.map((s) => 'service:' + s) : ['service:brokers']));
    return [...new Set(keys)].filter((k) => C[k]).flatMap((k) => (C[k].first ? [C[k].first, k] : [k]));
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
        const c = window.KAFKA_CODE[key];
        return `<details class="cmd-code"><summary>${t('See the code', 'Ver el código')} · ${c.name ? `<code>${e(c.name)}()</code> ${t('in', 'en')} ` : ''}<code>${e(c.file.split('/').pop())}</code>, ${t('lines', 'líneas')} ${c.from} ${t('to', 'a')} ${c.to}</summary><div class="cmd-code-body"><button class="btn" data-copy-code="${e(key)}">${t('Copy', 'Copiar')} ⧉</button><pre><code>${highlight(c)}</code></pre></div></details>`;
      })
      .join('');
  }
  // What to observe after the step, in each place it shows: the terminal, the viewer, the console.
  function observeBlock(s) {
    const places = { terminal: t('In the terminal', 'En la terminal'), visor: t('In the viewer', 'En el visor'), console: t('In the console', 'En la consola') };
    return `<div class="expected"><strong>${t('What to observe', 'Qué observar')}</strong>${s.observe.map((o) => `<div class="observe observe-${o.where}"><span class="observe-where">${places[o.where]}</span><p>${gloss(L(o))}</p></div>`).join('')}${evidence(s)}</div>`;
  }
  // The text of a step. The words that name what a seed command loads say, when pointed at, what
  // this lab writes with it and what for.
  function labText(s) {
    const text = L(s.text), words = s.seed && L(s.seed.words), at = words ? text.indexOf(words) : -1;
    if (at < 0) return gloss(text);
    const seen = new Set();
    return gloss(text.slice(0, at), { seen }) + `<span class="term" data-seed="${lesson.lab.indexOf(s)}" role="button" tabindex="0">${e(words)}</span>` + gloss(text.slice(at + words.length), { seen });
  }
  // The lines of a command, each one under a comment that says what it is for. The comment is only to
  // read: selecting or copying takes the commands alone, since not every shell takes a line with #.
  function commandLines(command) {
    const notes = window.KAFKA_COMMANDS ? window.KAFKA_COMMANDS.notes(command) : [];
    return command
      .split('\n')
      .map((l, i) => `${notes[i] ? `<span class="cmd-note"># ${e(L(notes[i]))}</span>` : ''}<span class="cmd-text">${e(l)}</span>`)
      .join('');
  }
  const commandOnly = (command) => command.split('\n').filter((l) => !l.startsWith('#')).join('\n');
  // The questions of a step, numbered, each one with its answer closed: first think it, then see it.
  function stepAsks(s) {
    if (!s.asks) return '';
    const see = (slugs) => slugs.map((slug) => course.lessons.find((l) => l.slug === slug)).map((l) => `<a href="${link(l)}">${String(l.id).padStart(2, '0')} ${e(L(l.title))}</a>`).join(' · ');
    return `<ol class="step-asks${s.asks.length === 1 ? ' one' : ''}">${s.asks.map((x) => `<li><span class="ask-question">${gloss(L(x.question))}</span><details><summary>${t('See the answer', 'Ver la respuesta')}</summary><p>${gloss(L(x.answer))}</p><p class="ask-see">${x.see.length === 1 ? t('Lesson', 'Lección') : t('Lessons', 'Lecciones')}: ${see(x.see)}</p></details></li>`).join('')}</ol>`;
  }
  // Why the step is done, right after what it says to do.
  const stepWhy = (s) => `<p class="step-why"><strong>${t('Why', 'Por qué')}</strong> ${gloss(L(s.why))}</p>`;
  // The file of the kit that a step talks about, whole.
  function kitFile(s) {
    const f = s.shows && window.KAFKA_CODE?.[s.shows];
    return f ? `<div class="kit-file"><span class="observe-where">${e(f.file)}</span><pre><code>${e(f.text)}</code></pre></div>` : '';
  }
  // Where what the step says can be seen on the disk of a broker: the file, the command and what to
  // look at. It opens on a click, to copy the command and to read it next to the terminal.
  function evidence(s) {
    const x = s.evidence;
    if (!x) return '';
    const folder = !x.file.endsWith('.log');
    return `<details class="evidence"><summary>${t('See the evidence', 'Ver la evidencia')}</summary><dl><dt>${folder ? t('Folder', 'Carpeta') : t('File', 'Archivo')}</dt><dd><code>${e(x.file)}</code>, ${t('inside the container', 'adentro del contenedor')} <code>${e(x.service)}</code></dd><dt>${t('How to see it', 'Cómo verlo')}</dt><dd class="evidence-command"><button class="btn" data-copy-evidence="${lesson.lab.indexOf(s)}">${t('Copy', 'Copiar')} ⧉</button><pre><code>${e(x.command)}</code></pre></dd><dt>${t('What to look at', 'Qué mirar')}</dt><dd>${gloss(L(x.look))}</dd></dl></details>`;
  }
  /* Lessons with a practice topic point at it in the live viewer of lesson 01. */
  // The practice topic of this lesson, read from its prepare step: lab1, lab34. A lesson without one
  // has no link to the viewer.
  function practiceTopic() {
    const m = lesson.lab.map((s) => /lab prepare (\d+)/.exec(s.command || '')).find(Boolean);
    return m ? 'lab' + m[1] : '';
  }
  // A link and not an embedded page: the viewer runs on the reader's machine and opens in its own
  // tab, on the topic of this lesson and in the language of the page.
  function visorLink() {
    // The viewer starts in lesson 01: before it there is nothing to open.
    const topic = lesson.id >= course.lessons.find((l) => l.slug === 'start').id ? practiceTopic() : '';
    return topic
      ? `<a class="btn visor-link" href="http://localhost:18090/?topic=${topic}&amp;lang=${lang}" target="_blank" rel="noopener noreferrer" title="${t('Opens the live viewer of your lab on the topic of this lesson', 'Abre el visor en vivo de tu laboratorio en el tópico de esta lección')}">${t('Open', 'Abrí')} <strong>${topic}</strong> ${t('in the viewer', 'en el visor')} ↗</a>`
      : '';
  }
  // Shown once the viewer link is used: where the viewer runs and which step of this lab starts it.
  // The new tab cannot say why it does not connect, and the page cannot ask localhost itself
  // without a browser permission prompt, so the hint says what to check instead.
  function visorHint() {
    const n = lesson.lab.findIndex((s) => /up -d.*\bvisor\b/.test(s.command || '')) + 1;
    if (!visorLink() || !n) return '';
    const up = '<code>docker compose up -d visor</code>';
    const notYet =
      n === 1
        ? t(`if you have not run step 1 yet, start there`, `si todavía no hiciste el paso 1, empezá por ahí`)
        : t(`if you have not reached step ${n} yet, follow the lab up to it`, `si todavía no llegaste al paso ${n}, seguí el laboratorio hasta ahí`);
    return `<p class="visor-hint" role="status"${visorOpened ? '' : ' hidden'}><button type="button" class="visor-hint-close" data-visor-close aria-label="${t('Close the note', 'Cerrá la nota')}" title="${t('Close the note', 'Cerrá la nota')}">×</button><strong><span aria-hidden="true">⚠</span> ${t('Viewer not opening?', '¿El visor no abre?')}</strong> ${t(
      `The viewer runs on your machine, at localhost:18090, and step ${n} of this lab starts it. If the new tab cannot connect, the viewer is not running: ${notYet}; if you have, start the viewer with ${up} from the labs folder and open it again.`,
      `El visor corre en tu máquina, en localhost:18090, y lo levanta el paso ${n} de este laboratorio. Si la pestaña nueva no se puede conectar, el visor no está corriendo: ${notYet}; si ya lo hiciste, levantalo con ${up} desde la carpeta labs y abrilo de nuevo.`,
    )}</p>`;
  }
  function quizQuestion(q, qi) {
    const chosen = answers[qi],
      done = chosen !== undefined,
      correct = chosen === q.correct;
    // A wrong option says why it is wrong and invites another try; the right one gets the explanation.
    const why = correct ? null : q.why?.[chosen];
    const feedback = why ? `${gloss(L(why))} <span class="quiz-retry">${t('Try another option.', 'Probá otra opción.')}</span>` : gloss(L(q.explanation));
    return `<div class="quiz-block"><span class="eyebrow">${t('QUESTION', 'PREGUNTA')} ${qi + 1} / ${lesson.quiz.length}</span><h2 class="quiz-question">${e(L(q.question))}</h2>${q.options.map((o, i) => `<button class="answer ${chosen === i ? (correct ? 'selected' : 'incorrect') : ''}" data-answer="${qi}:${i}" aria-pressed="${chosen === i}"><span class="letter" aria-hidden="${chosen === i}">${chosen === i ? (correct ? '✓' : '✗') : String.fromCharCode(65 + i)}</span>${e(L(o))}</button>`).join('')}${done ? `<div class="quiz-feedback ${correct ? 'right' : 'wrong'}" aria-live="polite"><span class="sr-only">${correct ? t('Correct.', 'Correcto.') : t('Incorrect.', 'Incorrecto.')} </span>${feedback}</div>` : ''}${tips[qi] ? `<div data-tip-slot="${qi}"></div>` : `<button type="button" class="btn tip-btn" data-tip="${qi}">${correct ? t('See it move', 'Verlo en movimiento') : t('Tip', 'Pista')}</button>`}</div>`;
  }
  function quizCompletion() {
    return `<div class="quiz-completion"><span class="eyebrow">${progress[lesson.slug]?.lab ? t('✓ Lab, marked by you', '✓ Laboratorio, marcado por vos') : t('○ Docker lab', '○ Laboratorio Docker')} &nbsp; ${progress[lesson.slug]?.quiz ? t('✓ Checkpoint, passed', '✓ Control, aprobado') : t('○ Checkpoint', '○ Control')}</span>${reading() ? '' : `<button class="btn" data-tab="lab">${t('Return to lab', 'Volvé al laboratorio')}</button>`}${progress[lesson.slug]?.lab && progress[lesson.slug]?.quiz && lesson.id < course.lessons.length - 1 ? `<a class="btn primary" href="${link(course.lessons[lesson.id + 1])}">${t('Next lesson', 'Siguiente lección')} →</a>` : ''}</div>`;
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
    return `<div class="quiz-layout"><section><span class="eyebrow">${t('RETRIEVE IT. THEN EXPLAIN IT.', 'RECORDALO. DESPUÉS EXPLICALO.')}</span>${lesson.quiz.map(quizQuestion).join('')}${quizCompletion()}${answered === total ? askQuiz() : ''}</section><aside class="feedback">${quizMark()}<p class="quiz-score" aria-live="polite">${right} / ${total}</p><h2>${headline}</h2><p>${t('Choose an answer before looking back at the model. The explanation matters more than the score; a wrong answer can be tried again.', 'Elegí una respuesta antes de volver al modelo. La explicación importa más que el puntaje; una respuesta incorrecta se puede volver a intentar.')}</p><p>${t('Afterward, explain your answers aloud as if you were teaching a teammate.', 'Después, explicá tus respuestas en voz alta como si se las enseñaras a alguien de tu equipo.')}</p>${reading() ? '' : `<button class="btn" data-tab="learn">${t('Revisit the model', 'Volvé al modelo')} ↗</button>`}</aside></div>`;
  }
  function documentView() {
    const data = KafkaVisuals.render(lesson.visual, frame, sim, lang, theme);
    const unit = lesson.unit;
    const sections = [
      ['model', t('Model', 'Modelo')],
      ['learn', t('Understand', 'Entendé')],
      ['lab', t('Docker lab', 'Laboratorio')],
      ['check', t('Checkpoint', 'Control')],
      ['sources', t('Go deeper', 'Profundizá')],
      ...(forumOn ? [['forum', t('Discussion', 'Discusión')]] : []),
    ];
    const heading = `<div class="lesson-heading"><div><span class="eyebrow">${t('UNIT', 'UNIDAD')} ${unit} / ${e(L(course.units[lesson.unit]))} / <strong class="lesson-here">${t('LESSON', 'LECCIÓN')} ${String(lesson.id).padStart(2, '0')}</strong></span><h1>${e(L(lesson.title))}</h1>${intro()}</div></div>${purpose('')}<nav class="doc-nav" aria-label="${t('Lesson sections', 'Secciones de la lección')}">${sections.map(([a, b]) => `<a href="#doc-${a}">${b}</a>`).join('')}</nav>`;
    const model = `<section class="doc-section doc-model" id="doc-model" aria-label="${t('Interactive model', 'Modelo interactivo')}"><div class="scene-top"><span><i class="live-dot"></i>${t('ILLUSTRATIVE MODEL', 'MODELO ILUSTRATIVO')}</span><span>${t('Select an object to inspect', 'Seleccioná un objeto para inspeccionar')}</span></div><div class="diagram" id="diagram">${data.svg}</div><div class="diagram-tools">${controlsHTML(data.controls)}<button class="btn" data-action="animate" title="${t('Watch the model tell this scene, beat by beat', 'Mirá cómo el modelo cuenta esta escena, paso a paso')}">▶ ${playLabel()}</button>${restoreButton()}<button class="btn" data-action="expand" aria-label="${t('Expand the visual model', 'Ampliá el modelo visual')}" title="${t('Expand the visual model', 'Ampliá el modelo visual')}">⤢</button><button class="btn" data-action="reset-model" title="${t('Reset visual model', 'Reiniciá el modelo visual')}">↺</button></div><div class="doc-scenes"><span>${t('SCENE', 'ESCENA')} ${frame + 1} / ${lesson.frames.length}</span>${lesson.frames.map((_, i) => `<button class="step-dot ${i === frame ? 'active' : ''}" data-frame="${i}" aria-label="${t('Scene', 'Escena')} ${i + 1}" aria-pressed="${i === frame}"></button>`).join('')}<span>${e(L(lesson.frames[frame].title))}</span></div><p class="model-note">${t('This model runs in your browser. The Docker lab is a separate, real experiment.', 'Este modelo corre en tu navegador. El laboratorio Docker es un experimento real y separado.')}</p></section>`;
    const learn = `<section class="doc-section" id="doc-learn"><h2 class="doc-title">${t('Understand', 'Entendé')}</h2>${lesson.frames.map((f, i) => `<article class="doc-frame"><span class="eyebrow">${t('SCENE', 'ESCENA')} ${i + 1} / ${lesson.frames.length}</span><h3>${e(L(f.title))}</h3>${f.beats ? `<button class="btn play-scene" data-play-scene="${i}">▶ ${t('Watch the scene', 'Mirá la escena')}</button>` : ''}${story(f, i)}<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(f.rule))}</div></article>`).join('')}<div class="experiment-tip"><strong>${t('Try the model.', 'Probá el modelo.')}</strong> ${gloss(L(lesson.experiment))}</div></section>`;
    const lab = `<section class="doc-section" id="doc-lab"><h2 class="doc-title">${t('Docker lab', 'Laboratorio Docker')}</h2><div class="lab-context">${labContext()} <a href="${prefix}downloads/kafka-labs.zip" download>${t('Download kit', 'Descargá el kit')} ↓</a> ${visorLink()}</div>${visorHint()}${lesson.lab.map((st, i) => `<article class="doc-step"><span class="eyebrow">${t('STEP', 'PASO')} ${i + 1} / ${lesson.lab.length}</span><h3>${e(L(st.title))}</h3><p>${labText(st)}</p>${stepAsks(st)}${stepWhy(st)}${kitFile(st)}<div class="lab-command"><div class="command-title"><span>TERMINAL</span><button data-copy="${i}">${t('Copy', 'Copiar')} ⧉</button></div><pre><code>${commandLines(st.command)}</code></pre></div>${observeBlock(st)}${commandParts(st)}</article>`).join('')}${takeaway()}<div class="lab-done">${progress[lesson.slug]?.lab ? labMarked() : `<button class="btn primary" data-action="lab-done">${t('I ran & understood it', 'Lo ejecuté y entendí')} ✓</button>`}${markNote()}</div>${askLab()}</section>`;
    const check = `<section class="doc-section" id="doc-check"><h2 class="doc-title">${t('Checkpoint', 'Control')}</h2>${quizView()}</section>`;
    const sources = `<section class="doc-section" id="doc-sources"><h2 class="doc-title">${t('Go deeper', 'Profundizá')}</h2><div class="reference-wrap">${sourcesView()}</div></section>`;
    const forum = forumOn ? `<section class="doc-section" id="doc-forum"><h2 class="doc-title">${t('Discussion', 'Discusión')}</h2><div class="reference-wrap">${forumView()}</div></section>` : '';
    return `<div class="workspace"><main class="lesson-main document" id="main" tabindex="-1">${heading}${model}${learn}${lab}${check}${sources}${forum}</main></div>`;
  }
  function sourcesView() {
    const source = refs.sources[lesson.source];
    return `<section class="source-card"><span class="eyebrow">${t('PRIMARY REFERENCE', 'REFERENCIA PRIMARIA')}</span><h2>${t('Follow the idea to its source.', 'Seguí la idea hasta su fuente.')}</h2><p>${t(`Course baseline: Apache Kafka ${course.kafka}. Official references were checked on ${dateText()}. The lessons are written independently; the diagrams are teaching models, not captured production traces.`, `Base del curso: Apache Kafka ${course.kafka}. Referencias oficiales verificadas el ${dateText()}. Las lecciones son originales; los diagramas son modelos didácticos, no trazas de producción.`)}</p><a href="${source[1]}" target="_blank" rel="noopener noreferrer">${e(source[0])} ↗</a></section><section class="source-card"><h2>${t('Read the experiment itself.', 'Leé el experimento por dentro.')}</h2><p>${t('Every activity uses the included Compose configuration and readable Java client. Keep the version pins when reproducing results. The source is the place to inspect the actual API calls, timing limits and recovery behavior. Lab.java dispatches each command to a small class next to it (Topics, Producing, Consuming, Transactions, Integrations, Security, Clusters); the complete source is in the lab kit.', 'Cada actividad usa la configuración Compose incluida y un cliente Java legible. Conservá las versiones fijadas para reproducir resultados. En el código podés inspeccionar las llamadas reales, límites de tiempo y recuperación. Lab.java deriva cada comando a una clase chica que está al lado (Topics, Producing, Consuming, Transactions, Integrations, Security, Clusters); el código completo viene en el kit.')}</p>${lesson.visual === 'spring' ? `<a href="${prefix}labs/spring/src/main/java/course/spring/OrderProducer.java" download>OrderProducer.java ↓</a> &nbsp; <a href="${prefix}labs/spring/src/main/java/course/spring/OrderConsumer.java" download>OrderConsumer.java ↓</a>` : `<a href="${prefix}labs/src/main/java/course/Lab.java" download>Lab.java ↓</a>`} &nbsp; <a href="${prefix}labs/compose.yaml" download>compose.yaml ↓</a> &nbsp; <a href="${prefix}downloads/kafka-labs.zip" download>${t('Complete lab kit', 'Kit completo')} ↓</a></section><section class="source-card"><h2>${t('Make it stick.', 'Hacé que te quede.')}</h2><p>${t('Predict the outcome before each command. Keep a small lab notebook: prediction, observed result, explanation, and what the experiment does not prove. Repeat the activity after a day without reading the steps first.', 'Predecí el resultado antes de cada comando. Llevá un cuaderno breve: predicción, resultado observado, explicación y qué no prueba el experimento. Repetí la actividad al día siguiente sin leer primero los pasos.')}</p><p>${t('And keep it in sight: thirty posters to print, in A2 or A3, with the big picture, its parts and the default values, in the colors of the course.', 'Y tenelo a la vista: treinta pósters para imprimir, en A2 o A3, con el panorama, sus partes y los valores por defecto en los colores del curso.')} <a href="${postersLink('en')}" download>${t('In English', 'En inglés')} ↓</a> &nbsp; <a href="${postersLink('es')}" download>${t('In Spanish', 'En español')} ↓</a></p><button class="btn" data-action="glossary">${t('Explore the visual glossary', 'Explorá el glosario visual')} →</button></section>${lesson.id === 0 ? `<section class="source-card"><h2>${t('Not sure what Kafka is yet?', '¿Todavía no sabés qué es Kafka?')}</h2><p>${t('Five minutes on what it is, where it came from, where it fits and where it does not, before the first lesson.', 'Cinco minutos sobre qué es, de dónde salió, dónde encaja y dónde no, antes de la primera lección.')}</p><a href="${aboutLink()}">${t('What Kafka is', 'Qué es Kafka')} →</a></section>` : ''}`;
  }
  // The thread of the lesson. Opening its tab loads it; the reading skin has every section in one
  // page, so there it waits for its button.
  function forumView() {
    return `<section class="source-card forum-card"><h2>${t('Talk about this lesson.', 'Hablá de esta lección.')}</h2><p>${t('Questions, what you observed, what did not match the model. The thread of this lesson lives in GitHub Discussions; reading is open, posting needs a GitHub account.', 'Preguntas, lo que observaste, lo que no coincidió con el modelo. El hilo de esta lección vive en GitHub Discussions; leer es abierto, publicar pide una cuenta de GitHub.')}${reading() ? ' ' + t('Nothing is loaded from the forum until you open it.', 'No se carga nada del foro hasta que lo abrís.') : ''}</p><div class="forum" id="forum">${reading() ? `<button class="btn primary" data-action="forum">${t('Open the discussion', 'Abrir la discusión')} →</button>` : ''}</div></section>`;
  }
  // A quiet way to the thread where a doubt shows up: below the lab, and below a checkpoint once
  // every question has an answer.
  function askForum(doubt) {
    if (!forumOn) return '';
    const label = t('Ask in the discussion', 'Preguntá en la discusión');
    return `<p class="forum-ask">${doubt} ${reading() ? `<a href="#doc-forum">${label}</a>` : `<button type="button" data-tab="forum">${label}</button>`}</p>`;
  }
  const askLab = () => askForum(t('Got something different?', '¿Te dio otra cosa?'));
  const askQuiz = () => askForum(t('Still not clear?', '¿No te cerró?'));
  function render() {
    document.documentElement.lang = lang === 'es' ? 'es-AR' : 'en';
    document.documentElement.dataset.theme = theme;
    document.title = about
      ? L({ about: window.KAFKA_ABOUT, streams: window.KAFKA_ABOUT_STREAMS, videos: window.KAFKA_VIDEOS }[page].title) + ' · Kafka from scratch'
      : home
        ? t('Kafka from scratch. A visual field guide', 'Kafka desde cero. Una guía visual')
        : L(lesson.title) + ' · Kafka from scratch';
    const scrolled = window.scrollY;
    stopAnimation();
    $('#app').innerHTML =
      `<a class="skip-link" href="#main">${t('Skip to lesson', 'Ir a la lección')}</a><div class="shell">${header()}${page === 'videos' ? videosView() : page === 'streams' ? streamsView() : about ? aboutView() : home ? homeView() : mainView()}${footer()}</div><dialog class="dialog" id="dialog"></dialog><div class="sr-only" aria-live="polite" id="announce"></div>`;
    bind();
    // On a narrow screen the row of tabs may scroll: the open one stays in view.
    const tabs = $('.tabs');
    if (tabs && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = $('#tab-' + currentTab).offsetLeft - tabs.offsetLeft - 24;
    if (lesson && currentTab === 'forum' && !reading()) openForum();
    // The reading skin scrolls the document; a re-render must not send the reader back to the top.
    if (theme === 'reading' && scrolled) window.scrollTo(0, scrolled);
  }
  function updateURL() {
    if (!lesson) return;
    const u = new URL(location.href);
    u.searchParams.set('lang', lang);
    u.searchParams.set('theme', theme);
    u.searchParams.set('view', currentTab);
    if (currentTab === 'learn') u.searchParams.set('step', frame);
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
    // One video at a time.
    document.querySelectorAll('.videos video').forEach((el) => (el.onplay = () => document.querySelectorAll('.videos video').forEach((x) => x !== el && x.pause())));
    document
      .querySelectorAll('[data-theme-pick]')
      .forEach((el) => (el.onchange = () => setTheme(el.value)));
    document
      .querySelectorAll('[data-copy]')
      .forEach((el) => (el.onclick = () => copyText(commandOnly(lesson.lab[+el.dataset.copy].command))));
    document.querySelectorAll('[data-copy-evidence]').forEach((el) => (el.onclick = () => copyText(lesson.lab[+el.dataset.copyEvidence].evidence.command)));
    document.querySelectorAll('[data-copy-code]').forEach((el) => (el.onclick = () => copyText(window.KAFKA_CODE[el.dataset.copyCode].text)));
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
          if (currentTab === 'forum' && el.dataset.tab === 'forum') return;
          currentTab = el.dataset.tab;
          surface = currentTab === 'lab' ? 'notes' : 'visual';
          updatePanel();
        }),
    );
    bindBeats();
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
    // A tip stays open while the page is drawn again: its animation goes back to its place, and it
    // tells the end once the answer is right.
    const solved = (qi) => answers[qi] === lesson.quiz[qi].correct;
    document.querySelectorAll('[data-tip]').forEach(
      (el) =>
        (el.onclick = () => {
          const qi = +el.dataset.tip;
          tips[qi] = window.kafkaTip(window.KAFKA_TIP_OF[lesson.slug][qi], lang, solved(qi));
          el.replaceWith(tips[qi].node);
          tips[qi].node.querySelector('.btn.primary').focus({ preventScroll: true });
          tips[qi].node.scrollIntoView({ block: 'nearest' });
        }),
    );
    document.querySelectorAll('[data-tip-slot]').forEach((el) => {
      const qi = +el.dataset.tipSlot;
      el.replaceWith(tips[qi].node);
      tips[qi].repaint(lang);
      if (solved(qi)) tips[qi].open();
    });
    document.querySelectorAll('[data-answer]').forEach(
      (el) =>
        (el.onclick = () => {
          const [qi, choice] = el.dataset.answer.split(':').map(Number);
          answers[qi] = choice;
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
          Object.assign(sim, { ...KafkaVisuals.render(lesson.visual, frame, sim, lang, theme).values, ...sim });
          undoSim = null;
          const before = sim.pos || 0;
          if (a === 'append') sim.count = Math.min(8, (sim.count || 4) + 1);
          if (a === 'read') sim.pos = Math.min(sim.count || 4, (sim.pos || 0) + 1);
          if (a === 'commit') sim.commit = sim.pos || 0;
          refreshModel();
          // A poll and a commit are shown moving: the record read, or nothing at the end of the log;
          // the offset that goes to __consumer_offsets, even when it is the same one again.
          if (a === 'read') flash(sim.pos > before ? 'E' + sim.pos : t('0 records', '0 mensajes'), sim.pos > before ? 'r' + (sim.pos - 1) : 'p0', 'poll');
          if (a === 'commit') flash('commit ' + sim.commit, 'commit', 'offsets');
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
          sim[el.dataset.seg] = JSON.parse(el.value);
          refreshSVG();
        }),
    );
    if ($('#unit-select'))
      $('#unit-select').onchange = (event) => {
        location.href = link(course.lessons.find((l) => l.unit === +event.target.value));
      };
    // A page with two drawings: each one answers for its own objects.
    if (page !== 'streams') bindObjects();
    document.querySelectorAll('[data-about-model]').forEach((el) => bindObjects(KafkaVisuals.render(el.dataset.aboutModel, +el.dataset.aboutStep, {}, lang, theme), el));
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
    const v = KafkaVisuals.render(lesson.visual, frame, sim, lang, theme);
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
  // The beats of the scene on screen, from KafkaVisuals.beats(): in each one a token moves from one
  // place of the model to another, what the beat adds is drawn, a bubble beside it says what
  // happens and the text of the scene marks the beat. With reduced motion nothing moves by itself:
  // the token jumps and the bubble steps on a click.
  let anim = null;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  function stopAnimation() {
    if (!anim) return;
    clearTimeout(anim.fade);
    SceneFocus.clear(anim.svg);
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
    return KafkaVisuals.beats(storyOf(frame) || [], lang, theme);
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
      if (!KafkaVisuals.render(lesson.visual, i, sim, lang, theme).story) {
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
    // A bubble the reader moved stays where they left it for the rest of that scene.
    const moved = anim && anim.scene === frame ? anim.moved : null;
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
    anim = { moments, layer, bubble, svg, area, scene: frame, moved };
    dragBubble(anim);
    moment(Math.max(0, Math.min(moments.length - 1, start)));
  }
  // Puts the bubble at a point of the model, never outside it, and keeps it there.
  function moveBubble(a, left, top) {
    const box = a.area.getBoundingClientRect(), b = a.bubble;
    a.moved = [Math.max(0, Math.min(left, box.width - b.offsetWidth)), Math.max(0, Math.min(top, box.height - b.offsetHeight))];
    b.style.left = a.moved[0] + 'px';
    b.style.top = a.moved[1] + 'px';
  }
  // The bar of the bubble moves it, with the mouse, a finger or a pen; its handle, with the arrow keys.
  function dragBubble(a) {
    const b = a.bubble;
    b.addEventListener('pointerdown', (ev) => {
      const handle = ev.target.closest('[data-anim="move"]');
      if (!ev.target.closest('.anim-bar') || (ev.target.closest('button') && !handle)) return;
      ev.preventDefault();
      handle?.focus();
      const dx = ev.clientX - b.offsetLeft, dy = ev.clientY - b.offsetTop;
      b.setPointerCapture(ev.pointerId);
      b.classList.add('moving');
      const go = (m) => moveBubble(a, m.clientX - dx, m.clientY - dy);
      const end = () => {
        b.classList.remove('moving');
        b.removeEventListener('pointermove', go);
        b.removeEventListener('pointerup', end);
        b.removeEventListener('pointercancel', end);
      };
      b.addEventListener('pointermove', go);
      b.addEventListener('pointerup', end);
      b.addEventListener('pointercancel', end);
    });
    b.addEventListener('keydown', (ev) => {
      const by = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[ev.key];
      if (!by || !ev.target.closest('[data-anim="move"]')) return;
      ev.preventDefault();
      ev.stopPropagation();
      moveBubble(a, b.offsetLeft + by[0], b.offsetTop + by[1]);
    });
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
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // What the earlier moments added stays, so a moment can be reached from any other.
    a.layer.innerHTML = a.moments.slice(0, i + 1).map((x) => x.add || '').join('');
    a.svg.querySelectorAll('.anim-mark').forEach((n) => n.classList.remove('anim-mark'));
    [...(m.mark || []), ...(m.look || [])].forEach((id) => a.svg.querySelector(`[data-node="${id}"]`)?.classList.add('anim-mark'));
    // The text of the scene marks the beat being shown.
    document.querySelectorAll('.beat').forEach((n) => n.classList.toggle('active', +n.dataset.scene === frame && +n.dataset.beat === i));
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
    // The light on what the beat talks about, its other tokens and the pointer: assets/scene-focus.js.
    SceneFocus.show(a.svg, a.layer, m, place, still);
    a.bubble.innerHTML = `<p>${gloss(m.text)}</p><div class="anim-bar"><button type="button" data-anim="move" title="${t('Drag to move', 'Arrastrá para mover')}" aria-label="${t('Move this box with the arrow keys', 'Mové este cuadro con las flechas')}">✥</button><span>${i + 1} / ${total}</span><button type="button" data-anim="prev" aria-label="${t('Previous moment', 'Momento anterior')}" ${i === 0 ? 'disabled' : ''}>‹</button><button type="button" data-anim="next" aria-label="${i === total - 1 ? t('Play it again', 'Verla de nuevo') : t('Next moment', 'Momento siguiente')}">${i === total - 1 ? '↺' : '›'}</button><button type="button" data-anim="close" aria-label="${t('Close the animation', 'Cerrá la animación')}">×</button></div>`;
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
      const drawn = [...a.layer.children].filter((n) => !n.classList.contains('anim-token') && !n.classList.contains('anim-pointer')).map((n) => [n.getBoundingClientRect(), 1]);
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
      if (a.moved) moveBubble(a, ...a.moved);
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
    const v = KafkaVisuals.render(lesson.visual, frame, sim, lang, theme);
    $('#diagram').innerHTML = v.svg;
    bindObjects();
    refreshStory();
    if (focused) document.querySelector(`[data-sim-action="${focused}"]`)?.focus();
  }
  function inspect(key, model = null, area = null, el = null) {
    const v = model || aboutModel || KafkaVisuals.render(lesson.visual, frame, sim, lang, theme),
      text = v.details[key];
    if (!text) return;
    const target = area || $('#dialog[open] .expanded-model') || $('#diagram');
    target.querySelector('.object-info')?.remove();
    const div = document.createElement('div');
    div.className = 'object-info';
    div.innerHTML = `${v.scripts?.[key] ? `<strong class="script-name">${e(window.KAFKA_SCRIPTS[key].name)}</strong>` : ''}${gloss(text)}${v.scripts?.[key] ? scriptDetail(window.KAFKA_SCRIPTS[key]) : ''}<button aria-label="${t('Close details', 'Cerrá los detalles')}">×</button>`;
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
  // What the detail of a script of Kafka adds to its text: what does the same from Java, an example,
  // and the code, which is one line that starts a Java program.
  function scriptDetail(s) {
    const java = s.cls.split('.').pop(), code = (x) => `<code>${e(x)}</code>`;
    const same = s.admin
      ? `${t('From Java, with Admin:', 'Desde Java, con Admin:')} ${s.admin.map((m) => code(m + '()')).join(', ')}.`
      : `${t('From Java:', 'Desde Java:')} ${code(s.client)}.`;
    const says = s.admin
      ? t(`The script only starts a Java program, ${java}, and that program uses the same Admin client that you can use from your code. That is why the terminal and Java do the same.`, `El script solo arranca un programa Java, ${java}, y ese programa usa el mismo cliente Admin que podés usar desde tu código. Por eso la terminal y Java hacen lo mismo.`)
      : t(`The script only starts a Java program, ${java}, which uses a ${s.client} like the one of your code. KAFKA_HEAP_OPTS is the memory it can take: up to 512 MB.`, `El script solo arranca un programa Java, ${java}, que usa un ${s.client} como el de tu código. KAFKA_HEAP_OPTS es la memoria que puede ocupar: hasta 512 MB.`);
    return `<p>${same}</p><details class="cmd-code"><summary>${t('See an example', 'Ver un ejemplo')}</summary><div class="cmd-code-body"><pre><code>${e(s.example)}</code></pre></div><p>${gloss(L(s.how))}</p></details><details class="cmd-code"><summary>${t('See the code', 'Ver el código')} · <code>${e(s.name)}</code></summary><div class="cmd-code-body"><pre><code>${e(s.text)}</code></pre></div><p>${says} <a href="https://github.com/apache/kafka/blob/${course.kafka}/tools/src/main/java/org/apache/kafka/tools/${s.cls.replaceAll('.', '/')}.java" target="_blank" rel="noopener noreferrer">${java}.java ↗</a></p></details>`;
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
    if (reading() && (a === 'next' || a === 'prev')) {
      // In the reading skin the arrows only move the model between its scenes.
      frame = Math.max(0, Math.min(lesson.frames.length - 1, frame + (a === 'next' ? 1 : -1)));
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
      const scene = currentTab === 'learn' && frame < lesson.frames.length - 1;
      if (currentTab === 'learn') {
        if (frame < lesson.frames.length - 1) {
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
      copyText(commandOnly(lesson.lab[labStep].command));
    } else if (a === 'glossary') {
      glossaryIndex = 0;
      glossarySearch = '';
      openGlossary();
    } else if (a === 'expand') {
      const v = KafkaVisuals.render(lesson.visual, frame, sim, lang, theme);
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
    for (const g of window.KAFKA_GLOSSARY || []) {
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
  // The English name of a term that the Spanish pages call by another name: the exam uses it.
  const alsoCalled = (g) => {
    const plain = (x) => x.toLowerCase().replaceAll('-', ' '), en = g.term.en;
    return lang === 'es' && !plain(g.term.es).startsWith(plain(en)) ? ` <span class="term-en" lang="en">${e(/^.[a-z]+( [a-z]|$)/.test(en) ? en.toLowerCase() : en)}</span>` : '';
  };
  function showTerm(word) {
    // Words of a step that name its sample data have a note of their own, not a card of the glossary.
    const step = word.dataset.seed !== undefined ? lesson.lab[+word.dataset.seed] : null;
    const g = step ? { note: step.seed.note } : (window.KAFKA_GLOSSARY || []).find((x) => x.id === word.dataset.term);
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
    if (step) pop.innerHTML = `<p class="term-pop-title"><strong>${t('Sample data', 'Datos de ejemplo')}</strong> <code>${e(/lab (\S*seed[^\n]*)/.exec(step.command)?.[1] || 'seed 24')}</code></p><p>${e(L(g.note))}</p><small>${t('seed loads sample data, so that the lab has something to work with.', 'seed carga datos de ejemplo, para que el laboratorio tenga con qué trabajar.')}</small>`;
    else pop.innerHTML = `<p class="term-pop-title"><strong>${e(L(g.term))}</strong>${alsoCalled(g)}</p><p>${e(L(g.short))}</p><small>${t('Click the word for its card in the glossary', 'Hacé clic en la palabra para ver su ficha en el glosario')}</small>`;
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
    const i = (window.KAFKA_GLOSSARY || []).findIndex((x) => x.id === id);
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
  // How a term relates to the others, by name. A long row shows its first eight, and the rest on a click.
  function relations(g) {
    const names = window.KAFKA_GLOSSARY.relations, one = (id) => `<button type="button" class="btn" data-related="${id}">${e(L(window.KAFKA_GLOSSARY.find((x) => x.id === id).term))}</button>`;
    return `<dl class="glossary-rel">${Object.entries(g.rel).map(([k, l]) => `<div><dt>${e(L(names[k]))}</dt><dd>${l.slice(0, 8).map(one).join('')}${l.length > 8 ? `<details><summary>${l.length - 8} ${t('more', 'más')}</summary>${l.slice(8).map(one).join('')}</details>` : ''}</dd></div>`).join('')}</dl>`;
  }
  // The example of use of a function: its code, what goes in and what comes out, or what a table is left with.
  const example = (g) => (g.example ? `<div class="glossary-example"><strong>${t('An example', 'Un ejemplo')}</strong><pre><code>${e(g.example.code)}</code></pre><dl>${[[t('In', 'Entra'), g.example.in], [g.example.table ? t('The table', 'La tabla') : t('Out', 'Sale'), g.example.table || g.example.out]].map(([k, l]) => `<div><dt>${k}</dt><dd>${l.map((x) => `<code>${e(x)}</code>`).join('')}</dd></div>`).join('')}</dl></div>` : '');
  function openGlossary() {
    const fold = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(),
      q = fold(glossarySearch),
      named = (g) => (fold(g.term.en + ' ' + g.term.es).includes(q) ? 1 : 0);
    const entries = window.KAFKA_GLOSSARY.filter((g) =>
      fold([g.term.en, g.term.es, g.short.en, g.short.es].join(' ')).includes(q),
    ).sort((a, b) => named(b) - named(a));
    glossaryIndex = Math.max(0, Math.min(glossaryIndex, entries.length - 1));
    const g = entries[glossaryIndex],
      lesson = g ? course.lessons.find((l) => l.slug === g.lessons[0]) : null,
      model = g && !g.figure ? KafkaVisuals.render(lesson.visual, 0, {}, lang, theme) : null;
    dialog(
      t('Visual glossary', 'Glosario visual'),
      `<label class="sr-only" for="glossary-search">${t('Search glossary', 'Buscá en el glosario')}</label><input type="search" id="glossary-search" placeholder="${t('Find a concept…', 'Buscá un concepto…')}" value="${e(glossarySearch)}">${g ? `<span class="eyebrow">${glossaryIndex + 1} / ${entries.length}</span><h3 class="glossary-term">${e(L(g.term))}${alsoCalled(g)}</h3><p>${e(L(g.short))}</p>${g.more ? `<p>${e(L(g.more))}</p>` : ''}<div class="glossary-art${g.figure ? ' glossary-figure' : ''}">${g.figure ? L(g.figure.svg) : model.svg}</div>${g.notes ? `<dl class="glossary-notes">${g.notes.map(([k, v, code]) => `<dt>${e(L(k))}</dt><dd>${e(L(v))}${code ? `<pre><code>${e(code)}</code></pre>` : ''}</dd>`).join('')}</dl>` : ''}${example(g)}${relations(g)}<a href="${link(lesson)}">${t('See it in lesson', 'Miralo en la lección')} ${String(lesson.id).padStart(2, '0')}: ${e(L(lesson.title))} →</a><div class="dialog-footer"><button class="btn" id="gloss-prev" ${glossaryIndex === 0 ? 'disabled' : ''}>← ${t('Previous', 'Anterior')}</button><button class="btn" id="gloss-next" ${glossaryIndex === entries.length - 1 ? 'disabled' : ''}>${t('Next', 'Siguiente')} →</button></div>` : `<p>${t('No matching concept. Try another term.', 'No hay coincidencias. Probá con otro término.')}</p>`}`,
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
    document.querySelectorAll('[data-related]').forEach((el) => (el.onclick = () => {
      glossarySearch = '';
      glossaryIndex = window.KAFKA_GLOSSARY.findIndex((x) => x.id === el.dataset.related);
      openGlossary();
    }));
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
      `<div class="map-units" role="group" aria-label="${t('Units', 'Unidades')}">${course.units.map((u, i) => `<button class="btn ${i === mapUnit ? 'active' : ''}" data-unit="${i}" aria-label="${e(L(u))}">${i}</button>`).join('')}</div><span class="eyebrow">${t('UNIT', 'UNIDAD')} ${mapUnit}</span><h3 class="glossary-term">${e(L(course.units[mapUnit]))}</h3><nav>${lessonLinks(mapUnit)}</nav>${home ? '' : `<p>${pictureButton('btn')} ${patternsButton('btn')}</p>`}<p>${score()} / ${course.lessons.length} ${t('lessons complete. Progress is stored on this browser only.', 'lecciones completas. El avance queda solo en este navegador.')}</p>`,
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
    const F = window.KAFKA_FORUM;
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
      `<p>${t('Each lesson has three or four visual scenes, a real Docker activity, and a checkpoint with three questions. Use the language switch at any time; your place stays the same. On small screens, switch between the visual model and the explanation.', 'Cada lección tiene tres o cuatro escenas visuales, una actividad Docker real y un control de tres preguntas. Podés cambiar el idioma cuando quieras sin perder tu lugar. En pantallas chicas, alterná entre el modelo y la explicación.')}</p><p>${t('The skin picker next to the language offers Classic, Dark, Reading and Projector. Reading turns each lesson into one scrolling page with larger type; Projector enlarges everything for a classroom screen. The choice is kept on this browser and travels in the page address.', 'El selector de apariencia junto al idioma ofrece Clásico, Oscuro, Lectura y Proyector. Lectura convierte cada lección en una página que se desplaza, con letra más grande; Proyector agranda todo para una pantalla de aula. La elección queda en este navegador y viaja en la dirección de la página.')}</p>${[
        [t('Next / previous scene or lab step', 'Siguiente / anterior escena o paso'), '→ / ←'],
        [t('Open the course map', 'Abrí el mapa del curso'), 'M'],
        [t('Open the glossary', 'Abrí el glosario'), 'G'],
        [t('Open the frequently asked questions', 'Abrí las preguntas frecuentes'), 'F'],
        [t('Close a dialog', 'Cerrá una ventana'), 'Esc'],
      ]
        .map(([a, b]) => `<div class="help-row"><span>${a}</span><kbd>${b}</kbd></div>`)
        .join(
          '',
        )}<p>${t('Progress is self-reported for labs. Completing a checkpoint does not prove that a Docker command ran. Progress stays in this browser; on the published site, signing in with GitHub, from the Prumathe home page, also keeps it on the server. There is no telemetry. Diagrams work offline; downloading Docker images needs internet the first time.', 'El avance de laboratorios lo declarás vos. Resolver un control no prueba que se ejecutó un comando Docker. El avance queda en este navegador; en el sitio publicado, entrar con GitHub, desde la portada de Prumathe, lo guarda también en el servidor. No hay telemetría. Los diagramas funcionan sin internet; la primera descarga de imágenes Docker necesita conexión.')}</p><p>${t('New to Kafka? Read', '¿Nuevo en Kafka? Leé')} <a href="${aboutLink()}">${t('What Kafka is', 'Qué es Kafka')}</a>${t(' first: five minutes on what it is, where it came from and where it fits.', ' primero: cinco minutos sobre qué es, de dónde salió y dónde encaja.')}</p><p>${t('Each lesson has a discussion in the Go deeper tab: threads on GitHub Discussions, shown through giscus only when you open them on the published site; posting needs a GitHub account.', 'Cada lección tiene una discusión en la pestaña Profundizá: hilos en GitHub Discussions, mostrados con giscus solo cuando los abrís en el sitio publicado; publicar pide una cuenta de GitHub.')}</p><a class="btn primary" href="${prefix}downloads/kafka-labs.zip" download>${t('Download the complete lab kit', 'Descargá el kit completo')} ↓</a>`,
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
      if (w.dataset.seed !== undefined) showTerm(w);
      else openTerm(w.dataset.term);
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
      if (w.dataset.seed !== undefined) showTerm(w);
      else openTerm(w.dataset.term);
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
  // videos.html?t=95#the-group-changes opens that video at that second, and plays it if the browser lets it start alone.
  const second = Number(query.get('t')), film = page === 'videos' && second > 0 && document.getElementById(location.hash.slice(1))?.querySelector('video');
  if (film) {
    film.addEventListener('loadedmetadata', () => {
      if (second < film.duration) film.currentTime = second;
      film.play().catch(() => {});
    }, { once: true });
    film.preload = 'metadata';
    film.scrollIntoView({ block: 'center' });
  }
})();

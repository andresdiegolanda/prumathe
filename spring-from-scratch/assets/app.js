(() => {
  'use strict';
  const course = window.SPRING_COURSE,
    V = window.CourseVisuals,
    CMD = window.SPRING_COMMANDS,
    $ = (s) => document.querySelector(s);
  const id = document.body.dataset.lesson,
    about = document.body.dataset.page === 'about',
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
    // How the lab writes its terminal lines: with Docker or with a JDK.
    runner = 'docker',
    // What the reader had changed in the model when a scene went back to its own drawing to be told.
    undoSim = null;
  try {
    lang = localStorage.getItem('spring-course-language') || 'en';
    progress = JSON.parse(localStorage.getItem('spring-course-progress') || '{}');
    if (!progress || typeof progress !== 'object' || Array.isArray(progress)) progress = {};
    if (CMD.RUNNERS.includes(localStorage.getItem('spring-course-runner'))) runner = localStorage.getItem('spring-course-runner');
  } catch {}
  if (!['en', 'es'].includes(lang)) lang = 'en';
  // The skin. assets/theme.js already put the chosen one on <html data-theme> before the
  // stylesheet was applied; here it only has to be read, shown in the picker and saved.
  const THEMES = ['light', 'dark', 'reading', 'projector'];
  let theme = document.documentElement.dataset.theme;
  if (!THEMES.includes(theme)) theme = 'light';
  const reading = () => theme === 'reading' && id !== undefined;
  // The discussion has its tab only in a course whose threads are set up (assets/forum.js).
  const forumOn = !!window.SPRING_FORUM?.enabled;
  const TABS = ['learn', 'lab', 'check', 'sources', ...(forumOn ? ['forum'] : [])];
  const query = new URLSearchParams(location.search);
  if (['en', 'es'].includes(query.get('lang'))) lang = query.get('lang');
  if (id !== undefined) {
    if (TABS.includes(query.get('view')))
      currentTab = query.get('view');
    frame = Math.max(0, Math.min(2, Number(query.get('step')) || 0));
  }
  if (currentTab === 'lab') surface = 'notes';
  // The lesson of this page: its place in the index, and its content, from its own file.
  const lesson = id === undefined ? null : { ...course.lessons[Number(id)], ...window.SPRING_LESSONS[course.lessons[Number(id)].slug], planned: false };
  // The lessons that are already written, and the first one after this one.
  const ready = (l) => !l.planned || l.id === lesson?.id;
  const written = course.lessons.filter(ready);
  const nextLesson = lesson && written.find((l) => l.id > lesson.id);
  const CODE = (lesson && window.SPRING_CODE[lesson.slug]) || { experiments: {}, files: {}, names: {} };
  // The glossary of the course; the terms of this lesson come from its own file.
  const GLOSSARY = [
    ...(window.SPRING_GLOSSARY || []).filter((g) => g.slug !== lesson?.slug),
    ...(lesson?.terms || []).map((g) => ({ ...g, slug: lesson.slug, term: g.term || CODE.names[g.id] })),
  ].sort((a, b) => course.lessons.findIndex((l) => l.slug === a.slug) - course.lessons.findIndex((l) => l.slug === b.slug));
  const t = (a, b) => (lang === 'es' ? b : a),
    L = (x) => x?.[lang] || '',
    e = (s) =>
      String(s ?? '').replace(
        /[&<>"']/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
      ),
    // What a text writes between backticks is code; r() is for the texts that link no term.
    inline = (html) => html.replace(/`([^`]+)`/g, (_, c) => `<code>${options(c)}</code>`),
    // An option of a command, like --debug, goes whole to the next line: a browser would cut it after its dashes.
    options = (html) => html.replace(/(^|\s)(-[^\s<]{1,36})(?=[\s<]|$)/g, '$1<span class="nb">$2</span>'),
    r = (s) => inline(e(s)),
    bare = (s) => String(s ?? '').replaceAll('`', '');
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
  // The big picture; from a lesson, on the journey that explains it (`picture`, in assets/curriculum.js).
  function pictureLink() {
    const at = lesson?.picture;
    return `${prefix}big-picture.html?lang=${lang}&theme=${theme}${at ? `&j=${at[0]}&s=${at[1]}` : ''}`;
  }
  function aboutLink() {
    return `${prefix}what-spring-is.html?lang=${lang}&theme=${theme}`;
  }
  function save() {
    try {
      localStorage.setItem('spring-course-language', lang);
      localStorage.setItem('spring-course-theme', theme);
      localStorage.setItem('spring-course-progress', JSON.stringify(progress));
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
    return written.filter((l) => progress[l.slug]?.quiz && progress[l.slug]?.lab).length;
  }
  // It opens in a tab of its own, so that the step of the lab stays where it was.
  const pictureButton = (cls) => `<a class="${cls}" href="${pictureLink()}" target="_blank" rel="noopener">${t('Big picture', 'Panorama')} <span aria-hidden="true">↗</span></a>`;
  function header() {
    return `<header><span class="brand"><a class="brand-site" href="https://prumathe.com/" aria-label="${t('Prumathe: all courses', 'Prumathe: todos los cursos')}" title="${t('Prumathe: all courses', 'Prumathe: todos los cursos')}">${icon}</a><a class="brand-course" href="${homeLink()}" aria-label="${t('Course home', 'Inicio del curso')}"><span><strong>Spring from scratch</strong><small>${t('A visual field guide', 'Una guía visual de campo')}</small></span></a></span><span class="header-meta">${course.lessons.length} ${t('LESSONS', 'LECCIONES')} / SPRING BOOT ${course.boot}</span><div class="header-actions"><button class="btn drawer-only" data-action="map">${t('Course', 'Curso')}</button>${home || !course.pages.picture ? '' : pictureButton('btn extra picture-btn')}<button class="btn extra" data-action="faq">${t('FAQ', 'Preguntas')}</button><button class="btn extra" data-action="glossary">${t('Glossary', 'Glosario')} <span aria-hidden="true">↗</span></button><a class="btn extra" href="${prefix}downloads/spring-labs.zip" download>${t('Download labs', 'Descargar labs')} ↓</a><label class="theme-pick"><span class="sr-only">${t('Skin', 'Apariencia')}</span><select data-theme-pick aria-label="${t('Skin', 'Apariencia')}">${THEMES.map((x) => `<option value="${x}" ${x === theme ? 'selected' : ''}>${themeName(x)}</option>`).join('')}</select></label><div class="language" role="group" aria-label="${t('Language', 'Idioma')}"><button data-lang="en" aria-pressed="${lang === 'en'}" lang="en">EN</button><button data-lang="es" aria-pressed="${lang === 'es'}" lang="es-AR" title="Español rioplatense">ES</button></div><button class="btn extra" data-action="help" aria-label="${t('Help and keyboard shortcuts', 'Ayuda y atajos de teclado')}">?</button></div></header>`;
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
    return `<footer class="footer"><span>${(home && published()) || t('Built to understand. Designed to experiment.', 'Hecho para entender. Diseñado para experimentar.')}</span><span class="center">${lesson ? String(lesson.id).padStart(2, '0') + ' / ' + course.lessons.length : 'SPRING / FROM SCRATCH'}</span><div class="footer-nav">${!home ? `<a href="${homeLink()}">${t('All lessons', 'Todas las lecciones')}</a>` : ''}<button class="btn" data-action="help">${t('Help', 'Ayuda')}</button>${nextLesson ? `<a href="${link(nextLesson)}">${t('Next lesson', 'Siguiente')} →</a>` : ''}</div></footer>`;
  }
  function sidebar() {
    const unit = lesson.unit;
    return `<aside class="sidebar"><span class="eyebrow">${t('Your learning path', 'Tu recorrido')}</span><label class="sr-only" for="unit-select">${t('Select unit', 'Elegí una unidad')}</label><select id="unit-select" class="unit-select">${course.units.map((u, i) => `<option value="${i}" ${i === unit ? 'selected' : ''}>${String(i).padStart(2, '0')} / ${e(L(u))}</option>`).join('')}</select><h2>${e(L(course.units[unit]))}</h2><nav aria-label="${t('Lessons in this unit', 'Lecciones de esta unidad')}">${lessonLinks(unit)}</nav><div class="sidebar-bottom"><span>${score()} / ${written.length} ${t('completed', 'completadas')}</span><div class="progress-track"><span style="width:${(score() / written.length) * 100}%"></span></div>${t('A lesson is complete after its checkpoint and hands-on lab. Progress stays on this browser.', 'Una lección se completa con su control y laboratorio. El avance queda en este navegador.')}<button class="btn" data-action="map">${t('Explore all ' + course.units.length + ' units', 'Explorá las ' + course.units.length + ' unidades')} ↗</button></div></aside>`;
  }
  function lessonLinks(unit) {
    // A long name of a class can be cut between two of its words, before anywhere else.
    const name = (l) => e(L(l.title)).replace(/[A-Za-z]{17,}/g, (w) => w.replace(/([a-z])(?=[A-Z])/g, '$1<wbr>'));
    return course.lessons
      .filter((l) => l.unit === unit)
      .map(
        (l) => !ready(l) ? `<span class="lesson-link planned"><span>${String(l.id).padStart(2, '0')}</span><span>${name(l)}<small>${t('coming soon', 'próximamente')}</small></span></span>` :
          `<a class="lesson-link ${lesson?.id === l.id ? 'current' : ''} ${progress[l.slug]?.quiz && progress[l.slug]?.lab ? 'completed' : ''}" ${lesson?.id === l.id ? 'aria-current="page"' : ''} href="${link(l)}"><span>${progress[l.slug]?.quiz && progress[l.slug]?.lab ? '✓' : String(l.id).padStart(2, '0')}</span><span>${name(l)}</span></a>`,
      )
      .join('');
  }
  function homeView() {
    const next = written.find((l) => !progress[l.slug]?.quiz || !progress[l.slug]?.lab) || written[0];
    // A unit opens its first written lesson; one with none is still to come.
    const row = (u, i) => {
      const group = course.lessons.filter((l) => l.unit === i), first = group.find(ready), done = group.filter(ready).length;
      const range = String(group[0].id).padStart(2, '0') + (group.length > 1 ? ` ${t('to', 'a')} ${String(group.at(-1).id).padStart(2, '0')}` : '');
      const inside = `<span class="num">${String(i).padStart(2, '0')}</span><span><strong>${e(L(u))}</strong><small>${group.length === 1 ? e(L(group[0].title)) + (i ? '' : ': ' + t('the method and your machine', 'el método y tu máquina')) : `${range} · ${e(L(group[0].title))} → ${e(L(group.at(-1).title))}`}</small></span>`;
      const cls = i === homeUnit ? 'mobile-active' : '';
      return first
        ? `<a class="unit-row ${cls}" href="${link(first)}">${inside}<span class="unit-arrow" aria-hidden="true">${done < group.length ? `<span class="soon">${done} / ${group.length}</span> ` : ''}↗</span></a>`
        : `<span class="unit-row planned ${cls}">${inside}<span class="soon">${t('coming soon', 'próximamente')}</span></span>`;
    };
    return `<main class="home" id="main"><section class="home-intro"><span class="eyebrow">${t('FROM YOUR FIRST BEAN TO A RUNNING APPLICATION', 'DE TU PRIMER BEAN A UNA APLICACIÓN ANDANDO')}</span><h1>${t('Learn Spring.<br>See what it<br><em>does for you.</em>', 'Aprendé Spring.<br>Mirá lo que<br><em>hace por vos.</em>')}</h1><p class="home-lead">${t('Open the container. Watch a bean being built. Follow a call through a proxy. Then stop it yourself, with a breakpoint, in a real project.', 'Abrí el contenedor. Mirá cómo se arma un bean. Seguí una llamada a través de un proxy. Después frenala vos, con un breakpoint, en un proyecto real.')}</p><div class="home-actions"><a class="btn primary" href="${link(next)}">${score() ? t('Continue learning', 'Seguí aprendiendo') : t('Start from zero', 'Empezá desde cero')} <span aria-hidden="true">→</span></a>${course.pages.picture ? `<a class="btn picture" href="${pictureLink()}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M7.4 6h9.2M6.2 8.1l4.6 7.8M17.8 8.1l-4.6 7.8"/></svg>${t('Big picture', 'Panorama')}</a>` : ''}${course.pages.about ? `<a class="btn" href="${aboutLink()}">${t('What Spring is', '¿Qué es Spring?')}</a>` : ''}<a class="btn" href="${prefix}downloads/spring-labs.zip" download>${t('Get the lab kit', 'Descargá el kit')} ↓</a></div><div class="home-tag"><span>${course.lessons.length} ${t('VISUAL LESSONS', 'LECCIONES VISUALES')}</span><span>${t('DOCKER, JDK OR YOUR IDE', 'DOCKER, JDK O TU IDE')}</span><span>EN / ES</span></div><div class="hero-art" aria-hidden="true">${hero()}</div></section><section class="home-curriculum" aria-label="${t('Course curriculum', 'Programa del curso')}"><div class="eyebrow"><span>${t('THE LEARNING PATH', 'EL RECORRIDO')}</span><span>00 ${t('to', 'a')} ${String(course.lessons.at(-1).id).padStart(2, '0')}</span></div>${course.units.map(row).join('')}<div class="home-mobile-pager"><button class="btn" data-home-prev aria-label="${t('Previous unit', 'Unidad anterior')}">←</button><span>${t('Unit', 'Unidad')} ${String(homeUnit).padStart(2, '0')} / ${String(course.units.length - 1).padStart(2, '0')}</span><button class="btn" data-home-next aria-label="${t('Next unit', 'Siguiente unidad')}">→</button></div><p class="home-footnote">${t('No account. No external scripts. Open locally or host anywhere.<br>The labs run with Docker or with a JDK 17; the visual models need neither.', 'Sin cuenta ni scripts externos. Abrilo localmente o publicalo donde quieras.<br>Los laboratorios corren con Docker o con un JDK 17; los modelos no necesitan nada.')}</p></section></main>`;
  }
  /* The "What Spring is" page: one scrolling document built from assets/about.js, when the course has
     it, with a model of its own if it brings one. */
  let aboutModel = null;
  function aboutView() {
    const A = window.SPRING_ABOUT;
    aboutModel = A.model ? V.render(A.model, 0, {}, lang, theme) : null;
    const P = V.palette(theme);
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
    const what = section(
      A.what.title,
      `${paras(A.what.text)}<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(A.what.rule))}</div>${aboutModel ? `<div class="about-model"><div class="diagram" id="diagram">${aboutModel.svg}</div><p class="model-note">${e(L(A.what.modelNote))}</p></div>` : ''}`,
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
    return `<main class="about" id="main"><div class="about-inner"><span class="eyebrow">${e(L(A.eyebrow))}</span><h1>${e(L(A.title))}</h1><p class="about-lead">${gloss(L(A.lead))}</p>${what}${origin}${fits}${misfits}${decide}${sources}</div></main>`;
  }
  // The drawing of the home page: what you write, the container with its beans, and who calls.
  function hero() {
    const P = V.palette(theme), sans = 'font-family="Segoe UI,system-ui,sans-serif"', mono = 'font-family="Consolas,monospace"';
    const bean = (x, y, w, name) => `<rect x="${x}" y="${y}" width="${w}" height="40" rx="10" fill="${P.mint}" stroke="${P.green}" stroke-width="2"/><text x="${x + w / 2}" y="${y + 25}" text-anchor="middle" ${mono} font-size="12.5" font-weight="700" fill="${P.green}">${name}</text>`;
    const code = ['@Bean', 'memberService(repository)'].map((l, i) => `<text x="22" y="${96 + i * 18}" ${mono} font-size="11.5" fill="${P.ink}">${l}</text>`).join('');
    return `<svg viewBox="0 0 620 235" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="58" width="200" height="72" rx="8" fill="${P.white}" stroke="${P.orange}" stroke-width="1.5"/><circle cx="22" cy="72" r="4" fill="${P.orange}"/><text x="33" y="76" ${mono} font-size="10.5" font-weight="700" fill="${P.orange}">ClubConfig.java</text>${code}<text x="108" y="152" text-anchor="middle" ${sans} font-size="12" fill="${P.orange}">${t('what you write', 'lo que escribís')}</text><path d="M214 94H240" stroke="${P.orange}" stroke-width="2" fill="none"/><path d="M248 94l-10 -5v10z" fill="${P.orange}"/><rect x="256" y="24" width="236" height="188" rx="18" fill="${P.glass}" stroke="${P.green}" stroke-width="2.5"/><text x="274" y="46" ${mono} font-size="11" font-weight="700" fill="${P.green}">ApplicationContext</text><rect x="284" y="66" width="182" height="64" rx="20" fill="${P.sky}" stroke="${P.blue}" stroke-width="2"/>${bean(300, 78, 150, 'memberService')}${bean(290, 158, 170, 'memberRepository')}<path d="M375 157V139" stroke="${P.green}" stroke-width="3"/><circle cx="375" cy="131" r="5.5" fill="${P.white}" stroke="${P.green}" stroke-width="2.5"/><path d="M548 98H478" stroke="${P.purple}" stroke-width="2.5"/><path d="M468 98l11 -6v12z" fill="${P.purple}"/><rect x="532" y="78" width="80" height="40" rx="20" fill="${P.lilac}" stroke="${P.purple}" stroke-width="2"/><text x="572" y="103" text-anchor="middle" ${sans} font-size="13" font-weight="650" fill="${P.ink}">${t('a call', 'llamada')}</text></svg>`;
  }
  function mainView() {
    if (reading()) return documentView();
    return `<div class="workspace">${sidebar()}<main class="lesson-main" id="main" tabindex="-1"><div class="lesson-heading"><div><span class="eyebrow">${t('UNIT', 'UNIDAD')} ${lesson.unit} / ${e(L(course.units[lesson.unit]))} / <strong class="lesson-here">${t('LESSON', 'LECCIÓN')} ${String(lesson.id).padStart(2, '0')}</strong></span><h1>${e(L(lesson.title))}</h1><p>${gloss(L(lesson.intro))}</p></div></div><nav class="tabs" role="tablist" aria-label="${t('Lesson sections', 'Secciones de la lección')}">${[
      ['learn', t('Understand', 'Entendé'), '3'],
      ['lab', t('Lab', 'Laboratorio'), lesson.lab.length],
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
  // Beside the lab, the drawing has what the beats add until the one that is shown. A model that the
  // reader changed is drawn as it is, and so is one that the step shows in another state of a control,
  // unless it also says the beat: the beats are told over the first state.
  function drawing(data) {
    if (currentTab !== 'lab' || reading() || touched() || frame !== beside().scene) return data.svg;
    if (Object.keys(beside().state).length && lesson.lab[labStep].beside.beat === undefined) return data.svg;
    return withBeats(data.svg, storyOf(frame).slice(0, beside().beat + 1));
  }
  function withBeats(svg, beats) {
    const told = V.beats(beats, lang, theme).map((b) => b.add).join('');
    return told ? svg.replace(/<\/svg>$/, () => `<g class="told">${told}</g></svg>`) : svg;
  }
  // Did the reader move a control away from where the scene, or the step of the lab, has it?
  function touched() {
    const first = V.render(lesson.model, frame, stepState(), lang, theme).values;
    return Object.keys(sim).some((k) => sim[k] !== first[k]);
  }
  function panelContent() {
    if (currentTab === 'check') return quizView();
    if (currentTab === 'sources') return sourcesView();
    if (currentTab === 'forum') return forumView();
    const data = V.render(lesson.model, frame, sim, lang, theme);
    return `<div class="mobile-surface"><button data-surface="visual" class="${surface === 'visual' ? 'active' : ''}">${t('Visual model', 'Modelo visual')}</button><button data-surface="notes" class="${surface === 'notes' ? 'active' : ''}">${currentTab === 'lab' ? t('Lab steps', 'Pasos del lab') : t('Explanation', 'Explicación')}</button></div><section class="scene-column" aria-label="${t('Interactive model', 'Modelo interactivo')}"><div class="scene-top"><span><i class="live-dot"></i>${t('ILLUSTRATIVE MODEL', 'MODELO ILUSTRATIVO')}</span><span>${t('Select an object to inspect', 'Seleccioná un objeto para inspeccionar')}</span></div><div class="diagram" id="diagram">${drawing(data)}</div><div class="diagram-tools">${controlsHTML(data.controls)}<button class="btn" data-action="animate" title="${t('Watch the model tell this scene, beat by beat', 'Mirá cómo el modelo cuenta esta escena, paso a paso')}">▶ ${playLabel()}</button>${restoreButton()}<button class="btn" data-action="expand" aria-label="${t('Expand the visual model', 'Ampliá el modelo visual')}" title="${t('Expand the visual model', 'Ampliá el modelo visual')}">⤢<span class="only-narrow"> ${t('Read it larger', 'Leelo más grande')}</span></button><button class="btn" data-action="reset-model" title="${t('Reset visual model', 'Reiniciá el modelo visual')}">↺</button><span class="model-note">${t('This model runs in your browser. The lab is a separate, real experiment.', 'Este modelo corre en tu navegador. El laboratorio es un experimento real y separado.')}</span></div>${currentTab === 'lab' ? `<div class="lab-context">${labContext()} <a href="${prefix}downloads/spring-labs.zip" download>${t('Download kit', 'Descargá el kit')} ↓</a></div>` : ''}</section><section class="inspector" aria-label="${currentTab === 'lab' ? t('Lab', 'Laboratorio') : t('Explanation', 'Explicación')}">${currentTab === 'lab' ? labView() : frameView()}</section>`;
  }
  function controlsHTML(controls) {
    return controls
      .map((c) =>
        c.kind === 'range'
            ? `<label>${e(c.label)} <input type="range" data-sim="${c.key}" min="${c.min}" max="${c.max}" value="${c.value}" aria-label="${e(c.label)}"><output>${c.value}</output></label>`
            : c.kind === 'text'
              ? `<label>${e(c.label)} <input type="text" data-sim="${c.key}" value="${e(c.value)}" maxlength="${c.max}" spellcheck="false"></label>`
              : c.kind === 'toggle'
                ? `<fieldset class="seg"><legend>${e(c.label)}</legend><span class="seg-options">${c.options.map((o) => `<label><input type="radio" name="seg-${c.key}" data-seg="${c.key}" value="${e(JSON.stringify(o.value))}"${o.value === c.value ? ' checked' : ''}><span>${e(o.label)}</span></label>`).join('')}</span></fieldset>`
                : '',
      )
      .join('');
  }
  // The text of a scene: its beats, each one a button that shows that moment in the model.
  // The beats of scene i: those of its lesson or, once the reader changed the model of the scene on
  // screen, the ones the model tells over that state, when it can (k.story in its file).
  function storyOf(i) {
    if (i === frame && Object.keys(sim).length) {
      const own = V.render(lesson.model, i, sim, lang, theme).story;
      if (own) return own;
    }
    return lesson.scenes[i].beats;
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
    const f = lesson.scenes[frame];
    return `<div class="frame-label"><span>${t('SCENE', 'ESCENA')} ${frame + 1} / 3</span><div class="steps">${lesson.scenes.map((_, i) => `<button class="step-dot ${i === frame ? 'active' : ''}" data-frame="${i}" aria-label="${t('Scene', 'Escena')} ${i + 1}" aria-pressed="${i === frame}"></button>`).join('')}</div></div><h2>${r(L(f.title))}</h2>${story(f, frame)}<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(f.rule))}</div><div class="experiment-tip"><strong>${t('Try the model.', 'Probá el modelo.')}</strong> ${gloss(L(lesson.experiment))}</div><div class="scene-navigation"><button class="btn" data-action="prev" ${frame === 0 ? 'disabled' : ''}>← ${t('Back', 'Atrás')}</button><button class="btn primary" data-action="next">${frame === 2 ? t('Open the lab', 'Abrí el laboratorio') : t('Next scene', 'Siguiente escena')} →</button></div>`;
  }
  function labContext() {
    return t('Every line runs from the extracted <strong>labs</strong> folder, with Docker or with a JDK 17; the same method runs from your IDE.', 'Todas las líneas se corren desde la carpeta <strong>labs</strong> descomprimida, con Docker o con un JDK 17; el mismo método corre desde tu IDE.');
  }
  const lineOf = (s) => CMD.line(s, lesson.id, runner);
  function labView() {
    const s = lesson.lab[labStep];
    return `<div class="frame-label"><span>${t('STEP', 'PASO')} ${labStep + 1} / ${lesson.lab.length}</span><span>LAB ${String(lesson.id).padStart(2, '0')}</span></div><h2>${r(L(s.title))}</h2>${labBody(s)}${labStep === lesson.lab.length - 1 ? takeaway() : ''}<div class="scene-navigation"><button class="btn" data-action="prev" ${labStep === 0 ? 'disabled' : ''}>← ${t('Back', 'Atrás')}</button><button class="btn primary" data-action="next">${labStep === lesson.lab.length - 1 ? t('Go to the checkpoint', 'Pasá al control') : t('Next step', 'Siguiente paso')} →</button></div>${labStep === lesson.lab.length - 1 ? labMark() + askLab() : ''}`;
  }
  // A step, in the order it is done: what to open, what to predict, the line and the method, what to
  // observe, why it happens with its limit, and a change to try.
  function labBody(s) {
    const p = (title, text) => `<strong>${title}</strong><p>${gloss(L(text))}</p>`;
    const change = s.change
      ? `<details class="lab-change"><summary>${t('Change it and run it again', 'Cambialo y volvé a correr')}</summary><p>${gloss(L(s.change.text))}</p><p><strong>${t('What happens:', 'Qué pasa:')}</strong> ${gloss(L(s.change.result))} ${t('The experiment', 'El experimento')} <code>${e(s.change.covered)}</code> ${t('checks the same.', 'comprueba lo mismo.')}</p></details>`
      : '';
    if (s.case) return caseBody(s, p);
    return `<p>${gloss(L(s.text))}</p>${filesBlock(s)}${s.predict ? `<div class="lab-predict">${p(t('Predict first', 'Primero predecí'), s.predict)}</div>` : ''}${commandBlock(s)}${observeBlock(s)}${s.why ? `<div class="lab-why">${p(t('Why', 'Por qué'), s.why)}${s.limit ? `<p class="lab-limit"><strong>${t('The limit:', 'El límite:')}</strong> ${gloss(L(s.limit))}</p>` : ''}</div>` : ''}${change}${commandParts(s)}`;
  }
  /* A case, in a practice without a guide: what somebody noticed, the line of the experiment that checks
     it, what it prints before and after the repair, and three hints that open one at a time. The solution
     waits, closed, below them: the change of the kit, why it works and its limit. */
  const hintsShown = {};
  function caseBody(s, p) {
    const i = lesson.lab.indexOf(s), shown = hintsShown[i] || 0, total = s.hints.length;
    const before = `<div class="expected case-before"><strong>${s.after ? t(`Before the repair, with the first ${s.after === 1 ? 'one' : s.after} done`, `Antes del arreglo, con ${s.after === 1 ? 'el primero ya hecho' : `los primeros ${s.after} ya hechos`}`) : t('With the code as it comes', 'Con el código como viene')}</strong><pre class="observe-out"><code>${e(s.fails.join('\n'))}</code></pre></div>`;
    const hints = `<div class="lab-hints"><strong>${t('Hints', 'Pistas')}</strong>${shown ? `<ol>${s.hints.slice(0, shown).map((h) => `<li>${gloss(L(h))}</li>`).join('')}</ol>` : ''}${shown < total ? `<button type="button" class="btn" data-hint="${i}">${shown ? t('Another hint', 'Otra pista') : t('Give me a hint', 'Dame una pista')} (${shown + 1} ${t('of', 'de')} ${total})</button>` : ''}</div>`;
    const solution = `<details class="lab-change case-solution"><summary>${t('See the solution', 'Mirá la solución')}</summary><p>${t('Yours can be another one: what counts is that the experiment passes.', 'La tuya puede ser otra: lo que cuenta es que el experimento pase.')}</p><div class="cmd-code-body"><pre tabindex="0"><code>${CODE.solutions[s.case].split('\n').map((x) => (x[0] === '+' || /^-(?!-- )/.test(x) ? `<span class="${x[0] === '+' ? 'comes' : 'goes'}">${e(x)}</span>` : /^(@@|--- )/.test(x) ? `<span class="cc">${e(x)}</span>` : e(x))).join('\n')}</code></pre></div><div class="lab-why">${p(t('Why', 'Por qué'), s.why)}<p class="lab-limit"><strong>${t('The limit:', 'El límite:')}</strong> ${gloss(L(s.limit))}</p></div></details>`;
    return `<p class="case-report">${gloss(L(s.text))}</p>${s.predict ? `<div class="lab-predict">${p(t('Write down first', 'Primero anotá'), s.predict)}</div>` : ''}${commandBlock(s)}${before}${hints}${observeBlock(s, t('Once it is repaired', 'Cuando está arreglado'))}${solution}${commandParts(s)}`;
  }
  // The files that a step asks to open, read from the kit, to look at them here too.
  function filesBlock(s) {
    if (!s.open?.length) return '';
    return `<div class="lab-files"><strong>${t('Open', 'Abrí')}</strong>${s.open.map((name) => {
      const f = CODE.files[name], folder = f.file.slice(0, -name.length - 1);
      return `<details><summary>${e(name)} <small>${e(folder)}</small></summary><div class="cmd-code-body"><pre tabindex="0"><code>${highlight(f)}</code></pre></div></details>`;
    }).join('')}</div>`;
  }
  // The line for the terminal, for the runner that the reader chose, and the same thing in the IDE.
  function commandBlock(s) {
    const line = lineOf(s), index = lesson.lab.indexOf(s);
    const both = line && CMD.line(s, lesson.id, 'docker') !== CMD.line(s, lesson.id, 'jdk');
    const pick = both ? `<span class="runner" role="group" aria-label="${t('How to run it', 'Cómo correrlo')}">${[['docker', 'Docker'], ['jdk', 'JDK 17']].map(([k, name]) => `<button type="button" data-runner="${k}" aria-pressed="${k === runner}">${name}</button>`).join('')}</span>` : '<span>TERMINAL</span>';
    const x = s.run || s.case ? CODE.experiments[s.run || s.case] : s.app ? CODE.main : null;
    const cls = (f) => `<code>${e(f.file.split('/').pop().replace('.java', ''))}</code>`;
    const ide = s.ide
      ? gloss(L(s.ide))
      : s.all ? t('Run the tests of the module', 'Corré los tests del módulo') + ` <code>lab${String(lesson.id).padStart(2, '0')}</code>.`
      : s.app ? `${t('Run the class', 'Corré la clase')} ${cls(x)}; ${t('it listens on the port 18100 when the environment variable SERVER_PORT says so.', 'escucha en el puerto 18100 cuando lo dice la variable de entorno SERVER_PORT.')}`
      : x ? `${t('Open the class', 'Abrí la clase')} ${cls(x)} ${t('and run the method', 'y corré el método')} <code>${e(s.run || s.case)}</code>.` : '';
    if (!line && !ide) return '';
    return `<div class="lab-command">${line ? `<div class="command-title">${pick}<button data-copy="${index}">${t('Copy', 'Copiar')} ⧉</button></div><pre><code>${options(e(line))}</code></pre>` : ''}${ide ? `<p class="ide-line"><b>IDE</b><span>${ide}</span></p>` : ''}</div>`;
  }
  // The lesson in plain words, closing its lab.
  const takeaway = () => `<div class="principle takeaway"><span class="eyebrow">${t('THE WHOLE LESSON, IN PLAIN WORDS', 'PARA LLEVARTE')}</span>${gloss(L(lesson.takeaway))}</div>${lesson.changed ? `<div class="principle changed"><span class="eyebrow">${t('WHAT CHANGED LATER', 'QUÉ CAMBIÓ DESPUÉS')}</span>${gloss(L(lesson.changed.text))} <a href="${lesson.changed.source[1]}" target="_blank" rel="noopener noreferrer">${e(lesson.changed.source[0])} ↗</a></div>` : ''}`;
  // The two marks of a lesson say who states what: the learner marks the lab, because the page
  // cannot see a terminal; the page marks the checkpoint, when every answer of one attempt is right.
  const markNote = () => `<span class="mark-note">${t('You mark it: the site cannot see your terminal.', 'Lo marcás vos: el sitio no ve tu terminal.')}</span>`;
  const labMarked = () => `<span class="eyebrow">✓ ${t('Lab marked as done', 'Laboratorio marcado como hecho')}</span>`;
  function labMark() {
    return `<div class="lab-mark">${progress[lesson.slug]?.lab ? labMarked() : `<button class="btn" data-action="lab-done">${t('Mark the lab as done', 'Marcá el laboratorio como hecho')}</button>`}${markNote()}</div>`;
  }
  // What the line of a step does: the code of the test method that it runs, read from the kit by the
  // build, and each part of the line, with a drawing of what it connects.
  function commandParts(s) {
    const line = lineOf(s);
    if (!line) return '';
    const x = s.run || s.case ? CODE.experiments[s.run || s.case] : s.app ? CODE.main : null;
    const title = t('What this command does', 'Qué hace este comando');
    const code = x
      ? `<details class="cmd-code"${s.case ? '' : ' open'}><summary>${t('The code that runs', 'El código que corre')} · <code>${e(x.file.split('/').pop())}</code>, ${t('lines', 'líneas')} ${x.from} ${t('to', 'a')} ${x.to}</summary><div class="cmd-code-body"><pre tabindex="0"><code>${highlight(x)}</code></pre></div></details>`
      : '';
    const parts = CMD.explainAll(line)
      .map((p) => `<details class="cmd-line"${x ? '' : ' open'}><summary>${x ? t('The line, part by part', 'La línea, parte por parte') : `<code>${e(p.line)}</code>`}</summary>${p.figure ? `<div class="cmd-figure">${p.figure[lang]}</div>` : ''}<dl class="cmd-parts">${p.parts.map((q) => `<div><dt><code>${e(q.text)}</code></dt><dd>${gloss(L(q.about))}</dd></div>`).join('')}</dl></details>`)
      .join('');
    return `<section class="cmd-explain" aria-label="${title}"><strong class="cmd-explain-title">${title}</strong>${code}${parts}</section>`;
  }
  // Comments dimmed, as an editor shows them: whole comment lines, and a comment at the end of a line
  // when it starts outside quotes.
  function highlight(c) {
    const mark = /\.(ya?ml|properties)$/.test(c.file) ? '#' : '//';
    return c.text
      .split('\n')
      .map((l) => {
        if (mark === '//' ? /^\s*(\/\/|\/\*|\*)/.test(l) : /^\s*#/.test(l)) return `<span class="cc">${e(l)}</span>`;
        for (let i = l.indexOf(' ' + mark); i >= 0; i = l.indexOf(' ' + mark, i + 1))
          if ((l.slice(0, i).match(/"/g) || []).length % 2 === 0) return e(l.slice(0, i)) + `<span class="cc">${e(l.slice(i))}</span>`;
        return e(l);
      })
      .join('\n');
  }
  // What to observe after the step, in each place it shows: the terminal, with its lines, and the IDE.
  function observeBlock(s, title = t('What to observe', 'Qué observar')) {
    const places = { terminal: t('In the terminal', 'En la terminal'), ide: t('In your IDE', 'En tu IDE'), browser: t('In the browser', 'En el navegador') };
    // The address to open, and what it answers.
    const visit = (o) => {
      if (o.where !== 'browser') return '';
      const url = 'http://127.0.0.1:18100' + o.path;
      return `<p class="observe-visit"><a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(url)}</a> <span>${o.user ? `${t('as', 'como')} ${e(o.user.split(':')[0])} · ` : ''}${t('status', 'código')} ${o.status}</span></p>${o.text.length ? `<pre class="observe-out"><code>${e(o.text.join('\n'))}</code></pre>` : ''}`;
    };
    return `<div class="expected"><strong>${title}</strong>${s.see.map((o) => `<div class="observe observe-${o.where}"><span class="observe-where">${places[o.where]}</span><p>${gloss(L(o))}</p>${o.out.length ? `<pre class="observe-out"><code>${e(o.out.join('\n'))}</code></pre>` : ''}${visit(o)}</div>`).join('')}</div>`;
  }
  function quizQuestion(q, qi) {
    const chosen = answers[qi],
      done = chosen !== undefined,
      correct = chosen === q.correct;
    // A wrong option says why it is wrong and invites another try; the right one gets the explanation.
    const why = correct ? null : q.why?.[chosen];
    const feedback = why ? `${gloss(L(why))} <span class="quiz-retry">${t('Try another option.', 'Probá otra opción.')}</span>` : gloss(L(q.explanation));
    return `<div class="quiz-block"><span class="eyebrow">${t('QUESTION', 'PREGUNTA')} ${qi + 1} / ${lesson.quiz.length}</span><h2 class="quiz-question">${r(L(q.question))}</h2>${q.options.map((o, i) => `<button class="answer ${chosen === i ? (correct ? 'selected' : 'incorrect') : ''}" data-answer="${qi}:${i}" aria-pressed="${chosen === i}"><span class="letter" aria-hidden="${chosen === i}">${chosen === i ? (correct ? '✓' : '✗') : String.fromCharCode(65 + i)}</span><span>${r(L(o))}</span></button>`).join('')}${done ? `<div class="quiz-feedback ${correct ? 'right' : 'wrong'}" aria-live="polite"><span class="sr-only">${correct ? t('Correct.', 'Correcto.') : t('Incorrect.', 'Incorrecto.')} </span>${feedback}</div>` : ''}${tips[qi] ? `<div data-tip-slot="${qi}"></div>` : `<button type="button" class="btn tip-btn" data-tip="${qi}">${correct ? t('See it move', 'Verlo en movimiento') : t('Tip', 'Pista')}</button>`}</div>`;
  }
  function quizCompletion() {
    return `<div class="quiz-completion"><span class="eyebrow">${progress[lesson.slug]?.lab ? t('✓ Lab, marked by you', '✓ Laboratorio, marcado por vos') : t('○ Lab', '○ Laboratorio')} &nbsp; ${progress[lesson.slug]?.quiz ? t('✓ Checkpoint, passed', '✓ Control, aprobado') : t('○ Checkpoint', '○ Control')}</span>${reading() ? '' : `<button class="btn" data-tab="lab">${t('Return to lab', 'Volvé al laboratorio')}</button>`}${progress[lesson.slug]?.lab && progress[lesson.slug]?.quiz && nextLesson ? `<a class="btn primary" href="${link(nextLesson)}">${t('Next lesson', 'Siguiente lección')} →</a>` : ''}</div>`;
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
    const data = V.render(lesson.model, frame, sim, lang, theme);
    const unit = lesson.unit;
    const sections = [
      ['model', t('Model', 'Modelo')],
      ['learn', t('Understand', 'Entendé')],
      ['lab', t('Lab', 'Laboratorio')],
      ['check', t('Checkpoint', 'Control')],
      ['sources', t('Go deeper', 'Profundizá')],
      ...(forumOn ? [['forum', t('Discussion', 'Discusión')]] : []),
    ];
    const heading = `<div class="lesson-heading"><div><span class="eyebrow">${t('UNIT', 'UNIDAD')} ${unit} / ${e(L(course.units[lesson.unit]))} / <strong class="lesson-here">${t('LESSON', 'LECCIÓN')} ${String(lesson.id).padStart(2, '0')}</strong></span><h1>${e(L(lesson.title))}</h1><p>${gloss(L(lesson.intro))}</p></div></div><nav class="doc-nav" aria-label="${t('Lesson sections', 'Secciones de la lección')}">${sections.map(([a, b]) => `<a href="#doc-${a}">${b}</a>`).join('')}</nav>`;
    const model = `<section class="doc-section doc-model" id="doc-model" aria-label="${t('Interactive model', 'Modelo interactivo')}"><div class="scene-top"><span><i class="live-dot"></i>${t('ILLUSTRATIVE MODEL', 'MODELO ILUSTRATIVO')}</span><span>${t('Select an object to inspect', 'Seleccioná un objeto para inspeccionar')}</span></div><div class="diagram" id="diagram">${data.svg}</div><div class="diagram-tools">${controlsHTML(data.controls)}<button class="btn" data-action="animate" title="${t('Watch the model tell this scene, beat by beat', 'Mirá cómo el modelo cuenta esta escena, paso a paso')}">▶ ${playLabel()}</button>${restoreButton()}<button class="btn" data-action="expand" aria-label="${t('Expand the visual model', 'Ampliá el modelo visual')}" title="${t('Expand the visual model', 'Ampliá el modelo visual')}">⤢<span class="only-narrow"> ${t('Read it larger', 'Leelo más grande')}</span></button><button class="btn" data-action="reset-model" title="${t('Reset visual model', 'Reiniciá el modelo visual')}">↺</button><span class="model-note">${t('This model runs in your browser. The lab is a separate, real experiment.', 'Este modelo corre en tu navegador. El laboratorio es un experimento real y separado.')}</span></div><div class="doc-scenes"><span>${t('SCENE', 'ESCENA')} ${frame + 1} / 3</span>${lesson.scenes.map((_, i) => `<button class="step-dot ${i === frame ? 'active' : ''}" data-frame="${i}" aria-label="${t('Scene', 'Escena')} ${i + 1}" aria-pressed="${i === frame}"></button>`).join('')}<span>${e(L(lesson.scenes[frame].title))}</span></div></section>`;
    const learn = `<section class="doc-section" id="doc-learn"><h2 class="doc-title">${t('Understand', 'Entendé')}</h2>${lesson.scenes.map((f, i) => `<article class="doc-frame"><span class="eyebrow">${t('SCENE', 'ESCENA')} ${i + 1} / 3</span><h3>${r(L(f.title))}</h3>${f.beats ? `<button class="btn play-scene" data-play-scene="${i}">▶ ${t('Watch the scene', 'Mirá la escena')}</button>` : ''}${story(f, i)}<div class="principle"><span class="eyebrow">${t('TAKE THIS WITH YOU', 'QUEDATE CON ESTO')}</span>${gloss(L(f.rule))}</div></article>`).join('')}<div class="experiment-tip"><strong>${t('Try the model.', 'Probá el modelo.')}</strong> ${gloss(L(lesson.experiment))}</div></section>`;
    const lab = `<section class="doc-section" id="doc-lab"><h2 class="doc-title">${t('Lab', 'Laboratorio')}</h2><div class="lab-context">${labContext()} <a href="${prefix}downloads/spring-labs.zip" download>${t('Download kit', 'Descargá el kit')} ↓</a></div>${lesson.lab.map((st, i) => `<article class="doc-step"><span class="eyebrow">${t('STEP', 'PASO')} ${i + 1} / ${lesson.lab.length}</span><h3>${r(L(st.title))}</h3>${labBody(st)}</article>`).join('')}${takeaway()}<div class="lab-done">${progress[lesson.slug]?.lab ? labMarked() : `<button class="btn primary" data-action="lab-done">${t('I ran & understood it', 'Lo ejecuté y entendí')} ✓</button>`}${markNote()}</div>${askLab()}</section>`;
    const check = `<section class="doc-section" id="doc-check"><h2 class="doc-title">${t('Checkpoint', 'Control')}</h2>${quizView()}</section>`;
    const sources = `<section class="doc-section" id="doc-sources"><h2 class="doc-title">${t('Go deeper', 'Profundizá')}</h2><div class="reference-wrap">${sourcesView()}</div></section>`;
    const forum = forumOn ? `<section class="doc-section" id="doc-forum"><h2 class="doc-title">${t('Discussion', 'Discusión')}</h2><div class="reference-wrap">${forumView()}</div></section>` : '';
    return `<div class="workspace"><main class="lesson-main document" id="main" tabindex="-1">${heading}${model}${learn}${lab}${check}${sources}${forum}</main></div>`;
  }
  function sourcesView() {
    const [name, url] = lesson.source;
    return `<section class="source-card"><span class="eyebrow">${t('PRIMARY REFERENCE', 'REFERENCIA PRIMARIA')}</span><h2>${t('Follow the idea to its source.', 'Seguí la idea hasta su fuente.')}</h2><p>${t(`This course uses Spring Boot ${course.boot} with Spring Framework ${course.framework}, and its texts describe those versions. The lessons are written from the official documentation; the drawings are teaching models, not a capture of a program.`, `Este curso usa Spring Boot ${course.boot} con Spring Framework ${course.framework}, y sus textos describen esas versiones. Las lecciones están escritas a partir de la documentación oficial; los dibujos son modelos didácticos, no la captura de un programa.`)}</p><a href="${url}" target="_blank" rel="noopener noreferrer">${e(name)} ↗</a></section>${lesson.changed ? `<section class="source-card"><h2>${t('What changed later.', 'Qué cambió después.')}</h2><p>${gloss(L(lesson.changed.text))}</p><a href="${lesson.changed.source[1]}" target="_blank" rel="noopener noreferrer">${e(lesson.changed.source[0])} ↗</a></section>` : ''}<section class="source-card"><h2>${t('Read the experiment itself.', 'Leé el experimento por dentro.')}</h2><p>${t(`Everything this lab runs is in the folder lab${String(lesson.id).padStart(2, '0')} of the kit: the classes of the club under src/main, and the experiments under src/test. Each experiment prints a few lines and checks the same thing with assertions, so a change that breaks it says so.`, `Todo lo que corre este laboratorio está en la carpeta lab${String(lesson.id).padStart(2, '0')} del kit: las clases del club en src/main, y los experimentos en src/test. Cada experimento imprime unas pocas líneas y comprueba lo mismo con aserciones, así que un cambio que lo rompe lo dice.`)}</p><a href="${prefix}downloads/spring-labs.zip" download>${t('Complete lab kit', 'Kit completo')} ↓</a></section><section class="source-card"><h2>${t('Make it stick.', 'Hacé que te quede.')}</h2><p>${t('Predict before each run. Keep a small notebook with four lines per experiment: what you predicted, what you saw, why, and what it does not prove. Another day, run it again before reading the steps.', 'Predecí antes de cada corrida. Llevá un cuaderno chico con cuatro líneas por experimento: qué predijiste, qué viste, por qué, y qué no prueba. Otro día, volvé a correrlo antes de leer los pasos.')}</p><button class="btn" data-action="glossary">${t('Explore the visual glossary', 'Explorá el glosario visual')} →</button></section>${lesson.id === 0 && course.pages.about ? `<section class="source-card"><h2>${t('Not sure what Spring is yet?', '¿Todavía no sabés qué es Spring?')}</h2><p>${t('Five minutes on what it is, where it came from and where it fits, before the first lesson.', 'Cinco minutos sobre qué es, de dónde salió y dónde encaja, antes de la primera lección.')}</p><a href="${aboutLink()}">${t('What Spring is', 'Qué es Spring')} →</a></section>` : ''}`;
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
      ? L(window.SPRING_ABOUT.title) + ' · Spring from scratch'
      : home
        ? t('Spring from scratch. A visual field guide', 'Spring desde cero. Una guía visual')
        : L(lesson.title) + ' · Spring from scratch';
    const scrolled = window.scrollY;
    stopAnimation();
    $('#app').innerHTML =
      `<a class="skip-link" href="#main">${t('Skip to lesson', 'Ir a la lección')}</a><div class="shell">${header()}${about ? aboutView() : home ? homeView() : mainView()}${footer()}</div><dialog class="dialog" id="dialog"></dialog><div class="sr-only" aria-live="polite" id="announce"></div>`;
    bind();
    // On a narrow screen the row of tabs may scroll: the open one stays in view.
    const tabs = $('.tabs');
    if (tabs && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = $('#tab-' + currentTab).offsetLeft - tabs.offsetLeft - 24;
    if (lesson && currentTab === 'forum' && !reading()) openForum();
    // The list of a long unit scrolls: the open lesson stays in view.
    $('.sidebar .current')?.scrollIntoView({ block: 'nearest' });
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
  // Beside a step of the lab the model is at the first beat of its first scene, so that it does not
  // give away what the step asks to predict, or where the step says with beside: a scene, a beat of
  // it, and the state of its controls. The button plays the scene that the step is about.
  const beside = () => ({ scene: 0, beat: 0, state: {}, ...lesson.lab[labStep].beside });
  // The state in which the drawing on screen was put by its step, not by the reader.
  const stepState = () => (currentTab === 'lab' && !reading() && frame === beside().scene ? beside().state : {});
  let besideStep = -1;
  function sceneOfStep() {
    if (currentTab !== 'lab') return void (besideStep = -1);
    if (besideStep === labStep) return;
    besideStep = labStep;
    frame = beside().scene;
    sim = { ...beside().state };
    undoSim = null;
  }
  // A page drawn again keeps the reader at the same place of the step.
  function keepingPlace(draw) {
    const top = currentTab === 'lab' ? $('.inspector')?.scrollTop || 0 : 0;
    draw();
    if (top && $('.inspector')) $('.inspector').scrollTop = top;
  }
  function updatePanel() {
    inspected = null;
    sceneOfStep();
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
      .forEach((el) => (el.onclick = () => copyText(lineOf(lesson.lab[+el.dataset.copy]))));
    document.querySelectorAll('[data-hint]').forEach(
      (el) =>
        (el.onclick = () => {
          const i = +el.dataset.hint;
          hintsShown[i] = (hintsShown[i] || 0) + 1;
          keepingPlace(render);
          document.querySelector(`[data-hint="${i}"]`)?.focus({ preventScroll: true });
        }),
    );
    // The choice of runner changes every line of the lab, and stays for the next lessons.
    document.querySelectorAll('[data-runner]').forEach(
      (el) =>
        (el.onclick = () => {
          runner = el.dataset.runner;
          try {
            localStorage.setItem('spring-course-runner', runner);
          } catch {}
          const index = [...document.querySelectorAll('[data-runner]')].indexOf(el), top = $('.inspector')?.scrollTop || 0;
          render();
          if ($('.inspector')) $('.inspector').scrollTop = top;
          document.querySelectorAll('[data-runner]')[index]?.focus({ preventScroll: true });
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
          tips[qi] = window.courseTip(lesson.quiz[qi].tip, lang, solved(qi));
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
        const unit = +event.target.value, first = written.find((l) => l.unit === unit);
        // A unit with nothing written yet shows its lessons in the map of the course.
        if (first) location.href = link(first);
        else {
          event.target.value = lesson.unit;
          mapUnit = unit;
          openMap();
        }
      };
    bindObjects();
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
    stopAnimation();
    $('#diagram').innerHTML = drawing(V.render(lesson.model, frame, sim, lang, theme));
    bindObjects();
    refreshStory();
  }
  // The text of the scene follows the model when the model tells it over what the reader changed.
  function refreshStory() {
    const told = document.querySelector(`.beat[data-scene="${frame}"]`)?.closest('.story');
    if (!told) return;
    told.outerHTML = story(lesson.scenes[frame], frame);
    bindBeats();
  }
  // ------------------------------------------------------------------ the story of a scene
  // The beats of the scene on screen, from V.beats(): in each one a token moves from one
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
    anim.area.classList.remove('docked');
    anim.svg.querySelectorAll('.anim-mark').forEach((n) => n.classList.remove('anim-mark'));
    document.querySelectorAll('.beat.active').forEach((n) => n.classList.remove('active'));
    anim = null;
  }
  function sceneMoments() {
    return V.beats(storyOf(frame) || [], lang, theme);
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
      keepingPlace(updatePanel);
    } else if (lesson.scenes[i].beats && changed) {
      if (!V.render(lesson.model, i, sim, lang, theme).story) {
        undoSim = touched() ? { state: { ...sim }, frame } : null;
        sim = {};
      }
      updatePanel();
    }
    if (!lesson.scenes[frame].beats) return;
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
    // The story starts from the drawing of the scene, before any of its beats.
    svg.querySelector('.told')?.remove();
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
      if (a.area.classList.contains('docked') || !ev.target.closest('.anim-bar') || (ev.target.closest('button') && !handle)) return;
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
  // Closed beside the lab, the model goes back to where the step has it.
  function closeStory() {
    stopAnimation();
    if (currentTab !== 'lab' || reading()) return;
    besideStep = -1;
    keepingPlace(updatePanel);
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
    a.at = i;
    const m = a.moments[i], total = a.moments.length;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // What the earlier moments added stays, so a moment can be reached from any other.
    a.layer.innerHTML = a.moments.slice(0, i + 1).map((x, k) => `<g${k === i ? ' class="now"' : ''}>${x.add || ''}</g>`).join('');
    a.svg.querySelectorAll('.anim-mark').forEach((n) => n.classList.remove('anim-mark'));
    (m.mark || []).forEach((id) => a.svg.querySelector(`[data-node="${id}"]`)?.classList.add('anim-mark'));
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
    // The light on what the beat talks about, and the pointer: assets/scene-focus.js.
    SceneFocus.show(a.svg, a.layer, m, place, still);
    a.bubble.innerHTML = `<p>${gloss(m.text)}</p><div class="anim-bar"><button type="button" data-anim="move" title="${t('Drag to move', 'Arrastrá para mover')}" aria-label="${t('Move this box with the arrow keys', 'Mové este cuadro con las flechas')}">✥</button><span>${i + 1} / ${total}</span><button type="button" data-anim="prev" aria-label="${t('Previous moment', 'Momento anterior')}" ${i === 0 ? 'disabled' : ''}>‹</button><button type="button" data-anim="next" aria-label="${i === total - 1 ? t('Play it again', 'Verla de nuevo') : t('Next moment', 'Momento siguiente')}">${i === total - 1 ? '↺' : '›'}</button><button type="button" data-anim="close" aria-label="${t('Close the animation', 'Cerrá la animación')}">×</button></div>`;
    a.bubble.querySelector('[data-anim="prev"]').onclick = () => moment(i - 1);
    a.bubble.querySelector('[data-anim="next"]').onclick = () => moment(i === total - 1 ? 0 : i + 1);
    a.bubble.querySelector('[data-anim="close"]').onclick = closeStory;
    // On a phone there is no room beside anything: the bubble goes at the bottom of the frame, and the
    // drawing, whole, above it.
    const narrow = a.area.clientWidth < 480;
    a.area.classList.toggle('docked', narrow);
    if (narrow) {
      a.bubble.style.width = '';
      a.area.style.setProperty('--dock', a.bubble.offsetHeight + 16 + 'px');
    }
    // The bubble goes beside the object it talks about, wherever it covers least of that object, of
    // what the beat marks, of what the animation has drawn, of the title and of the texts.
    const at = m.at || (m.token && m.token.to) || [380, 230];
    const [x, y] = place(at);
    const ctm = a.svg.getScreenCTM(), box = a.area.getBoundingClientRect();
    a.bubble.dataset.at = typeof at === 'string' ? at : '';
    if (ctm && !narrow) {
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
      // What the bubble must not cover: what the beats drew, this one more than the others, and the
      // token where it arrives, which counts ten times as much.
      const drawn = [...a.layer.querySelectorAll(':scope > g:not(.anim-token):not(.anim-pointer) > *')].map((n) => [n.getBoundingClientRect(), n.parentNode.classList.contains('now') ? 3 : 1]);
      // The object it talks about counts ten times, and each object the beat marks six; a small one, more,
      // because covering a corner of it hides it as much as half of a big one. The container is
      // what it holds, its edge and its name, which count on their own: the part of it that has nothing is
      // a good place. So is one that takes a third of the drawing, which has no beside.
      const holds = (n, r) => n?.hasAttribute('data-holds') || (r.right - r.left) * (r.bottom - r.top) >= (box.width * box.height) / 3;
      const worth = (n, r, least) => (holds(n, r) ? 0 : Math.max(least, (least * 6000) / ((r.right - r.left) * (r.bottom - r.top) || 1)));
      drawn.push([own, worth(node, own, 10)]);
      a.svg.querySelectorAll('.anim-mark').forEach((n) => n !== node && drawn.push([whole(n), worth(n, whole(n), 6)]));
      // Any other piece with a text counts a little: between two places, the empty one.
      a.svg.querySelectorAll(':scope > [data-box]:not(.code-line):not(.term-line)').forEach((n) => n !== node && drawn.push([n.getBoundingClientRect(), n.dataset.node === 'moment' ? 9 : 0.5]));
      // What is written counts more than the empty part of its box, and the title of the drawing and the
      // mark of the moment, on top of it, nearly as much as an object of the beat.
      a.svg.querySelectorAll('text').forEach((n) => !n.closest('.anim-token, defs, [data-node="moment"]') && drawn.push([n.getBoundingClientRect(), n.parentNode === a.svg && n.getAttribute('y') < 72 ? 9 : 1.5]));
      // An arrow, which has no box: a level or an upright one by its line, and the others, a little.
      a.svg.querySelectorAll(':scope > path').forEach((n) => {
        const { left, right, top, bottom } = n.getBoundingClientRect(), thin = Math.min(right - left, bottom - top) < 16;
        drawn.push([thin ? { left: left - 4, right: right + 4, top: top - 4, bottom: bottom + 4 } : { left, right, top, bottom }, thin ? 2 : 0.3]);
      });
      // The edge of what holds other pieces, like the container or a proxy.
      a.svg.querySelectorAll('g.selectable:not([data-box]) > rect:first-child').forEach((n) => {
        const { left, right, top, bottom } = n.getBoundingClientRect();
        for (const q of [[left, right, top - 3, top + 3], [left, right, bottom - 3, bottom + 3], [left - 3, left + 3, top, bottom], [right - 3, right + 3, top, bottom]]) drawn.push([{ left: q[0], right: q[1], top: q[2], bottom: q[3] }, 1.5]);
      });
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
      // When none of those is free, anywhere in the drawing: the place that covers least and, among
      // the ones that cover the same, the nearest one.
      if (best.c > 0)
        for (const width of [340, 440, 540, 640, 270]) {
          a.bubble.style.width = Math.min(width, box.width - 16) + 'px';
          const bw = a.bubble.offsetWidth, bh = a.bubble.offsetHeight;
          for (let left = 8; left <= box.width - bw - 8; left += 12)
            for (let top = 8; top <= box.height - bh - 8; top += 8) {
              const c = drawn.reduce((s, [r, w]) => s + w * Math.max(0, Math.min(r.right - box.left, left + bw) - Math.max(r.left - box.left, left)) * Math.max(0, Math.min(r.bottom - box.top, top + bh) - Math.max(r.top - box.top, top)), 0) + Math.hypot(left + bw / 2 - (obj.left + obj.right) / 2, top + bh / 2 - (obj.top + obj.bottom) / 2);
              if (c < best.c) best = { p: [left, top], c, width: a.bubble.style.width };
            }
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
    $('#announce').textContent = bare(m.text);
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
  function inspect(key, model = null, area = null, el = null) {
    const v = model || aboutModel || V.render(lesson.model, frame, sim, lang, theme),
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
    if (a === 'animate') return playScene(currentTab === 'lab' && !reading() ? lesson.lab[labStep].scene ?? beside().scene : frame, 0);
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
      besideStep = -1;
      undoSim = null;
      updatePanel();
    } else if (a === 'restore-model') {
      if (undoSim) sim = undoSim.state;
      undoSim = null;
      stopAnimation();
      updatePanel();
    } else if (a === 'copy') {
      copyText(lineOf(lesson.lab[labStep]));
    } else if (a === 'glossary') {
      glossaryIndex = 0;
      glossarySearch = '';
      openGlossary();
    } else if (a === 'expand') {
      const v = V.render(lesson.model, frame, sim, lang, theme);
      dialog(
        L(lesson.title),
        // What the scene on screen has drawn until now goes with it.
        '<div class="expanded-model">' + (anim ? withBeats(v.svg, storyOf(frame).slice(0, anim.at + 1)) : drawing(v)) + '</div><p>' + gloss(L(lesson.experiment)) + '</p>',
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
    for (const g of GLOSSARY) {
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
    if (!re) return r(str);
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
    return inline(out + e(str.slice(last)));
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
  // The English name of a term that the Spanish pages call by another name: the one of the documentation.
  const alsoCalled = (g) => {
    const plain = (x) => x.toLowerCase().replaceAll('-', ' '), en = g.term.en;
    return lang === 'es' && !plain(g.term.es).startsWith(plain(en)) ? ` <span class="term-en" lang="en">${e(/^.[a-z]+( [a-z]|$)/.test(en) ? en.toLowerCase() : en)}</span>` : '';
  };
  function showTerm(word) {
    const g = GLOSSARY.find((x) => x.id === word.dataset.term);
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
    pop.innerHTML = `<p class="term-pop-title"><strong>${e(L(g.term))}</strong>${alsoCalled(g)}</p><p>${r(L(g.short))}</p><small>${t('Click the word for its card in the glossary', 'Hacé clic en la palabra para ver su ficha en el glosario')}</small>`;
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
    const i = GLOSSARY.findIndex((x) => x.id === id);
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
    // The window is drawn again with each letter, and when the drawing of a lesson arrives: whoever is
    // writing in the search keeps the focus and the place.
    const typing = document.activeElement?.id === 'glossary-search' ? document.activeElement.selectionStart : null;
    const fold = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(),
      q = fold(glossarySearch),
      named = (g) => (fold(g.term.en + ' ' + g.term.es).includes(q) ? 1 : 0);
    const entries = GLOSSARY.filter((g) =>
      fold([g.term.en, g.term.es, g.short.en, g.short.es].join(' ')).includes(q),
    ).sort((a, b) => named(b) - named(a));
    glossaryIndex = Math.max(0, Math.min(glossaryIndex, entries.length - 1));
    const g = entries[glossaryIndex],
      lesson = g ? course.lessons.find((l) => l.slug === g.slug) : null,
      own = g && !g.figure ? window.SPRING_LESSONS[g.slug]?.model : null,
      model = own ? V.render(own, g.scene || 0, {}, lang, theme) : null;
    // The scene at its end, with all that its beats add.
    if (model) model.svg = withBeats(model.svg, window.SPRING_LESSONS[g.slug].scenes[g.scene || 0].beats);
    // The model of a lesson that is not on this page comes from its file, the first time.
    if (g && !g.figure && !own) loadLesson(g.slug, () => $('#dialog.glossary-dialog[open]') && openGlossary());
    dialog(
      t('Visual glossary', 'Glosario visual'),
      `<label class="sr-only" for="glossary-search">${t('Search glossary', 'Buscá en el glosario')}</label><input type="search" id="glossary-search" placeholder="${t('Find a concept…', 'Buscá un concepto…')}" value="${e(glossarySearch)}">${g ? `<span class="eyebrow">${glossaryIndex + 1} / ${entries.length}</span><h3 class="glossary-term">${e(L(g.term))}${alsoCalled(g)}</h3><p>${r(L(g.short))}</p>${g.more ? `<p>${r(L(g.more))}</p>` : ''}<div class="glossary-art${g.figure ? ' glossary-figure' : ''}">${g.figure ? L(g.figure.svg) : model ? model.svg : ''}</div><a href="${link(lesson)}">${t('See it in lesson', 'Miralo en la lección')} ${String(lesson.id).padStart(2, '0')}: ${e(L(lesson.title))} →</a><div class="dialog-footer"><button class="btn" id="gloss-prev" ${glossaryIndex === 0 ? 'disabled' : ''}>← ${t('Previous', 'Anterior')}</button><button class="btn" id="gloss-next" ${glossaryIndex === entries.length - 1 ? 'disabled' : ''}>${t('Next', 'Siguiente')} →</button></div>` : `<p>${t('No matching concept. Try another term.', 'No hay coincidencias. Probá con otro término.')}</p>`}`,
    );
    $('#dialog').classList.add('glossary-dialog');
    if (model) bindObjects(model, $('.glossary-art'));
    const input = $('#glossary-search');
    if (typing !== null) {
      input.focus();
      input.setSelectionRange(typing, typing);
    }
    input.oninput = () => {
      glossarySearch = input.value;
      glossaryIndex = 0;
      openGlossary();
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
  const asked = new Set();
  function loadLesson(slug, then) {
    if (asked.has(slug)) return;
    asked.add(slug);
    const script = document.createElement('script');
    script.src = `${prefix}assets/lessons/${slug}.js`;
    script.onload = then;
    document.head.appendChild(script);
  }
  function openMap() {
    dialog(
      t('Your learning path', 'Tu recorrido'),
      `<div class="map-units" role="group" aria-label="${t('Units', 'Unidades')}">${course.units.map((u, i) => `<button class="btn ${i === mapUnit ? 'active' : ''}" data-unit="${i}" aria-label="${e(L(u))}">${i}</button>`).join('')}</div><span class="eyebrow">${t('UNIT', 'UNIDAD')} ${mapUnit}</span><h3 class="glossary-term">${e(L(course.units[mapUnit]))}</h3><nav>${lessonLinks(mapUnit)}</nav>${home || !course.pages.picture ? '' : `<p>${pictureButton('btn')}</p>`}<p>${score()} / ${written.length} ${t('lessons complete. Progress is stored on this browser only.', 'lecciones completas. El avance queda solo en este navegador.')}</p>`,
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
    const F = window.SPRING_FORUM;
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
      `<p>${t('Each lesson has three visual scenes, a lab with real experiments, and a checkpoint with three questions. Use the language switch at any time; your place stays the same. On small screens, switch between the visual model and the explanation.', 'Cada lección tiene tres escenas visuales, un laboratorio con experimentos reales y un control de tres preguntas. Podés cambiar el idioma cuando quieras sin perder tu lugar. En pantallas chicas, alterná entre el modelo y la explicación.')}</p><p>${t('In every drawing, orange is what you write, green what the container keeps, purple who calls, blue what Spring adds and red what fails. The mark on top says when it happens: at startup, while the container is built, or on a call.', 'En todos los dibujos, naranja es lo que escribís, verde lo que guarda el contenedor, violeta quien llama, azul lo que agrega Spring y rojo lo que falla. La marca de arriba dice cuándo pasa: al arrancar, mientras se arma el contenedor, o al llamar.')}</p><p>${t('The skin picker next to the language offers Classic, Dark, Reading and Projector. Reading turns each lesson into one scrolling page with larger type; Projector enlarges everything for a classroom screen.', 'El selector de apariencia junto al idioma ofrece Clásico, Oscuro, Lectura y Proyector. Lectura convierte cada lección en una página que se desplaza, con letra más grande; Proyector agranda todo para una pantalla de aula.')}</p>${[
        [t('Next / previous scene or lab step', 'Siguiente / anterior escena o paso'), '→ / ←'],
        [t('Open the course map', 'Abrí el mapa del curso'), 'M'],
        [t('Open the glossary', 'Abrí el glosario'), 'G'],
        [t('Open the frequently asked questions', 'Abrí las preguntas frecuentes'), 'F'],
        [t('Close a dialog', 'Cerrá una ventana'), 'Esc'],
      ]
        .map(([a, b]) => `<div class="help-row"><span>${a}</span><kbd>${b}</kbd></div>`)
        .join(
          '',
        )}<p>${t('You mark the labs; the site cannot see your terminal. Progress stays in this browser; on the published site, signing in from the Prumathe home page also keeps it on the server. There is no telemetry. The drawings work offline; the first run of a lab downloads what it needs.', 'Los laboratorios los marcás vos; el sitio no ve tu terminal. El avance queda en este navegador; en el sitio publicado, entrar desde la portada de Prumathe lo guarda también en el servidor. No hay telemetría. Los dibujos funcionan sin internet; la primera corrida de un laboratorio descarga lo que necesita.')}</p>${course.pages.about ? `<p>${t('New to Spring? Read', '¿Nuevo en Spring? Leé')} <a href="${aboutLink()}">${t('What Spring is', 'Qué es Spring')}</a>${t(' first.', ' primero.')}</p>` : ''}<a class="btn primary" href="${prefix}downloads/spring-labs.zip" download>${t('Download the complete lab kit', 'Descargá el kit completo')} ↓</a>`,
    );
  }
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && anim) {
      closeStory();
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
  if (lesson) sceneOfStep();
  render();
})();

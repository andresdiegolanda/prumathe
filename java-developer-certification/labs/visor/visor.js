/* The live viewer. It asks the kit for the recording of a program, which is what lab trace prints,
   and walks it with the drawing of the lessons: course/visuals.js and course/memory.js are the ones
   of the course, and course/lessons.js says what each lesson adds to the drawing and what its lab
   says to look at. Nothing runs until somebody asks for it here. */
(() => {
  const DATA = window.JAVA_VISOR, root = document.documentElement;
  const THEMES = [['light', 'Classic', 'Clásico'], ['dark', 'Dark', 'Oscuro'], ['reading', 'Reading', 'Lectura'], ['projector', 'Projector', 'Proyector']];
  // What can be added to memory, apart from a panel: the names are the ones of show, in the models.
  const ADDS = [
    ['inside', 'What a collection keeps', 'Lo que guarda una colección'],
    ['lambdas', 'What a lambda captured', 'Lo que capturó una lambda'],
    ['threads', 'A stack for each thread', 'Una pila por cada hilo'],
    ['classes', 'The classes, with their static fields', 'Las clases, con sus campos estáticos'],
    ['layers', 'An object by layers, one for each class', 'Un objeto por capas, una por clase'],
    ['labels', 'The declared type of each arrow', 'El tipo declarado de cada flecha'],
    ['unwind', 'An exception, frame by frame', 'Una excepción, marco por marco'],
    ['io', 'Files, streams and bundles', 'Archivos, flujos y bundles'],
    ['pool', 'The String pool', 'El pool de Strings'],
    ['cache', 'The wrappers that are reused', 'Los envoltorios que se reusan'],
    ['returned', 'What a call answered and nobody stored', 'Lo que contestó una llamada y nadie guardó'],
    ['lost', 'How many objects nothing reaches', 'A cuántos objetos ya no se llega'],
  ];
  const NAME = 'visor';
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  let lang = root.lang, theme = root.dataset.theme;
  const t = (en, es) => (lang === 'es' ? es : en), L = (x) => x[lang];
  const $ = (id) => document.getElementById(id);
  const keep = (name, value) => { try { localStorage.setItem('java-visor-' + name, value); } catch {} };

  // What is on screen: the program, what is drawn of it, its recording and the step.
  let programs = [], jdk = '', folder = '', program = '', panel = 'lesson', adds = null, trace = null, keys = [], k = 0, wrong = null, busy = false;
  const lessonOf = (name) => DATA.lessons.find((l) => name.startsWith(l.nn + '/'));
  const folderOf = (name) => (lessonOf(name) ? name.slice(0, 2) : 'other');
  const baseOf = (name) => name.replace(/\.java$/, '');
  /** What the lab of the lesson says to look at in this program. */
  const looks = () => lessonOf(program)?.looks.find((x) => x.program === program);
  // What the lesson of a program adds to the drawing; the program its lab names can have its own.
  const usual = () => looks()?.show ?? lessonOf(program)?.show ?? {};
  function shows() {
    const { panel: own, ...rest } = usual(), one = panel === 'lesson' ? own : panel === 'none' ? undefined : panel;
    // A panel of another lesson comes with what that lesson adds to memory beside it.
    return { ...(adds ?? { ...rest, ...DATA.panels[panel]?.show }), ...(one ? { panel: one } : {}) };
  }

  // ---------------------------------------------------------------- asking the kit

  async function list() {
    try {
      const r = await fetch('/api/programs');
      if (!r.ok) throw new Error(r.status);
      ({ programs, jdk } = await r.json());
    } catch {
      programs = [];
      wrong = { why: 'gone' };
    }
  }

  async function ask(file, more) {
    try {
      const r = await fetch('/api/trace', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ file, more }) });
      return (r.headers.get('Content-Type') || '').startsWith('application/json') ? await r.json() : { ok: false, why: 'recorder', says: (await r.text()).trim() };
    } catch {
      return { ok: false, why: 'gone' };
    }
  }

  async function record() {
    if (busy || !program) return;
    const show = shows();
    busy = true;
    wrong = trace = null;
    paint();
    const answer = await ask(program, [...new Set(JavaMemory.needs(show))].join(','));
    busy = false;
    keys = [];
    k = 0;
    if (!answer.ok) wrong = answer;
    else if (answer.trace.kind === 'no-main') wrong = { why: 'main' };
    else {
      trace = answer.trace;
      window.JAVA_TRACES = { [NAME]: trace };
      window.JAVA_MODELS = { [NAME]: { show, scenes: [{ program: NAME }] } };
      try {
        keys = trace.kind === 'runs' ? JavaMemory.walk(trace, show) : [];
        drawing();
      } catch {
        undrawable();
      }
    }
    paint();
    $(keys.length ? 'next' : 'again').focus({ preventScroll: true });
  }

  /** The recording is right, and this panel has no way to draw it. */
  function undrawable() {
    trace = null;
    keys = [];
    wrong = { why: 'panel' };
  }

  // ---------------------------------------------------------------- the drawing

  const drawing = () => JavaVisuals.render(NAME, 0, { __tall: JavaMemory.roomFor(trace, shows()), ...(keys.length ? { __only: keys[k] } : {}) }, lang, theme);
  /** The step that the lab talks about, and what to point at in it. */
  const lookAt = () => {
    const look = looks();
    if (!look || !keys.length) return null;
    const [b] = JavaVisuals.beats([{ en: '', es: '', ...look.see }], lang, theme, { visual: NAME, frame: 0, sim: {} });
    return keys.includes(b.step) ? b : null;
  };

  function step(to) {
    if (!keys.length) return;
    k = Math.max(0, Math.min(keys.length - 1, to));
    try {
      walk();
    } catch {
      undrawable();
      paint();
    }
  }

  /** The drawing of the step on screen, and all that changes with it. */
  function walk() {
    const v = drawing(), area = $('drawing');
    area.innerHTML = v.svg;
    $('about').textContent = '';
    if (keys.length) {
      const { s } = JavaMemory.stepAt(trace, keys[k]), at = lookAt();
      $('says').textContent = JavaMemory.sentence(trace, keys[k], k, t);
      $('count').textContent = `${t('step', 'paso')} ${k + 1} / ${keys.length}`;
      $('slider').value = k;
      $('slider').setAttribute('aria-valuetext', $('count').textContent);
      for (const id of ['first', 'back']) $(id).disabled = k === 0;
      for (const id of ['next', 'last']) $(id).disabled = k === keys.length - 1;
      for (const m of at?.step === keys[k] ? at.mark : []) area.querySelector(`[data-node="${CSS.escape(m)}"]`)?.classList.add('anim-mark');
      $('out').textContent = (trace.project && s.run ? `$ ${s.run}\n` : '') + (s.out || (s.run ? t('(it printed nothing)', '(no imprimió nada)') : t('(nothing yet)', '(todavía nada)')));
    } else {
      $('says').textContent = JavaMemory.sentence(trace, 0, 0, t);
      $('out').textContent = trace.errors.map((x) => `${trace.file}:${x.line}: error: ${x.message}`).join('\n');
    }
    area.querySelectorAll('[data-node]').forEach((g) => {
      const tell = (e) => {
        e.preventDefault();
        e.stopPropagation();
        $('about').textContent = v.details[g.dataset.node] || g.getAttribute('aria-label');
      };
      g.onclick = tell;
      g.onkeydown = (e) => (e.key === 'Enter' || e.key === ' ') && tell(e);
    });
  }

  // ---------------------------------------------------------------- the page

  /** Why there is no drawing, in words. Nothing is drawn in its place. */
  function whyNot() {
    const words = {
      gone: t('The viewer does not answer. Record it again in a few seconds. If it goes on like this, start it from the labs folder: docker compose up -d --wait visor.', 'El visor no contesta. Volvé a grabar en unos segundos. Si sigue igual, levantalo desde la carpeta labs: docker compose up -d --wait visor.'),
      file: t('That program is not inside lessons, or it is longer than what the viewer takes.', 'Ese programa no está adentro de lessons, o es más largo que lo que acepta el visor.'),
      busy: t('Another program is being recorded. Wait until it ends, and record this one again.', 'Se está grabando otro programa. Esperá a que termine y volvé a grabar este.'),
      time: t('The program did not end in 45 seconds, and the viewer stopped it. It may wait for something that never comes, an input or another thread, or go round without leaving a line. It may also have too much to record, such as a very large array.', 'El programa no terminó en 45 segundos, y el visor lo cortó. Puede esperar algo que no llega nunca, una entrada u otro hilo, o dar vueltas sin salir de una línea. También puede tener demasiado para grabar, como un arreglo muy grande.'),
      size: t('The recording is too long to be drawn. Try a shorter program.', 'La grabación es demasiado larga para dibujarla. Probá con un programa más corto.'),
      main: t('It compiles, and it has no main method: there is nothing to run.', 'Compila, y no tiene un método main: no hay nada que correr.'),
      panel: t('This panel cannot be drawn for this program. Choose another one, or memory only.', 'Este panel no se puede dibujar para este programa. Elegí otro, o solo la memoria.'),
      recorder: t('The recorder cannot record this program with what the drawing asks for, so there is no drawing. This is what it said:', 'El grabador no puede grabar este programa con lo que pide el dibujo, así que no hay dibujo. Esto es lo que dijo:'),
    };
    const why = words[wrong.why] ? wrong.why : 'recorder', less = ['recorder', 'panel'].includes(why) && Object.keys(shows()).length;
    return `<div class="wrong" role="alert"><h2>${t('No drawing', 'Sin dibujo')}</h2><p>${esc(words[why])}</p>${why === 'recorder' && wrong.says ? `<p><code>${esc(wrong.says)}</code></p>` : ''}${less ? `<button class="btn" id="plain">${t('Record memory only', 'Grabar solo la memoria')}</button>` : ''}</div>`;
  }

  function choices() {
    const folders = [...new Set(programs.map(folderOf))], now = shows(), own = usual().panel;
    const panels = Object.entries(JavaMemory.PANELS).map(([name, p]) => ({ name, label: L(p).replace(/^(\W*.)(.*)$/, (_, a, b) => a + b.toLowerCase()).replace(/\bjdk\b/, 'JDK') }));
    const option = (v, label, on) => `<option value="${esc(v)}"${on ? ' selected' : ''}>${esc(label)}</option>`, off = busy ? ' disabled' : '';
    // A program of no lesson has nothing to be drawn as.
    const asLesson = lessonOf(program) ? option('lesson', `${t('As in the lesson', 'Como en la lección')}: ${own ? panels.find((p) => p.name === own).label.toLowerCase() : t('memory only', 'solo la memoria')}`, panel === 'lesson') : '';
    return `<section class="choose" aria-label="${t('What to draw', 'Qué dibujar')}">
      <div class="field"><label for="folder">${t('Lesson', 'Lección')}</label><select id="folder">${folders.map((f) => option(f, f === 'other' ? t('Folders of your own', 'Carpetas tuyas') : `${f}. ${L(DATA.lessons.find((l) => l.nn === f).title)}`, f === folder)).join('')}</select></div>
      <div class="field"><span id="plabel">${t('Program: choosing one records it', 'Programa: al elegirlo se graba')}</span><ul class="programs" aria-labelledby="plabel">${programs.filter((p) => folderOf(p) === folder).map((p) => `<li><button data-program="${esc(p)}" aria-pressed="${p === program}"${off}>${esc(folder === 'other' ? baseOf(p) : baseOf(p).slice(3))}</button></li>`).join('')}</ul></div>
      <div class="field"><label for="panel">${t('Beside memory', 'Al lado de la memoria')}</label><select id="panel"${off}>${asLesson}${option('none', t('Memory only', 'Solo la memoria'), panel === 'none')}<optgroup label="${t('Panels, with the lesson of each one', 'Paneles, con la lección de cada uno')}">${panels.map((p) => option(p.name, `${p.label} (${DATA.panels[p.name].nn})`, panel === p.name)).join('')}</optgroup></select></div>
      <details class="more"${adds ? ' open' : ''}><summary>${t('Also draw', 'Dibujar además')}</summary><fieldset${off}><legend class="sr-only">${t('Also draw', 'Dibujar además')}</legend>${ADDS.map(([name, en, es]) => `<label><input type="checkbox" data-add="${name}"${now[name] ? ' checked' : ''}> ${esc(t(en, es))}</label>`).join('')}</fieldset></details>
      <button class="btn primary" id="again"${busy || !program ? ' disabled' : ''}>${busy ? t('Recording…', 'Grabando…') : trace || wrong ? t('Record again', 'Grabar otra vez') : t('Record', 'Grabar')}</button>
      <p class="note">${t('Edit a file of labs/lessons in your editor, or leave one of your own there, and record it: the viewer reads it every time.', 'Editá un archivo de labs/lessons en tu editor, o dejá ahí uno tuyo, y grabalo: el visor lo lee cada vez.')}<button class="btn" id="reload"${off}>${t('Read the folder again', 'Volver a leer la carpeta')}</button></p>
    </section>`;
  }

  function result() {
    const look = looks(), empty = busy ? t('The kit is running the program and recording it. It takes a few seconds, and 45 at most.', 'El kit está corriendo el programa y grabándolo. Tarda unos segundos, y como mucho 45.') : t('Choose a program and record it.', 'Elegí un programa y grabalo.');
    const walkRow = `<div class="walk"><button class="btn" id="first" aria-label="${t('First step', 'Primer paso')}">|◀</button><button class="btn" id="back">◀ ${t('Step', 'Paso')}</button><button class="btn primary" id="next">${t('Step', 'Paso')} ▶</button><button class="btn" id="last" aria-label="${t('Last step', 'Último paso')}">▶|</button><input type="range" id="slider" min="0" max="${keys.length - 1}" aria-label="${t('Step', 'Paso')}"><output id="count"></output></div>`;
    return `<section aria-label="${t('The recording', 'La grabación')}" aria-busy="${busy}">
      ${look ? `<div class="look"><h2>${t('What to look at', 'Qué mirar')}</h2><p>${esc(L(look))}</p>${trace && lookAt() ? `<button class="btn" id="look">${t('Go to that step', 'Ir a ese paso')}</button>` : ''}</div>` : ''}
      ${wrong ? whyNot() : `<div class="drawing" id="drawing">${trace ? '' : `<p class="empty" role="status">${empty}</p>`}</div>`}
      ${!trace ? '' : `${keys.length ? walkRow : ''}<p class="says" id="says" aria-live="polite"></p><p class="about" id="about" aria-live="polite"></p>
      ${trace.truncated ? `<p class="note">${t('The program went on: the recording is cut at 300 steps.', 'El programa seguía: la grabación se corta a los 300 pasos.')}</p>` : ''}
      <h2>${keys.length ? t('The whole console', 'La consola entera') : t('What javac says', 'Lo que dice javac')}</h2><pre class="out" id="out" tabindex="0"></pre>
      <p class="note keys"><kbd>←</kbd> <kbd>→</kbd> ${t('step', 'paso')} · <kbd>Home</kbd> <kbd>End</kbd> ${t('first and last', 'primero y último')} · <kbd>R</kbd> ${t('record again', 'grabar otra vez')} · ${t('select any box to read what it is', 'elegí cualquier caja para leer qué es')}</p>`}
    </section>`;
  }

  function paint() {
    root.lang = lang;
    root.dataset.theme = theme;
    document.title = `${program ? baseOf(program) + ' · ' : ''}${t('Live viewer', 'Visor en vivo')} · Java SE 21 Developer`;
    $('app').innerHTML = `<header><h1>${t('Live viewer', 'Visor en vivo')}<small>${t('lab kit', 'kit de laboratorio')} ${DATA.kit}${jdk ? ' · JDK ' + esc(jdk) : ''}</small></h1>
      <select id="theme" aria-label="${t('Appearance', 'Apariencia')}">${THEMES.map(([v, en, es]) => `<option value="${v}"${v === theme ? ' selected' : ''}>${t(en, es)}</option>`).join('')}</select>
      <button class="btn" id="lang" lang="${t('es', 'en')}">${t('Español', 'English')}</button></header>
    <main class="page">${choices()}${result()}</main>`;
    bind();
    // A long list opens where its program is.
    const chosen = document.querySelector('[data-program][aria-pressed="true"]'), list = document.querySelector('.programs');
    if (chosen) list.scrollTop = chosen.offsetTop - list.offsetTop - list.clientHeight / 2;
    if (trace) walk();
    history.replaceState(null, '', `?${new URLSearchParams({ ...(program ? { program } : {}), lang, theme })}`);
  }

  function choose(name) {
    program = name;
    folder = folderOf(name);
    panel = 'lesson';
    adds = trace = wrong = null;
    keys = [];
  }

  function bind() {
    const on = (id, f) => { if ($(id)) $(id).onclick = f; };
    $('theme').onchange = (e) => { keep('theme', (theme = e.target.value)); paint(); $('theme').focus(); };
    on('lang', () => { keep('lang', (lang = t('es', 'en'))); paint(); $('lang').focus(); });
    $('folder').onchange = (e) => { folder = e.target.value; paint(); $('folder').focus(); };
    document.querySelectorAll('[data-program]').forEach((b) => (b.onclick = () => { choose(b.dataset.program); record(); }));
    $('panel').onchange = (e) => { panel = e.target.value; record(); };
    document.querySelectorAll('[data-add]').forEach((b) => (b.onchange = () => {
      const { panel: _, ...own } = shows();
      if (b.checked) own[b.dataset.add] = true;
      else delete own[b.dataset.add];
      adds = own;
      record();
    }));
    on('again', record);
    on('reload', async () => { await list(); if (!programs.some((p) => folderOf(p) === folder)) folder = programs.length ? folderOf(programs[0]) : ''; paint(); $('reload').focus(); });
    on('plain', () => { panel = 'none'; adds = {}; record(); });
    on('look', () => { step(keys.indexOf(lookAt().step)); $('drawing').scrollIntoView({ block: 'nearest' }); });
    on('first', () => step(0));
    on('back', () => step(k - 1));
    on('next', () => step(k + 1));
    on('last', () => step(keys.length - 1));
    if ($('slider')) $('slider').oninput = (e) => step(+e.target.value);
  }

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || /^(INPUT|SELECT)$/.test(e.target.tagName) || e.target.id === 'out') return;
    const to = { ArrowLeft: k - 1, ArrowRight: k + 1, Home: 0, End: keys.length - 1 }[e.key];
    if (to !== undefined && keys.length) {
      e.preventDefault();
      step(to);
    } else if (e.key.toLowerCase() === 'r') record();
  });

  (async () => {
    await list();
    const asked = new URLSearchParams(location.search).get('program');
    // A link of a lesson chooses its program, and whoever reads the page decides to run it.
    if (programs.length) choose(programs.includes(asked) ? asked : programs[0]);
    paint();
  })();
})();

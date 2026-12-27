/* What build.mjs, check.mjs, test-labs.mjs and shots.mjs share: reading the sources of the course and
   the code of the kit, and generating in memory what the browser loads. build writes it, and check
   compares it with what is on disk. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const at = (...p) => path.join(root, ...p);
export const read = (...p) => fs.readFileSync(at(...p), 'utf8');
export const two = (n) => String(n).padStart(2, '0');
export const sourceOf = (l) => `src/lessons/${two(l.id)}-${l.slug}.js`;
export const assetOf = (l) => `assets/lessons/${l.slug}.js`;
export const pageOf = (l) => `lessons/${l.slug}.html`;

/** The lesson that a command line asks for: --lesson 15, --lesson proxies, or none. */
export function askedLesson(args = process.argv.slice(2)) {
  const i = args.indexOf('--lesson');
  if (i < 0) return null;
  const asked = args[i + 1];
  const { lessons } = loadIndex();
  const id = lessons.findIndex((l, n) => l.slug === asked || (/^\d{1,2}$/.test(asked || '') && n === Number(asked)));
  if (id < 0) throw new Error(`--lesson ${asked ?? ''}: say the number or the slug of a lesson of src/course.js`);
  return id;
}

const run = (ctx, file) => vm.runInNewContext(read(file), ctx, { filename: file });

function loadIndex() {
  const ctx = { window: {} };
  run(ctx, 'src/course.js');
  return ctx.window.SPRING_SOURCE;
}

/** The course: its index, its vocabulary and the lessons that have a file. With only, the number of
    a lesson, a mistake in the file of another one is left aside: somebody may be writing it. */
export function loadCourse({ only = null } = {}) {
  const ctx = { document: {}, TextEncoder };
  // As in a browser, what a script puts on window is there by its name too.
  ctx.window = ctx;
  for (const f of ['assets/figures.js', 'assets/tips.js', 'assets/commands.js', 'assets/visuals.js', 'assets/lesson-kit.js', 'src/course.js', 'src/vocabulary.js']) run(ctx, f);
  const w = ctx.window, source = w.SPRING_SOURCE, vocabulary = w.SPRING_VOCABULARY;
  const lessons = source.lessons.map((l, id) => ({ id, ...l }));
  const files = fs.existsSync(at('src/lessons')) ? fs.readdirSync(at('src/lessons')).filter((f) => f.endsWith('.js')) : [];
  const strays = files.filter((f) => !lessons.some((l) => sourceOf(l) === 'src/lessons/' + f));
  const skipped = [];
  for (const l of lessons) {
    if (!files.includes(path.basename(sourceOf(l)))) continue;
    try {
      run(ctx, sourceOf(l));
      const content = w.SPRING_LESSONS[l.slug];
      if (!content) throw new Error(`${sourceOf(l)} does not call SPRING_LESSON('${l.slug}', ...)`);
      l.content = content;
    } catch (err) {
      if (only === null || only === l.id) throw err;
      skipped.push(l.slug);
    }
  }
  return { source, vocabulary, lessons, written: lessons.filter((l) => l.content), strays, skipped, visuals: w.CourseVisuals, commands: w.SPRING_COMMANDS };
}

/** The page What Spring is, as assets/about.js writes it, or null while that file does not exist. */
export function loadAbout() {
  if (!has('assets/about.js')) return null;
  const ctx = { document: {} };
  ctx.window = ctx;
  run(ctx, 'assets/about.js');
  return ctx.SPRING_ABOUT;
}

/** Every state that the controls of a drawing offer, together: each option of a toggle, each value of a
    range and, in a field, its first text and the longest one that fits. The first one is {}, the state
    in which the scene starts. */
export function statesOf(controls) {
  const values = (c) =>
    c.kind === 'toggle' ? c.options.map((o) => o.value) : c.kind === 'range' ? Array.from({ length: c.max - c.min + 1 }, (_, i) => c.min + i) : [c.value, 'M'.repeat(c.max)];
  let all = [{}];
  for (const c of controls) all = all.flatMap((s) => values(c).map((v) => ({ ...s, [c.key]: v })));
  return controls.length ? [{}, ...all] : all;
}

/** The terms that a lesson adds to the glossary, each with its name, from the vocabulary or its own. */
export function termsOf(course, l) {
  return (l.content.terms || []).map((g) => ({ ...g, term: g.term || course.vocabulary.find((v) => v.id === g.id)?.term, slug: l.slug }));
}

/** A shuffled and balanced place for the right option of every question of the course, the same in
    every run: nobody has to look at the other lessons for the places to come out even. A lesson
    never gets the same place three times, because that shows: its middle question moves. */
export function rightPlaces(id, total) {
  const all = Array.from({ length: total * 3 }, (_, i) => i % 3);
  let seed = 20721;
  for (let i = all.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const j = seed % (i + 1);
    [all[i], all[j]] = [all[j], all[i]];
  }
  const places = all.slice(id * 3, id * 3 + 3);
  if (places[0] === places[1] && places[1] === places[2]) places[1] = (places[1] + 1 + (id % 2)) % 3;
  return places;
}

// ------------------------------------------------------------------ the kit

const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((e) => {
        if (['target', '.m2', 'node_modules', '.qa', '.idea', '.vscode', '.settings'].includes(e.name) || /\.(iml|log)$/.test(e.name)) return [];
        const p = path.join(dir, e.name);
        return e.isDirectory() ? walk(p) : [p];
      })
    : [];
export const kitFiles = () => walk(at('labs'));

// The end of a Java block that opens at index i: braces counted outside strings, characters and comments.
function blockEnd(src, i) {
  let depth = 0;
  for (; i < src.length; i++) {
    const c = src[i], pair = src.slice(i, i + 2);
    if (pair === '//') i = src.indexOf('\n', i);
    else if (pair === '/*') i = src.indexOf('*/', i) + 1;
    else if (src.startsWith('"""', i)) i = src.indexOf('"""', i + 3) + 2;
    else if (c === '"' || c === "'") {
      for (i++; src[i] !== c; i++) if (src[i] === '\\') i++;
    } else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i;
  }
  return -1;
}

/** One lab of the kit: its files by name, and its experiments, each with the code of its method. An
    experiment is a JUnit test method, found as labs/Lab.java finds it. */
export function labOf(id) {
  const dir = at('labs', 'lab' + two(id));
  const files = {}, experiments = {}, repeated = [];
  let main = null;
  for (const p of walk(dir)) {
    const text = fs.readFileSync(p, 'utf8'), file = path.relative(at('labs'), p).replaceAll('\\', '/'), name = path.basename(p);
    if (files[name]) files[name].twice = true;
    else files[name] = { file, text };
    if (!name.endsWith('.java')) continue;
    if (file.includes('/src/main/') && text.includes('static void main(')) main = { file, from: 1, to: text.trimEnd().split('\n').length, text: text.trimEnd() };
    if (!file.includes('/src/test/')) continue;
    for (const m of text.matchAll(/@(?:Test|ParameterizedTest|RepeatedTest)\b[\s\S]*?\bvoid\s+(\w+)\s*\(/g)) {
      // From the comment and the annotations above the method to its last brace.
      let start = m.index;
      const above = () => text.slice(0, start).trimEnd();
      if (above().endsWith('*/')) start = text.lastIndexOf('/*', start);
      start = text.lastIndexOf('\n', start) + 1;
      const end = blockEnd(text, text.indexOf('{', m.index + m[0].length));
      const lineAt = (i) => text.slice(0, i).split('\n').length;
      const body = text.slice(start, end + 1), margin = /^ */.exec(body)[0];
      if (experiments[m[1]]) repeated.push(m[1]);
      experiments[m[1]] = { file, from: lineAt(start), to: lineAt(end), text: body.replaceAll(new RegExp('^' + margin, 'gm'), '') };
    }
  }
  return { files, experiments, repeated, main };
}

// ------------------------------------------------------------------ the cases of a practice without a guide

/** The cases of a lesson, in their order: each one is the experiment that checks a repair. */
export const casesOf = (l) => (l.content.lab || []).filter((s) => s.case).map((s) => s.case);

/** The repair of a case, labs/labNN/solution/<case>.diff: { text, hunks: [{ file, from, to }] }, or null
    when there is none. It is written to be read: a line "--- src/..." names a file of the lab, "@@"
    opens each piece, and every line of a piece starts with a space (it stays), - (it goes) or + (it comes). */
export function solutionOf(id, name) {
  const f = `labs/lab${two(id)}/solution/${name}.diff`;
  if (!has(f)) return null;
  const text = read(f).trimEnd(), hunks = [];
  let file = '', piece = null;
  text.split('\n').forEach((line, i) => {
    const header = /^--- (src\/\S+|pom\.xml)$/.exec(line);
    if (header) [file, piece] = [header[1], null];
    else if (line.startsWith('@@') && file) hunks.push((piece = { file, from: [], to: [] }));
    else if (piece && (line === '' || ' -+'.includes(line[0]))) {
      if (line[0] !== '+') piece.from.push(line.slice(1));
      if (line[0] !== '-') piece.to.push(line.slice(1));
    } else throw new Error(`${f}, line ${i + 1}: it is not "--- src/...", "@@", nor a line that starts with a space, - or +`);
  });
  return { text, hunks: hunks.map((h) => ({ file: h.file, from: h.from.join('\n'), to: h.to.join('\n') })) };
}

/** Makes a repair on the files of a lab: get(file) gives a text, or null, and put(file, text) keeps it. */
export function repair(hunks, get, put) {
  for (const { file, from, to } of hunks) {
    const text = get(file);
    if (text === null) throw new Error(`there is no file ${file} in the lab`);
    // Whole lines, and only one place where they fit.
    const parts = `\n${text}\n`.split(`\n${from}\n`);
    if (!from.trim() || parts.length !== 2) throw new Error(`a piece of ${file} fits in ${from.trim() ? parts.length - 1 : 'no'} places, and it has to fit in one: ${from.trim().split('\n')[0].slice(0, 70)}`);
    put(file, parts.join(`\n${to}\n`).slice(1, -1));
  }
}

// ------------------------------------------------------------------ what the browser loads

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const NAME = 'Spring from scratch';
const has = (f) => fs.existsSync(at(f));
export const pages = () => ({ about: has('assets/about.js'), picture: has('assets/big-picture-data.js') });

const ENGINE = ['figures', 'commands', 'tips', 'visuals', 'scene-focus', 'lesson-kit', 'forum'];
/** The shell of a page: content, language and skin are resolved by the scripts in the browser. */
function shell(course, { lesson = null, about = false }) {
  const p = lesson ? '../' : '';
  const title = lesson ? `${lesson.title.en} · ${NAME}` : about ? `What Spring is · ${NAME}` : `${NAME}. A visual field guide`;
  const description = lesson
    ? `${lesson.content.intro.en} Interactive drawings, a lab of JUnit experiments, and Rioplatense Spanish translation.`
    : `Learn Spring from zero with interactive visual lessons and labs that run with Docker, a JDK or your IDE. English and Rioplatense Spanish. Works offline.`;
  const scripts = ['curriculum', ...ENGINE, 'glossary', ...(about ? ['about'] : []), ...(lesson ? ['lessons/' + lesson.slug] : []), 'app'];
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#21664e"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="icon" href="${p}assets/favicon.svg" type="image/svg+xml"><script src="${p}assets/theme.js"></script><link rel="stylesheet" href="${p}assets/course.css"></head>
<body${lesson ? ` data-lesson="${lesson.id}"` : about ? ' data-page="about"' : ''}><div id="app"></div><noscript><main class="noscript"><h1>${esc(title)}</h1><p>This interactive course needs JavaScript. All scripts are included locally. You can also read the complete course notes.</p><p>Este curso interactivo necesita JavaScript. Todos los scripts están incluidos localmente. También podés leer los apuntes completos.</p><p><a href="${p}downloads/course-notes-en.txt">English notes</a> · <a href="${p}downloads/course-notes-es.txt">Apuntes en español</a></p></main></noscript>${scripts.map((s) => `<script src="${p}assets/${s}.js"></script>`).join('')}</body></html>
`;
}

/** The two files of one lesson: its page, and its source with the code of the kit that it shows. */
export function generateLesson(course, l) {
  const lab = labOf(l.id), steps = l.content.lab || [];
  const pick = (map, names) => Object.fromEntries([...new Set(names)].filter((n) => map[n]).map((n) => [n, map[n]]));
  const code = {
    experiments: pick(lab.experiments, steps.flatMap((s) => [s.run, s.case, s.change?.covered])),
    files: pick(lab.files, steps.flatMap((s) => s.open || [])),
    main: lab.main && steps.some((s) => s.app) ? lab.main : undefined,
    names: Object.fromEntries(termsOf(course, l).map((g) => [g.id, g.term])),
    solutions: casesOf(l).length ? Object.fromEntries(casesOf(l).map((name) => [name, solutionOf(l.id, name)?.text || ''])) : undefined,
  };
  return new Map([
    [assetOf(l), `/* Generated by scripts/build.mjs from ${sourceOf(l)} and from labs/lab${two(l.id)}. Do not edit it here. */\n${read(sourceOf(l)).trimEnd()}\nwindow.SPRING_CODE['${l.slug}'] = ${JSON.stringify(code, null, 1)};\n`],
    [pageOf(l), shell(course, { lesson: l })],
  ]);
}

/** Every generated file that is kept in the repository, so that the course opens from a clone. */
export function generateAll(course) {
  const { points, ...shown } = { points: 0, ...course.source };
  const index = {
    ...shown,
    pages: pages(),
    lessons: course.lessons.map(({ id, unit, slug, title, content }) => (content ? { id, unit, slug, title, lab: content.lab.map((s) => ({ title: s.title })) } : { id, unit, slug, title, planned: true })),
  };
  const curriculum = () => `/* Generated by scripts/build.mjs from src/course.js and the lessons of src/lessons/: the index of the\n   course. Do not edit it here. */\nwindow.SPRING_COURSE = ${JSON.stringify(index, null, 1)};\n`;
  const files = new Map([
    ['assets/curriculum.js', curriculum()],
    ['assets/glossary.js', `/* Generated by scripts/build.mjs from the terms of each lesson of src/lessons/. Do not edit it here. */\nwindow.SPRING_GLOSSARY = ${JSON.stringify(course.written.flatMap((l) => termsOf(course, l)), null, 1)};\n`],
    ['index.html', shell(course, {})],
  ]);
  if (pages().about) files.set('what-spring-is.html', shell(course, { about: true }));
  if (pages().picture) {
    const picture = loadPicture(files);
    // Where the button of a lesson opens the big picture: the journey with most stops of that lesson, on its first one.
    for (const l of index.lessons) {
      let most = 0;
      for (const j of picture.data.journeys) {
        const stops = j.stops.filter((s) => s.lesson === l.slug).length;
        if (stops > most) [most, l.picture] = [stops, [j.id, j.stops.findIndex((s) => s.lesson === l.slug) + 1]];
      }
    }
    files.set('assets/curriculum.js', curriculum());
    files.set('big-picture.html', pictureShell(picture));
  }
  for (const l of course.written) for (const [f, text] of generateLesson(course, l)) files.set(f, text);
  return files;
}

/* The big picture, drawn by the engine that the courses share, once assets/big-picture-data.js exists.
   Its scripts are the ones of its page, in order. */
const PICTURE = ['curriculum', 'figures', 'glossary', 'lupas', 'big-picture-data', 'big-picture'];
/** The data of the big picture and its engine, read as its page reads them. files has the generated
    ones, the index and the glossary, before they are on disk. */
export function loadPicture(files = new Map()) {
  if (!pages().picture) return null;
  const ctx = { window: {} };
  for (const name of PICTURE) vm.runInNewContext(files.get(`assets/${name}.js`) ?? read(`assets/${name}.js`), ctx, { filename: name });
  const w = ctx.window;
  return { data: w.BIG_PICTURE, engine: w.BigPicture, course: w.SPRING_COURSE };
}
/** Its page. For a reader without JavaScript, the same picture as text, in both languages. */
function pictureShell({ data, engine, course }) {
  const text = (lang) => engine.outline(data, course, lang, { query: `?lang=${lang}` });
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#21664e"><title>${esc(data.title.en)} · ${NAME}</title><meta name="description" content="${esc(data.subtitle.en)}: every piece of the course on one scene, and journeys that go through it stop by stop. English and Rioplatense Spanish."><link rel="icon" href="assets/favicon.svg"><script src="assets/theme.js"></script><link rel="stylesheet" href="assets/course.css"><link rel="stylesheet" href="assets/big-picture.css"><link rel="stylesheet" href="assets/big-picture-spring.css"></head>
<body class="bp-page"><div id="bp"></div><noscript><main class="bp-noscript">${text('en')}<hr>${text('es')}</main></noscript>${PICTURE.map((s) => `<script src="assets/${s}.js"></script>`).join('')}</body></html>
`;
}

/** The notes of the course, one text file per language, to read without a browser. */
export function notes(course, lang) {
  const t = (en, es) => (lang === 'es' ? es : en), letter = (i) => String.fromCharCode(65 + i), rule = '='.repeat(65);
  let s = `${t('SPRING FROM SCRATCH. COURSE NOTES', 'SPRING DESDE CERO. APUNTES DEL CURSO')}\nSpring Boot ${course.source.boot} | ${course.source.date} | v${course.source.version}\n\n`;
  const about = loadAbout();
  if (about) s += aboutNotes(about, lang, rule);
  for (const l of course.written) {
    const c = l.content;
    s += `${two(l.id)}. ${l.title[lang]}\n${rule}\n${c.intro[lang]}\n\n`;
    for (const f of c.scenes) s += `${f.title[lang]}\n${f.text[lang]}\n→ ${f.rule[lang]}\n\n`;
    s += t('LAB\n', 'LABORATORIO\n');
    c.lab.forEach((x, i) => {
      const lines = ['docker', 'jdk'].map((r) => course.commands.line(x, l.id, r)).filter(Boolean);
      s += `${i + 1}. ${x.title[lang]}\n${x.text[lang]}\n`;
      if (x.open) s += `${t('Open', 'Abrí')}: ${x.open.join(', ')}\n`;
      if (x.predict) s += `${t('Predict first', 'Primero predecí')}: ${x.predict[lang]}\n`;
      if (lines.length) s += `\n${[...new Set(lines)].join(`\n${t('or', 'o')}\n`)}\n\n`;
      if (x.case) s += `${x.after ? t('Before the repair, with the ones before it done', 'Antes del arreglo, con los anteriores ya hechos') : t('With the code as it comes', 'Con el código como viene')}:\n${x.fails.map((y) => `    ${y}\n`).join('')}${t('Hints', 'Pistas')}:\n${x.hints.map((h, k) => `  ${k + 1}. ${h[lang]}\n`).join('')}${t('Once it is repaired', 'Cuando está arreglado')}:\n`;
      if (x.ide) s += `IDE: ${x.ide[lang]}\n`;
      for (const o of x.see) s += `${{ terminal: t('In the terminal', 'En la terminal'), ide: t('In your IDE', 'En tu IDE'), browser: t('In the browser', 'En el navegador') }[o.where]}: ${o[lang]}\n${o.path ? `    http://127.0.0.1:18100${o.path} (${o.status})\n` : ''}${[...o.out, ...(o.text || [])].map((y) => '    ' + y + '\n').join('')}`;
      if (x.why && !x.case) s += `${t('Why', 'Por qué')}: ${x.why[lang]}\n`;
      if (x.limit && !x.case) s += `${t('The limit', 'El límite')}: ${x.limit[lang]}\n`;
      if (x.change) s += `${t('Change it', 'Cambialo')}: ${x.change.text[lang]} ${x.change.result[lang]}\n`;
      s += '\n';
    });
    s += `${t('THE WHOLE LESSON, IN PLAIN WORDS', 'PARA LLEVARTE')}\n${c.takeaway[lang]}\n\n`;
    if (c.changed) s += `${t('WHAT CHANGED LATER', 'QUÉ CAMBIÓ DESPUÉS')}\n${c.changed.text[lang]} ${c.changed.source[1]}\n\n`;
    s += `${t('CHECKPOINT', 'CONTROL')}\n`;
    c.quiz.forEach((q, i) => {
      s += `${i + 1}. ${q.question[lang]}\n${q.options.map((x, k) => `${letter(k)}. ${x[lang]}`).join('\n')}\n${t('Answer', 'Respuesta')}: ${letter(q.correct)}. ${q.explanation[lang]}\n\n`;
    });
    // The solutions of the cases go last, so that nobody reads one while looking for a hint.
    const cases = c.lab.filter((x) => x.case);
    if (cases.length) s += `${t('SOLUTIONS', 'SOLUCIONES')}\n${cases.map((x) => `${x.title[lang]}\n${solutionOf(l.id, x.case)?.text}\n${t('Why', 'Por qué')}: ${x.why[lang]}\n${t('The limit', 'El límite')}: ${x.limit[lang]}\n`).join('\n')}\n`;
    s += `${t('Source', 'Fuente')}: ${c.source[0]}, ${c.source[1]}\n\n\n`;
  }
  return s;
}

/** The page What Spring is, in the notes: its parts in the order of the page, before the first lesson. */
function aboutNotes(A, lang, rule) {
  const L = (v) => v[lang], paragraphs = (list) => list.map((p) => L(p) + '\n\n').join('');
  return `${L(A.title)}\n${rule}\n${L(A.lead)}\n\n${L(A.what.title)}\n${paragraphs(A.what.text)}→ ${L(A.what.rule)}\n\n${L(A.origin.title)}\n${paragraphs(A.origin.text)}${A.origin.timeline.map((p) => `${p.year}. ${L(p.label)}: ${L(p.text)}\n`).join('')}\n${L(A.fits.title)}\n${L(A.fits.intro)}\n${A.fits.items.map((x) => `- ${L(x.title)}: ${L(x.text)}\n`).join('')}\n${L(A.misfits.title)}\n${L(A.misfits.intro)}\n${A.misfits.items.map((x) => `- ${L(x.title)}\n  ${L(A.misfits.headers[1])}: ${L(x.why)}\n  ${L(A.misfits.headers[2])}: ${L(x.instead)}\n`).join('')}\n${L(A.decide.title)}\n${A.decide.questions.map((q, i) => `${i + 1}. ${L(q)}\n`).join('')}${L(A.decide.closing)}\n\n${L(A.sources.title)}\n${A.sources.items.map(([name, address]) => `${name}, ${address}\n`).join('')}\n\n`;
}

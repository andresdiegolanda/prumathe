/* Generates everything derived from assets/curriculum.js, assets/about.js, assets/about-streams.js and assets/videos.js:
   one HTML shell per lesson, the home page, the pages "What Kafka is" and "What Kafka Streams is", the page of the videos, the bilingual text notes, the lab ZIP
   and dist/ for static hosting. Run `npm run build`
   after any content change; `npm run check` then verifies the result. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { journeysFile } from './journeys.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/curriculum.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/about.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/about-streams.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/videos.js'), 'utf8'), context);
for (const name of ['figures', 'commands']) vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), context);
const course = context.window.KAFKA_COURSE;
const about = context.window.KAFKA_ABOUT;
const aboutStreams = context.window.KAFKA_ABOUT_STREAMS;
/** The reading pages: the text of each one, and the script that has it. */
const READING = { about: [about, 'about'], streams: [aboutStreams, 'about-streams'], videos: [context.window.KAFKA_VIDEOS, 'videos'] };
const esc = (s) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

/** The page shell. Content, language and skin are resolved by the scripts in the browser.
    `page` is the name of a reading page, which also loads the script of its text. */
const html = (lesson, page = null) => {
  const p = lesson ? '../' : '';
  const title = lesson
    ? `${lesson.title.en} · Kafka from scratch`
    : page
      ? `${READING[page][0].title.en} · Kafka from scratch`
      : 'Kafka from scratch. A visual field guide';
  const description = lesson
    ? `${lesson.intro.en} Interactive visual explanations, a step-by-step Docker lab, and Rioplatense Spanish translation.`
    : page
      ? `${READING[page][0].lead.en} English and Rioplatense Spanish.`
      : `Learn Apache Kafka from zero through ${course.lessons.length} interactive visual lessons and Docker activities. English and Rioplatense Spanish. Works offline.`;
  const bodyAttr = lesson ? ` data-lesson="${lesson.id}"` : page ? ` data-page="${page}"` : '';
  const extraScript = page ? `<script src="${p}assets/${READING[page][1]}.js"></script>` : lesson ? `<script src="${p}assets/code.js"></script><script src="${p}assets/scripts.js"></script><script src="${p}assets/tips.js"></script><script src="${p}assets/tips-data.js"></script><script src="${p}assets/journeys.js"></script>` : '';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#21664e"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="icon" href="${p}assets/favicon.svg" type="image/svg+xml"><script src="${p}assets/theme.js"></script><link rel="stylesheet" href="${p}assets/course.css"></head>
<body${bodyAttr}><div id="app"></div><noscript><main class="noscript"><h1>${esc(title)}</h1><p>This interactive course needs JavaScript. All scripts are included locally. Read the complete course notes instead.</p><p>Este curso interactivo necesita JavaScript. Todos los scripts están incluidos localmente. También podés leer los apuntes completos.</p><p><a href="${p}downloads/course-notes-en.txt">English notes</a> · <a href="${p}downloads/course-notes-es.txt">Apuntes en español</a></p></main></noscript><script src="${p}assets/curriculum.js"></script><script src="${p}assets/reference.js"></script><script src="${p}assets/figures.js"></script><script src="${p}assets/commands.js"></script><script src="${p}assets/glossary-code.js"></script><script src="${p}assets/glossary.js"></script><script src="${p}assets/models.js"></script><script src="${p}assets/visuals.js"></script><script src="${p}assets/scene-focus.js"></script>${extraScript}<script src="${p}assets/forum.js"></script><script src="${p}assets/app.js"></script></body></html>
`;
};

fs.writeFileSync(path.join(root, 'assets', 'journeys.js'), journeysFile(root));

fs.mkdirSync(path.join(root, 'lessons'), { recursive: true });
fs.mkdirSync(path.join(root, 'downloads'), { recursive: true });
fs.writeFileSync(path.join(root, 'index.html'), html());
fs.writeFileSync(path.join(root, 'what-kafka-is.html'), html(null, 'about'));
fs.writeFileSync(path.join(root, 'what-kafka-streams-is.html'), html(null, 'streams'));
fs.writeFileSync(path.join(root, 'videos.html'), html(null, 'videos'));
for (const l of course.lessons) {
  fs.writeFileSync(path.join(root, 'lessons', l.slug + '.html'), html(l));
}

/** The big picture: one page drawn by assets/big-picture.js. For readers without JavaScript, the
    same picture as text, in both languages. The data and the engine are checked by check.mjs. */
const bp = { window: {} };
for (const name of ['curriculum', 'figures', 'glossary-code', 'glossary', 'lupas', 'big-picture-data', 'big-picture']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), bp);
}
const picture = bp.window.BIG_PICTURE;
const pictureText = (lang) => bp.window.BigPicture.outline(picture, course, lang, { query: `?lang=${lang}` });
fs.writeFileSync(
  path.join(root, 'big-picture.html'),
  `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#21664e"><title>${esc(picture.title.en)} · Kafka from scratch</title><meta name="description" content="${esc(picture.subtitle.en)}: every piece of the course on one scene, and journeys that follow an order stop by stop. English and Rioplatense Spanish."><link rel="icon" href="assets/favicon.svg"><script src="assets/theme.js"></script><link rel="stylesheet" href="assets/course.css"><link rel="stylesheet" href="assets/big-picture.css"></head>
<body class="bp-page"><div id="bp"></div><noscript><main class="bp-noscript">${pictureText('en')}<hr>${pictureText('es')}</main></noscript><script src="assets/curriculum.js"></script><script src="assets/figures.js"></script><script src="assets/glossary-code.js"></script><script src="assets/glossary.js"></script><script src="assets/lupas.js"></script><script src="assets/big-picture-data.js"></script><script src="assets/big-picture.js"></script></body></html>
`,
);

/** The big picture of Kafka Streams: the same engine with its own scene. The code of each function is
    cut from the kit: after a line, from the one that has the first text to the one that has the last. */
const cut = (file, after, first, last) => {
  const src = fs.readFileSync(path.join(root, 'labs/src/main/java/course', file), 'utf8').split('\n');
  const top = src.findIndex((l) => l.includes(after)), from = src.findIndex((l, i) => i > top && l.includes(first)), to = src.findIndex((l, i) => i >= from && l.includes(last));
  if (top < 0 || from < 0 || to < 0) throw new Error(`build: ${file} has no code from ${first} to ${last}`);
  const lines = src.slice(from, to + 1), indent = Math.min(...lines.map((l) => l.search(/\S/)));
  return { file, from: from + 1, to: to + 1, text: lines.map((l) => l.slice(indent)).join('\n') };
};
const joinsCode = (first, last) => cut('Streaming.java', 'static Topology joinsTopology()', first, last);
const streamsCode = {
  stream: joinsCode('KStream<String, String> orders', 'b.stream('),
  global: joinsCode('GlobalKTable<String, String> customers', 'Materialized.as("customers")'),
  join: joinsCode('.join(', '.to("lab25-enriched"'),
  group: joinsCode('.groupBy(', 'Grouped.with('),
  aggregate: joinsCode('.aggregate(', '.withValueSerde('),
  totals: joinsCode('.toStream()', '.to("lab25-totals"'),
  query: cut('Streaming.java', 'static void joins(int n)', 'ReadOnlyKeyValueStore<String, Long> store', 'it.forEachRemaining('),
  count: cut('Integrations.java', '"lab26-windows"', '.groupByKey()', '.to("lab24-counts"'),
  window: cut('Integrations.java', 'if (windowed) {', '.groupByKey()', '.count('),
  handler: cut('Streaming.java', 'NUM_STANDBY_REPLICAS_CONFIG', 'p.put(', 'errors.dead.letter.queue.topic.name'),
};
fs.writeFileSync(
  path.join(root, 'assets/streams-code.js'),
  `/* Generated by scripts/build.mjs from the kit: the code of each function of the big picture of Kafka\n   Streams. Do not edit it here; edit the kit and build again. */\nwindow.KAFKA_STREAMS_CODE = ${JSON.stringify(streamsCode, null, 1)};\n`,
);
const sp = { window: {} };
for (const name of ['curriculum', 'figures', 'glossary-code', 'glossary', 'streams-code', 'streams-picture-data', 'big-picture']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), sp);
}
const streamsPicture = sp.window.BIG_PICTURE;
const streamsPictureText = (lang) => sp.window.BigPicture.outline(streamsPicture, course, lang, { query: `?lang=${lang}` });
fs.writeFileSync(
  path.join(root, 'streams-picture.html'),
  `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#21664e"><title>${esc(streamsPicture.title.en)} · Kafka from scratch</title><meta name="description" content="${esc(streamsPicture.subtitle.en)}: the topics, two instances of an application and the code of each function, with journeys that follow a record stop by stop. English and Rioplatense Spanish."><link rel="icon" href="assets/favicon.svg"><script src="assets/theme.js"></script><link rel="stylesheet" href="assets/course.css"><link rel="stylesheet" href="assets/big-picture.css"></head>
<body class="bp-page"><div id="bp"></div><noscript><main class="bp-noscript">${streamsPictureText('en')}<hr>${streamsPictureText('es')}</main></noscript><script src="assets/curriculum.js"></script><script src="assets/figures.js"></script><script src="assets/glossary-code.js"></script><script src="assets/glossary.js"></script><script src="assets/streams-code.js"></script><script src="assets/streams-picture-data.js"></script><script src="assets/big-picture.js"></script></body></html>
`,
);

/** The page "What Kafka Streams is", as text, before the first lesson of its unit. */
function streamsNotes(lang) {
  const A = aboutStreams, L = (x) => x[lang], paras = (list) => list.map(L).join('\n') + '\n';
  const table = ({ headers, rows }) => rows.map((r) => `- ${L(r[0])}. ${L(headers[1])}: ${L(r[1])} ${L(headers[2])}: ${L(r[2])}\n`).join('');
  const cards = (part) => `${L(part.title)}\n${part.items.map((x) => `- ${L(x.title)}: ${L(x.text)}\n`).join('')}\n`;
  return `${L(A.title).toUpperCase()}\n${'='.repeat(65)}\n${L(A.lead)}\n\n` +
    [A.problem, A.what].map((p) => `${L(p.title)}\n${paras(p.text)}→ ${L(p.rule)}\n\n`).join('') +
    `${L(A.compare.title)}\n${table(A.compare)}\n` + cards(A.not) +
    `${L(A.duality.title)}\n${paras(A.duality.text)}${table(A.duality)}${L(A.duality.after)}\n→ ${L(A.duality.rule)}\n\n` +
    `${L(A.known.title)}\n${paras(A.known.text)}${table(A.known)}${L(A.known.after)}\n\n` + cards(A.groups) +
    `${L(A.database.title)}\n${paras(A.database.text)}${table(A.database)}${L(A.database.after)}\n→ ${L(A.database.rule)}\n\n` + cards(A.fits) +
    `${L(A.misfits.title)}\n${L(A.misfits.intro)}\n${table(A.misfits)}\n` +
    `${L(A.keep.title)}\n${L(A.keep.intro)}\n${A.keep.ideas.map((x, i) => `${i + 1}. ${L(x)}\n`).join('')}\n\n`;
}

/** Plain-text notes, one file per language, for reading without a browser. */
for (const lang of ['en', 'es']) {
  const letter = (i) => String.fromCharCode(65 + i);
  let text =
    lang === 'en' ? 'KAFKA FROM SCRATCH. COURSE NOTES\n' : 'KAFKA DESDE CERO. APUNTES DEL CURSO\n';
  text += `Apache Kafka ${course.kafka} | ${course.date} | v${course.version}\n\n`;
  // The "What Kafka is" page opens the notes, as it opens the course.
  text += `${about.title[lang].toUpperCase()}\n${'='.repeat(65)}\n${about.lead[lang]}\n\n`;
  {
    const D = about.database;
    text += `${D.title[lang]}\n${[...D.one, ...D.many].map((x) => x[lang]).join('\n')}\n${D.rows.map((r) => `- ${r[0][lang]}. ${D.headers[1][lang]}: ${r[1][lang]} ${D.headers[2][lang]}: ${r[2][lang]}`).join('\n')}\n${D.after[lang]}\n→ ${D.rule[lang]}\n\n`;
  }
  const spaces = () => {
    const S = about.spaces, M = S.map, name = (k) => M[k].name[lang], some = (k) => M[k].items.map((x) => x[lang]).join('; ');
    const both = [['kafka'], ['database'], ['queue'], ['kafka', 'database', 'kafkaDatabase'], ['kafka', 'queue', 'kafkaQueue'], ['database', 'queue', 'databaseQueue'], ['kafka', 'database', 'queue', 'all'], ['none']];
    const map = both.map((k) => `- ${(k.length > 1 ? k.slice(0, -1) : k).map(name).join(' + ')}: ${some(k.at(-1))}`).join('\n');
    return `${S.title[lang]}\n${S.text.map((x) => x[lang]).join('\n')}\n${map}\n${S.mapNote[lang]}\n${S.after.map((x) => x[lang]).join('\n')}\n${S.rows.map((r) => `- ${r[0][lang]}. ${S.headers[1][lang]}: ${r[1][lang]} ${S.headers[2][lang]}: ${r[2][lang]}`).join('\n')}\n→ ${S.rule[lang]}\n\n`;
  };
  for (const part of [about.what, about.origin]) {
    if (part === about.origin) text += spaces();
    text += `${part.title[lang]}\n${part.text.map((x) => x[lang]).join('\n')}\n`;
    if (part.rule) text += `→ ${part.rule[lang]}\n`;
    if (part.timeline)
      text += part.timeline.map((m) => `${m.year} ${m.label[lang]}: ${m.text[lang]}`).join('\n') + '\n';
    text += '\n';
  }
  text += `${about.fits.title[lang]}\n${about.fits.intro[lang]}\n${about.fits.items.map((x) => `- ${x.title[lang]}: ${x.text[lang]}`).join('\n')}\n\n`;
  text += `${about.misfits.title[lang]}\n${about.misfits.intro[lang]}\n${about.misfits.items.map((x) => `- ${x.title[lang]}: ${x.why[lang]} ${about.misfits.headers[2][lang]}: ${x.instead[lang]}`).join('\n')}\n\n`;
  text += `${about.decide.title[lang]}\n${about.decide.questions.map((q, i) => `${i + 1}. ${q[lang]}`).join('\n')}\n${about.decide.closing[lang]}\n\n\n`;
  for (const l of course.lessons) {
    if (l.slug === aboutStreams.path.lessons[0][0]) text += streamsNotes(lang);
    text += `${String(l.id).padStart(2, '0')}. ${l.title[lang]}\n${'='.repeat(65)}\n${l.intro[lang]}\n\n${lang === 'en' ? 'WHAT IT IS FOR' : 'PARA QUÉ SIRVE'}\n${l.purpose[lang]}\n\n`;
    for (const f of l.frames) text += `${f.title[lang]}\n${f.text[lang]}\n→ ${f.rule[lang]}\n\n`;
    text += lang === 'en' ? 'DOCKER ACTIVITY\n' : 'ACTIVIDAD DOCKER\n';
    for (const [i, s] of l.lab.entries()) {
      const notes = context.window.KAFKA_COMMANDS.notes(s.command);
      const commented = s.command.split('\n').map((x, k) => (notes[k] ? '# ' + notes[k][lang] + '\n' : '') + x).join('\n');
      const asked = s.asks ? s.asks.map((x, k) => `${k + 1}. ${x.question[lang]}\n   ${lang === 'en' ? 'Answer' : 'Respuesta'}: ${x.answer[lang]}`).join('\n') + '\n' : '';
      text += `${i + 1}. ${s.title[lang]}\n${s.text[lang]}\n${asked}${lang === 'en' ? 'Why' : 'Por qué'}: ${s.why[lang]}\n\n${commented}\n\n${s.observe.map((o) => `${{ terminal: lang === 'en' ? 'Observe in the terminal' : 'Observá en la terminal', visor: lang === 'en' ? 'Observe in the viewer' : 'Observá en el visor', console: lang === 'en' ? 'Observe in the console' : 'Observá en la consola' }[o.where]}: ${o[lang]}`).join('\n')}\n${s.evidence ? `${lang === 'en' ? 'The evidence' : 'La evidencia'}: ${s.evidence.file}, ${lang === 'en' ? 'inside the container' : 'adentro del contenedor'} ${s.evidence.service}\n${s.evidence.command}\n${s.evidence.look[lang]}\n` : ''}\n`;
    }
    text += `${lang === 'en' ? 'THE WHOLE LESSON, IN PLAIN WORDS' : 'PARA LLEVARTE'}\n${l.takeaway[lang]}\n\n`;
    text += lang === 'en' ? 'CHECKPOINT\n' : 'CONTROL\n';
    for (const [qi, q] of l.quiz.entries()) {
      text += `${qi + 1}. ${q.question[lang]}\n${q.options.map((x, i) => `${letter(i)}. ${x[lang]}`).join('\n')}\n${lang === 'en' ? 'Answer' : 'Respuesta'}: ${letter(q.correct)}. ${q.explanation[lang]}\n\n`;
    }
    text += '\n';
  }
  text += `\n${picture.title[lang].toUpperCase()}\n${'='.repeat(65)}\n${picture.subtitle[lang]}\n\n`;
  for (const j of picture.journeys) {
    text += `${j.id}. ${j.title[lang]}\n${j.stops.map((s, i) => `  ${i + 1}. ${picture.nodes[s.node].label[lang]}: ${s.text[lang]}`).join('\n')}\n  → ${j.outcome[lang]}\n\n`;
  }
  fs.writeFileSync(path.join(root, `downloads/course-notes-${lang}.txt`), text);
}

/** Every file under labs/, except build output and local caches. */
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (['target', '.m2', 'node_modules', '.qa'].includes(e.name)) return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

// A dependency-free ZIP writer, using the standard stored method and CRC32.
function crc32(buf) {
  let crc = 0xffffffff;
  for (const b of buf) {
    crc ^= b;
    for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
const local = [],
  central = [];
let offset = 0;
const files = walk(path.join(root, 'labs'));
for (const f of files) {
  const name = Buffer.from(path.relative(root, f).replaceAll('\\', '/'));
  const body = fs.readFileSync(f);
  const crc = crc32(body);
  const h = Buffer.alloc(30);
  h.writeUInt32LE(0x04034b50);
  h.writeUInt16LE(20, 4);
  h.writeUInt16LE(0x800, 6);
  h.writeUInt16LE(0x5d4f, 12);
  h.writeUInt32LE(crc, 14);
  h.writeUInt32LE(body.length, 18);
  h.writeUInt32LE(body.length, 22);
  h.writeUInt16LE(name.length, 26);
  local.push(h, name, body);
  const c = Buffer.alloc(46);
  c.writeUInt32LE(0x02014b50);
  c.writeUInt16LE(20, 4);
  c.writeUInt16LE(20, 6);
  c.writeUInt16LE(0x800, 8);
  c.writeUInt16LE(0x5d4f, 14);
  c.writeUInt32LE(crc, 16);
  c.writeUInt32LE(body.length, 20);
  c.writeUInt32LE(body.length, 24);
  c.writeUInt16LE(name.length, 28);
  c.writeUInt32LE(offset, 42);
  central.push(c, name);
  offset += h.length + name.length + body.length;
}
const cd = Buffer.concat(central),
  end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50);
end.writeUInt16LE(files.length, 8);
end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(cd.length, 12);
end.writeUInt32LE(offset, 16);
fs.writeFileSync(path.join(root, 'downloads/kafka-labs.zip'), Buffer.concat([...local, cd, end]));

/** The code that each lab command runs, read from the kit so that it never drifts from it:
    assets/code.js, for "See the code" in the explanation of each command. A command of the lab
    client is the method its case of Lab.java calls, with the comment above it; a service of
    Compose is its block of compose.yaml. */
const javaDir = path.join(root, 'labs/src/main/java/course');
// The end of a Java block that opens at index i: braces counted outside strings, characters and comments.
const blockEnd = (src, i) => {
  let depth = 0;
  for (; i < src.length; i++) {
    const c = src[i], two = src.slice(i, i + 2);
    if (two === '//') i = src.indexOf('\n', i);
    else if (two === '/*') i = src.indexOf('*/', i) + 1;
    else if (src.startsWith('"""', i)) i = src.indexOf('"""', i + 3) + 2;
    else if (c === '"' || c === "'") {
      for (i++; src[i] !== c; i++) if (src[i] === '\\') i++;
    } else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i;
  }
  return -1;
};
const lineOf = (src, i) => src.slice(0, i).split('\n').length;
const code = {};
const lab = fs.readFileSync(path.join(javaDir, 'Lab.java'), 'utf8');
const methodCode = (file, method) => {
  const src = fs.readFileSync(path.join(javaDir, file), 'utf8');
  const decl = new RegExp(`^ {2}(?=\\S)(?:(?:public|private|protected|static|final|synchronized)\\s+)*[\\w<>\\[\\], ]+\\s${method}\\(`, 'm').exec(src);
  if (!decl) throw new Error(`build: ${file} has no method ${method}`);
  // The comment right above the method belongs to it.
  let start = decl.index;
  const before = src.slice(0, start).replace(/\s+$/, '');
  if (before.endsWith('*/')) start = before.lastIndexOf('/**') >= 0 ? before.lastIndexOf('/**') : before.lastIndexOf('/*');
  start = src.lastIndexOf('\n', start) + 1;
  const end = blockEnd(src, src.indexOf('{', decl.index));
  const text = src.slice(start, end + 1).replace(/^ {2}/gm, '');
  return { file: 'labs/src/main/java/course/' + file, name: method, from: lineOf(src, start), to: lineOf(src, end), lang: 'java', text };
};
for (const m of lab.matchAll(/case "([\w-]+)" ->\s*([A-Z]\w*)\.(\w+)\(/g)) {
  const [, command, cls, method] = m;
  const main = (code['lab:' + command] = methodCode(cls + '.java', method));
  // A command that runs a topology written in a method of its own shows that method first: it is what the lesson is about.
  const topology = /\b(\w+Topology)\(\)/.exec(main.text);
  if (topology) {
    code['topology:' + command] = methodCode(cls + '.java', topology[1]);
    main.first = 'topology:' + command;
  }
}
const compose = fs.readFileSync(path.join(root, 'labs/compose.yaml'), 'utf8').split('\n');
const services = compose.indexOf('services:');
for (let i = services + 1; i < compose.length && !/^\S/.test(compose[i]); i++) {
  const m = /^ {2}([\w-]+):\s*$/.exec(compose[i]);
  if (!m) continue;
  let j = i + 1;
  while (j < compose.length && (compose[j] === '' || compose[j].startsWith('    '))) j++;
  while (compose[j - 1] === '') j--;
  code['service:' + m[1]] = { file: 'labs/compose.yaml', from: i + 1, to: j, lang: 'yaml', text: compose.slice(i, j).map((x) => x.slice(2)).join('\n') };
}
// `up` with no service starts the three brokers, written one after the other.
const [b1, b3] = [code['service:kafka1'], code['service:kafka3']];
code['service:brokers'] = { file: 'labs/compose.yaml', from: b1.from, to: b3.to, lang: 'yaml', text: compose.slice(b1.from - 1, b3.to).map((x) => x.slice(2)).join('\n') };
// The files of the kit that a step of a lesson shows whole.
for (const l of course.lessons)
  for (const s of l.lab)
    if (s.shows) {
      const file = { 'file:source.properties': 'labs/connect/source.properties' }[s.shows];
      const text = fs.readFileSync(path.join(root, file), 'utf8').trimEnd();
      code[s.shows] = { file, from: 1, to: text.split('\n').length, lang: 'yaml', text };
    }
// The stop of the big picture that a lesson opens: in the journey with most stops of that lesson, its first one.
const journeysOf = (picture) => {
  const of = {};
  for (const l of course.lessons) {
    let most = 0;
    for (const j of picture.journeys) {
      const stops = j.stops.filter((s) => s.lesson === l.slug).length;
      if (stops > most) [most, of[l.slug]] = [stops, [j.id, j.stops.findIndex((s) => s.lesson === l.slug) + 1]];
    }
  }
  return of;
};
/** The patterns: one page with a scene for each one, drawn by the engine of the big picture. */
const pt = { window: {}, Object };
for (const name of ['curriculum', 'figures', 'glossary-code', 'glossary', 'patterns-data', 'big-picture']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), pt);
}
const patterns = pt.window.KAFKA_PATTERNS;
const patternsText = (lang) => patterns.ids.map((id) => pt.window.BigPicture.outline({ ...patterns.page(id), glossary: null }, course, lang, { query: `?lang=${lang}` })).join('<hr>');
fs.writeFileSync(
  path.join(root, 'patterns.html'),
  `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#21664e"><title>Patterns · Kafka from scratch</title><meta name="description" content="How the pieces of Kafka are put together to solve a problem: when to use each pattern, when not, and what it costs. English and Rioplatense Spanish."><link rel="icon" href="assets/favicon.svg"><script src="assets/theme.js"></script><link rel="stylesheet" href="assets/course.css"><link rel="stylesheet" href="assets/big-picture.css"></head>
<body class="bp-page"><div id="bp"></div><noscript><main class="bp-noscript">${patternsText('en')}<hr>${patternsText('es')}</main></noscript><script src="assets/curriculum.js"></script><script src="assets/figures.js"></script><script src="assets/glossary-code.js"></script><script src="assets/glossary.js"></script><script src="assets/patterns-data.js"></script><script src="assets/big-picture.js"></script></body></html>
`,
);

// The pattern that each lesson opens: the first one whose card starts by naming it.
const patternOf = {};
for (const id of patterns.ids) patternOf[patterns.page(id).card.lessons[0]] ??= id;
const journeyOf = journeysOf(picture);
fs.writeFileSync(
  path.join(root, 'assets/code.js'),
  `/* Generated by scripts/build.mjs from the kit: the code each lab command runs. Do not edit it here;\n   edit the kit and build again. */\nwindow.KAFKA_CODE = ${JSON.stringify(code, null, 1)};\n/* The journey of the big picture that explains each lesson, and its first stop on it. */\nwindow.KAFKA_JOURNEY_OF = ${JSON.stringify(journeyOf)};\n/* The same for the lessons that have the big picture of Kafka Streams. */\nwindow.KAFKA_STREAMS_JOURNEY_OF = ${JSON.stringify(journeysOf(streamsPicture))};\n/* The pattern that is built with what each lesson teaches. */\nwindow.KAFKA_PATTERN_OF = ${JSON.stringify(patternOf)};\n`,
);

/** dist/ is the static site as Cloudflare Pages serves it. */
const dist = path.join(root, 'dist');
fs.mkdirSync(dist, { recursive: true });
for (const entry of ['index.html', 'what-kafka-is.html', 'what-kafka-streams-is.html', 'videos.html', 'big-picture.html', 'streams-picture.html', 'patterns.html', 'assets', 'lessons', 'downloads', 'posters', 'videos', '_headers', '404.html']) {
  if (fs.existsSync(path.join(root, entry))) {
    fs.cpSync(path.join(root, entry), path.join(dist, entry), { recursive: true });
  }
}
for (const f of files) {
  const target = path.join(dist, path.relative(root, f));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(f, target);
}
console.log(
  `Built ${course.lessons.length} independent lesson pages, bilingual text notes, a ${files.length}-file lab ZIP, and dist/ for Cloudflare Pages.`,
);

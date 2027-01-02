/* Static validation of the course: curriculum shape and bilingual completeness, every diagram in
   every language and skin, the Murmur2 vectors, local links in the generated pages, the lab ZIP,
   lab command coverage against the Java client, version consistency and the no-dash rule. */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { journeysFile } from './journeys.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {}, TextEncoder };
for (const name of ['curriculum', 'scripts', 'models', 'visuals', 'reference', 'figures', 'commands', 'glossary-code', 'glossary', 'about', 'about-streams', 'videos', 'forum']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), ctx);
}
const course = ctx.window.KAFKA_COURSE;
const visuals = ctx.window.KafkaVisuals;
const { lessons, units } = course;
assert.equal(lessons.length, 36);
assert.equal(units.length, 9);
assert.equal(new Set(lessons.map((x) => x.slug)).size, 36);

const supported = new Set([
  'help',
  'cluster',
  'prepare',
  'seed',
  'describe',
  'read',
  'read-topic',
  'put',
  'send-modes',
  'offsets',
  'expand',
  'consume',
  'seek',
  'watch',
  'reset',
  'lag',
  'describe-group',
  'benchmark',
  'compact-seed',
  'table',
  'delivery',
  'duplicate',
  'dedup',
  'transactions',
  'eos',
  'verify',
  'tickets',
  'schema',
  'connect-status',
  'outbox',
  'paid',
  'streams',
  'windows',
  'window-seed',
  'join-seed',
  'joins',
  'task-seed',
  'tasks',
  'dlq',
  'send-errors',
  'poison-seed',
  'poison',
  'acl',
]);
const DASHES = /[\u2013\u2014]/;

function bilingual(v, where) {
  assert.equal(typeof v.en, 'string', where + ' en missing');
  assert.equal(typeof v.es, 'string', where + ' es missing');
  assert.ok(v.en.trim() && v.es.trim(), where + ' blank');
  assert.ok(!DASHES.test(v.en) && !DASHES.test(v.es), where + ' contains an en or em dash');
}

const reasons = new Set();
let frames = 0,
  steps = 0,
  comments = 0,
  asked = 0,
  questions = 0,
  feedbacks = 0;
const rightAt = [0, 0, 0], rightIsLongest = { en: 0, es: 0 };
for (const l of lessons) {
  assert.equal(l.id, lessons.indexOf(l));
  assert.ok(Number.isInteger(l.unit));
  assert.ok(units[l.unit]);
  bilingual(l.title, l.slug);
  bilingual(l.intro, l.slug);
  bilingual(l.experiment, l.slug + ' experiment');
  bilingual(l.takeaway, l.slug + ' takeaway');
  // What it is for stands beside the title, in the room of four lines.
  bilingual(l.purpose, l.slug + ' purpose');
  for (const lang of ['en', 'es']) assert.ok(l.purpose[lang].length >= 80 && l.purpose[lang].length <= 230, `${l.slug}: what it is for takes ${l.purpose[lang].length} characters (${lang})`);
  assert.ok(l.frames.length >= 3 && l.frames.length <= 5, l.slug + ' has three to five scenes');
  assert.ok(l.lab.length >= 4);
  assert.ok(ctx.window.KAFKA_REFERENCE.sources[l.source]);
  for (const f of l.frames) {
    for (const key of ['title', 'text', 'rule']) bilingual(f[key], l.slug + ' ' + key);
    frames++;
  }
  for (const s of l.lab) {
    for (const key of ['title', 'text', 'why']) bilingual(s[key], l.slug + ' ' + key);
    // The reason of a step is short and its own: not the text again, nor the reason of another step.
    for (const lang of ['en', 'es']) {
      const why = s.why[lang];
      assert.ok(why.length >= 50 && why.length <= 260, `${l.slug}, "${s.title.en}": its reason takes ${why.length} characters (${lang})`);
      assert.ok(!s.text[lang].includes(why) && !reasons.has(why), `${l.slug}, "${s.title.en}": its reason repeats another text (${lang})`);
      reasons.add(why);
    }
    assert.ok(s.observe.length > 0 && s.observe[0].where === 'terminal', l.slug + ' observes nothing in the terminal');
    for (const o of s.observe) {
      assert.ok(['terminal', 'visor', 'console'].includes(o.where), l.slug + ' observes in an unknown place');
      bilingual(o, l.slug + ' observe ' + o.where);
    }
    assert.ok(s.command);
    // Every line of the command is explained part by part, with its drawing.
    const lines = s.command.split('\n').filter((x) => x.trim());
    const explained = ctx.window.KAFKA_COMMANDS.explainCommand(s.command);
    assert.equal(explained.length, lines.length, l.slug + ' has a command line without its explanation');
    for (const x of explained) {
      for (const p of x.parts) bilingual(p.about, l.slug + ' part ' + p.text);
      for (const lang of ['en', 'es']) assert.ok(x.figure[lang].includes('<svg') && !/undefined|NaN/.test(x.figure[lang]), l.slug + ' drawing of ' + x.line);
    }
    // Every line has its comment, short, and none is written twice in a step.
    const notes = ctx.window.KAFKA_COMMANDS.notes(s.command);
    lines.forEach((x, i) => {
      if (x.startsWith('#')) return;
      assert.ok(notes[i], l.slug + ' has a command line without its comment: ' + x);
      bilingual(notes[i], l.slug + ' comment of ' + x);
      for (const lang of ['en', 'es']) assert.ok(notes[i][lang].length <= 100 && !/undefined|\.$/.test(notes[i][lang]), l.slug + ': the comment of "' + x + '" is too long or ends with a period: ' + notes[i][lang]);
      comments++;
    });
    for (const lang of ['en', 'es']) assert.equal(new Set(notes.filter(Boolean).map((n) => n[lang])).size, notes.filter(Boolean).length, l.slug + ', "' + s.title.en + '": two lines have the same comment');
    // A question goes with its answer: neither the text nor what to observe leaves one open.
    for (const lang of ['en', 'es']) for (const x of [s.text, ...s.observe]) assert.ok(!/\?|\bExplain\b|\bExplicá\b/.test(x[lang]), `${l.slug}, "${s.title.en}": it asks without answering (${lang}): ${x[lang]}`);
    for (const x of s.asks || []) {
      bilingual(x.question, l.slug + ' question of a step');
      bilingual(x.answer, l.slug + ' answer of a step');
      for (const lang of ['en', 'es']) assert.ok(x.question[lang].endsWith('?') && x.answer[lang].length >= 80, l.slug + ': a question of a step without a question mark, or an answer without its reason');
      assert.ok(x.see.length && x.see.every((slug) => lessons.some((o) => o.slug === slug)), l.slug + ': a question of a step names an unknown lesson');
      asked++;
    }
    // Windows PowerShell rejects a bare argument that begins with @: it has to be quoted.
    assert.ok(!/(^|\s)@\S/m.test(s.command), l.slug + ' has an unquoted @ argument: ' + s.command);
    for (const cmd of s.command.matchAll(/docker compose run --rm lab ([\w-]+)/g)) {
      assert.ok(supported.has(cmd[1]), 'Unknown lab command ' + cmd[1]);
    }
    steps++;
  }
  assert.ok(Array.isArray(l.quiz) && l.quiz.length === 3, l.slug + ' needs three questions');
  for (const q of l.quiz) {
    bilingual(q.question, l.slug + ' question');
    bilingual(q.explanation, l.slug + ' explanation');
    assert.equal(q.options.length, 3, l.slug + ' options');
    q.options.forEach((x) => bilingual(x, l.slug + ' option'));
    for (const lang of ['en', 'es'])
      assert.equal(new Set(q.options.map((x) => x[lang])).size, 3, l.slug + ' repeated option');
    assert.ok(q.correct >= 0 && q.correct < q.options.length);
    // The right option is not given away by its length: never far longer than the longest other.
    for (const lang of ['en', 'es']) {
      const len = q.options.map((x) => x[lang].length), other = Math.max(...len.filter((_, i) => i !== q.correct));
      assert.ok(len[q.correct] <= other * 1.3, `${l.slug}: the right option is far longer than the others (${lang})`);
      if (len[q.correct] === Math.max(...len)) rightIsLongest[lang]++;
    }
    // Each wrong option says why it is wrong: briefly, in both languages, without naming the right option.
    assert.ok(Array.isArray(q.why) && q.why.length === q.options.length, l.slug + ' needs one feedback entry per option');
    q.why.forEach((w, i) => {
      if (i === q.correct) return assert.equal(w, null, l.slug + ': the right option keeps the explanation, not a feedback of its own');
      bilingual(w, l.slug + ' option feedback');
      for (const lang of ['en', 'es']) {
        assert.ok(w[lang].length <= 200, `${l.slug}: option feedback longer than 200 characters (${lang})`);
        assert.ok(!w[lang].includes(q.options[q.correct][lang]), `${l.slug}: option feedback quotes the right option (${lang})`);
      }
      feedbacks++;
    });
    rightAt[q.correct]++;
    questions++;
  }
  for (const theme of visuals.themes) {
    for (const lang of ['en', 'es']) {
      for (let step = 0; step < l.frames.length; step++) {
        const out = visuals.render(l.visual, step, {}, lang, theme);
        assert.ok(
          out.svg.includes('<svg') && out.svg.includes('<rect'),
          l.slug + ' has no diagram',
        );
        assert.ok(
          !out.svg.includes('undefined') && !out.svg.includes('NaN'),
          `${l.slug} invalid diagram (${theme}, ${lang})`,
        );
        // Each lesson draws its own model: every shape inside the 760 x 460 drawing, every object named once.
        assert.ok(lessons.filter((x) => x.visual === l.visual).length === 1, `${l.slug} shares its model`);
        for (const m of out.svg.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)"/g)) {
          const [x, y, w, h] = m.slice(1).map(Number);
          assert.ok(x >= 0 && y >= 0 && x + w <= 760 && y + h <= 460, `${l.slug} scene ${step + 1}: a shape leaves the drawing at ${x},${y}`);
        }
        for (const m of out.svg.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"/g))
          assert.ok(+m[1] >= 0 && +m[1] <= 760 && +m[2] >= 0 && +m[2] <= 460, `${l.slug} scene ${step + 1}: a text leaves the drawing at ${m[1]},${m[2]}`);
        const ids = [...out.svg.matchAll(/data-node="([^"]+)"/g)].map((m) => m[1]);
        assert.equal(new Set(ids).size, ids.length, `${l.slug} scene ${step + 1}: an object is named twice`);
      }
    }
  }
  const page = fs.readFileSync(path.join(root, 'lessons', l.slug + '.html'), 'utf8');
  assert.ok(page.includes('data-lesson="' + l.id + '"'), l.slug + ' incorrect page index');
}

// The story of every scene, told in beats: two to five, each with its text in both languages and
// something that moves or shows in the model, and every place it names an object of the model of
// that scene or a point of its drawing.
let storied = 0;
for (const l of lessons)
  l.frames.forEach((f, step) => {
    if (!f.beats) return;
    storied++;
    const scene = `${l.slug} scene ${step + 1}`;
    assert.ok(f.beats.length >= 2 && f.beats.length <= 5, `${scene}: two to five beats`);
    const svg = visuals.render(l.visual, step, {}, 'en', 'light').svg;
    const nodes = new Set([...svg.matchAll(/data-node="([^"]+)"/g)].map((m) => m[1]));
    const place = (p, what) =>
      assert.ok(
        Array.isArray(p) ? p.length === 2 && p[0] >= 0 && p[0] <= 760 && p[1] >= 0 && p[1] <= 460 : nodes.has(p),
        `${scene}: ${what} ${JSON.stringify(p)} is not in its model`,
      );
    const label = (v, where) => {
      if (v && typeof v === 'object') bilingual(v, where);
    };
    f.beats.forEach((b, k) => {
      const where = `${scene} beat ${k + 1}`;
      bilingual({ en: b.en, es: b.es }, where);
      assert.ok(b.go || (b.add && b.add.length) || (b.mark && b.mark.length) || b.at !== undefined, `${where}: nothing moves or shows in the model`);
      if (b.go) assert.ok(b.go.length >= 3, `${where}: a token is [label, from, to, color]`);
      assert.ok(!b.also || b.go, `${where}: also adds tokens to a first one, go`);
      for (const token of [b.go, ...(b.also || [])].filter(Boolean)) {
        label(token[0], where + ' token');
        place(token[1], 'token from');
        place(token[2], 'token to');
        assert.ok(token.length < 5 || (Number.isInteger(token[4]) && token[4] >= 0 && token[4] <= 4), `${where}: the turn of a token`);
      }
      (b.look || []).forEach((id) => place(id, 'pointer'));
      if (b.at !== undefined) place(b.at, 'bubble');
      (b.mark || []).forEach((id) => place(id, 'mark'));
      [...(b.add || []), ...(b.show || [])].forEach((d) => {
        assert.ok(visuals.DRAWINGS.includes(d[0]), `${where}: unknown drawing ${d[0]}`);
        d.forEach((x) => label(x, where + ' drawing'));
      });
    });
    for (const theme of visuals.themes)
      for (const lang of ['en', 'es'])
        assert.ok(!/undefined|NaN/.test(JSON.stringify(visuals.beats(f.beats, lang, theme))), `${scene} (${lang}, ${theme})`);
  });
assert.strictEqual(storied, lessons.reduce((n, l) => n + l.frames.length, 0), 'every scene tells its story in beats');

const unitStarts = [
  'before-you-start', 'start', 'keys-order', 'rebalances', 'retention',
  'schemas', 'streams', 'security', 'capstone',
];
units.forEach((_, unit) => {
  const members = lessons.filter((l) => l.unit === unit);
  assert.equal(members.length, [1, 4, 6, 4, 5, 4, 4, 6, 2][unit]);
  assert.equal(members[0].slug, unitStarts[unit]);
});
assert.equal(lessons[0].slug, 'before-you-start');
assert.equal(lessons[0].source, 'docker');
assert.equal(lessons[0].lab.length, 5);
// Lesson N uses lab N: it prepares labN, every numbered lab command it gives carries N, and every
// topic named labN in its commands is one of its own.
const unnumbered = new Set(['help', 'cluster', 'read-topic', 'describe-group', 'delivery', 'tickets', 'schema', 'connect-status', 'outbox', 'acl']);
for (const l of lessons) {
  const commands = l.lab.map((s) => s.command).join('\n');
  assert.ok(commands.includes('docker compose run --rm lab prepare ' + l.id + '\n') || commands.endsWith('docker compose run --rm lab prepare ' + l.id), `lesson ${l.id} does not prepare lab${l.id}`);
  for (const [, cmd, n] of commands.matchAll(/docker compose run --rm lab ([\w-]+) (\d+)/g))
    if (!unnumbered.has(cmd)) assert.equal(Number(n), l.id, `lesson ${l.id} runs ${cmd} ${n}`);
  for (const [, n] of commands.matchAll(/\blab(\d+)\b/g)) assert.equal(Number(n), l.id, `lesson ${l.id} names lab${n}`);
}
assert.equal(lessons[1].slug, 'start');
assert.equal(lessons[30].slug, 'admin-console');
assert.equal(lessons[35].slug, 'spring-java');
assert.equal(frames, 127);
// The scene of the five orders can be told with each grace period of its control.
for (const grace of [0, 5, 25])
  for (const lang of ['en', 'es']) {
    const out = visuals.render('windows-grace', 2, { grace }, lang, 'light');
    assert.ok(!/undefined|NaN/.test(out.svg + JSON.stringify(visuals.beats(course.five.story(grace), lang, 'light'))), 'the five orders with grace ' + grace);
    assert.equal(!!out.story, grace !== 5);
  }
assert.deepEqual([0, 5, 25].map((g) => course.five.walk(g)[4].counts.join()), ['1,1,0,1', '2,1,0,1', '3,1,0,1']);
assert.equal(questions, lessons.length * 3);
// Across the course, the right option is in each position about as often, and it is the longest
// option in at most half of the questions.
for (const n of rightAt) assert.ok(n >= questions / 4, `the right option is in one position too rarely: ${rightAt.join('/')}`);
for (const lang of ['en', 'es']) assert.ok(rightIsLongest[lang] <= questions / 2, `the right option is the longest in ${rightIsLongest[lang]} questions (${lang})`);
// The frequently asked questions: bilingual, pointing only to lessons that exist, by slug, never by
// a number written in the text.
assert.ok(course.faq?.length > 0, 'curriculum.js has no frequently asked questions');
for (const f of course.faq) {
  bilingual(f.question, 'faq question');
  bilingual(f.answer, 'faq answer');
  for (const slug of f.see || []) assert.ok(lessons.some((l) => l.slug === slug), 'a frequently asked question points to an unknown lesson: ' + slug);
  assert.ok(!/\b(lesson|lección) \d/.test(f.answer.en + ' ' + f.answer.es), 'a frequently asked question names a lesson by number');
}
assert.equal(steps, 178);
for (const lang of ['en', 'es']) {
  const notes = fs.readFileSync(path.join(root, 'downloads/course-notes-' + lang + '.txt'), 'utf8');
  for (const l of lessons)
    assert.ok(notes.includes(String(l.id).padStart(2, '0') + '. ' + l.title[lang]));
}
// A command that runs a topology shows the method that builds it, before the one that starts it.
{
  const box = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/code.js'), 'utf8'), box);
  for (const [command, word] of [['joins', '.aggregate('], ['tasks', '.reduce(']])
    assert.ok(box.window.KAFKA_CODE[box.window.KAFKA_CODE['lab:' + command].first]?.text.includes(word), `the code of ${command} shows its topology`);
}
// What a piece of a drawing says when it is selected is more than its own label.
for (const l of lessons)
  l.frames.forEach((f, i) => {
    for (const lang of ['en', 'es']) {
      const v = visuals.render(l.visual, i, {}, lang, 'light');
      for (const [, label, id] of v.svg.matchAll(/aria-label="([^"]*)" data-node="([^"]*)"/g)) assert.notEqual(v.details[id], label, `${l.slug}, scene ${i + 1}: the detail of ${id} only repeats its label (${lang})`);
    }
  });
// The scripts of lesson 31: what each one is for, an example that runs it, and its text.
for (const [id, x] of Object.entries(ctx.window.KAFKA_SCRIPTS)) {
  for (const key of ['use', 'about', 'how']) bilingual(x[key], 'script ' + id + ' ' + key);
  assert.ok(x.example.includes(x.name) && x.text.includes('org.apache.kafka.tools.' + x.cls + ' "$@"') && (x.admin?.length || x.client), 'script ' + id + ' is incomplete');
}
// The glossary: every term names the lesson that teaches it, by slug. The engine of the big picture
// checks the rest of each entry further down, with the picture that uses it.
const glossary = ctx.window.KAFKA_GLOSSARY;
for (const g of glossary)
  assert.ok(g.lessons?.length && g.lessons.every((s) => lessons.some((l) => l.slug === s)), `glossary ${g.id}: unknown lesson`);
// Every term says where the big pictures draw it, or is one of the few that none of them draws.
const NOT_DRAWN = ['jmx', 'deployment-pipeline', 'schema-registry', 'subject', 'backward-compatibility', 'forward-compatibility', 'full-compatibility', 'transitive-compatibility'];
// Every term relates to at least two others, and the card of each one says how: the relations are written once,
// in the glossary, and a pair that is there twice stops it from loading.
for (const g of glossary) assert.ok(Object.values(g.rel || {}).flat().length >= 2, `glossary ${g.id}: it relates to fewer than two terms`);
// Each function of Kafka Streams has its example, and the code of the card is the one that scripts/glossary-examples ran.
{
  const marks = [...fs.readFileSync(path.join(root, 'scripts', 'glossary-examples', 'GlossaryExamples.java'), 'utf8').matchAll(/^ *\/\/ \[(\S+)\n([\s\S]*?)\n *\/\/ \]$/gm)];
  const plain = (s) => s.split('\n').map((l) => l.trim()).join('\n');
  for (const [, id, code] of marks) {
    const g = glossary.find((x) => x.id === id);
    assert.ok(g?.example, `glossary ${id}: no example in assets/glossary-code.js`);
    assert.equal(plain(g.example.code), plain(code), `glossary ${id}: the example is not the one of GlossaryExamples.java: run it again`);
    assert.ok(g.example.code.split('\n').every((l) => l.length <= 46), `glossary ${id}: a line of its example is longer than the card`);
  }
  for (const g of glossary) assert.ok(!(/^fn-/.test(g.id) || ['join', 'reduce', 'aggregate'].includes(g.id)) || g.example, `glossary ${g.id}: a function with no example of use`);
}
// The link from a lesson and its lab to their journeys, and the commands that the journeys name, which some lab has.
assert.equal(fs.readFileSync(path.join(root, 'assets', 'journeys.js'), 'utf8'), journeysFile(root), 'assets/journeys.js is not the one of the journeys: run npm run build');
assert.deepEqual([...glossary.filter((g) => !g.at).map((g) => g.id)].sort(), [...NOT_DRAWN].sort(), 'the terms that no big picture draws');
// The takeaway of a lesson is short, says more than one of its rules, and has words of the glossary to follow.
for (const l of lessons)
  for (const lang of ['en', 'es']) {
    const words = l.takeaway[lang].split(/\s+/).length, low = l.takeaway[lang].toLowerCase();
    assert.ok(words >= 20 && words <= 60, `${l.slug} takeaway ${lang}: ${words} words`);
    assert.ok(glossary.some((g) => (g.match?.[lang] || []).some((w) => new RegExp(`(^|[^\\p{L}])${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}])`, 'u').test(low))), `${l.slug} takeaway ${lang}: no word of the glossary`);
  }

// The tips: every question of a checkpoint has its animation, and every animation is used. A tip has
// two steps or more, leaves something for the answer and never says the right option as it is written.
const tipCtx = { window: {}, document: {} };
for (const name of ['tips', 'tips-data']) vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), tipCtx, { filename: name + '.js' });
const { KAFKA_TIPS: TIPS, KAFKA_TIP_OF: TIP_OF } = tipCtx.window;
assert.equal(Object.keys(TIP_OF).join(), lessons.map((l) => l.slug).join(), 'KAFKA_TIP_OF names the lessons, in their order');
const tipsUsed = new Set(Object.values(TIP_OF).flat());
for (const id of Object.keys(TIPS)) assert.ok(tipsUsed.has(id), 'tip ' + id + ': no question uses it');
for (const [id, [cut, ...steps]] of Object.entries(TIPS)) {
  assert.ok(cut >= 2 && cut < steps.length, 'tip ' + id + ': ' + cut + ' of ' + steps.length + ' steps');
  steps.forEach(([es, en, changes], i) => {
    const where = 'tip ' + id + ', step ' + (i + 1);
    bilingual({ en, es }, where);
    assert.ok(!/[áéíóúñ¿¡]/i.test(en), where + ': Spanish letters in English');
    for (const p of Object.values(changes)) for (const v of p ? [p.name, p.sub] : []) if (Array.isArray(v)) assert.ok(v.length === 2 && v[0] && v[1] && !/[áéíóúñ¿¡]/i.test(v[1]), where + ': a piece without its two languages');
  });
}
for (const l of lessons) {
  assert.equal(TIP_OF[l.slug].length, l.quiz.length, l.slug + ': one tip per question');
  l.quiz.forEach((q, i) => {
    const tip = TIPS[TIP_OF[l.slug][i]];
    assert.ok(tip, l.slug + ': the tip ' + TIP_OF[l.slug][i] + ' does not exist');
    for (const [k, lang] of [[1, 'en'], [0, 'es']]) {
      const said = tip.slice(1, 1 + tip[0]).map((s) => s[k]).join(' ').toLowerCase(), right = q.options[q.correct][lang].toLowerCase();
      assert.ok(right.length < 7 || !said.includes(right), l.slug + ', question ' + (i + 1) + ': the tip says the answer');
    }
  });
}
assert.ok(fs.readFileSync(path.join(root, 'lessons', lessons[0].slug + '.html'), 'utf8').includes('assets/tips-data.js'), 'lesson pages load the tips');

// The sample data: every step that runs a seed command says what it writes, on words of its own text.
let seeds = 0, proofs = 0;
for (const l of lessons)
  l.lab.forEach((s, i) => {
    const where = l.slug + ' step ' + (i + 1);
    if (/\blab \S*seed\b/.test(s.command)) assert.ok(s.seed, where + ': it does not say what its seed command writes');
    if (s.seed) {
      seeds++;
      bilingual(s.seed.words, where + ' seed words');
      bilingual(s.seed.note, where + ' seed note');
      for (const lang of ['en', 'es']) assert.ok(s.text[lang].includes(s.seed.words[lang]), where + ': the text does not have the words "' + s.seed.words[lang] + '"');
    }
    // The evidence: a command that only reads, on the file it names, of a topic of this lesson.
    if (s.evidence) {
      proofs++;
      const { service, file, command, look } = s.evidence;
      bilingual(look, where + ' evidence');
      assert.ok(command.startsWith('docker compose exec ' + service + ' '), where + ': the evidence runs in another container');
      assert.ok(/kafka-dump-log\.sh|\bls /.test(command) && !/[$`>]/.test(command), where + ': the evidence command only reads, and runs the same in every shell');
      assert.ok(file.startsWith('/var/lib/kafka/data/'), where + ': the evidence is not in the data folder');
      if (command.includes('dump-log')) assert.ok(command.includes(file), where + ': the command reads another file');
      const n = /\blab(\d+)/.exec(command)?.[1];
      assert.ok(!n || +n === l.id, where + ': the evidence is of another lesson');
    }
  });

// Kafka Java Utils.murmur2, positive form.
const murmur = visuals.murmur2;
assert.equal(murmur(''), 275646681);
assert.equal(murmur('hello'), 2132663229);

// The "What Kafka is" page: every string bilingual and without dashes, sources with URLs, and
// the log model it embeds renders in every skin.
const about = ctx.window.KAFKA_ABOUT;
function walkAbout(node, where) {
  if (node && typeof node === 'object' && 'en' in node && 'es' in node) {
    bilingual(node, where);
    return;
  }
  if (Array.isArray(node)) node.forEach((x, i) => walkAbout(x, where + '[' + i + ']'));
  else if (node && typeof node === 'object')
    for (const [k, v] of Object.entries(node)) walkAbout(v, where + '.' + k);
}
walkAbout(about, 'about');
assert.equal(about.origin.timeline.length, 6);
assert.equal(about.misfits.headers.length, 3);
assert.ok(about.spaces.headers.length === 3 && about.spaces.rows.every((r) => r.length === 3) && about.spaces.life.ticks.length === 7 && about.spaces.life.kafka.reads.length === 4 && about.spaces.life.database.states.length === 3, 'about: the drawings of the three tools');
assert.equal(Object.keys(about.spaces.map).sort().join(), 'all,database,databaseQueue,kafka,kafkaDatabase,kafkaQueue,none,queue', 'about: the areas of the three tools');
assert.ok(about.database.headers.length === 3 && about.database.rows.every((r) => r.length === 3), 'about: a table has three columns');
for (const theme of visuals.themes) for (const lang of ['en', 'es']) for (const step of [0, 1]) assert.ok(!/undefined|NaN/.test(visuals.render('why-kafka', step, {}, lang, theme).svg));
for (const [name, url] of about.sources.items) assert.ok(name && /^https:\/\//.test(url), 'about source ' + name);
for (const theme of visuals.themes)
  for (const lang of ['en', 'es']) assert.ok(visuals.render('event-log', 0, {}, lang, theme).svg.includes('<svg'));
const aboutPage = fs.readFileSync(path.join(root, 'what-kafka-is.html'), 'utf8');
assert.ok(aboutPage.includes('data-page="about"') && aboutPage.includes('assets/about.js'));

// The "What Kafka Streams is" page: the same rules, its two drawings in every skin, its lessons those of
// its unit, and the way to it: from the lesson before the unit and from each one of the unit.
const streamsPage = ctx.window.KAFKA_ABOUT_STREAMS;
walkAbout(streamsPage, 'about streams');
for (const [name, url] of streamsPage.sources.items) assert.ok(name && /^https:\/\//.test(url), 'about streams source ' + name);
for (const part of [streamsPage.compare, streamsPage.duality, streamsPage.known, streamsPage.database, streamsPage.misfits]) assert.ok(part.headers.length === 3 && part.rows.every((r) => r.length === 3), 'about streams: a table has three columns');
for (const theme of visuals.themes)
  for (const lang of ['en', 'es']) for (const step of [0, 1]) assert.ok(visuals.render('streams-about', step, {}, lang, theme).svg.includes('<svg'));
const streamsUnit = lessons.filter((l) => l.unit === lessons.find((x) => x.slug === 'streams').unit);
assert.equal(streamsPage.path.lessons.map(([slug]) => slug).join(), streamsUnit.map((l) => l.slug).join(), 'about streams: the lessons of its unit');
assert.equal(lessons.filter((l) => l.primer).map((l) => l.slug).join(), streamsUnit.map((l) => l.slug).join(), 'the lessons of Kafka Streams lead to its page');
const beforeStreams = lessons[streamsUnit[0].id - 1];
bilingual(beforeStreams.bridge, beforeStreams.slug + ' bridge');
assert.ok(fs.readFileSync(path.join(root, 'what-kafka-streams-is.html'), 'utf8').includes('assets/about-streams.js'));

// The page of the videos: its texts, the lessons it names and, for each video, the four files. Cloudflare serves
// no file over 25 MiB. The subtitles say the same in both languages: they go in order, and end with the video.
const videos = ctx.window.KAFKA_VIDEOS;
walkAbout(videos, 'videos');
assert.equal(new Set(videos.items.map((v) => v.slug)).size, 12, 'videos: twelve of them');
assert.ok(fs.readFileSync(path.join(root, 'videos.html'), 'utf8').includes('assets/videos.js'));
for (const v of videos.items) {
  for (const slug of v.see) assert.ok(lessons.some((l) => l.slug === slug), v.slug + ': no lesson ' + slug);
  const file = (ext) => path.join(root, 'videos', v.slug + '.' + ext);
  const size = fs.statSync(file('mp4')).size;
  assert.ok(size > 1e6 && size < 25 * 1024 * 1024, v.slug + ': the size of the video');
  assert.ok(fs.statSync(file('jpg')).size > 5000, v.slug + ': its picture');
  for (const lang of ['en', 'es']) {
    const text = fs.readFileSync(file(lang + '.vtt'), 'utf8');
    assert.ok(text.startsWith('WEBVTT\n') && !DASHES.test(text), `${v.slug}: the subtitles in ${lang}`);
    const at = [...text.matchAll(/^(\d\d):(\d\d):(\d\d\.\d{3}) --> (\d\d):(\d\d):(\d\d\.\d{3})$/gm)].map((m) => [m[1] * 3600 + m[2] * 60 + +m[3], m[4] * 3600 + m[5] * 60 + +m[6]]);
    assert.ok(at.length > 30 && at.every(([a, b], i) => a < b && (!i || a >= at[i - 1][1] - 0.001)), `${v.slug}: the subtitles in ${lang} go in order`);
    assert.ok(at.at(-1)[1] < v.seconds + 1 && at.at(-1)[1] > v.seconds - 8, `${v.slug}: the subtitles in ${lang} end with the video`);
  }
}

// Every local reference in the generated pages points to a real file.
for (const filename of ['index.html', 'what-kafka-is.html', 'what-kafka-streams-is.html', 'videos.html', ...lessons.map((l) => 'lessons/' + l.slug + '.html')]) {
  const text = fs.readFileSync(path.join(root, filename), 'utf8');
  for (const [, url] of text.matchAll(/(?:src|href)="([^"?#]+)[^"]*"/g)) {
    if (url.startsWith('http') || url.startsWith('#')) continue;
    assert.ok(
      fs.existsSync(path.resolve(root, path.dirname(filename), url)),
      `${filename}: broken local reference ${url}`,
    );
  }
}
assert.ok(fs.statSync(path.join(root, 'downloads/kafka-labs.zip')).size > 1000);

// The Java dispatcher knows every command the lessons use.
const java = fs.readFileSync(path.join(root, 'labs/src/main/java/course/Lab.java'), 'utf8');
for (const command of supported) {
  assert.ok(java.includes(`case "${command}"`), 'Java command missing ' + command);
}

// Two versions, declared in curriculum.js and repeated only where a tool requires it: the course
// version, and the kit version, which rises only when something under labs/ changes. A course
// release that leaves the kit alone keeps its image tags, so what was run on a kit stays true.
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
assert.ok(
  pkg.version === course.version,
  'package.json version disagrees with curriculum.js',
);
assert.match(course.kit ?? '', /^\d+\.\d+\.\d+$/, 'curriculum.js does not declare the kit version');
const compose = fs.readFileSync(path.join(root, 'labs/compose.yaml'), 'utf8');
assert.ok(
  compose.includes(`image: apache/kafka:${course.kafka}`),
  'compose.yaml Kafka image disagrees with curriculum.js',
);
assert.ok(
  compose.includes(`kafka-course-lab:${course.kit}`),
  'compose.yaml lab image tag disagrees with the kit version in curriculum.js',
);

assert.ok(
  compose.includes('image: kafka-course-spring:' + course.kit),
  'compose.yaml Spring image tag disagrees with the kit version in curriculum.js',
);
// The kit names its version where a person reads it, and the lessons print its image tags.
for (const [file, needles] of [
  ['labs/README.md', [`Course kit ${course.kit}.`, `Kit del curso ${course.kit}.`]],
  ['labs/spring/README.md', [`Course kit ${course.kit}; image \`kafka-course-spring:${course.kit}\`.`, `Kit del curso ${course.kit}; imagen \`kafka-course-spring:${course.kit}\`.`]],
]) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  for (const needle of needles) assert.ok(text.includes(needle), `${file} does not say: ${needle}`);
}
const printedTags = JSON.stringify(lessons).match(/kafka-course-(?:lab|spring):\d+\.\d+\.\d+/g) ?? [];
assert.ok(printedTags.length > 0 && printedTags.every((tag) => tag.endsWith(':' + course.kit)), 'a lesson prints an image tag that is not the kit version');
for (const filename of ['labs/pom.xml', 'labs/spring/pom.xml']) {
  const pom = fs.readFileSync(path.join(root, filename), 'utf8');
  const project = pom.replace(/<parent>[\s\S]*?<\/parent>/, '');
  assert.equal(project.match(/<version>([^<]+)<\/version>/)?.[1], course.kit, filename);
}
const labPom = fs.readFileSync(path.join(root, 'labs/pom.xml'), 'utf8');
for (const artifact of ['kafka-clients', 'kafka-streams'])
  assert.ok(
    labPom.includes('<artifactId>' + artifact + '</artifactId><version>' + course.kafka + '</version>'),
    artifact + ' version disagrees with curriculum.js',
  );

// The no-dash rule also covers the interface strings, the reference data and the big picture.
for (const name of ['app.js', 'models.js', 'visuals.js', 'scene-focus.js', 'reference.js', 'figures.js', 'commands.js', 'scripts.js', 'glossary-code.js', 'glossary.js', 'lupas.js', 'theme.js', 'about.js', 'about-streams.js', 'videos.js', 'forum.js', 'tips.js', 'tips-data.js', 'big-picture-data.js', 'streams-code.js', 'streams-picture-data.js', 'patterns-data.js', 'big-picture.js']) {
  const text = fs.readFileSync(path.join(root, 'assets', name), 'utf8');
  assert.ok(!DASHES.test(text), name + ' contains an en or em dash');
}

// The posters: the two PDFs are the ones that scripts/posters.mjs writes as it is now, with their thirty
// pages, and the course links them.
const posterMark = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, 'scripts/posters.mjs'), 'utf8').replace(/\r/g, '')).digest('hex').slice(0, 12);
for (const lang of ['en', 'es']) {
  const pdf = fs.readFileSync(path.join(root, 'posters', `kafka-posters-${lang}.pdf`), 'latin1');
  assert.ok(pdf.startsWith('%PDF-') && (pdf.match(/\/Type \/Page\b(?!s)/g) || []).length === 30, 'posters ' + lang + ': not a PDF of thirty pages');
  assert.ok(pdf.includes(posterMark), 'posters ' + lang + ': scripts/posters.mjs changed after the PDF; run node scripts/posters.mjs');
}
assert.ok(fs.readFileSync(path.join(root, 'assets/app.js'), 'utf8').includes('posters/kafka-posters-${l}.pdf'), 'the course links the posters');

// The discussion of each lesson: configuration present, pages load it, the CSP allows giscus.
const forum = ctx.window.KAFKA_FORUM;
assert.ok(forum && forum.repo && forum.category && forum.term === 'kafka-from-scratch', 'forum configuration');
if (forum.enabled) assert.ok(forum.repoId && forum.categoryId, 'forum ids missing while enabled');
assert.ok(fs.readFileSync(path.join(root, '_headers'), 'utf8').includes('https://giscus.app'), 'CSP allows giscus');
assert.ok(fs.readFileSync(path.join(root, 'lessons', lessons[0].slug + '.html'), 'utf8').includes('assets/forum.js'), 'lesson pages load forum.js');
// The live viewer: its page parses, its lesson table follows the curriculum, the Compose service
// publishes it only on 127.0.0.1 with the course image, and the Java dispatcher starts it.
const visorDir = path.join(root, 'labs/src/main/resources/visor');
const visorJs = fs.readFileSync(path.join(visorDir, 'visor.js'), 'utf8');
new vm.Script(visorJs, { filename: 'visor.js' });
for (const name of ['index.html', 'visor.css', 'visor.js', 'favicon.svg']) {
  const text = fs.readFileSync(path.join(visorDir, name), 'utf8');
  assert.ok(!DASHES.test(text), 'visor ' + name + ' contains an en or em dash');
}
// Titles changed in the lessons after this kit came out: its viewer still has the ones before, { id: { en, es } },
// until the next kit, which takes the new ones and empties this list.
const KIT_TITLES = {};
assert.ok(!Object.keys(KIT_TITLES).length || course.kit === '3.6.0', 'a new kit: put the new titles in visor.js and empty KIT_TITLES');
const visorTable = JSON.parse(visorJs.match(/const LESSONS = (\{.*?\});/)[1]);
const expectedTable = {};
for (const l of lessons)
  for (const s of l.lab) {
    const m = /lab prepare (\d+)/.exec(s.command || '');
    if (m) expectedTable[m[1]] = [String(l.id).padStart(2, '0'), (KIT_TITLES[l.id] || l.title).en, (KIT_TITLES[l.id] || l.title).es];
  }
assert.deepEqual(visorTable, expectedTable, 'visor.js LESSONS disagrees with the curriculum');
// The lessons its texts point to are named by slug in one table, never by number in a sentence.
const visorRefs = JSON.parse(visorJs.match(/const REFS = (\{.*?\});/)[1]);
for (const [slug, id] of Object.entries(visorRefs)) {
  const l = lessons.find((x) => x.slug === slug);
  assert.ok(l && String(l.id).padStart(2, '0') === id, 'visor.js REFS disagrees with the curriculum on ' + slug);
}
assert.ok(!/(?:lesson|lección) \d\d/.test(visorJs.replace(/const LESSONS = .*/, '')), 'visor.js names a lesson by number in a sentence');
// The lab of a lesson links to the viewer on its own topic, and the viewer opens on the topic of its address.
const appJs = fs.readFileSync(path.join(root, 'assets/app.js'), 'utf8');
assert.ok(appJs.includes('href="http://localhost:18090/?topic=${topic}&amp;lang=${lang}"'), 'the lab links to the viewer on the topic of the lesson');
assert.ok(visorJs.includes("query.get('topic')"), 'the viewer opens on the topic of its address');
assert.ok(/\n  visor:\n[\s\S]*?ports: \["127\.0\.0\.1:18090:18090"\]/.test(compose), 'compose.yaml visor service');
assert.ok(/\n  visor:\n[\s\S]*?image: kafka-course-lab:/.test(compose) && !compose.match(/kafka-course-lab:[\d.]+/g).some((x) => x !== 'kafka-course-lab:' + course.kit), 'visor image tag disagrees with the kit version in curriculum.js');
assert.ok(java.includes('case "visor" -> Visor.run();'), 'Java dispatcher starts the viewer');
assert.ok(lessons[1].lab.some((s) => s.command === 'docker compose up -d visor'), 'lesson 01 opens the viewer');
// The console lesson: Kafbat UI pinned by digest, read-only, published only on 127.0.0.1, started
// by lesson 30 and stopped by it.
const kafbat = /\n  kafbat:\n([\s\S]*?)(?:\n  [a-z]|\n[a-z]|$)/.exec(compose)?.[1] || '';
assert.ok(/image: ghcr\.io\/kafbat\/kafka-ui:v[\d.]+@sha256:[0-9a-f]{64}/.test(kafbat), 'kafbat image pinned by digest');
assert.ok(/KAFKA_CLUSTERS_0_READONLY: "true"/.test(kafbat), 'kafbat is read-only');
assert.ok(kafbat.includes('ports: ["127.0.0.1:18081:8080"]'), 'kafbat published on 127.0.0.1:18081');
assert.ok(lessons[30].lab.some((s) => s.command === 'docker compose up -d kafbat'), 'lesson 30 starts the console');
assert.ok(lessons[30].lab.some((s) => s.command.includes('docker compose stop kafbat')), 'lesson 30 stops the console');

// The case of lesson 34: the kitchen runs from its source, mounted read-only and with no port
// published. The kit carries one kitchen, the one that fails, and no fix.
const kitchen = /\n  kitchen:\n([\s\S]*?)(?:\n  [a-z#]|\n[a-z]|$)/.exec(compose)?.[1] || '';
assert.ok(kitchen.includes('profiles: [case]') && kitchen.includes(':/case:ro') && !kitchen.includes('ports:'), 'compose.yaml kitchen service');
assert.ok(lessons[34].lab.some((s) => s.command === 'docker compose run --rm lab tickets verify'), 'lesson 34 checks the case');
const zip = fs.readFileSync(path.join(root, 'downloads/kafka-labs.zip'));
const zipNames = [];
for (let i = zip.readUInt32LE(zip.length - 6); zip.readUInt32LE(i) === 0x02014b50; i += 46 + zip.readUInt16LE(i + 28)) zipNames.push(zip.toString('utf8', i + 46, i + 46 + zip.readUInt16LE(i + 28)));
assert.equal(zipNames.filter((n) => /^labs\/case\/|KitchenApi/.test(n)).join(), 'labs/case/KitchenApi.java', 'the lab ZIP carries one kitchen');
const kitchenJava = fs.readFileSync(path.join(root, 'labs/case/KitchenApi.java'), 'utf8');
assert.ok(!/static final (?:Map|Set|ConcurrentHashMap)</.test(kitchenJava), 'labs/case/KitchenApi.java already remembers something: the kit carries the one that fails');
assert.ok(!DASHES.test(kitchenJava), 'KitchenApi.java contains an en or em dash');

// The big picture: the shared engine validates its data (ids, geometry, both languages, journeys
// that move only along lines), every lab command it shows is one the lessons give, and the
// partitions it names for its example keys are the standard partitioner's.
const bp = { window: {} };
for (const name of ['curriculum', 'figures', 'glossary-code', 'glossary', 'lupas', 'big-picture-data', 'big-picture']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), bp);
}
const picture = bp.window.BIG_PICTURE;
const BigPicture = bp.window.BigPicture;
const lessonCommands = new Set(lessons.flatMap((l) => l.lab.flatMap((s) => (s.command || '').split('\n').map((x) => x.trim()))));
const pictureErrors = [
  ...BigPicture.validate(picture, bp.window.KAFKA_COURSE, { icons: BigPicture.icons(), lab: (c) => lessonCommands.has(c) }),
];
assert.equal(pictureErrors.length, 0, pictureErrors.join('\n'));
assert.deepEqual(
  [murmur('order-42') % 3, murmur('order-1') % 3, murmur('order-2') % 3, murmur('order-1') % 4, murmur('order-2') % 4],
  [0, 1, 0, 2, 3],
  'the partitions named in the big picture',
);
// The records the orders topic draws: each in the partition the standard partitioner gives its key,
// numbered from 0 in its partition, with the slot of the next offset after the last one.
const drawn = picture.nodes.orders.lanes;
drawn.forEach((lane, p) => {
  lane.cells.forEach((c, k) => {
    assert.equal(murmur(c.text) % drawn.length, p, `the big picture draws ${c.text} in P${p}`);
    assert.equal(c.top, String(k), `the big picture numbers the records of P${p} out of order`);
  });
  assert.equal(lane.next.top, String(lane.cells.length), `the next offset of P${p} in the big picture`);
});
// Lessons are named by slug, so a renumbering of the course cannot leave a card pointing to the
// wrong lesson, and a stop that shows a command shows one that its own lesson gives.
(function slugs(node, where) {
  if (Array.isArray(node)) return node.forEach((x, i) => slugs(x, `${where}[${i}]`));
  if (!node || typeof node !== 'object') return;
  for (const [k, v] of Object.entries(node)) {
    if (k === 'lesson' || k === 'lessons') {
      for (const x of [].concat(v)) assert.equal(typeof x, 'string', `the big picture names a lesson by number at ${where}.${k}`);
    } else slugs(v, `${where}.${k}`);
  }
})(picture, 'picture');
const commandsOf = (slug) => new Set(lessons.find((l) => l.slug === slug).lab.flatMap((s) => (s.command || '').split('\n').map((x) => x.trim())));
for (const j of picture.journeys) {
  j.stops.forEach((s, i) => {
    if (s.lab) assert.ok(commandsOf(s.lesson).has(s.lab), `journey ${j.id} stop ${i + 1} shows a command of another lesson: ${s.lab}`);
  });
}
// The glossary in the picture: the stop that routes order-42 links the terms it uses, in both
// languages, and the figures of murmur2 and modulo show the numbers of the real partitioner.
const linked = new Set();
for (const lang of ['en', 'es'])
  for (const j of picture.journeys)
    for (const s of j.stops)
      for (const x of [s.text, s.detail]) if (x) for (const p of BigPicture.terms(picture, x[lang], lang)) if (typeof p !== 'string') linked.add(p[0]);
for (const lang of ['en', 'es']) {
  const named = BigPicture.terms(picture, picture.journeys[0].stops[2].text[lang], lang).filter((p) => typeof p !== 'string').map((p) => p[0]);
  for (const id of ['partitioner', 'murmur2', 'modulo', 'key', 'partition'])
    assert.ok(named.includes(id), `journey A stop 3 (${lang}) does not link ${id}`);
}
function murmur2Signed(str) {
  const b = new TextEncoder().encode(str), m = 0x5bd1e995;
  let h = (0x9747b28c ^ b.length) | 0, i = 0;
  for (; i + 4 <= b.length; i += 4) {
    let k = b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24);
    k = Math.imul(k, m);
    k ^= k >>> 24;
    h = Math.imul(h, m) ^ Math.imul(k, m);
  }
  const r = b.length - i;
  if (r === 3) h ^= b[i + 2] << 16;
  if (r >= 2) h ^= b[i + 1] << 8;
  if (r >= 1) h = Math.imul(h ^ b[i], m);
  h ^= h >>> 13;
  h = Math.imul(h, m);
  return (h ^ (h >>> 15)) | 0;
}
const figureOf = (id) => glossary.find((g) => g.id === id).figure.svg;
for (const key of ['order-42', 'order-2']) {
  const signed = murmur2Signed(key), positive = murmur(key);
  assert.equal(signed & 0x7fffffff, positive, `murmur2 of ${key}`);
  for (const lang of ['en', 'es'])
    for (const n of [signed, positive, positive % 3]) assert.ok(figureOf('murmur2')[lang].includes(`>${n}<`), `the murmur2 figure (${lang}) does not show ${n} for ${key}`);
}
assert.ok(glossary.find((g) => g.id === 'murmur2').more.en.includes(`order-42 gives ${murmur('order-42')}`), 'the murmur2 entry names the hash of order-42');
for (const key of ['order-1', 'order-2'])
  assert.ok(figureOf('modulo').en.includes(`${key}: ${murmur(key)} % 3 = ${murmur(key) % 3}, % 4 = ${murmur(key) % 4}`), `the modulo figure for ${key}`);
// The magnifiers: every one is opened by at least one stop of a journey.
const lupas = Object.entries(picture.lupas || {});
const opening = picture.journeys.flatMap((j) => j.stops.filter((s) => s.lupa));
for (const [id] of lupas) assert.ok(opening.some((s) => s.lupa[0] === id), `magnifier ${id}: no stop opens it`);
const pictureHtml = fs.readFileSync(path.join(root, 'big-picture.html'), 'utf8');
assert.ok(pictureHtml.includes('assets/big-picture.js') && pictureHtml.includes('<noscript>'), 'big-picture.html');
assert.ok(/big'}-picture\.html/.test(fs.readFileSync(path.join(root, 'assets/app.js'), 'utf8')), 'the home page links the big picture');

// The big picture of Kafka Streams: the same rules, and what it says of the kit and of the partitioner.
const sp = { window: {} };
for (const name of ['curriculum', 'figures', 'glossary-code', 'glossary', 'streams-code', 'streams-picture-data', 'big-picture']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), sp);
}
const streamsPicture = sp.window.BIG_PICTURE;
const streamsErrors = BigPicture.validate(streamsPicture, bp.window.KAFKA_COURSE, { icons: BigPicture.icons(), lab: (c) => lessonCommands.has(c) });
assert.equal(streamsErrors.length, 0, streamsErrors.join('\n'));
// Every record it draws, at rest and at each stop, is in the partition of its key.
const inPartition = (lanes, where) => lanes.forEach((cells, p) => cells.forEach((c) => {
  const key = /^([oc]\d+)/.exec(c.en || c)?.[1];
  if (key) assert.equal(murmur(key) % 3, p, `${where} draws ${key} in P${p}`);
}));
for (const id of ['orders', 'repart']) inPartition(streamsPicture.nodes[id].lanes.map((l) => l.cells.map((c) => c.text)), 'the Streams picture');
for (const j of streamsPicture.journeys) {
  for (const x of [j, ...j.stops]) for (const v of Object.values(x.state || {})) if (v.lanes) inPartition(v.lanes, 'journey ' + j.id + ' of the Streams picture');
  j.stops.forEach((s, i) => { if (s.lab) assert.ok(commandsOf(s.lesson).has(s.lab), `journey ${j.id} stop ${i + 1} of the Streams picture shows a command of another lesson: ${s.lab}`); });
}
// The code it shows is the code of the kit, line by line, and every lesson of the unit has its journey.
for (const [id, c] of Object.entries(streamsPicture.code)) {
  const kit = fs.readFileSync(path.join(root, 'labs/src/main/java/course', c.file), 'utf8').split('\n').slice(c.from - 1, c.to).map((l) => l.trim());
  assert.ok(kit.length <= 8, `the code ${id} of the Streams picture has more than one function: ${kit.length} lines`);
  assert.deepEqual(c.text.split('\n').map((l) => l.trim()), kit, `the code ${id} of the Streams picture is not the one of the kit: build again`);
}
for (const l of lessons.filter((x) => x.primer)) assert.ok(streamsPicture.journeys.some((j) => j.stops.some((s) => s.lesson === l.slug)), `no journey of the Streams picture explains ${l.slug}`);
// The patterns: each scene follows the rules of the big picture, has its card, and its first journey shows
// what goes wrong without the pattern before the one that shows how it works.
const pt = { window: {}, Object };
for (const name of ['curriculum', 'figures', 'glossary-code', 'glossary', 'patterns-data', 'big-picture']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), pt);
}
const patterns = pt.window.KAFKA_PATTERNS;
for (const id of patterns.ids) {
  const p = patterns.page(id), wrong = BigPicture.validate(p, bp.window.KAFKA_COURSE, { icons: BigPicture.icons(), lab: (c) => lessonCommands.has(c) });
  assert.equal(wrong.length, 0, `pattern ${id}: ${wrong.join('\n')}`);
  assert.ok(patterns.names[id], `pattern ${id} is not in the list`);
  assert.ok(p.card.lead.length === 2 && p.card.rows.length === 4 && p.card.lessons.length, `the card of the pattern ${id}`);
  assert.ok(p.journeys.length >= 2, `pattern ${id}: without it, and with it`);
  for (const j of p.journeys) for (const [i, s] of j.stops.entries()) if (s.lab) assert.ok(commandsOf(s.lesson).has(s.lab), `pattern ${id}, journey ${j.id} stop ${i + 1} shows a command of another lesson: ${s.lab}`);
}
assert.ok(fs.readFileSync(path.join(root, 'patterns.html'), 'utf8').includes('assets/patterns-data.js'), 'patterns.html');
const streamsHtml = fs.readFileSync(path.join(root, 'streams-picture.html'), 'utf8');
assert.ok(streamsHtml.includes('assets/streams-picture-data.js') && streamsHtml.includes('<noscript>'), 'streams-picture.html');

console.log(
  `PASS: ${lessons.length} pages, ${frames} bilingual scenes (${storied} told in beats), ${steps} bilingual lab steps (${comments} command lines with their comment, ${asked} questions with their answer, ${proofs} with their evidence on disk, ${seeds} with their sample data explained), ${questions} checkpoint questions (${feedbacks} wrong options explained), ${course.faq.length} frequently asked questions, the What Kafka is page, all diagram variants in ${visuals.themes.length} skins, local links, real Murmur2 vectors, lab command coverage, the live viewer, the console lesson, the big picture (${picture.journeys.length} journeys, ${picture.journeys.reduce((n, j) => n + j.stops.length, 0)} stops, ${drawn.reduce((n, l) => n + l.cells.length, 0)} records drawn where the partitioner puts them), the big picture of Kafka Streams (${streamsPicture.journeys.length} journeys, ${streamsPicture.journeys.reduce((n, j) => n + j.stops.length, 0)} stops, ${Object.keys(streamsPicture.code).length} functions with their code), the glossary (${glossary.length} terms, ${glossary.filter((g) => g.figure).length} with a figure, ${linked.size} named by the stops, ${glossary.filter((g) => g.at).length} lit in the scenes), the magnifiers (${lupas.length}, ${lupas.reduce((n, [, m]) => n + m.steps.length, 0)} steps, opened by ${opening.length} stops) and version consistency.`,
);

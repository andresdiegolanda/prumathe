/* Course checks. Run from anywhere: node scripts/check.mjs
   It fails when a text file is not UTF-8 without BOM and with LF, has an en or em dash, looks
   double encoded or says how the course was made; when the curriculum is not whole in both
   languages or names an objective the exam does not have; when an objective of the exam has no
   lesson or fewer than four bank questions planned; when a place that repeats a version
   disagrees with assets/curriculum.js; when a program or a question fragment has no record
   written with the pinned JDK for the text it has today (docs/TEACHING.md, "Fragments and
   records"); and when a written lesson is not whole: its three scenes with their beats, a model
   whose every beat names a step of its recording and objects that are in it, a lab whose commands
   name programs of the kit, and a checkpoint whose right answers agree with the records; and when
   a recording does not end as the record of its program says.
   It needs no Docker: scripts/verify.mjs is the one that runs the fragments. Run
   scripts/build.mjs first. Node.js only, no packages. */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (...p) => path.join(root, ...p);
const read = (f) => fs.readFileSync(rel(f), 'utf8');
const failures = [];
const fail = (where, what) => failures.push(`${where}: ${what}`);

// 1. The files of the course.
const SKIP = new Set(['dist', 'downloads', 'release', 'node_modules', '.qa', 'out']);
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(rel(dir), { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const f = dir ? `${dir}/${e.name}` : e.name;
    if (e.isDirectory()) walk(f);
    else files.push(f);
  }
})('');
const TEXT = /\.(md|mjs|js|css|html|yml|yaml|json|txt|svg|java|properties)$|(^|\/)(LICENSE|Dockerfile|\.gitignore|_headers)$/;
// Built from code points and from pieces, so that this file has none of what it looks for.
const chars = (...codes) => String.fromCharCode(...codes);
const DASHES = new RegExp(`[${chars(0x2013, 0x2014)}]`);
const DOUBLE_ENCODED = new RegExp(`${chars(0xc3)}[${chars(0x80)}-${chars(0xbf)}]|${chars(0xe2, 0x20ac)}`);
const MADE = [['Clau', 'de'], ['Chat', 'GPT'], ['Anthro', 'pic'], ['Open', 'AI'], ['Copi', 'lot'], ['kafka-from', '-scratch'], ['docker-kubernetes-from', '-scratch'], ['github-from', '-scratch'], ['llm-rag-mcp-from', '-scratch'], ['cloudflare-from', '-scratch'], ['entra-from', '-scratch'], ['lag', '-zero']].map((p) => p.join(''));
const MADE_RE = new RegExp(`(?<![\\w-])(${MADE.join('|')})(?![\\w-])`, 'i');
const decoder = new TextDecoder('utf-8', { fatal: true });
const text = new Map();
for (const f of files.filter((x) => TEXT.test(x))) {
  const bytes = fs.readFileSync(rel(f));
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) fail(f, 'starts with a BOM');
  let t;
  try {
    t = decoder.decode(bytes);
  } catch {
    fail(f, 'is not valid UTF-8');
    continue;
  }
  if (t.includes('\r')) fail(f, 'has CR line endings; files use LF');
  const lines = t.split('\n');
  const dash = lines.findIndex((l) => DASHES.test(l));
  if (dash >= 0) fail(`${f}:${dash + 1}`, 'has an en or em dash');
  if (DOUBLE_ENCODED.test(t)) fail(f, 'looks double encoded');
  const made = lines.findIndex((l) => MADE_RE.test(l));
  if (made >= 0) fail(`${f}:${made + 1}`, `names "${MADE_RE.exec(lines[made])[1]}"; the course does not say how it was made or name other courses`);
  text.set(f, t);
}

// 2. The exam and the curriculum.
const load = (f, key) => {
  const ctx = { window: {} };
  vm.runInNewContext(read(f), ctx);
  if (!ctx.window[key]) throw new Error(`${f} does not expose ${key}`);
  return ctx.window[key];
};
const exam = load('assets/exam.js', 'JAVA_EXAM');
const course = load('assets/curriculum.js', 'JAVA_COURSE');
const objectives = [...exam.topics.flatMap((t) => t.objectives), ...exam.expected];
const ids = new Set(objectives.map((o) => o.id));
if (ids.size !== objectives.length) fail('assets/exam.js', 'repeats an objective id');
if (!/^\d{4}-\d{2}-\d{2}$/.test(exam.read) || !/^https:\/\//.test(exam.source)) fail('assets/exam.js', 'needs the address of its source and the day it was read');
for (const o of objectives) if (!o.text) fail('assets/exam.js', `objective ${o.id} has no text`);

const both = (s) => s && typeof s.en === 'string' && s.en.trim() && typeof s.es === 'string' && s.es.trim();
course.units.forEach((u, i) => both(u) || fail('assets/curriculum.js', `unit ${i} needs its title in both languages`));
// The plan is every lesson: the written ones and the ones to come.
const all = [...course.lessons, ...course.planned];
const slugs = new Set();
const planned = new Map([...ids].map((id) => [id, 0]));
const covered = new Map([...ids].map((id) => [id, []]));
all.forEach((l, i) => {
  const where = `assets/curriculum.js lesson ${String(l.id).padStart(2, '0')}`;
  if (l.id !== i) fail(where, `is in place ${i}; the id is the number a reader sees`);
  if (!/^[a-z][a-z0-9-]*$/.test(l.slug) || slugs.has(l.slug)) fail(where, `needs a slug of its own, in lower case: "${l.slug}"`);
  slugs.add(l.slug);
  if (!course.units[l.unit]) fail(where, `is in unit ${l.unit}, which does not exist`);
  if (!both(l.title) || !both(l.intro)) fail(where, 'needs its title and its intro in both languages');
  if (!Number.isInteger(l.bank) || l.bank < 0) fail(where, 'needs the number of bank questions planned for it');
  for (const o of l.objectives) {
    if (!ids.has(o)) {
      fail(where, `names objective ${o}, which the exam does not have`);
      continue;
    }
    covered.get(o).push(l.id);
    planned.set(o, planned.get(o) + l.bank);
  }
});
course.units.forEach((u, i) => {
  const n = all.filter((l) => l.unit === i).length;
  if (n === 0) fail('assets/curriculum.js', `unit ${i} has no lessons`);
  if (n > 8) fail('assets/curriculum.js', `unit ${i} has ${n} lessons; the sidebar was measured for eight`);
});
// The coverage matrix: no objective of the exam without a lesson, and none with a thin bank.
const MIN_BANK = 4;
for (const id of ids) {
  if (covered.get(id).length === 0) fail('coverage', `objective ${id} has no lesson`);
  else if (planned.get(id) < MIN_BANK) fail('coverage', `objective ${id} has ${planned.get(id)} bank questions planned; the minimum is ${MIN_BANK}`);
}

// 3. The places that repeat a version, compared with the curriculum, which owns it.
const pkg = JSON.parse(read('package.json'));
if (pkg.version !== course.version) fail('package.json', `says ${pkg.version} and assets/curriculum.js says ${course.version}`);
const kitImage = `java-certification-lab:${course.kit}`;
if (!read('labs/compose.yaml').includes(`image: ${kitImage}`)) fail('labs/compose.yaml', `does not use the image ${kitImage}`);
if (!read('labs/Dockerfile').split('\n').includes(`FROM ${course.image}`)) fail('labs/Dockerfile', `does not start from ${course.image}`);
if (!course.image.includes(course.jdk.replace('+', '_').replace(/-LTS$/, ''))) fail('assets/curriculum.js', `pins the image ${course.image} and says its JDK is ${course.jdk}`);
for (const f of ['README.md', 'labs/README.md']) {
  if (!text.get(f)?.includes(course.jdk.replace(/\+.*$/, ''))) fail(f, `does not name the JDK of the course, ${course.jdk}`);
  if (!text.get(f)?.includes(course.kit)) fail(f, `does not name the version of the kit, ${course.kit}`);
}

// 4. Fragments and records. Every .java of a lab or of a question has a line in the record of
//    its folder, written with the pinned JDK for the text the file has today.
const RECORD = 'expected.json';
const KINDS = new Set(['prints', 'throws', 'compile-error', 'exit']);
const sha = (t) => crypto.createHash('sha256').update(t.replace(/\r\n/g, '\n'), 'utf8').digest('hex');
const folders = new Map();
for (const f of files) {
  if (!/^(labs\/lessons|fragments|models)\/.*\.java$/.test(f)) continue;
  const dir = path.posix.dirname(f);
  folders.set(dir, [...(folders.get(dir) ?? []), path.posix.basename(f)]);
}
let fragments = 0;
const results = new Map();
for (const [dir, sources] of folders) {
  const where = `${dir}/${RECORD}`;
  if (!fs.existsSync(rel(where))) {
    fail(dir, `has programs and no ${RECORD}; run node scripts/verify.mjs`);
    continue;
  }
  let record;
  try {
    record = JSON.parse(read(where));
  } catch (e) {
    fail(where, `is not JSON: ${e.message}`);
    continue;
  }
  if (record.jdk !== course.jdk) fail(where, `was written with JDK ${record.jdk}; the course pins ${course.jdk}`);
  const lines = new Map(record.fragments.map((x) => [x.file, x]));
  for (const name of sources) {
    fragments++;
    const line = lines.get(name);
    lines.delete(name);
    if (!line) fail(`${dir}/${name}`, 'has no line in the record of its folder');
    else if (line.sha256 !== sha(read(`${dir}/${name}`))) fail(`${dir}/${name}`, 'changed after its record was written; run node scripts/verify.mjs');
    else if (!KINDS.has(line.kind)) fail(`${dir}/${name}`, `${line.kind === 'timeout' ? 'does not end' : 'has no main method'}; a fragment prints, throws or does not compile`);
    if (line) results.set(`${dir}/${name}`.replace(/^fragments\//, '').replace(/\.java$/, ''), line);
    // A lab program is launched as a source file, and that runs the first class of the file.
    if (dir.startsWith('labs/lessons/')) {
      const first = /^(?:public\s+)?(?:final\s+|abstract\s+)?(?:class|record|enum|interface)\s+(\w+)/m.exec(read(`${dir}/${name}`));
      if (!first || first[1] + '.java' !== name) fail(`${dir}/${name}`, 'has to declare first the class it is named after: java File.java runs the first class of the file');
    }
  }
  for (const name of lines.keys()) fail(where, `has a line for ${name}, which is not in the folder`);
}
// The lesson id is the number of its lab: labs/lessons/NN belongs to a lesson that exists.
for (const dir of folders.keys()) {
  const m = /^labs\/lessons\/(\d\d)$/.exec(dir);
  if (dir.startsWith('labs/lessons/') && (!m || !all[Number(m[1])])) fail(dir, 'is not named after a lesson of the curriculum');
}

// 5. The written lessons. Each one is whole, and what it says agrees with what was run.
const world = { window: {} };
for (const f of ['assets/figures.js', 'assets/glossary.js', 'assets/reference.js', 'assets/memory.js', 'assets/models.js', ...files.filter((x) => /^assets\/traces\/.*\.js$/.test(x)).sort()]) vm.runInNewContext(read(f), world);
const { JAVA_MODELS: models, JAVA_REFERENCE: refs, JAVA_GLOSSARY: glossary, JavaMemory: memory } = world.window;
const traces = world.window.JAVA_TRACES || {};
// A recording is another run of a program that has a record: same text, same JDK, same end.
for (const [key, t] of Object.entries(traces)) {
  const where = `assets/traces (${key})`;
  const r = results.get(key.startsWith('control/') ? key : 'models/' + key);
  if (!r) {
    fail(where, 'is the recording of a program that has no record; run node scripts/verify.mjs');
    continue;
  }
  if (t.jdk !== course.jdk) fail(where, `was recorded with JDK ${t.jdk}; the course pins ${course.jdk}`);
  if (sha(t.source.join('\n') + '\n') !== r.sha256) fail(where, 'is behind its program; run node scripts/verify.mjs');
  const end = t.kind === 'runs' ? t.steps[t.steps.length - 1] : null;
  const kind = t.kind === 'compile-error' ? 'compile-error' : end?.exception ? 'throws' : r.kind === 'exit' ? 'exit' : 'prints';
  if (kind !== r.kind || (end && end.out !== r.out) || (end?.exception && end.exception.type !== r.exception)) fail(where, `does not end as its record says: ${JSON.stringify({ kind: r.kind, out: r.out, exception: r.exception })}`);
}
// How many objects nothing reaches once a line has run, counted on the recording of a fragment.
const lostAfter = (key, line) => {
  const t = traces[key];
  const i = t && t.kind === 'runs' ? memory.stepOf(t, { after: line }) : -1;
  return i > 0 ? t.steps[i].heap.filter((o) => o.gone && !o.unheld).length : undefined;
};
const written = new Set(course.lessons.map((l) => l.slug));
const seenModels = new Set();
let questions = 0;
const matches = (is, r, key) => (is.lost !== undefined ? lostAfter(key, is.after) === is.lost : is.kind === r.kind && (is.out === undefined || is.out === r.out) && (is.exception === undefined || r.exception === is.exception));
for (const l of course.lessons) {
  const nn = String(l.id).padStart(2, '0');
  const where = `assets/curriculum.js lesson ${nn}`;
  if (!refs.sources[l.source]) fail(where, `names the source ${l.source}, which assets/reference.js does not have`);
  if (!both(l.experiment)) fail(where, 'needs its experiment tip in both languages');
  if (!Array.isArray(l.frames) || l.frames.length !== 3) fail(where, 'needs three scenes');
  else
    l.frames.forEach((f, i) => {
      if (!both(f.title) || !both(f.rule)) fail(where, `scene ${i + 1} needs its title and its rule in both languages`);
      if (!Array.isArray(f.beats) || f.beats.length < 2 || f.beats.length > 5) fail(where, `scene ${i + 1} needs two to five beats`);
      else f.beats.forEach((b, k) => both(b) || fail(where, `scene ${i + 1}, beat ${k + 1} needs both languages`));
    });
  const model = models[l.visual];
  if (!model || seenModels.has(l.visual)) fail(where, `needs a model of its own in assets/models.js: "${l.visual}"`);
  else if (model.scenes) {
    if (model.scenes.length !== 3) fail(where, `its model has ${model.scenes.length} scenes, and a lesson has three`);
    for (const p of memory.problems(l.visual, model, (frame, key) => (key === model.scenes[frame].program ? l.frames[frame]?.beats : model.scenes[frame].control?.stories?.[key]))) fail('assets/models.js', p);
    for (const sc of model.scenes) {
      for (const [key, story] of Object.entries(sc.control?.stories ?? {})) story.forEach((b, k) => both(b) || fail('assets/models.js', `${key}, beat ${k + 1} needs both languages`));
      if (sc.control && !both(sc.control.label)) fail('assets/models.js', `the control of ${sc.program} needs its label in both languages`);
    }
  }
  seenModels.add(l.visual);
  // The checkpoint: three questions, a reason for every wrong option, and code whose record decides.
  if (!Array.isArray(l.quiz) || l.quiz.length !== 3) fail(where, 'needs three checkpoint questions');
  else
    l.quiz.forEach((q, i) => {
      questions++;
      const at = `${where} question ${i + 1}`;
      if (!both(q.question) || !both(q.explanation)) fail(at, 'needs its text and its explanation in both languages');
      if (!Array.isArray(q.options) || q.options.length < 3 || !q.options.every(both)) fail(at, 'needs three or more options in both languages');
      if (!Number.isInteger(q.correct) || !q.options[q.correct]) fail(at, 'needs the index of its right option');
      if (!Array.isArray(q.why) || q.why.length !== q.options.length || q.why.some((w, k) => (k === q.correct ? w !== null : !both(w)))) fail(at, 'needs, for every wrong option, why it is wrong, and null for the right one');
      if (q.fragment) {
        const r = results.get(q.fragment);
        if (!r) return fail(at, `shows the fragment ${q.fragment}, which has no record`);
        const agree = q.options.map((o) => !!o.is && matches(o.is, r, q.fragment));
        if (!q.options[q.correct]?.is || !agree[q.correct]) fail(at, `marks as right an option that does not state what ${q.fragment} did: ${JSON.stringify(r)}`);
        if (agree.filter(Boolean).length > 1) fail(at, 'has more than one option that agrees with the record');
      } else if (q.options.some((o) => o.is)) fail(at, 'has an option that states a result and no fragment to compare it with');
    });
  // The lab: every program a command names is in the kit, and the check counts them all.
  const programs = (folders.get(`labs/lessons/${nn}`) ?? []).length;
  if (!Array.isArray(l.lab) || l.lab.length < 3) fail(where, 'needs a lab of three or more steps');
  else {
    for (const [i, s] of l.lab.entries()) {
      const at = `${where} lab step ${i + 1}`;
      if (!both(s.title) || !both(s.text) || !s.command || !s.observe?.length || !s.observe.every(both)) fail(at, 'needs its title, its text, its command and what to observe, in both languages');
      for (const m of (s.command || '').matchAll(/lessons\/(\d\d)\/([\w.]+\.java)/g)) {
        if (m[1] !== nn) fail(at, `runs a program of lesson ${m[1]}`);
        else if (!files.includes(`labs/lessons/${m[1]}/${m[2]}`)) fail(at, `runs ${m[0]}, which is not in the kit`);
      }
      const check = /^lab check (\d+)$/m.exec(s.command || '');
      if (check && (Number(check[1]) !== l.id || !s.observe[0].en.includes(`${programs} of ${programs} passed`))) fail(at, `has to check lesson ${l.id} and expect ${programs} of ${programs} passed`);
    }
    if (!l.lab.some((s) => new RegExp(`^lab check ${l.id}$`, 'm').test(s.command))) fail(where, `its lab has to end with lab check ${l.id}`);
    if (!programs) fail(where, `has no programs in labs/lessons/${nn}`);
  }
  if (!fs.existsSync(rel('lessons', l.slug + '.html'))) fail(where, 'has no page; run node scripts/build.mjs');
}
for (const f of files) {
  const m = /^lessons\/(.+)\.html$/.exec(f);
  if (m && !written.has(m[1])) fail(f, 'is the page of a lesson that is not written; run node scripts/build.mjs');
}
// The glossary and the questions point at lessons a reader can open.
const terms = new Set();
for (const g of glossary) {
  if (terms.has(g.id)) fail('assets/glossary.js', `repeats the term ${g.id}`);
  terms.add(g.id);
  if (!both(g.term) || !both(g.short) || !g.match?.en?.length || !g.match?.es?.length) fail('assets/glossary.js', `${g.id} needs its name, its summary and its words in both languages`);
  if (!written.has(g.lessons?.[0])) fail('assets/glossary.js', `${g.id} is taught in ${g.lessons?.[0]}, which is not a written lesson`);
}
for (const f of course.faq) {
  if (!both(f.question) || !both(f.answer)) fail('assets/curriculum.js', 'a frequent question needs its text in both languages');
  for (const s of f.see ?? []) if (!written.has(s)) fail('assets/curriculum.js', `a frequent question sends to ${s}, which is not a written lesson`);
}
// What the build generates from the fragments is the code that was recorded.
const shown = load('assets/fragments.js', 'JAVA_FRAGMENTS');
for (const [key, r] of results) {
  if (!key.startsWith('control/') && !key.startsWith('bank/') && !key.startsWith('exam/')) continue;
  if (!shown[key] || shown[key].kind !== r.kind || sha(shown[key].code + '\n') !== r.sha256) fail('assets/fragments.js', `is behind ${key}; run node scripts/build.mjs`);
}

if (failures.length > 0) {
  for (const f of failures) console.error('FAIL  ' + f);
  console.error(`\n${failures.length} problem${failures.length === 1 ? '' : 's'} found.`);
  process.exit(1);
}
console.log(`PASS: ${text.size} text files, ${course.lessons.length} of ${all.length} lessons written in ${course.units.length} units, ${ids.size} objectives of the exam covered, ${questions} checkpoint questions, ${fragments} programs in ${folders.size} folders with a record of JDK ${course.jdk}.`);

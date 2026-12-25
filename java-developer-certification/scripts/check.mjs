/* Course checks. Run from anywhere: node scripts/check.mjs
   It fails when a text file is not UTF-8 without BOM and with LF, has an en or em dash, looks
   double encoded or says how the course was made; when the curriculum is not whole in both
   languages or names an objective the exam does not have; when an objective of the exam has no
   lesson or fewer than four bank questions planned; when a place that repeats a version
   disagrees with assets/curriculum.js; when a program or a question fragment has no record
   written with the pinned JDK for the text it has today (docs/TEACHING.md, "Fragments and
   records"); and when a written lesson is not whole: its three scenes with their beats, a model
   whose every beat names a step of its recording and objects that are in it, a lab whose commands
   name programs of the kit, and a checkpoint whose right answers agree with the records; when
   a recording does not end as the record of its program says; and when the objects or the frames
   of a drawing do not fit their place, in a scene, a question or a trap.
   Of the exam layer (assets/bank) it fails when a question has no record, when its right options
   are not the ones the record gives, when it lacks a feedback, a trap of the catalog, its source or
   one of the two languages, when the text of an option is not what it states, or its code is not in
   its program, when the right option can be guessed by its length or its place, when a
   lesson does not have the questions of the plan, and when a fragment is there twice, or is the one
   of a checkpoint question.
   Of the exam forms (assets/forms) it fails for the same reasons, and besides when an identifier
   is there twice, when an objective has more questions than the plan of assets/forms.js, when a
   program is one of the bank, of the traps, of the checkpoints, of the models or of the labs, when a
   question without code has the stem of one of the bank or of a checkpoint, when two files give the
   same rule key another title or another address, and when a published form is not whole. A form that
   is being written passes, and it says how many questions are left. A program that is another one with
   other names and other values is said and does not fail.
   Of the game and of the exam room it fails when the nightly build of a date is not the same twice,
   depends on the order of the files or does not change with the date; when the streak goes on after a
   day without it; when an uncaught exception leaves a question out; when the ranks have a gap or the
   last one does not ask for everything; when the score of a known sheet is another one; when what an
   earlier version kept in the browser is lost, or a damaged part of it takes the others with it; and
   when the entrance or a page offers an exam form that is not published, or does not offer one that is.
   Of the coverage matrix it fails when an objective has no lesson, no lab program or no bank
   question, when a lesson is counted twice or not at all, and when its totals are not those of the
   course.
   It also validates the big picture with its own engine, and compares it with the recordings: every
   cell of the scene with the instant it says it draws, what every step of a magnifier states with
   its step of the recording, and the line every stop names with the line that ran.
   A program that does not end is allowed when that is what it shows: its recording is cut where
   no thread can go on, or the lab that runs it cuts it with timeout.
   It needs no Docker: scripts/verify.mjs is the one that runs the fragments. Run
   scripts/build.mjs first. Node.js only, no packages. */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { bare, shape } from './alike.mjs';
import { chosenOf, codeOf, commandsOf as runOf, dataOf, filesOf, isProject, textOf } from './project.mjs';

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
const TEXT = /\.(md|mjs|js|css|html|yml|yaml|json|txt|svg|java|properties|in)$|(^|\/)(LICENSE|Dockerfile|\.gitignore|_headers)$/;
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
const images = [...read('labs/compose.yaml').matchAll(/^ +image: (\S+)$/gm)].map((m) => m[1]);
if (!images.includes(kitImage) || images.some((i) => i !== kitImage && i !== `${kitImage}-visor`)) fail('labs/compose.yaml', `does not use the image ${kitImage}, or ${kitImage}-visor, in all its services`);
// Two services that build the same name can step on each other: docker compose build makes them at once.
const built = read('labs/compose.yaml').split(/^  (?=\w[\w-]*:$)/m).filter((s) => /^ +build:/m.test(s)).map((s) => /^ +image: (\S+)$/m.exec(s)?.[1]);
if (new Set(built).size !== built.length) fail('labs/compose.yaml', `builds the image ${built.find((i, k) => built.indexOf(i) !== k)} in two services`);
// The live viewer carries the drawing of the course, because the kit is copied without it.
for (const f of ['visuals.js', 'memory.js']) if (!files.includes(`labs/visor/course/${f}`) || read(`labs/visor/course/${f}`) !== read(`assets/${f}`)) fail(`labs/visor/course/${f}`, `is not the one of assets/; run node scripts/build.mjs`);
if (!read('labs/Dockerfile').split('\n').includes(`FROM ${course.image} AS recorder`)) fail('labs/Dockerfile', `does not start from ${course.image}`);
if (!course.image.includes(course.jdk.replace('+', '_').replace(/-LTS$/, ''))) fail('assets/curriculum.js', `pins the image ${course.image} and says its JDK is ${course.jdk}`);
for (const f of ['README.md', 'labs/README.md']) {
  if (!text.get(f)?.includes(course.jdk.replace(/\+.*$/, ''))) fail(f, `does not name the JDK of the course, ${course.jdk}`);
  if (!text.get(f)?.includes(course.kit)) fail(f, `does not name the version of the kit, ${course.kit}`);
}

// 4. Fragments and records. Every program of a lab, of a model or of a question has a line in the
//    record of its folder, written with the pinned JDK for the text it has today. A program is a
//    .java file, or a folder with its sources and run.txt; and data/ holds the files those programs read.
const RECORD = 'expected.json';
const KINDS = new Set(['prints', 'throws', 'compile-error', 'exit']);
// The programs whose record says that they do not end, until something accounts for each one.
const endless = new Set();
const sha = (t) => crypto.createHash('sha256').update(t.replace(/\r\n/g, '\n'), 'utf8').digest('hex');
const folders = new Map();
const projects = files.filter((f) => /^(labs\/lessons|fragments|models)\/.*\/run\.txt$/.test(f)).map((f) => path.posix.dirname(f));
for (const f of [...files, ...projects]) {
  if (!/^(labs\/lessons|fragments|models)\//.test(f) || projects.some((p) => f.startsWith(p + '/'))) continue;
  const dir = path.posix.dirname(f), name = path.posix.basename(f);
  if (f.endsWith('.java') || projects.includes(f)) folders.set(dir, [...(folders.get(dir) ?? []), name]);
  else if (f.startsWith('labs/lessons/') && name !== RECORD && !/^labs\/lessons\/\d\d\/data\//.test(f)) fail(f, 'is not a program of the kit, nor its data: a run left it here');
}
for (const p of projects) {
  if (!runOf(rel(p)).length) fail(`${p}/run.txt`, 'has no command');
  for (const f of chosenOf(rel(p))) if (!files.includes(`${p}/${f}`)) fail(`${p}/run.txt`, `shows ${f}, which is not in the folder`);
}
/** The text a record was written for. */
const codeOfProgram = (at) => (isProject(rel(at)) ? codeOf(rel(at)) + '\n' : read(at));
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
  if (record.data !== dataOf(rel(dir))) fail(where, 'was written with other data; run node scripts/verify.mjs');
  const lines = new Map(record.fragments.map((x) => [x.file, x]));
  for (const name of sources) {
    fragments++;
    const line = lines.get(name);
    lines.delete(name);
    if (!line) fail(`${dir}/${name}`, 'has no line in the record of its folder');
    else if (line.sha256 !== sha(codeOfProgram(`${dir}/${name}`))) fail(`${dir}/${name}`, 'changed after its record was written; run node scripts/verify.mjs');
    else if (line.kind === 'timeout') endless.add(`${dir}/${name}`);
    else if (!KINDS.has(line.kind)) fail(`${dir}/${name}`, `has no main method; a fragment prints, throws or does not compile`);
    if (line) results.set(`${dir}/${name}`.replace(/^fragments\//, '').replace(/\.java$/, ''), line);
    // A lab program is launched as a source file, and that runs the first class of the file.
    if (dir.startsWith('labs/lessons/') && name.endsWith('.java')) {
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
// The recordings of the questions and of the traps come from fragments; the others, from models.
const treeOf = (key) => (/^(control|bank|traps|form-[ab])\//.test(key) ? 'fragments' : key.startsWith('lab/') ? 'labs' : 'models');
// The one of a program of a lab is lab/NN/Name: that program is in labs/lessons/NN.
const homeOf = (key) => (treeOf(key) === 'labs' ? key.replace(/^lab\//, 'labs/lessons/') : `${treeOf(key)}/${key}`);
// A recording is another run of a program that has a record: same text, same JDK, same end.
for (const [key, t] of Object.entries(traces)) {
  const where = `assets/traces (${key})`;
  const r = results.get(treeOf(key) === 'fragments' ? key : homeOf(key));
  if (!r) {
    fail(where, 'is the recording of a program that has no record; run node scripts/verify.mjs');
    continue;
  }
  if (t.jdk !== course.jdk) fail(where, `was recorded with JDK ${t.jdk}; the course pins ${course.jdk}`);
  // The recording of a folder is its commands: what each one printed is what its record says, and the graph is of the modules its files declare.
  if (t.project) {
    const at = homeOf(key), dir = rel(at);
    // It has been said: run.txt chooses a file that is not there.
    if (chosenOf(dir).some((f) => !files.includes(`${at}/${f}`))) continue;
    if (t.sha256 !== r.sha256 || t.source.join('\n') !== textOf(dir, chosenOf(dir)) || t.others.join() !== filesOf(dir).filter((f) => !chosenOf(dir).includes(f)).join()) fail(where, 'is behind its program; run node scripts/verify.mjs');
    const ran = t.steps.slice(1).map(({ run, exit, out }) => ({ run, exit, out }));
    if (JSON.stringify(ran) !== JSON.stringify(r.runs)) fail(where, 'does not say of each command what its record says');
    // The program of a lab is drawn in the live viewer, which gives it the height it needs.
    const fits = treeOf(key) === 'labs';
    if (!fits) for (const [n, l] of t.source.entries()) if (l.length > 42) fail(where, `line ${n + 1} has ${l.length} characters, and the drawing holds 42`);
    if (!fits && t.source.length > 20) fail(where, `shows ${t.source.length} lines, and the drawing holds 20: choose its files in run.txt, with # show`);
    if (ran.map((x) => x.run).join('\n') !== runOf(dir).join('\n')) fail(where, 'does not run the commands of run.txt');
    for (const f of filesOf(dir).filter((x) => x.endsWith('module-info.java'))) {
      const own = read(`${at}/${f}`), name = /module\s+([\w.]+)/.exec(own)[1], m = t.declared.find((x) => x.name === name);
      // A requires can have the two modifiers, in either order.
      const said = (word) => [...own.matchAll(new RegExp(`^\\s*${word}\\s+(?:(?:transitive|static)\\s+)*([\\w.]+)`, 'gm'))].map((x) => x[1]).sort().join();
      if (!m || ['requires', 'exports', 'opens', 'provides', 'uses'].some((word) => said(word) !== m[word].map((x) => (Array.isArray(x) ? x[0] : x)).sort().join())) fail(where, `does not draw what ${f} declares`);
    }
    continue;
  }
  if (sha(t.source.join('\n') + '\n') !== r.sha256) fail(where, 'is behind its program; run node scripts/verify.mjs');
  const end = t.kind === 'runs' ? t.steps[t.steps.length - 1] : null;
  const kind = t.kind === 'compile-error' ? 'compile-error' : end?.exception ? 'throws' : end?.stuck ? 'timeout' : r.kind === 'exit' ? 'exit' : 'prints';
  if (end?.stuck) endless.delete(`${homeOf(key)}.java`);
  if (kind !== r.kind || (end && end.out !== r.out) || (end?.exception && end.exception.type !== r.exception)) fail(where, `does not end as its record says: ${JSON.stringify({ kind: r.kind, out: r.out, exception: r.exception })}`);
}
// How many objects nothing reaches once a line has run, counted on the recording of a fragment.
const lostAfter = (key, line) => {
  const t = traces[key];
  const i = t && t.kind === 'runs' ? memory.stepOf(t, { after: line }) : -1;
  return i > 0 ? t.steps[i].heap.filter((o) => o.gone && !o.unheld).length : undefined;
};
const written = new Set(course.lessons.map((l) => l.slug));
for (const [slug, list] of Object.entries(refs.further ?? {})) {
  if (!all.some((l) => l.slug === slug)) fail('assets/reference.js', `has further sources for ${slug}, which is not a lesson`);
  if (!list.length || list.some(([title, url, day]) => !title || !/^https:\/\//.test(url) || !/^\d{4}-\d{2}-\d{2}$/.test(day))) fail('assets/reference.js', `the further sources of ${slug} need their title, their address and the day they were read`);
}
const seenModels = new Set();
let questions = 0, seen = 0;
// How a value of a recording is read, the same as in the magnifiers of the big picture.
vm.runInNewContext(read('assets/lupas.js'), world);
const looked = world.window.JAVA_LUPAS.look;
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
      for (const m of (s.command || '').matchAll(/lessons\/(\d\d)\/(\w+)(?![\w.\/])/g)) if (m[2] !== 'data' && !projects.includes(`labs/lessons/${nn}/${m[2]}`)) fail(at, `takes ${m[0]}, which is not a program of the lesson`);
      for (const m of (s.command || '').matchAll(/^(timeout \d+ )?java (lessons\/\S+)$/gm)) {
        if (m[1]) endless.delete('labs/' + m[2]);
        else if (results.get('labs/' + m[2].replace(/\.java$/, ''))?.kind === 'timeout') fail(at, `runs ${m[2]}, which does not end, without timeout`);
      }
      const check = /^lab check (\d+)$/m.exec(s.command || '');
      if (check && (Number(check[1]) !== l.id || !s.observe[0].en.includes(`${programs} of ${programs} passed`))) fail(at, `has to check lesson ${l.id} and expect ${programs} of ${programs} passed`);
    }
    if (!l.lab.some((s) => new RegExp(`^lab check ${l.id}$`, 'm').test(s.command))) fail(where, `its lab has to end with lab check ${l.id}`);
    if (!programs) fail(where, `has no programs in labs/lessons/${nn}`);
    // What to look at in the live viewer: one program of the lab, whose recording has the step, what the text points at and what it states.
    const views = l.lab.flatMap((s, i) => s.observe.filter((o) => o.where === 'visor').map((o) => [o, i]));
    if (!views.length) fail(where, 'its lab does not say what to look at in the live viewer');
    for (const [o, i] of views) {
      const at = `${where} lab step ${i + 1}, the live viewer`, key = `lab/${o.program.replace(/\.java$/, '')}`, show = o.show ?? model?.show ?? model?.scenes?.find((s) => s.show)?.show ?? {};
      // The lab of lesson 00 ends by starting the viewer, and says it there.
      if (!l.lab[i].command.includes(`lessons/${o.program}`) && l.lab[i].command !== 'docker compose up -d --wait visor') fail(at, `talks about ${o.program}, which is not the program of the step`);
      if (views.length > 1) fail(at, 'is the second of its lesson: the recording of a lab is of one program');
      // A beat looks for the model it belongs to by its name.
      models[at] = { tall: true, show, scenes: [{ program: key }] };
      for (const p of memory.problems(at, models[at], () => [o.see])) fail('assets/curriculum.js', p);
      delete models[at];
      const t = traces[key], step = t?.kind === 'runs' && t.steps[Math.floor(memory.stepOf(t, o.see) ?? -1)];
      if (!Object.keys(o.sees).length && !o.see.mark?.length) fail(at, 'states nothing that can be compared with the recording');
      for (const [p, v] of Object.entries(t ? o.sees : {})) {
        seen++;
        const real = step ? looked(step, p) : p === 'error' ? t.errors?.[0].message : undefined;
        if (real !== v) fail(at, `says that ${p} is ${JSON.stringify(v)} and the recording has ${JSON.stringify(real)}`);
      }
    }
    // Of a program that is a folder, the lab types the commands whose results the record keeps.
    const typed = l.lab.map((s) => s.command).join('\n');
    for (const p of projects.filter((x) => x.startsWith(`labs/lessons/${nn}/`))) {
      const name = path.posix.basename(p), from = new RegExp(`^cp -r (?:/lab/)?lessons/${nn}/${name} /tmp(?:/)? && cd /tmp/${name}$`, 'm').exec(typed);
      if (!from) {
        fail(where, `its lab does not copy ${name} to a folder where it can work`);
        continue;
      }
      const rest = typed.slice(from.index + from[0].length), own = rest.slice(0, (/^cp -r /m.exec(rest) ?? { index: rest.length }).index).split('\n').filter((c) => c.trim() && !/^(?:(cat|ls|cd|lab check) |exit$)/.test(c));
      if (own.join('\n') !== runOf(rel(p)).join('\n')) fail(where, `its lab does not type the commands of ${name}/run.txt: ${JSON.stringify(own)}`);
    }
  }
  if (!fs.existsSync(rel('lessons', l.slug + '.html'))) fail(where, 'has no page; run node scripts/build.mjs');
}
for (const f of endless) fail(f, 'does not end, and neither its recording nor its lab says so');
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
const shown = { ...load('assets/fragments.js', 'JAVA_FRAGMENTS'), ...load('assets/fragments-bank.js', 'JAVA_FRAGMENTS'), ...load('assets/fragments-forms.js', 'JAVA_FRAGMENTS') };
for (const [key, r] of results) {
  if (!/^(control|bank|traps|form-[ab]|picture)\//.test(key)) continue;
  if (!shown[key] || shown[key].kind !== r.kind || sha(shown[key].code + '\n') !== r.sha256) fail('assets/fragments.js', `is behind ${key}; run node scripts/build.mjs`);
}

// The exam layer: the traps, the cards and the bank of each lesson that has them (assets/bank/NN.js).
const banks = files.filter((f) => /^assets\/bank\/\d\d\.js$/.test(f)).sort();
for (const f of ['assets/bank.js', ...banks]) vm.runInNewContext(read(f), world);
const Bank = world.window.JavaBank, layer = Object.values(Bank.lessons);
const official = ([title, url, day] = []) => !!title && /^https:\/\/(docs\.oracle\.com\/|dev\.java\/|openjdk\.org\/jeps\/)/.test(url) && /^\d{4}-\d{2}-\d{2}$/.test(day);
// own has the rules that the file of a form adds to the ones of assets/reference.js.
const ruled = (at, key, own = null) => {
  if (!official(own?.[key] ?? refs.rules[key])) fail(at, `names the source ${key}, which ${own ? 'neither its file nor assets/reference.js has' : 'assets/reference.js does not have'} with its title, its official address and the day it was read`);
};
// The drawing a question opens, of a checkpoint or of the bank, or a trap, checked as the scene of a lesson.
const drawing = (at, lesson, key, see, minds = () => true) => {
  const own = models[lesson.visual] ?? {}, show = see?.show ?? own.asks?.[key] ?? own.show;
  models[key] = { show, scenes: [{ program: key }] };
  for (const p of memory.problems(key, models[key], () => (see?.after === undefined ? [] : [see])).filter(minds)) fail(at, p);
};
// The code of a checkpoint can be longer than the one of a scene: its lines go closer, or on in a row of their own. A question about collections can have none.
const longer = /the panel holds|has no collection/;
for (const l of course.lessons) (l.quiz ?? []).forEach((q, i) => q.fragment && drawing(`assets/curriculum.js lesson ${l.id} question ${i + 1}`, l, q.fragment, null, (p) => !longer.test(p)));
const used = new Set(), trapIds = new Set(), bankIds = new Set();
let bankQuestions = 0, bankTraps = 0, bankCards = 0;
const places = (at, list, round = (x) => x) => {
  const n = [0, 0, 0, 0, 0, 0];
  for (const q of list) for (const i of q.right) n[i]++;
  const total = n.reduce((a, b) => a + b, 0), most = Math.max(...n);
  if (most > round(total / 3)) fail(at, `has ${most} of its ${total} right options in place ${String.fromCharCode(65 + n.indexOf(most))}: no place can have more than a third`);
};
// What an option can state, and whether its text says it: its output and its exception, word by word
// and in order, or, when the option is code, that code in its program.
const STATES = ['kind', 'line', 'thrownAt', 'errorAt', 'lost', 'count', 'cites'];
const wordsOf = (s) => s.match(/[\p{L}\p{N}]+/gu) ?? [], tight = (s) => s.replace(/\s+/g, '');
const saysIt = (text, state) => {
  const need = [...wordsOf(state.out ?? ''), ...(state.exception ? [state.exception.split('.').pop()] : [])];
  let found = 0;
  for (const word of wordsOf(text)) if (word === need[found]) found++;
  return found === need.length;
};
// What a question of the bank and one of a form have to be, whatever else each one is.
const question = (at, q, lesson, own = null) => {
  if (!both(q.stem)) fail(at, 'needs its stem in both languages');
  else if (q.stem.en === q.stem.es) fail(at, 'has the same stem in both languages');
  if (!q.source.length) fail(at, 'has no source');
  q.source.forEach((s) => ruled(at, s, own));
  if (q.options.length < 4 || q.options.length > 6) fail(at, `has ${q.options.length} options; a question has from four to six`);
  if (!q.right.length || q.right.length === q.options.length) fail(at, 'needs at least a right option and a wrong one');
  if (results.has(q.fragment)) {
    used.add(q.fragment);
    drawing(at, lesson, q.fragment, q.see);
  } else if (!q.options.every((o) => o.is?.ran)) fail(at, `has no record of ${q.fragment}; run node scripts/verify.mjs`);
  q.options.forEach((o, i) => {
    const L = String.fromCharCode(65 + i);
    if (!both(o.text)) fail(at, `option ${L} needs its text in both languages`);
    else if (q.options.slice(0, i).some((x) => x.text?.en === o.text.en || x.text?.es === o.text.es)) fail(at, `option ${L} has the text of another option`);
    if (!both(o.feedback)) fail(at, `option ${L} has no feedback in both languages`);
    else if (o.feedback.en === o.feedback.es) fail(at, `option ${L} has the same feedback in both languages`);
    if (typeof o.is !== 'object' || !STATES.some((k) => o.is?.[k] !== undefined)) return fail(at, `option ${L} states nothing that can be compared, and names no source`);
    if (o.is.cites) return ruled(at, o.is.cites, own);
    const key = Bank.fragmentOf(q, o), r = results.get(key);
    if (o.is.ran) {
      used.add(key);
      if (!r) return fail(at, `option ${L} has no record of ${key}; run node scripts/verify.mjs`);
      drawing(at, lesson, key, o.is);
      // Code is the same text in both languages.
      if (both(o.text) && o.text.en === o.text.es && shown[key] && !tight(shown[key].code).includes(tight(o.text.en))) fail(at, `option ${L} is ${JSON.stringify(o.text.en)}, and ${key} does not have that code`);
    } else if (both(o.text)) for (const lang of ['en', 'es']) if (!saysIt(o.text[lang], o.is)) fail(at, `option ${L} says in ${lang} ${JSON.stringify(o.text[lang])}, and it states ${JSON.stringify(o.is)}`);
    if (r && Bank.agrees(o.is, r, traces[key], memory) !== q.right.includes(i)) fail(at, `${q.right.includes(i) ? 'marks as right option ' + L + ', and' : 'does not mark as right option ' + L + ', and'} ${key} did ${JSON.stringify({ kind: r.kind, out: r.out, exception: r.exception })}`);
  });
  if (q.kind === 'result' && !(q.options.some((o) => o.is?.kind === 'compile-error') && q.options.some((o) => o.is?.kind === 'throws'))) fail(at, 'asks for the result, so its options have to include that it does not compile and that it throws an exception');
  for (const lang of ['en', 'es']) {
    const long = (i) => q.options[i].text?.[lang]?.length ?? 0, most = Math.max(...q.right.map(long));
    if (!q.options.some((_, i) => !q.right.includes(i) && long(i) >= most)) fail(at, `its right option is the longest one in ${lang}`);
    const said = { 2: { en: 'two', es: 'dos' }, 3: { en: 'three', es: 'tres' } }[q.right.length]?.[lang];
    if (q.right.length > 1 && !q.stem?.[lang]?.includes(said)) fail(at, `does not say in ${lang} how many options are right`);
  }
};
if (banks.length !== layer.length) fail('assets/bank', `has ${banks.length} files and ${layer.length} lessons`);
for (const l of layer) {
  const nn = String(l.number).padStart(2, '0'), where = `assets/bank/${nn}.js`, lesson = course.lessons[l.number];
  if (!lesson || lesson.slug !== l.slug || !banks.includes(where)) {
    fail(where, `is not the one of lesson ${l.number}, ${l.slug}`);
    continue;
  }
  if (!lesson.objectives.includes(l.objective)) fail(where, `goes to objective ${l.objective}, which the lesson does not teach`);
  if (!l.exams?.includes(exam.code)) fail(where, `does not say that it holds for exam ${exam.code}`);
  if (l.bank.length !== lesson.bank) fail(where, `has ${l.bank.length} questions, and the plan gives it ${lesson.bank}`);
  if (l.traps.length < 3 || l.traps.length > 7) fail(where, `names ${l.traps.length} traps; a lesson names from three to seven`);
  for (const x of l.traps) {
    const at = `${where} trap ${x.id}`;
    bankTraps++;
    if (trapIds.has(x.id)) fail(at, 'has the id of another trap');
    trapIds.add(x.id);
    used.add(x.fragment);
    if (!both(x.name) || !both(x.rule) || !both(x.see)) fail(at, 'needs its name, its rule and what its drawing shows, in both languages');
    ruled(at, x.source);
    if (!results.has(x.fragment)) fail(at, `its example ${x.fragment} has no record; run node scripts/verify.mjs`);
    else drawing(at, lesson, x.fragment, x.see);
    if (traces[x.fragment]?.kind === 'runs' && x.see?.after === undefined) fail(at, 'its example runs, so it has to say at which step of the drawing it shows');
    if (!l.bank.some((q) => q.trap === x.id)) fail(at, 'is set by no question of its lesson');
  }
  for (const c of l.cards) {
    const at = `${where} card ${c.id}`;
    bankCards++;
    if (!both(c.front) || !both(c.back) || c.rows?.some((r) => r.length !== 2 || r.some((x) => !(typeof x === 'string' ? x : both(x))))) fail(at, 'needs its two sides in both languages');
    ruled(at, c.source);
  }
  if (!l.cards.length) fail(where, 'has no review cards');
  for (const q of l.bank) {
    const at = `${where} question ${q.id}`;
    bankQuestions++;
    if (!/^[a-z0-9-]+\/q\d+$/.test(q.id) || bankIds.has(q.id)) fail(at, 'needs an id of its own: q and a number');
    bankIds.add(q.id);
    if (!l.traps.some((x) => x.id === q.trap)) fail(at, `sets the trap ${q.trap}, which its lesson does not have in the catalog`);
    question(at, q, lesson);
  }
  places(where, l.bank);
}
if (layer.length) places('assets/bank', layer.flatMap((l) => l.bank));

// The exam forms (assets/forms.js and assets/forms/a-01.js to b-10.js), apart from the bank.
vm.runInNewContext(read('assets/forms.js'), world, { filename: 'assets/forms.js' });
const Forms = world.window.JavaForms, FORMS = 'assets/forms.js', due = Object.values(Forms.plan).reduce((a, b) => a + b, 0);
const topicOf = (id) => exam.topics.find((x) => x.objectives.some((o) => o.id === id))?.id;
if (due !== exam.questions) fail(FORMS, `plans ${due} questions, and the exam has ${exam.questions}`);
for (const id of exam.topics.flatMap((x) => x.objectives.map((o) => o.id))) if (!(Forms.plan[id] >= 1)) fail(FORMS, `plans no question of objective ${id}`);
for (const id of Object.keys(Forms.plan)) if (!topicOf(id)) fail(FORMS, `plans objective ${id}, which is in no topic of the exam`);
for (const { id } of exam.expected) if (!Forms.plan[Forms.inside[id]]) fail(FORMS, `does not say in which objective ${id} counts`);
// Each file is one form and one topic, the ones of its name.
const formOf = new Map();
for (const f of files.filter((x) => x.startsWith('assets/forms/') && x !== 'assets/forms/index.js').sort()) {
  const [, form, topic] = /^assets\/forms\/([ab])-(0[1-9]|10)\.js$/.exec(f) ?? [], before = Forms.files.length;
  if (!form) {
    fail(f, 'is not the file of a form and a topic: a-01.js to a-10.js and b-01.js to b-10.js');
    continue;
  }
  try {
    vm.runInNewContext(read(f), world, { filename: f });
  } catch (e) {
    fail(f, `does not load: ${e.message} (${/assets\/forms\/[\w-]+\.js:\d+/.exec(e.stack)?.[0] ?? f})`);
    continue;
  }
  const made = Forms.files.slice(before);
  if (made.length !== 1 || made[0].form !== form || made[0].topic !== Number(topic)) fail(f, `has to add the questions of form ${form} and topic ${Number(topic)}, once: JavaForms.add('${form}', ${Number(topic)}, ...)`);
  else formOf.set(made[0], f);
}
const formIds = new Map(), formRules = new Map(Object.entries(refs.rules).map(([key, rule]) => [key, [rule, 'assets/reference.js']]));
// What a stem asks, without how many to choose and without its signs.
const plain = (s) => s.toLowerCase().replace(/(choose|elegí) (two|three|dos|tres)\.?\s*$/, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const stems = new Map([
  ...layer.flatMap((l) => l.bank.map((q) => [q.stem, `assets/bank/${String(l.number).padStart(2, '0')}.js question ${q.id}`])),
  ...course.lessons.flatMap((l) => l.quiz.map((q, i) => [q.question, `question ${i + 1} of the checkpoint of lesson ${l.id}`])),
].flatMap(([s, from]) => (both(s) ? [[plain(s.en), from], [plain(s.es), from]] : [])));
for (const [own, where] of formOf) {
  for (const [key, rule] of Object.entries(own.rules)) {
    if (!official(rule)) fail(where, `its rule ${key} needs its title, its official address and the day it was read`);
    const [other, from] = formRules.get(key) ?? [];
    // The day can be another one: each file says when it read the page.
    if (other && (other[0] !== rule[0] || other[1] !== rule[1])) fail(where, `its rule ${key} is not the one that ${from} has under that key: ${JSON.stringify(other)}`);
    if (!other) formRules.set(key, [rule, where]);
  }
  for (const q of own.questions) {
    const at = `${where} question ${q.id}`, lesson = course.lessons[q.lesson];
    if (formIds.has(q.id)) fail(at, `has the id of another question, in ${formIds.get(q.id)}`);
    formIds.set(q.id, where);
    if (!/^form-[ab]\/(\d+\.\d+|E\d)-[1-9]\d*$/.test(q.id) || !ids.has(q.objective)) fail(at, 'needs an id with its objective and a number inside it, as 3.5-2');
    else if (topicOf(q.counts) !== own.topic) fail(at, `counts in objective ${q.counts}, which is of topic ${topicOf(q.counts)}: its place is the file of that topic`);
    if (!lesson) {
      fail(at, `sends to lesson ${q.lesson}, which does not exist`);
      continue;
    }
    if (!lesson.objectives.includes(q.objective)) fail(at, `is of objective ${q.objective}, which lesson ${q.lesson} does not teach`);
    if (!q.exams?.includes(exam.code)) fail(at, `does not say that it holds for exam ${exam.code}`);
    if (q.trap !== null && !Bank.lessons[q.lesson]?.traps.some((x) => x.id === q.trap)) fail(at, `sets the trap ${q.trap}, which lesson ${q.lesson} does not have in the catalog`);
    question(at, q, lesson, own.rules);
    if (!results.has(q.fragment) && q.options.every((o) => o.is?.ran) && both(q.stem)) for (const lang of ['en', 'es']) if (stems.has(plain(q.stem[lang]))) fail(at, `has no code, and in ${lang} its stem is the one of ${stems.get(plain(q.stem[lang]))}`);
  }
  // The place of the right options, from the first questions: rounded up here, and exact in a whole form.
  places(where, own.questions, Math.ceil);
}
const formNotes = [];
for (const [form, { published, exams }] of Object.entries(Forms.forms)) {
  const name = `form ${form.toUpperCase()}`, left = Forms.missing(form), own = Forms.questions(form);
  const fileOf = (id) => `assets/forms/${form}-${String(topicOf(id)).padStart(2, '0')}.js`;
  if (!exams.includes(exam.code)) fail(FORMS, `${name} does not say that it holds for exam ${exam.code}`);
  for (const [id, n] of Object.entries(left)) if (n < 0) fail(fileOf(id), `has ${Forms.plan[id] - n} questions that count in objective ${id}, and the plan of assets/forms.js gives ${Forms.plan[id]}: ${own.filter((q) => q.counts === id).map((q) => q.id).sort().join(', ')}`);
  for (const id of Forms.needed) if (left[Forms.inside[id]] <= 0 && !own.some((q) => q.objective === id)) fail(fileOf(Forms.inside[id]), `has its questions of objective ${Forms.inside[id]} and none is of ${id}: each form needs at least one`);
  const lacks = Object.entries(left).filter(([, n]) => n > 0), total = lacks.reduce((a, [, n]) => a + n, 0);
  if (Forms.whole(form)) places(`assets/forms (${name})`, own);
  else if (published) fail(FORMS, `says that ${name} is published, and it does not have the questions of the plan${total ? `: ${total} are missing, of ${lacks.map(([id, n]) => `${id} (${n})`).join(', ')}` : ''}`);
  formNotes.push(`${name[0].toUpperCase()}${name.slice(1)}: ${own.length} of ${due} questions${total ? `; missing, by objective: ${lacks.map(([id, n]) => `${id} (${n})`).join(', ')}` : published ? ', published' : ', whole and not published'}.`);
}
const formIndex = load('assets/forms/index.js', 'JAVA_FORMS_INDEX');
if (JSON.stringify(formIndex) !== JSON.stringify(Object.fromEntries(Object.keys(Forms.forms).filter(Forms.offered).map((form) => [form, { questions: Forms.questions(form).length }])))) fail('assets/forms/index.js', 'does not say which forms can be offered; run node scripts/build.mjs');
for (const key of results.keys()) if (/^(bank|traps|form-[ab])\//.test(key) && !used.has(key)) fail(`fragments/${key}.java`, 'is used by no question and no trap');
// The same code twice, or code of a checkpoint in the bank: what changes is only the spaces.
const codes = new Map(), kinds = ['control', 'bank', 'traps'];
for (const key of kinds.flatMap((kind) => [...results.keys()].filter((k) => k.startsWith(kind + '/')))) {
  const same = shown[key] && bare(shown[key].code);
  if (same && codes.has(same)) fail(`fragments/${key}`, `is the same code as ${codes.get(same)}`);
  else codes.set(same, key);
}
// And a form has no program of another part of the course, labs and models included, nor one twice.
const isForm = (f) => /^fragments\/form-[ab]\//.test(f), alikes = [];
const programs = [...folders].flatMap(([dir, names]) => names.map((name) => `${dir}/${name}`)).sort((a, b) => isForm(a) - isForm(b) || (a < b ? -1 : 1));
if (programs.some(isForm)) {
  const exact = new Map(), shapes = new Map(), questionOf = (f) => f.replace(/(-\d+)[a-f]?(\.java)?$/, '$1');
  for (const f of programs) {
    const code = codeOfProgram(f).trimEnd(), same = bare(code), like = shape(code);
    if (isForm(f)) {
      if (exact.has(same)) fail(f, `is the same code as ${exact.get(same)}`);
      else if (shapes.has(like) && questionOf(shapes.get(like)) !== questionOf(f)) alikes.push(`${f} is ${shapes.get(like)} with other names or other values: see that it asks something else`);
    }
    if (!exact.has(same)) exact.set(same, f);
    if (!shapes.has(like)) shapes.set(like, f);
  }
}
const index = load('assets/bank/index.js', 'JAVA_BANK_INDEX');
for (const l of layer) {
  const x = index.lessons[l.number];
  if (JSON.stringify([x?.slug, x?.questions, x?.traps.map((y) => [y.id, y.name.en, y.name.es]), x?.cards]) !== JSON.stringify([l.slug, l.bank.map((q) => q.id), l.traps.map((y) => [y.id, y.name.en, y.name.es]), l.cards.length])) fail('assets/bank/index.js', `is behind lesson ${l.number}; run node scripts/build.mjs`);
  if (!fs.existsSync(rel(`practice-unit-${course.lessons[l.number]?.unit}.html`))) fail('assets/bank', `lesson ${l.number} has no page of its unit; run node scripts/build.mjs`);
}
// The game, with the whole bank. What decides it is in assets/bank.js, and it is called here as the page
// calls it.
const game = layer.flatMap((l) => l.bank), GAME = 'assets/bank.js';
const namesOf = (list) => list.map((q) => q.id).join();
const nextDay = (day, n = 1) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const FIRST_DAY = '2027-01-01', nightsSeen = new Map();
for (let i = 0, day = FIRST_DAY; i < 366; i++, day = nextDay(day)) {
  const list = Bank.nightly(game, day), said = namesOf(list), at = `the nightly build of ${day}`;
  if (said !== namesOf(Bank.nightly([...game].reverse(), day))) fail(GAME, `${at} is not the same with the bank in another order`);
  if (list.length !== Bank.NIGHT || new Set(list.map((q) => q.lesson)).size !== Bank.NIGHT) fail(GAME, `${at} has ${list.length} questions of ${new Set(list.map((q) => q.lesson)).size} lessons, and it has to have ${Bank.NIGHT}, each of another lesson`);
  if (nightsSeen.has(said)) fail(GAME, `${at} is the one of ${nightsSeen.get(said)}: it has to change with the date`);
  nightsSeen.set(said, day);
}
// Three days, one without it and one more: the streak was three, and it is one.
const kept = Bank.load();
for (const [n, wants, best] of [[0, 1, 1], [1, 2, 2], [1, 2, 2], [2, 3, 3], [4, 1, 3]]) {
  const day = nextDay(FIRST_DAY, n);
  Bank.built(kept, day);
  if (kept.nightly.streak !== wants || kept.nightly.best !== best || Bank.nights(kept, day) !== wants) fail(GAME, `the streak on ${day} is ${kept.nightly.streak}, and the longest ${kept.nightly.best}; they have to be ${wants} and ${best}`);
}
if (Bank.nights(kept, nextDay(FIRST_DAY, 5)) !== 1 || Bank.nights(kept, nextDay(FIRST_DAY, 6)) !== 0) fail(GAME, 'the streak has to hold the day after the last nightly build, and not the next one');
// The date can go back: by a day it is a trip to the west, and by more, a clock that was wrong.
Bank.built(kept, nextDay(FIRST_DAY, 3), nextDay(FIRST_DAY, 3));
if (kept.nightly.last !== nextDay(FIRST_DAY, 4) || Bank.nights(kept, nextDay(FIRST_DAY, 3)) !== 1) fail(GAME, 'the streak has to hold when the date goes back by a day');
kept.nightly.last = nextDay(FIRST_DAY, 900);
Bank.built(kept, nextDay(FIRST_DAY, 5), nextDay(FIRST_DAY, 5));
if (kept.nightly.last !== nextDay(FIRST_DAY, 5) || kept.nightly.streak !== 1) fail(GAME, 'the streak has to start again after a nightly build of a date that has not come');
const runs = ['a', 'b'].map((seed) => Bank.mixed(game, seed));
if (runs.some((x) => namesOf(x).split(',').sort().join() !== namesOf(game).split(',').sort().join())) fail(GAME, 'an uncaught exception does not have every question of the bank, once');
if (namesOf(runs[0]) === namesOf(runs[1]) || namesOf(runs[0]) !== namesOf(Bank.mixed(game, 'a'))) fail(GAME, 'the order of an uncaught exception has to depend on its seed, and only on it');
for (const [i, list] of runs.entries()) {
  const units = new Set(list.slice(0, 40).map((q) => course.lessons[q.lesson].unit)).size, all = new Set(game.map((q) => course.lessons[q.lesson].unit)).size;
  if (units !== all) fail(GAME, `the first 40 questions of an uncaught exception (${i}) are of ${units} units, and the bank has ${all}`);
}
// The ranks: from nothing to everything, each one asks for more than the one before, and whatever is
// mastered and passed there is one.
const ranks = Bank.ranks(game.length), FORMS_DUE = Object.keys(Forms.forms).length;
if (ranks.length !== 6 || !ranks.every((x) => both(x.name))) fail(GAME, 'needs its six ranks, each with its name in both languages');
if (ranks[0].mastered !== 0 || ranks[0].forms !== 0) fail(GAME, 'the first rank has to ask for nothing');
if (ranks.at(-1).mastered !== game.length || ranks.at(-1).forms !== FORMS_DUE) fail(GAME, `the last rank asks for ${ranks.at(-1).mastered} questions and ${ranks.at(-1).forms} forms, and there are ${game.length} and ${FORMS_DUE}`);
ranks.forEach((x, i) => {
  if (i && (x.mastered <= ranks[i - 1].mastered || x.forms < ranks[i - 1].forms)) fail(GAME, `rank ${i + 1}, ${x.name.en}, does not ask for more than the one before`);
  if (Bank.rankAt(ranks, x.mastered, x.forms) !== i) fail(GAME, `whoever has exactly what rank ${i + 1}, ${x.name.en}, asks for does not have that rank`);
  if (x.mastered && Bank.rankAt(ranks, x.mastered - 1, FORMS_DUE) !== i - 1) fail(GAME, `whoever lacks one question for rank ${i + 1}, ${x.name.en}, does not have the one before`);
});
for (let n = 0; n <= game.length; n++) for (let k = 0; k <= FORMS_DUE; k++) if (!ranks[Bank.rankAt(ranks, n, k)]) fail(GAME, `with ${n} questions mastered and ${k} forms passed there is no rank`);

// The exam room. A sheet with a known result, on questions that are only what the score reads: the
// first ones right until the exam is passed by one, one with half its answer, one with an option too
// many, one wrong and the rest blank.
vm.runInNewContext(read('assets/exam-room.js'), world, { filename: 'assets/exam-room.js' });
const Room = world.window.JavaExamRoom, ROOM = 'assets/exam-room.js';
const sheet = Object.entries(Forms.plan).flatMap(([id, n]) => Array.from({ length: n }, (_, i) => ({ id: `${id}-${i + 1}`, counts: id, topic: topicOf(id), right: i % 2 ? [1, 3] : [2] })));
const pass = Room.needed(exam), answers = {};
sheet.slice(0, pass).forEach((q) => (answers[q.id] = [...q.right].reverse()));
const pairs = sheet.slice(pass).filter((q) => q.right.length === 2), single = sheet.slice(pass).find((q) => q.right.length === 1);
answers[pairs[0].id] = [1];
answers[pairs[1].id] = [1, 2, 3];
answers[single.id] = [0];
const known = Room.score(sheet, answers, exam), less = Room.score(sheet, { ...answers, [sheet[0].id]: [0] }, exam);
const wants = (what, is, was) => is !== was && fail(ROOM, `the score of the known sheet: ${what} is ${is}, and it has to be ${was}`);
wants('how many are needed', pass, Math.ceil((exam.pass / 100) * exam.questions));
wants('right', known.right, pass);
wants('the total', known.total, exam.questions);
wants('the percentage', known.percent, Math.floor((pass / exam.questions) * 100));
wants('whether it passes', known.pass, true);
wants('whether it passes with one less', less.pass, false);
wants('right with one less', less.right, pass - 1);
wants('without a whole answer', known.blank, exam.questions - pass - 1);
wants('wrong or blank', known.missed.length, exam.questions - pass);
wants('the sum of the topics', known.topics.map((x) => `${x.right}/${x.total}`).join(), exam.topics.map((x) => sheet.filter((q) => q.topic === x.id)).map((list) => `${list.filter((q) => sheet.indexOf(q) < pass).length}/${list.length}`).join());
wants('the sum of the objectives', known.topics.flatMap((x) => x.objectives).reduce((n, o) => n + o.right, 0), pass);
wants('right with everything blank', Room.score(sheet, {}, exam).right, 0);

// What the entrance offers, drawn as the browser draws it, with the forms that are offered today and with
// all of them; and what an earlier version kept, read by this one.
const before = { v: 1, xp: 70, q: { 'one/q1': { n: 2, day: '2026-12-01' } }, cards: { 'one/c1': '2026-12-01' }, boss: { 1: { tries: 1, won: true } }, round: null, english: true };
const entrance = (formsIndex, lang) => {
  const own = { window: { addEventListener: () => {}, JAVA_BANK_INDEX: load('assets/bank/index.js', 'JAVA_BANK_INDEX'), JAVA_FORMS_INDEX: formsIndex, JAVA_EXAM: exam }, document: { body: { dataset: {} } }, location: { search: '' }, URLSearchParams, localStorage: { getItem: () => JSON.stringify(before), setItem: () => {} } };
  for (const f of ['bank', 'practice']) vm.runInNewContext(read(`assets/${f}.js`), own, { filename: `assets/${f}.js` });
  const none = () => '', said = (x) => x[lang];
  return own.window.JavaPractice({ t: (en, es) => (lang === 'es' ? es : en), L: said, e: (x) => String(x), gloss: (x) => x, course, refs, prefix: '', lang: () => lang, theme: () => 'light', link: none, coverageLink: none, render: none, modelOf: none, address: none }).screen();
};
for (const lang of ['en', 'es']) {
  for (const [offers, set] of [[formIndex, 'today'], [Object.fromEntries(Object.keys(Forms.forms).map((x) => [x, { questions: due }])), 'with every form offered']]) {
    let screen;
    try {
      screen = entrance(offers, lang);
    } catch (e) {
      fail('assets/practice.js', `the entrance in ${lang} cannot be drawn: ${e.message}`);
      continue;
    }
    for (const form of Object.keys(Forms.forms)) {
      const shows = screen.includes(`exam-form-${form}.html`) || new RegExp(`(form|de examen) ${form.toUpperCase()}\\b`).test(screen);
      if (shows !== !!offers[form]) fail('assets/practice.js', `${set}, the entrance in ${lang} ${shows ? 'names' : 'does not name'} form ${form.toUpperCase()}, which ${offers[form] ? 'can' : 'cannot'} be offered`);
    }
    if (!screen.includes('practice-course.html') || !ranks.every((x) => screen.includes(x.name[lang]) && (!x.mastered || screen.includes(String(x.mastered))))) fail('assets/practice.js', `the entrance in ${lang} does not lead to the page of the whole course, or does not say what each rank asks for`);
  }
}
const old = { window: {}, localStorage: { getItem: () => JSON.stringify(before) } };
vm.runInNewContext(read(GAME), old);
const asRead = old.window.JavaBank.load();
for (const [k, v] of Object.entries(before)) if (JSON.stringify(asRead[k]) !== JSON.stringify(v)) fail(GAME, `what an earlier version kept in ${k} is read as ${JSON.stringify(asRead[k])}`);
// A part that is damaged is read as an empty one, and the others stay.
const fresh = { window: {}, localStorage: { getItem: () => null } };
vm.runInNewContext(read(GAME), fresh);
const emptied = fresh.window.JavaBank.load();
for (const [k, v] of Object.entries({ q: null, xp: null, cards: 7, boss: null, round: { mode: 'round' }, nightly: null, uncaught: { run: {} }, exams: null })) {
  const hurt = { window: {}, localStorage: { getItem: () => JSON.stringify({ ...before, [k]: v }) } };
  vm.runInNewContext(read(GAME), hurt);
  const now = hurt.window.JavaBank.load();
  if (JSON.stringify(now[k]) !== JSON.stringify(emptied[k])) fail(GAME, `a damaged ${k} is read as ${JSON.stringify(now[k])}, and it has to be read as an empty one`);
  for (const x of Object.keys(before)) if (x !== k && JSON.stringify(now[x]) !== JSON.stringify(before[x])) fail(GAME, `with a damaged ${k}, what was kept in ${x} is lost`);
}
// The pages: one for each form that is offered, none for the others, and the one of the whole course.
for (const form of Object.keys(Forms.forms)) {
  const page = `exam-form-${form}.html`, there = fs.existsSync(rel(page));
  if (there !== !!formIndex[form]) fail(page, there ? 'is the page of an exam form that is not published; run node scripts/build.mjs' : 'is missing, and its form is published; run node scripts/build.mjs');
}
if (!fs.existsSync(rel('practice-course.html')) || !banks.every((f) => read('practice-course.html').includes(f))) fail('practice-course.html', 'is missing, or does not have every file of the bank; run node scripts/build.mjs');
// The coverage matrix, as its page counts it (assets/coverage.js), against the course counted here.
const matter = { window: {} };
for (const f of ['coverage-data', 'coverage']) vm.runInNewContext(read(`assets/${f}.js`), matter);
const matrix = matter.window.JavaCoverage.count(course, exam, index, matter.window.JAVA_COVERAGE_DATA);
for (const o of matrix.topics.flatMap((t) => t.objectives)) {
  // An objective with no bank of its own is trained in the lessons that teach it with others.
  const teach = [...o.own, ...o.also], where = `coverage matrix, objective ${o.id}`;
  if (!teach.length) fail(where, 'has no lesson');
  if (!teach.some((r) => r.programs.length)) fail(where, 'has no lab program');
  if (!teach.some((r) => r.bank.length)) fail(where, 'has no question of the bank');
}
for (const l of course.lessons) {
  const at = matrix.topics.flatMap((t) => t.objectives.filter((o) => o.own.some((r) => r.lesson.id === l.id))).length + matrix.before.filter((r) => r.lesson.id === l.id).length;
  if (at !== 1) fail('coverage matrix', `counts lesson ${l.id} ${at} times`);
  const kept = matter.window.JAVA_COVERAGE_DATA.lessons[l.id], main = Bank.lessons[l.id]?.objective ?? null;
  if (kept?.objective !== main) fail('assets/coverage-data.js', `has objective ${kept?.objective} for lesson ${l.id}, and its bank goes to ${main}; run node scripts/build.mjs`);
}
const whole = { lessons: course.lessons.length, programs: course.lessons.reduce((n, l) => n + (folders.get(`labs/lessons/${String(l.id).padStart(2, '0')}`) ?? []).length, 0), questions, bank: bankQuestions, traps: bankTraps, cards: bankCards };
for (const [k, n] of Object.entries(whole)) if (matrix.total[k] !== n) fail('coverage matrix', `adds up to ${matrix.total[k]} ${k}, and the course has ${n}`);
if (!fs.existsSync(rel('coverage.html')) || !read('assets/app.js').includes('href="${coverageLink()}"') || !read('assets/practice.js').includes('${kit.coverageLink()}')) fail('coverage.html', 'is missing, or the page of the exam or the entrance of the exam layer does not link it');
if (!fs.existsSync(rel('practice.html')) || !read('assets/app.js').includes('${practiceLink()}')) fail('practice.html', 'is missing, or the home page does not link it');

// 6. The big picture. The shared engine validates its data; what it says of memory is compared
//    with the recordings, and every lesson and command it names with the lessons.
const bp = { window: {} };
for (const name of ['curriculum', 'figures', 'glossary', 'memory', 'fragments', 'traces/00', 'traces/01', 'traces/03', 'traces/08', 'traces/27', 'traces/28', 'traces/picture', 'traces/bytecode', 'lupas', 'big-picture-data', 'big-picture']) vm.runInNewContext(read(`assets/${name}.js`), bp);
const { BIG_PICTURE: picture, BigPicture: engine } = bp.window;
const commandsOf = (slug) => new Set((course.lessons.find((l) => l.slug === slug)?.lab ?? []).flatMap((s) => s.command.split('\n').map((x) => x.trim())));
const at = 'assets/big-picture-data.js';
for (const e of engine.validate(picture, bp.window.JAVA_COURSE, { icons: engine.icons() })) fail(at, e);
(function slugsOnly(node, where) {
  if (Array.isArray(node)) return node.forEach((x, i) => slugsOnly(x, `${where}[${i}]`));
  if (!node || typeof node !== 'object') return;
  for (const [k, v] of Object.entries(node)) {
    if (k !== 'lesson' && k !== 'lessons') slugsOnly(v, `${where}.${k}`);
    else for (const s of [].concat(v)) if (!written.has(s)) fail(at, `${where} sends to ${s}, which is not the slug of a written lesson`);
  }
})({ zones: picture.zones, nodes: picture.nodes, items: picture.items, journeys: picture.journeys }, 'picture');
// What every step of a magnifier says of memory, compared with its step of the recording.
const look = picture.lupas.look;
let facts = 0;
for (const [id, m] of Object.entries(picture.lupas))
  m.steps.forEach((s, i) => {
    if (!s.run) return;
    const where = `assets/lupas.js ${id}, step ${i + 1}`, t = traces[s.run.key];
    const step = s.run.step === undefined ? null : t.steps[s.run.step];
    for (const [p, v] of Object.entries(s.run.sees)) {
      facts++;
      const real = step ? look(step, p) : t.errors[0].message;
      if (real !== v) fail(where, `says that ${p} is ${JSON.stringify(v)} and the recording has ${JSON.stringify(real)}`);
    }
  });
// The lines a text names: "line 4", "lines 5 and 6". The last one is the line that has just run.
const linesOf = (text) => [...text.matchAll(/\b(?:lines?|líneas?) (\d+)(?: (?:and|y) (\d+))?/gi)].flatMap((m) => (m[2] ? [Number(m[1]), Number(m[2])] : [Number(m[1])]));
let recorded = 0;
for (const j of picture.journeys)
  j.stops.forEach((s, i) => {
    const where = `${at} journey ${j.id} stop ${i + 1}`;
    if (s.lab && !commandsOf(s.lesson).has(s.lab)) fail(where, `shows a command that its lesson does not give: ${s.lab}`);
    if (s.lab && s.tag !== 'lab') fail(where, 'shows a command and is not tagged lab');
    const run = s.lupa && picture.lupas[s.lupa[0]]?.steps[s.lupa[1]]?.run;
    if (!run) return;
    recorded++;
    const t = traces[run.key], line = run.step === undefined ? t.errors[0].line : run.line;
    const en = linesOf(s.text.en), es = linesOf(s.text.es);
    if (en.join() !== es.join()) fail(where, `names lines ${en} in English and ${es} in Spanish`);
    if (line > 0 && !en.includes(line)) fail(where, `opens the recording after line ${line} and names ${en.length ? 'line ' + en : 'no line'}`);
    for (const n of [...en, ...es]) if (n > t.source.length) fail(where, `names line ${n}, and ${t.file} has ${t.source.length}`);
  });
for (const id of Object.keys(picture.lupas)) if (!picture.journeys.some((j) => j.stops.some((s) => s.lupa?.[0] === id))) fail('assets/lupas.js', `no stop opens the magnifier ${id}`);
// The instant of the scene: every frame, field, element, literal, wrapper and static field drawn.
const scene = traces[picture.instant.program], now = scene.steps[memory.stepOf(scene, { after: picture.instant.after })];
const shownAs = (v) => {
  const o = typeof v === 'string' && v[0] === '@' && now.heap.find((x) => '@' + x.id === v);
  if (!o) return v;
  return '→ ' + (o.items ? o.type.replace('[]', `[${o.items.length}]`) : o.text !== undefined && !o.fields ? `"${o.text}"` : o.type === 'Integer' ? o.fields[0][2] : o.type);
};
const drawn = (node, lane = 0) => picture.nodes[node].lanes[lane].cells.map((c) => `${c.top}=${c.text}`).join(' ');
const same = (what, drawing, real) => drawing === real || fail(at, `the scene draws ${what} as ${drawing} and the recording has ${real}`);
same('the frames', picture.nodes.stack.lanes.map((l) => l.name).join(' '), now.stack.map((f) => f.method).join(' '));
now.stack.forEach((f, i) => same(`the frame of ${f.method}`, drawn('stack', i), f.vars.map((v) => `${v[0]}=${shownAs(v[2])}`).join(' ')));
const one = (test) => now.heap.find(test);
same('the object', drawn('object'), one((o) => o.type === 'Book').fields.map((f) => `${f[0]}=${shownAs(f[2])}`).join(' '));
same('the array', drawn('array'), one((o) => o.items).items.map((v, k) => `${k}=${v}`).join(' '));
same('the pool', drawn('pool'), now.heap.filter((o) => o.pool).map((o) => `String="${o.text}"`).join(' '));
for (const o of now.heap.filter((x) => x.cache)) if (!picture.nodes.cache.lanes[0].cells.some((c) => c.text === o.fields[0][2])) fail(at, `the scene does not draw the Integer ${o.fields[0][2]} of the cache`);
same('the classes', picture.nodes.classes.table.rows.map((r) => r.join(' ')).join(), now.statics.map((k) => `${k[0]}.${k[1]} ${k[2]} ${k[3]}`).join());
// The table of the primitive types: eight rows, and ranges that are the ones of their bits.
const types = picture.nodes.primitives.table;
if (types.rows.length !== 8) fail(at, `the table of the primitive types has ${types.rows.length} rows`);
for (const [type, bits] of [['byte', 8n], ['short', 16n], ['int', 32n], ['long', 64n]]) {
  const top = 2n ** (bits - 1n), range = `-${top} to ${top - 1n}`, f = types.fields.find((x) => x[0] === type), row = types.rows.find((x) => x[0] === type);
  if (f[1].en !== range || (type !== 'long' && row[3].en !== range) || row[1] !== String(bits)) fail(at, `the range of ${type} is ${range}`);
}
// The examples inside the pieces come from recordings: the text of Hello.java and what javap printed
// for it, with the JDK of the course; the examples of javac, from the programs of fragments/picture.
const javap = bp.window.JAVA_BYTECODE?.['00/Hello'];
if (!javap) fail('assets/traces/bytecode.js', 'has no bytecode of 00/Hello; run node scripts/verify.mjs');
else {
  if (javap.jdk !== course.jdk) fail('assets/traces/bytecode.js', `was written with JDK ${javap.jdk}; the course pins ${course.jdk}`);
  if (javap.sha256 !== sha(read('models/00/Hello.java'))) fail('assets/traces/bytecode.js', 'is behind models/00/Hello.java; run node scripts/verify.mjs');
}
const source = picture.nodes.source.table.rows.map((r) => r[1].replace(/\u2800/g, ' ')).join('\n');
if (source !== read('models/00/Hello.java').replace(/\r\n/g, '\n').trimEnd()) fail(at, 'the source file does not show the text of models/00/Hello.java');
const code = picture.nodes.classfile.table;
if (!code.rows.length || code.rows.some((r) => !r[0])) fail(at, 'the class file shows no bytecode, or an instruction without its line');
for (const [, , op] of code.rows) if (!code.fields.some((f) => f[0].split(/[ ,]+/).includes(op.split(' ')[0]))) fail(at, `the card of the bytecode does not explain ${op.split(' ')[0]}`);
const checks = picture.nodes.compiler.table;
if (checks.rows.length !== checks.proofs.length || checks.rows.some((r) => !r[1])) fail(at, 'every check of javac needs its example');
for (const [key, from, to] of checks.proofs) {
  const r = results.get(key);
  if (!r) fail(at, `the example ${key} of javac has no recorded program`);
  else if (r.kind === 'compile-error' ? r.errors.some((e) => e.line < from || e.line > to) : r.kind !== 'prints') fail(at, `${key} ${r.kind === 'compile-error' ? `fails outside lines ${from} to ${to}` : r.kind}: the scene shows the lines that javac refused, or a call and what it printed`);
}
if (!picture.nodes.console.table.rows.length || !picture.nodes.launcher.table.rows.length) fail(at, 'the console and the launcher show what their programs printed');
if (!refs.picture?.length || refs.picture.some(([title, url, day]) => !title || !/^https:\/\//.test(url) || !/^\d{4}-\d{2}-\d{2}$/.test(day))) fail('assets/reference.js', 'needs the sources of the big picture, each with its address and the day it was read');
if (!fs.existsSync(rel('big-picture.html')) || !read('big-picture.html').includes('<noscript>')) fail('big-picture.html', 'is missing; run node scripts/build.mjs');
if (!read('assets/app.js').includes('${pictureLink()}')) fail('assets/app.js', 'the home page does not link the big picture');
const stops = picture.journeys.reduce((n, j) => n + j.stops.length, 0);

for (const a of alikes) console.log(`NOTE  ${a}`);
if (failures.length > 0) {
  for (const f of failures) console.error('FAIL  ' + f);
  console.error(`\n${failures.length} problem${failures.length === 1 ? '' : 's'} found.`);
  process.exit(1);
}
for (const n of formNotes) console.log(n);
console.log(`PASS: ${text.size} text files, ${course.lessons.length} of ${all.length} lessons written in ${course.units.length} units, ${ids.size} objectives of the exam covered, ${questions} checkpoint questions, ${fragments} programs in ${folders.size} folders with a record of JDK ${course.jdk}. Exam layer: ${bankQuestions} questions of the bank, ${bankTraps} traps and ${bankCards} review cards in ${layer.length} lessons. Big picture: ${Object.keys(picture.nodes).length} pieces, ${picture.journeys.length} journeys, ${stops} stops (${recorded} on a recording), ${Object.keys(picture.lupas).length} magnifiers with ${Object.values(picture.lupas).reduce((n, m) => n + m.steps.length, 0)} steps, ${facts} statements compared with the recordings.`);

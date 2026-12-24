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
   Of the exam layer (assets/bank) it fails when a question has no record, when its right options
   are not the ones the record gives, when it lacks a feedback, a trap of the catalog, its source or
   one of the two languages, when the right option can be guessed by its length or its place, when a
   lesson does not have the questions of the plan, and when a fragment is there twice, or is the one
   of a checkpoint question.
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
if (!read('labs/compose.yaml').includes(`image: ${kitImage}`)) fail('labs/compose.yaml', `does not use the image ${kitImage}`);
if (!read('labs/Dockerfile').split('\n').includes(`FROM ${course.image}`)) fail('labs/Dockerfile', `does not start from ${course.image}`);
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
const treeOf = (key) => (/^(control|bank|traps)\//.test(key) ? 'fragments' : 'models');
// A recording is another run of a program that has a record: same text, same JDK, same end.
for (const [key, t] of Object.entries(traces)) {
  const where = `assets/traces (${key})`;
  const r = results.get(treeOf(key) === 'fragments' ? key : 'models/' + key);
  if (!r) {
    fail(where, 'is the recording of a program that has no record; run node scripts/verify.mjs');
    continue;
  }
  if (t.jdk !== course.jdk) fail(where, `was recorded with JDK ${t.jdk}; the course pins ${course.jdk}`);
  // The recording of a folder is its commands: what each one printed is what its record says, and the graph is of the modules its files declare.
  if (t.project) {
    const at = `${treeOf(key)}/${key}`, dir = rel(at);
    // It has been said: run.txt chooses a file that is not there.
    if (chosenOf(dir).some((f) => !files.includes(`${at}/${f}`))) continue;
    if (t.sha256 !== r.sha256 || t.source.join('\n') !== textOf(dir, chosenOf(dir)) || t.others.join() !== filesOf(dir).filter((f) => !chosenOf(dir).includes(f)).join()) fail(where, 'is behind its program; run node scripts/verify.mjs');
    const ran = t.steps.slice(1).map(({ run, exit, out }) => ({ run, exit, out }));
    if (JSON.stringify(ran) !== JSON.stringify(r.runs)) fail(where, 'does not say of each command what its record says');
    for (const [n, l] of t.source.entries()) if (l.length > 42) fail(where, `line ${n + 1} has ${l.length} characters, and the drawing holds 42`);
    if (t.source.length > 20) fail(where, `shows ${t.source.length} lines, and the drawing holds 20: choose its files in run.txt, with # show`);
    if (ran.map((x) => x.run).join('\n') !== runOf(dir).join('\n')) fail(where, 'does not run the commands of run.txt');
    for (const f of filesOf(dir).filter((x) => x.endsWith('module-info.java'))) {
      const own = read(`${at}/${f}`), name = /module\s+([\w.]+)/.exec(own)[1], m = t.declared.find((x) => x.name === name);
      const said = (word) => [...own.matchAll(new RegExp(`^\\s*${word}\\s+(?:transitive\\s+|static\\s+)?([\\w.]+)`, 'gm'))].map((x) => x[1]).sort().join();
      if (!m || ['requires', 'exports', 'opens', 'provides', 'uses'].some((word) => said(word) !== m[word].map((x) => (Array.isArray(x) ? x[0] : x)).sort().join())) fail(where, `does not draw what ${f} declares`);
    }
    continue;
  }
  if (sha(t.source.join('\n') + '\n') !== r.sha256) fail(where, 'is behind its program; run node scripts/verify.mjs');
  const end = t.kind === 'runs' ? t.steps[t.steps.length - 1] : null;
  const kind = t.kind === 'compile-error' ? 'compile-error' : end?.exception ? 'throws' : end?.stuck ? 'timeout' : r.kind === 'exit' ? 'exit' : 'prints';
  if (end?.stuck) endless.delete(`${treeOf(key)}/${key}.java`);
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
const shown = { ...load('assets/fragments.js', 'JAVA_FRAGMENTS'), ...load('assets/fragments-bank.js', 'JAVA_FRAGMENTS') };
for (const [key, r] of results) {
  if (!/^(control|bank|traps|exam|picture)\//.test(key)) continue;
  if (!shown[key] || shown[key].kind !== r.kind || sha(shown[key].code + '\n') !== r.sha256) fail('assets/fragments.js', `is behind ${key}; run node scripts/build.mjs`);
}

// The exam layer: the traps, the cards and the bank of each lesson that has them (assets/bank/NN.js).
const banks = files.filter((f) => /^assets\/bank\/\d\d\.js$/.test(f)).sort();
for (const f of ['assets/bank.js', ...banks]) vm.runInNewContext(read(f), world);
const Bank = world.window.JavaBank, layer = Object.values(Bank.lessons);
const ruled = (at, key) => {
  const [title, url, day] = refs.rules[key] ?? [];
  if (!title || !/^https:\/\/(docs\.oracle\.com\/|dev\.java\/|openjdk\.org\/jeps\/)/.test(url) || !/^\d{4}-\d{2}-\d{2}$/.test(day)) fail(at, `names the source ${key}, which assets/reference.js does not have with its title, its official address and the day it was read`);
};
// The drawing a question or a trap opens, checked as the scene of a lesson.
const drawing = (at, lesson, key, see) => {
  const own = models[lesson.visual] ?? {}, show = see?.show ?? own.asks?.[key] ?? own.show;
  models[key] = { show, scenes: [{ program: key }] };
  for (const p of memory.problems(key, models[key], () => (see?.after === undefined ? [] : [see]))) fail(at, p);
};
const used = new Set(), trapIds = new Set(), bankIds = new Set();
let bankQuestions = 0, bankTraps = 0, bankCards = 0;
const places = (at, list) => {
  const n = [];
  for (const q of list) for (const i of q.right) n[i] = (n[i] ?? 0) + 1;
  const total = n.reduce((a, b) => a + (b ?? 0), 0), most = Math.max(...n.map((x) => x ?? 0));
  if (most > total / 3) fail(at, `has ${most} of its ${total} right options in place ${String.fromCharCode(65 + n.indexOf(most))}: no place can have more than a third`);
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
    if (!both(q.stem)) fail(at, 'needs its stem in both languages');
    if (!l.traps.some((x) => x.id === q.trap)) fail(at, `sets the trap ${q.trap}, which its lesson does not have in the catalog`);
    if (!q.source.length) fail(at, 'has no source');
    q.source.forEach((s) => ruled(at, s));
    if (q.options.length < 4 || q.options.length > 6) fail(at, `has ${q.options.length} options; a question of the bank has from four to six`);
    if (!q.right.length || q.right.length === q.options.length) fail(at, 'needs at least a right option and a wrong one');
    const own = results.get(q.fragment);
    if (own) {
      used.add(q.fragment);
      drawing(at, lesson, q.fragment, q.see);
    } else if (!q.options.every((o) => o.is?.ran)) fail(at, `has no record of ${q.fragment}; run node scripts/verify.mjs`);
    q.options.forEach((o, i) => {
      const L = String.fromCharCode(65 + i);
      if (!both(o.text)) fail(at, `option ${L} needs its text in both languages`);
      if (!both(o.feedback)) fail(at, `option ${L} has no feedback in both languages`);
      if (!o.is) return fail(at, `option ${L} states nothing that can be compared, and names no source`);
      if (o.is.cites) return ruled(at, o.is.cites);
      const key = Bank.fragmentOf(q, o), r = results.get(key);
      if (o.is.ran) {
        used.add(key);
        if (!r) return fail(at, `option ${L} has no record of ${key}; run node scripts/verify.mjs`);
        drawing(at, lesson, key, o.is);
      }
      if (r && Bank.agrees(o.is, r, traces[key], memory) !== q.right.includes(i)) fail(at, `${q.right.includes(i) ? 'marks as right option ' + L + ', and' : 'does not mark as right option ' + L + ', and'} ${key} did ${JSON.stringify({ kind: r.kind, out: r.out, exception: r.exception })}`);
    });
    if (q.kind === 'result' && !(q.options.some((o) => o.is?.kind === 'compile-error') && q.options.some((o) => o.is?.kind === 'throws'))) fail(at, 'asks for the result, so its options have to include that it does not compile and that it throws an exception');
    for (const lang of ['en', 'es']) {
      const long = (i) => q.options[i].text?.[lang]?.length ?? 0, most = Math.max(...q.right.map(long));
      if (!q.options.some((_, i) => !q.right.includes(i) && long(i) >= most)) fail(at, `its right option is the longest one in ${lang}`);
      const said = { 2: { en: 'two', es: 'dos' }, 3: { en: 'three', es: 'tres' } }[q.right.length]?.[lang];
      if (q.right.length > 1 && !q.stem?.[lang]?.includes(said)) fail(at, `does not say in ${lang} how many options are right`);
    }
  }
  places(where, l.bank);
}
if (layer.length) places('assets/bank', layer.flatMap((l) => l.bank));
for (const key of results.keys()) if (/^(bank|traps)\//.test(key) && !used.has(key)) fail(`fragments/${key}.java`, 'is used by no question and no trap');
// The same code twice, or code of a checkpoint in the bank: what changes is only the spaces.
const codes = new Map(), kinds = ['control', 'bank', 'exam', 'traps'];
for (const key of kinds.flatMap((kind) => [...results.keys()].filter((k) => k.startsWith(kind + '/')))) {
  const same = shown[key]?.code.replace(/\bclass \w+(?= \{\n  (?:public )?static)/, 'class').replace(/\s+/g, '');
  if (same && codes.has(same)) fail(`fragments/${key}`, `is the same code as ${codes.get(same)}`);
  else codes.set(same, key);
}
const index = load('assets/bank/index.js', 'JAVA_BANK_INDEX');
for (const l of layer) {
  const x = index.lessons[l.number];
  if (JSON.stringify([x?.slug, x?.questions, x?.traps.map((y) => [y.id, y.name.en, y.name.es]), x?.cards]) !== JSON.stringify([l.slug, l.bank.map((q) => q.id), l.traps.map((y) => [y.id, y.name.en, y.name.es]), l.cards.length])) fail('assets/bank/index.js', `is behind lesson ${l.number}; run node scripts/build.mjs`);
  if (!fs.existsSync(rel(`practice-unit-${course.lessons[l.number]?.unit}.html`))) fail('assets/bank', `lesson ${l.number} has no page of its unit; run node scripts/build.mjs`);
}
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

if (failures.length > 0) {
  for (const f of failures) console.error('FAIL  ' + f);
  console.error(`\n${failures.length} problem${failures.length === 1 ? '' : 's'} found.`);
  process.exit(1);
}
console.log(`PASS: ${text.size} text files, ${course.lessons.length} of ${all.length} lessons written in ${course.units.length} units, ${ids.size} objectives of the exam covered, ${questions} checkpoint questions, ${fragments} programs in ${folders.size} folders with a record of JDK ${course.jdk}. Exam layer: ${bankQuestions} questions of the bank, ${bankTraps} traps and ${bankCards} review cards in ${layer.length} lessons. Big picture: ${Object.keys(picture.nodes).length} pieces, ${picture.journeys.length} journeys, ${stops} stops (${recorded} on a recording), ${Object.keys(picture.lupas).length} magnifiers with ${Object.values(picture.lupas).reduce((n, m) => n + m.steps.length, 0)} steps, ${facts} statements compared with the recordings.`);

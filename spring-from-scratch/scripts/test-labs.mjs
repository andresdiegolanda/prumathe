/* Runs the labs as a lesson tells them, and compares what each step says with what comes out:
     node scripts/test-labs.mjs                every written lesson, with Docker
     node scripts/test-labs.mjs --lesson 15    one lesson
     node scripts/test-labs.mjs --runner jdk   with the JDK 17 of this machine, not with Docker
   Each line quoted by a step has to be in the output, in the same order, and the experiment has to
   end well. A line is compared whole, with its indentation and with its level, INFO or WARN, if it is
   of a log; only the spaces at its end do not count. A step that starts the application, with app or
   with tool: 'runjar', is tested against it: each path that the step opens in the browser, W(...), has
   to answer its status and have its texts. The experiment that covers a change is run too.
   A case of a practice without a guide is run twice: with the code as it comes it has to fail with the
   lines that the lesson quotes in fails, and with its solution, labs/labNN/solution/, it has to pass.
   Then the whole lab: as it comes every case fails, and with every solution everything passes. The
   folder labs is never changed: a solution goes on a copy, in .qa/stages/. The lines come from the
   lesson itself, through assets/commands.js: there is no second list of commands. What each run printed stays in
   .qa/labs/. It builds the image of the kit, uses the volume with what Maven downloads, and leaves no
   container behind; an application of a lab needs the port 18100, and waits for it while another one
   has it. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { at, two, loadCourse, askedLesson, casesOf, solutionOf, repair } from './lib.mjs';

const only = askedLesson();
const runner = process.argv.includes('--runner') ? process.argv[process.argv.indexOf('--runner') + 1] : 'docker';
const course = loadCourse({ only });
if (!course.commands.RUNNERS.includes(runner)) throw new Error(`--runner is ${course.commands.RUNNERS.join(' or ')}`);
const chosen = only === null ? course.written : [course.lessons[only]].filter((l) => l.content);
if (!chosen.length) throw new Error('No written lesson to test');
fs.mkdirSync(at('.qa/labs'), { recursive: true });

const exec = (line, log, cwd = at('labs')) =>
  new Promise((done) => {
    const [program, ...args] = line.split(' ');
    const p = spawn(program, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (err += d));
    p.on('error', (e) => (err += e.message));
    p.on('close', (code) => {
      out = out.replaceAll('\r\n', '\n');
      if (log) fs.writeFileSync(at('.qa/labs', log), `${line}\n\n${out}\n--- stderr, exit ${code}\n${err}`);
      done({ code, out, err });
    });
  });

const failures = [], notes = [];
let ran = 0, quoted = 0, visited = 0, repaired = 0;
const indent = (s) => s.trimEnd().replace(/^/gm, '      ');
/** Every quoted line is in the output, one after the other. */
function compare(where, wanted, out) {
  const lines = out.split('\n').map((l) => l.trimEnd());
  let from = 0;
  for (const w of wanted) {
    const i = lines.indexOf(w, from);
    if (i < 0) {
      failures.push(`${where}: the step quotes "${w}" and it is not in the output${lines.includes(w) ? ' after the line before it' : ''}. It printed:\n${out.trimEnd().replace(/^/gm, '      ')}`);
      return;
    }
    quoted++;
    from = i + 1;
  }
  const rest = lines.filter((l) => l && !wanted.includes(l) && !/^OK: /.test(l));
  if (wanted.length && rest.length) notes.push(`${where}: it also prints ${rest.slice(0, 12).map((l) => `"${l}"`).join(', ')}${rest.length > 12 ? ` and ${rest.length - 12} lines more` : ''}`);
}

/** The application of a lab, started as the step says, and visited as its reader would. */
async function application(where, l, step, cwd) {
  const line = course.commands.line(step, l.id, runner), name = `spring-from-scratch-app-${two(l.id)}`;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const visits = step.see.filter((o) => o.where === 'browser');
  // What a browser asks for: a page if there is one, and otherwise whatever there is.
  const ask = (o) =>
    fetch('http://127.0.0.1:18100' + o.path, { headers: { Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', ...(o.user ? { Authorization: 'Basic ' + Buffer.from(o.user).toString('base64') } : {}) } }).then(
      async (r) => ({ status: r.status, body: await r.text() }),
      () => null,
    );
  const start = () => exec(line.replace('run --rm', `run --rm -d --name ${name}`), null, cwd);
  let started = await start();
  for (let i = 0; i < 120 && started.code !== 0 && /port is already allocated|address already in use/i.test(started.err); i++) {
    if (i === 0) console.log(`${where}: the port 18100 is busy; waiting for it`);
    await exec(`docker rm -f ${name}`);
    await wait(5000);
    started = await start();
  }
  ran++;
  try {
    if (started.code !== 0) return failures.push(`${where}: ${line} did not start: ${started.err}`);
    let answer = null;
    for (let i = 0; i < 180 && !answer; i++) {
      await wait(1000);
      answer = await ask({ path: visits[0]?.path || '/' });
    }
    if (!answer) failures.push(`${where}: the application did not answer on http://127.0.0.1:18100 in three minutes`);
    else
      for (const o of visits) {
        const got = await ask(o);
        visited++;
        if (got?.status !== o.status) failures.push(`${where}: ${o.path} answers ${got?.status}, and the step says ${o.status}`);
        for (const text of o.text) if (!got?.body.includes(text)) failures.push(`${where}: the answer of ${o.path} does not have "${text}". It is:\n      ${got?.body.slice(0, 600)}`);
      }
    await wait(500);
    const log = await exec(`docker logs ${name}`, `${two(l.id)}-${step.tool || 'run'}.txt`);
    compare(where, step.see.flatMap((o) => o.out), log.out);
  } finally {
    await exec(`docker rm -f ${name}`);
  }
}

/** A copy of the kit with one lab, where the first cases are solved: the folder where a line runs. */
const stages = [];
function stage(l, name, solved) {
  const to = at('.qa/stages', `${process.pid}-${two(l.id)}-${name}`), mine = 'lab' + two(l.id), f = (x) => path.join(to, mine, x);
  stages.push(to);
  fs.cpSync(at('labs'), to, {
    recursive: true,
    filter: (x) => {
      const p = path.relative(at('labs'), x).split(path.sep);
      return !p.includes('target') && (!/^lab\d\d$/.test(p[0]) || p[0] === mine);
    },
  });
  for (const c of solved) {
    const solution = solutionOf(l.id, c);
    if (!solution) throw new Error(`labs/${mine}/solution/${c}.diff does not exist`);
    repair(solution.hunks, (x) => (fs.existsSync(f(x)) ? fs.readFileSync(f(x), 'utf8') : null), (x, text) => fs.writeFileSync(f(x), text));
  }
  return to;
}

if (runner === 'docker') {
  const { code, err } = await exec('docker compose build --quiet');
  if (code !== 0) throw new Error('docker compose build failed:\n' + err);
}
const jobs = [];
for (const l of chosen) {
  const cases = casesOf(l);
  l.content.lab.forEach((s, i) => {
    const where = `${two(l.id)} ${l.slug}, step ${i + 1}`, solved = cases.slice(0, s.after || 0);
    // Where the lines of this step run: the kit, or a copy with the first cases solved.
    const here = () => (solved.length ? stage(l, `step${i + 1}`, solved) : at('labs'));
    if (s.app || s.tool === 'runjar') return jobs.push({ alone: true, go: () => (runner === 'docker' ? application(where, l, s, here()) : notes.push(`${where}: the application is only tested with Docker`)) });
    const wanted = s.see.flatMap((o) => o.out);
    if (s.case) {
      const line = course.commands.line(s, l.id, runner);
      jobs.push({
        go: async () => {
          const before = await exec(line, `${two(l.id)}-${s.case}-as-it-comes-${runner}.txt`, here());
          ran++;
          if (before.code === 0) failures.push(`${where}: ${s.case} passes with the code as it comes: there is nothing to repair`);
          else compare(`${where}, with the code as it comes`, s.fails, before.out);
          const after = await exec(line, `${two(l.id)}-${s.case}-repaired-${runner}.txt`, stage(l, `${s.case}-repaired`, [...new Set([...solved, s.case])]));
          ran++;
          if (after.code !== 0 || !/^OK: lab \d+/m.test(after.out)) return failures.push(`${where}, with its solution: ${line} ended with ${after.code}:\n${indent(after.out + after.err)}`);
          repaired++;
          compare(`${where}, with its solution`, wanted, after.out);
        },
      });
      return;
    }
    if (s.tool)
      jobs.push({
        go: async () => {
          const line = course.commands.line(s, l.id, runner), { code, out, err } = await exec(line, `${two(l.id)}-${s.tool}-${runner}.txt`, here());
          ran++;
          if (code !== 0) failures.push(`${where}: ${line} ended with ${code}:\n${indent(out + err)}`);
          else compare(where, wanted, out);
        },
      });
    const experiments = [...(s.run || s.all ? [[s, wanted, '']] : []), ...(s.change ? [[{ run: s.change.covered }, [], ', its change']] : [])];
    for (const [step, lines, more] of experiments)
      jobs.push({
        go: async () => {
          const line = course.commands.line(step, l.id, runner);
          const { code, out, err } = await exec(line, `${two(l.id)}-${step.run || 'all'}-${runner}.txt`, here());
          ran++;
          if (code !== 0 || !/^OK: lab \d+/m.test(out)) failures.push(`${where}${more}: ${line} ended with ${code}:\n${(out + err).trimEnd().replace(/^/gm, '      ')}`);
          else compare(where + more, lines, out);
        },
      });
    // The other lines, when they are of Docker: that they run and, if the step quotes something, what it says.
    if (s.terminal && runner === 'docker')
      for (const line of course.commands.line(s, l.id, 'docker').split('\n').filter((x) => x.startsWith('docker ')))
        // An application does not end: written like this, there is nothing that visits it and stops it.
        if (course.commands.explain(line)?.kind.endsWith('-app')) failures.push(`${where}: terminal: '${line}' starts an application and was not run; write app: true or tool: 'runjar' instead, with a W(...) for each address`);
        else jobs.push({
          go: async () => {
            const { code, out, err } = await exec(line, `${two(l.id)}-step${i + 1}.txt`);
            ran++;
            if (code !== 0) failures.push(`${where}: ${line} ended with ${code}: ${err}`);
            else compare(where, wanted, out);
          },
        });
  });
  if (cases.length) {
    const me = `${two(l.id)} ${l.slug}`, line = course.commands.line({ all: true }, l.id, runner);
    jobs.push({
      go: async () => {
        const before = await exec(line, `${two(l.id)}-all-as-it-comes-${runner}.txt`);
        ran++;
        for (const name of cases) if (!before.out.includes(`\nFAILED ${name} (`)) failures.push(`${me}: with the code as it comes, ${line} does not say FAILED ${name}`);
        const after = await exec(line, `${two(l.id)}-all-repaired-${runner}.txt`, stage(l, 'all-repaired', cases));
        ran++;
        if (after.code !== 0) failures.push(`${me}: with every solution, ${line} ended with ${after.code}:\n${indent(after.out + after.err)}`);
      },
    });
  }
}

// The first one goes alone and fills the cache of Maven; then several at once. In this machine a JDK
// run compiles in the folder of its lab, so there they go one by one.
const queue = jobs.filter((j) => !j.alone), width = runner === 'docker' ? 6 : 1;
await queue.shift()?.go();
await Promise.all(Array.from({ length: width }, async () => { for (let j; (j = queue.shift()); ) await j.go(); }));
for (const j of jobs.filter((x) => x.alone)) await j.go();
for (const s of stages) fs.rmSync(s, { recursive: true, force: true });

for (const n of notes) console.log('NOTE  ' + n);
if (failures.length || !ran) {
  // In the standard output, as everything else: some terminals lose the other one when they join them.
  for (const f of failures) console.log('FAIL  ' + f);
  console.log(`\n${failures.length} problems in ${ran} runs.`);
  process.exit(1);
}
console.log(`PASS: ${chosen.length} lesson${chosen.length === 1 ? '' : 's'}, ${ran} runs with ${runner === 'docker' ? 'Docker' : 'the JDK of this machine'}, ${quoted} quoted lines found in the output${visited ? `, ${visited} addresses of an application visited` : ''}${repaired ? `, ${repaired} cases that fail as they come and pass with their solution` : ''}.`);

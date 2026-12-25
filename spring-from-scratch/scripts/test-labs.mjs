/* Runs the labs as a lesson tells them, and compares what each step says with what comes out:
     node scripts/test-labs.mjs                every written lesson, with Docker
     node scripts/test-labs.mjs --lesson 15    one lesson
     node scripts/test-labs.mjs --runner jdk   with the JDK 17 of this machine, not with Docker
   Each line quoted by a step has to be in the output, in the same order, and the experiment has to
   end well. A step that starts the application is tested against it: each path that the step opens in
   the browser, W(...), has to answer its status and have its texts. The experiment that covers a change is run too. The lines come from the lesson itself,
   through assets/commands.js: there is no second list of commands. What each run printed stays in
   .qa/labs/. It builds the image of the kit, uses the volume with what Maven downloads, and leaves no
   container behind; an application of a lab needs the port 18100, and waits for it while another one
   has it. */
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { at, two, loadCourse, askedLesson } from './lib.mjs';

const only = askedLesson();
const runner = process.argv.includes('--runner') ? process.argv[process.argv.indexOf('--runner') + 1] : 'docker';
const course = loadCourse({ only });
if (!course.commands.RUNNERS.includes(runner)) throw new Error(`--runner is ${course.commands.RUNNERS.join(' or ')}`);
const chosen = only === null ? course.written : [course.lessons[only]].filter((l) => l.content);
if (!chosen.length) throw new Error('No written lesson to test');
fs.mkdirSync(at('.qa/labs'), { recursive: true });

const exec = (line, log) =>
  new Promise((done) => {
    const [program, ...args] = line.split(' ');
    const p = spawn(program, args, { cwd: at('labs'), stdio: ['ignore', 'pipe', 'pipe'] });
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
let ran = 0, quoted = 0, visited = 0;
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
  if (wanted.length && rest.length) notes.push(`${where}: it also prints ${rest.map((l) => `"${l}"`).join(', ')}`);
}

/** The application of a lab, started as the step says, and visited as its reader would. */
async function application(where, l, step) {
  const line = course.commands.line(step, l.id, runner), name = `spring-from-scratch-app-${two(l.id)}`;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const visits = step.see.filter((o) => o.where === 'browser');
  // What a browser asks for: a page if there is one, and otherwise whatever there is.
  const ask = (o) =>
    fetch('http://127.0.0.1:18100' + o.path, { headers: { Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', ...(o.user ? { Authorization: 'Basic ' + Buffer.from(o.user).toString('base64') } : {}) } }).then(
      async (r) => ({ status: r.status, body: await r.text() }),
      () => null,
    );
  let started = await exec(line.replace('run --rm', `run --rm -d --name ${name}`));
  for (let i = 0; i < 120 && started.code !== 0 && /port is already allocated|address already in use/i.test(started.err); i++) {
    if (i === 0) console.log(`${where}: the port 18100 is busy; waiting for it`);
    await exec(`docker rm -f ${name}`);
    await wait(5000);
    started = await exec(line.replace('run --rm', `run --rm -d --name ${name}`));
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
    const log = await exec(`docker logs ${name}`, `${two(l.id)}-run.txt`);
    compare(where, step.see.flatMap((o) => o.out), log.out);
  } finally {
    await exec(`docker rm -f ${name}`);
  }
}

if (runner === 'docker') {
  const { code, err } = await exec('docker compose build --quiet');
  if (code !== 0) throw new Error('docker compose build failed:\n' + err);
}
const jobs = [];
for (const l of chosen)
  l.content.lab.forEach((s, i) => {
    const where = `${two(l.id)} ${l.slug}, step ${i + 1}`;
    if (s.app) return jobs.push({ alone: true, go: () => (runner === 'docker' ? application(where, l, s) : notes.push(`${where}: the application is only tested with Docker`)) });
    const wanted = s.see.flatMap((o) => o.out);
    const experiments = [...(s.run || s.all ? [[s, wanted, '']] : []), ...(s.change ? [[{ run: s.change.covered }, [], ', its change']] : [])];
    for (const [step, lines, more] of experiments)
      jobs.push({
        go: async () => {
          const line = course.commands.line(step, l.id, runner);
          const { code, out, err } = await exec(line, `${two(l.id)}-${step.run || 'all'}-${runner}.txt`);
          ran++;
          if (code !== 0 || !/^OK: lab \d+/m.test(out)) failures.push(`${where}${more}: ${line} ended with ${code}:\n${(out + err).trimEnd().replace(/^/gm, '      ')}`);
          else compare(where + more, lines, out);
        },
      });
    // The other lines, when they are of Docker: that they run and, if the step quotes something, what it says.
    if (s.terminal && runner === 'docker')
      for (const line of course.commands.line(s, l.id, 'docker').split('\n').filter((x) => x.startsWith('docker ')))
        jobs.push({
          go: async () => {
            const { code, out, err } = await exec(line, `${two(l.id)}-step${i + 1}.txt`);
            ran++;
            if (code !== 0) failures.push(`${where}: ${line} ended with ${code}: ${err}`);
            else compare(where, wanted, out);
          },
        });
  });

// The first one goes alone and fills the cache of Maven; then several at once. In this machine a JDK
// run compiles in the folder of its lab, so there they go one by one.
const queue = jobs.filter((j) => !j.alone), width = runner === 'docker' ? 6 : 1;
await queue.shift()?.go();
await Promise.all(Array.from({ length: width }, async () => { for (let j; (j = queue.shift()); ) await j.go(); }));
for (const j of jobs.filter((x) => x.alone)) await j.go();

for (const n of notes) console.log('NOTE  ' + n);
if (failures.length || !ran) {
  for (const f of failures) console.error('FAIL  ' + f);
  console.error(`\n${failures.length} problems in ${ran} runs.`);
  process.exit(1);
}
console.log(`PASS: ${chosen.length} lesson${chosen.length === 1 ? '' : 's'}, ${ran} runs with ${runner === 'docker' ? 'Docker' : 'the JDK of this machine'}, ${quoted} quoted lines found in the output${visited ? `, ${visited} addresses of an application visited` : ''}.`);

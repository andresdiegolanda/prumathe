/* The suite of the live viewer. Run from anywhere: node scripts/test-visor.mjs      Needs Docker.
   It copies labs/ to a temporary folder, builds the kit and starts the viewer from there, as
   labs/README.md says, with another project name, another image tag and another port, so it does not
   touch a viewer that is up. Then it asks for the page, for the list of programs and for the recording of one program
   of each kind: one that prints, one that an exception cuts, one that does not compile, one with
   threads, one with files, a folder with its commands, and a file of whoever studies, before and
   after editing it. It compares some of them with the recordings of the course. It checks what the
   viewer has to say instead of drawing, for a program that does not end, one with no main and one
   that the recorder cannot do; and what it has to refuse: a file outside lessons, by its name or
   through a link, another origin, another Host, another method, and a second program while one is
   being recorded. That requests left half way do not make it wait. And that what runs there has no
   network, writes nothing in lessons, and leaves neither a process nor a file for the next one; and
   that a viewer that a program has killed comes back. At the end it takes away what it created, and
   nothing else.
   Run scripts/build.mjs first. Node.js only, no packages. */
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.VISOR_TEST_PORT || 18198), PROJECT = 'java-visor-suite', IMAGE = 'java-certification-lab:visor-suite';
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'java-visor-')), labs = path.join(work, 'labs');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
const failures = [];
const ok = (what, right, got = '') => {
  if (right) passed++;
  else failures.push(what);
  console.log(`${right ? 'ok  ' : 'FAIL'} ${what}${right || got === '' ? '' : `: ${typeof got === 'string' ? got : JSON.stringify(got)}`.slice(0, 400)}`);
};
const docker = (args, options = {}) => spawnSync('docker', args, { cwd: labs, encoding: 'utf8', env: { ...process.env, VISOR_PORT: String(PORT) }, ...options });
// With its file said: with the name of a project alone, down forgets the image of a service that never ran.
const compose = (...args) => docker(['compose', '-p', PROJECT, '-f', 'compose.yaml', ...args]);

/** One request, with the headers as they are given: fetch would not let the Host be another one. */
const ask = (method, where, { headers = {}, body } = {}) =>
  new Promise((resolve, reject) => {
    const r = http.request({ host: '127.0.0.1', port: PORT, method, path: where, headers: { Host: `127.0.0.1:${PORT}`, ...headers } }, (answer) => {
      const parts = [];
      answer.on('data', (x) => parts.push(x)).on('end', () => resolve({ status: answer.statusCode, headers: answer.headers, bytes: Buffer.concat(parts), text: Buffer.concat(parts).toString('utf8') }));
    });
    r.on('error', reject);
    r.end(body);
  });
const post = (file, more = '', headers = {}) => ask('POST', '/api/trace', { headers: { 'Content-Type': 'application/json', Origin: `http://127.0.0.1:${PORT}`, ...headers }, body: typeof file === 'string' ? JSON.stringify({ file, more }) : file.raw });
const record = async (file, more) => JSON.parse((await post(file, more)).text);
const last = (t) => t.steps.at(-1);

const shell = (name, command) => `import java.io.File;\n\npublic class ${name} {\n  public static void main(String[] args) throws Exception {\n    boolean before = new File("/tmp/left").exists();\n    new ProcessBuilder("sh", "-c", ${JSON.stringify(command)}).redirectErrorStream(true).redirectOutput(new File("/dev/null")).start();\n    Thread.sleep(500);\n    System.out.println(before);\n  }\n}\n`;
const OWN = (word) => `public class Own {\n  public static void main(String[] args) {\n    String word = "${word}";\n    System.out.println(word);\n  }\n}\n`;
const mine = {
  'Own.java': OWN('mine'),
  'NoMain.java': 'class NoMain {\n  int days;\n}\n',
  // It goes round without leaving its line: nothing cuts it but the time.
  'Endless.java': 'public class Endless {\n  public static void main(String[] args) {\n    while (true) { }\n  }\n}\n',
  'TwoLoops.java': 'public class TwoLoops {\n  public static void main(String[] args) {\n    int n = 0;\n    for (int i = 0; i < 2; i++) for (int j = 0; j < 2; j++) n++;\n    System.out.println(n);\n  }\n}\n',
  'Out.java': 'import java.net.InetSocketAddress;\nimport java.net.Socket;\n\npublic class Out {\n  public static void main(String[] args) {\n    try (Socket s = new Socket()) {\n      s.connect(new InetSocketAddress("1.1.1.1", 443), 3000);\n      System.out.println("out");\n    } catch (java.io.IOException e) {\n      System.out.println("no way out");\n    }\n  }\n}\n',
  // It leaves a file, and a process with a child of its own that hangs from nobody.
  'Leaves.java': shell('Leaves', 'echo x > /tmp/left; setsid sh -c "(while true; do sleep 7771; done) & while true; do sleep 7772; done" &'),
  // It kills everything it can, and the viewer with it.
  'Kills.java': shell('Kills', 'kill -9 -1'),
};

async function suite() {
  const page = await ask('GET', '/');
  ok('the page answers', page.status === 200 && page.text.includes('/visor.js'), page.status);
  ok('with a policy that lets in nothing from outside', /default-src 'none'/.test(page.headers['content-security-policy']) && page.headers['x-content-type-options'] === 'nosniff' && page.headers['x-frame-options'] === 'DENY');
  for (const f of ['visuals.js', 'memory.js']) ok(`its drawing is the one of the course: ${f}`, (await ask('GET', '/course/' + f)).bytes.equals(fs.readFileSync(path.join(root, 'assets', f))));
  for (const f of ['skin.js', 'visor.css', 'visor.js', 'favicon.svg', 'course/lessons.js']) ok(`it serves ${f}`, (await ask('GET', '/' + f)).bytes.equals(fs.readFileSync(path.join(labs, 'visor', f))));

  const { programs, jdk } = JSON.parse((await ask('GET', '/api/programs')).text), context = { window: {} };
  vm.runInNewContext(read('assets/curriculum.js'), context);
  const course = context.window.JAVA_COURSE;
  const inKit = fs.readdirSync(path.join(labs, 'lessons')).flatMap((nn) => fs.readdirSync(path.join(labs, 'lessons', nn)).filter((f) => f.endsWith('.java') || fs.existsSync(path.join(labs, 'lessons', nn, f, 'run.txt'))).map((f) => `${nn}/${f}`)).filter((f) => f !== 'mine/Link.java').sort();
  ok(`it lists the ${inKit.length} programs that are in lessons, and no link`, JSON.stringify([...programs].sort()) === JSON.stringify(inKit), programs.filter((p) => !inKit.includes(p)));
  ok('with the JDK of the course', jdk === course.jdk, jdk);

  // One of each kind, and what each one has to be.
  const kinds = [
    ['one that prints', '01/Arrow.java', '', (t) => last(t).out === '310 Dune\n' && !last(t).exception],
    ['one that an exception cuts', '09/Division.java', 'tape', (t) => last(t).exception?.type === 'java.lang.ArithmeticException'],
    ['one that does not compile, with what javac says', '01/Local.java', '', (t) => t.kind === 'compile-error' && t.errors[0].line === 4 && /might not have been initialized/.test(t.errors[0].message)],
    ['one with threads, a stack for each', '44/Submit.java', 'threads,lambdas', (t) => last(t).threads.length === 3 && /gives 42/.test(last(t).out)],
    ['one with files', '46/Copy.java', 'io', (t) => last(t).files.some((x) => x[0] === 'two.bin')],
    ['a folder, command by command', '49/shop', '', (t) => t.project && t.steps.length > 1 && t.steps.slice(1).every((s) => s.exit === 0)],
    ['a file of whoever studies', 'mine/Own.java', '', (t) => last(t).out === 'mine\n'],
  ];
  for (const [what, file, more, right] of kinds) {
    const a = await record(file, more);
    ok(`it records ${what}: ${file}`, a.ok && right(a.trace), a.ok ? '' : a);
  }
  fs.writeFileSync(path.join(labs, 'lessons', 'mine', 'Own.java'), OWN('edited'));
  ok('and the same file once it is edited', last((await record('mine/Own.java')).trace).out === 'edited\n');

  // The recordings of the course are made with the same recorder: the ones the lessons talk about.
  const recorded = { window: {} };
  for (const f of ['assets/memory.js', 'assets/models.js']) vm.runInNewContext(read(f), recorded);
  for (const nn of ['09', '31', '44']) {
    const lesson = course.lessons[+nn], model = recorded.window.JAVA_MODELS[lesson.visual], look = lesson.lab.flatMap((s) => s.observe).find((o) => o.where === 'visor');
    vm.runInNewContext(read(`assets/traces/lab-${nn}.js`), recorded);
    const a = await record(look.program, [...new Set(recorded.window.JavaMemory.needs(look.show ?? model.show ?? {}))].join(','));
    ok(`${look.program} is recorded as in the course`, a.ok && JSON.stringify(a.trace) === JSON.stringify(recorded.window.JAVA_TRACES[`lab/${look.program.replace(/\.java$/, '')}`]), a.ok ? '' : a);
  }

  // What it says when there is nothing to draw.
  const noMain = await record('mine/NoMain.java');
  ok('one with no main is said', noMain.ok && noMain.trace.kind === 'no-main', noMain);
  const two = await record('mine/TwoLoops.java', 'tape,flow');
  ok('what the recorder cannot do is said, with its line', !two.ok && two.why === 'recorder' && /line 4/.test(two.says), two);
  const out = await record('mine/Out.java');
  ok('a program has no way out to the network', out.ok && last(out.trace).out === 'no way out\n', out.ok ? last(out.trace).out : out);

  // The one that never ends: it is stopped, meanwhile nothing else is recorded, and nothing of it is left.
  const since = Date.now(), endless = record('mine/Endless.java');
  await new Promise((r) => setTimeout(r, 2000));
  const busy = await post('01/Arrow.java');
  ok('while one is being recorded, another one is refused', busy.status === 409 && JSON.parse(busy.text).why === 'busy', busy.text);
  const stopped = await endless, took = Date.now() - since;
  ok(`one that does not end is stopped, and it is said (${(took / 1000).toFixed(0)} s)`, !stopped.ok && stopped.why === 'time' && took < 60_000, stopped);
  const left = compose('exec', '-T', 'recorder', 'sh', '-c', 'cat /proc/[0-9]*/cmdline | tr "\\0" " " | grep -c "[E]ndless"').stdout.trim();
  ok('and nothing of it is left running', left === '0', left);
  ok('after it, another one is recorded', (await record('01/Arrow.java')).ok);

  // Nothing of a program is there for the next one.
  const first = await record('mine/Leaves.java'), again = await record('mine/Leaves.java');
  ok('a file that a program leaves is gone', first.ok && again.ok && last(again.trace).out === 'false\n', again.ok ? last(again.trace).out : again);
  const sleeping = compose('exec', '-T', 'recorder', 'sh', '-c', 'cat /proc/[0-9]*/cmdline | tr "\\0" " " | grep -c "[s]leep 777"').stdout.trim();
  ok('and so are the processes that it leaves', sleeping === '0', sleeping);

  // Requests that never end: the page does not wait for them.
  const half = await Promise.all(Array.from({ length: 20 }, () => new Promise((resolve) => {
    const s = net.connect(PORT, '127.0.0.1', () => s.write(`POST /api/trace HTTP/1.1\r\nHost: 127.0.0.1:${PORT}\r\nContent-Type: application/json\r\nContent-Length: 50\r\n\r\n{`, () => resolve(s)));
    s.on('error', () => {});
  })));
  await new Promise((r) => setTimeout(r, 500));
  ok('20 requests left half way do not make the page wait', await Promise.race([ask('GET', '/').then((a) => a.status === 200, () => false), new Promise((r) => setTimeout(r, 5000, false))]));
  half.forEach((s) => s.destroy());

  // A viewer that a program has killed comes back, with nobody starting it.
  await post('mine/Kills.java').catch(() => null);
  let back = false;
  for (const until = Date.now() + 40_000; !back && Date.now() < until; ) {
    await new Promise((r) => setTimeout(r, 1000));
    back = await Promise.race([record('01/Arrow.java').then((a) => a.ok, () => false), new Promise((r) => setTimeout(r, 10_000, false))]);
  }
  ok('a viewer that a program has killed comes back by itself', back);

  // What it refuses.
  const refused = [
    ['a program that is not there', post('01/Nothing.java'), 404],
    ['a path that goes out with ..', post('../../etc/passwd'), 404],
    ['one that goes out and comes back to another folder', post('../lessons/../../opt/lab/src/course/lab/Lab.java'), 404],
    ['an absolute path', post('/opt/lab/src/course/lab/Lab.java'), 404],
    ['a file that is not a program', post('01/expected.json'), 404],
    ['something the recorder does not know', post('01/Arrow.java', 'nothing'), 400],
    ['a body that is too long', post({ raw: JSON.stringify({ file: 'x'.repeat(9000) }) }), 413],
    ['another content type, the one a form of another page can send', post('01/Arrow.java', '', { 'Content-Type': 'text/plain' }), 415],
    ['another origin', post('01/Arrow.java', '', { Origin: 'https://example.com' }), 403],
    ['the origin of a file opened from the disk', post('01/Arrow.java', '', { Origin: 'null' }), 403],
    ['a request that the browser says comes from another site', ask('GET', '/api/programs', { headers: { 'Sec-Fetch-Site': 'cross-site' } }), 403],
    ['another Host', ask('GET', '/', { headers: { Host: 'example.com' } }), 403],
    ['another Host, asking for a recording', post('01/Arrow.java', '', { Host: `example.com:${PORT}` }), 403],
    ['a recording asked for with GET', ask('GET', '/api/trace?file=01/Arrow.java'), 405],
    ['a page that is not there', ask('GET', '/../compose.yaml'), 404],
    ['a file of the kit through the page', ask('GET', '/course/%2e%2e/%2e%2e/src/course/lab/Lab.java'), 404],
  ];
  for (const [what, answer, status] of refused) {
    const a = await answer;
    ok(`it refuses ${what}`, a.status === status, `${a.status} ${a.text.slice(0, 120)}`);
  }
  if (linked) ok('it refuses a link that goes out of lessons', (await post('mine/Link.java')).status === 404);
  else console.log('--   the link that goes out of lessons was not tried: this system did not let one be made');

  const ports = JSON.parse(docker(['inspect', `${PROJECT}-visor-1`]).stdout)[0].NetworkSettings.Ports['18099/tcp'];
  ok('its port is published on 127.0.0.1 and nowhere else', ports.length === 1 && ports[0].HostIp === '127.0.0.1', ports);
  // Docker gives the machine an address in an internal network too, unless it is asked not to: with it, a program would reach what listens there.
  const inside = JSON.parse(docker(['network', 'inspect', `${PROJECT}_inside`]).stdout)[0], nets = Object.keys(JSON.parse(docker(['inspect', `${PROJECT}-recorder-1`]).stdout)[0].NetworkSettings.Networks);
  ok('the only network of the recorder has no way out, and no address of this machine', nets.length === 1 && nets[0] === inside.Name && inside.Internal && inside.IPAM.Config.every((x) => !x.Gateway), inside.IPAM.Config);
  const mounts = JSON.parse(docker(['inspect', `${PROJECT}-recorder-1`]).stdout)[0].Mounts;
  ok('the recorder has lessons and nothing else of the machine, to read', mounts.length === 1 && mounts[0].Destination === '/lab/lessons' && !mounts[0].RW, mounts);
}

let linked = false, status = 1;
try {
  fs.cpSync(path.join(root, 'labs'), labs, { recursive: true });
  const yaml = path.join(labs, 'compose.yaml');
  fs.writeFileSync(yaml, fs.readFileSync(yaml, 'utf8').replace(/java-certification-lab:[\d.]+/g, IMAGE));
  fs.mkdirSync(path.join(labs, 'lessons', 'mine'));
  for (const [f, text] of Object.entries(mine)) fs.writeFileSync(path.join(labs, 'lessons', 'mine', f), text);
  const built = compose('build');
  if (built.status !== 0) throw new Error(`the kit was not built:\n${built.stdout}${built.stderr}`);
  const up = compose('up', '-d', '--wait', 'visor');
  if (up.status !== 0) throw new Error(`the viewer did not start:\n${up.stdout}${up.stderr}`);
  // Made in a container, so that it is the same link on every system.
  linked = docker(['run', '--rm', '--network', 'none', '-v', `${path.join(labs, 'lessons')}:/lessons`, IMAGE, 'ln', '-s', '/opt/lab/src/course/lab/Lab.java', '/lessons/mine/Link.java']).status === 0;
  await suite();
  status = failures.length ? 1 : 0;
} catch (e) {
  console.error(`FAIL ${e.message}`);
} finally {
  if (fs.existsSync(path.join(labs, 'compose.yaml'))) {
    const down = compose('down', '--rmi', 'all', '--volumes');
    const mine = `label=com.docker.compose.project=${PROJECT}`, left = [['image', 'ls', '-q', '--filter', `reference=${IMAGE}*`], ['ps', '-aq', '--filter', mine], ['network', 'ls', '-q', '--filter', mine]].map((args) => docker(args).stdout.trim()).filter(Boolean);
    ok('it takes away what it created', !left.length, `${left.join(' ')} ${down.stderr.trim().slice(-300)}`);
    if (failures.length) status = 1;
  }
  fs.rmSync(work, { recursive: true, force: true });
}
console.log(status ? `\n${failures.length} of ${passed + failures.length} failed` : `\nPASS: ${passed} of ${passed}`);
process.exit(status);

/* Runs every program of the course with the pinned JDK, writes its record again and records the
   programs of the models step by step.
   Run from anywhere: node scripts/verify.mjs      Needs Docker.
   With folders, it runs only those: node scripts/verify.mjs fragments/bank/48 models/07
   labs/lessons/14. Each one is named from the folder of the course, and a folder above takes the
   ones inside it (fragments/bank). It writes their records and the recordings that come out of
   them, as the whole run does; what the big picture takes besides, the programs recorded again and
   the bytecode, goes with models/picture. A folder that is not there, or has no programs, stops it
   before anything runs. Two runs at a time in two copies of the course do not touch each other:
   each one writes only in its own, and runs the kit that its own labs/ builds.
   It builds the image of the kit. Then, in its container, "lab record" writes expected.json in
   each folder of labs/lessons, of fragments and of models that holds a program (a .java file, or a
   folder with its sources and run.txt, the commands that compile it and run it), and
   "lab traces" writes assets/traces/NN.js from models/NN and assets/traces/KIND-NN.js from
   fragments/KIND/NN, where KIND is control (the checkpoints), bank (the questions of the exam
   layer), traps (the examples of its catalog), form-a or form-b (the questions of the two exam
   forms), and assets/traces/lab-NN.js from the program of labs/lessons/NN that the lesson says to
   look at in the live viewer: what memory holds after each line, and what the panel of that lesson draws besides (how
   the expressions were evaluated, the lines of the decisions and the loops, the
   changes of hour, the classes that are initialized, what the compiler knows of each class, call
   and member), which its model names in assets/models.js. It also compiles the programs whose
   bytecode the big picture shows and writes what javap -c -l prints for them in
   assets/traces/bytecode.js. A file changes only when a result or the JDK changed, so "git diff"
   afterwards shows exactly what moved; scripts/build.mjs and scripts/check.mjs then say whether
   the rest of the course still agrees. Node.js only. */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { isProject } from './project.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
for (const name of ['curriculum', 'memory', 'models']) vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), ctx);
const course = ctx.window.JAVA_COURSE;
// The tag that opens the kit is one for every copy of the course, and another copy can move it while
// this runs. What runs here goes by a tag of its content: the same files, the same image. It is the
// part of the image that records, without the page of the live viewer.
const parts = ['Dockerfile', ...fs.readdirSync(path.join(root, 'labs', 'tools'), { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.relative(path.join(root, 'labs'), path.join(e.parentPath ?? e.path, e.name)).replaceAll('\\', '/')).sort()];
const content = crypto.createHash('sha256');
for (const f of parts) content.update(`${f}\n`).update(fs.readFileSync(path.join(root, 'labs', f)));
const image = `java-certification-lab:verify-${content.digest('hex').slice(0, 12)}`;

const docker = (args, options = {}) => {
  const r = spawnSync('docker', args, { cwd: root, stdio: 'inherit', ...options });
  if (r.error) throw new Error(`Docker did not start: ${r.error.message}`);
  if (r.status !== 0) process.exit(r.status ?? 1);
};

// The folders, as the container sees them: the trees mounted side by side under /lab.
fs.mkdirSync(path.join(root, 'assets', 'traces'), { recursive: true });
const mounts = [['labs/lessons', 'lessons'], ['fragments', 'fragments'], ['models', 'models'], ['assets/traces', 'traces']];
const withJava = (host, inside) => {
  const found = [];
  (function walk(dir, at) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    // A program is a source file, or a folder with its commands: what is inside that one is its own.
    const project = (e) => e.isDirectory() && isProject(path.join(dir, e.name));
    if (entries.some((e) => (e.isFile() && e.name.endsWith('.java')) || project(e))) found.push(at);
    for (const e of entries) if (e.isDirectory() && !project(e)) walk(path.join(dir, e.name), `${at}/${e.name}`);
  })(path.join(root, host), inside);
  return found.sort();
};
const volumes = mounts.flatMap(([host, inside]) => ['-v', `${path.join(root, host)}:/lab/${inside}`]);
// One container for everything: its commands are joined in one line of the shell.
const commands = [];
// The folders named in the command line, or none: then, all of them.
const asked = process.argv.slice(2).map((said) => ({ said, folder: path.relative(root, path.resolve(root, said)).replaceAll('\\', '/') }));
const within = (f, { folder }) => `${f.replace(/^lessons\//, 'labs/lessons/')}/`.startsWith(folder + '/');
const wanted = (f) => !asked.length || asked.some((n) => within(f, n));
const recorded = [...withJava('labs/lessons', 'lessons'), ...withJava('fragments', 'fragments'), ...withJava('models', 'models')].filter(wanted);
const lost = asked.filter((n) => !recorded.some((f) => within(f, n)));
for (const { said, folder } of lost) console.error(`${said}: ${fs.existsSync(path.join(root, folder)) ? 'has no programs, and no folder inside it has them' : 'there is no such folder in the course'}`);
if (lost.length) process.exit(1);
const picture = recorded.includes('models/picture');
for (const folder of recorded) commands.push(`echo && echo ${folder} && lab record ${folder}`);
// The recordings of the big picture are written beside their file, which is written once, at the end:
// while this runs, the page of the big picture is still built from a whole file.
const first = path.join(root, 'assets', 'traces', '.picture.js'), file = (f) => (path.posix.basename(f) === 'picture' ? '.picture' : path.posix.basename(f));
const traced = [...withJava('models', 'models').map((f) => [f, `traces/${file(f)}.js`]), ...['control', 'bank', 'traps', 'form-a', 'form-b'].flatMap((kind) => withJava(`fragments/${kind}`, `fragments/${kind}`).map((f) => [f, `traces/${kind}-${path.posix.basename(f)}.js`]))].filter(([f]) => wanted(f));
// What each lesson adds to the recordings: what its model shows, by the number of its programs.
const more = new Map();
for (const model of Object.values(ctx.window.JAVA_MODELS)) {
  for (const scene of model.scenes ?? []) {
    const nn = scene.program.slice(0, 2), shows = [model.show, scene.show, ...Object.values(model.asks ?? {})].filter(Boolean);
    more.set(nn, new Set([...(more.get(nn) ?? []), ...shows.flatMap((s) => ctx.window.JavaMemory.needs(s))]));
  }
}
const extra = (folder) => [...(more.get(path.posix.basename(folder)) ?? [])].sort().join(',');
// The program of each lab that its lesson says to look at in the live viewer, recorded with what that
// drawing needs, into assets/traces/lab-NN.js: scripts/check.mjs compares with it what the text says.
const looks = course.lessons.flatMap((l) => l.lab.flatMap((s) => s.observe).filter((o) => o.where === 'visor').map((o) => ({ ...o, nn: String(l.id).padStart(2, '0'), show: o.show ?? shown(l) }))).filter((o) => wanted(`lessons/${o.nn}`));
function shown(l) {
  const model = ctx.window.JAVA_MODELS[l.visual];
  return model.show ?? model.scenes.find((s) => s.show)?.show ?? {};
}
for (const o of looks) commands.push(`echo && echo lessons/${o.program}, for the live viewer && rm -rf /tmp/look && mkdir -p /tmp/look && cp -r $(ls -d lessons/${o.program} lessons/${o.nn}/data 2> /dev/null) /tmp/look && lab traces /tmp/look traces/lab-${o.nn}.js lab/${o.nn} ${[...new Set(ctx.window.JavaMemory.needs(o.show))].sort().join(',')}`);
for (const [folder, out] of traced) commands.push(`echo && echo ${folder} && lab traces ${folder} ${out} ${folder.replace(/^(models|fragments)\//, String())} ${extra(folder)}`);
// These programs of the big picture are recorded once more, with what their drawing needs: chain,
// the classes of an object that has fields of two; inside, what a collection keeps; lambdas, the
// object of a lambda and what it captured; pipes, what went through each station of a stream;
// threads, a stack for each thread; io, what a stream wraps, what went in the bytes, the files on
// the disk, and what a bundle has.
const EXTRAS = { Fixed: 'chain', Layered: 'chain', Room: 'inside', Titles: 'inside', Ends: 'inside', Flow: 'inside,pipes', Early: 'inside,pipes', Total: 'inside,pipes', Kept: 'lambdas', Own: 'threads', Lost: 'threads', Guard: 'threads', Task: 'threads', Ride: 'threads', Save: 'io', Load: 'chain,io', Speak: 'io', Abroad: 'io' };
const again = (k) => path.join(root, 'assets', 'traces', `.again-${k}.js`), sets = [...new Set(Object.values(EXTRAS))];
if (picture) sets.forEach((extras, k) => {
  const names = Object.keys(EXTRAS).filter((n) => EXTRAS[n] === extras);
  commands.push(`echo && echo models/picture, with ${extras} && rm -rf /tmp/again && mkdir -p /tmp/again && cp ${names.map((n) => `models/picture/${n}.java`).join(' ')} /tmp/again && lab traces /tmp/again traces/.again-${k}.js picture ${extras}`);
});
// The bytecode of the big picture: each program is compiled alone with javac, as the course
// compiles it, and javap -c -l prints the code of its methods with the line each instruction
// comes from. The JDK that did it is the one java -version names.
const BYTECODE = [['models/00/Hello.java', '00/Hello'], ['models/picture/Call.java', 'picture/Call']];
const temp = (name) => path.join(root, 'assets', 'traces', `.javap-${name}.txt`);
if (picture) for (const [file] of BYTECODE) {
  const base = path.posix.basename(file, '.java');
  commands.push(`echo && echo javap ${file} && rm -rf /tmp/bytecode && mkdir -p /tmp/bytecode && javac -d /tmp/bytecode ${file} && javap -c -l /tmp/bytecode/${base}.class > traces/.javap-${base}.txt`);
}
if (picture) commands.push('java -version 2> traces/.javap-jdk.txt');
docker(['compose', '-f', path.join('labs', 'compose.yaml'), 'build', '--quiet']);
// Without the attestations of buildx, which carry the time: the same files are then the same image.
docker(['build', '--quiet', '--target', 'recorder', '--tag', image, 'labs'], { env: { ...process.env, BUILDX_NO_DEFAULT_ATTESTATIONS: '1' } });
// They go in through its standard input: the command line of Windows ends at 32767 characters.
docker(['run', '--rm', '-i', '--network', 'none', ...volumes, image, 'sh', '-c', 'eval "$(cat)"'], { input: commands.join(' && '), stdio: ['pipe', 'inherit', 'inherit'] });
const done = (besides) => console.log(`\n${recorded.length} folders recorded, ${traced.length} traced${besides} with JDK ${course.jdk}. Now run: node scripts/build.mjs && node scripts/check.mjs`);
if (!picture) {
  done('');
  process.exit(0);
}
// A recording is one line of its file, which begins with its name.
const drawn = path.join(root, 'assets', 'traces', 'picture.js'), named = (l) => /^"picture\/\w+": /.exec(l)?.[0];
const fuller = new Map(sets.flatMap((_, k) => fs.readFileSync(again(k), 'utf8').split('\n').filter(named).map((l) => [named(l), l])));
if (fuller.size !== Object.keys(EXTRAS).length) throw new Error('some program of the big picture was not recorded with what it needs');
fs.writeFileSync(drawn, fs.readFileSync(first, 'utf8').split('\n').map((l) => fuller.get(named(l)) ?? l).join('\n'));
fs.rmSync(first);
sets.forEach((_, k) => fs.rmSync(again(k)));
const jdk = /\(build ([^)]+)\)/.exec(fs.readFileSync(temp('jdk'), 'utf8'))?.[1];
if (!jdk) throw new Error('java -version did not name the JDK');
const bytecode = {};
for (const [file, key] of BYTECODE) {
  const base = path.posix.basename(file, '.java'), source = fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
  const javap = fs.readFileSync(temp(base), 'utf8').replace(/\r\n/g, '\n').trimEnd().split('\n');
  bytecode[key] = { file: path.posix.basename(file), jdk, sha256: crypto.createHash('sha256').update(source, 'utf8').digest('hex'), javap };
  fs.rmSync(temp(base));
}
fs.rmSync(temp('jdk'));
fs.writeFileSync(
  path.join(root, 'assets', 'traces', 'bytecode.js'),
  `/* Generated by scripts/verify.mjs: what javap -c -l prints for the class that javac writes from each\n   program, with the JDK that did it and the hash of the source. Do not edit it here. */\nwindow.JAVA_BYTECODE = ${JSON.stringify(bytecode, null, 1)};\n`,
);
done(` and ${BYTECODE.length} compiled for javap`);

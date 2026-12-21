/* Runs every program of the course with the pinned JDK, writes its record again and records the
   programs of the models step by step.
   Run from anywhere: node scripts/verify.mjs      Needs Docker.
   It builds the image of the kit. Then, in its container, "lab record" writes expected.json in
   each folder of labs/lessons, of fragments and of models that holds a .java file, and
   "lab traces" writes assets/traces/NN.js from models/NN and assets/traces/control-NN.js from
   fragments/control/NN: what memory holds after each line. A file changes only when a result or
   the JDK changed, so "git diff" afterwards shows exactly what moved; scripts/build.mjs and
   scripts/check.mjs then say whether the rest of the course still agrees. Node.js only. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', 'curriculum.js'), 'utf8'), ctx);
const course = ctx.window.JAVA_COURSE;
const image = `java-certification-lab:${course.kit}`;

const docker = (args, options = {}) => {
  const r = spawnSync('docker', args, { cwd: root, stdio: 'inherit', ...options });
  if (r.error) throw new Error(`Docker did not start: ${r.error.message}`);
  if (r.status !== 0) process.exit(r.status ?? 1);
};

docker(['compose', '-f', path.join('labs', 'compose.yaml'), 'build', '--quiet']);

// The folders, as the container sees them: the trees mounted side by side under /lab.
fs.mkdirSync(path.join(root, 'assets', 'traces'), { recursive: true });
const mounts = [['labs/lessons', 'lessons'], ['fragments', 'fragments'], ['models', 'models'], ['assets/traces', 'traces']];
const withJava = (host, inside) => {
  const found = [];
  (function walk(dir, at) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    if (entries.some((e) => e.isFile() && e.name.endsWith('.java'))) found.push(at);
    for (const e of entries) if (e.isDirectory()) walk(path.join(dir, e.name), `${at}/${e.name}`);
  })(path.join(root, host), inside);
  return found.sort();
};
const volumes = mounts.flatMap(([host, inside]) => ['-v', `${path.join(root, host)}:/lab/${inside}`]);
// One container for everything: its commands are joined in one line of the shell.
const commands = [];
const recorded = [...withJava('labs/lessons', 'lessons'), ...withJava('fragments', 'fragments'), ...withJava('models', 'models')];
for (const folder of recorded) commands.push(`echo && echo ${folder} && lab record ${folder}`);
const traced = [...withJava('models', 'models').map((f) => [f, `traces/${path.posix.basename(f)}.js`]), ...withJava('fragments/control', 'fragments/control').map((f) => [f, `traces/control-${path.posix.basename(f)}.js`])];
for (const [folder, out] of traced) commands.push(`echo && echo ${folder} && lab traces ${folder} ${out} ${folder.replace(/^(models|fragments)\//, String())}`);
docker(['run', '--rm', '--network', 'none', ...volumes, image, 'sh', '-c', commands.join(' && ')]);
console.log(`\n${recorded.length} folders recorded and ${traced.length} traced with JDK ${course.jdk}. Now run: node scripts/build.mjs && node scripts/check.mjs`);

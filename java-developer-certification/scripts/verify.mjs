/* Runs every fragment of the course with the pinned JDK and writes its record again.
   Run from anywhere: node scripts/verify.mjs      Needs Docker.
   It builds the image of the kit and runs "lab record" on each folder of labs/lessons and of
   fragments that holds a .java file. A record changes only when a result or the JDK changed,
   so "git diff" afterwards shows exactly what moved; scripts/check.mjs then says whether the
   rest of the course still agrees. Node.js only, no packages. */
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

// The folders, as the container sees them: the two trees mounted side by side under /lab.
const mounts = [['labs/lessons', 'lessons'], ['fragments', 'fragments']];
const folders = [];
for (const [host, inside] of mounts) {
  (function walk(dir, at) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    if (entries.some((e) => e.isFile() && e.name.endsWith('.java'))) folders.push(at);
    for (const e of entries) if (e.isDirectory()) walk(path.join(dir, e.name), `${at}/${e.name}`);
  })(path.join(root, host), inside);
}
const volumes = mounts.flatMap(([host, inside]) => ['-v', `${path.join(root, host)}:/lab/${inside}`]);
for (const folder of folders.sort()) {
  console.log(`\n${folder}`);
  docker(['run', '--rm', '--network', 'none', ...volumes, image, 'lab', 'record', folder]);
}
console.log(`\n${folders.length} folders recorded with JDK ${course.jdk}. Now run: node scripts/check.mjs`);

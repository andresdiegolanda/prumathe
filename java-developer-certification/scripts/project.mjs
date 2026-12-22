/* A program of the kit can be a folder: its sources, in one or more modules, and run.txt, the
   commands that compile it and run it, one per line. This is its text as a question shows it, each
   file under its name and then the commands, in the order of labs/tools/course/lab/Project.java:
   verify.mjs, build.mjs and check.mjs use the same one. Node.js only, no packages. */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export const COMMANDS = 'run.txt';
export const isProject = (dir) => fs.existsSync(path.join(dir, COMMANDS));
const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').trimEnd();

/** The files of a program, module by module, and first what each module declares. */
export function filesOf(dir) {
  const all = fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.relative(dir, path.join(e.parentPath ?? e.path, e.name)).replaceAll('\\', '/'));
  const key = (f) => [f.includes('/') ? f.slice(0, f.indexOf('/')) : '', f.endsWith('module-info.java') ? '0' : '1', f];
  const less = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  return all.filter((f) => f !== COMMANDS).sort((a, b) => key(a).reduce((r, x, i) => r || less(x, key(b)[i]), 0));
}

const lines = (dir) => read(path.join(dir, COMMANDS)).split('\n').filter((l) => l.trim());
export const commandsOf = (dir) => lines(dir).filter((l) => !l.startsWith('#'));

/** The files that a scene shows: all of them, or the ones that run.txt chooses in a line "# show". */
export const chosenOf = (dir) => lines(dir).find((l) => l.startsWith('# show '))?.slice(7).trim().split(/\s+/) ?? filesOf(dir);
export const textOf = (dir, files) => files.map((f) => `// ${f}\n${read(path.join(dir, f))}`).join('\n');
export const codeOf = (dir) => [textOf(dir, filesOf(dir)), ...commandsOf(dir).map((c) => '$ ' + c)].join('\n');

/** The data that the programs of a folder read, as one hash: the one their record keeps. */
export function dataOf(dir) {
  const root = path.join(dir, 'data');
  if (!fs.existsSync(root)) return undefined;
  const hash = crypto.createHash('sha256');
  const names = fs.readdirSync(root, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.relative(root, path.join(e.parentPath ?? e.path, e.name)).replaceAll('\\', '/')).sort((a, b) => (a < b ? -1 : 1));
  for (const f of names) hash.update(`${f}\n${fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n')}\n`, 'utf8');
  return hash.digest('hex');
}

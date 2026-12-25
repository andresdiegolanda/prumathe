/* Generates what the browser loads from the sources of the course (src/) and from the kit (labs/):
     node scripts/build.mjs               everything, with the notes, the ZIP of the kit and dist/
     node scripts/build.mjs --lesson 15   only the page and the file of that lesson
   The second one touches nothing that is shared, so several people can write lessons at once; the
   index and the glossary of the whole course come up to date with the first one. */
import fs from 'node:fs';
import path from 'node:path';
import { root, at, loadCourse, askedLesson, generateAll, generateLesson, notes, kitFiles, pages, sourceOf } from './lib.mjs';

const write = (files) => {
  for (const [f, text] of files) {
    fs.mkdirSync(path.dirname(at(f)), { recursive: true });
    fs.writeFileSync(at(f), text);
  }
};
const only = askedLesson();
const course = loadCourse({ only });

if (only !== null) {
  const l = course.lessons[only];
  if (!l.content) throw new Error(`${sourceOf(l)} does not exist: lesson ${only} is planned`);
  const files = generateLesson(course, l);
  write(files);
  console.log(`Built ${[...files.keys()].join(' and ')}.`);
} else {
  const files = generateAll(course);
  write(files);
  for (const lang of ['en', 'es']) write([[`downloads/course-notes-${lang}.txt`, notes(course, lang)]]);
  const kit = kitFiles();
  fs.writeFileSync(at('downloads/spring-labs.zip'), zip(kit));

  // dist/ is the static site, and only the site.
  fs.rmSync(at('dist'), { recursive: true, force: true });
  const { about, picture } = pages();
  for (const entry of ['index.html', ...(about ? ['what-spring-is.html'] : []), ...(picture ? ['big-picture.html'] : []), 'assets', 'lessons', 'downloads', '_headers', '404.html'])
    if (fs.existsSync(at(entry))) fs.cpSync(at(entry), at('dist', entry), { recursive: true });
  console.log(`Built ${course.written.length} of ${course.lessons.length} lessons, the notes in two languages, a ZIP of the kit with ${kit.length} files, and dist/.`);
}

// A ZIP writer without dependencies: the stored method, with CRC32.
function zip(files) {
  const crc32 = (buf) => {
    let crc = 0xffffffff;
    for (const b of buf) {
      crc ^= b;
      for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
    return (crc ^ 0xffffffff) >>> 0;
  };
  const local = [], central = [];
  let offset = 0;
  for (const f of files) {
    const name = Buffer.from(path.relative(root, f).replaceAll('\\', '/')), body = fs.readFileSync(f), crc = crc32(body);
    const h = Buffer.alloc(30);
    h.writeUInt32LE(0x04034b50);
    h.writeUInt16LE(20, 4);
    h.writeUInt16LE(0x800, 6);
    h.writeUInt16LE(0x5d4f, 12);
    h.writeUInt32LE(crc, 14);
    h.writeUInt32LE(body.length, 18);
    h.writeUInt32LE(body.length, 22);
    h.writeUInt16LE(name.length, 26);
    local.push(h, name, body);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50);
    // Made on Unix, so that the Maven wrapper keeps its permission to run.
    c.writeUInt16LE((3 << 8) | 20, 4);
    c.writeUInt16LE(20, 6);
    c.writeUInt16LE(0x800, 8);
    c.writeUInt16LE(0x5d4f, 14);
    c.writeUInt32LE(crc, 16);
    c.writeUInt32LE(body.length, 20);
    c.writeUInt32LE(body.length, 24);
    c.writeUInt16LE(name.length, 28);
    c.writeUInt32LE(((path.basename(f) === 'mvnw' ? 0o100755 : 0o100644) << 16) >>> 0, 38);
    c.writeUInt32LE(offset, 42);
    central.push(c, name);
    offset += h.length + name.length + body.length;
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, cd, end]);
}

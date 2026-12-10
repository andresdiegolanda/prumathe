/* Visual checks in a real browser, for what a static check cannot measure: that every page opens
   without errors and without horizontal overflow, that every text of a lesson model stays inside
   its drawing, and that the big picture is drawn with every text inside its box, no piece over
   another, every zone label inside its zone and clear of the pieces, and what a piece shows
   inside (rows, cells, tables) with every text in its own frame and clear of the name of the
   piece. A big picture with a glossary also opens it: every text of every figure inside its box
   and its drawing, and the summary of a term, under the mouse, inside the window and clear of
   its word. A big picture with magnifiers opens each one and walks its steps: every text of
   every drawing inside its box and its drawing, and the box inside the scene and clear of the
   piece it magnifies. Run from anywhere, for every course and the home page or only for the
   folders named:
     node scripts/test-visual.mjs [folder ...]
   It needs puppeteer-core, looked up in PRUMATHE_TOOLS (by default tmp/herramientas-node), and a
   Chrome or an Edge (CHROME, or the usual places). It opens the pages from the files, as a
   course folder is opened, and leaves screenshots in CAPTURAS (by default tmp/capturas/): the
   big picture and the phone home page of each course, and every page with a problem. */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tools = path.resolve(process.env.PRUMATHE_TOOLS || path.join(repo, 'tmp', 'herramientas-node'));
const shots = path.resolve(process.env.CAPTURAS || path.join(repo, 'tmp', 'capturas'));

let puppeteer;
try {
  puppeteer = createRequire(path.join(tools, 'package.json'))('puppeteer-core');
} catch {
  console.error(`puppeteer-core is not installed in ${tools}. Install it with:\n  npm install --prefix "${tools}" puppeteer-core`);
  process.exit(2);
}
const browserPath = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => p && fs.existsSync(p));
if (!browserPath) {
  console.error('No Chrome or Edge found. Set CHROME to the path of one.');
  process.exit(2);
}

const courses = fs
  .readdirSync(repo, { withFileTypes: true })
  .filter((e) => e.isDirectory() && e.name !== 'site' && fs.existsSync(path.join(repo, e.name, 'scripts', 'build.mjs')))
  .map((e) => e.name)
  .sort();
const folders = [...courses, 'site'];
const asked = process.argv.slice(2);
for (const a of asked) {
  if (!folders.includes(a)) throw new Error(`${a} is not a course folder or site`);
}
const chosen = asked.length > 0 ? asked : folders;

// Every page is opened on a desktop and on a phone, once in each language and in two of the
// appearances; the home page and the big picture of a course also in the other two.
const DESK = { lang: 'es', theme: 'light', width: 1366, height: 768 };
const PHONE = { lang: 'en', theme: 'dark', width: 390, height: 844 };
const OTHER = [
  { lang: 'es', theme: 'reading', width: 390, height: 844 },
  { lang: 'en', theme: 'projector', width: 1920, height: 1080 },
];
// The big picture is measured in both languages on the screen its scene was designed for.
const SCENE = ['es', 'en'].map((lang) => ({ lang, theme: 'light', width: 1440, height: 900 }));

// The learning history of the site loads only when the Worker of the site serves it, with its
// assets from the root and its data from /api, so it cannot open from a file (site/README.md).
const serverOnly = { site: ['historial.html'] };
const pagesOf = (folder) => {
  const dir = path.join(repo, folder);
  const html = (d) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.html') && !(serverOnly[folder] || []).includes(f)).sort() : []);
  return [...html(dir), ...html(path.join(dir, 'lessons')).map((f) => 'lessons/' + f)];
};
const label = (c) => `${c.lang} ${c.theme} ${c.width}x${c.height}`;
const shot = (...parts) => path.join(shots, parts.join('-').replace(/[\\/]/g, '-').replace(/\.html/g, '') + '.png');

// Runs in the page: the checks that need the rendered boxes.
const measure = () => {
  const rect = (el) => {
    const b = el.getBoundingClientRect();
    return { x: b.left, y: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height };
  };
  const inside = (a, b, t = 1) => a.x >= b.x - t && a.y >= b.y - t && a.r <= b.r + t && a.b <= b.b + t;
  const hit = (a, b, t = 0.5) => a.x < b.r - t && b.x < a.r - t && a.y < b.b - t && b.y < a.b - t;
  const cut = (s) => (s.length > 40 ? s.slice(0, 40) + '...' : s);
  const problems = [];

  const overflow = document.documentElement.scrollWidth - window.innerWidth;
  if (overflow > 1) problems.push(`the page is ${overflow} px wider than the screen`);

  // Every text of a drawing stays inside the drawing (the big picture is measured below).
  for (const svg of document.querySelectorAll('svg:not(.bp-svg)')) {
    const frame = rect(svg);
    if (frame.w < 150 || svg.closest('[hidden]') || svg.closest('.bp-shell')) continue;
    for (const t of svg.querySelectorAll('text')) {
      const b = rect(t);
      if (b.w > 0 && b.h > 0 && !inside(b, frame, 2)) problems.push(`a text of a drawing leaves it: "${cut(t.textContent.trim())}"`);
    }
  }

  const scene = document.querySelector('.bp-svg');
  let pieces = 0;
  if (scene) {
    const nodes = [...scene.querySelectorAll('g.bp-node[data-node]')].map((g) => ({
      id: g.dataset.node,
      box: rect(g.querySelector('rect.bp-box')),
      texts: [...g.querySelectorAll('text')].map((t) => ({ s: t.textContent.trim(), b: rect(t) })),
    }));
    pieces = nodes.length;
    if (pieces === 0) problems.push('the big picture has no pieces');
    for (const n of nodes) {
      for (const t of n.texts) {
        if (t.b.w > 0 && !inside(t.b, n.box)) problems.push(`piece ${n.id}: "${cut(t.s)}" leaves its box`);
      }
    }
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (hit(nodes[i].box, nodes[j].box)) problems.push(`pieces ${nodes[i].id} and ${nodes[j].id} overlap`);
      }
    }
    // What a piece shows inside: each row of a lane drawn with its cells, each cell and each table
    // keep their texts in their own frame, and the name of the piece stays clear of them.
    for (const g of scene.querySelectorAll('g.bp-node[data-node]')) {
      const blocks = [...g.querySelectorAll('.bp-lane-rich, .bp-table')].map((b) => rect(b.querySelector(':scope > rect')));
      for (const t of g.querySelectorAll(':scope > text')) {
        const b = rect(t);
        if (b.w > 0 && blocks.some((k) => hit(b, k))) problems.push(`piece ${g.dataset.node}: its name covers what it shows inside`);
      }
      for (const part of g.querySelectorAll('.bp-lane-rich, .bp-rec, .bp-table')) {
        const frame = rect(part.querySelector(':scope > rect'));
        const kind = part.classList.contains('bp-rec') ? 'cell' : part.classList.contains('bp-table') ? 'table' : 'row';
        for (const t of part.querySelectorAll(kind === 'row' ? ':scope > text' : 'text')) {
          const b = rect(t);
          if (b.w > 0 && !inside(b, frame)) problems.push(`piece ${g.dataset.node}: "${cut(t.textContent.trim())}" leaves its ${kind}`);
        }
      }
    }
    for (const zone of scene.querySelectorAll('g.bp-zone')) {
      const frame = zone.querySelector(':scope > rect');
      const name = zone.querySelector(':scope > text.bp-zone-label');
      if (!frame || !name) continue;
      const b = rect(name);
      if (b.w === 0) continue;
      const said = cut(name.textContent.trim());
      if (!inside(b, rect(frame))) problems.push(`zone label "${said}" leaves its zone`);
      for (const n of nodes) {
        if (hit(b, n.box)) problems.push(`zone label "${said}" covers piece ${n.id}`);
      }
    }
  }
  return { problems, pieces };
};

// Runs in the page: the glossary of a big picture, opened from its button, every figure measured.
const measureGlossary = async () => {
  const rect = (el) => el.getBoundingClientRect();
  const inside = (a, b, t = 0.75) => a.left >= b.left - t && a.top >= b.top - t && a.right <= b.right + t && a.bottom <= b.bottom + t;
  const cut = (s) => (s.length > 40 ? s.slice(0, 40) + '...' : s);
  const problems = [];
  document.querySelector('[data-act="glossary"]').click();
  await new Promise((r) => setTimeout(r, 300));
  const entries = document.querySelectorAll('.bp-gloss-entry');
  let figures = 0;
  for (const a of entries) {
    const svg = a.querySelector('.bp-figure svg');
    if (!svg) continue;
    figures++;
    for (const t of svg.querySelectorAll('text')) {
      const b = rect(t);
      if (!b.width) continue;
      if (!inside(b, rect(svg))) problems.push(`term ${a.dataset.gloss}: "${cut(t.textContent)}" leaves its figure`);
      const box = t.closest('g[data-box]');
      if (box && !inside(b, rect(box.querySelector('rect')))) problems.push(`term ${a.dataset.gloss}: "${cut(t.textContent)}" leaves its box`);
    }
  }
  document.querySelector('.bp-dialog').close();
  return { problems: [...new Set(problems)], terms: entries.length, figures };
};

// Runs in the page: every magnifier of a big picture, opened from its badge and walked step by step.
const measureLupas = async () => {
  const rect = (el) => el.getBoundingClientRect();
  const inside = (a, b, t = 0.75) => a.left >= b.left - t && a.top >= b.top - t && a.right <= b.right + t && a.bottom <= b.bottom + t;
  const apart = (a, b) => a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom;
  const cut = (s) => (s.length > 40 ? s.slice(0, 40) + '...' : s);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const problems = [];
  const badges = [...document.querySelectorAll('.bp-lupa-badge')];
  let steps = 0;
  for (const badge of badges) {
    const id = badge.dataset.lupa;
    badge.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await wait(150);
    const box = document.querySelector('.bp-lupa');
    if (!box || box.hidden) {
      problems.push(`magnifier ${id} does not open`);
      continue;
    }
    for (;;) {
      steps++;
      const svg = box.querySelector('.bp-lupa-fig svg'), at = `magnifier ${id}, ${box.querySelector('.bp-lupa-count').textContent}`;
      for (const t of svg.querySelectorAll('text')) {
        const b = rect(t);
        if (!b.width) continue;
        if (!inside(b, rect(svg))) problems.push(`${at}: "${cut(t.textContent)}" leaves its drawing`);
        const g = t.closest('g[data-box]');
        if (g && !inside(b, rect(g.querySelector('rect')))) problems.push(`${at}: "${cut(t.textContent)}" leaves its box`);
      }
      if (!inside(rect(box), rect(document.querySelector('.bp-view')), 1)) problems.push(`${at}: the box leaves the scene`);
      const ring = document.querySelector('.bp-lupa-cone.bp-on .bp-lupa-ring');
      if (ring && !apart(rect(box), rect(ring))) problems.push(`${at}: the box covers the piece it magnifies`);
      const next = box.querySelector('[data-act="lupa-next"]');
      if (!next || next.disabled) break;
      next.click();
      await wait(120);
    }
    box.querySelector('[data-act="lupa-close"]').click();
    await wait(100);
  }
  return { problems: [...new Set(problems)], lupas: badges.length, steps };
};

fs.mkdirSync(shots, { recursive: true });
const browser = await puppeteer.launch({ executablePath: browserPath, headless: true, args: process.env.CI ? ['--no-sandbox'] : [] });
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text());
});
page.on('pageerror', (e) => errors.push(String(e.message || e)));

const failures = [];
try {
  for (const folder of chosen) {
    const pages = pagesOf(folder);
    if (pages.length === 0) throw new Error(`${folder} has no pages`);
    let loads = 0;
    let pieces = 0;
    let glossary = null;
    let lupas = null;
    const before = failures.length;
    for (const file of pages) {
      const big = file === 'big-picture.html';
      const first = file === 'index.html';
      const configs = [DESK, PHONE, ...(folder !== 'site' && (big || first) ? OTHER : []), ...(big ? SCENE : [])];
      for (const cfg of configs) {
        errors.length = 0;
        await page.setViewport({ width: cfg.width, height: cfg.height });
        await page.goto(`${pathToFileURL(path.join(repo, folder, file)).href}?lang=${cfg.lang}&theme=${cfg.theme}`, { waitUntil: 'load' });
        const rendered = await page
          .waitForFunction((b) => (b ? document.querySelectorAll('.bp-svg g.bp-node').length > 0 : document.body && document.body.innerText.trim().length > 40), { timeout: 8000 }, big)
          .then(() => true, () => false);
        const found = rendered ? await page.evaluate(measure) : { problems: ['the page did not render'], pieces: 0 };
        if (rendered && big && SCENE.includes(cfg) && (await page.$('[data-act="glossary"]'))) {
          glossary = await page.evaluate(measureGlossary);
          found.problems.push(...glossary.problems);
          const term = await page.$('.bp-panel .bp-term');
          if (!term) found.problems.push('the glossary links no word of the panel');
          else {
            await term.hover();
            await new Promise((r) => setTimeout(r, 600));
            const pop = await page.evaluate(() => {
              const p = document.querySelector('.bp-term-pop'), w = document.querySelector('.bp-panel .bp-term');
              if (!p || p.hidden) return 'no summary under the mouse';
              const a = p.getBoundingClientRect(), b = w.getBoundingClientRect();
              if (a.left < 0 || a.top < 0 || a.right > innerWidth || a.bottom > innerHeight) return 'the summary of a term leaves the window';
              return a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom ? '' : 'the summary of a term covers its word';
            });
            if (pop) found.problems.push(pop);
            await page.mouse.move(0, 0);
            await new Promise((r) => setTimeout(r, 300));
          }
        }
        if (rendered && big && SCENE.includes(cfg) && (await page.$('.bp-lupa-badge'))) {
          lupas = await page.evaluate(measureLupas);
          found.problems.push(...lupas.problems);
        }
        loads++;
        if (big && SCENE.includes(cfg)) pieces = found.pieces;
        const problems = [...new Set([...errors.map((e) => 'console error: ' + e), ...found.problems])];
        const where = `${folder}/${file} [${label(cfg)}]`;
        if (problems.length > 0) {
          for (const p of problems.slice(0, 6)) failures.push(`${where}: ${p}`);
          if (problems.length > 6) failures.push(`${where}: and ${problems.length - 6} more`);
          await page.screenshot({ path: shot('FALLA', folder, file, cfg.lang, cfg.theme, cfg.width) });
        } else if ((big && cfg === SCENE[0]) || (first && cfg === PHONE)) {
          await page.screenshot({ path: shot(folder, file, cfg.lang, cfg.theme, cfg.width) });
        }
      }
    }
    const bad = failures.length - before;
    console.log(`${bad === 0 ? 'PASS' : 'FAIL'} ${folder}: ${pages.length} pages, ${loads} page loads${pieces ? `, ${pieces} pieces of the big picture measured in two languages` : ''}${glossary ? `, a glossary of ${glossary.terms} terms with ${glossary.figures} figures measured in two languages` : ''}${lupas ? `, ${lupas.lupas} magnifiers with ${lupas.steps} steps measured in two languages` : ''}${bad ? `, ${bad} problem${bad === 1 ? '' : 's'}` : ''}`);
  }
} finally {
  await browser.close();
}
if (failures.length > 0) {
  for (const f of failures) console.error('FAIL  ' + f);
  console.error(`\n${failures.length} problem${failures.length === 1 ? '' : 's'} found. Screenshots: ${shots}`);
  process.exit(1);
}
console.log(`Screenshots: ${shots}`);

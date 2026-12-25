/* Looks at a lesson in a real browser, for what a static check cannot measure, and leaves pictures of
   it to look at:
     node scripts/shots.mjs --lesson 15     one lesson
     node scripts/shots.mjs                 the home page and every written lesson
     --out FOLDER                           where the pictures go (by default .qa/shots)
     --quick                                measures, and takes no pictures
   In both languages it walks every beat of the three scenes, every state that the controls of a
   drawing offer, all together, every step of the lab and every tip, and
   fails when a text leaves its box or its drawing, when two texts are one over the other, when a page
   is wider than its screen or when the console has an error. It takes the first and the last beat of
   each scene, each step of the lab and the checkpoint with a tip open, in Classic and Dark, on a
   desktop (1366 x 768) and on a phone (390 wide).
   It needs puppeteer-core, in PRUMATHE_TOOLS or in a folder tmp/herramientas-node above this one, and a
   Chrome or an Edge (CHROME, or the usual places). Build the lesson first. */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { root, at, two, loadCourse, askedLesson, pageOf, statesOf } from './lib.mjs';

const option = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : null);
const only = askedLesson(), quick = process.argv.includes('--quick');
const out = path.resolve(option('--out') || at('.qa/shots'));
const folders = [process.env.PRUMATHE_TOOLS];
for (let d = root; d !== path.dirname(d); d = path.dirname(d)) folders.push(path.join(d, 'tmp', 'herramientas-node'));
const tools = folders.find((d) => d && fs.existsSync(path.join(d, 'node_modules', 'puppeteer-core')));
if (!tools) {
  console.error('puppeteer-core is not installed: npm install --prefix FOLDER puppeteer-core, and say the folder in PRUMATHE_TOOLS.');
  process.exit(2);
}
const puppeteer = createRequire(path.join(tools, 'package.json'))('puppeteer-core');
const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && fs.existsSync(p));
if (!chrome) {
  console.error('No Chrome or Edge found. Set CHROME to the path of one.');
  process.exit(2);
}

const course = loadCourse({ only });
const lessons = only === null ? course.written : [course.lessons[only]].filter((l) => l.content);
const DESK = { width: 1366, height: 768 }, PHONE = { width: 390, height: 844 };

// Runs in the page: every drawing in sight, in its own units.
const measure = () => {
  const cut = (s) => (s.length > 44 ? s.slice(0, 44) + '...' : s).trim();
  const problems = [];
  let texts = 0;
  const wide = document.documentElement.scrollWidth - innerWidth;
  if (wide > 1) problems.push(`the page is ${wide} px wider than the screen`);
  for (const svg of document.querySelectorAll('#diagram svg, .tip-anim svg, .cmd-figure svg, .glossary-art svg, .hero-art svg')) {
    if (svg.getBoundingClientRect().width < 60) continue;
    const frame = svg.viewBox.baseVal, inverse = svg.getScreenCTM().inverse();
    const boxOf = (el) => {
      const r = el.getBoundingClientRect();
      const p = (x, y) => new DOMPoint(x, y).matrixTransform(inverse), a = p(r.left, r.top), b = p(r.right, r.bottom);
      return { l: a.x, t: a.y, r: b.x, b: b.y };
    };
    const all = [...svg.querySelectorAll('text')].filter((x) => x.textContent.trim() && !x.closest('.anim-token, .gone, marker')).map((el) => ({ el, s: cut(el.textContent), ...boxOf(el) }));
    // What a beat adds can cover, whole, something of the model: its text is not in sight any more.
    const covers = [...svg.querySelectorAll('.anim-layer rect, .told rect')].filter((r) => r.getAttribute('fill') !== 'none').map((r) => boxOf(r));
    for (let i = all.length - 1; i >= 0; i--) if (!all[i].el.closest('.anim-layer, .told') && covers.some((c) => c.l <= all[i].l && c.r >= all[i].r && c.t <= all[i].t && c.b >= all[i].b)) all.splice(i, 1);
    texts += all.length;
    for (const x of all) {
      if (x.l < -1 || x.t < -1 || x.r > frame.width + 1 || x.b > frame.height + 1) problems.push(`"${x.s}" leaves its drawing`);
      const box = x.el.closest('[data-box], .tip-p'), rect = box?.querySelector('rect');
      if (!rect) continue;
      const b = boxOf(rect);
      if (x.l < b.l - 1 || x.r > b.r + 1 || x.t < b.t - 3 || x.b > b.b + 3) problems.push(`"${x.s}" leaves its box by ${Math.ceil(Math.max(b.l - x.l, x.r - b.r, b.t - x.t, x.b - b.b))}`);
    }
    // A line of text is taller than its letters: a quarter of it can overlap with the one below.
    for (let i = 0; i < all.length; i++)
      for (let j = i + 1; j < all.length; j++) {
        const a = all[i], b = all[j], h = Math.min(a.b - a.t, b.b - b.t);
        if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 2 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > h * 0.4) problems.push(`"${a.s}" and "${b.s}" are one over the other`);
      }
  }
  for (const el of document.querySelectorAll('.inspector *, .quiz-wrap *, .home *')) {
    if (el.closest('svg, pre, .sr-only') || !el.clientWidth) continue;
    if (el.scrollWidth - el.clientWidth > 2 && getComputedStyle(el).overflowX !== 'auto' && getComputedStyle(el).display !== 'inline') problems.push(`"${cut(el.textContent)}" is ${el.scrollWidth - el.clientWidth} px wider than its place`);
  }
  return { problems: [...new Set(problems)], texts };
};

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: process.env.CI ? ['--no-sandbox'] : [] });
const failures = [];
let states = 0, views = 0, texts = 0, pictures = 0;
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const click = (sel) => page.evaluate((s) => { const el = document.querySelector(s); if (el) el.click(); return !!el; }, sel);
  const look = async (where) => {
    const found = await page.evaluate(measure);
    views++;
    texts += found.texts;
    for (const p of [...errors.splice(0).map((e) => 'console: ' + e), ...found.problems]) failures.push(`${where}: ${p}`);
  };
  const shot = async (folder, name) => {
    if (quick) return;
    fs.mkdirSync(path.join(out, folder), { recursive: true });
    await page.screenshot({ path: path.join(out, folder, name + '.png') });
    pictures++;
  };
  const open = (file, lang, theme, view) => page.goto(`${pathToFileURL(at(file)).href}?lang=${lang}&theme=${theme}${view ? `&view=${view}` : ''}`, { waitUntil: 'load' });

  for (const lang of ['es', 'en'])
    for (const [theme, screen, size] of [['light', DESK, 'desk'], ['dark', DESK, 'desk'], ['light', PHONE, 'phone'], ['dark', PHONE, 'phone']]) {
      await page.setViewport(screen);
      const tag = `${lang}-${theme}-${size}`;
      if (only === null) {
        await open('index.html', lang, theme);
        await look(`home [${tag}]`);
        await shot('home', tag);
      }
      for (const l of lessons) {
        const folder = `${two(l.id)}-${l.slug}`, where = (x) => `${folder}, ${x} [${tag}]`;
        for (let f = 0; f < 3; f++) {
          await open(`${pageOf(l)}`, lang, theme, `learn&step=${f}`);
          await click('[data-action="animate"]');
          const beats = l.content.scenes[f].beats.length;
          for (let b = 0; b < beats; b++) {
            if (b) await click('[data-anim="next"]');
            // The token arrives and leaves in under two seconds; a picture waits for it.
            const taken = !quick && (b === 0 || b === beats - 1);
            await wait(taken ? 2000 : 60);
            await look(where(`scene ${f + 1}, beat ${b + 1}`));
            if (taken) await shot(folder, `scene${f + 1}-beat${b + 1}-${tag}`);
          }
          // Every state that the controls offer, moved as a reader would.
          for (const state of statesOf(course.visuals.render(l.content.model, f, {}, lang, theme).controls).slice(1)) {
            const missing = await page.evaluate((wanted) => {
              for (const [key, value] of Object.entries(wanted)) {
                const radio = [...document.querySelectorAll('[data-seg]')].find((x) => x.dataset.seg === key && x.value === JSON.stringify(value));
                const input = document.querySelector(`[data-sim="${key}"]`);
                if (radio) { radio.checked = true; radio.onchange(); }
                else if (input) { input.value = value; input.oninput(); }
                else return key;
              }
              return null;
            }, state);
            const name = Object.entries(state).map((x) => x.join(' = ')).join(', ');
            if (missing) failures.push(where(`scene ${f + 1}: the page has no control for ${name}`));
            await look(where(`scene ${f + 1}, with ${name}`));
            states++;
          }
        }
        await open(pageOf(l), lang, theme, 'lab');
        for (let i = 0; i < l.content.lab.length; i++) {
          if (i) await click('.scene-navigation [data-action="next"]');
          await page.evaluate(() => document.querySelectorAll('.inspector details').forEach((d) => (d.open = true)));
          await look(where(`step ${i + 1}`));
          await page.evaluate(() => { document.querySelectorAll('.inspector details').forEach((d) => (d.open = d.matches('.cmd-code'))); });
          await shot(folder, `lab${i + 1}-${tag}`);
        }
        await open(pageOf(l), lang, theme, 'check');
        for (let q = 0; q < 3; q++) {
          await click(`[data-answer="${q}:${(l.content.quiz[q].correct + 1) % 3}"]`);
          await click(`[data-tip="${q}"]`);
          const steps = l.content.quiz[q].tip.length - 1, cut = l.content.quiz[q].tip[0];
          for (let k = 0; k < steps; k++) {
            if (k === cut) await click(`[data-answer="${q}:${l.content.quiz[q].correct}"]`);
            else if (k) await page.evaluate((n) => document.querySelectorAll('.tip-anim')[n].querySelector('.btn.primary').click(), q);
            await wait(420);
            await look(where(`question ${q + 1}, tip step ${k + 1}`));
            if (k === cut - 1) await shot(folder, `check${q + 1}-${tag}`);
          }
        }
      }
    }
  // The glossary: the term of each lesson that shows a drawing of its own.
  if (only === null) {
    await page.setViewport(DESK);
    for (const lang of ['es', 'en']) {
      await open('index.html', lang, 'light');
      await click('[data-action="glossary"]');
      await wait(400);
      for (let more = true, k = 0; more && k < 300; k++) {
        await wait(60);
        await look(`glossary, term ${k + 1} [${lang}]`);
        more = await page.evaluate(() => { const b = document.querySelector('#gloss-next'); if (!b || b.disabled) return false; b.click(); return true; });
      }
      await shot('home', `glossary-${lang}`);
    }
  }
} finally {
  await browser.close();
}
// The same text in the same place is one problem, not one for each skin.
const once = new Map();
for (const f of failures) once.set(f.replace(/ \[[^\]]*\]/, '').replace(/, beat \d+/, ''), once.get(f.replace(/ \[[^\]]*\]/, '').replace(/, beat \d+/, '')) || f);
if (once.size || !views || !texts) {
  for (const f of once.values()) console.error('FAIL  ' + f);
  console.error(`\n${once.size} problems in ${views} views.`);
  process.exit(1);
}
console.log(`PASS: ${lessons.length} lesson${lessons.length === 1 ? '' : 's'}, ${views} views, ${states} of them states of a control, and ${texts} texts measured${quick ? '' : `, ${pictures} pictures in ${out}`}.`);

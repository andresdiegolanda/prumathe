/* Looks at a lesson in a real browser, for what a static check cannot measure, and leaves pictures of
   it to look at:
     node scripts/shots.mjs --lesson 15     one lesson
     node scripts/shots.mjs                 the pages, every written lesson and the glossary
     node scripts/shots.mjs --pages         only the pages, home and What Spring is, and the glossary
     --out FOLDER                           where the pictures go (by default .qa/shots)
     --quick                                measures, and takes no pictures
     --jobs N                               how many pages at once (by default 4)
   In both languages it walks every beat of the three scenes, every state that the controls of a
   drawing offer, all together, every step of the lab and every tip, and fails when a text leaves its
   box or its drawing, when two texts are one over the other, when the bubble of a beat covers the
   object that it talks about, an object that the beat marks, the title of the drawing or the mark of
   the moment, when something is cut, or wider than its place or than the screen, when a text of a
   drawing is too small on a phone, or when the console has an error. On a phone it also looks at each
   scene expanded, which is where a small text is read, and at the drawing beside each step of the lab.
   It takes the first and the last beat of each scene, each step of the lab and the checkpoint with a
   tip open, in Classic and Dark, on a desktop (1366 x 768) and on a phone (390 wide), and each state
   of the controls once, in Spanish, Classic and desktop (sceneN-state-...). One lesson takes more
   than a minute: run it in the background, with its output in a file.
   It needs puppeteer-core, in PRUMATHE_TOOLS or in a folder tmp/herramientas-node above this one, and a
   Chrome or an Edge (CHROME, or the usual places). Build the lesson first. */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { root, at, two, loadCourse, askedLesson, pageOf, pages, statesOf } from './lib.mjs';

const option = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : null);
const only = askedLesson(), quick = process.argv.includes('--quick'), pagesOnly = process.argv.includes('--pages'), width = Math.max(1, Number(option('--jobs')) || 4);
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
const lessons = pagesOnly ? [] : only === null ? course.written : [course.lessons[only]].filter((l) => l.content);
const DESK = { width: 1366, height: 768 }, PHONE = { width: 390, height: 844 };

// Runs in the page: every drawing in sight, in its own units, and what is wider than its place.
const measure = () => {
  const cut = (s) => (s.length > 44 ? s.slice(0, 44) + '...' : s).trim();
  const problems = [];
  let texts = 0;
  const wide = document.documentElement.scrollWidth - innerWidth;
  if (wide > 1) problems.push(`the page is ${wide} px wider than the screen`);
  for (const svg of document.querySelectorAll('#diagram svg, .tip-anim svg, .cmd-figure svg, .glossary-art svg, .hero-art svg, .expanded-model svg, .about-timeline svg')) {
    if (svg.getBoundingClientRect().width < 60) continue;
    const frame = svg.viewBox.baseVal, inverse = svg.getScreenCTM().inverse();
    const boxOf = (el) => {
      const r = el.getBoundingClientRect();
      const p = (x, y) => new DOMPoint(x, y).matrixTransform(inverse), a = p(r.left, r.top), b = p(r.right, r.bottom);
      return { l: a.x, t: a.y, r: b.x, b: b.y };
    };
    const all = [...svg.querySelectorAll('text')].filter((x) => x.textContent.trim() && !x.closest('.anim-token, .gone, marker')).map((el) => ({ el, s: cut(el.textContent), ...boxOf(el) }));
    // Something drawn later can cover a text whole, like the bean that a beat puts over its empty place:
    // that text is not in sight. It has to be opaque.
    const covers = [...svg.querySelectorAll('rect')]
      .filter((r) => { const s = getComputedStyle(r); return s.fill !== 'none' && !/, 0\)$/.test(s.fill) && Number(s.fillOpacity) === 1 && Number(s.opacity) === 1; })
      .map((el) => ({ el, ...boxOf(el) }));
    for (let i = all.length - 1; i >= 0; i--) {
      const x = all[i];
      if (covers.some((c) => c.l <= x.l + 0.5 && c.r >= x.r - 0.5 && c.t <= x.t + 1 && c.b >= x.b - 1 && x.el.compareDocumentPosition(c.el) & Node.DOCUMENT_POSITION_FOLLOWING)) all.splice(i, 1);
    }
    // A pixel and a half, in units of the drawing: on a phone the letters are rounded to whole pixels.
    const slack = Math.max(1, 1.5 * inverse.a);
    texts += all.length;
    // A drawing goes whole in its frame; the one that is expanded on a phone moves inside it.
    const place = svg.closest('.tip-pic, .diagram, .cmd-figure, .glossary-art'), r = svg.getBoundingClientRect(), f = place?.getBoundingClientRect();
    if (f && (r.right > f.right + 1.5 || r.left < f.left - 1.5 || r.bottom > f.bottom + 1.5)) problems.push(`a drawing is cut by its frame, ${Math.ceil(Math.max(r.right - f.right, f.left - r.left, r.bottom - f.bottom))} px (${place.className})`);
    // On a phone, a scene is read expanded, one pixel for each unit, and a tip where it is.
    const least = innerWidth > 480 ? 0 : svg.closest('.expanded-model') ? 9 : svg.closest('.tip-anim') ? 6 : 0;
    if (least)
      for (const x of all) {
        const size = parseFloat(getComputedStyle(x.el).fontSize) / inverse.a;
        if (size < least) problems.push(`"${x.s}" has letters of ${size.toFixed(1)} px on a phone; ${least} at least`);
      }
    for (const x of all) {
      if (x.l < -1 || x.t < -1 || x.r > frame.width + 1 || x.b > frame.height + 1) problems.push(`"${x.s}" leaves its drawing`);
      const box = x.el.closest('[data-box], .tip-p'), rect = box?.querySelector('rect');
      if (!rect) continue;
      const b = boxOf(rect);
      if (x.l < b.l - slack || x.r > b.r + slack || x.t < b.t - slack - 2 || x.b > b.b + slack + 2) problems.push(`"${x.s}" leaves its box by ${Math.ceil(Math.max(b.l - x.l, x.r - b.r, b.t - x.t, x.b - b.b))}`);
    }
    // A line of text is taller than its letters: a quarter of it can overlap with the one below.
    for (let i = 0; i < all.length; i++)
      for (let j = i + 1; j < all.length; j++) {
        const a = all[i], b = all[j], h = Math.min(a.b - a.t, b.b - b.t);
        if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 2 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > h * 0.4) problems.push(`"${a.s}" and "${b.s}" are one over the other`);
      }
  }
  // The bubble goes beside the object that it talks about. The container, and one that takes a third of
  // the drawing, has room inside.
  const bubble = document.querySelector('.anim-bubble'), area = document.querySelector('#diagram')?.getBoundingClientRect();
  if (bubble?.dataset.at) {
    const o = document.querySelector(`#diagram [data-node="${bubble.dataset.at}"]`)?.getBoundingClientRect(), b = bubble.getBoundingClientRect();
    if (o && !document.querySelector(`#diagram [data-node="${bubble.dataset.at}"][data-holds]`) && o.width * o.height < (area.width * area.height) / 3) {
      const covered = (Math.max(0, Math.min(o.right, b.right) - Math.max(o.left, b.left)) * Math.max(0, Math.min(o.bottom, b.bottom) - Math.max(o.top, b.top))) / (o.width * o.height);
      if (covered > 0.08) problems.push(`the bubble covers ${Math.round(covered * 100)} % of ${bubble.dataset.at}, the object it talks about`);
    }
  }
  // Nor on what says what the drawing is about, and when; nor on what the beat marks.
  if (bubble) {
    const b = bubble.getBoundingClientRect(), svg = document.querySelector('#diagram svg');
    const share = (r) => (Math.max(0, Math.min(r.right, b.right) - Math.max(r.left, b.left)) * Math.max(0, Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top))) / (r.width * r.height || 1);
    for (const x of svg.querySelectorAll(':scope > text')) if (x.getAttribute('y') < 72 && share(x.getBoundingClientRect()) > 0.03) problems.push(`the bubble covers the title of the drawing, "${cut(x.textContent)}"`);
    const moment = svg.querySelector('[data-node="moment"]');
    if (moment && share(moment.getBoundingClientRect()) > 0.03) problems.push('the bubble covers the mark of the moment');
    for (const x of svg.querySelectorAll('.anim-mark')) {
      const r = x.getBoundingClientRect(), covered = share(r);
      if (x.dataset.node !== bubble.dataset.at && !x.hasAttribute('data-holds') && r.width * r.height < (area.width * area.height) / 3 && covered > 0.25) problems.push(`the bubble covers ${Math.round(covered * 100)} % of ${x.dataset.node}, which the beat marks`);
    }
  }
  // Nothing goes out of its column to the right, also when the page cuts it and does not scroll.
  for (const column of document.querySelectorAll('.about-inner, .sidebar nav, .sidebar h2, .lesson-heading, .inspector, .quiz-wrap, .diagram-tools, .seg-options, .tip-anim, .dialog-body, .home-curriculum, .home-intro')) {
    const edge = column.getBoundingClientRect();
    if (!edge.width) continue;
    for (const el of column.querySelectorAll('*')) {
      if (el.closest('svg') && el.tagName !== 'svg') continue;
      if (el.closest('pre, .sr-only, input') || (el.closest('.expanded-model') && innerWidth <= 480) || el.tagName === 'OPTION') continue;
      const r = el.getBoundingClientRect();
      if (r.width && r.right > edge.right + 1.5) problems.push(`"${cut(el.textContent)}" goes ${Math.ceil(r.right - edge.right)} px out of its place (${column.className || column.tagName.toLowerCase()})`);
    }
    if (column.scrollWidth - column.clientWidth > 2) problems.push(`"${cut(column.textContent)}" is ${column.scrollWidth - column.clientWidth} px wider than its place`);
  }
  return { problems: [...new Set(problems)], texts };
};

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: process.env.CI ? ['--no-sandbox'] : [] });
const failures = [];
let states = 0, views = 0, texts = 0, pictures = 0;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** A page of its own, with an empty storage. */
async function session() {
  const page = await (await browser.createBrowserContext()).newPage(), errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  return {
    page,
    click: (sel) => page.evaluate((s) => { const el = document.querySelector(s); if (el) el.click(); return !!el; }, sel),
    look: async (where) => {
      const found = await page.evaluate(measure);
      views++;
      texts += found.texts;
      for (const p of [...errors.splice(0).map((e) => 'console: ' + e), ...found.problems]) failures.push(`${where}: ${p}`);
    },
    shot: async (folder, name) => {
      if (quick) return;
      fs.mkdirSync(path.join(out, folder), { recursive: true });
      await page.screenshot({ path: path.join(out, folder, name + '.png') });
      pictures++;
    },
    open: (file, lang, theme, view) => page.goto(`${pathToFileURL(at(file)).href}?lang=${lang}&theme=${theme}${view ? `&view=${view}` : ''}`, { waitUntil: 'load' }),
  };
}

async function lesson({ page, click, look, shot, open }, l, lang, theme, screen, tag) {
  const folder = `${two(l.id)}-${l.slug}`, where = (x) => `${folder}, ${x} [${tag}]`;
  await page.setViewport(screen);
  for (let f = 0; f < 3; f++) {
    await open(pageOf(l), lang, theme, `learn&step=${f}`);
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
    if (screen === PHONE) {
      await click('[data-action="expand"]');
      await look(where(`scene ${f + 1}, expanded`));
      if (lang === 'es' && theme === 'light') await shot(folder, `scene${f + 1}-expanded-${tag}`);
      await click('#dialog [data-close]');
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
      if (tag === 'es-light-desk') {
        await wait(quick ? 0 : 350);
        await shot(folder, `scene${f + 1}-state-${Object.entries(state).map(([k, v]) => `${k}-${/^M{9,}$/.test(v) ? 'longest' : v}`).join('-').replace(/[^\w.-]+/g, '_').slice(0, 90)}-${tag}`);
      }
      states++;
    }
  }
  await open(pageOf(l), lang, theme, 'lab');
  for (let i = 0; i < l.content.lab.length; i++) {
    if (i) await click('.scene-navigation [data-action="next"]');
    // A case shows all its hints.
    await page.evaluate(() => { for (let b; (b = document.querySelector('.inspector [data-hint]')); ) b.click(); });
    await page.evaluate(() => document.querySelectorAll('.inspector details').forEach((d) => (d.open = true)));
    await look(where(`step ${i + 1}`));
    await page.evaluate(() => { document.querySelectorAll('.inspector details').forEach((d) => (d.open = d.matches('.cmd-code'))); });
    await shot(folder, `lab${i + 1}-${tag}`);
    // On a phone the drawing of the step and its text take turns.
    if (screen === PHONE) {
      await click('button[data-surface="visual"]');
      await look(where(`step ${i + 1}, its drawing`));
      await click('button[data-surface="notes"]');
    }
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

const jobs = [];
for (const lang of ['es', 'en'])
  for (const [theme, screen, size] of [['light', DESK, 'desk'], ['dark', DESK, 'desk'], ['light', PHONE, 'phone'], ['dark', PHONE, 'phone']]) {
    const tag = `${lang}-${theme}-${size}`;
    if (only === null)
      jobs.push(async (s) => {
        await s.page.setViewport(screen);
        await s.open('index.html', lang, theme);
        await s.look(`home [${tag}]`);
        await s.shot('home', tag);
        if (!pages().about) return;
        // The page What Spring is scrolls: one picture for each screen of it.
        await s.open('what-spring-is.html', lang, theme);
        await s.look(`What Spring is [${tag}]`);
        for (let k = 1, more = !quick; more && k < 40; k++) {
          await s.shot('what-spring-is', `${tag}-${two(k)}`);
          more = await s.page.evaluate(() => { const m = document.querySelector('.about'), before = m.scrollTop; m.scrollTop += m.clientHeight - 40; return m.scrollTop > before; });
        }
      });
    for (const l of lessons) jobs.push((s) => lesson(s, l, lang, theme, screen, tag));
  }
// The glossary: every card, with its figure or the drawing of its lesson.
if (only === null)
  for (const lang of ['es', 'en'])
    jobs.push(async ({ page, click, look, shot, open }) => {
      await page.setViewport(DESK);
      await open('index.html', lang, 'light');
      await click('[data-action="glossary"]');
      await wait(400);
      for (let more = true, k = 0; more && k < 400; k++) {
        await wait(60);
        await look(`glossary, term ${k + 1} [${lang}]`);
        more = await page.evaluate(() => { const b = document.querySelector('#gloss-next'); if (!b || b.disabled) return false; b.click(); return true; });
      }
      await shot('home', `glossary-${lang}`);
    });
try {
  await Promise.all(
    Array.from({ length: Math.min(width, jobs.length) }, async () => {
      for (let job; (job = jobs.shift()); ) {
        const s = await session();
        await job(s);
        await s.page.browserContext().close();
      }
    }),
  );
} finally {
  // On a busy machine the browser takes more than the five seconds that browser.close() gives it, and
  // killing it then fails, with an error on screen, because its processes are already leaving. It is
  // asked to close and waited for; it is killed only if it stays.
  const chromeProcess = browser.process();
  const gone = new Promise((r) => (chromeProcess.exitCode === null ? chromeProcess.once('exit', () => r(true)) : r(true)));
  await browser.target().createCDPSession().then((s) => s.send('Browser.close')).catch(() => {});
  if (!(await Promise.race([gone, wait(60000).then(() => false)]))) await browser.close();
  await wait(300);
}
// The same text in the same place is one problem, not one for each skin.
const once = new Map();
for (const f of failures.sort()) {
  const key = f.replace(/ \[[^\]]*\]/, '').replace(/, (?:beat|term|tip step) \d+/, '').replace(/\d+ (px|%)/, '$1');
  if (!once.has(key)) once.set(key, f);
}
if (once.size || !views || !texts) {
  for (const f of once.values()) console.error('FAIL  ' + f);
  console.error(`\n${once.size} problems in ${views} views.`);
  process.exit(1);
}
console.log(`PASS: ${lessons.length} lesson${lessons.length === 1 ? '' : 's'}, ${views} views, ${states} of them states of a control, and ${texts} texts measured${quick ? '' : `, ${pictures} pictures in ${out}`}.`);

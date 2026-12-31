/* Visual checks in a real browser, for what a static check cannot measure: that every page opens
   without errors and without horizontal overflow, that every text of a lesson model stays inside
   its drawing, and that the big picture is drawn with every text inside its box, no piece over
   another, every zone label inside its zone and clear of the pieces, and what a piece shows
   inside (rows, cells, tables) with every text in its own frame and clear of the name of the
   piece. A big picture with a glossary also opens it: every text of every figure inside its box
   and its drawing, the pieces that a term lights, and the summary of a term, under the mouse, inside the window and clear of
   its word. A big picture with magnifiers opens each one and walks its steps: every text of
   every drawing inside its box and its drawing, and the box inside the scene and clear of the
   piece it magnifies, once the camera is still. In one lesson of each course, with an empty
   storage, it also walks the two marks of a lesson: moving on marks nothing, the button of the
   lab marks the lab, a passed checkpoint marks the checkpoint, and a new attempt is shown apart
   from its mark; an answer does not move the panel. In a course with its discussion set up (enabled in assets/forum.js), it walks
   the tab of the discussion and the lines that lead to it. In a course whose checkpoint opens the
   recording of a question, it opens every one and walks its steps: every line of code inside its
   panel. In a course with review cards, it turns each one in the three appearances that do not
   scroll the page: the card whole in the window, with nothing that scrolls. Run from anywhere, for every course and the home page or only for the folders
   named:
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

// A term that says where the scene draws it lights those pieces, those parts and those areas, and nothing else, while its card is open.
const litTerms = () => {
  const D = window.BIG_PICTURE, scene = D.config.scene, problems = [];
  if (!scene) return problems;
  const svg = document.querySelector('.bp-svg'), panel = document.querySelector('.bp-panel');
  const open = (id) => { const b = document.createElement('button'); b.dataset.term = id; panel.append(b); b.click(); };
  const at = (e) => (e.dataset.zone ? 'area:' + e.dataset.zone : e.dataset.part ? e.closest('.bp-node').dataset.node + '.' + e.dataset.part : e.dataset.node);
  for (const g of D.glossary) {
    open(g.id);
    const want = [...new Set(g.at?.[scene] || [])].sort().join(' '), lit = [...new Set([...svg.querySelectorAll('.bp-term-here')].map(at))].sort().join(' ');
    if (want !== lit) problems.push(`term ${g.id}: it lights "${lit}" and not "${want}"`);
    if (svg.classList.contains('bp-term-open') !== !!want) problems.push(`term ${g.id}: the rest of the scene`);
  }
  return problems;
};

// Runs in the page: every magnifier of a big picture, opened from its badge and walked step by step.
const measureLupas = async () => {
  const rect = (el) => el.getBoundingClientRect();
  const inside = (a, b, t = 0.75) => a.left >= b.left - t && a.top >= b.top - t && a.right <= b.right + t && a.bottom <= b.bottom + t;
  const apart = (a, b) => a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom;
  const cut = (s) => (s.length > 40 ? s.slice(0, 40) + '...' : s);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // When a box has no room the camera moves its piece, and it takes a moment: a step is measured
  // once the scene has stopped moving.
  const still = async () => {
    const scene = document.querySelector('.bp-svg');
    for (let n = 0, same = 0, last = null; n < 60 && same < 2; n++) {
      const now = scene.getAttribute('viewBox');
      same = now === last ? same + 1 : 0;
      last = now;
      await wait(25);
    }
  };
  const problems = [];
  const badges = [...document.querySelectorAll('.bp-lupa-badge')];
  let steps = 0;
  for (const badge of badges) {
    const id = badge.dataset.lupa;
    badge.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await wait(150);
    await still();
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
      await still();
    }
    box.querySelector('[data-act="lupa-close"]').click();
    await wait(100);
  }
  return { problems: [...new Set(problems)], lupas: badges.length, steps };
};

// The two marks of a lesson, walked in the first lesson page of a course with an empty storage. It
// supposes of a course only this: the key of its progress ends in -course-progress and keeps, by
// lesson slug, { lab, quiz }; the tabs are [data-tab="lab"] and [data-tab="check"]; and the controls
// and panels are [data-action="lab-done"], .lab-mark, [data-answer="question:option"], .quiz-score
// and .quiz-mark. The right answers are not written here: an option is right when it raises the score.
async function walkMarks(browser, folder, file) {
  const context = await browser.createBrowserContext();
  const tab = await context.newPage();
  const slug = path.basename(file, '.html');
  const at = (step, what) => new Error(`${folder}/${file}, marks, step ${step}: ${what}`);
  const marks = () =>
    tab.evaluate((s) => {
      const key = Object.keys(localStorage).find((k) => k.endsWith('-course-progress'));
      return (key && JSON.parse(localStorage.getItem(key) || '{}')[s]) || {};
    }, slug);
  const has = (sel) => tab.evaluate((s) => !!document.querySelector(s), sel);
  // Found and clicked in one evaluation, because every click draws the page again. The focus is
  // left on no control: on a tab, an arrow would move between tabs.
  const click = async (step, sel) => {
    const done = await tab.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) return false;
      el.click();
      document.activeElement?.blur();
      return true;
    }, sel);
    if (!done) throw at(step, `there is no ${sel}`);
    await new Promise((r) => setTimeout(r, 60));
  };
  const score = async (step) => {
    const text = await tab.evaluate(() => document.querySelector('.quiz-score')?.textContent || '');
    const m = /(\d+)\s*\/\s*(\d+)/.exec(text);
    if (!m) throw at(step, `.quiz-score shows "${text}", not a score`);
    return { right: Number(m[1]), total: Number(m[2]) };
  };
  try {
    await tab.setViewport({ width: DESK.width, height: DESK.height });
    await tab.goto(`${pathToFileURL(path.join(repo, folder, file)).href}?lang=es&theme=light`, { waitUntil: 'load' });
    // 1. With the right arrow, from the first step of the lab until the checkpoint: no mark. A course
    // whose app.js does not listen to the arrows moves on with its button.
    const arrows = fs.readFileSync(path.join(repo, folder, 'assets', 'app.js'), 'utf8').includes('ArrowRight');
    await click(1, '[data-tab="lab"]');
    if (await has('.lab-mark')) throw at(1, 'the first step of the lab already shows .lab-mark');
    let lastStep = false;
    for (let i = 0; i < 80 && !(await has('[data-answer]')); i++) {
      lastStep = await has('.lab-mark [data-action="lab-done"]');
      if (arrows) await tab.keyboard.press('ArrowRight');
      else await click(1, '[data-action="next"]');
      await new Promise((r) => setTimeout(r, 60));
    }
    if (!(await has('[data-answer]'))) throw at(1, `${arrows ? 'the right arrow' : 'the button that moves on'} does not reach the checkpoint`);
    let now = await marks();
    if (now.lab) throw at(1, `moving on marked the lab: ${JSON.stringify(now)}`);
    if (!lastStep) throw at(1, 'the last step of the lab has no .lab-mark with its button');
    // 2. Back in the last step, the button marks it and the block shows the mark.
    await click(2, '[data-tab="lab"]');
    await click(2, '.lab-mark [data-action="lab-done"]');
    now = await marks();
    if (now.lab !== true) throw at(2, `the button did not mark the lab: ${JSON.stringify(now)}`);
    const block = await tab.evaluate(() => {
      const el = document.querySelector('.lab-mark');
      return el ? { text: el.textContent.trim(), button: !!el.querySelector('[data-action="lab-done"]') } : null;
    });
    if (!block || block.button || !block.text.includes('✓')) throw at(2, `.lab-mark does not show the mark: ${JSON.stringify(block)}`);
    // 3. Every answer right: the checkpoint is marked.
    await click(3, '[data-tab="check"]');
    if (await has('.quiz-mark')) throw at(3, '.quiz-mark is there before the checkpoint is passed');
    const options = await tab.evaluate(() => [...document.querySelectorAll('[data-answer]')].map((b) => b.dataset.answer));
    const right = [];
    for (const answer of options) {
      const [q] = answer.split(':').map(Number);
      if (right[q]) continue;
      const before = (await score(3)).right;
      await click(3, `[data-answer="${answer}"]`);
      if ((await score(3)).right > before) right[q] = answer;
    }
    const full = await score(3);
    if (full.right !== full.total) throw at(3, `after trying every option the score is ${full.right} / ${full.total}`);
    now = await marks();
    if (now.quiz !== true) throw at(3, `every answer is right and the checkpoint has no mark: ${JSON.stringify(now)}`);
    // 4. One answer changed to a wrong one: the mark stays and the attempt loses one.
    const wrong = options.find((a) => a.split(':')[0] === '0' && a !== right[0]);
    await click(4, `[data-answer="${wrong}"]`);
    const less = await score(4);
    if (!(await has('.quiz-mark'))) throw at(4, 'a new attempt does not show .quiz-mark');
    if (less.right !== full.total - 1) throw at(4, `.quiz-score shows ${less.right} / ${less.total}, not one less than ${full.total}`);
    if ((await marks()).quiz !== true) throw at(4, 'a wrong answer removed the mark');
    // 5. Reload: the mark and an empty attempt.
    await tab.reload({ waitUntil: 'load' });
    await click(5, '[data-tab="check"]');
    if (!(await has('.quiz-mark'))) throw at(5, 'after a reload there is no .quiz-mark');
    const empty = await score(5);
    if (empty.right !== 0) throw at(5, `after a reload .quiz-score shows ${empty.right} / ${empty.total}, not zero`);
    // 6. An answer to the last question, at the bottom of the panel: the panel stays where it was.
    const [from, to] = await tab.evaluate(() => {
      const panel = () => document.querySelector('#lesson-panel');
      const last = [...document.querySelectorAll('[data-answer]')].pop();
      last.scrollIntoView({ block: 'end' });
      const at = panel().scrollTop;
      last.click();
      return [at, panel().scrollTop];
    });
    if (from === 0) throw at(6, 'the panel of the checkpoint does not scroll, so this step checks nothing');
    if (Math.abs(from - to) > 1) throw at(6, `answering moved the panel from ${from} to ${to}`);
    return null;
  } catch (err) {
    await tab.screenshot({ path: shot('FALLA', folder, 'marcas') }).catch(() => {});
    return err.message;
  } finally {
    await context.close();
  }
}

// The discussion of a lesson, in a course that has it enabled in assets/forum.js: its tab, the last
// one, in view on a phone; nothing of it in "sources"; the thread asked for when the tab opens and not
// before; and the line that leads to it below the last step of the lab and below a checkpoint once
// every question has an answer. From a file the box shows the link to the threads, not the widget.
// Without it, the tab is not there. In the reading skin, the section waits for its button.
async function walkForum(browser, folder, file) {
  const config = path.join(repo, folder, 'assets', 'forum.js');
  const enabled = fs.existsSync(config) && /^\s*enabled:\s*true/m.test(fs.readFileSync(config, 'utf8'));
  const context = await browser.createBrowserContext();
  const tab = await context.newPage();
  const fail = (what) => {
    throw new Error(`${folder}/${file}, discussion: ${what}`);
  };
  const open = (query) => tab.goto(`${pathToFileURL(path.join(repo, folder, file)).href}?${query}`, { waitUntil: 'load' });
  const has = (sel) => tab.evaluate((s) => !!document.querySelector(s), sel);
  const click = (sel) =>
    tab.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) throw new Error('there is no ' + s);
      el.click();
    }, sel);
  const loaded = () => tab.evaluate(() => !!document.querySelector('#forum')?.querySelector('a[href*="/discussions"]'));
  try {
    await tab.setViewport({ width: DESK.width, height: DESK.height });
    await open('lang=es&theme=light&view=sources');
    if (!enabled) {
      if (await has('[data-tab="forum"]')) fail('there is a tab for a discussion that is not set up');
      return null;
    }
    if (await has('#forum')) fail('"sources" still shows it');
    await click('#tab-forum');
    if (!(await loaded())) fail('its tab opens and does not ask for the thread');
    if (!tab.url().includes('view=forum')) fail('the address does not keep its tab');
    // The line below the lab, only in the last step.
    await click('[data-tab="lab"]');
    if (await has('.forum-ask')) fail('the first step of the lab already leads to it');
    for (let i = 0; i < 80 && !(await has('.lab-mark')); i++) await click('[data-action="next"]');
    await click('.forum-ask [data-tab="forum"]');
    if (!(await loaded())) fail('the line below the lab does not open it');
    // The line below the checkpoint, only when every question has an answer.
    await click('[data-tab="check"]');
    const total = await tab.evaluate(() => new Set([...document.querySelectorAll('[data-answer]')].map((b) => b.dataset.answer.split(':')[0])).size);
    for (let q = 0; q < total; q++) {
      if (await has('.forum-ask')) fail('the checkpoint leads to it before every question has an answer');
      await click(`[data-answer="${q}:0"]`);
    }
    await click('.forum-ask [data-tab="forum"]');
    if (!(await loaded())) fail('the line below the checkpoint does not open it');
    // On a phone, the open tab is inside the screen.
    for (const lang of ['es', 'en']) {
      for (const theme of ['light', 'dark', 'projector']) {
        await tab.setViewport({ width: PHONE.width, height: PHONE.height });
        await open(`lang=${lang}&theme=${theme}&view=forum`);
        const right = await tab.evaluate(() => document.querySelector('#tab-forum').getBoundingClientRect().right);
        if (right > PHONE.width) fail(`its tab ends at ${Math.round(right)} px on a phone, ${lang} ${theme}`);
      }
    }
    await open('lang=es&theme=reading');
    if (!(await has('#doc-forum [data-action="forum"]')) || (await loaded())) fail('in the reading skin it does not wait for its button');
    await click('#doc-forum [data-action="forum"]');
    if (!(await loaded())) fail('in the reading skin its button does not open it');
    return null;
  } catch (err) {
    await tab.screenshot({ path: shot('FALLA', folder, 'discusion') }).catch(() => {});
    return err.message.includes('discussion:') ? err.message : `${folder}/${file}, discussion: ${err.message}`;
  } finally {
    await context.close();
  }
}

// The two screens that only some courses have, each one looked up in what the course has: a question
// of the checkpoint that opens its own recording ([data-question-model] in assets/app.js), and the
// review cards of a unit (practice-unit-N.html?view=cards). With an empty storage, in a context apart.
const opensRecordings = (folder) => {
  const app = path.join(repo, folder, 'assets', 'app.js');
  return fs.existsSync(app) && fs.readFileSync(app, 'utf8').includes('data-question-model="');
};
const decksOf = (pages) => pages.filter((f) => /^practice-unit-\d+\.html$/.test(f));

// Runs in the page: every question of a checkpoint answered, and its recording walked to the end. The
// boxes are the ones of the drawing, in its own units, so the size of the screen changes nothing.
const measureCode = () => {
  const problems = [];
  let drawings = 0, steps = 0;
  const cut = (s) => (s.length > 40 ? s.slice(0, 40) + '...' : s);
  for (const q of new Set([...document.querySelectorAll('[data-answer]')].map((b) => b.dataset.answer.split(':')[0]))) {
    document.querySelector(`[data-answer="${q}:0"]`).click();
    const open = document.querySelector(`[data-question-model="${q}"]`);
    if (!open) continue;
    open.click();
    drawings++;
    for (let was; ; ) {
      steps++;
      const [, k, last] = /(\d+) \/ (\d+)/.exec(document.querySelector('#q-count')?.textContent || '') || [];
      const at = `question ${Number(q) + 1}, ${k ? `step ${k}` : 'its only drawing'}`;
      if (k && k === was) {
        problems.push(`${at}: the button of the next step does not move the drawing`);
        break;
      }
      was = k;
      const code = document.querySelector('#qmodel .mem-step:not(.off) [data-node$=":code"]'), panel = code?.querySelector('rect')?.getBBox();
      if (!panel?.width) {
        problems.push(`${at}: there is no code in its panel`);
        break;
      }
      for (const t of code.querySelectorAll('text')) {
        const b = t.getBBox();
        // An empty line of the code has no box.
        if (!b.width) continue;
        if (b.x < panel.x - 0.5 || b.x + b.width > panel.x + panel.width + 0.5 || b.y < panel.y - 1 || b.y + b.height > panel.y + panel.height + 1) problems.push(`${at}: the code "${cut(t.textContent.trim())}" leaves its panel`);
      }
      if (k === last) break;
      document.querySelector('[data-q-step="1"]').click();
    }
    document.querySelector('#dialog [data-close]').click();
  }
  return { problems, drawings, steps };
};

// Runs in the page: the review cards of a unit, turned one by one. A card that is longer than its
// place makes something around it, or inside it, scroll, or what is around it cuts it.
const measureCards = () => {
  const problems = [], all = Number(/\/ (\d+)/.exec(document.querySelector('.pr-total span')?.textContent || '')?.[1]);
  let cards = 0;
  for (let turn; (turn = document.querySelector('[data-card="turn"]')); ) {
    turn.click();
    cards++;
    const card = document.querySelector('.pr-card'), around = [];
    for (let el = card; el; el = el.parentElement) around.push(el);
    for (const el of [...around, ...card.querySelectorAll('*')]) {
      const more = el.scrollHeight - el.clientHeight;
      if (el.clientHeight && more > 1 && (el === document.documentElement || (around.includes(el) ? /auto|scroll|hidden|clip/ : /auto|scroll/).test(getComputedStyle(el).overflowY))) problems.push(`the review card "${card.querySelector('h2').textContent}" is ${more} px longer than its place`);
    }
    document.querySelector('[data-card="known"]').click();
  }
  if (cards > 0 && cards !== all) problems.push(`only ${cards} of the ${all} review cards were turned`);
  return { problems: [...new Set(problems)], cards };
};

async function walkRecordings(browser, folder, pages) {
  const context = await browser.createBrowserContext();
  const tab = await context.newPage();
  const problems = [];
  let drawings = 0, steps = 0;
  try {
    await tab.setViewport({ width: DESK.width, height: DESK.height });
    for (const lang of ['es', 'en']) {
      for (const file of pages.filter((f) => f.startsWith('lessons/'))) {
        await tab.goto(`${pathToFileURL(path.join(repo, folder, file)).href}?lang=${lang}&theme=light&view=check`, { waitUntil: 'load' });
        const found = await tab.evaluate(measureCode);
        drawings += found.drawings;
        steps += found.steps;
        // A line that leaves its panel leaves it in every step: the first one names it.
        const seen = new Set();
        for (const p of found.problems) {
          const what = p.replace(/, step \d+/, '');
          if (!seen.has(what)) problems.push(`${folder}/${file} [${lang}], step by step: ${p}`);
          seen.add(what);
        }
      }
    }
    if (drawings === 0) problems.push(`${folder}, step by step: no question of a checkpoint opens its recording`);
  } catch (err) {
    problems.push(`${folder}, step by step: ${err.message}`);
  } finally {
    await context.close();
  }
  return { problems, drawings: drawings / 2, steps };
}

async function walkCards(browser, folder, decks) {
  const context = await browser.createBrowserContext();
  const tab = await context.newPage();
  const problems = [];
  let cards = 0;
  const looks = ['light', 'dark', 'projector'].flatMap((theme) => ['es', 'en'].map((lang) => ({ theme, lang })));
  try {
    await tab.setViewport({ width: DESK.width, height: DESK.height });
    for (const { theme, lang } of looks) {
      for (const file of decks) {
        await tab.goto(`${pathToFileURL(path.join(repo, folder, file)).href}?view=cards&lang=${lang}&theme=${theme}`, { waitUntil: 'load' });
        const found = await tab.evaluate(measureCards), where = `${folder}/${file} [${lang} ${theme} ${DESK.width}x${DESK.height}]`;
        cards += found.cards;
        if (found.cards === 0) problems.push(`${where}: there are no review cards`);
        for (const p of found.problems) problems.push(`${where}: ${p}`);
      }
    }
  } catch (err) {
    problems.push(`${folder}, review cards: ${err.message}`);
  } finally {
    await context.close();
  }
  return { problems, cards: cards / looks.length };
}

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
      const big = /(?:(?:^|-)picture|^patterns)\.html$/.test(file);
      const first = file === 'index.html';
      const configs = [DESK, PHONE, ...(folder !== 'site' && (big || first) ? OTHER : []), ...(big ? SCENE : [])];
      // A page with several scenes measures each one, in both languages: its address names it with p.
      if (file === 'patterns.html') {
        await page.goto(pathToFileURL(path.join(repo, folder, file)).href, { waitUntil: 'load' });
        const ids = await page.evaluate(() => window.BIG_PICTURE.menu.groups.flatMap((g) => g.items).filter((x) => x.ready).map((x) => x.id));
        configs.push(...ids.flatMap((p) => SCENE.map((c) => ({ ...c, p }))));
      }
      for (const cfg of configs) {
        errors.length = 0;
        await page.setViewport({ width: cfg.width, height: cfg.height });
        await page.goto(`${pathToFileURL(path.join(repo, folder, file)).href}?lang=${cfg.lang}&theme=${cfg.theme}${cfg.p ? `&p=${cfg.p}` : ''}`, { waitUntil: 'load' });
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
            // It waits for the summary itself; when it never comes, the check below says so.
            await page.waitForFunction(() => document.querySelector('.bp-term-pop')?.hidden === false, { timeout: 5000 }).catch(() => {});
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
          found.problems.push(...(await page.evaluate(litTerms)));
        }
        if (rendered && big && SCENE.includes(cfg) && (await page.$('.bp-lupa-badge'))) {
          lupas = await page.evaluate(measureLupas);
          found.problems.push(...lupas.problems);
        }
        loads++;
        if (big && SCENE.includes(cfg) && file !== 'patterns.html') pieces = found.pieces;
        const problems = [...new Set([...errors.map((e) => 'console error: ' + e), ...found.problems])];
        const where = `${folder}/${file}${cfg.p ? ' ' + cfg.p : ''} [${label(cfg)}]`;
        if (problems.length > 0) {
          for (const p of problems.slice(0, 6)) failures.push(`${where}: ${p}`);
          if (problems.length > 6) failures.push(`${where}: and ${problems.length - 6} more`);
          await page.screenshot({ path: shot('FALLA', folder, file, cfg.lang, cfg.theme, cfg.width) });
        } else if ((big && cfg === SCENE[0]) || (first && cfg === PHONE)) {
          await page.screenshot({ path: shot(folder, file, cfg.lang, cfg.theme, cfg.width) });
        }
      }
    }
    const marked = pages.find((f) => f.startsWith('lessons/'));
    if (marked) {
      const problem = await walkMarks(browser, folder, marked);
      if (problem) failures.push(problem);
      const talk = await walkForum(browser, folder, marked);
      if (talk) failures.push(talk);
    }
    const recordings = opensRecordings(folder) ? await walkRecordings(browser, folder, pages) : null;
    const decks = decksOf(pages);
    const cards = decks.length > 0 ? await walkCards(browser, folder, decks) : null;
    failures.push(...(recordings?.problems ?? []), ...(cards?.problems ?? []));
    const bad = failures.length - before;
    console.log(`${bad === 0 ? 'PASS' : 'FAIL'} ${folder}: ${pages.length} pages, ${loads} page loads${pieces ? `, ${pieces} pieces of the big picture measured in two languages` : ''}${glossary ? `, a glossary of ${glossary.terms} terms with ${glossary.figures} figures measured in two languages` : ''}${lupas ? `, ${lupas.lupas} magnifiers with ${lupas.steps} steps measured in two languages` : ''}${marked ? ', the two marks of a lesson and its discussion walked' : ''}${recordings ? `, the code of ${recordings.drawings} questions measured step by step in two languages` : ''}${cards ? `, ${cards.cards} review cards measured in three appearances and two languages` : ''}${bad ? `, ${bad} problem${bad === 1 ? '' : 's'}` : ''}`);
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

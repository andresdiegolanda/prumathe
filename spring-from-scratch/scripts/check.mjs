/* Static validation of the course. It opens no browser and starts no container:
     node scripts/check.mjs                      the whole course, and that what is generated is up to date
     node scripts/check.mjs --lesson 15          one lesson, against its lab and the shared rules
     node scripts/check.mjs --lesson 15 --plan   what that lesson has to bring, before writing it
   It lists every problem that it finds, in the standard output, and ends with 1 when there is one. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { root, at, read, two, loadCourse, askedLesson, termsOf, labOf, rightPlaces, generateAll, sourceOf, assetOf, pageOf, pages, statesOf, loadAbout, loadPicture, casesOf, solutionOf, repair } from './lib.mjs';

const LANGS = ['en', 'es'];
const only = askedLesson();
const course = loadCourse({ only });
const { source, lessons, written, vocabulary, visuals, commands } = course;
const problems = [];
const ok = (value, message) => {
  if (!value) problems.push(message);
  return !!value;
};

if (process.argv.includes('--plan')) {
  const l = lessons[only ?? 0], lab = labOf(l.id);
  console.log(`Lesson ${two(l.id)} · ${l.title.en} · ${l.title.es}
Source:         ${sourceOf(l)}${l.content ? '' : ' (not written yet)'}
Unit:           ${l.unit}. ${source.units[l.unit].en}
Lab:            labs/lab${two(l.id)}, package club.lab${two(l.id)}; experiments: ${Object.keys(lab.experiments).join(', ') || 'none yet'}
Right options:  ${rightPlaces(l.id, lessons.length).join(', ')} (the place of the right option in each of the three questions, from 0)
Terms it owns:  ${vocabulary.filter((v) => v.slug === l.slug).map((v) => `${v.id} (${v.term.en} / ${v.term.es})`).join(', ') || 'none'}
Before it:      ${lessons.slice(Math.max(0, l.id - 3), l.id).map((x) => `${two(x.id)} ${x.title.en}`).join('; ') || 'nothing'}
After it:       ${lessons[l.id + 1] ? `${two(l.id + 1)} ${lessons[l.id + 1].title.en}` : 'nothing'}`);
  process.exit(0);
}

// ------------------------------------------------------------------ texts

const DASHES = /[\u2013\u2014]/;
// Forms that are not voseo and cannot be anything else.
const NOT_VOSEO = /(?<![\p{L}])(?:tienes|puedes|quieres|debes|eres|sabes|vosotros|tú|contigo|haces|dices)(?![\p{L}])/iu;
function bilingual(v, where) {
  if (!ok(v && typeof v.en === 'string' && typeof v.es === 'string' && v.en.trim() && v.es.trim(), `${where}: a text without its two languages`)) return false;
  ok(!DASHES.test(v.en + v.es), `${where}: an en or em dash`);
  ok(!/[áéíóúñ¿¡]/i.test(v.en), `${where}: Spanish letters in English: ${v.en.slice(0, 60)}`);
  ok(!NOT_VOSEO.test(v.es), `${where}: Spanish that is not voseo: "${NOT_VOSEO.exec(v.es)?.[0]}"`);
  ok(!/(?:\b(?:lesson|lección) \d)/i.test(v.en + ' ' + v.es), `${where}: names a lesson by its number, which can change; say what it teaches`);
  for (const lang of LANGS) ok((v[lang].match(/`/g) || []).length % 2 === 0, `${where} (${lang}): a backtick without its pair`);
  return true;
}
// A text of a drawing: SVG shows it as it is.
const noCode = (v, where) => ok(!/`/.test(typeof v === 'string' ? v : `${v?.en}${v?.es}`), `${where}: backticks only work in the texts of the page, not in a drawing or a tip`);
const url = (s, where) => ok(Array.isArray(s) && s.length === 2 && s[0] && /^https:\/\//.test(s[1]), `${where}: a source is [name, https address]`);

// ------------------------------------------------------------------ the drawings

const attr = (tag, name) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const plain = (s) => s.replace(/<[^>]*>/g, '').replace(/&(amp|lt|gt|quot|#39);/g, (_, c) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[c]);
/** What can be read in the SVG without a browser: shapes and anchors inside the drawing, objects with
    one name, one mark of the moment, and the code, whose letters all have the same width, in its box. */
function checkSvg(svg, where, { moment = true } = {}) {
  ok(!/undefined|NaN|\[object/.test(svg), `${where}: the drawing has an undefined value`);
  for (const [tag] of svg.matchAll(/<rect [^>]*>/g)) {
    const [x, y, w, h] = ['x', 'y', 'width', 'height'].map((n) => Number(attr(tag, n)));
    ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 760 && y + h <= 460, `${where}: a shape leaves the 760 x 460 drawing at ${x},${y} (${w} x ${h})`);
  }
  for (const [tag] of svg.matchAll(/<text [^>]*>/g)) {
    const x = Number(attr(tag, 'x')), y = Number(attr(tag, 'y'));
    ok(x >= 0 && x <= 760 && y >= 8 && y <= 456, `${where}: a text leaves the drawing at ${x},${y}`);
  }
  for (const [, body] of svg.matchAll(/<g data-box=""[^>]*>([\s\S]*?)<\/g>/g)) {
    const rect = /<rect [^>]*>/.exec(body)?.[0];
    if (!rect) continue;
    const left = Number(attr(rect, 'x')), right = left + Number(attr(rect, 'width'));
    for (const [, tag, inside] of body.matchAll(/(<text [^>]*>)([\s\S]*?)<\/text>/g)) {
      if (!tag.includes('Consolas')) continue;
      const w = plain(inside).length * Number(attr(tag, 'font-size')) * 0.59, x = Number(attr(tag, 'x')), anchor = attr(tag, 'text-anchor') || 'start';
      const from = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      ok(from >= left - 1 && from + w <= right + 1, `${where}: "${plain(inside)}" is wider than its box by ${Math.ceil(Math.max(left - from, from + w - right))}`);
    }
  }
  const ids = [...svg.matchAll(/data-node="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids)) ok(ids.filter((x) => x === id).length === 1, `${where}: two objects are called ${id}`);
  if (moment) ok([...svg.matchAll(/data-moment="(start|call|stop|build|own)"/g)].length === 1, `${where}: draw k.moment('start'), k.moment('call') or another mark of the moment once`);
}

// ------------------------------------------------------------------ one lesson

const count = { states: 0, scenes: 0, beats: 0, steps: 0, experiments: 0, questions: 0, terms: 0 };
const longest = { en: 0, es: 0 }, shortest = { en: 0, es: 0 };
function checkLesson(l) {
  const c = l.content, me = `${two(l.id)} ${l.slug}`, lab = labOf(l.id);
  for (const key of ['intro', 'experiment', 'takeaway']) bilingual(c[key], `${me}, ${key}`);
  if (!ok(typeof c.model === 'function', `${me}: model is a function`)) return;
  if (!ok(c.scenes?.length === 3, `${me}: three scenes`)) return;
  url(c.source, `${me}, source`);
  if (c.changed) {
    bilingual(c.changed.text, `${me}, changed`);
    ok(/^\d+\.\d+/.test(c.changed.since || ''), `${me}, changed: since is the version from which it changed`);
    ok(c.changed.text.en.includes(c.changed.since) && c.changed.text.es.includes(c.changed.since), `${me}, changed: the text says the version, ${c.changed.since}`);
    url(c.changed.source, `${me}, changed`);
  }

  // The scenes: every one drawn in every skin and language, and told in beats over its own objects.
  c.scenes.forEach((f, step) => {
    const scene = `${me}, scene ${step + 1}`;
    count.scenes++;
    for (const key of ['title', 'text', 'rule']) bilingual(f[key], `${scene}, ${key}`);
    let first = null;
    for (const theme of visuals.themes)
      for (const lang of LANGS) {
        const out = visuals.render(c.model, step, {}, lang, theme);
        checkSvg(out.svg, `${scene} (${lang}, ${theme})`);
        first ??= out;
        // Each state that the controls offer, all together, is drawn too, and its story if the model tells it.
        for (const state of statesOf(out.controls).slice(1)) {
          const changed = visuals.render(c.model, step, state, lang, theme), where = `${scene} (${lang}, ${theme}, ${Object.entries(state).map((x) => x.join(' = ')).join(', ')})`;
          checkSvg(changed.svg, where);
          if (changed.story) for (const m of visuals.beats(changed.story, lang, theme)) if (m.add) checkSvg(`<g data-moment="start"/>${m.add}`, where + ', what a beat adds');
          count.states++;
        }
      }
    const nodes = new Set([...first.svg.matchAll(/data-node="([^"]+)"/g)].map((m) => m[1]));
    ok(f.beats.length >= 2 && f.beats.length <= 5, `${scene}: two to five beats`);
    const place = (p, where, what) => ok(Array.isArray(p) ? p.length === 2 && p[0] >= 0 && p[0] <= 760 && p[1] >= 0 && p[1] <= 460 : nodes.has(p), `${where}: ${what} ${JSON.stringify(p)} is not in the drawing. It has: ${[...nodes].join(', ')}`);
    f.beats.forEach((b, k) => {
      const where = `${scene}, beat ${k + 1}`;
      count.beats++;
      bilingual(b, where);
      ok(b.en.split(/\s+/).length <= 60, `${where}: more than 60 words; a beat is one or two sentences`);
      ok(b.go || b.add?.length || b.mark?.length, `${where}: nothing moves, appears or is marked`);
      for (const d of b.add || []) {
        ok(visuals.DRAWINGS.includes(d[0]), `${where}: there is no drawing called ${d[0]}`);
        d.flat().forEach((x) => x && typeof x === 'object' && bilingual(x, `${where}, drawing`) && noCode(x, `${where}, drawing`));
        if (['bean', 'object', 'recipe', 'ring', 'output'].includes(d[0])) nodes.add(d[1]);
        if (d[0] === 'output' && ok(Array.isArray(d[6]), `${where}: output is [id, x, y, w, title, [line, ...]]`)) d[6].forEach((_, n) => nodes.add(`${d[1]}:${n + 1}`));
      }
      if (b.go) {
        ok(b.go.length >= 3, `${where}: go is [label, from, to, color]`);
        if (typeof b.go[0] === 'object') bilingual(b.go[0], `${where}, token`);
        place(b.go[1], where, 'the start of the token');
        place(b.go[2], where, 'the end of the token');
      }
      if (b.at !== undefined) place(b.at, where, 'the bubble');
      (b.mark || []).forEach((id) => place(id, where, 'the mark'));
    });
    for (const theme of visuals.themes)
      for (const lang of LANGS) for (const m of visuals.beats(f.beats, lang, theme)) if (m.add) checkSvg(`<g data-moment="start"/>${m.add}`, `${scene}, what a beat adds (${lang}, ${theme})`);
  });

  // The lab: every experiment and every file that a step names is in the kit.
  ok(c.lab?.length >= 4, `${me}: the lab has four steps or more`);
  for (const name of lab.repeated) ok(false, `${me}: two test methods of labs/lab${two(l.id)} are called ${name}`);
  const used = new Set();
  const experiment = (name, where) => {
    used.add(name);
    ok(lab.experiments[name], `${where}: labs/lab${two(l.id)} has no experiment called ${name}. It has: ${Object.keys(lab.experiments).join(', ') || 'none'}`);
  };
  (c.lab || []).forEach((s, i) => {
    const where = `${me}, step ${i + 1}`;
    count.steps++;
    for (const key of ['title', 'text']) bilingual(s[key], `${where}, ${key}`);
    for (const key of ['predict', 'why', 'limit', 'ide']) if (s[key]) bilingual(s[key], `${where}, ${key}`);
    ok([s.run, s.case, s.all, s.app, s.tool, s.terminal].filter(Boolean).length <= 1, `${where}: only one of run, case, all, app, tool and terminal`);
    if (s.tool) {
      ok(commands.TOOLS.includes(s.tool), `${where}: tool is ${commands.TOOLS.join(', ')}`);
      if (s.tool !== 'deps') ok(lab.main, `${where}: ${s.tool} needs an application, and labs/lab${two(l.id)} has none`);
      for (const key of ['predict', 'why', 'limit']) ok(s[key], `${where}: a step with ${s.tool} has its ${key}`);
      ok(s.see?.some((o) => o.where === 'terminal' && o.out.length), `${where}: quote in T(...) lines that ${s.tool} prints`);
    }
    if (s.case) {
      count.experiments++;
      experiment(s.case, where);
      for (const key of ['why', 'limit']) ok(s[key], `${where}: a case has its ${key}, which the page shows with the solution`);
      ok(s.hints?.length === 3, `${where}: a case has three hints`);
      (s.hints || []).forEach((h, k) => bilingual(h, `${where}, hint ${k + 1}`));
      ok(s.fails?.some((x) => typeof x === 'string' && x.startsWith(`FAILED ${s.case} (`)), `${where}: fails quotes the line FAILED ${s.case} (...) that it prints with the code as it comes`);
      ok(s.see?.some((o) => o.where === 'terminal' && o.out.length), `${where}: quote in T(...) the lines that it prints once it is repaired`);
      ok(!s.open && !s.change, `${where}: a case does not say which file to open nor what to change: finding it is the case`);
    }
    if (s.after !== undefined) ok(Number.isInteger(s.after) && s.after >= 0 && s.after <= casesOf(l).length, `${where}: after says how many of the first cases are already repaired when this step runs`);
    ok(s.run || s.case || s.all || s.app || s.tool || s.terminal || s.ide, `${where}: it does not say what to do, in the terminal or in the IDE`);
    if (s.run) {
      count.experiments++;
      experiment(s.run, where);
      for (const key of ['predict', 'why', 'limit']) ok(s[key], `${where}: a step with an experiment has its ${key}`);
      ok(s.see?.some((o) => o.where === 'terminal' && o.out.length), `${where}: quote in T(...) the lines that the experiment prints`);
    }
    ok(s.scene === undefined || [0, 1, 2].includes(s.scene), `${where}: scene is 0, 1 or 2, the one that its button plays`);
    if (s.beside) {
      const { scene = 0, beat = 0, state = {}, ...others } = s.beside;
      ok(!Object.keys(others).length, `${where}: beside is { scene, beat, state }, and it says ${Object.keys(others).join(', ')}`);
      if (ok(c.scenes[scene]?.beats[beat], `${where}: beside is { scene, beat, state }, from 0, and that beat does not exist`)) {
        const offered = statesOf(visuals.render(c.model, scene, {}, 'en', 'light').controls);
        for (const [key, v] of Object.entries(state)) ok(offered.some((x) => x[key] === v), `${where}: beside asks for ${key} = ${v}, and the controls of that scene do not offer it`);
      }
    }
    if (s.app || s.tool === 'runjar') ok(s.see?.some((o) => o.where === 'browser'), `${where}: a step that starts the application says with W(...) what to open in the browser`);
    if (s.app) ok(lab.main, `${where}: labs/lab${two(l.id)} has no application`);
    for (const name of s.open || []) ok(lab.files[name] && !lab.files[name].twice, `${where}: ${lab.files[name] ? 'two files are' : 'no file is'} called ${name} in labs/lab${two(l.id)}`);
    ok(s.see?.length, `${where}: it does not say what to observe`);
    (s.see || []).forEach((o) => {
      ok(['terminal', 'ide', 'browser'].includes(o.where), `${where}: observe with T(...), I(...) or W(...)`);
      if (o.where === 'browser') {
        ok(s.app || s.tool === 'runjar', `${where}: W(...) is for a step that starts the application, with app: true or tool: 'runjar'`);
        ok(/^\/[^\s]*$/.test(o.path || ''), `${where}: W(...) says the path to open, which starts with /`);
        ok(Number.isInteger(o.status) && o.status >= 100 && o.status < 600, `${where}: W(...) says the status of the answer as a number`);
        ok(o.text.every((x) => typeof x === 'string' && x), `${where}: the texts of the answer are texts, the same in both languages`);
        ok(o.text.length || o.status !== 200, `${where}: W(...) says a text that is in the answer of ${o.path}`);
        ok(!o.user || /^[^:\s]+:\S+$/.test(o.user), `${where}: user is 'name:password'`);
      }
      bilingual(o, `${where}, observe`);
      ok(o.out.every((x) => typeof x === 'string'), `${where}: the lines of the output are texts, the same in both languages`);
    });
    if (s.change) {
      bilingual(s.change.text, `${where}, change`);
      bilingual(s.change.result, `${where}, change`);
      ok(s.change.covered, `${where}: covered names the experiment that checks the result of the change`);
      experiment(s.change.covered, where);
    }
    for (const runner of commands.RUNNERS) {
      const line = commands.line(s, l.id, runner);
      if (!line) continue;
      ok(!/["'$`<>|&;]/.test(line), `${where}: the line has a character that some shell reads in its own way: ${line}`);
      line.split('\n').forEach((x) => {
        const said = commands.explain(x);
        if (ok(said, `${where}: assets/commands.js does not explain the line ${x}`)) said.parts.forEach((p) => bilingual(p.about, `${where}, ${p.text}`));
      });
    }
  });
  for (const name of Object.keys(lab.experiments)) {
    ok(used.has(name), `${me}: no step uses the experiment ${name} of labs/lab${two(l.id)}`);
    ok(!['run', ...commands.TOOLS].includes(name), `${me}: an experiment cannot be called ${name}: it is a word of the launcher`);
  }
  checkCases(l, lab, me);

  // The checkpoint.
  ok(c.quiz?.length === 3, `${me}: three questions`);
  const places = rightPlaces(l.id, lessons.length), mine = { en: 0, es: 0 };
  (c.quiz || []).forEach((q, i) => {
    const where = `${me}, question ${i + 1}`;
    count.questions++;
    bilingual(q.question, where);
    bilingual(q.explanation, `${where}, explanation`);
    if (!ok(q.options?.length === 3 && q.why?.length === 3, `${where}: three options, each with its why`)) return;
    q.options.forEach((o) => bilingual(o, `${where}, option`));
    ok(q.correct === places[i], `${where}: the right option goes in the place ${places[i]}, so that the places come out even in the course`);
    for (const lang of LANGS) {
      const len = q.options.map((o) => o[lang].length), right = len[q.correct], other = Math.max(...len.filter((_, k) => k !== q.correct));
      ok(new Set(q.options.map((o) => o[lang])).size === 3, `${where}: two equal options`);
      ok(right <= other * 1.3, `${where} (${lang}): the right option is far longer than the others`);
      if (right >= other) mine[lang]++;
      if (q.options.every((o, k) => k === q.correct || o[lang].length > right)) shortest[lang]++;
    }
    q.why.forEach((w, k) => {
      if (k === q.correct) return ok(w === null, `${where}: the right option has null in why; its text is the explanation`);
      if (!bilingual(w, `${where}, why ${k}`)) return;
      for (const lang of LANGS) {
        ok(w[lang].length <= 200, `${where}, why ${k} (${lang}): ${w[lang].length} characters; 200 at most`);
        ok(!w[lang].includes(q.options[q.correct][lang]), `${where}, why ${k} (${lang}): it says the right option`);
      }
    });
    if (!ok(Array.isArray(q.tip), `${where}: it has no tip`)) return;
    const [cut, ...steps] = q.tip;
    ok(cut >= 2 && cut < steps.length, `${where}, tip: two steps or more before the answer, and one or more after it (${cut} of ${steps.length})`);
    steps.forEach(([en, es, pieces], k) => {
      bilingual({ en, es }, `${where}, tip step ${k + 1}`);
      noCode({ en, es }, `${where}, tip step ${k + 1}`);
      ok(pieces && typeof pieces === 'object' && Object.keys(pieces).length, `${where}, tip step ${k + 1}: nothing changes in the drawing`);
      for (const p of Object.values(pieces || {})) for (const v of p ? [p.name, p.sub] : []) if (Array.isArray(v)) bilingual({ en: v[0], es: v[1] }, `${where}, tip step ${k + 1}, piece`);
    });
    for (const [k, lang] of LANGS.entries()) {
      const said = steps.slice(0, cut).map((s) => s[k]).join(' ').toLowerCase(), right = q.options[q.correct][lang].toLowerCase();
      ok(right.length < 7 || !said.includes(right), `${where}, tip (${lang}): it says the right option`);
    }
  });
  for (const lang of LANGS) {
    ok(mine[lang] <= 1, `${me} (${lang}): the right option is the longest in ${mine[lang]} of the three questions; one at most`);
    longest[lang] += mine[lang];
  }

  // The terms that it adds to the glossary, and the words of the takeaway.
  const terms = termsOf(course, l), words = [...GLOSSARY.values()].flat();
  for (const v of vocabulary.filter((x) => x.slug === l.slug)) ok(terms.some((g) => g.id === v.id), `${me}: it owns the term ${v.id} of src/vocabulary.js and does not explain it`);
  for (const g of terms) {
    const where = `${me}, term ${g.id}`, known = vocabulary.find((v) => v.id === g.id);
    count.terms++;
    if (!bilingual(g.term, `${where}: its name`)) continue;
    ok(!known || (known.term.en === g.term.en && known.term.es === g.term.es), `${where}: src/vocabulary.js calls it ${known?.term.en} / ${known?.term.es}`);
    ok(!known || known.slug === l.slug, `${where}: src/vocabulary.js gives it to ${known?.slug}`);
    bilingual(g.short, `${where}, short`);
    if (g.more) bilingual(g.more, `${where}, more`);
    if (g.figure) bilingual(g.figure.caption, `${where}, figure`);
    ok(g.scene === undefined || [0, 1, 2].includes(g.scene), `${where}: scene is 0, 1 or 2`);
    for (const lang of LANGS) {
      ok(g.match?.[lang]?.some((w) => w.toLowerCase() === g.term[lang].toLowerCase()), `${where}: match.${lang} has its own name, ${g.term[lang]}`);
      for (const w of g.match?.[lang] || []) ok(new Set(words.filter((x) => x.lang === lang && x.word === w.toLowerCase()).map((x) => x.id)).size === 1, `${where}: the word "${w}" (${lang}) is of two terms`);
    }
  }
  if (c.takeaway)
    for (const lang of LANGS) {
      const n = c.takeaway[lang].split(/\s+/).length, low = c.takeaway[lang].toLowerCase();
      ok(n >= 20 && n <= 60, `${me}, takeaway (${lang}): ${n} words; 20 to 60`);
      ok(words.some((x) => x.lang === lang && low.includes(x.word)), `${me}, takeaway (${lang}): no word of the glossary`);
    }
}
/** The cases of a practice without a guide: each one with its solution, which fits the code as it comes,
    alone and after the ones before it; no hint gives it away, and neither does the lab. */
function checkCases(l, lab, me) {
  const cases = casesOf(l), dir = `labs/lab${two(l.id)}`, folder = at(dir, 'solution');
  for (const f of fs.existsSync(folder) ? fs.readdirSync(folder) : []) ok(cases.some((name) => f === `${name}.diff`), `${me}: ${dir}/solution/${f} is of no case of the lesson`);
  if (!cases.length) return;
  ok(new Set(cases).size === cases.length, `${me}: two cases have the same experiment`);
  const kit = () => {
    const changed = new Map();
    return [(f) => changed.get(f) ?? (fs.existsSync(at(dir, f)) ? read(dir, f) : null), (f, text) => changed.set(f, text)];
  };
  const all = kit();
  for (const name of cases) {
    const where = `${me}, solution of ${name}`;
    try {
      const solution = solutionOf(l.id, name);
      if (!ok(solution?.hunks.length, `${where}: ${dir}/solution/${name}.diff is missing, or has no piece`)) continue;
      repair(solution.hunks, ...kit());
      repair(solution.hunks, ...all);
      const added = solution.text.split('\n').filter((x) => x[0] === '+').map((x) => x.slice(1).trim()).filter((x) => x.length > 8);
      for (const h of l.content.lab.find((s) => s.case === name).hints || []) for (const lang of LANGS) for (const x of added) ok(!h[lang]?.includes(x), `${where}: a hint has a line of it: ${x}`);
    } catch (err) {
      ok(false, `${where}: ${err.message}`);
    }
  }
  const told = /\b(?:bugs?|defects?|fixme|planted|on purpose|mistakes?)\b/i;
  for (const f of Object.values(lab.files)) if (!f.file.includes('/solution/')) ok(!told.test(f.text), `${me}: labs/${f.file} says that something is wrong in it: "${told.exec(f.text)?.[0]}"`);
}
// Every word that the glossary links, by lesson.
const GLOSSARY = new Map(written.map((l) => [l.slug, termsOf(course, l).flatMap((g) => LANGS.flatMap((lang) => (g.match?.[lang] || []).map((w) => ({ lang, id: g.id, word: w.toLowerCase() }))))]));

// ------------------------------------------------------------------ the page What Spring is

/** Every text of assets/about.js in its two languages, the parts that the page draws, its drawing in
    every skin and language, and each source with its address. */
function checkAbout() {
  const about = loadAbout(), me = 'assets/about.js';
  if (!about) return;
  const walk = (v, where) => {
    if (typeof v === 'string') ok(!DASHES.test(v), `${where}: an en or em dash`);
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`));
    else if (v && typeof v === 'object') 'en' in v || 'es' in v ? bilingual(v, where) : Object.entries(v).forEach(([key, x]) => walk(x, `${where}.${key}`));
  };
  walk(about, me);
  const has = (from, keys, where) => keys.forEach((key) => ok(from?.[key]?.en, `${where}: ${key} is missing`));
  const list = (from, key, where, keys) => ok(from?.[key]?.length, `${where}: ${key} is missing`) && from[key].forEach((x, i) => has(x, keys, `${where}.${key}[${i}]`));
  const PARTS = { what: ['title', 'rule', 'modelNote'], origin: ['title'], fits: ['title', 'intro'], misfits: ['title', 'intro'], decide: ['title', 'closing', 'start', 'back'], sources: ['title', 'intro'] };
  has(about, ['eyebrow', 'title', 'lead'], me);
  for (const [part, keys] of Object.entries(PARTS)) has(about[part], keys, `${me}, ${part}`);
  for (const [part, key] of [['what', 'text'], ['origin', 'text'], ['decide', 'questions']]) ok(about[part]?.[key]?.length && about[part][key].every((x) => x?.en), `${me}, ${part}: ${key} is a list of texts`);
  list(about.origin, 'timeline', `${me}, origin`, ['label', 'text']);
  for (const p of about.origin?.timeline || []) ok(/^\d{4}$/.test(p.year), `${me}, origin: a milestone without its year`);
  list(about.fits, 'items', `${me}, fits`, ['title', 'text']);
  list(about.misfits, 'items', `${me}, misfits`, ['title', 'why', 'instead']);
  ok(about.misfits?.headers?.length === 3, `${me}, misfits: three headers`);
  ok(about.sources?.items?.length, `${me}, sources: there are none`);
  (about.sources?.items || []).forEach((s, i) => url(s, `${me}, source ${i + 1}`));
  if (about.model) for (const theme of visuals.themes) for (const lang of LANGS) checkSvg(visuals.render(about.model, 0, {}, lang, theme).svg, `${me}, its drawing (${lang}, ${theme})`, { moment: false });
}

// ------------------------------------------------------------------ files

const textFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (['target', 'node_modules', 'dist', 'downloads', 'release', '.qa', '.wrangler', '.git'].includes(e.name)) return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? textFiles(p) : /\.(?:jar|png|jpg|zip|class)$/.test(e.name) ? [] : [p];
  });
// The material does not say how it was made, and does not name other courses. The guide of the
// index is named only where the README and docs/TEACHING.md say what the index covers.
const MADE_WITH = new RegExp(['Clau' + 'de', 'Anthro' + 'pic', 'Chat' + 'GPT', 'Open' + 'AI', 'Cop' + 'ilot', 'Gem' + 'ini', 'Code' + 'x', 'sub' + 'agent', 'Ka' + 'fka'].join('|'), 'i');
const OUTSIDE = new RegExp(['2V0-' + '72', '\\bex' + 'am\\b', '\\bex' + 'amen\\b', 'certifica' + '(?:tion|ción)'].join('|'), 'i');
function checkFile(p) {
  const f = path.relative(root, p).replaceAll('\\', '/'), bytes = fs.readFileSync(p), text = bytes.toString('utf8');
  ok(!(bytes[0] === 0xef && bytes[1] === 0xbb), `${f}: starts with a BOM`);
  ok(f.endsWith('.cmd') || !text.includes('\r'), `${f}: has CRLF line ends`);
  ok(!/\ufffd|\u00c3[\u0080-\u00bf]|\u00e2\u20ac/.test(text), `${f}: broken UTF-8`);
  ok(!DASHES.test(text), `${f}: an en or em dash`);
  // The engine of the big picture is the same file in every course.
  if (f.startsWith('assets/big-picture.') || f === 'LICENSE') return;
  ok(!MADE_WITH.test(text), `${f}: names ${MADE_WITH.exec(text)?.[0]}`);
  if (!['README.md', 'docs/TEACHING.md'].includes(f)) ok(!OUTSIDE.test(text), `${f}: names ${OUTSIDE.exec(text)?.[0]}`);
}

// ------------------------------------------------------------------ the big picture

/** The big picture: the engine that the courses share validates its scene, its journeys, its magnifiers
    and its glossary; here goes what is of this course. Every piece has its card and its lessons, every
    stop its lesson, named by slug, and the line of an experiment that this lesson gives, or the mark
    that says that it is in its drawing; and some stop opens each magnifier. */
function checkPicture() {
  if (!pages().picture) return '';
  const { data, engine, course: index } = loadPicture(new Map(generateAll(course)));
  for (const e of engine.validate(data, index, { icons: engine.icons() })) ok(false, `the big picture: ${e}`);
  // Every text in its two languages, with the rules of the lessons; the drawings too.
  (function walk(v, where) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string' && typeof v.es === 'string') return void (bilingual(v, where) && noCode(v, where));
    for (const [k, x] of Object.entries(v)) if (k !== 'glossary') walk(x, `${where}.${k}`);
  })(data, 'the big picture');
  const known = new Set(lessons.map((l) => l.slug));
  const cards = [...Object.entries(data.nodes), ...data.zones.map((z) => [z.id, z]), ...Object.entries(data.items)];
  for (const [id, n] of cards) {
    ok(n.what && (n.not || n.from), `the big picture, ${id}: it has no card`);
    ok(n.lessons?.length && n.lessons.every((x) => known.has(x)), `the big picture, ${id}: its card names the lessons that explain it, by slug`);
  }
  // The lines that a lesson gives: the ones of its steps, and the experiments that cover a change.
  const given = new Map(written.map((l) => [l.slug, new Set(l.content.lab.flatMap((s) => [s, ...(s.change ? [{ run: s.change.covered }] : [])]).map((s) => commands.line(s, l.id, 'docker')).filter(Boolean))]));
  const stops = data.journeys.flatMap((j) => j.stops.map((s, i) => ({ ...s, where: `the big picture, stop ${j.id}${i + 1}` })));
  for (const s of stops) {
    ok(typeof s.lesson === 'string' && known.has(s.lesson), `${s.where}: it says its lesson, by slug`);
    ok(s.tag === (s.lab ? 'lab' : 'model'), `${s.where}: it says how to see it, with a line of the lab or in the drawing of its lesson`);
    if (s.lab) ok(given.get(s.lesson)?.has(s.lab), `${s.where}: the lesson ${s.lesson} does not give the line ${s.lab}`);
  }
  const lupas = Object.entries(data.lupas);
  for (const [id] of lupas) ok(stops.some((s) => s.lupa?.[0] === id), `the big picture: no stop opens the magnifier ${id}`);
  if (ok(fs.existsSync(at('big-picture.html')), 'big-picture.html is missing: run node scripts/build.mjs')) for (const [, ref] of read('big-picture.html').matchAll(/(?:src|href)="([^"?#]+)[^"]*"/g)) ok(fs.existsSync(at(ref)), `big-picture.html: broken local reference ${ref}`);
  return `; the big picture, with ${Object.keys(data.nodes).length} pieces, ${data.journeys.length} journeys, ${stops.length} stops and ${lupas.length} magnifiers of ${lupas.reduce((n, [, m]) => n + m.steps.length, 0)} steps`;
}
let pictureDone = '';

// ------------------------------------------------------------------ run

if (only !== null) {
  const l = lessons[only];
  if (!l.content) {
    console.log(`Lesson ${two(only)} (${l.slug}) is planned: ${sourceOf(l)} does not exist.`);
    process.exit(0);
  }
  checkLesson(l);
  checkFile(at(sourceOf(l)));
  if (fs.existsSync(at('labs', 'lab' + two(only)))) textFiles(at('labs', 'lab' + two(only))).forEach(checkFile);
} else {
  for (const f of course.strays) ok(false, `src/lessons/${f} is not the file of any lesson of src/course.js`);
  ok(lessons.length === 58 && source.units.length === 9, 'the index has 58 lessons in 9 units');
  ok(new Set(lessons.map((l) => l.slug)).size === lessons.length, 'two lessons have the same slug');
  lessons.forEach((l, i) => {
    bilingual(l.title, `title of lesson ${i}`);
    ok(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(l.slug), `slug ${l.slug}`);
    ok(source.units[l.unit] && l.unit >= (lessons[i - 1]?.unit ?? 0), `${l.slug}: its unit`);
  });
  source.units.forEach((u, i) => {
    bilingual(u, `unit ${i}`);
    const n = lessons.filter((l) => l.unit === i).length;
    ok(n >= 1 && n <= 8, `unit ${i} has ${n} lessons; the side bar has room for eight`);
  });
  // The official guide: every one of its points has its lesson.
  const GUIDE = { 1.1: 0, 1.2: 5, 1.3: 3, 1.4: 4, 1.5: 5, 1.6: 4, 2.1: 3, 2.2: 4, 2.3: 2, 3.1: 4, 3.2: 2, 4.1: 4, 4.2: 4, 5.1: 0, 5.2: 0, 5.3: 0, 6.1: 2, 6.2: 3, 6.3: 4 };
  const guide = Object.entries(GUIDE).flatMap(([o, n]) => (n ? Array.from({ length: n }, (_, i) => `${o}.${i + 1}`) : [o]));
  const covered = new Set(lessons.flatMap((l) => l.points));
  for (const p of guide) ok(covered.has(p), `no lesson covers the point ${p} of the guide`);
  for (const p of covered) ok(guide.includes(p), `the guide has no point ${p}`);

  for (const v of vocabulary) ok(lessons.some((l) => l.slug === v.slug), `src/vocabulary.js: the term ${v.id} is of an unknown lesson, ${v.slug}`);
  ok(new Set(vocabulary.map((v) => v.id)).size === vocabulary.length, 'src/vocabulary.js: a term twice');
  ok(source.faq.length > 0, 'there are no frequently asked questions');
  for (const f of source.faq) {
    bilingual(f.question, 'frequently asked question');
    bilingual(f.answer, 'frequently asked question');
    for (const slug of f.see || []) ok(lessons.some((l) => l.slug === slug), `a frequently asked question points to an unknown lesson, ${slug}`);
  }

  checkAbout();
  pictureDone = checkPicture();
  written.forEach(checkLesson);
  // Somebody who does not know could pick by length: neither the longest option nor the shortest one is the right one too often.
  for (const lang of LANGS) for (const [name, n] of [['longest', longest[lang]], ['shortest', shortest[lang]]]) ok(n <= count.questions * 0.4, `the right option is the ${name} in ${n} of the ${count.questions} questions (${lang}); four in ten at most`);
  const ids = written.flatMap((l) => termsOf(course, l).map((g) => g.id));
  for (const id of new Set(ids)) ok(ids.filter((x) => x === id).length === 1, `two lessons explain the term ${id}`);

  // What is generated is what the sources say, and nothing is left from a lesson that went away.
  for (const [f, text] of generateAll(course)) ok(fs.existsSync(at(f)) && read(f) === text, `${f} is not up to date: run node scripts/build.mjs`);
  for (const [dir, name] of [['assets/lessons', assetOf], ['lessons', pageOf]])
    for (const f of fs.existsSync(at(dir)) ? fs.readdirSync(at(dir)) : []) ok(written.some((l) => name(l) === `${dir}/${f}`), `${dir}/${f} is of no written lesson`);
  for (const f of ['index.html', ...written.map(pageOf)])
    for (const [, ref] of read(f).matchAll(/(?:src|href)="([^"?#]+)[^"]*"/g)) if (!/^https?:/.test(ref)) ok(fs.existsSync(path.resolve(at(f), '..', ref)), `${f}: broken local reference ${ref}`);
  for (const f of ['downloads/spring-labs.zip', 'downloads/course-notes-en.txt', 'downloads/course-notes-es.txt']) ok(fs.existsSync(at(f)) && fs.statSync(at(f)).size > 500, `${f} is missing: run node scripts/build.mjs`);
  for (const f of fs.readdirSync(at('assets')).filter((x) => x.endsWith('.js'))) new vm.Script(read('assets', f), { filename: f });

  // The versions, declared in src/course.js and repeated only where a tool needs them.
  const version = (f, needle) => ok(fs.existsSync(at(f)) && read(f).includes(needle), `${f} does not say: ${needle}`);
  ok(JSON.parse(read('package.json')).version === source.version, 'package.json has another version of the course');
  const pom = fs.existsSync(at('labs/pom.xml')) ? read('labs/pom.xml').replace(/<parent>[\s\S]*?<\/parent>/, '') : '';
  // The kit declares its version once, in the revision property of the parent; every module reads it from there.
  ok(/<revision>([^<]+)<\/revision>/.exec(pom)?.[1] === source.kit, `labs/pom.xml has another version of the kit: ${/<revision>([^<]+)<\/revision>/.exec(pom)?.[1]}, and src/course.js says ${source.kit}`);
  version('labs/pom.xml', `<spring-boot.version>${source.boot}</spring-boot.version>`);
  version('labs/pom.xml', `<maven.compiler.release>${source.java}</maven.compiler.release>`);
  version('labs/compose.yaml', `spring-course-lab:${source.kit}`);
  for (const f of ['README.md']) for (const x of [`Spring Boot ${source.boot}`, `Spring Framework ${source.framework}`, `Course ${source.version}, lab kit ${source.kit}`, `Curso ${source.version}, kit de laboratorio ${source.kit}`]) version(f, x);

  // The discussion is off, and the page asks nothing of anybody else.
  const forum = { window: {} };
  vm.runInNewContext(read('assets/forum.js'), forum);
  const { enabled, repoId, categoryId, term } = forum.window.SPRING_FORUM;
  ok(term === 'spring-from-scratch' && (!enabled || (repoId && categoryId && read('_headers').includes('giscus.app'))), 'assets/forum.js: to turn the discussion on it needs its ids, and _headers has to allow giscus.app');
  ok(enabled || !read('_headers').includes('giscus'), '_headers allows giscus.app and the discussion is off');

  textFiles(root).forEach(checkFile);
}

if (problems.length) {
  // In the standard output, as everything else: some terminals lose the other one when they join them.
  for (const p of [...new Set(problems)]) console.log('FAIL  ' + p);
  console.log(`\n${new Set(problems).size} problem${new Set(problems).size === 1 ? '' : 's'}.`);
  process.exit(1);
}
const done = only === null ? `${written.length} lessons written and ${lessons.length - written.length} planned` : `lesson ${two(only)}, ${lessons[only].slug}`;
console.log(`PASS: ${done}; ${count.scenes} scenes told in ${count.beats} beats, drawn in ${visuals.themes.length} skins and 2 languages, with ${count.states / visuals.themes.length / 2} states of their controls; ${count.steps} lab steps, ${count.experiments} with an experiment of the kit; ${count.questions} questions with their tips; ${count.terms} terms of the glossary${only === null ? `; what is generated is up to date${pages().about ? '' : '; the page What Spring is waits for its data'}${pictureDone || '; the big picture waits for its data'}` : ''}.`);

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

/** The journeys of the two big pictures that go through each lesson, the one with more stops first: a
    lesson and its lab link to them. It comes from the data of the journeys, which are too heavy to load
    with every lesson, and check.mjs compares both. */
const journeysByLesson = (root) => {
  const by = {};
  for (const [page, names] of [['big-picture', ['lupas', 'big-picture-data']], ['streams-picture', ['streams-code', 'streams-picture-data']]]) {
    const ctx = { window: {} };
    for (const name of ['curriculum', 'figures', 'glossary-code', 'glossary', ...names]) vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', name + '.js'), 'utf8'), ctx);
    for (const j of ctx.window.BIG_PICTURE.journeys)
      for (const s of j.stops) {
        if (!s.lesson) continue;
        const l = (by[s.lesson] ||= []);
        let x = l.find((y) => y.page === page && y.id === j.id);
        if (!x) l.push((x = { page, id: j.id, title: j.title, stops: 0, labs: 0 }));
        x.stops++;
        if (s.lab) x.labs++;
      }
  }
  for (const l of Object.values(by)) l.sort((a, b) => b.labs - a.labs || b.stops - a.stops);
  return by;
};

/** The text of assets/journeys.js: build.mjs writes it, and check.mjs compares it. */
export const journeysFile = (root) => `/* Written by scripts/build.mjs, from the journeys of the two big pictures: do not edit. */\nwindow.KAFKA_JOURNEYS = ${JSON.stringify(journeysByLesson(root), null, 1)};\n`;

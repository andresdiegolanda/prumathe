/* What a lesson file is written with. Each src/lessons/NN-slug.js calls SPRING_LESSON(slug, build),
   and build receives these helpers and returns the lesson. In every pair of texts, English goes
   first. docs/TEACHING.md explains each field with an example. */
window.SPRING_LESSONS = {};
window.SPRING_CODE = {};
window.SPRING_LESSON = (() => {
  const B = (en, es) => ({ en, es });
  // One beat of a scene: its text and what the model shows meanwhile ({ go, add, mark, at }).
  const M = (en, es, moves = {}) => ({ en, es, ...moves });
  // A scene: its title, two to five beats, and the rule that names its limit.
  const F = (title, beats, rule) => ({
    title,
    text: B(beats.map((b) => b.en).join(' '), beats.map((b) => b.es).join(' ')),
    rule,
    beats,
  });
  // A question: three options, the number of the right one, its explanation, why each wrong option
  // is wrong (null in the place of the right one) and its tip.
  const Q = (question, options, correct, explanation, why, tip) => ({ question, options, correct, explanation, why, tip });
  // What to observe after a step: in the terminal, with the lines that the experiment prints; in the IDE.
  const T = (en, es, ...out) => ({ where: 'terminal', en, es, out });
  const I = (en, es) => ({ where: 'ide', en, es, out: [] });
  // What to observe in the browser, in a step that starts the application (app: true, or tool: 'runjar'): the path to
  // open, the status that it answers, 200 by default, a text (or several) that is in the answer, and
  // user, 'name:password', when it asks who you are. scripts/test-labs.mjs asks for the same path.
  const W = (en, es, path, { status = 200, text = [], user = '' } = {}) => ({ where: 'browser', en, es, out: [], path, status, text: [].concat(text), user });
  // A tip: how many of its steps are the tip, and all its steps, the last ones for after the answer.
  const tip = (cut, ...steps) => [cut, ...steps];
  // One step of a tip: its text, and the pieces that change over what the step before left.
  const at = (en, es, pieces) => [en, es, pieces];
  return (slug, build) => {
    // P: the pieces of the tips (assets/tips.js). fig, svg...: the ones of the figures of the glossary.
    const lesson = build({ ...window.SPRING_FIGURES, B, M, F, Q, T, I, W, tip, at, P: window.COURSE_TIP_KIT });
    // The name of a term that is the same in both languages is written once: term: B('@Before'). Only a
    // name can: in any other text, one language alone is a forgotten translation, and the check says so.
    for (const g of lesson.terms || []) if (g.term && g.term.es === undefined) g.term.es = g.term.en;
    window.SPRING_LESSONS[slug] = lesson;
  };
})();

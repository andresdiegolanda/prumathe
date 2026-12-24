/* The two exam forms, A and B, apart from the bank: how many questions of each objective a form has,
   the pieces its questions are written with, and what the page of an exam reads. The questions are
   in assets/forms/a-01.js to a-10.js and b-01.js to b-10.js, one file per form and topic; their
   programs, in fragments/form-a/NN and fragments/form-b/NN, where NN is the lesson each question
   sends to. It needs assets/bank.js first, and assets/reference.js for the sources.
   docs/TEACHING.md says how a question is written. scripts/check.mjs loads this file too. */
window.JavaForms = (() => {
  const Bank = window.JavaBank;
  /* A form is offered when it is whole and says so here. Published, it can no longer lack a question.
     mix is the text that shuffles it. It was chosen by measuring the order it gives: no stretch is all of
     one kind, and the questions about something near are far from each other. */
  const forms = {
    a: { exams: ['1Z0-830'], published: true, mix: '6091/' },
    b: { exams: ['1Z0-830'], published: true, mix: '1121/' },
  };
  // How many questions of each objective a form has: 50, as the exam (assets/exam.js).
  const plan = {
    '1.1': 3, '1.2': 2, '1.3': 1,
    '2.1': 3,
    '3.1': 2, '3.2': 3, '3.3': 1, '3.4': 1, '3.5': 4, '3.6': 2, '3.7': 1,
    '4.1': 3,
    '5.1': 4,
    '6.1': 3, '6.2': 2,
    '7.1': 2, '7.2': 2,
    '8.1': 2, '8.2': 2, '8.3': 1,
    '9.1': 1, '9.2': 1, '9.3': 2,
    '10.1': 2,
  };
  // What is expected apart from the ten topics counts inside an objective, and a form has at least one of these.
  const inside = { E1: '4.1', E2: '3.5', E3: '5.1' }, needed = ['E1', 'E3'];
  const files = [];

  /** The questions of a topic in a form: add('a', 3, (kit) => ({ rules, questions })). The kit has the
      pieces of the bank, with a Q of its own: Q(id, lesson, trap, stem, options, source, see). The id is
      the objective and a number inside it, 3.5-2; the trap, one of the catalog of that lesson, or null. */
  function add(form, topic, build) {
    const Q = (id, lesson, trap, ask, options, source, see) => {
      const objective = id.replace(/-\d+$/, ''), nn = String(lesson).padStart(2, '0');
      return { id: `form-${form}/${id}`, form, topic, objective, counts: inside[objective] ?? objective, lesson, exams: forms[form]?.exams, fragment: `form-${form}/${nn}/q${id.replace('.', '').toLowerCase()}`, trap: trap ?? null, ...Bank.asks(ask, options), source: [].concat(source), see };
    };
    const { rules = {}, questions = [] } = build({ ...Bank.pieces, Q });
    files.push({ form, topic, rules, questions });
  }

  /** The questions of a form in the order of its exam. Nobody writes that order: the ones of each topic
      are shuffled and spread evenly over the whole exam, with no two of a topic in a row. */
  const questions = (form) => Bank.spread(files.filter((f) => f.form === form).map((f) => [`form-${form}/${f.topic}`, f.questions]), forms[form]?.mix);
  /** How many questions a form lacks of each objective: 0 when it has them, less when it has too many. */
  function missing(form) {
    const left = { ...plan };
    for (const f of files) if (f.form === form) for (const q of f.questions) left[q.counts]--;
    return left;
  }
  const whole = (form) => Object.values(missing(form)).every((n) => n === 0);
  /** Whether a page can offer the form. */
  const offered = (form) => !!forms[form]?.published && whole(form);
  /** The rule a question names as its source: the one its file adds, or the one of assets/reference.js. */
  const rule = (q, key) => files.find((f) => f.form === q.form && f.topic === q.topic)?.rules[key] ?? window.JAVA_REFERENCE.rules[key];
  /** The script with the recordings of a question, in assets: the ones of its form that send to its lesson. */
  const recording = (q) => `traces/${q.fragment.split('/').slice(0, 2).join('-')}.js`;
  return { forms, plan, inside, needed, files, add, questions, missing, whole, offered, rule, recording };
})();

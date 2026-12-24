/* When two programs are the same one, for scripts/check.mjs. bare leaves out the spaces and the name
   of the first class. shape leaves out, besides, what a rewording changes: each name that the
   program declares is its place in the order they appear, and each literal is only its kind. The
   names of the API stay, because a question can be only that: strip or trim. Two questions can have
   the same shape and ask different things, so an equal shape is said and does not fail. Node.js
   only, no packages. */
export const bare = (code) => code.replace(/\bclass \w+(?= \{\n  (?:public )?static)/, 'class').replace(/\s+/g, '');

const WORDS = new Set('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new non package permits private protected public record return sealed short static strictfp super switch synchronized this throw throws transient try var void volatile when while yield true false null'.split(' '));
const TYPES = new Set('boolean byte char double float int long short void var'.split(' '));
const TOKEN = /"""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\*[\s\S]*?\*\/|\/\/[^\n]*|\d[\w.]*|[A-Za-z_$][\w$]*|\S/g;
const isName = (t) => /^[A-Za-z_$]/.test(t ?? '') && !WORDS.has(t);

export function shape(code) {
  const tokens = (code.match(TOKEN) ?? []).filter((t) => !/^\/[/*]/.test(t)), own = new Map();
  tokens.forEach((t, i) => {
    if (!isName(t) || t === 'main') return;
    const before = tokens[i - 1] ?? '', after = tokens[i + 1] ?? '';
    const type = ['class', 'interface', 'enum', 'record'].includes(before);
    // A name after a type, and before what can follow the name of a variable or of a method.
    const variable = (isName(before) || TYPES.has(before) || ['>', ']'].includes(before)) && ['=', ';', ',', ')', '(', ':', '{', '['].includes(after);
    const parameter = after === '-' && tokens[i + 2] === '>';
    if ((type || variable || parameter) && !own.has(t)) own.set(t, '#' + own.size);
  });
  return tokens.map((t) => own.get(t) ?? (t[0] === '"' ? '"' : t[0] === "'" ? "'" : /^\d/.test(t) ? '0' : t)).join(' ');
}

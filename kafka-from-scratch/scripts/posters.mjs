/* The posters of the course: thirty A2 pages, one PDF for each language, to print in A2 or, with the
   same proportions, in A3. node scripts/posters.mjs measures every text and writes
   posters/kafka-posters-en.pdf and posters/kafka-posters-es.pdf; a file name after it, such as
   --shots ../tmp/posters, also saves a picture of each page there.
   The colors are the ones of the course and mean the same in all of them: orange writes, green stores,
   blue coordinates, purple reads, red fails; yellow is what is outside Kafka. What the posters say
   is what the lessons say, in fewer words, for reading from a bed: no text under 10 mm but the legend.
   Texts are written in English where they are drawn, and ES has their Spanish, or both are together,
   as 'English¦Spanish'; the terms of the exam stay in English. mark() names the part of a page that
   shows one concept: --pages <folder> writes there each page as a picture and posters.js, with
   the place of every concept, so that a site of questions can show the answer on its poster. It needs puppeteer-core and Chrome, like scripts/test-visual.mjs of the root, and
   the fonts Bahnschrift and Cascadia Mono of Windows. The title of each PDF has a mark of this file:
   check.mjs fails while the PDFs are not the ones this file writes. */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(import.meta.url), root = path.resolve(path.dirname(file), '..');
const sha = crypto.createHash('sha256').update(fs.readFileSync(file, 'utf8').replace(/\r/g, '')).digest('hex').slice(0, 12);

// The Spanish of each text. A text with no Spanish has to be a term, a name or a number of SAME.
const ES = {
  writes: "escribe",
  stores: "guarda",
  coordinates: "coordina",
  reads: "lee",
  fails: "falla",
  outside: "afuera",
  "Kafka: the big picture": "Kafka: el panorama",
  "write once, read many times": "una escritura, muchas lecturas",
  "The producer": "El productor",
  "from send() to the ack": "de send() al ack",
  "Partitions and the log": "Particiones y log",
  "where records live": "dónde viven los mensajes",
  Replication: "Replicación",
  "lose a broker, not the data": "perder un broker, no los datos",
  "The consumer group": "El consumer group",
  "who reads what, and how far": "quién lee qué, y hasta dónde",
  Delivery: "La entrega",
  "when do you commit?": "¿cuándo hacés commit?",
  "copy data, with no code": "copiar datos, sin código",
  "who upgrades first?": "¿quién se actualiza primero?",
  "a library in your program": "una biblioteca en tu programa",
  "Every **group** reads everything. Inside a group, each **partition** has one reader.": "Cada **grupo** lee todo. En un grupo, cada **partición** tiene un solo lector.",
  "The **key** chooses the partition. **acks**: how safe. **linger** and **batch**: how fast.": "La **clave** elige la partición. **acks**: cuán seguro. **linger** y **batch**: cuán rápido.",
  "Partitions only go **up**. If you add them, a key can change its partition.": "Las particiones solo **suben**. Si agregás, una clave puede cambiar de partición.",
  "**Replicas** are for not losing. **Partitions** are for going faster.": "Las **réplicas** son para no perder. Las **particiones**, para ir más rápido.",
  "Same `group.id`: they **share**. Another `group.id`: it reads **everything** again.": "Mismo `group.id`: se lo **reparten**. Otro `group.id`: lee **todo** de nuevo.",
  "Commit **before**: you lose. **After**: you repeat. Inside a **transaction**: exactly once.": "Commit **antes**: perdés. **Después**: repetís. En una **transacción**: exactly once.",
  "Named from the side of Kafka: a **source** brings data in, a **sink** takes it out.": "Se nombra desde Kafka: un **source** trae datos, un **sink** se los lleva.",
  "**B**ackward: **C**onsumers. **F**orward: **P**roducers. Transitive: against **all** versions.": "Backward: **consumidores**. Forward: **productores**. Transitive: contra **todas**.",
  "**Stateless**: filter, map. **Stateful**, with a store: count, aggregate, join.": "**Stateless**: filter, map. **Stateful**, con un store: count, aggregate, join.",
  WRITE: "ESCRIBIR",
  "STORE: the cluster": "GUARDAR: el clúster",
  READ: "LEER",
  "Your app": "Tu aplicación",
  Producer: "Productor",
  "1 serialize": "1 serializa",
  "2 choose the partition": "2 elige la partición",
  "3 batch · 4 send, wait acks": "3 batch · 4 manda, acks",
  "A database": "Una base de datos",
  "outside Kafka": "fuera de Kafka",
  "**Topic orders** · 3 partitions": "**Tópico orders** · 3 particiones",
  next: "próx",
  "same key → same partition → in order": "misma clave, misma partición, en orden",
  "reading does not delete": "leer no borra",
  Leader: "Líder",
  "takes the writes": "recibe escrituras",
  Followers: "Followers",
  "copies: 3 brokers": "copias: 3 brokers",
  controllers: "controllers",
  choose: "eligen",
  leaders: "líderes",
  Transaction: "Transaction",
  "or abort": "o abort",
  "keeps the": "guarda los",
  "Group kitchen": "Grupo kitchen",
  "Group billing": "Grupo billing",
  "member 1: P0 P1": "miembro 1: P0 P1",
  "member 2: P2": "miembro 2: P2",
  "member 1: P0 P1 P2": "miembro 1: P0 P1 P2",
  "reads and writes back": "lee y vuelve a escribir",
  "A database, a file": "Una base, un archivo",
  "returns a": "devuelve un",
  object: "objeto",
  "→ bytes": "→ bytes",
  "% partitions": "% particiones",
  "no key: sticky": "sin clave: sticky",
  "one per": "uno por",
  partition: "partición",
  "its own": "un hilo",
  thread: "propio",
  appends: "agrega",
  "the batch": "el batch",
  "ack, or retry": "ack, o reintento",
  "A batch leaves when it is full (`batch.size` **16 KB**) or `linger.ms` is over (**5 ms**)": "Un batch sale cuando se llena (`batch.size` **16 KB**) o pasó `linger.ms` (**5 ms**)",
  "`acks`: who has to have it before the answer": "`acks`: quién lo tiene antes de la respuesta",
  nobody: "nadie",
  "fast · may lose it": "rápido · se puede perder",
  "the leader": "el líder",
  "lost if the leader dies": "se pierde si cae el líder",
  all: "all",
  "every in-sync replica": "cada réplica in-sync",
  "the default · safe": "por defecto · seguro",
  "Idempotence: on by default": "Idempotencia: ya viene activada",
  "→ written": "→ escrito",
  "→ a retry: ignored": "→ reintento: ignorado",
  "A second `send()` is a new record: two copies": "Otro `send()` es otro mensaje: dos copias",
  Errors: "Errores",
  "Retried for you": "Los reintenta solo",
  "No point retrying": "No vale reintentar",
  "% 3 partitions": "% 3 particiones",
  "same key,": "misma clave,",
  "same partition": "misma partición",
  "One partition = one ordered log": "Una partición = un log en orden",
  "order only **inside** a partition": "orden solo **adentro** de una partición",
  "log start: 2": "log start: 2",
  "end: 9": "end: 9",
  deleted: "borrados",
  "readers see these": "los lectores ven estos",
  "not in every": "falta en alguna",
  "replica yet": "réplica",
  "lag = end − committed offset": "lag = end − committed offset",
  "the default: whole old segments go": "por defecto: se van segments enteros",
  active: "activo",
  "7 days": "7 días",
  "−1: no limit": "−1: sin límite",
  "It goes when its **newest** record expires": "Se va cuando vence su mensaje **más nuevo**",
  "deletes the key,": "borra la clave,",
  "gone after 1 day": "se va en 1 día",
  "Offsets do not change: there are gaps": "Los offsets no cambian: quedan huecos",
  "Three replicas need three brokers": "Tres réplicas piden tres brokers",
  leader: "líder",
  "takes every write, and the reads by default": "recibe las escrituras y, por defecto, las lecturas",
  "the leader and the followers that keep up": "el líder y los followers que están al día",
  "All up": "Los tres",
  "One down": "Cayó uno",
  "Two down": "Cayeron 2",
  "writes OK": "escribir OK",
  "reads OK": "leer OK",
  "NO writes": "NO escribir",
  Careful: "Ojo",
  Topic: "Tópico",
  "Member A": "Miembro A",
  "Member B": "Miembro B",
  "P0 and P1": "P0 y P1",
  "P2 and P3": "P2 y P3",
  "5 members, 4 partitions:": "5 miembros, 4 particiones:",
  "one sits idle": "uno no hace nada",
  "more readers: more partitions": "más lectores: más particiones",
  "a broker · `__consumer_offsets`": "un broker · `__consumer_offsets`",
  "the **next** one to read, not the last read": "el **próximo** a leer, no el último leído",
  "already read": "ya leídos",
  "left to read": "faltan leer",
  "Two clocks watch each member": "Dos relojes vigilan a cada miembro",
  "Is it alive?": "¿Está vivo?",
  "Is it making progress?": "¿Avanza?",
  "If either one runs out: rebalance": "Si se vence alguno: rebalance",
  "the partitions go to the other members": "las particiones pasan a los demás",
  process: "procesar",
  "may LOSE": "puede PERDER",
  "may REPEAT": "puede REPETIR",
  "Kafka to Kafka": "de Kafka a Kafka",
  output: "salida",
  "+ input offsets": "+ offsets leídos",
  "all of it": "todo",
  "or nothing": "o nada",
  "The five calls": "Los cinco pasos",
  "`transactional.id` fences off an old copy of the program": "`transactional.id` deja afuera una copia vieja del programa",
  "What each reader sees": "Qué ve cada lector",
  "the default": "por defecto",
  "Outside Kafka": "Fuera de Kafka",
  "a payment, an email,": "un cobro, un correo,",
  "a database: **not** in it": "una base: **no** entran",
  "Save the **event ID**": "Guardá el **ID del evento**",
  "with the effect": "junto con el efecto",
  "SOURCE: brings data in": "SOURCE: trae datos",
  "SINK: takes data out": "SINK: se lleva datos",
  Database: "Base",
  "a file, an API": "archivo, API",
  Task: "Tarea",
  "small change": "cambio chico",
  "data → bytes": "datos → bytes",
  "bytes → data": "bytes → datos",
  "in Kafka": "en Kafka",
  "Five words that get mixed up": "Cinco palabras que se confunden",
  "the **process**: it can crash": "el **proceso**: se puede caer",
  "the **configuration**: what to copy": "la **configuración**: qué copiar",
  "does the **copying** (`tasks.max`: ceiling)": "hace la **copia** (`tasks.max`: techo)",
  "**format**: JSON, Avro, Protobuf": "**formato**: JSON, Avro, Protobuf",
  "**one** record at a time, no memory": "de a **un** mensaje, sin memoria",
  "Where it keeps its state": "Dónde guarda su estado",
  "**standalone**: one worker, a local file": "**standalone**: uno solo, en un archivo",
  "**distributed**: 3 topics, REST **8083**": "**distribuido**: 3 tópicos, REST **8083**",
  "`none` (default): the task **fails**": "`none` (por defecto): la tarea **falla**",
  "`all`: skips it · dead letter queue: **sinks**": "`all`: lo saltea · dead letter queue: **sinks**",
  "looks back": "mira para atrás",
  "looks ahead": "mira para adelante",
  "both ways": "para los dos lados",
  "NEW reader": "lector NUEVO",
  "OLD reader": "lector VIEJO",
  "any reader": "cualquiera",
  "OLD data": "dato VIEJO",
  "NEW data": "dato NUEVO",
  "any data": "cualquiera",
  "CONSUMERS first": "CONSUMIDORES",
  "PRODUCERS first": "PRODUCTORES",
  "ANY ORDER": "DA IGUAL",
  "Can I change this field?": "¿Qué puedo cambiar?",
  "add, with a default": "agregar, con default",
  "add, no default": "agregar, sin default",
  "remove, had a default": "sacar, tenía default",
  "remove, no default": "sacar, sin default",
  "from int to string": "de int a string",
  yes: "sí",
  "default: **BACKWARD**": "por defecto: **BACKWARD**",
  "it is **not** in the brokers": "**no** está en los brokers",
  "What travels in the value": "Qué viaja en el valor",
  data: "datos",
  YOUR: "TU",
  PROGRAM: "CÓDIGO",
  "on its own disk": "en su propio disco",
  "**New key?** The records move through": "**¿Otra clave?** Los mensajes pasan por un",
  "a **repartition** topic, to be together": "tópico **repartition**, para quedar juntos",
  "**Lost disk?** The": "**¿Sin disco?** Lo",
  "**changelog** rebuilds it": "rehace el **changelog**",
  "every **fact**": "cada **hecho**",
  "**latest** per key": "lo **último**",
  "a **full** copy": "**entera**",
  "two with one key: two events": "dos con una clave: dos eventos",
  "a null value deletes the row": "un valor null borra la fila",
  "join: no co-partitioning": "join sin co-partitioning",
  Windows: "Ventanas",
  "late records: the **grace** period": "los que llegan tarde: **grace** period",
  "fixed, no overlap": "fija, sin cruce",
  "fixed, overlap": "fija, se cruzan",
  "closed by a pause": "corta en la pausa",
  "follows each event": "sigue al evento",
  "is also the `group.id`": "es también el `group.id`",
  "1 partition = 1 **task**": "1 partición = 1 **tarea**"
};
const SAME = /^(?:[\d\s\-−+=.%()ABCDPXo∅]+|`?[\w.]+`?(?:=\w+`?)?|kafka\d|segment \d|order-42|\d+ (?:s|min|GiB|bytes?)|C = commit · A = abort|3 · 2 · all|(?:PID|seq|ISR) \d|∅ = tombstone:|send\(.*\)|\w+\(\)|murmur2\(key\)|`delivery\.timeout\.ms` \*\*2 min\*\*|`auto\.offset\.reset`: `latest`|subject: `orders-value`|replication factor \*\*3\*\* .*|ISR: in-sync replicas|(?:AT MOST|AT LEAST|EXACTLY) ONCE|P\d (?:líder|follower)|committed offset = 3|lag = 6 − 3 = 3|high watermark: 8|sendOffsets…|coordinator:|(?:source|Sink) connector|Schema Registry|schema ID|State store|Group coordinator|Connect worker|Kafka (?:Connect|Streams))$/;
// Terms, commands and values that are the same in Spanish, and any text that is only names of the code.
const TERMS = new Set(["Truststore · keystore", "Auto commit", "Connect worker: `plugin.path`", "`ms` > `minutes` > `hours`", "Schema references", "ACL: literal · prefixed", "Zero-copy", "Processor API", "Warmup replica", "prefixed, `application.id`", "Replicas: 4,5,6 · Isr: 4,6", "GET `/schemas/ids/7`", "Preferred leader", "Tiered storage", "`offsetsForTimes` + `seek`", "position · committed", "config: `${file:db.txt:pass}`", "`stop` → DELETE `/offsets`", "→ `resume`", "Foreign-key join", "seat-12", "{ sold, 40 }", "10:42:07", "32 MB", "commitSync · commitAsync", "subscribe · assign", "2 `--reset-offsets --to-earliest`", "CDC: Debezium", "Dead letter topic", "PUT /connectors/x/config", "GET /connectors/x/status", "POST …/tasks/0/restart", "pause · stop", "sink: `__consumer_offsets`", "KStream + KStream", "KStream + KTable", "KStream + GlobalKTable", "Co-partitioning", "stream time", "Stream time", "build() → Topology", "kafka-topics", "kafka-configs", "kafka-consumer-groups", "kafka-acls", "kafka-console-consumer", "--from-beginning", "5 ms", "16 KB", "1 MB", "500 ms", "Range, Coop.", "10 MB", "Network · Timeout"]);
const CODE = /^(?:`[^`]+`|[\s\d:,·↑*]|repartition)+$/;
let lang = 'en', posters = [], titles = [];
const concepts = {};
const missing = new Set();
function say(s) {
  if (s && s.includes('¦')) return s.split('¦')[lang === 'en' ? 0 : 1];
  if (!s || lang === 'en' || s in ES) return !s || lang === 'en' ? s : ES[s];
  if (!SAME.test(s) && !TERMS.has(s) && !CODE.test(s) && !Object.values(ES).includes(s)) missing.add(s);
  return s;
}

const C = { write: '#EE5A0A', store: '#0A8F55', coord: '#1757D1', read: '#7B2CC9', fail: '#D3122F', out: '#F5B700', ink: '#101A33', white: '#FFFFFF' };
const L = { write: '#FFE6D6', store: '#D8F5E6', coord: '#DDE9FF', read: '#EDDFFB', fail: '#FFDDE2', out: '#FFF1C2', ink: '#E9ECF3' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* text: **x** is heavier, `x` is a name of the code */
function T(x, y, s, size, color = C.ink, o = {}) {
  s = say(String(s));
  const parts = s.split(/(\*\*[^*]+\*\*|`[^`]+`)/).filter(Boolean).map((p) =>
    p.startsWith('**') ? `<tspan font-weight="700">${esc(p.slice(2, -2))}</tspan>`
      : p.startsWith('`') ? `<tspan class="m">${esc(p.slice(1, -1))}</tspan>` : esc(p));
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 600}"${o.m ? ' class="m"' : ''}${o.max ? ` data-max="${o.max}"` : ''}>${parts.join('')}</text>`;
}
const R = (x, y, w, h, fill, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 5}" fill="${fill}"${o.s ? ` stroke="${o.s}" stroke-width="${o.sw || 1.6}"` : ''}${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
/* a box with a title and lines under it, centred */
function B(x, y, w, h, title, lines = [], o = {}) {
  const fill = o.fill || C.white, ink = o.ink || (o.fill && o.fill !== C.white ? C.white : C.ink), ts = o.ts || 14, ls = o.ls || 10.5, gap = o.gap || 1.32;
  const all = [[title, ts, 700], ...lines.map((l) => [l, ls, 600])].filter((l) => l[0]);
  const height = all.reduce((n, l, i) => n + l[1] * (i ? gap : 0.74), 0);
  let yy = y + (h - height) / 2, out = R(x, y, w, h, fill, { r: o.r ?? 5, s: o.s, sw: o.sw, d: o.d });
  all.forEach((l, i) => { yy += l[1] * (i ? gap : 0.74); out += T(x + w / 2, yy, l[0], l[1], i && o.sub ? o.sub : ink, { a: 'middle', w: l[2], max: w - 5, m: !i && o.mono }); });
  return out;
}
const zone = (x, y, w, h, key, title, o = {}) => R(x, y, w, h, L[key], { r: 8, s: C[key], sw: 2 }) + (title ? T(x + w / 2, y + (o.ty || 17), title, o.ts || 17, C[key], { a: 'middle', w: 700, max: w - 8 }) : '');
/* an arrow through points, with a solid head */
function A(pts, color, sw = 3, o = {}) {
  const n = pts.length, [x1, y1] = pts[n - 2], [x2, y2] = pts[n - 1], a = Math.atan2(y2 - y1, x2 - x1), k = sw * 2.6;
  const bx = x2 - Math.cos(a) * k, by = y2 - Math.sin(a) * k;
  const line = [...pts.slice(0, -1), [bx, by]].map((p) => p.map((v) => +v.toFixed(2)).join(' ')).join('L');
  const p = (d, s) => `${(bx + Math.cos(a + d) * s).toFixed(2)} ${(by + Math.sin(a + d) * s).toFixed(2)}`;
  return `<path d="M${line}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/><path d="M${x2} ${y2}L${p(Math.PI / 2, k * 0.62)}L${p(-Math.PI / 2, k * 0.62)}Z" fill="${color}"/>`;
}
const cell = (x, y, w, h, s, fill = C.store, ink = C.white, size = 12) => R(x, y, w, h, fill, { r: 2.5 }) + T(x + w / 2, y + h / 2 + size * 0.35, s, size, ink, { a: 'middle', w: 700, m: 1, max: w - 1 });
const badge = (x, y, s, fill, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>` + T(x, y + r * 0.45, s, r * 1.3, C.white, { a: 'middle', w: 700 });
const cross = (x, y, k = 6, sw = 3) => `<path d="M${x - k} ${y - k}L${x + k} ${y + k}M${x + k} ${y - k}L${x - k} ${y + k}" stroke="${C.fail}" stroke-width="${sw}" stroke-linecap="round"/>`;
const bolt = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M4 -13L-7 2L0 2L-4 13L8 -3L1 -3Z" fill="${C.fail}"/>`;

/* a coloured box with its title and its lines, from the left */
function panel(id, key, x, y, w, h, title, lines, o = {}) {
  const ts = o.ts || 14, ls = o.ls || 11, step = ls * (o.tight ? 1.25 : 1.4), n = lines.length;
  const total = ts * 0.74 + n * step, top = y + (h - total) / 2 - (o.tight ? 0 : 0.6);
  mark(id, x, y, w, h, title);
  return R(x, y, w, h, L[key], { r: 7, s: C[key], sw: 2.2 }) + T(x + 9, top + ts * 0.74, title, ts, key === 'out' ? C.ink : C[key], { w: 700, max: w - 15 })
    + lines.map((l, i) => T(x + 9, top + ts * 0.74 + (i + 1) * step + 0.6, l, ls, C.ink, { max: w - 15 })).join('');
}
/* fifteen boxes in five rows, for the details of a subject */
const grid = (list) => list.map(([id, key, title, lines], i) => panel(id, key, 12 + (i % 3) * 192.5, 66 + Math.floor(i / 3) * 59.6, 185, 55, title, lines, { ts: 13, ls: 10.6, tight: 1 })).join('');
/* the part of the page being drawn that shows a concept */
function mark(id, x, y, w, h, name) {
  if (lang !== 'en') return;
  if (concepts[id]) throw new Error('two concepts named ' + id);
  const [en, es = en] = name.replace(/[`*]/g, '').split('¦');
  concepts[id] = [posters.length + 1, x, y, w, h, en, es];
}
function poster(title, sub, color, remember, body) {
  titles.push(say(title));
  const n = posters.length + 1, ink = color === C.out ? C.ink : C.white;
  const legend = [['write', 'writes'], ['store', 'stores'], ['coord', 'coordinates'], ['read', 'reads'], ['fail', 'fails'], ['out', 'outside']];
  posters.push(`<section><svg viewBox="0 0 594 420" xmlns="http://www.w3.org/2000/svg">${R(12, 12, 570, 46, color, { r: 8 })}<circle cx="37" cy="35" r="17" fill="${ink}"/>${T(37, 43.5, n, 24, color, { a: 'middle', w: 700 })}${T(62, 46, title, 30, ink, { w: 700, max: 300 })}${T(572, 43.5, sub, 15, ink, { a: 'end', w: 600, max: 220 })}${body}${R(12, 370, 570, 26, C.ink, { r: 6 })}${T(297, 388.2, remember, 15.5, C.white, { a: 'middle', w: 600, max: 556 })}${legend.map(([k, s], i) => `<rect x="${108 + i * 66}" y="400.5" width="7" height="7" rx="1.5" fill="${C[k]}"/>` + T(118 + i * 66, 407, s, 7.5, C.ink, { w: 600 })).join('')}</svg></section>`);
}


function draw() {
  /* 1 ------------------------------------------------------------------ the whole picture */
  {
    let s = zone(12, 66, 146, 296, 'write', 'WRITE', { ts: 24, ty: 24 }) + zone(180, 66, 232, 296, 'store', 'STORE: the cluster', { ts: 24, ty: 24 }) + zone(434, 66, 148, 296, 'read', 'READ', { ts: 24, ty: 24 });
    s += B(22, 100, 126, 36, 'Your app', ['send(key, value)'], { s: C.write });
    s += A([[85, 136], [85, 150]], C.write, 3);
    s += B(22, 150, 126, 74, 'Producer', ['1 serialize', '2 choose the partition', '3 batch · 4 send, wait acks'], { fill: C.write, ts: 17, ls: 10 });
    s += B(22, 240, 126, 42, 'Kafka Connect', ['source connector'], { fill: C.write });
    s += A([[85, 312], [85, 283]], C.out, 4);
    s += B(22, 312, 126, 40, 'A database', ['outside Kafka'], { fill: C.out, ink: C.ink });
    // topic
    s += R(190, 98, 212, 128, C.white, { s: C.store, sw: 2.4 }) + T(296, 114, '**Topic orders** · 3 partitions', 14, C.store, { a: 'middle', max: 204 });
    [['P0', ['o2', 'o3', 'o2', 'o42']], ['P1', ['o1', 'o7', 'o1']], ['P2', ['o4', 'o5']]].forEach(([p, r], i) => {
      const y = 121 + i * 26;
      s += R(196, y, 200, 23, L.store, { r: 3 }) + T(200, y + 16, p, 14, C.store, { w: 700 });
      r.forEach((k, j) => (s += cell(222 + j * 34, y + 3, 32, 17, k)));
      s += R(222 + r.length * 34, y + 3, 32, 17, C.white, { r: 2.5, s: C.store, sw: 1, d: '3 2' }) + T(238 + r.length * 34, y + 15, 'next', 10, C.store, { a: 'middle' });
    });
    s += T(296, 211, 'same key → same partition → in order', 10.5, C.ink, { a: 'middle', max: 204 });
    s += T(296, 222, 'reading does not delete', 10, C.store, { a: 'middle', w: 700 });
    s += B(190, 234, 102, 40, 'Leader', ['takes the writes'], { fill: C.store, ts: 15, ls: 10 });
    s += A([[292, 254], [300, 254]], C.store, 2.4);
    s += B(300, 234, 102, 40, 'Followers', ['copies: 3 brokers'], { fill: C.white, s: C.store, ts: 15, ls: 10 });
    s += B(190, 282, 62, 70, 'KRaft', ['controllers', 'choose', 'leaders'], { fill: C.coord, ts: 14, ls: 10 });
    s += B(256, 282, 78, 70, 'Transaction', ['coordinator:', 'commit', 'or abort'], { fill: C.coord, ts: 12.4, ls: 10 });
    s += B(338, 282, 64, 70, 'Group', ['coordinator', 'keeps the', 'offsets'], { fill: C.coord, ts: 14, ls: 10 });
    s += A([[148, 187], [189, 187]], C.write, 5) + A([[148, 258], [168, 258], [168, 200], [189, 200]], C.write, 5);
    // readers
    s += R(444, 98, 128, 72, C.white, { s: C.read }) + T(508, 113, 'Group kitchen', 14, C.read, { a: 'middle', w: 700 });
    s += B(450, 119, 116, 21, '', ['member 1: P0 P1'], { fill: C.read, ls: 11 }) + B(450, 144, 116, 21, '', ['member 2: P2'], { fill: C.read, ls: 11 });
    s += R(444, 178, 128, 47, C.white, { s: C.read }) + T(508, 193, 'Group billing', 14, C.read, { a: 'middle', w: 700 }) + B(450, 199, 116, 21, '', ['member 1: P0 P1 P2'], { fill: C.read, ls: 11 });
    s += B(444, 233, 128, 37, 'Kafka Streams', ['reads and writes back'], { fill: C.read, ts: 14, ls: 10 });
    s += B(444, 278, 128, 34, 'Sink connector', [], { fill: C.read, ts: 14 });
    s += A([[508, 312], [508, 326]], C.out, 4) + B(444, 326, 128, 28, 'A database, a file', [], { fill: C.out, ink: C.ink, ts: 12.5 });
    s += A([[402, 134], [443, 134]], C.read, 5) + A([[402, 203], [443, 203]], C.read, 5);
    s += A([[444, 160], [418, 160], [418, 318], [403, 318]], C.coord, 2.6, { d: '6 3' });
    s += `<g data-turned="1" transform="translate(431.5 270) rotate(-90)">${T(0, 0, 'commit', 12, C.coord, { a: 'middle', w: 700 })}</g>`;
    mark('big-write', 12, 66, 146, 296, 'Who writes¦Quién escribe');
    mark('big-store', 180, 66, 232, 296, 'What the cluster keeps¦Lo que guarda el clúster');
    mark('big-topic', 190, 98, 212, 128, 'A topic and its partitions¦Un tópico y sus particiones');
    mark('big-keep', 194, 213, 204, 12, 'Reading does not delete¦Leer no borra');
    mark('big-leader', 190, 234, 212, 40, 'Leader and followers¦Líder y followers');
    mark('big-roles', 190, 282, 212, 70, 'The coordinators¦Los coordinadores');
    mark('big-txn', 256, 282, 78, 70, 'The transaction coordinator¦El transaction coordinator');
    mark('big-groups', 444, 98, 128, 127, 'Every group reads everything¦Cada grupo lee todo');
    mark('big-streams', 444, 233, 128, 37, 'Kafka Streams');
    mark('big-source', 22, 240, 126, 112, 'A source connector¦Un source connector');
    mark('big-sink', 444, 278, 128, 76, 'A sink connector¦Un sink connector');
    poster('Kafka: the big picture', 'write once, read many times', C.ink, 'Every **group** reads everything. Inside a group, each **partition** has one reader.', s);
  }
  /* 2 ------------------------------------------------------------------ the producer */
  {
    let s = '';
    const st = [['send()', ['returns a', 'Future'], C.write], ['Serializer', ['object', '→ bytes'], C.write], ['Partitioner', ['murmur2(key)', '% partitions', 'no key: sticky'], C.write], ['Batch', ['one per', 'partition'], C.write], ['Sender', ['its own', 'thread'], C.write], ['Leader', ['appends', 'the batch'], C.store]];
    st.forEach(([t, l, c], i) => {
      const x = 12 + i * 96.4;
      s += B(x, 78, 88, 62, t, l, { fill: c, ts: 14.5, ls: l.length > 2 ? 10.2 : 11 }) + badge(x + 9, 72, i + 1, C.ink, 7.8);
      if (i < 5) s += A([[x + 88, 109], [x + 96.4, 109]], C.ink, 2.6);
    });
    s += A([[538, 140], [538, 153], [442, 153], [442, 141]], C.store, 3) + T(490, 165, 'ack, or retry', 11, C.store, { a: 'middle', w: 700 });
    s += T(12, 160, 'A batch leaves when it is full (`batch.size` **16 KB**) or `linger.ms` is over (**5 ms**)', 11.5, C.ink, { max: 420 });
    s += T(12, 188, '`acks`: who has to have it before the answer', 17, C.ink, { w: 700, max: 380 });
    const ack = [['0', 'nobody', 'fast · may lose it', C.fail, L.fail], ['1', 'the leader', 'lost if the leader dies', C.out, L.out], ['all', 'every in-sync replica', 'the default · safe', C.store, L.store]];
    ack.forEach(([k, a, b, c, l], i) => {
      const x = 12 + i * 192;
      s += R(x, 196, 186, 56, l, { s: c, sw: 2 }) + R(x, 196, 46, 56, c) + T(x + 23, 231, k, k === 'all' ? 21 : 32, c === C.out ? C.ink : C.white, { a: 'middle', w: 700 }) + T(x + 53, 220, a, 13, C.ink, { w: 700, max: 130 }) + T(x + 53, 239, b, 11, C.ink, { max: 130 });
    });
    s += R(12, 262, 280, 100, L.coord, { r: 8, s: C.coord, sw: 2 }) + T(24, 281, 'Idempotence: on by default', 16, C.coord, { w: 700, max: 260 });
    s += cell(24, 290, 62, 20, 'PID 7', C.coord) + cell(92, 290, 62, 20, 'seq 0', C.coord) + T(162, 304.5, '→ written', 13, C.store, { w: 700 });
    s += cell(24, 315, 62, 20, 'PID 7', C.coord) + cell(92, 315, 62, 20, 'seq 0', C.coord) + T(162, 329.5, '→ a retry: ignored', 13, C.fail, { w: 700, max: 126 });
    s += T(24, 352, 'A second `send()` is a new record: two copies', 11, C.ink, { max: 262 });
    s += R(302, 262, 280, 100, C.white, { r: 8, s: C.ink, sw: 2 }) + T(314, 281, 'Errors', 16, C.ink, { w: 700 }) + T(570, 281, '`delivery.timeout.ms` **2 min**', 11, C.ink, { a: 'end', max: 200 });
    s += R(312, 288, 128, 68, L.store) + T(376, 303, 'Retried for you', 12.5, C.store, { a: 'middle', w: 700 }) + T(376, 318, 'NotEnoughReplicas', 10.5, C.ink, { a: 'middle' }) + T(376, 332, 'NotLeaderOrFollower', 10.5, C.ink, { a: 'middle', max: 124 }) + T(376, 346, 'Network · Timeout', 10.5, C.ink, { a: 'middle' });
    s += R(446, 288, 128, 68, L.fail) + T(510, 303, 'No point retrying', 12.5, C.fail, { a: 'middle', w: 700, max: 124 }) + T(510, 318, 'RecordTooLarge', 10.5, C.ink, { a: 'middle' }) + T(510, 332, 'Serialization', 10.5, C.ink, { a: 'middle' }) + T(510, 346, 'Authorization', 10.5, C.ink, { a: 'middle' });
    mark('prod-steps', 12, 63, 570, 104, 'From send() to the ack¦De send() al ack');
    mark('prod-send', 12, 63, 88, 78, 'send() returns a Future¦send() devuelve un Future');
    mark('prod-serializer', 108.4, 63, 88, 78, 'The serializer¦El serializer');
    mark('prod-partitioner', 204.8, 63, 88, 78, 'The partitioner¦El partitioner');
    mark('prod-sender', 397.6, 63, 88, 78, 'The Sender thread¦El hilo Sender');
    mark('prod-batch', 12, 148, 424, 18, 'When a batch leaves¦Cuándo sale un batch');
    mark('prod-acks', 12, 172, 570, 82, 'acks');
    mark('prod-acks-0', 12, 196, 186, 56, 'acks=0');
    mark('prod-acks-1', 204, 196, 186, 56, 'acks=1');
    mark('prod-acks-all', 396, 196, 186, 56, 'acks=all');
    mark('prod-idem', 12, 262, 280, 100, 'Idempotence¦La idempotencia');
    mark('prod-idem-send', 18, 341, 268, 16, 'A second send() is a new record¦Otro send() es otro mensaje');
    mark('prod-errors', 302, 262, 280, 100, 'Which errors are retried¦Qué errores se reintentan');
    mark('prod-retriable', 312, 288, 128, 68, 'Retriable errors¦Errores que se reintentan');
    mark('prod-fatal', 446, 288, 128, 68, 'Errors with no point in retrying¦Errores que no vale la pena reintentar');
    mark('prod-delivery-timeout', 408, 269, 168, 17, 'delivery.timeout.ms');
    poster('The producer', 'from send() to the ack', C.write, 'The **key** chooses the partition. **acks**: how safe. **linger** and **batch**: how fast.', s);
  }
  /* 3 ------------------------------------------------------------------ partitions and the log */
  {
    let s = '';
    s += B(12, 70, 86, 30, 'order-42', [], { fill: C.write, mono: 1, ts: 14 }) + A([[98, 85], [112, 85]], C.ink, 2.6) + B(112, 70, 108, 30, 'murmur2', [], { fill: C.coord, ts: 14 }) + A([[220, 85], [234, 85]], C.ink, 2.6) + B(234, 70, 126, 30, '% 3 partitions', [], { fill: C.coord, ts: 14 }) + A([[360, 85], [374, 85]], C.ink, 2.6) + B(374, 70, 50, 30, 'P0', [], { fill: C.store, ts: 18 });
    s += T(434, 82, 'same key,', 14, C.ink, { w: 700 }) + T(434, 98, 'same partition', 14, C.ink, { w: 700 });
    // the log
    s += R(12, 108, 570, 104, L.store, { r: 8, s: C.store, sw: 2 }) + T(24, 126, 'One partition = one ordered log', 16, C.store, { w: 700 }) + T(572, 125, 'order only **inside** a partition', 12.5, C.ink, { a: 'end' });
    for (let i = 0; i < 9; i++) {
      const x = 24 + i * 55, gone = i < 2, hid = i === 8;
      s += R(x, 152, 51, 28, gone ? C.white : hid ? C.out : C.store, { r: 3, s: gone ? '#9AA3B5' : undefined, sw: 1.2, d: gone ? '3 2' : '' }) + T(x + 25.5, 172, i, 18, gone ? '#7C869B' : hid ? C.ink : C.white, { a: 'middle', w: 700, m: 1 });
    }
    s += R(24 + 9 * 55, 152, 51, 28, C.white, { r: 3, s: C.store, sw: 2, d: '4 3' }) + T(24 + 9 * 55 + 25.5, 172, '9', 18, C.store, { a: 'middle', w: 700, m: 1 });
    s += A([[159, 138], [159, 151]], C.ink, 2.4) + T(134, 146, '', 10) + T(153, 146, 'log start: 2', 11.5, C.ink, { a: 'end', w: 700 });
    s += A([[489, 138], [489, 151]], C.out, 2.4) + T(483, 146, 'high watermark: 8', 11.5, C.ink, { a: 'end', w: 700 });
    s += A([[544, 138], [544, 151]], C.store, 2.4) + T(549, 146, 'end: 9', 10.5, C.store, { w: 700, max: 32 });
    s += T(79, 194, 'deleted', 11, '#5B667D', { a: 'middle' }) + T(300, 194, 'readers see these', 11.5, C.store, { a: 'middle', w: 700 }) + T(489, 194, 'not in every', 10.5, C.ink, { a: 'middle' }) + T(489, 205, 'replica yet', 10.5, C.ink, { a: 'middle' }) + T(544.5, 194, 'next', 11, C.store, { a: 'middle' });
    s += T(300, 206, 'lag = end − committed offset', 11, C.read, { a: 'middle', w: 700 });
    // clean up
    s += R(12, 220, 280, 142, C.white, { r: 8, s: C.fail, sw: 2 }) + T(24, 240, '`cleanup.policy=delete`', 15, C.fail, { w: 700, max: 260 }) + T(24, 254, 'the default: whole old segments go', 11.5, C.ink, { max: 262 });
    [['segment 1', 1], ['segment 2', 1], ['active', 0]].forEach(([n, g], i) => { s += R(24 + i * 87, 262, 82, 30, g && !i ? L.fail : i === 2 ? C.store : L.store, { r: 3, s: i ? C.store : C.fail, sw: 1.6 }) + T(65 + i * 87, 281, n, 12, i === 2 ? C.white : C.ink, { a: 'middle', w: 700 }); });
    s += cross(65, 277, 11, 3.4);
    s += T(24, 312, '`retention.ms`', 11.5) + T(280, 312, '7 days', 13, C.fail, { a: 'end', w: 700 }) + T(24, 328, '`retention.bytes`', 11.5) + T(280, 328, '−1: no limit', 13, C.fail, { a: 'end', w: 700 }) + T(24, 344, '`segment.bytes`', 11.5) + T(280, 344, '1 GiB', 13, C.fail, { a: 'end', w: 700 }) + T(24, 357, 'It goes when its **newest** record expires', 11, C.ink, { max: 262 });
    s += R(302, 220, 280, 142, C.white, { r: 8, s: C.coord, sw: 2 }) + T(314, 240, '`cleanup.policy=compact`', 15, C.coord, { w: 700, max: 260 }) + T(314, 254, 'in closed segments: the latest of each key¦en los segments cerrados: lo último por clave', 11.2, C.ink, { max: 262 });
    const before = [['A 1', 0], ['B 1', 0], ['A 2', 1], ['C 1', 1], ['B ∅', 2]];
    before.forEach(([k, m], i) => { s += cell(314 + i * 52, 262, 48, 24, k, m === 1 ? C.store : m === 2 ? C.ink : '#C5CBD8', m ? C.white : C.ink, 14); if (!m) s += cross(338 + i * 52, 274, 8, 2.6); });
    s += A([[442, 289], [442, 301]], C.ink, 2.6);
    s += cell(418, 303, 48, 24, 'A 2', C.store, C.white, 14) + cell(470, 303, 48, 24, 'C 1', C.store, C.white, 14);
    s += T(314, 304, '∅ = tombstone:', 11.5) + T(314, 317, 'deletes the key,', 11.5) + T(314, 330, 'gone after 1 day', 11.5);
    s += T(314, 344, 'Offsets do not change: there are gaps', 11.5, C.ink, { max: 262 }) + T(314, 357, '`compact,delete`: the latest can go too¦`compact,delete`: también se va lo último', 10.6, C.ink, { max: 264 });
    mark('log-key', 12, 65, 570, 40, 'The key chooses the partition¦La clave elige la partición');
    mark('log-order', 12, 108, 570, 104, 'Order inside a partition¦El orden adentro de una partición');
    mark('log-start', 20, 134, 168, 64, 'Where the log starts¦Dónde empieza el log');
    mark('log-hw', 353, 134, 174, 76, 'The high watermark¦El high watermark');
    mark('log-lag', 210, 197, 180, 13, 'The lag¦El lag');
    mark('log-delete', 12, 220, 280, 142, 'Retention: delete¦Retención: delete');
    mark('log-segments', 18, 244, 268, 52, 'Whole segments go¦Se van segmentos enteros');
    mark('log-retention', 18, 301, 268, 31, 'Time and size¦Tiempo y tamaño');
    mark('log-closed', 18, 346.5, 268, 14, 'What makes a segment go¦Qué hace que se vaya un segmento');
    mark('log-compact', 302, 220, 280, 142, 'Compaction¦La compactación');
    mark('log-tombstone', 310, 293, 104, 40, 'The tombstone¦El tombstone');
    mark('log-gaps', 310, 334, 268, 14, 'Offsets do not change¦Los offsets no cambian');
    mark('log-both', 310, 347.5, 268, 13, 'compact,delete');
    mark('log-only-up', 12, 370, 570, 26, 'Partitions only go up¦Las particiones solo suben');
    poster('Partitions and the log', 'where records live', C.store, 'Partitions only go **up**. If you add them, a key can change its partition.', s);
  }
  /* 4 ------------------------------------------------------------------ replication */
  {
    let s = '';
    s += T(12, 84, 'Three replicas need three brokers', 16, C.ink, { w: 700 });
    const grid = [['L', 'F', 'F'], ['F', 'L', 'F'], ['F', 'F', 'L']];
    for (let b = 0; b < 3; b++) {
      const x = 12 + b * 98;
      s += R(x, 92, 92, 124, L.store, { r: 6, s: C.store, sw: 2 }) + T(x + 46, 108, 'kafka' + (b + 1), 14, C.store, { a: 'middle', w: 700 });
      for (let p = 0; p < 3; p++) { const l = grid[p][b] === 'L'; s += R(x + 6, 115 + p * 33, 80, 28, l ? C.store : C.white, { r: 4, s: C.store, sw: 1.6 }) + T(x + 46, 134 + p * 33, `P${p} ${l ? say('leader') : 'follower'}`, 11.6, l ? C.white : C.ink, { a: 'middle', w: 700 }); }
    }
    s += B(314, 73, 268, 34, 'Leader', ['takes every write, and the reads by default'], { fill: C.store, ts: 14, ls: 10.6, gap: 1.25 });
    s += B(314, 110, 268, 34, 'Follower', ['fetches from the leader, as a consumer does¦le lee al líder, como hace un consumidor'], { s: C.store, ts: 14, ls: 10.6, gap: 1.25 });
    s += B(314, 147, 268, 34, 'ISR: in-sync replicas', ['the leader and the followers that keep up'], { fill: C.coord, ts: 14, ls: 10.6, gap: 1.25 }) + B(314, 184, 268, 33, 'A write with acks=all¦Una escritura con acks=all', ['1 leader · 2 followers · 3 high watermark · 4 ack¦1 líder · 2 followers · 3 high watermark · 4 ack'], { fill: L.write, ink: C.ink, s: C.write, sw: 2, ts: 13.4, ls: 10.2, gap: 1.25 });
    s += T(12, 236, '3 · 2 · all', 21, C.store, { w: 700 }) + T(132, 235, 'replication factor **3** · `min.insync.replicas` **2** · `acks` **all**', 14, C.ink, { max: 450 });
    const row = [[3, 'All up', 1, C.store, L.store, 'ISR 3'], [2, 'One down', 1, C.store, L.store, 'ISR 2'], [1, 'Two down', 0, C.fail, L.fail, 'ISR 1']];
    row.forEach(([n, a, b, c, l, d], i) => {
      const x = 12 + i * 192;
      s += R(x, 243, 186, 62, l, { s: c, sw: 2.4 });
      for (let k = 0; k < 3; k++) s += R(x + 8 + k * 20, 249, 17, 22, k < n ? C.store : C.white, { r: 3, s: k < n ? C.store : C.fail, sw: 1.6 }) + (k < n ? '' : cross(x + 16.5 + k * 20, 260, 5, 2.4));
      s += T(x + 74, 266, a, 15, C.ink, { w: 700, max: 70 }) + T(x + 180, 266, d, 12.5, C.ink, { a: 'end' });
      s += B(x + 8, 277, 82, 22, b ? 'writes OK' : 'NO writes', [], { fill: b ? C.store : C.fail, ts: 13 }) + B(x + 96, 277, 82, 22, 'reads OK', [], { fill: C.store, ts: 13 });
    });
    s += panel('rep-kraft', 'coord', 12, 311, 262, 52, 'KRaft: the active one chooses leaders¦KRaft: el activo elige los líderes', ['the metadata: `__cluster_metadata`¦los metadatos: `__cluster_metadata`', '**3** stand 1 failure, **5** stand 2 · no ZooKeeper¦**3** aguantan 1 falla, **5** aguantan 2 · sin ZooKeeper'], { ts: 13, ls: 10, tight: 1 });
    s += panel('rep-noisr', 'fail', 280, 311, 148, 52, 'No ISR left?¦¿No queda ISR?', ['the partition **waits**:¦la partición **espera**:', 'no unclean election¦sin unclean election'], { ts: 13.5, ls: 10.8, tight: 1 });
    s += panel('rep-default', 'out', 434, 311, 148, 52, 'Careful: the default¦Ojo: por defecto', ['`min.insync.replicas`: **1**', 'set it to **2**¦ponelo en **2**'], { ts: 13, ls: 10.4, tight: 1 });
    mark('rep-copies', 12, 70, 294, 146, 'Each partition, three times¦Cada partición, tres veces');
    mark('rep-leader', 314, 73, 268, 34, 'The leader¦El líder');
    mark('rep-follower', 314, 110, 268, 34, 'The follower¦El follower');
    mark('rep-isr', 314, 147, 268, 34, 'The ISR¦El ISR');
    mark('rep-write', 314, 184, 268, 33, 'A write with acks=all¦Una escritura con acks=all');
    mark('rep-three-two-all', 12, 219, 570, 86, '3 · 2 · all');
    mark('rep-one-down', 204, 243, 186, 62, 'With one broker down¦Con un broker caído');
    mark('rep-two-down', 396, 243, 186, 62, 'With two brokers down¦Con dos brokers caídos');
    mark('rep-not-speed', 12, 370, 570, 26, 'Replicas are not for speed¦Las réplicas no son para ir rápido');
    poster('Replication', 'lose a broker, not the data', C.coord, '**Replicas** are for not losing. **Partitions** are for going faster.', s);
  }
  /* 5 ------------------------------------------------------------------ the consumer group */
  {
    let s = '';
    const px = 12;
    s += R(px, 70, 96, 146, L.store, { r: 8, s: C.store, sw: 2 }) + T(px + 48, 86, 'Topic', 14, C.store, { a: 'middle', w: 700 });
    for (let p = 0; p < 4; p++) s += B(px + 10, 93 + p * 30, 76, 25, 'P' + p, [], { fill: C.store, ts: 16 });
    s += zone(176, 70, 160, 146, 'read', '') + T(256, 86, 'Group kitchen', 14, C.read, { a: 'middle', w: 700 });
    s += B(184, 93, 144, 34, 'Member A', ['P0 and P1'], { fill: C.read, ts: 13, ls: 11 }) + B(184, 131, 144, 34, 'Member B', ['P2 and P3'], { fill: C.read, ts: 13, ls: 11 });
    s += A([[98, 105], [183, 105]], C.read, 3.4) + A([[98, 135], [140, 135], [140, 116], [183, 116]], C.read, 3.4) + A([[98, 165], [140, 165], [140, 143], [183, 143]], C.read, 3.4) + A([[98, 195], [152, 195], [152, 154], [183, 154]], C.read, 3.4);
    s += T(256, 183, '5 members, 4 partitions:', 11, C.ink, { a: 'middle' }) + T(256, 197, 'one sits idle', 13, C.fail, { a: 'middle', w: 700 }) + T(256, 211, 'more readers: more partitions', 10.2, C.ink, { a: 'middle', max: 154 });
    s += R(346, 70, 236, 146, L.coord, { r: 8, s: C.coord, sw: 2 }) + T(464, 87, 'Group coordinator', 16, C.coord, { a: 'middle', w: 700 }) + T(464, 101, 'a broker · `__consumer_offsets`', 11, C.ink, { a: 'middle', max: 226 });
    for (let i = 0; i < 6; i++) s += cell(356 + i * 36, 122, 33, 24, i, i < 3 ? '#B9A3D6' : C.store, C.white, 15);
    s += `<path d="M${356 + 3 * 36 + 16.5} 148l-7 11h14z" fill="${C.read}"/>` + T(480, 171, 'committed offset = 3', 13, C.read, { a: 'middle', w: 700 }) + T(464, 186, 'the **next** one to read, not the last read', 11, C.ink, { a: 'middle', max: 226 }) + T(464, 206, 'lag = 6 − 3 = 3', 15, C.fail, { a: 'middle', w: 700 }) + T(356, 117, 'already read', 10, C.read) + T(569, 117, 'left to read', 10, C.store, { a: 'end' });
    s += T(12, 240, 'Two clocks watch each member', 17, C.ink, { w: 700 });
    s += R(12, 248, 282, 62, L.coord, { r: 6, s: C.coord, sw: 2.4 }) + T(22, 265, 'Is it alive?', 16, C.coord, { w: 700 }) + T(22, 282, '`heartbeat.interval.ms`', 11.5) + T(284, 282, '3 s', 16, C.coord, { a: 'end', w: 700 }) + T(22, 300, '`session.timeout.ms`', 11.5) + T(284, 300, '45 s', 16, C.coord, { a: 'end', w: 700 });
    s += R(300, 248, 282, 62, L.read, { r: 6, s: C.read, sw: 2.4 }) + T(310, 265, 'Is it making progress?', 15, C.read, { w: 700, max: 262 }) + T(310, 282, '`max.poll.interval.ms`', 11.5) + T(572, 282, '5 min', 16, C.read, { a: 'end', w: 700 }) + T(310, 300, '`max.poll.records`', 11.5) + T(572, 300, '500', 16, C.read, { a: 'end', w: 700 });
    s += R(12, 318, 282, 44, L.fail, { r: 6, s: C.fail, sw: 2 }) + T(22, 335, 'If either one runs out: rebalance', 14, C.fail, { w: 700, max: 264 }) + T(22, 352, 'the partitions go to the other members', 11.5, C.ink, { max: 264 });
    s += R(300, 318, 282, 44, L.out, { r: 6, s: C.out, sw: 2 }) + T(310, 335, '`auto.offset.reset`: `latest`', 14, C.ink, { w: 700, max: 264 }) + T(310, 352, 'only with no valid offset · also `earliest`, `none`¦solo sin offset válido · también `earliest`, `none`', 10.2, C.ink, { max: 264 });
    mark('grp-share', 12, 70, 324, 146, 'A group shares the partitions¦El grupo se reparte las particiones');
    mark('grp-idle', 182, 172, 148, 42, 'More members than partitions¦Más miembros que particiones');
    mark('grp-coordinator', 346, 70, 236, 36, 'The group coordinator¦El group coordinator');
    mark('grp-offset', 346, 106, 236, 85, 'The committed offset¦El committed offset');
    mark('grp-lag', 402, 192, 124, 19, 'The lag¦El lag');
    mark('grp-alive', 12, 248, 282, 62, 'Is it alive?¦¿Sigue vivo?');
    mark('grp-progress', 300, 248, 282, 62, 'Is it making progress?¦¿Avanza?');
    mark('grp-rebalance', 12, 318, 282, 44, 'What triggers a rebalance¦Qué dispara un rebalance');
    mark('grp-reset', 300, 318, 282, 44, 'auto.offset.reset');
    mark('grp-id', 12, 370, 570, 26, 'Same group.id, another group.id¦El mismo group.id, otro group.id');
    poster('The consumer group', 'who reads what, and how far', C.read, 'Same `group.id`: they **share**. Another `group.id`: it reads **everything** again.', s);
  }
  /* 6 ------------------------------------------------------------------ delivery and transactions */
  {
    let s = '';
    const row = [['AT MOST ONCE', [['commit', C.coord], ['process', C.read]], 'may LOSE', C.fail, L.fail], ['AT LEAST ONCE', [['process', C.read], ['commit', C.coord]], 'may REPEAT', C.out, L.out]];
    row.forEach(([n, st, r, c, l], i) => {
      const y = 68 + i * 45;
      s += R(12, y, 570, 40, l, { r: 6, s: c, sw: 2.4 }) + T(24, y + 26, n, 17, C.ink, { w: 700, max: 150 });
      s += B(188, y + 6, 90, 28, st[0][0], [], { fill: st[0][1], ts: 15 }) + bolt(300, y + 20, 1.05) + B(322, y + 6, 90, 28, st[1][0], [], { fill: st[1][1], ts: 15 });
      s += T(572, y + 27, r, 20, i ? C.ink : C.fail, { a: 'end', w: 700, max: 146 });
    });
    s += R(12, 158, 570, 52, L.store, { r: 6, s: C.store, sw: 2.4 }) + T(24, 182, 'EXACTLY ONCE', 17, C.store, { w: 700 }) + T(24, 199, 'Kafka to Kafka', 12, C.ink);
    s += R(182, 163, 288, 42, C.white, { s: C.coord, sw: 2, d: '6 3' }) + B(188, 169, 78, 30, 'process', [], { fill: C.read, ts: 14 }) + B(272, 169, 92, 30, 'output', ['+ input offsets'], { fill: C.write, ts: 12, ls: 10, gap: 1.05 }) + B(370, 169, 94, 30, 'commit', [], { fill: C.coord, ts: 14 });
    s += T(572, 182, 'all of it', 17, C.store, { a: 'end', w: 700 }) + T(572, 199, 'or nothing', 14, C.store, { a: 'end', w: 700 });
    s += T(12, 232, 'The five calls', 16, C.ink, { w: 700 });
    ['initTransactions', 'beginTransaction', 'send', 'sendOffsets\u2026', 'commitTransaction'].forEach((m, i) => {
      const w = [122, 126, 50, 98, 134][i], x = [12, 142, 276, 334, 440][i];
      s += R(x, 239, w, 26, C.coord, { r: 4 }) + T(x + w / 2, 256, m, 11, C.white, { a: 'middle', w: 700, m: 1, max: w - 4 });
      if (i < 4) s += A([[x + w, 252], [x + w + 8, 252]], C.ink, 1.8);
    });
    s += T(140, 232, '`transactional.id` fences off an old copy of the program', 11.5, C.ink, { max: 440 });
    s += R(12, 273, 372, 89, C.white, { r: 8, s: C.ink, sw: 2 }) + T(22, 289, 'What each reader sees', 14.5, C.ink, { w: 700 }) + T(22, 301, 'C = commit · A = abort', 10.2, C.coord, { w: 700 });
    const log = [['1', C.store], ['2', C.store], ['C', C.coord], ['3', C.fail], ['A', C.coord], ['4', C.store], ['C', C.coord]];
    log.forEach(([k, c], i) => (s += cell(204 + i * 25, 277, 23, 18, k, c, C.white, 13)));
    s += T(22, 319, '`read_uncommitted`', 11.5, C.ink) + T(22, 331, 'the default', 10, C.fail, { w: 700 }) + ['1', '2', '3', '4'].map((k, i) => cell([204, 229, 279, 329][i], 308, 23, 18, k, k === '3' ? C.fail : C.store, C.white, 13)).join('');
    s += T(22, 346, '`read_committed`', 11.5, C.ink) + T(22, 357, 'an open transaction: it stops there¦si hay una abierta, frena ahí', 10, C.coord, { w: 700, max: 176 }) + ['1', '2', '4'].map((k, i) => cell([204, 229, 329][i], 337, 23, 18, k, C.store, C.white, 13)).join('');
    s += R(392, 273, 190, 89, L.out, { r: 8, s: C.out, sw: 2.4 }) + T(402, 289, 'Outside Kafka', 14.5, C.ink, { w: 700 }) + T(402, 306, 'a payment, an email,', 11.5) + T(402, 319, 'a database: **not** in it', 11.5) + T(402, 339, 'Save the **event ID**', 12.5, C.ink) + T(402, 353, 'with the effect', 12.5, C.ink);
    mark('del-most', 12, 68, 570, 40, 'At most once');
    mark('del-least', 12, 113, 570, 40, 'At least once');
    mark('del-exactly', 12, 158, 570, 52, 'Exactly once, inside Kafka¦Exactly once, adentro de Kafka');
    mark('del-calls', 12, 236, 570, 32, 'The five calls¦Las cinco llamadas');
    mark('del-fence', 136, 221, 446, 15, 'transactional.id');
    mark('del-readers', 12, 273, 372, 89, 'What each reader sees¦Qué ve cada lector');
    mark('del-markers', 16, 275, 364, 29, 'Commit and abort markers¦Las marcas de commit y abort');
    mark('del-uncommitted', 16, 306, 364, 27, 'read_uncommitted');
    mark('del-committed', 16, 335, 364, 25, 'read_committed');
    mark('del-outside', 392, 273, 190, 89, 'Outside Kafka¦Fuera de Kafka');
    poster('Delivery', 'when do you commit?', C.fail, 'Commit **before**: you lose. **After**: you repeat. Inside a **transaction**: exactly once.', s);
  }
  /* 7 ------------------------------------------------------------------ Kafka Connect */
  {
    let s = '';
    const line = (y, dir, name, key, steps) => {
      s += R(12, y, 570, 80, L[key], { r: 8, s: C[key], sw: 2.4 }) + T(24, y + 18, name, 16, C[key], { w: 700, max: 550 });
      steps.forEach(([t, l, c, w], i) => {
        const x = steps.slice(0, i).reduce((n, q) => n + q[3] + 13, 22);
        s += B(x, y + 26, w, 46, t, l, { fill: C[c], ink: c === 'out' ? C.ink : C.white, ts: 13.5, ls: 10.2 });
        if (i < steps.length - 1) s += A([[x + w, y + 49], [x + w + 13, y + 49]], C.ink, 2.8);
      });
    };
    line(66, 1, 'SOURCE: brings data in', 'write', [['Database', ['a file, an API'], 'out', 98], ['Task', ['reads'], 'write', 82], ['SMT', ['small change'], 'write', 88], ['Converter', ['data → bytes'], 'write', 98], ['Topic', ['in Kafka'], 'store', 132]]);
    line(152, 1, 'SINK: takes data out', 'read', [['Topic', ['in Kafka'], 'store', 132], ['Converter', ['bytes → data'], 'read', 98], ['SMT', ['small change'], 'read', 88], ['Task', ['writes'], 'read', 82], ['Database', ['a file, an API'], 'out', 98]]);
    const who = [['Connect worker', 'the **process**: it can crash', C.coord], ['Connector', 'the **configuration**: what to copy', C.coord], ['Task', 'does the **copying** (`tasks.max`: ceiling)', C.coord], ['Converter', '**format**: JSON, Avro, Protobuf', C.coord], ['SMT', '**one** record at a time, no memory', C.coord]];
    s += R(12, 240, 300, 122, C.white, { r: 8, s: C.coord, sw: 2.4 }) + T(24, 257, 'Five words that get mixed up', 14.5, C.coord, { w: 700 });
    who.forEach(([a, b], i) => (s += T(24, 276 + i * 19.5, a, a === 'Connect worker' ? 12 : 13, C.coord, { w: 700 }) + T(116, 276 + i * 19.5, b, 10.6, C.ink, { max: 192 })));
    s += R(320, 240, 262, 55, C.white, { r: 8, s: C.ink, sw: 2 }) + T(330, 255, 'Where it keeps its state', 14, C.ink, { w: 700 }) + T(330, 271, '**standalone**: one worker, a local file', 12, C.ink, { max: 246 }) + T(330, 287, '**distributed**: 3 topics, REST **8083**', 12, C.ink, { max: 246 });
    s += R(320, 300, 262, 62, L.fail, { r: 8, s: C.fail, sw: 2 }) + T(330, 315, '`errors.tolerance`', 13, C.fail, { w: 700 }) + T(330, 329, '`none` (default): the task **fails**', 11, C.ink, { max: 246 }) + T(330, 342.5, '`all`: skips it · dead letter queue: **sinks**', 10.6, C.ink, { max: 248 }) + T(330, 356, '**database down**: the sink itself retries¦**base caída**: reintenta el propio sink', 10.6, C.ink, { max: 248 });
    mark('con-source', 12, 66, 570, 80, 'The path of a source¦El camino de un source');
    mark('con-sink', 12, 152, 570, 80, 'The path of a sink¦El camino de un sink');
    mark('con-words', 12, 240, 300, 122, 'Connect worker, connector, task…¦Connect worker, connector, tarea…');
    mark('con-worker', 18, 263, 288, 18, 'Connect worker');
    mark('con-connector', 18, 282.5, 288, 18, 'Connector');
    mark('con-task', 18, 302, 288, 18, 'Task¦La tarea');
    mark('con-converter', 18, 321.5, 288, 18, 'Converter');
    mark('con-smt', 18, 341, 288, 18, 'SMT');
    mark('con-state', 320, 240, 262, 55, 'Where it keeps its state¦Dónde guarda su estado');
    mark('con-errors', 320, 300, 262, 47, 'errors.tolerance');
    mark('con-retry', 324, 346, 254, 14, 'The destination is down¦El destino está caído');
    poster('Kafka Connect', 'copy data, with no code', C.out, 'Named from the side of Kafka: a **source** brings data in, a **sink** takes it out.', s);
  }
  /* 8 ------------------------------------------------------------------ schemas */
  {
    let s = '';
    const MAG = '#C2187A', LM = '#FBE0EF';
    const row = [['BACKWARD', 'looks back', 'NEW reader', 'OLD data', 'CONSUMERS', 'first', C.read, L.read, 1], ['FORWARD', 'looks ahead', 'OLD reader', 'NEW data', 'PRODUCERS', 'first', C.write, L.write, -1], ['FULL', 'both ways', 'any reader', 'any data', 'ANY ORDER', '', C.store, L.store, 0]];
    row.forEach(([n, sub, a, b, w, f, c, l, d], i) => {
      const y = 66 + i * 44;
      s += R(12, y, 570, 40, l, { r: 8, s: c, sw: 2.6 }) + T(24, y + 20, n, 20, c, { w: 700, max: 130 }) + T(24, y + 34, sub, 11.5, C.ink);
      s += B(160, y + 5, 100, 30, a, [], { fill: C.read, ts: 13.5 }) + T(279, y + 24, 'reads', 11.5, C.ink, { a: 'middle' }) + B(298, y + 5, 88, 30, b, [], { fill: C.store, ts: 13.5 });
      s += R(398, y + 4, 178, 32, c, { r: 6 }) + T(487, y + 27, f ? `${w} ${f}` : w, 18, C.white, { a: 'middle', w: 700, max: 172 });
      mark('sch-' + n.toLowerCase(), 12, y, 570, 40, `${n}`);
    });
    s += R(12, 200, 344, 124, C.white, { r: 8, s: MAG, sw: 2.4 }) + T(24, 217, 'Can I change this field?', 16, MAG, { w: 700 });
    mark('sch-table', 12, 200, 344, 124, 'Can I change this field?¦¿Puedo cambiar este campo?');
    ['BACK', 'FORW', 'FULL'].forEach((h, i) => (s += T(222 + i * 50, 217, h, 11.5, [C.read, C.write, C.store][i], { a: 'middle', w: 700 })));
    const tab = [['add, with a default', 1, 1, 1, 'add-default', 'Add a field with a default¦Agregar un campo con default'], ['add, no default', 0, 1, 0, 'add', 'Add a field with no default¦Agregar un campo sin default'], ['remove, had a default', 1, 1, 1, 'remove-default', 'Remove a field that had a default¦Quitar un campo que tenía default'], ['remove, no default', 1, 0, 0, 'remove', 'Remove a field with no default¦Quitar un campo sin default'], ['from int to string', 0, 0, 0, 'type', 'Change the type of a field¦Cambiar el tipo de un campo']];
    tab.forEach(([n, v1, v2, v3, id, name], i) => {
      const y = 223 + i * 19.6;
      if (i % 2 === 0) s += R(18, y, 332, 19, LM, { r: 3 });
      s += T(24, y + 14, n, 13, C.ink, { max: 176 });
      mark('sch-' + id, 16, y - 1, 336, 20.5, name);
      [v1, v2, v3].forEach((k, j) => (s += R(208 + j * 50, y + 2, 28, 15, k ? C.store : C.fail, { r: 3 }) + T(222 + j * 50, y + 13.4, k ? 'yes' : 'NO', 11, C.white, { a: 'middle', w: 700 })));
    });
    s += R(364, 200, 218, 60, L.coord, { r: 8, s: C.coord, sw: 2.4 }) + T(374, 216, 'Schema Registry', 15, C.coord, { w: 700 }) + T(374, 231, 'default: **BACKWARD**', 12) + T(374, 244.5, 'subject: `orders-value`', 11.2, C.ink, { max: 204 }) + T(374, 256, 'it is **not** in the brokers', 10.5);
    mark('sch-registry', 364, 200, 218, 60, 'Schema Registry');
    s += R(364, 264, 218, 60, C.white, { r: 8, s: C.ink, sw: 2 }) + T(374, 279, 'What travels in the value', 13.5, C.ink, { w: 700, max: 200 });
    mark('sch-wire', 364, 264, 218, 60, 'The bytes that travel¦Los bytes que viajan');
    s += R(374, 285, 40, 21, C.ink, { r: 3 }) + T(394, 299.5, '0', 14, C.white, { a: 'middle', w: 700, m: 1 }) + R(416, 285, 72, 21, C.coord, { r: 3 }) + T(452, 299.5, 'schema ID', 12, C.white, { a: 'middle', w: 700 }) + R(490, 285, 82, 21, C.store, { r: 3 }) + T(531, 299.5, 'data', 13, C.white, { a: 'middle', w: 700 });
    s += T(394, 318, '1 byte', 10, C.ink, { a: 'middle' }) + T(452, 318, '4 bytes', 10, C.ink, { a: 'middle' });
    s += panel('sch-protobuf', 'write', 12, 329, 180, 34, 'Protobuf: field numbers¦Protobuf: los números', ['never reuse or change one¦nunca reuses ni cambies uno'], { ts: 12.4, ls: 10.4, tight: 1 });
    s += panel('sch-types', 'store', 198, 329, 190, 34, 'Several types in one topic¦Varios tipos en un tópico', ['`RecordNameStrategy`'], { ts: 12.4, ls: 10.4, tight: 1 });
    s += panel('sch-build', 'coord', 394, 329, 188, 34, 'Check it in the build¦Probalo en el build', ['before the new version runs¦antes de desplegar la versión'], { ts: 12.4, ls: 10.4, tight: 1 });
    mark('sch-transitive', 12, 370, 570, 26, 'Who upgrades first, and transitive¦Quién va primero, y transitive');
    poster('Schemas', 'who upgrades first?', MAG, '**B**ackward: **C**onsumers. **F**orward: **P**roducers. Transitive: against **all** versions.', s);
  }
  /* 9 ------------------------------------------------------------------ Kafka Streams */
  {
    let s = '';
    const TEAL = '#077D8C';
    s += R(12, 66, 570, 30, L.store, { r: 6, s: C.store, sw: 2 }) + T(22, 86, 'KAFKA', 14, C.store, { w: 700 });
    s += R(12, 116, 570, 52, L.read, { r: 6, s: C.read, sw: 2 }) + T(22, 180, '', 10);
    const top = [['orders', 90, 84], ['repartition', 274, 100], ['changelog', 384, 92], ['totals', 488, 84]];
    top.forEach(([n, x, w]) => (s += B(x, 70, w, 22, n, [], { fill: C.store, ts: 12.5 })));
    const fn = [['stream()', 84, 78], ['filter()', 172, 74], ['groupBy()', 256, 86], ['aggregate()', 352, 100], ['to()', 498, 64]];
    fn.forEach(([n, x, w]) => (s += B(x, 124, w, 36, n, [], { fill: C.read, ts: 13 })));
    s += T(22, 139, 'YOUR', 14, C.read, { w: 700 }) + T(22, 154, 'PROGRAM', 12, C.read, { w: 700 });
    s += A([[132, 92], [132, 123]], C.ink, 3) + A([[162, 142], [171, 142]], C.ink, 2.4) + A([[246, 142], [255, 142]], C.ink, 2.4);
    s += A([[299, 124], [299, 93]], C.ink, 3) + A([[362, 92], [362, 123]], C.ink, 3) + A([[430, 124], [430, 93]], C.ink, 3) + A([[452, 142], [497, 142]], C.ink, 2.4) + A([[530, 124], [530, 93]], C.ink, 3);
    s += B(340, 178, 124, 30, 'State store', ['on its own disk'], { fill: C.out, ink: C.ink, ts: 13, ls: 10, gap: 1.05 }) + A([[390, 160], [390, 177]], C.ink, 3) + A([[414, 178], [414, 161]], C.ink, 3);
    s += T(12, 189, '**New key?** The records move through', 12, C.ink) + T(12, 203, 'a **repartition** topic, to be together', 12, C.ink, { max: 320 });
    s += T(472, 189, '**Lost disk?** The', 11.5, C.ink) + T(472, 203, '**changelog** rebuilds it', 11, C.ink, { max: 112 });
    const kinds = [['KStream', 'every **fact**', ['A 1', 'A 2', 'B 1'], 'two with one key: two events', C.read, L.read], ['KTable', '**latest** per key', ['A 2', 'B 1'], 'a null value deletes the row', C.store, L.store], ['GlobalKTable', 'a **full** copy', ['A 2', 'B 1'], 'join: no co-partitioning', C.coord, L.coord]];
    kinds.forEach(([n, a, r, b, c, l], i) => {
      const x = 12 + i * 192;
      s += R(x, 214, 186, 64, l, { r: 8, s: c, sw: 2.4 }) + T(x + 9, 231, n, 16, c, { w: 700 }) + T(x + 178, 230.5, a, 11.5, C.ink, { a: 'end', max: 100 });
      r.forEach((k, j) => (s += cell(x + 9 + j * 42, 238, 39, 20, k, c, C.white, 13.5)));
      s += T(x + 9, 272, b, 11, C.ink, { max: 172 });
    });
    s += R(12, 286, 376, 76, C.white, { r: 8, s: TEAL, sw: 2.4 }) + T(22, 302, 'Windows', 15, TEAL, { w: 700 }) + T(378, 301, 'late records: the **grace** period', 11, C.ink, { a: 'end' });
    const win = [['Tumbling', 'fixed, no overlap', [[0, 25, 0], [26, 25, 0], [52, 25, 0]]], ['Hopping', 'fixed, overlap', [[0, 46, 0], [16, 46, 1], [31, 46, 2]]], ['Session', 'closed by a pause', [[0, 40, 0], [59, 18, 0]]], ['Sliding', 'follows each event', [[4, 42, 0], [12, 42, 1], [29, 42, 2]]]];
    win.forEach(([n, d, bars], i) => {
      const x = 22 + i * 91;
      bars.forEach(([a, w, r]) => (s += R(x + a, 309 + r * 7, w, 6, TEAL, { r: 2 })));
      s += T(x, 343, n, 13, C.ink, { w: 700 }) + T(x, 356, d, 10, C.ink, { max: 89 });
    });
    s += R(396, 286, 186, 76, L.ink, { r: 8, s: C.ink, sw: 2 }) + T(405, 302, '`application.id`', 13, C.ink, { w: 700 }) + T(405, 316, 'is also the `group.id`', 10.8, C.ink, { max: 172 }) + T(405, 334, '1 partition = 1 **task**', 12.5, C.ink) + T(405, 352, '`exactly_once_v2`', 11.5, C.ink);
    mark('str-flow', 12, 66, 570, 102, 'From a topic to another¦De un tópico a otro');
    mark('str-library', 12, 116, 570, 52, 'A library in your program¦Una biblioteca en tu programa');
    mark('str-repartition', 8, 176, 324, 32, 'The repartition topic¦El repartition topic');
    mark('str-store', 340, 176, 124, 34, 'The state store¦El state store');
    mark('str-changelog', 468, 177, 114, 32, 'The changelog¦El changelog');
    mark('str-kstream', 12, 214, 186, 64, 'KStream');
    mark('str-ktable', 204, 214, 186, 64, 'KTable');
    mark('str-globalktable', 396, 214, 186, 64, 'GlobalKTable');
    mark('str-windows', 12, 286, 376, 76, 'The four windows¦Las cuatro ventanas');
    mark('str-tumbling', 18, 305, 91, 55, 'Tumbling window');
    mark('str-hopping', 109, 305, 91, 55, 'Hopping window');
    mark('str-session', 200, 305, 91, 55, 'Session window');
    mark('str-sliding', 291, 305, 91, 55, 'Sliding window');
    mark('str-grace', 226, 289, 158, 16, 'The grace period¦El grace period');
    mark('str-appid', 396, 286, 186, 35, 'application.id');
    mark('str-task', 400, 323, 178, 16, 'One partition, one task¦Una partición, una tarea');
    mark('str-eos', 400, 341, 178, 16, 'exactly_once_v2');
    mark('str-stateful', 12, 370, 570, 26, 'Stateless or stateful¦Con estado o sin estado');
    poster('Kafka Streams', 'a library in your program', TEAL, '**Stateless**: filter, map. **Stateful**, with a store: count, aggregate, join.', s);
  }
  /* From here on a text is written 'English¦Spanish'. */
  /* 10 ----------------------------------------------------------------- the record */
  {
    let s = '';
    const parts = [['key', 'KEY¦CLAVE', 'who it is about¦de quién habla', 'seat-12'], ['value', 'VALUE¦VALOR', 'what happened¦qué pasó', '{ sold, 40 }'], ['headers', 'HEADERS', 'context: trace ID¦contexto: trace ID', 'trace=a71f'], ['timestamp', 'TIMESTAMP', 'CreateTime: when¦CreateTime: cuándo', '10:42:07']];
    s += T(12, 82, 'What you send¦Lo que mandás', 17, C.ink, { w: 700 }) + T(582, 82, 'the consumer group is **not** in it¦el consumer group **no** está adentro', 12.5, C.ink, { a: 'end' });
    parts.forEach(([id, n, d, v], i) => {
      const x = 12 + i * 144;
      s += R(x, 90, 138, 78, L.write, { r: 6, s: C.write, sw: 2.4 }) + T(x + 69, 109, n, 16, C.write, { a: 'middle', w: 700, max: 130 }) + B(x + 10, 116, 118, 24, v, [], { fill: C.write, mono: 1, ts: 13 }) + T(x + 69, 158, d, 11.5, C.ink, { a: 'middle', max: 132 });
      mark('rec-' + id, x, 90, 138, 78, `The ${id} of a record¦${{ key: 'La clave', value: 'El valor', headers: 'Los headers', timestamp: 'El timestamp' }[id]} de un mensaje`);
    });
    mark('rec-parts', 12, 70, 570, 98, 'What a record has¦Qué tiene un mensaje');
    s += panel('rec-address', 'store', 12, 178, 281, 86, 'Where it is: the address¦Dónde está: la dirección', ['topic + partition + offset¦tópico + partición + offset', '**Offset 18** alone says nothing¦**Offset 18** solo no dice nada', 'the leader gives it when it appends¦lo da el líder cuando lo agrega'], { ts: 16, ls: 13 });
    s += panel('rec-event-id', 'write', 301, 178, 281, 86, 'Which one it is: the event ID¦Cuál es: el ID del evento', ['your application puts it inside¦lo pone adentro tu aplicación', 'sent twice: **2** offsets, **1** event ID¦mandado dos veces: **2** offsets, **1** ID', 'it travels to every system¦viaja a todos los sistemas'], { ts: 16, ls: 13 });
    s += panel('rec-event', 'ink', 12, 272, 185, 90, 'An event is a fact¦Un evento es un hecho', ['**OrderPlaced**: it happened¦**OrderPlaced**: ya pasó', 'PlaceOrder is a request¦PlaceOrder es un pedido', 'the same key in many events¦la misma clave en muchos'], { ts: 14, ls: 12 });
    s += panel('rec-bytes', 'fail', 204.5, 272, 185, 90, 'The broker sees bytes¦El broker ve bytes', ['it checks nothing: bad data¦no revisa nada: lo que está', 'is stored too¦mal también lo guarda'], { ts: 14, ls: 12 });
    s += panel('rec-serializer', 'coord', 397, 272, 185, 90, 'Another serializer¦Otro serializer', ['other bytes for the same key:¦otros bytes, misma clave:', 'it may go to **another**¦puede ir a **otra**', 'partition¦partición'], { ts: 14, ls: 12 });
    poster('The record¦El mensaje', 'what travels, and its name¦qué viaja, y cómo se llama', '#2F6F3E', 'The **offset** says where it is. The **event ID** says which one it is.¦El **offset** dice dónde está. El **ID del evento** dice cuál es.', s);
  }
  /* 11 ----------------------------------------------------------------- the producer, inside */
  {
    let s = '';
    s += R(12, 65, 570, 70, L.write, { r: 8, s: C.write, sw: 2.4 });
    s += B(22, 82, 92, 31, 'send()', ['returns now¦vuelve ya'], { fill: C.write, ts: 15, ls: 10.5 }) + A([[114, 97.5], [128, 97.5]], C.ink, 2.6) + B(128, 82, 130, 31, 'buffer.memory', ['32 MB'], { fill: C.write, ts: 13, ls: 11, mono: 1 }) + A([[258, 97.5], [272, 97.5]], C.ink, 2.6) + B(272, 82, 88, 31, 'Broker', [], { fill: C.store, ts: 15 }) + A([[360, 97.5], [374, 97.5]], C.ink, 2.6) + B(374, 82, 198, 31, 'Future or callback¦Future o callback', ['here is the result¦acá está el resultado'], { fill: C.coord, ts: 14, ls: 11 });
    s += T(22, 77.5, 'send() returned: it was accepted, not written¦volvió send(): se aceptó, no se escribió', 12.5, C.ink, { w: 700, max: 340 });
    s += `<path d="M110 114.5v4H470v-4" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` + T(290, 129.6, '`delivery.timeout.ms`, **2 min**: from here to here, retries and all¦`delivery.timeout.ms`, **2 min**: de acá hasta acá, con reintentos y todo', 10.6, C.ink, { a: 'middle', max: 540 });
    mark('prod-timeout', 18, 82, 560, 51, 'delivery.timeout.ms');
    mark('prod-result', 12, 65, 570, 70, 'send() is not the result¦send() no es el resultado');
    s += panel('prod-async', 'coord', 12, 141, 185, 70, 'Do not wait on each one¦No esperes cada uno', ['send all, check **every** callback¦mandá todo, revisá **cada** uno', 'it runs on the I/O thread: be brief¦corre en el hilo de I/O: corto'], { ts: 13.5, ls: 11 });
    s += panel('prod-buffer', 'fail', 204.5, 141, 185, 70, 'The buffer is full¦Se llenó el buffer', ['send() **blocks**: `max.block.ms`¦send() se **frena**: `max.block.ms`', '**60 s**, and then an exception¦**60 s**, y después una excepción'], { ts: 13.5, ls: 11 });
    s += panel('prod-shared', 'store', 397, 141, 185, 70, 'One for every thread¦Uno para todos los hilos', ['KafkaProducer: **shared**¦KafkaProducer: se **comparte**', 'KafkaConsumer: one thread¦KafkaConsumer: un solo hilo'], { ts: 13.5, ls: 11 });
    s += panel('prod-fast', 'write', 12, 218, 281, 68, 'More per second, a little later¦Más por segundo, un poco después', ['`linger.ms` ↑  `batch.size` ↑  `compression.type`', 'fuller batches, fewer requests¦batches más llenos, menos viajes'], { ts: 14, ls: 11.5 });
    s += panel('prod-compression', 'store', 301, 218, 281, 68, 'Compression¦Compresión', ['the **producer** compresses the batch¦el **productor** comprime el batch', 'the broker keeps it so; the consumer opens it¦el broker lo guarda así; el consumidor lo abre', '`zstd`: fewer bytes · `lz4`: less processor¦`zstd`: menos bytes · `lz4`: menos procesador'], { ts: 13.5, ls: 11, tight: 1 });
    s += panel('prod-idem-rules', 'coord', 12, 293, 185, 70, 'Idempotence asks for¦La idempotencia pide', ['`acks=all` · up to **5** in flight¦`acks=all` · hasta **5** en vuelo', 'with `acks=1` it goes off, silently¦con `acks=1` se apaga, sin avisar'], { ts: 13.5, ls: 10.6 });
    s += panel('prod-size', 'fail', 204.5, 293, 185, 70, 'Too large: two limits¦Muy grande: dos límites', ['topic: `max.message.bytes`¦tópico: `max.message.bytes`', 'producer: `max.request.size` **1 MB**¦productor: `max.request.size` **1 MB**'], { ts: 13.5, ls: 10 });
    s += panel('prod-unknown', 'out', 397, 293, 185, 70, 'It timed out: who knows¦Venció: no se sabe', ['it may be written, or not¦puede estar escrito, o no', 'look for its event ID¦buscá el ID del evento'], { ts: 13.5, ls: 11.5 });
    poster('The producer, inside¦Adentro del productor', 'what it does not say¦lo que no avisa', '#B23F00', '**send()** promises nothing. The **callback** tells you what happened.¦**send()** no promete nada. El **callback** te dice qué pasó.', s);
  }
  /* 12 ----------------------------------------------------------------- the poll loop */
  {
    let s = '';
    s += R(12, 66, 281, 92, L.read, { r: 8, s: C.read, sw: 2.4 }) + T(22, 83, 'One thread, one loop¦Un hilo, un bucle', 15, C.read, { w: 700 });
    s += B(22, 92, 76, 30, 'poll()', [], { fill: C.read, ts: 15 }) + A([[98, 107], [114, 107]], C.ink, 2.8) + B(114, 92, 76, 30, 'process', [], { fill: C.read, ts: 14 }) + A([[190, 107], [206, 107]], C.ink, 2.8) + B(206, 92, 76, 30, 'commit', [], { fill: C.coord, ts: 15 }) + A([[244, 122], [244, 134], [60, 134], [60, 123]], C.ink, 2.8);
    s += T(152, 150, 'two threads on one consumer: **error**¦dos hilos en un consumidor: **error**', 11.5, C.fail, { a: 'middle', max: 270 });
    mark('loop-thread', 12, 66, 281, 92, 'One thread, one loop¦Un hilo, un bucle');
    s += R(301, 66, 281, 92, L.coord, { r: 8, s: C.coord, sw: 2.4 }) + T(311, 83, 'Commit only what has no holes¦Commit solo hasta el hueco', 15, C.coord, { w: 700, max: 264 });
    [['12', 1], ['13', 1], ['14', 0], ['15', 1]].forEach(([k, d], i) => (s += cell(311 + i * 58, 92, 54, 24, k, d ? C.store : C.out, d ? C.white : C.ink, 15)));
    s += T(454, 131, '14 is still running¦el 14 sigue en curso', 11, C.ink, { a: 'middle', max: 120 }) + T(311, 149, 'commit **14**, not 16¦commit **14**, no 16', 14.5, C.coord, { w: 700 });
    mark('loop-safe', 301, 66, 281, 92, 'Which offset is safe to commit¦Hasta qué offset se puede confirmar');
    s += panel('loop-sync', 'coord', 12, 165, 185, 62, 'commitSync · commitAsync', ['sync: waits and retries¦sync: espera y reintenta', 'async: neither. Do not retry an old one¦async: no. No reintentes uno viejo'], { ts: 12.6, ls: 10 });
    s += panel('loop-assign', 'read', 204.5, 165, 185, 62, 'subscribe · assign', ['`subscribe`: group, rebalances¦`subscribe`: grupo, rebalances', '`assign` + `seek`: you choose¦`assign` + `seek`: elegís vos'], { ts: 13.5, ls: 11 });
    s += panel('loop-seek', 'read', 397, 165, 185, 62, 'seek(): only the reading¦seek(): solo la lectura', ['the next poll() reads there¦el próximo poll() lee ahí', 'the committed offset stays¦el committed offset no cambia'], { ts: 13, ls: 11 });
    s += panel('loop-pause', 'read', 12, 234, 185, 62, 'pause(partition)¦pause(partición)', ['stop fetching, stay in the group:¦no leer, y seguir en el grupo:', 'keep calling poll()¦seguí llamando a poll()'], { ts: 13.5, ls: 11 });
    s += panel('reb-static', 'store', 204.5, 234, 185, 62, 'group.instance.id', ['static member: back before 45 s¦miembro estático: vuelve en 45 s', 'and there is **no** rebalance¦y **no** hay rebalance'], { ts: 13.5, ls: 11 });
    s += panel('loop-reset', 'fail', 397, 234, 185, 62, 'Read it all again¦Leer todo de nuevo', ['1 stop the group¦1 detené el grupo', '2 `--reset-offsets --to-earliest`'], { ts: 13.5, ls: 10.2 });
    s += panel('reb-cooperative', 'coord', 12, 303, 281, 60, 'Rebalance: eager or cooperative¦Rebalance: eager o cooperative', ['eager (Range): **all** stop¦eager (Range): paran **todos**', 'CooperativeSticky: only what moves stops¦CooperativeSticky: para solo lo que cambia'], { ts: 13.5, ls: 11.4 });
    s += panel('reb-protocol', 'coord', 301, 303, 150, 60, 'group.protocol', ['`consumer`: the **broker**¦`consumer`: reparte', 'assigns, bit by bit¦el **broker**, de a poco'], { ts: 13, ls: 10.8 });
    s += panel('loop-handoff', 'out', 458, 303, 124, 60, 'Hand it over¦Al entregarla', ['stop → finish →¦parar → terminar →', 'commit → release¦commit → soltar'], { ts: 13, ls: 10.8 });
    poster('The poll loop¦El bucle de poll()', 'read, process, commit¦leer, procesar, confirmar', '#5A1E99', 'Commit the **next** offset, and only when everything before it is done.¦Confirmá el **próximo** offset, y solo si todo lo anterior terminó.', s);
  }
  /* 13 ----------------------------------------------------------------- outside Kafka */
  {
    let s = '';
    s += R(12, 66, 570, 74, L.store, { r: 8, s: C.store, sw: 2.4 }) + T(22, 84, 'Outbox: one transaction, in your database¦Outbox: una transacción, en tu base', 16, C.store, { w: 700 });
    s += R(22, 92, 200, 40, C.white, { s: C.coord, sw: 2, d: '6 3' }) + B(27, 97, 92, 30, 'orders', [], { fill: C.out, ink: C.ink, ts: 13.5 }) + B(125, 97, 92, 30, 'outbox', [], { fill: C.out, ink: C.ink, ts: 13.5 });
    s += A([[222, 112], [238, 112]], C.ink, 2.8) + B(238, 97, 80, 30, 'relay', [], { fill: C.write, ts: 14 }) + A([[318, 112], [334, 112]], C.ink, 2.8) + B(334, 97, 74, 30, 'topic¦tópico', [], { fill: C.store, ts: 14 });
    s += T(418, 108, 'both rows, or neither¦las dos filas, o ninguna', 12, C.ink, { w: 700, max: 158 }) + T(418, 125, 'two separate writes: one is lost¦dos escrituras sueltas: falta una', 10, C.fail, { max: 160 });
    mark('out-outbox', 12, 66, 570, 74, 'The outbox¦El outbox');
    s += panel('out-relay', 'fail', 12, 147, 185, 66, 'The relay crashes¦Se cae el relay', ['published, not marked as sent:¦publicó y no lo marcó:', 'it publishes **again**, same ID¦publica **otra vez**, mismo ID'], { ts: 14, ls: 11.5 });
    s += panel('out-cdc', 'write', 204.5, 147, 185, 66, 'CDC: Debezium', ['reads the **log** of the database:¦lee el **log** de la base:', 'one event per change¦un evento por cambio'], { ts: 14, ls: 11.5 });
    s += panel('out-ack', 'out', 397, 147, 185, 66, 'Kafka is done. The bank?¦Kafka terminó. ¿El banco?', ['committed is not paid:¦confirmado no es pagado:', 'measure the **effect**¦medí el **efecto**'], { ts: 13, ls: 11.5 });
    s += R(12, 220, 281, 74, L.read, { r: 8, s: C.read, sw: 2.4 }) + T(22, 238, 'Idempotent consumer¦Consumidor idempotente', 15.5, C.read, { w: 700 }) + R(22, 245, 178, 32, C.white, { s: C.coord, sw: 2, d: '6 3' }) + B(27, 249, 82, 24, 'event ID¦ID', [], { fill: C.read, ts: 13 }) + B(113, 249, 82, 24, 'effect¦efecto', [], { fill: C.out, ink: C.ink, ts: 13 }) + T(207, 260, 'saved¦se guardan', 11.5, C.ink, {}) + T(207, 273, '**together**¦**juntos**', 11.5, C.ink, {}) + T(22, 289, 'Is the ID there? Skip it¦¿El ID ya está? Se saltea', 11.5, C.ink, { max: 262 });
    mark('out-idempotent', 12, 220, 281, 74, 'The idempotent consumer¦El consumidor idempotente');
    s += panel('out-increment', 'read', 301, 220, 281, 74, 'What can be repeated¦Qué se puede repetir', ['stock **= 5**: twice is the same¦stock **= 5**: dos veces da igual', 'stock **+ 2**: twice is wrong. It needs the ID¦stock **+ 2**: dos veces está mal. Pide el ID'], { ts: 15.5, ls: 12 });
    s += panel('out-poison', 'fail', 12, 301, 185, 62, 'A poison record¦Un mensaje venenoso', ['poll() fails at the **same** offset¦poll() falla en el **mismo** offset', 'copy it aside and `seek` past it¦copialo aparte y saltealo con `seek`'], { ts: 13.5, ls: 10.4 });
    s += panel('out-dlt', 'out', 204.5, 301, 185, 62, 'Dead letter topic', ['someone has to own it and replay¦alguien lo tiene que atender', 'it breaks the order of the key¦rompe el orden de la clave'], { ts: 13.5, ls: 11 });
    s += panel('out-reconcile', 'coord', 397, 301, 185, 62, 'In doubt: the event ID¦Ante la duda: el ID', ['ask the destination if it has it¦preguntale al destino si lo tiene', 'before doing it again¦antes de repetir'], { ts: 13.5, ls: 11 });
    poster('Beyond Kafka¦Más allá de Kafka', 'databases, banks, emails¦bases, bancos, correos', '#9E0F2B', 'Outside Kafka, **repeats** are normal. The **event ID** makes them harmless.¦Fuera de Kafka, **repetir** es normal. El **ID del evento** lo vuelve inofensivo.', s);
  }
  /* 14 ----------------------------------------------------------------- Connect, running */
  {
    let s = '';
    s += R(12, 66, 342, 98, L.coord, { r: 8, s: C.coord, sw: 2.4 }) + T(22, 84, 'REST, port **8083**¦REST, puerto **8083**', 15.5, C.coord, { w: 700 });
    [['PUT /connectors/x/config', 'creates or changes¦crea o cambia'], ['GET /connectors/x/status', 'state and error¦estado y error'], ['POST …/tasks/0/restart', 'a FAILED task¦una tarea FAILED'], ['pause · stop', 'keeps · releases tasks¦conserva · suelta']].forEach(([a, b], i) => (s += T(22, 102 + i * 17, a, 11.6, C.ink, { m: 1, w: 700, max: 172 }) + T(346, 102 + i * 17, b, 11, C.ink, { a: 'end', max: 142 })));
    mark('conn-rest', 12, 66, 342, 98, 'The REST API of Connect¦La API REST de Connect');
    s += panel('conn-running', 'fail', 362, 66, 220, 98, 'RUNNING is not enough¦RUNNING no alcanza', ['the connector: RUNNING¦el connector: RUNNING', 'its task: **FAILED**¦su tarea: **FAILED**', 'look at the tasks and their trace¦mirá las tareas y su error'], { ts: 15, ls: 12 });
    s += R(12, 171, 281, 72, L.store, { r: 8, s: C.store, sw: 2.4 }) + T(22, 188, 'One cluster: same `group.id`, 3 topics¦Un clúster: mismo `group.id`, 3 tópicos', 12.6, C.store, { w: 700, max: 264 });
    ['config', 'offset', 'status'].forEach((n, i) => (s += B(22 + i * 88, 195, 84, 24, n, [], { fill: C.store, mono: 1, ts: 13 })));
    s += T(22, 235, '`config`: **1** partition, compacted¦`config`: **1** partición, compactado', 11.5, C.ink, { max: 262 });
    mark('conn-cluster', 12, 171, 281, 72, 'A distributed Connect cluster¦Un clúster distribuido de Connect');
    s += panel('conn-failover', 'coord', 301, 171, 281, 72, 'A Connect worker dies¦Se cae un Connect worker', ['the others take its connectors and tasks¦los otros toman sus connectors y tareas', '`plugin.path`: the plugin folder, on **all**¦`plugin.path`: la carpeta de plugins, en **todos**'], { ts: 14, ls: 11.6 });
    s += panel('conn-tasks', 'write', 12, 250, 185, 54, 'How many tasks¦Cuántas tareas', ['one per file, table, partition¦una por archivo, tabla, partición', 'up to `tasks.max`¦hasta `tasks.max`'], { ts: 13, ls: 10.6, tight: 1 });
    s += panel('conn-offsets', 'read', 204.5, 250, 185, 54, 'Whose offsets¦De quién es el offset', ['sink: `__consumer_offsets`', 'source: the `offset` topic¦source: el tópico `offset`'], { ts: 13, ls: 10.6, tight: 1 });
    s += panel('conn-eos', 'coord', 397, 250, 185, 54, 'Exactly once, source¦Exactly once, source', ['`exactly.once.source.support`', 'on **every** Connect worker¦en **cada** Connect worker'], { ts: 13, ls: 10.4, tight: 1 });
    s += panel('conn-dlq', 'fail', 12, 311, 185, 52, 'Why did it fail?¦¿Por qué falló?', ['DLQ with `context.headers.enable`¦DLQ con `context.headers.enable`'], { ts: 13.5, ls: 10 });
    s += panel('conn-smt', 'write', 204.5, 311, 185, 52, 'SMT with a predicate¦SMT con predicate', ['some records. `RegexRouter`: topic¦solo algunos. `RegexRouter`: tópico'], { ts: 13.5, ls: 10 });
    s += panel('conn-converter', 'store', 397, 311, 185, 52, 'The converter must match¦El converter tiene que ser', ['Avro stored: Avro converter¦el del dato: Avro con Avro', 'types from JSON: `schemas.enable`¦JSON con tipos: `schemas.enable`'], { ts: 12.4, ls: 10.2, tight: 1 });
    poster('Connect, running¦Connect en marcha', 'who does what, and what fails¦quién hace qué, y qué falla', '#F5B700', 'The **connector** says what. The **tasks** do it. Always look at the tasks.¦El **connector** dice qué. Las **tareas** lo hacen. Mirá siempre las tareas.', s);
  }
  /* 15 ----------------------------------------------------------------- Streams: joins and time */
  {
    let s = '';
    const row = [['join-window', 'KStream + KStream', 'needs a **window**¦pide una **ventana**', 'both sides trigger it¦lo disparan los dos', C.read, L.read], ['join-table', 'KStream + KTable', '**no** window¦**sin** ventana', 'only the stream triggers it¦lo dispara solo el stream', C.store, L.store], ['join-global', 'KStream + GlobalKTable', '**no** co-partitioning¦**sin** co-partitioning', 'a full copy on each instance¦una copia entera en cada una', C.coord, L.coord]];
    row.forEach(([id, a, b, c, k, l], i) => {
      const y = 66 + i * 40;
      s += R(12, y, 570, 35, l, { r: 6, s: k, sw: 2.2 }) + T(22, y + 23, a, 15, k, { w: 700, max: 190 }) + T(222, y + 23, b, 14, C.ink, { max: 150 }) + T(572, y + 23, c, 12.5, C.ink, { a: 'end', max: 196 });
      mark(id, 12, y, 570, 35, a + ' join¦Join de ' + a);
    });
    s += panel('join-late', 'fail', 12, 188, 281, 58, 'The table changed later¦La tabla cambió después', ['what was already joined does **not** change¦lo que ya se unió **no** cambia'], { ts: 14.5, ls: 12 });
    s += panel('join-copart', 'store', 301, 188, 281, 58, 'Co-partitioning', ['same key, same number of partitions¦misma clave, misma cantidad de particiones'], { ts: 14.5, ls: 12 });
    // the window and its grace
    s += R(12, 253, 370, 110, C.white, { r: 8, s: '#05606C', sw: 2.4 }) + T(22, 270, 'Window of 10 s, grace of 5 s¦Ventana de 10 s, grace de 5 s', 14.5, '#05606C', { w: 700 });
    s += B(24, 278, 210, 24, 'window: 0 to 10¦ventana: 0 a 10', [], { fill: '#077D8C', ts: 12.5, r: 3 }) + B(236, 278, 68, 24, 'grace', [], { fill: C.out, ink: C.ink, ts: 12.5, r: 3 }) + B(306, 278, 66, 24, 'closed¦cerrada', [], { fill: C.fail, ts: 12, r: 3 });
    s += T(24, 314, '0', 11, C.ink) + T(234, 314, '10', 11, C.ink, { a: 'middle' }) + T(305, 314, '15', 11, C.ink, { a: 'middle' }) + T(372, 314, 'stream time', 10.5, C.ink, { a: 'end' });
    s += T(22, 334, 'at **12** arrives one of second 4: it **counts**¦en el **12** llega uno del segundo 4: **cuenta**', 12, C.store, { max: 354 }) + T(22, 352, 'at **16** arrives another one: **dropped**¦en el **16** llega otro igual: se **descarta**', 12, C.fail, { max: 354 });
    mark('time-grace', 12, 253, 370, 110, 'The grace period¦El grace period');
    s += panel('time-stream', 'ink', 390, 253, 192, 62, 'Stream time', ['only **records** move it. The clock¦lo mueven los **mensajes**. El reloj', 'on the wall does not¦de la pared no'], { ts: 14, ls: 11 });
    s += panel('time-suppress', 'store', 390, 321, 192, 42, 'One final result¦Un solo resultado', ['`suppress(untilWindowCloses)`'], { ts: 12.6, ls: 10.2, tight: 1 });
    mark('time-record', 12, 370, 570, 26, 'The time inside the record¦La hora adentro del mensaje');
    poster('Joins and time¦Joins y tiempo', 'Kafka Streams', '#05606C', 'The time is the one **inside the record**, not the one on the wall.¦La hora es la que está **en el mensaje**, no la de la pared.', s);
  }
  /* 16 ----------------------------------------------------------------- Streams, running */
  {
    let s = '';
    s += T(12, 81, 'Start it, in order¦Para arrancar, en orden', 15, C.ink, { w: 700 });
    ['StreamsBuilder', 'DSL', 'build() → Topology', 'KafkaStreams', 'start()'].forEach((n, i) => {
      const w = [124, 56, 160, 118, 72][i], x = [12, 146, 212, 382, 510][i];
      s += B(x, 88, w, 28, n, [], { fill: C.read, ts: 13 });
      if (i < 4) s += A([[x + w, 102], [x + w + 10, 102]], C.ink, 2.4);
    });
    mark('st-start', 12, 66, 570, 52, 'The order to start an application¦El orden para arrancar una aplicación');
    s += panel('st-keys', 'read', 12, 125, 281, 68, 'Who touches the key¦Quién toca la clave', ['`mapValues`, `filter`: the key stays¦`mapValues`, `filter`: la clave queda', '`map`, `selectKey`, `groupBy`: it can change¦`map`, `selectKey`, `groupBy`: puede cambiar', 'a new key, to group or join: **repartition**¦clave nueva, para agrupar o unir: **repartition**'], { ts: 14, ls: 11.4, tight: 1 });
    s += panel('st-agg', 'store', 301, 125, 137, 68, 'Adding up¦Acumular', ['`count`: a number¦`count`: un número', '`reduce`: same type¦`reduce`: mismo tipo', '`aggregate`: any¦`aggregate`: otro'], { ts: 14, ls: 11, tight: 1 });
    s += panel('st-split', 'write', 445, 125, 137, 68, '`split()`', ['one stream into¦un stream en', 'several, one for¦varios, uno por', 'each `branch()`¦cada `branch()`'], { ts: 14, ls: 11, tight: 1 });
    s += R(12, 200, 281, 92, L.coord, { r: 8, s: C.coord, sw: 2.4 }) + T(22, 218, '3 partitions = 3 tasks¦3 particiones = 3 tareas', 15, C.coord, { w: 700 });
    for (let i = 0; i < 4; i++) s += R(22 + i * 67, 226, 62, 40, i < 3 ? C.white : L.fail, { r: 4, s: i < 3 ? C.coord : C.fail, sw: 1.8 }) + (i < 3 ? cell(29 + i * 67, 234, 48, 24, 'P' + i, C.coord, C.white, 14) : T(253.5 - 0.5, 251, 'idle¦nada', 13, C.fail, { a: 'middle', w: 700 }));
    s += T(22, 284, '4 instances: one has nothing to do¦4 instancias: una no tiene qué hacer', 11.8, C.ink, { max: 262 });
    mark('st-tasks', 12, 200, 281, 92, 'Partitions, tasks and instances¦Particiones, tareas e instancias');
    s += panel('st-standby', 'out', 301, 200, 137, 92, 'Standby¦Standby', ['a warm copy of¦una copia lista', 'the store: quick¦del store: volver', 'to take over¦es rápido'], { ts: 14, ls: 11.6 });
    s += panel('st-cache', 'store', 445, 200, 137, 92, 'Cache¦Caché', ['5 updates of one¦5 cambios de una', 'key: one goes¦clave: sale', 'out, the last¦uno, el último'], { ts: 14, ls: 11.6 });
    s += panel('st-badrecord', 'fail', 12, 299, 185, 64, 'It cannot be read¦No se puede leer', ['LogAndContinue: it skips it¦LogAndContinue: lo saltea', '`dropped-records-total`'], { ts: 13.5, ls: 11 });
    s += panel('st-thread', 'fail', 204.5, 299, 185, 64, 'A thread dies¦Se muere un hilo', ['REPLACE_THREAD', 'or SHUTDOWN: client, application¦o SHUTDOWN: cliente, aplicación'], { ts: 13.5, ls: 10.8 });
    s += panel('st-appid', 'ink', 397, 299, 104, 64, 'application.id', ['changed: it is¦si cambia:', 'a new app¦otra aplicación'], { ts: 12.4, ls: 10.8 });
    s += panel('st-iq', 'coord', 508, 299, 74, 64, 'Queries¦Consultas', ['read the¦leer el', 'store¦store'], { ts: 12, ls: 11 });
    poster('Streams, running¦Streams en marcha', 'tasks, threads and errors¦tareas, hilos y errores', '#0B4F6C', 'The **partitions** say how many tasks there are, and no instance adds one.¦Las **particiones** dicen cuántas tareas hay, y ninguna instancia suma otra.', s);
  }
  /* 17 ----------------------------------------------------------------- testing */
  {
    let s = '';
    const tool = [['test-producer', 'MockProducer', ['`history()`: what it sent¦`history()`: qué mandó', '`transactionCommitted()`', 'your code asks for `Producer`¦tu código pide `Producer`'], 'write'], ['test-consumer', 'MockConsumer', ['1 assign the partitions¦1 asigná las particiones', '2 set the beginning offsets¦2 fijá los offsets iniciales', '3 `addRecord()`, and poll()¦3 `addRecord()`, y poll()'], 'read']];
    tool.forEach(([id, n, l, k], i) => (s += panel(id, k, 12 + i * 192.5, 66, 185, 88, n, l, { ts: 16, ls: 11.2 })));
    s += panel('test-broker', 'fail', 397, 66, 185, 88, 'Testcontainers', ['a **real** broker, for:¦un broker **de verdad**, para:', 'rebalances, transactions,¦rebalances, transacciones,', 'permissions, failures¦permisos, fallas'], { ts: 16, ls: 11.2 });
    s += R(12, 161, 570, 72, L.coord, { r: 8, s: C.coord, sw: 2.4 }) + T(22, 180, 'TopologyTestDriver', 17, C.coord, { w: 700 }) + T(572, 179, '`kafka-streams-test-utils` · **no** broker¦`kafka-streams-test-utils` · **sin** broker', 12, C.ink, { a: 'end', max: 330 });
    s += B(22, 188, 106, 26, 'pipeInput()', [], { fill: C.write, ts: 13 }) + A([[128, 201], [142, 201]], C.ink, 2.6) + B(142, 188, 100, 26, 'topology¦topología', [], { fill: C.coord, ts: 13 }) + A([[242, 201], [256, 201]], C.ink, 2.6) + B(256, 188, 126, 26, 'readKeyValue()', [], { fill: C.store, ts: 13 }) + T(392, 205, 'the output is there **at once**¦la salida está **en el acto**', 12.5, C.ink, { max: 182 });
    s += T(22, 227, '`advanceWallClockTime()` for the clock · `close()` at the end¦`advanceWallClockTime()` para el reloj · `close()` al final', 11.4, C.ink, { max: 548 });
    s += T(572, 227, '`MockProcessorContext`: one processor¦`MockProcessorContext`: un procesador', 11, C.ink, { a: 'end', max: 230 });
    mark('test-context', 352, 215, 226, 17, 'MockProcessorContext');
    mark('test-driver', 12, 161, 570, 72, 'TopologyTestDriver');
    s += panel('test-time', 'ink', 12, 240, 185, 58, 'You choose the time¦La hora la elegís vos', ['one just inside, one just outside¦una justo adentro, otra justo afuera'], { ts: 13.5, ls: 10.2 });
    s += panel('test-crash', 'fail', 204.5, 240, 185, 58, 'Crash it in the middle¦Cortalo en el medio', ['restart: the effect, **once**?¦reiniciá: ¿el efecto, **una** vez?'], { ts: 13.5, ls: 11 });
    s += panel('test-schema', 'store', 397, 240, 185, 58, 'Old bytes, new reader¦Bytes viejos, lector nuevo', ['the test that a replay needs¦la prueba que pide un replay'], { ts: 13, ls: 11 });
    s += panel('test-keys', 'read', 12, 305, 185, 58, 'Two keys, two totals¦Dos claves, dos totales', ['and with the real deserializers¦y con los deserializers reales'], { ts: 13.5, ls: 11 });
    s += panel('test-registry', 'store', 204.5, 305, 185, 58, 'Schemas, in the build¦Schemas, en el build', ['`mock://` · check compatibility¦`mock://` · probá la compatibilidad'], { ts: 13.5, ls: 10.4 });
    s += panel('test-limits', 'out', 397, 305, 185, 58, 'What it does not prove¦Lo que no prueba', ['a mock: permissions. 1 broker: failover¦un mock: permisos. 1 broker: failover'], { ts: 13.5, ls: 9.9 });
    mark('test-rule', 12, 370, 570, 26, 'A mock or a real broker¦Un mock o un broker de verdad');
    poster('Testing¦Las pruebas', 'what each tool can show¦qué puede mostrar cada una', '#3E4C63', 'A **mock** for your logic. A **real broker** for what Kafka does.¦Un **mock** para tu lógica. Un **broker de verdad** para lo que hace Kafka.', s);
  }
  /* 18 ----------------------------------------------------------------- metrics */
  {
    let s = '';
    s += R(12, 66, 281, 104, L.store, { r: 8, s: C.store, sw: 2.4 }) + T(22, 84, 'In a healthy cluster¦En un clúster sano', 15.5, C.store, { w: 700 });
    [['UnderReplicatedPartitions', '0', 'a late copy¦copia atrasada'], ['UnderMinIsrPartitionCount', '0', 'writes fail¦no se escribe'], ['OfflinePartitionsCount', '0', 'no leader¦sin líder'], ['ActiveControllerCount', '1', 'one in all¦uno en total']].forEach(([a, b, c], i) => { s += T(22, 104 + i * 18, a, 12.4, C.ink, { max: 160 }) + T(262, 104 + i * 18, c, 10.6, C.ink, { a: 'end', max: 78 }) + T(280, 104 + i * 18, b, 17, i === 3 ? C.coord : C.store, { a: 'end', w: 700 }); });
    mark('met-broker', 12, 66, 281, 104, 'The metrics of the brokers¦Las métricas de los brokers');
    ['urp', 'minisr', 'offline', 'controller'].forEach((k, i) => mark('met-' + k, 16, 91 + i * 18, 272, 17, ['UnderReplicatedPartitions', 'UnderMinIsrPartitionCount', 'OfflinePartitionsCount', 'ActiveControllerCount'][i]));
    s += R(301, 66, 281, 104, L.write, { r: 8, s: C.write, sw: 2.4 }) + T(311, 84, 'In the producer¦En el productor', 15.5, C.write, { w: 700 });
    [['`record-error-rate`', 'sends that fail¦envíos que fallan'], ['`record-retry-rate`', 'hiccups: more latency¦tropiezos: más latencia'], ['`buffer-available-bytes`', 'near 0: brokers slow¦en 0: broker lento'], ['same load, to compare¦la misma carga, para comparar', '']].forEach(([a, b], i) => (s += T(311, 104 + i * 18, a, 11.6, C.ink, { max: 262 }) + T(574, 104 + i * 18, b, 11, C.ink, { a: 'end', max: 124 })));
    mark('met-producer', 301, 66, 281, 104, 'The metrics of the producer¦Las métricas del productor');
    s += T(12, 189, 'The lag grows. Where?¦Crece el lag. ¿Dónde?', 16, C.ink, { w: 700 });
    s += panel('met-hot', 'fail', 12, 196, 185, 58, 'In one partition¦En una partición', ['a **key** with too much work¦una **clave** con demasiado trabajo'], { ts: 14, ls: 10.8 });
    s += panel('met-slow', 'fail', 204.5, 196, 185, 58, 'In all of them¦En todas', ['what is slow outside? A database¦¿qué es lento afuera? La base'], { ts: 14, ls: 10.8 });
    s += panel('met-rebalance', 'fail', 397, 196, 185, 58, 'Rebalances, all the time¦Rebalances a cada rato', ['poll() comes too late:¦poll() llega tarde:', '`max.poll.interval.ms`'], { ts: 13.2, ls: 10.8 });
    s += panel('met-lag', 'read', 12, 261, 185, 50, 'Lag: what is not committed¦Lag: lo no confirmado', ['`records-lag-max`: what is not read¦`records-lag-max`: lo no leído'], { ts: 12.4, ls: 10, tight: 1 });
    s += panel('met-age', 'out', 204.5, 261, 185, 50, 'Lag is not age¦Lag no es demora', ['how old is the oldest one?¦¿de cuándo es el más viejo?'], { ts: 13.5, ls: 11, tight: 1 });
    s += panel('met-alert', 'store', 397, 261, 185, 50, 'What to alert on¦Sobre qué alertar', ['do the orders arrive in time?¦¿llegan a tiempo los pedidos?'], { ts: 13.5, ls: 11, tight: 1 });
    s += panel('met-jmx', 'coord', 12, 317, 185, 46, 'JMX', ['`-rate` and `-total`. Streams: `debug`¦`-rate` y `-total`. Streams: `debug`'], { ts: 13, ls: 10, tight: 1 });
    s += panel('met-trace', 'write', 204.5, 317, 185, 46, 'Follow the event ID¦Seguí el ID del evento', ['with the time at each step¦con la hora de cada paso'], { ts: 13, ls: 10.8, tight: 1 });
    s += panel('met-recovered', 'store', 397, 317, 185, 46, 'Recovered?¦¿Se recuperó?', ['the event that failed **arrived**¦el evento que falló **llegó**'], { ts: 13, ls: 10.8, tight: 1 });
    poster('Metrics¦Las métricas', 'what to look at first¦qué se mira primero', '#7A6200', 'First **what the user feels**. Then the partition, the key and what is slow.¦Primero **lo que siente el usuario**. Después la partición, la clave y lo lento.', s);
  }
  /* 19 ----------------------------------------------------------------- security and administration */
  {
    let s = '';
    const lay = [['sec-tls', 'TLS', 'nobody reads it on the way¦nadie lo lee en el camino', 'coord'], ['sec-sasl', 'SASL', 'who are you?¦¿quién sos?', 'write'], ['sec-acl', 'ACL', 'are you allowed to?¦¿tenés permiso?', 'store']];
    lay.forEach(([id, n, d, k], i) => {
      const x = 12 + i * 192.5;
      s += B(x, 66, 185, 52, n, [d], { fill: C[k], ts: 21, ls: 12 }) + (i < 2 ? A([[x + 185, 92], [x + 192.5, 92]], C.ink, 2) : '');
      mark(id, x, 66, 185, 52, ['Encryption: TLS¦El cifrado: TLS', 'Authentication: SASL¦La autenticación: SASL', 'Authorization: ACL¦La autorización: ACL'][i]);
    });
    s += panel('sec-plain', 'fail', 12, 125, 281, 54, 'SASL/PLAIN with no TLS¦SASL/PLAIN sin TLS', ['the password travels **in the clear**¦la contraseña viaja **a la vista**'], { ts: 14, ls: 12 });
    s += panel('sec-read-write', 'fail', 301, 125, 281, 54, 'READ is not WRITE¦READ no es WRITE', ['`TopicAuthorizationException`: look at its ACLs¦`TopicAuthorizationException`: mirá sus ACL', 'to consume: READ on the topic **and on the group**¦para leer: READ en el tópico **y en el grupo**'], { ts: 13.5, ls: 10.8, tight: 1 });
    s += R(12, 186, 570, 60, L.coord, { r: 8, s: C.coord, sw: 2.4 }) + T(22, 203, 'Finding the brokers¦Encontrar a los brokers', 14.5, C.coord, { w: 700 });
    s += B(22, 211, 150, 27, 'bootstrap.servers', [], { fill: C.coord, ts: 12.6 }) + A([[172, 224], [186, 224]], C.ink, 2.6) + B(186, 211, 92, 27, 'metadata', [], { fill: C.coord, ts: 13 }) + A([[278, 224], [292, 224]], C.ink, 2.6) + B(292, 211, 160, 27, 'advertised.listeners', [], { fill: C.store, ts: 12.4 }) + T(460, 221, 'you must be able¦tenés que poder', 11, C.ink, { max: 116 }) + T(460, 235, 'to reach **this** one¦llegar a **esta**', 11, C.ink, { max: 116 });
    s += T(572, 203, '`client.id`: its name in logs, metrics and quotas¦`client.id`: su nombre en logs, métricas y cuotas', 10.8, C.ink, { a: 'end', max: 330 });
    mark('net-client-id', 290, 191, 288, 17, 'client.id');
    mark('net-listeners', 12, 186, 570, 60, 'From the bootstrap to the leader¦Del bootstrap al líder');
    s += R(12, 253, 281, 110, C.white, { r: 8, s: C.ink, sw: 2.2 }) + T(22, 270, 'In the terminal¦En la terminal', 14.5, C.ink, { w: 700 });
    [['kafka-topics', 'create, grow¦crear, agrandar'], ['kafka-configs', 'settings¦opciones'], ['kafka-consumer-groups', 'lag, reset¦lag, reset'], ['kafka-acls', 'permissions¦permisos'], ['kafka-console-consumer', 'only what is new¦solo lo nuevo']].forEach(([a, b], i) => (s += T(22, 288 + i * 16.5, a, 11.8, C.ink, { m: 1, w: 700 }) + T(284, 288 + i * 16.5, b, 11, C.ink, { a: 'end' })));
    mark('adm-tools', 12, 253, 281, 110, 'The scripts of Kafka¦Los scripts de Kafka');
    mark('adm-groups', 16, 310, 273, 16, 'kafka-consumer-groups.sh');
    mark('adm-console', 16, 343, 273, 16, 'kafka-console-consumer.sh');
    s += panel('adm-partitions', 'store', 301, 253, 137, 52, 'Partitions: only +¦Particiones: solo +', ['`createPartitions()`', 'old records stay¦los viejos no se van'], { ts: 12.6, ls: 10.6, tight: 1 });
    s += panel('adm-futures', 'coord', 445, 253, 137, 52, 'createTopics()', ['one Future per topic¦un Future por tópico'], { ts: 12.8, ls: 11, tight: 1 });
    s += panel('adm-readonly', 'out', 301, 311, 137, 52, 'Read-only console¦Consola de solo leer', ['it is not a permission¦no es un permiso'], { ts: 12, ls: 10.8, tight: 1 });
    s += panel('adm-disk', 'store', 445, 311, 137, 52, 'A stopped broker¦Un broker detenido', ['its disk keeps the log¦su disco guarda el log'], { ts: 12.4, ls: 10.4, tight: 1 });
    poster('Getting in¦Entrar y administrar', 'security and administration¦seguridad y herramientas', '#123C91', '**TLS** hides it. **SASL** says who you are. **ACL** says what you may do.¦**TLS** lo oculta. **SASL** dice quién sos. **ACL** dice qué podés hacer.', s);
  }
  /* 20 ----------------------------------------------------------------- the defaults */
  {
    let s = '';
    const M = (k) => '`' + k + '`';
    const groups = [
      ['Producer¦Productor', 'write', [['acks', 'all'], ['enable.idempotence', 'true'], ['retries', '2147483647'], ['delivery.timeout.ms', '2 min'], ['linger.ms', '5 ms'], ['batch.size', '16 KB'], ['max.in.flight.req…', '5', 'max.in.flight.requests.per.connection'], ['compression.type', 'none', 'compression.type (productor)'], ['buffer.memory', '32 MB'], ['max.block.ms', '1 min'], ['max.request.size', '1 MB'], ['transaction.timeout.ms', '1 min']]],
      ['Consumer¦Consumidor', 'read', [['auto.offset.reset', 'latest'], ['enable.auto.commit', 'true'], ['auto.commit.interval.ms', '5 s'], ['max.poll.records', '500'], ['max.poll.interval.ms', '5 min'], ['session.timeout.ms', '45 s'], ['heartbeat.interval.ms', '3 s'], ['fetch.min.bytes', '1'], ['fetch.max.wait.ms', '500 ms'], ['isolation.level', 'uncommitted'], ['group.protocol', 'classic'], ['assignors', 'Range, Coop.', 'partition.assignment.strategy']]],
      ['Topic¦Tópico', 'store', [['cleanup.policy', 'delete'], ['retention.ms', '7 days¦7 días'], ['segment.bytes', '1 GiB'], ['min.insync.replicas', '1'], ['max.message.bytes', '1 MB'], ['delete.retention.ms', '1 day¦1 día'], ['unclean.leader…', 'false', 'unclean.leader.election.enable'], ['message.timestamp…', 'CreateTime', 'message.timestamp.type'], ['compression.type', 'producer', 'compression.type (tópico)']]],
      ['Broker', 'coord', [['num.partitions', '1'], ['default.replication…', '1', 'default.replication.factor'], ['auto.create.topics…', 'true', 'auto.create.topics.enable'], ['offsets.topic.repl…', '3', 'offsets.topic.replication.factor'], ['offsets.retention…', '7 days¦7 días', 'offsets.retention.minutes'], ['transaction…min.isr', '2', 'transaction.state.log.min.isr']]],
      ['Streams', 'out', [['processing.guar…', 'at_least_once', 'processing.guarantee'], ['commit.interval.ms', '30 s'], ['num.stream.threads', '1'], ['num.standby.replicas', '0'], ['statestore.cache…', '10 MB', 'statestore.cache.max.bytes'], ['metrics.recording…', 'info', 'metrics.recording.level']]],
      ['Connect', 'fail', [['errors.tolerance', 'none'], ['REST', '8083', 'Puerto de la API REST de Connect']]],
    ];
    const at = [[12, 66, 187], [203.5, 66, 187], [395, 66, 187], [12, 268, 187], [203.5, 268, 187], [395, 268, 187]];
    groups.forEach(([n, k, rows], g) => {
      const [x, y, w] = at[g], st = g < 2 ? 14.6 : g === 2 ? 19 : g < 5 ? 12.4 : 17, h = g < 3 ? 196 : 96;
      s += R(x, y, w, h, L[k], { r: 8, s: C[k], sw: 2.2 }) + R(x, y, w, 17, C[k], { r: 6 }) + T(x + w / 2, y + 13, n, 12.5, k === 'out' ? C.ink : C.white, { a: 'middle', w: 700 });
      rows.forEach(([a, b, key], i) => {
        const yy = y + 17 + st * (i + 0.8) + (g < 3 ? 2 : 1);
        s += T(x + 6, yy, M(a), 10, C.ink, { max: 126 }) + T(x + w - 6, yy, b, g === 2 ? 13 : 11.5, k === 'out' ? C.ink : C[k], { a: 'end', w: 700, max: 78 });
        mark('def:' + (key || a), x + 2, yy - st * 0.72, w - 4, st - 0.6, `The default of ${a}¦El valor por defecto de ${a}`);
      });
    });
    s += T(488, 338, 'the first error¦al primer error,', 12, C.ink, { a: 'middle', max: 176 }) + T(488, 354, 'stops the task¦la tarea se detiene', 12, C.ink, { a: 'middle', max: 176 });
    poster('The defaults¦Valores por defecto', 'the numbers to know¦los números para saber', C.ink, 'Three to remember: **acks=all**, **latest** and **min.insync.replicas=1**.¦Tres para recordar: **acks=all**, **latest** y **min.insync.replicas=1**.', s);
  }
  /* 21 ----------------------------------------------------------------- the broker, up close */
  poster('The broker, up close¦El broker, de cerca', 'safe, fast, and measured¦seguro, rápido y medido', '#0A6B40', 'A **replica** that falls behind leaves the ISR. A **topic** can have rules of its own.¦Una **réplica** atrasada sale del ISR. Un **tópico** puede tener sus propias reglas.', grid([
    ['brk-min-rf', 'fail', 'Min ISR 3, of 3¦Min ISR 3, de 3', ['one broker down:¦se cae un broker:', '**nobody** can write¦**nadie** puede escribir']],
    ['brk-lag-time', 'coord', 'Out of the ISR¦Afuera del ISR', ['30 s without catching up:¦30 s sin ponerse al día:', '`replica.lag.time.max.ms`']],
    ['brk-unclean', 'fail', 'Unclean election, on¦Unclean election activada', ['it comes back sooner,¦vuelve antes,', 'and it can **lose** records¦y puede **perder** mensajes']],
    ['brk-preferred', 'store', 'Preferred leader', ['the **first** of the replica list¦la **primera** de la lista', 'the lead goes back to it¦el liderazgo vuelve a ella']],
    ['brk-rack', 'coord', '`broker.rack`', ['each copy in another zone:¦cada copia en otra zona:', 'one zone can fail¦puede caer una zona']],
    ['brk-new', 'store', 'A new broker is empty¦Un broker nuevo está vacío', ['until you move partitions:¦hasta que le muevas algo:', '`kafka-reassign-partitions`']],
    ['brk-index', 'store', 'Find offset 5170¦Buscar el offset 5170', ['the name of the file: 5000¦el nombre del archivo: 5000', 'its index says how far in¦su índice dice a qué altura']],
    ['brk-dirty', 'store', 'When does it compact?¦¿Cuándo compacta?', ['when half of it is dirty:¦con la mitad sucia:', '`min.cleanable.dirty.ratio`']],
    ['brk-tiered', 'out', 'Tiered storage', ['old segments: object storage¦segments viejos: object storage', 'on disk: `local.retention.ms`¦en disco: `local.retention.ms`']],
    ['brk-override', 'ink', 'The topic wins¦Gana el tópico', ['broker 7 days, topic 30:¦broker 7 días, tópico 30:', 'that topic keeps **30**¦ese tópico guarda **30**']],
    ['brk-append-time', 'ink', 'LogAppendTime', ['the broker puts its own time¦el broker pone su hora', 'over the one you sent¦encima de la que mandaste']],
    ['brk-quota', 'fail', 'Quota', ['too fast? It makes you wait¦¿muy rápido? Te hace esperar', 'throttle time, and no error¦throttle time, y ningún error']],
    ['met-queue', 'write', 'Waiting, or travelling?¦¿Espera, o viaja?', ['`record-queue-time`: in here¦`record-queue-time`: acá', '`request-latency`: out there¦`request-latency`: allá']],
    ['met-perf', 'coord', 'Measure your cluster¦Medí tu clúster', ['`kafka-producer-perf-test`', 'before you choose a number¦antes de elegir un número']],
    ['met-cli', 'ink', '`kafka-topics --describe`', ['`--under-replicated-partitions`', '`--unavailable-partitions`']],
  ]));
  /* 22 ----------------------------------------------------------------- the clients, up close */
  poster('Clients, up close¦Los clientes, de cerca', 'to write, to read, to leave¦escribir, leer y salir', '#4A2A8C', 'Leave with **close()**: the producer sends what is left, the consumer leaves.¦Salí con **close()**: el productor manda lo que falta, el consumidor deja su lugar.', grid([
    ['cli-partition', 'write', 'You name the partition¦Vos decís la partición', ['the key no longer decides¦la clave ya no decide']],
    ['cli-close', 'write', 'Before the program ends¦Antes de que termine', ['`close()`, or `flush()`¦`close()`, o `flush()`', 'or the last ones are lost¦o se pierden los últimos']],
    ['cli-interceptor', 'write', 'ProducerInterceptor', ['a header on every record,¦un header en cada mensaje,', 'and the same code¦y el mismo código']],
    ['cli-order', 'coord', 'Without idempotence¦Sin idempotencia', ['retries and order need¦reintentos y orden piden', '**1** request in flight¦**1** pedido en vuelo']],
    ['cli-fine-key', 'store', 'The finest key¦La clave más fina', ['order within a trip: trip ID¦orden por viaje: ID del viaje', 'not the ID of the company¦no el de la empresa']],
    ['cli-heartbeat', 'read', 'A third, at most¦Un tercio, como mucho', ['heartbeat 3 s, session 45 s:¦heartbeat 3 s, session 45 s:', 'one can be missed¦se puede perder alguno']],
    ['cli-bye', 'read', 'How it leaves the group¦Cómo sale del grupo', ['`close()`: rebalance **now**¦`close()`: rebalance **ya**', 'killed: up to **45 s** later¦de golpe: hasta **45 s**']],
    ['cli-fetch-min', 'read', '`fetch.min.bytes`', ['more: fewer, fuller fetches¦más: menos viajes, más llenos', 'and up to 500 ms of wait¦y hasta 500 ms de espera']],
    ['cli-big-batch', 'read', 'A batch over the limit¦Un batch pasado del límite', ['`max.partition.fetch.bytes`', 'the first one comes **anyway**¦el primero llega **igual**']],
    ['cli-revoked', 'coord', 'onPartitionsRevoked', ['the last moment to commit¦el último momento para el', 'what is done¦commit de lo hecho']],
    ['cli-wakeup', 'read', '`wakeup()`', ['the only call that another¦lo único que otro hilo', 'thread may make¦puede llamar']],
    ['cli-time', 'read', 'Since 09:00¦Desde las 09:00', ['`offsetsForTimes` + `seek`', 'or `--to-datetime`, stopped¦o `--to-datetime`, detenido']],
    ['cli-position', 'read', 'position · committed', ['position: the next `poll()`¦position: el próximo `poll()`', 'committed: the next start¦committed: el próximo inicio']],
    ['cli-rack', 'out', '`client.rack`', ['read from the copy nearby,¦leer de la copia cercana,', 'if the broker allows it¦si el broker lo permite']],
    ['met-between', 'fail', '`time-between-poll-max`', ['close to 5 min: soon it will¦cerca de 5 min: pronto lo', 'be out of the group¦sacan del grupo']],
  ]));
  /* 23 ----------------------------------------------------------------- Connect and contracts, up close */
  poster('Connect, contracts¦Connect y contratos', 'up close¦de cerca', '#8A4B00', 'The **name** of a sink is its place in the topic. Another name starts again.¦El **nombre** de un sink es su lugar en el tópico. Con otro, empieza de nuevo.', grid([
    ['cx-regex', 'read', '`topics.regex`', ['every topic that matches,¦todo tópico que coincide,', 'the future ones too¦también los futuros']],
    ['cx-override', 'coord', '`consumer.override.`', ['a setting for **one** sink,¦una opción para **un** sink,', 'and not for the others¦y no para los demás']],
    ['cx-retry', 'fail', '`errors.retry.timeout`', ['**0** by default: no retry¦**0** por defecto: no reintenta', 'to convert, to transform¦al convertir, al transformar']],
    ['cx-secrets', 'ink', 'No password inside¦Sin la contraseña adentro', ['config: `${file:db.txt:pass}`', 'each Connect worker reads it¦la lee cada Connect worker']],
    ['cx-validate', 'store', 'Try it before¦Probala antes', ['`PUT …/config/validate`', 'it creates nothing¦no crea nada']],
    ['cx-rename', 'fail', 'The sink has another name¦El sink cambió de nombre', ['another group: `connect-<name>`¦otro grupo: `connect-<nombre>`', 'it reads from the start¦lee desde el principio']],
    ['cx-reset', 'read', 'To read it all again¦Para leer todo otra vez', ['`stop` → DELETE `/offsets`', '→ `resume`']],
    ['cx-polling', 'write', 'Polling by a growing ID¦Consultar por ID creciente', ['it sees only new rows¦ve solo filas nuevas', 'updates and deletes: CDC¦cambios y bajas: CDC']],
    ['cx-forward', 'coord', 'Any Connect worker¦Cualquier Connect worker', ['takes your request, and¦recibe tu pedido, y', 'passes it to the leader¦se lo pasa al líder']],
    ['cx-header', 'store', '`header.converter`', ['the headers have their own¦los headers tienen el suyo,', 'one, apart from the value¦aparte del valor']],
    ['sch-storage', 'store', 'Where a schema is¦Dónde está un schema', ['in Kafka: `_schemas`¦en Kafka: `_schemas`', 'and in the memory of the client¦y en la memoria del cliente']],
    ['sch-subject', 'coord', 'A rule for one subject¦Una regla para un subject', ['it wins over the global one¦le gana a la general']],
    ['sch-register', 'fail', '`auto.register.schemas`', ['`false`: a new schema comes¦`false`: un schema nuevo entra', 'in by review¦por revisión']],
    ['txn-id', 'coord', '`transactional.id`', ['**one** for each instance¦**uno** para cada instancia', 'the same after a restart¦el mismo al reiniciar']],
    ['txn-abort', 'fail', 'Something failed inside¦Algo falló adentro', ['`abortTransaction()`, and then¦`abortTransaction()`, y después', 'read again from the last commit¦releer desde el último commit']],
  ]));
  /* 24 ----------------------------------------------------------------- Streams and tests, up close */
  poster('Streams and tests¦Streams y pruebas', 'up close¦de cerca', '#0E5C73', 'Give a **name** to each store, and to each repartition: they are topics.¦Ponele **nombre** a cada store y a cada repartition: son tópicos.', grid([
    ['hop-count', 'read', 'In how many windows?¦¿En cuántas ventanas?', ['size ÷ advance: 30 ÷ 10¦tamaño ÷ avance: 30 ÷ 10', 'each record is in **3**¦cada mensaje está en **3**']],
    ['st-most', 'coord', 'Two topics: 8 and 3¦Dos tópicos: 8 y 3', ['tasks: the larger number, **8**¦tareas: el número mayor, **8**']],
    ['st-foreign', 'store', 'Foreign-key join', ['KTable + KTable, by a field¦KTable + KTable, por un campo', 'no co-partitioning¦sin co-partitioning']],
    ['st-extractor', 'ink', 'TimestampExtractor', ['the time is inside the value:¦la hora está en el valor:', 'you say where¦vos decís dónde']],
    ['st-production', 'fail', 'It cannot be written¦No se puede escribir', ['`production.exception.handler`', 'by default, it fails¦por defecto, falla']],
    ['st-reset', 'fail', 'Start again from zero¦Empezar de cero', ['1 stop them all · 2 reset tool¦1 detené todas · 2 reset tool', '3 `cleanUp()` · 4 `start()`']],
    ['st-serde', 'write', 'New type, its serde¦Otro tipo, su serde', ['after a change of type, say it:¦si cambia el tipo, decilo:', '`Grouped`, `Produced`']],
    ['st-name', 'store', 'Name your stores¦Nombrá tus stores', ['no name: they are numbered,¦sin nombre: van numerados,', 'and a change moves them¦y un cambio los corre']],
    ['st-peek', 'read', '`peek` · `foreach`', ['`peek`: looks, and it goes on¦`peek`: mira, y sigue', '`foreach`: it ends there¦`foreach`: termina ahí']],
    ['st-source', 'store', 'Whose topic is it?¦¿De quién es el tópico?', ['input and output: you create it¦entrada y salida: lo creás vos', 'internal: Kafka Streams¦interno: Kafka Streams']],
    ['test-fail', 'write', 'MockProducer, failing¦MockProducer, que falla', ['`autoComplete` in `false`¦`autoComplete` en `false`', 'and `errorNext(…)`¦y `errorNext(…)`']],
    ['test-rebalance', 'read', 'MockConsumer', ['`rebalance(…)` calls your¦`rebalance(…)` llama a tu', 'rebalance listener¦rebalance listener']],
    ['test-store', 'coord', 'Look into the store¦Mirá adentro del store', ['`getKeyValueStore(…)`', 'in TopologyTestDriver¦en TopologyTestDriver']],
    ['test-smt', 'write', 'An SMT is a class¦Un SMT es una clase', ['call `apply()` with a record¦llamá a `apply()` con un mensaje']],
    ['test-twice', 'fail', 'Send it twice¦Mandalo dos veces', ['the same event ID:¦el mismo ID del evento:', 'the effect, once¦el efecto, una vez']],
  ]));
  /* 25 ----------------------------------------------------------------- the clients, in the code */
  poster('Clients, in the code¦Clientes, en el código', 'what you write, what you set¦lo que escribís y configurás', '#4A2A8C', 'The client does what you **say**, and also what you did not say.¦El cliente hace lo que **decís**, y también lo que no dijiste.', grid([
    ['cli-must', 'write', 'No default for these¦Sin valor por defecto', ['`bootstrap.servers`', 'and the two serializers¦y los dos serializers']],
    ['cli-callback', 'fail', 'A slow callback¦Un callback lento', ['it runs in the Sender thread:¦corre en el hilo del Sender:', 'nothing leaves meanwhile¦mientras tanto no sale nada']],
    ['cli-two-sizes', 'write', 'One batch, or all of them¦Un batch, o todos', ['`batch.size`: one partition¦`batch.size`: una partición', '`buffer.memory`: all that waits¦`buffer.memory`: todo junto']],
    ['cli-auto-commit', 'read', 'Auto commit', ['inside the **next** `poll()`¦adentro del **próximo** `poll()`', 'crash before: repeated¦si se cae antes: se repite']],
    ['cli-group-leader', 'coord', 'Who shares it out?¦¿Quién reparte?', ['classic: a member, the leader¦classic: un miembro, el líder', 'consumer: the coordinator¦consumer: el coordinador']],
    ['cli-cache', 'read', 'A table in memory¦Una tabla en memoria', ['answer only at the **end** offset¦contestá recién al **final**', 'a null deletes the key¦un null borra la clave']],
    ['cli-no-topic', 'fail', 'The topic is not there¦El tópico no existe', ['`send()` waits up to 60 s¦`send()` espera hasta 60 s', 'and then TimeoutException¦y después TimeoutException']],
    ['cli-range', 'coord', 'RangeAssignor', ['topic by topic: with many¦tópico por tópico: si son', 'small ones, one gets it all¦chicos, uno se lleva todo']],
    ['cli-partitioner', 'write', 'A rule of your own¦Una regla propia', ['a class: `partitioner.class`¦una clase: `partitioner.class`', 'in **every** producer¦en **todos** los productores']],
    ['txn-consumer', 'read', 'To consume in a transaction¦Leer en una transacción', ['`enable.auto.commit=false`', '`read_committed`']],
    ['txn-pid', 'coord', 'Who is this producer?¦¿Quién es este productor?', ['restart: a new producer ID¦al reiniciar: otro producer ID', '`transactional.id`: the same¦`transactional.id`: el mismo']],
    ['sch-specific', 'read', '`specific.avro.reader`', ['`true`: your generated class¦`true`: tu clase generada', '`false`: a GenericRecord¦`false`: un GenericRecord']],
    ['sch-reference', 'store', 'Schema references', ['Money is written **once**¦Money se escribe **una** vez', 'the others point to it¦los demás lo nombran']],
    ['sch-when', 'coord', 'Who checks, and when?¦¿Quién controla, y cuándo?', ['the registry, to register¦el registry, al registrar', 'the broker: **never** looks¦el broker: **nunca** mira']],
    ['sch-rest', 'ink', 'Asking the registry¦Preguntarle al registry', ['GET `/schemas/ids/7`', 'POST `/compatibility/…`: a trial¦POST `/compatibility/…`: prueba']],
  ]));
  /* 26 ----------------------------------------------------------------- the broker, for who runs it */
  poster('The broker, at work¦El broker, en marcha', 'files, sums and doors¦archivos, cuentas y puertas', '#0A6B40', 'Writes go on while **replicas − failures ≥ minimum**.¦Se escribe mientras **réplicas − caídas ≥ mínimo**.', grid([
    ['brk-many', 'fail', 'Thousands of partitions?¦¿Miles de particiones?', ['files, memory, copies¦archivos, memoria, copias', 'and slower changes of leader¦y líderes que tardan más']],
    ['brk-describe', 'ink', 'Replicas: 4,5,6 · Isr: 4,6', ['broker 5 has a copy,¦el broker 5 tiene una copia,', 'and it is **behind**¦y está **atrasada**']],
    ['brk-zero-copy', 'store', 'Zero-copy', ['page cache → network¦page cache → red', 'with TLS, it is lost¦con TLS se pierde']],
    ['brk-null-key', 'fail', 'Compacted, and no key¦Compactado, y sin clave', ['no key: **rejected**¦sin clave: **rechazado**', 'key and null: it deletes¦clave y null: borra']],
    ['brk-versions', 'coord', 'Old clients¦Clientes viejos', ['Kafka 4 talks to 2.1 and up¦Kafka 4 habla con 2.1 o más', 'each request has versions¦cada pedido tiene versiones']],
    ['brk-recreated', 'store', 'Deleted, and created again¦Borrado, y creado de nuevo', ['it is **another** topic, from 0¦es **otro** tópico, desde 0', 'the old offsets went too¦los offsets también se fueron']],
    ['brk-files', 'store', 'The files of a segment¦Los archivos de un segment', ['`.log` · `.index`', '`.timeindex` · `.txnindex`']],
    ['brk-margin', 'coord', 'How many can fail?¦¿Cuántos pueden caer?', ['replicas − `min.insync`¦réplicas − `min.insync`', '5 − 2 = **3**, and still writes¦5 − 2 = **3**, y se escribe']],
    ['brk-dynamic', 'ink', 'Change it with no restart¦Cambiarlo sin reiniciar', ['`kafka-configs --alter`', '`--entity-default`: all of them¦`--entity-default`: todos']],
    ['brk-three-units', 'ink', 'Three ways to say it¦Tres formas de decirlo', ['`ms` > `minutes` > `hours`', 'the smallest unit wins¦gana la unidad más chica']],
    ['adm-key', 'write', 'A key, in the console¦Una clave, en la consola', ['`parse.key=true`', '`key.separator=:`']],
    ['sec-prefix', 'coord', 'ACL: literal · prefixed', ['prefixed: all that starts so,¦prefixed: lo que empieza así,', 'the future ones too¦también lo futuro']],
    ['sec-phases', 'out', 'From PLAINTEXT to TLS¦De PLAINTEXT a TLS', ['1 open · 2 clients¦1 abrir · 2 clientes', '3 brokers · 4 close¦3 brokers · 4 cerrar']],
    ['sec-hostname', 'fail', 'The name must match¦El nombre debe coincidir', ['a valid certificate, and¦un certificado válido, y', 'the name that you called¦el nombre que llamaste']],
    ['net-advertised', 'coord', '`advertised.listeners`', ['the address it tells you¦la dirección que te da', 'you must be able to reach it¦tenés que poder llegar']],
  ]));
  /* 27 ----------------------------------------------------------------- Connect, day by day */
  poster('Connect, day by day¦Connect, día a día', 'build it, move it, watch it¦armarlo, moverlo, mirarlo', '#8A4B00', 'Connect **moves** data. To **remember** something, Kafka Streams.¦Connect **mueve** datos. Para **recordar** algo, Kafka Streams.', grid([
    ['cx-envelope', 'store', 'JSON with an envelope¦JSON con sobre', ['`{ schema, payload }`', '`schemas.enable=true`']],
    ['cx-avro', 'store', 'Avro, from a connector¦Avro, desde un connector', ['`value.converter`, and¦`value.converter`, y', 'its `schema.registry.url`¦su `schema.registry.url`']],
    ['cx-replace', 'write', 'ReplaceField', ['`exclude`: a field leaves¦`exclude`: saca un campo', '`renames`: another name¦`renames`: otro nombre']],
    ['cx-chain', 'coord', '`transforms=a,b`', ['in the order of the list:¦en el orden de la lista:', 'b gets what a leaves¦b recibe lo que deja a']],
    ['cx-twice', 'fail', 'Written, not committed¦Escrito, y sin commit', ['the sink writes it **again**¦el sink lo escribe **otra vez**', 'upsert by key¦upsert por clave']],
    ['cx-delay', 'coord', 'A Connect worker leaves¦Se va un Connect worker', ['its tasks wait up to 5 min¦sus tareas esperan hasta 5 min', 'in case it comes back¦por si vuelve']],
    ['cx-order', 'read', 'Eight tasks, and the order¦Ocho tareas, y el orden', ['a key: one partition¦una clave: una partición', 'a partition: one task¦una partición: una tarea']],
    ['cx-acl', 'coord', 'ACLs of Connect¦ACL de Connect', ['its three topics: read, write¦sus tres tópicos: leer, escribir', 'its group: read¦su grupo: leer']],
    ['cx-rolling', 'store', 'A new plugin¦Un plugin nuevo', ['in **every** Connect worker¦en **cada** Connect worker', 'and restart them one by one¦y reinicialos de a uno']],
    ['cx-faster', 'read', 'A sink that falls behind¦Un sink que se atrasa', ['more tasks, up to partitions¦más tareas, hasta particiones', 'larger batches¦lotes más grandes']],
    ['cx-where', 'ink', 'Where does it go?¦¿Dónde va?', ['Connect worker: `plugin.path`', 'connector: class, tasks, SMT¦connector: clase, tareas, SMT']],
    ['cx-update', 'coord', 'A new configuration¦Otra configuración', ['its tasks restart, and go on¦reinicia sus tareas, y siguen', 'from the last commit¦desde el último commit']],
    ['cx-which-tool', 'ink', 'Which tool?¦¿Qué herramienta?', ['in: source · out: sink¦entra: source · sale: sink', 'one record: SMT¦un mensaje: SMT']],
    ['met-connect', 'fail', '`put-batch-avg-time-ms`', ['it goes up: the destination¦si sube: el destino', 'is slow, not Kafka¦es lento, no Kafka']],
    ['met-chain', 'read', 'Which stretch is slow?¦¿Qué tramo es lento?', ['the lag of **each** group¦el lag de **cada** grupo', 'along the way¦del camino']],
  ]));
  /* 28 ----------------------------------------------------------------- Streams, day by day */
  poster('Streams, day by day¦Streams, día a día', 'state, topics and names¦estado, tópicos y nombres', '#0E5C73', 'All that is internal is called as the **application.id**.¦Todo lo interno se llama como el **application.id**.', grid([
    ['st-internal', 'store', 'Its internal topics¦Sus tópicos internos', ['`-changelog`: the last value¦`-changelog`: el último valor', '`-repartition`: each record¦`-repartition`: cada mensaje', 'partitions: as many as the input¦particiones: las de la entrada']],
    ['st-retention', 'ink', 'How long a window is kept¦Cuánto dura una ventana', ['at least¦como mínimo', 'its size **+** its grace¦su tamaño **+** su grace']],
    ['st-processor', 'coord', 'Processor API', ['store, `forward()`, clock¦store, `forward()`, reloj', 'inside the DSL: `process()`¦adentro del DSL: `process()`']],
    ['st-prefix', 'ink', 'For one client only¦Para un solo cliente', ['`consumer.` · `producer.`', '`restore.consumer.`']],
    ['st-acl', 'coord', 'ACLs of Streams¦ACL de Streams', ['its group and its topics:¦su grupo y sus tópicos:', 'prefixed, `application.id`']],
    ['st-warmup', 'store', 'Warmup replica', ['first it copies the state¦primero copia el estado', 'then it takes the task¦después toma la tarea']],
    ['st-shape', 'fail', 'The stored object changed¦Cambió el objeto guardado', ['the old bytes are still there:¦los bytes viejos siguen ahí:', 'read both, or rebuild¦leé los dos, o rehacé']],
    ['st-duality', 'read', 'Stream or table?¦¿Stream o tabla?', ['the same topic, two readings¦el mismo tópico, dos lecturas', '`toTable()` · `toStream()`']],
    ['st-iterator', 'fail', 'Close the iterator¦Cerrá el iterador', ['`all()` and `range()` hold¦`all()` y `range()` retienen', 'memory until `close()`¦memoria hasta `close()`']],
    ['st-out-compact', 'store', 'A table, in a topic¦Una tabla, en un tópico', ['the output: `compact`¦la salida: `compact`', 'or old totals are lost¦o se pierden los viejos']],
    ['st-delete', 'store', 'A KTable only grows¦Una KTable solo crece', ['a null takes the key out¦un null saca la clave', 'nothing expires on its own¦nada vence solo']],
    ['st-volume', 'store', '`state.dir` on a volume¦`state.dir` en un volumen', ['the disk survives: it reads¦si el disco queda, lee', 'only what is missing¦solo lo que falta']],
    ['st-aggregate', 'coord', '`aggregate` · `reduce`', ['`aggregate`: another type¦`aggregate`: otro tipo', '`reduce`: the same type¦`reduce`: el mismo tipo']],
    ['st-group', 'coord', '`groupByKey` · `groupBy`', ['the same key: no new topic¦la misma clave: sin tópico', '`groupBy`: always one¦`groupBy`: siempre uno']],
    ['met-streams-state', 'fail', 'Alive, and doing nothing¦Vivo, y sin hacer nada', ['state: `ERROR`¦estado: `ERROR`', '`alive-stream-threads`: 0']],
  ]));
  /* 29 ----------------------------------------------------------------- watching and testing */
  poster('Watch it and test it¦Mirarlo y probarlo', 'before, and after¦antes, y después', '#8A1F3D', 'A green light says that it **runs**, and not that the data **arrives**.¦Una luz verde dice que **anda**, y no que los datos **llegan**.', grid([
    ['met-two-lags', 'read', 'Two ways to see the lag¦Dos formas de ver el lag', ['command: by the **commit**¦comando: según el **commit**', '`records-lag-max`: by the read¦`records-lag-max`: lo leído']],
    ['met-states', 'coord', 'The state of a group¦El estado de un grupo', ['`Stable` · `Empty` · `Dead`', '`PreparingRebalance`: it waits¦`PreparingRebalance`: espera']],
    ['met-clients', 'write', 'What does it answer?¦¿Qué contesta?', ['`batch-size` · `bufferpool-wait`', '`commit-latency` · `fetch-latency`']],
    ['net-idle', 'ink', 'A quiet connection¦Una conexión callada', ['it closes after 9 minutes¦se cierra a los 9 minutos', 'and opens again: normal¦y se reabre: es normal']],
    ['met-bytes', 'fail', 'Unreadable: who knows?¦Ilegible: ¿quién se entera?', ['only the **consumer**¦solo el **consumidor**', 'broker and producer: all well¦broker y productor: todo bien']],
    ['met-dlq', 'fail', 'Green, and the DLQ grows¦En verde, y crece la DLQ', ['data that does not arrive:¦datos que no llegan:', 'an alarm on that topic¦una alarma en ese tópico']],
    ['met-quota', 'coord', 'A limit for whom?¦¿Un límite para quién?', ['user, `client.id`, or both¦usuario, `client.id`, o ambos', '`producer_byte_rate`']],
    ['met-restoring', 'store', 'It is restoring its state¦Está rehaciendo su estado', ['it reads its changelogs¦lee sus changelogs', 'state: `REBALANCING`¦estado: `REBALANCING`']],
    ['test-round-trip', 'write', 'There and back¦Ida y vuelta', ['object → bytes → object¦objeto → bytes → objeto', 'the two agree, and no more¦se entienden, y nada más']],
    ['test-window-out', 'read', 'A window, in a test¦Una ventana, en una prueba', ['one result per record¦un resultado por mensaje', 'key: `Windowed`¦clave: `Windowed`']],
    ['test-serdes', 'fail', 'It fails with the first one¦Falla con el primero', ['`createInputTopic(…)`', 'has other serializers¦tiene otros serializers']],
    ['test-connector', 'write', 'Your own connector¦Un connector propio', ['`taskConfigs(n)`: how it splits¦`taskConfigs(n)`: cómo reparte', 'no Connect cluster¦sin clúster de Connect']],
    ['test-dlq', 'fail', 'Try the DLQ¦Probá la DLQ', ['send a broken one on purpose¦mandá uno roto a propósito', 'does it arrive?¦¿llega?']],
    ['test-isolate', 'coord', 'Two builds at once¦Dos builds a la vez', ['topics and groups with a¦tópicos y grupos con un', 'name for each run¦nombre por corrida']],
    ['test-eos', 'fail', 'Does it give exactly once?¦¿Da exactly once?', ['stop it halfway, and read¦paralo a la mitad, y leé', 'with `read_committed`¦con `read_committed`']],
  ]));
  /* 30 ----------------------------------------------------------------- the detail that counts */
  poster('The detail that counts¦El detalle que cuenta', 'two answers that look alike¦dos respuestas parecidas', '#2F5D50', 'Two answers look alike, and **one detail** tells them apart.¦Dos respuestas se parecen, y **un detalle** las distingue.', grid([
    ['met-own', 'fail', 'Slow: you, or Kafka?¦¿Lento vos, o Kafka?', ['`fetch-latency-avg` high: Kafka¦`fetch-latency-avg` alto: Kafka', '`poll-idle-ratio-avg` near 0: you¦`poll-idle-ratio-avg` en 0: vos']],
    ['met-one-partition', 'fail', 'All the lag in one partition¦Todo el lag en una partición', ['a key with too many records,¦una clave con demasiados,', 'or its member is **stuck**¦o su miembro está **trabado**']],
    ['met-growing', 'store', 'When does the alarm sound?¦¿Cuándo suena la alarma?', ['if the lag **keeps growing**,¦si el lag **no para de crecer**,', 'whatever its size¦sin importar cuánto sea']],
    ['met-reb-rate', 'read', 'Are rebalances to blame?¦¿Son los rebalances?', ['`rebalance-rate-per-hour`', '`rebalance-latency-avg`']],
    ['reb-two-rounds', 'coord', 'Cooperative: two rounds¦Cooperativo: dos rondas', ['1 release what has to move¦1 se suelta lo que se mueve', '2 give it to the other one¦2 se le da al otro']],
    ['loop-empty', 'read', 'assignment() is empty¦assignment() está vacío', ['after `subscribe()`: not yet¦tras `subscribe()`: todavía no', 'they arrive inside `poll()`¦llegan adentro de `poll()`']],
    ['loop-pool', 'read', 'A pool of threads¦Un pool de hilos', ['is it full? `pause()`, and `poll()`¦¿lleno? `pause()`, y `poll()`', 'commit: up to what is **done**¦commit: hasta lo **terminado**']],
    ['log-any-key', 'store', 'Two keys, one partition¦Dos claves, una partición', ['the order is of the **partition**:¦el orden es de la **partición**:', 'all its records, not each key¦de todo, y no de cada clave']],
    ['cli-two-interceptors', 'write', 'Two interceptors¦Dos interceptores', ['in the order of the list: the 2nd¦en el orden de la lista: el 2.º', 'sees what the 1st one left¦ve lo que dejó el 1.º']],
    ['sec-stores', 'coord', 'Truststore · keystore', ['truststore: whom you **believe**¦truststore: a quién le **creés**', 'keystore: who you **are**¦keystore: quién **sos**']],
    ['sec-client-auth', 'coord', '`ssl.client.auth`', ['`required`: the client shows¦`required`: el cliente también', 'its certificate too¦muestra su certificado']],
    ['cx-negate', 'write', 'All, except those¦Todos, menos esos', ['the predicate, the other way:¦el predicado, al revés:', '`negate=true` in the SMT¦`negate=true` en el SMT']],
    ['cdc-deleted', 'out', 'CDC: someone deletes a row¦CDC: alguien borra una fila', ['1 the event of the deletion¦1 el evento del borrado', '2 a null, for the compaction¦2 un null, para la compaction']],
    ['st-to-topic', 'store', 'A count, to a topic¦Una cuenta, a un tópico', ['`count()` gives a KTable:¦`count()` da una KTable:', '`.toStream().to(…)`']],
    ['st-stops', 'fail', 'It cannot read a record¦No puede leer un mensaje', ['by default the program **stops**,¦por defecto **se detiene**, hasta', 'until you change the handler¦que cambies el handler']],
  ]));
}

const html = () => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>Kafka from scratch, posters (${sha})</title><style>@page{size:594mm 420mm;margin:0}*{margin:0;padding:0}body{background:#fff}section{width:594mm;height:420mm;overflow:hidden;break-after:page}section:last-child{break-after:auto}svg{display:block;width:594mm;height:420mm;font-family:Bahnschrift,'Segoe UI',sans-serif}.m{font-family:'Cascadia Mono',Consolas,monospace;font-size:.93em}text.m{font-size:revert-layer}</style></head><body>${posters.join('')}</body></html>`;

// In the page: texts wider than their box, outside the page, too small or over another one.
const measure = () => {
  const out = [];
  document.querySelectorAll('svg').forEach((svg, n) => {
    const boxes = [];
    svg.querySelectorAll('text').forEach((t) => {
      if (!t.textContent || t.closest('[data-turned]')) return;
      const b = t.getBBox(), max = +t.dataset.max, size = +t.getAttribute('font-size'), say = (w) => out.push(`${n + 1}: "${t.textContent}" ${w}`);
      if (max && b.width > max + 0.2) say(`${b.width.toFixed(0)} wide, of ${max}`);
      if (b.x < 11 || b.x + b.width > 583 || b.y + b.height > 410) say('out of the page');
      if (size < 9.9 && b.y < 398) say('too small');
      const i = { x: b.x, y: b.y + b.height * 0.22, r: b.x + b.width, b: b.y + b.height * 0.8, s: t.textContent };
      for (const o of boxes) if (Math.min(i.r, o.r) - Math.max(i.x, o.x) > 0.5 && Math.min(i.b, o.b) - Math.max(i.y, o.y) > 0.5) say(`over "${o.s}"`);
      boxes.push(i);
    });
  });
  return out;
};

const tools = process.env.PRUMATHE_TOOLS || path.resolve(root, '..', 'tmp', 'herramientas-node');
const puppeteer = createRequire(path.join(tools, 'package.json'))('puppeteer-core');
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const shots = process.argv.includes('--shots') ? path.resolve(process.argv[process.argv.indexOf('--shots') + 1]) : '';
const pages = process.argv.includes('--pages') ? path.resolve(process.argv[process.argv.indexOf('--pages') + 1]) : '', names = {};
let bad = 0;
fs.mkdirSync(path.join(root, 'posters'), { recursive: true });
for (lang of ['en', 'es']) {
  posters = [];
  titles = [];
  draw();
  names[lang] = titles;
  const page = await browser.newPage();
  await page.setViewport({ width: 2246, height: 1588 });
  await page.setContent(html(), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const found = await page.evaluate(measure);
  found.push(...[...missing].map((s) => `no Spanish for "${s}"`));
  missing.clear();
  bad += found.length;
  if (found.length) console.log(lang + '\n  ' + found.join('\n  '));
  if (shots) for (const [i, s] of (await page.$$('section')).entries()) await s.screenshot({ path: path.join(shots, `${lang}${i + 1}.jpg`), type: 'jpeg', quality: 82 });
  if (pages) {
    fs.mkdirSync(pages, { recursive: true });
    await page.setViewport({ width: 2246, height: 1588, deviceScaleFactor: 0.75 });
    for (const [i, s] of (await page.$$('section')).entries()) await s.screenshot({ path: path.join(pages, `${lang}-${i + 1}.webp`), type: 'webp', quality: 78 });
  }
  if (!found.length) await page.pdf({ path: path.join(root, 'posters', `kafka-posters-${lang}.pdf`), width: '594mm', height: '420mm', printBackground: true, preferCSSPageSize: true });
}
await browser.close();
if (pages) fs.writeFileSync(path.join(pages, 'posters.js'), '// The posters of the course and where each concept is: page, x, y, width, height and its name. Written by scripts/posters.mjs of the Kafka course of Prumathe, with --pages.\nwindow.POSTERS = ' + JSON.stringify({ folder: 'posters/', made: sha, size: [594, 420], titles: names.en.map((t, i) => [t, names.es[i]]), concepts }).replace(/\],"/g, '],\n"').replace('"concepts":{', '"concepts":{\n') + ';\n');
if (bad) process.exit(1);
console.log('Written: posters/kafka-posters-en.pdf and posters/kafka-posters-es.pdf');

/* The posters of the course: nine A2 pages, one PDF for each language, to print in A2 or, with the
   same proportions, in A3. node scripts/posters.mjs measures every text and writes
   posters/kafka-posters-en.pdf and posters/kafka-posters-es.pdf; a file name after it, such as
   --shots ../tmp/posters, also saves a picture of each page there.
   The colors are the ones of the course and mean the same in the nine: orange writes, green stores,
   blue coordinates, purple reads, red fails; yellow is what is outside Kafka. What the posters say
   is what the lessons say, in fewer words, for reading from a bed: no text under 10 mm but the legend.
   Texts are written in English where they are drawn, and ES has their Spanish; the terms of the exam
   stay in English. It needs puppeteer-core and Chrome, like scripts/test-visual.mjs of the root, and
   the fonts Bahnschrift and Cascadia Mono of Windows. The title of each PDF has a mark of this file:
   check.mjs fails while the PDFs are not the ones this file writes. */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(import.meta.url), root = path.resolve(path.dirname(file), '..');
const mark = crypto.createHash('sha256').update(fs.readFileSync(file, 'utf8').replace(/\r/g, '')).digest('hex').slice(0, 12);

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
  "Only **closed** segments are deleted": "Solo se borran segments **cerrados**",
  "keeps the latest of each key": "guarda lo último de cada clave",
  "deletes the key,": "borra la clave,",
  "gone after 1 day": "se va en 1 día",
  "Offsets do not change: there are gaps": "Los offsets no cambian: quedan huecos",
  "For tables: `__consumer_offsets`, changelogs": "Para tablas: `__consumer_offsets`, changelogs",
  "Three brokers, three replicas": "Tres brokers, tres réplicas",
  leader: "líder",
  "takes every write, and the reads by default": "recibe las escrituras y, por defecto, las lecturas",
  "copies the leader": "copia al líder",
  "the leader and the followers that keep up": "el líder y los followers que están al día",
  "All up": "Los tres",
  "One down": "Cayó uno",
  "Two down": "Cayeron 2",
  "writes OK": "escribir OK",
  "reads OK": "leer OK",
  "NO writes": "NO escribir",
  "KRaft controllers": "Controladores KRaft",
  "a quorum: **3** stand 1 failure, **5** stand 2. No ZooKeeper.": "un quórum: **3** aguantan 1 caída, **5** aguantan 2. Sin ZooKeeper.",
  Careful: "Ojo",
  "`min.insync.replicas` default: **1**": "`min.insync.replicas` default: **1**",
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
  "used only if there is no valid offset": "solo si no hay un offset válido",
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
let lang = 'en', posters = [];
const missing = new Set();
function say(s) {
  if (!s || lang === 'en' || s in ES) return !s || lang === 'en' ? s : ES[s];
  if (!SAME.test(s) && !Object.values(ES).includes(s)) missing.add(s);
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

function poster(title, sub, color, remember, body) {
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
    s += R(312, 288, 128, 68, L.store) + T(376, 303, 'Retried for you', 12.5, C.store, { a: 'middle', w: 700 }) + T(376, 318, 'NotEnoughReplicas', 10.5, C.ink, { a: 'middle' }) + T(376, 332, 'NotLeaderOrFollower', 10.5, C.ink, { a: 'middle', max: 124 }) + T(376, 346, 'Timeout', 10.5, C.ink, { a: 'middle' });
    s += R(446, 288, 128, 68, L.fail) + T(510, 303, 'No point retrying', 12.5, C.fail, { a: 'middle', w: 700, max: 124 }) + T(510, 318, 'RecordTooLarge', 10.5, C.ink, { a: 'middle' }) + T(510, 332, 'Serialization', 10.5, C.ink, { a: 'middle' }) + T(510, 346, 'Authorization', 10.5, C.ink, { a: 'middle' });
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
    s += T(24, 312, '`retention.ms`', 11.5) + T(280, 312, '7 days', 13, C.fail, { a: 'end', w: 700 }) + T(24, 328, '`retention.bytes`', 11.5) + T(280, 328, '−1: no limit', 13, C.fail, { a: 'end', w: 700 }) + T(24, 344, '`segment.bytes`', 11.5) + T(280, 344, '1 GiB', 13, C.fail, { a: 'end', w: 700 }) + T(24, 357, 'Only **closed** segments are deleted', 11, C.ink, { max: 262 });
    s += R(302, 220, 280, 142, C.white, { r: 8, s: C.coord, sw: 2 }) + T(314, 240, '`cleanup.policy=compact`', 15, C.coord, { w: 700, max: 260 }) + T(314, 254, 'keeps the latest of each key', 11.5, C.ink);
    const before = [['A 1', 0], ['B 1', 0], ['A 2', 1], ['C 1', 1], ['B ∅', 2]];
    before.forEach(([k, m], i) => { s += cell(314 + i * 52, 262, 48, 24, k, m === 1 ? C.store : m === 2 ? C.ink : '#C5CBD8', m ? C.white : C.ink, 14); if (!m) s += cross(338 + i * 52, 274, 8, 2.6); });
    s += A([[442, 289], [442, 301]], C.ink, 2.6);
    s += cell(418, 303, 48, 24, 'A 2', C.store, C.white, 14) + cell(470, 303, 48, 24, 'C 1', C.store, C.white, 14);
    s += T(314, 304, '∅ = tombstone:', 11.5) + T(314, 317, 'deletes the key,', 11.5) + T(314, 330, 'gone after 1 day', 11.5);
    s += T(314, 344, 'Offsets do not change: there are gaps', 11.5, C.ink, { max: 262 }) + T(314, 357, 'For tables: `__consumer_offsets`, changelogs', 10.5, C.ink, { max: 264 });
    poster('Partitions and the log', 'where records live', C.store, 'Partitions only go **up**. If you add them, a key can change its partition.', s);
  }
  /* 4 ------------------------------------------------------------------ replication */
  {
    let s = '';
    s += T(12, 84, 'Three brokers, three replicas', 16, C.ink, { w: 700 });
    const grid = [['L', 'F', 'F'], ['F', 'L', 'F'], ['F', 'F', 'L']];
    for (let b = 0; b < 3; b++) {
      const x = 12 + b * 98;
      s += R(x, 92, 92, 124, L.store, { r: 6, s: C.store, sw: 2 }) + T(x + 46, 108, 'kafka' + (b + 1), 14, C.store, { a: 'middle', w: 700 });
      for (let p = 0; p < 3; p++) { const l = grid[p][b] === 'L'; s += R(x + 6, 115 + p * 33, 80, 28, l ? C.store : C.white, { r: 4, s: C.store, sw: 1.6 }) + T(x + 46, 134 + p * 33, `P${p} ${l ? say('leader') : 'follower'}`, 11.6, l ? C.white : C.ink, { a: 'middle', w: 700 }); }
    }
    s += B(314, 76, 268, 44, 'Leader', ['takes every write, and the reads by default'], { fill: C.store, ts: 16, ls: 11 });
    s += B(314, 126, 268, 42, 'Follower', ['copies the leader'], { s: C.store, ts: 16, ls: 11 });
    s += B(314, 174, 268, 42, 'ISR: in-sync replicas', ['the leader and the followers that keep up'], { fill: C.coord, ts: 16, ls: 11 });
    s += T(12, 241, '3 · 2 · all', 22, C.store, { w: 700 }) + T(132, 240, 'replication factor **3** · `min.insync.replicas` **2** · `acks` **all**', 14, C.ink, { max: 450 });
    const row = [[3, 'All up', 1, C.store, L.store, 'ISR 3'], [2, 'One down', 1, C.store, L.store, 'ISR 2'], [1, 'Two down', 0, C.fail, L.fail, 'ISR 1']];
    row.forEach(([n, a, b, c, l, d], i) => {
      const x = 12 + i * 192;
      s += R(x, 250, 186, 66, l, { s: c, sw: 2.4 });
      for (let k = 0; k < 3; k++) s += R(x + 8 + k * 20, 258, 17, 22, k < n ? C.store : C.white, { r: 3, s: k < n ? C.store : C.fail, sw: 1.6 }) + (k < n ? '' : cross(x + 16.5 + k * 20, 269, 5, 2.4));
      s += T(x + 74, 275, a, 15, C.ink, { w: 700, max: 70 }) + T(x + 180, 275, d, 12.5, C.ink, { a: 'end' });
      s += B(x + 8, 288, 82, 22, b ? 'writes OK' : 'NO writes', [], { fill: b ? C.store : C.fail, ts: 13 }) + B(x + 96, 288, 82, 22, 'reads OK', [], { fill: C.store, ts: 13 });
    });
    s += R(12, 324, 372, 38, L.coord, { r: 6, s: C.coord, sw: 2 }) + T(22, 340, 'KRaft controllers', 14.5, C.coord, { w: 700 }) + T(22, 355, 'a quorum: **3** stand 1 failure, **5** stand 2. No ZooKeeper.', 11.5, C.ink, { max: 352 });
    s += R(392, 324, 190, 38, L.out, { r: 6, s: C.out, sw: 2 }) + T(402, 340, 'Careful', 14.5, C.ink, { w: 700 }) + T(402, 355, '`min.insync.replicas` default: **1**', 10.5, C.ink, { max: 176 });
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
    s += R(300, 318, 282, 44, L.out, { r: 6, s: C.out, sw: 2 }) + T(310, 335, '`auto.offset.reset`: `latest`', 14, C.ink, { w: 700, max: 264 }) + T(310, 352, 'used only if there is no valid offset', 11.5, C.ink, { max: 264 });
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
    s += T(22, 350, '`read_committed`', 11.5, C.ink) + ['1', '2', '4'].map((k, i) => cell([204, 229, 329][i], 337, 23, 18, k, C.store, C.white, 13)).join('');
    s += R(392, 273, 190, 89, L.out, { r: 8, s: C.out, sw: 2.4 }) + T(402, 289, 'Outside Kafka', 14.5, C.ink, { w: 700 }) + T(402, 306, 'a payment, an email,', 11.5) + T(402, 319, 'a database: **not** in it', 11.5) + T(402, 339, 'Save the **event ID**', 12.5, C.ink) + T(402, 353, 'with the effect', 12.5, C.ink);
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
    s += R(320, 240, 262, 62, C.white, { r: 8, s: C.ink, sw: 2 }) + T(330, 257, 'Where it keeps its state', 14, C.ink, { w: 700 }) + T(330, 275, '**standalone**: one worker, a local file', 12, C.ink, { max: 246 }) + T(330, 293, '**distributed**: 3 topics, REST **8083**', 12, C.ink, { max: 246 });
    s += R(320, 308, 262, 54, L.fail, { r: 8, s: C.fail, sw: 2 }) + T(330, 325, '`errors.tolerance`', 13, C.fail, { w: 700 }) + T(330, 340, '`none` (default): the task **fails**', 11, C.ink, { max: 246 }) + T(330, 355, '`all`: skips it · dead letter queue: **sinks**', 10.6, C.ink, { max: 248 });
    poster('Kafka Connect', 'copy data, with no code', C.out, 'Named from the side of Kafka: a **source** brings data in, a **sink** takes it out.', s);
  }
  /* 8 ------------------------------------------------------------------ schemas */
  {
    let s = '';
    const MAG = '#C2187A', LM = '#FBE0EF';
    const row = [['BACKWARD', 'looks back', 'NEW reader', 'OLD data', 'CONSUMERS', 'first', C.read, L.read, 1], ['FORWARD', 'looks ahead', 'OLD reader', 'NEW data', 'PRODUCERS', 'first', C.write, L.write, -1], ['FULL', 'both ways', 'any reader', 'any data', 'ANY ORDER', '', C.store, L.store, 0]];
    row.forEach(([n, sub, a, b, w, f, c, l, d], i) => {
      const y = 68 + i * 54;
      s += R(12, y, 570, 48, l, { r: 8, s: c, sw: 2.6 }) + T(24, y + 25, n, 21, c, { w: 700, max: 130 }) + T(24, y + 40, sub, 12, C.ink);
      s += B(160, y + 8, 100, 32, a, [], { fill: C.read, ts: 13.5 }) + T(279, y + 29, 'reads', 11.5, C.ink, { a: 'middle' }) + B(298, y + 8, 88, 32, b, [], { fill: C.store, ts: 13.5 });
      s += R(398, y + 5, 178, 38, c, { r: 6 }) + T(487, y + 31, f ? `${w} ${f}` : w, 18, C.white, { a: 'middle', w: 700, max: 172 });
    });
    s += R(12, 232, 344, 130, C.white, { r: 8, s: MAG, sw: 2.4 }) + T(24, 250, 'Can I change this field?', 16, MAG, { w: 700 });
    ['BACK', 'FORW', 'FULL'].forEach((h, i) => (s += T(222 + i * 50, 250, h, 11.5, [C.read, C.write, C.store][i], { a: 'middle', w: 700 })));
    const tab = [['add, with a default', 1, 1, 1], ['add, no default', 0, 1, 0], ['remove, had a default', 1, 1, 1], ['remove, no default', 1, 0, 0], ['from int to string', 0, 0, 0]];
    tab.forEach(([n, ...v], i) => {
      const y = 258 + i * 20;
      if (i % 2 === 0) s += R(18, y, 332, 19, LM, { r: 3 });
      s += T(24, y + 14, n, 13, C.ink, { max: 176 });
      v.forEach((k, j) => (s += R(208 + j * 50, y + 2, 28, 15, k ? C.store : C.fail, { r: 3 }) + T(222 + j * 50, y + 13.4, k ? 'yes' : 'NO', 11, C.white, { a: 'middle', w: 700 })));
    });
    s += R(364, 232, 218, 62, L.coord, { r: 8, s: C.coord, sw: 2.4 }) + T(374, 249, 'Schema Registry', 15, C.coord, { w: 700 }) + T(374, 265, 'default: **BACKWARD**', 12) + T(374, 279, 'subject: `orders-value`', 11.2, C.ink, { max: 204 }) + T(374, 290, 'it is **not** in the brokers', 10.5);
    s += R(364, 300, 218, 62, C.white, { r: 8, s: C.ink, sw: 2 }) + T(374, 316, 'What travels in the value', 13.5, C.ink, { w: 700, max: 200 });
    s += R(374, 322, 40, 22, C.ink, { r: 3 }) + T(394, 337, '0', 14, C.white, { a: 'middle', w: 700, m: 1 }) + R(416, 322, 72, 22, C.coord, { r: 3 }) + T(452, 337, 'schema ID', 12, C.white, { a: 'middle', w: 700 }) + R(490, 322, 82, 22, C.store, { r: 3 }) + T(531, 337, 'data', 13, C.white, { a: 'middle', w: 700 });
    s += T(394, 356, '1 byte', 10, C.ink, { a: 'middle' }) + T(452, 356, '4 bytes', 10, C.ink, { a: 'middle' });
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
    poster('Kafka Streams', 'a library in your program', TEAL, '**Stateless**: filter, map. **Stateful**, with a store: count, aggregate, join.', s);
  }
}

const html = () => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>Kafka from scratch, posters (${mark})</title><style>@page{size:594mm 420mm;margin:0}*{margin:0;padding:0}body{background:#fff}section{width:594mm;height:420mm;overflow:hidden;break-after:page}section:last-child{break-after:auto}svg{display:block;width:594mm;height:420mm;font-family:Bahnschrift,'Segoe UI',sans-serif}.m{font-family:'Cascadia Mono',Consolas,monospace;font-size:.93em}text.m{font-size:revert-layer}</style></head><body>${posters.join('')}</body></html>`;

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
let bad = 0;
fs.mkdirSync(path.join(root, 'posters'), { recursive: true });
for (lang of ['en', 'es']) {
  posters = [];
  draw();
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
  if (!found.length) await page.pdf({ path: path.join(root, 'posters', `kafka-posters-${lang}.pdf`), width: '594mm', height: '420mm', printBackground: true, preferCSSPageSize: true });
}
await browser.close();
if (bad) process.exit(1);
console.log('Written: posters/kafka-posters-en.pdf and posters/kafka-posters-es.pdf');

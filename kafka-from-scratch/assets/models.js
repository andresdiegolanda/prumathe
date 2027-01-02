/* The model of each lesson, drawn for its story. A model is a function of the scene (step, from 0)
   and of what the reader changed with its controls (state); it returns the SVG of a 760 x 460
   drawing, made with the pieces of assets/visuals.js (k). Each scene starts from the state the
   previous one left, and every object that a beat of curriculum.js names has an id here.
   The visual language is the same in every lesson: orange writes, green stores, purple reads, blue
   coordinates, red fails, and the café, its orders and order-42 are the same characters throughout. */
window.KAFKA_MODELS = (() => {
  const M = {};
  // A batch: a box with its title on top and small records inside, 46 apart from x + 12.
  const tray = (k, x, y, w, h, title, items, id, info) => {
    k.details(id, info);
    let s = `<g class="selectable" tabindex="0" role="button" aria-label="${title}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${k.C.white}" stroke="${k.C.blue}" stroke-width="1.5"/>${k.txt(x + 12, y + 20, title, 12, k.C.blue, 'start', 'font-weight="650"')}</g>`;
    items.forEach((label, i) => (s += `<rect x="${x + 12 + 46 * i}" y="${y + 32}" width="40" height="30" rx="5" fill="${k.C.mint}" stroke="${k.C.line}"/>${k.txt(x + 32 + 46 * i, y + 52, label, 12, k.C.ink, 'middle')}`));
    return s;
  };
  // A dashed area that can be selected and named by the beats, like the thread of a loop.
  const area = (k, x, y, w, h, title, id, info) => {
    k.details(id, info);
    return `<g class="selectable" tabindex="0" role="button" aria-label="${title}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${k.C.glass}" stroke="${k.C.line}" stroke-dasharray="6 6"/></g>${k.txt(x + 14, y + 20, title, 11, k.C.muted, 'start', 'letter-spacing="1.5" font-weight="700"')}`;
  };
  // A box of words: its title on the left, and under it one or more lines, 16 apart.
  const note = (k, x, y, w, h, title, lines, color, id, info) => {
    k.details(id, info);
    return `<g class="selectable" tabindex="0" role="button" aria-label="${title.replace(/"/g, '')}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${k.C.white}" stroke="${color}" stroke-width="1.5"/>${k.txt(x + 14, y + 23, title, 13, color, 'start', 'font-weight="650"')}${lines.map((l, i) => k.txt(x + 14, y + 42 + 16 * i, l, 12, k.C.ink)).join('')}</g>`;
  };
  // The three partitions of orders, one under the other from y 112, 80 apart: lane0..2, records g<p>-<i>.
  const topic = (k, x, w, count = 3) => {
    let s = '';
    for (let p = 0; p < 3; p++)
      s += k.log(x, 112 + 80 * p, w, `orders · P${p}`, Array.from({ length: count }, (_, i) => ({ label: 'E' + (i + 1), id: `g${p}-${i}`, info: k.t(`Offset ${i} of P${p}.`, `Offset ${i} de P${p}.`) })), 'lane' + p, k.t(`Partition P${p} of orders: inside a group, one member reads it at a time.`, `Partición P${p} de orders: adentro de un grupo, la lee un miembro por vez.`));
    return s;
  };
  // A consumer group: a dashed area with its members, 58 apart, and an arrow from each partition to its owner.
  // A member is { name, sub, color, id, info, parts, gone }; the arrows leave the lanes at x from and reach x to.
  const group = (k, x, w, title, list, from, to) => {
    let s = k.zone(x, 92, w, 34 + 58 * list.length, title);
    list.forEach((m, i) => {
      const y = 122 + 58 * i;
      s += k.box(x + 15, y, w - 30, 50, m.name, m.sub, m.color, m.id, m.info);
      if (m.gone) s += k.cross(x + w - 30, y + 25);
      m.parts.forEach((p) => (s += k.arrow(from, 142 + 80 * p, to, y + 25, k.C.purple)));
    });
    return s;
  };
  // Three claims, one per scene, under the name of the lesson.
  const head = (k, en, es, claims) => k.heading(k.t(en, es), k.t(...claims[k.step]));

  // 00 Before you start: the browser simulates, Docker runs real Kafka, and the cycle of every lesson.
  M['course-map'] = (k) => {
    const { step, state, t, C } = k;
    let s = head(k, 'HOW THIS COURSE WORKS', 'CÓMO FUNCIONA ESTE CURSO', [
      ['Two places, two kinds of evidence.', 'Dos lugares, dos tipos de evidencia.'],
      ['One cycle, in every lesson.', 'Un circuito, en cada lección.'],
      ['Choose a route; every lab uses the same kit.', 'Elegí un camino; todos los laboratorios usan el mismo kit.'],
    ]);
    s += k.box(35, 100, 330, 105, t('Browser', 'Navegador'), t('model and scenes: a simulation', 'modelo y escenas: una simulación'), C.green, 'browser', t('The model simulates a mechanism. Moving a shape here contacts no broker.', 'El modelo simula un mecanismo. Mover una figura acá no contacta ningún broker.'));
    s += k.box(395, 100, 330, 105, 'Docker', t('three real Kafka brokers', 'tres brokers de Kafka reales'), C.blue, 'docker', t('The lab runs real Kafka in Docker. Every command you type reaches it.', 'El laboratorio corre Kafka real en Docker. Cada comando que escribís le llega.'));
    s += k.txt(380, 236, t('A drawing never touches a broker.', 'Un dibujo nunca toca un broker.'), 13, C.muted, 'middle');
    const cycle = [
      [t('Intuition', 'Intuición'), t('move the model', 'mové el modelo'), C.green, t('Predict a change, then move the model to see it.', 'Predecí un cambio y mové el modelo para verlo.')],
      [t('Rule', 'Regla'), t('name its limit', 'nombrá su límite'), C.purple, t('State the rule, and the limit within which it holds.', 'Formulá la regla, y el límite dentro del cual vale.')],
      [t('Experiment', 'Experimento'), t('run the lab', 'corré el laboratorio'), C.blue, t('Run the commands and compare what they print with your prediction.', 'Corré los comandos y compará lo que imprimen con tu predicción.')],
      [t('Checkpoint', 'Control'), t('3 questions', '3 preguntas'), C.orange, t('Explain three answers. Marking the lab done is your word.', 'Explicá tres respuestas. Marcar el lab como hecho es tu palabra.')],
    ];
    const phase = Math.max(0, Math.min(3, Number(state.phase) || 0));
    cycle.forEach(([label, sub, color, info], i) => {
      s += k.box(35 + 180 * i, 265, 150, 66, label, sub, color, 'cycle' + i, info);
      if (i < 3) s += k.arrow(188 + 180 * i, 298, 211 + 180 * i, 298, C.line);
      if (step === 1 && phase === i) s += `<circle cx="${110 + 180 * i}" cy="347" r="6" fill="${color}"/>`;
    });
    if (step === 0) s += k.pill(120, 382, 520, t('The diagram teaches; the experiment tests.', 'El diagrama enseña; el experimento prueba.'), C.mint);
    if (step === 1) {
      s += k.txt(380, 389, t('You declare the lab done; no question can detect a command.', 'Vos declarás el lab hecho; ninguna pregunta detecta un comando.'), 13, C.ink, 'middle');
      k.range('phase', 'Cycle marker', 'Señalador del circuito', 0, 3, phase);
    }
    if (step === 2) {
      s += k.pill(35, 374, 210, t('Full course: 00 to 35', 'Completo: 00 a 35'), C.mint);
      s += k.pill(265, 374, 210, t('Choose a unit', 'Elegí una unidad'), C.amber);
      s += k.pill(495, 374, 230, t('Shortcuts: 15 or 24', 'Atajos: 15 o 24'), C.panelAlt);
      s += k.txt(380, 432, t('One kit. A terminal. Free memory for three brokers.', 'Un kit. Una terminal. Memoria libre para tres brokers.'), 13, C.muted, 'middle');
    }
    return s;
  };

  // 01 Your first Kafka cluster: who connects from where, and where the data lives.
  M['first-cluster'] = (k) => {
    const { step, t, C } = k;
    let s = head(k, 'YOUR FIRST CLUSTER', 'TU PRIMER CLÚSTER', [
      ['Every piece has one job.', 'Cada pieza tiene un trabajo.'],
      ['Where you connect from decides the address.', 'Desde dónde te conectás decide la dirección.'],
      ['Three nodes and their volumes, the same every time.', 'Tres nodos y sus volúmenes, iguales cada vez.'],
    ]);
    s += k.zone(178, 92, 382, 336, t('DOCKER NETWORK', 'RED DE DOCKER'));
    for (let i = 0; i < 3; i++) {
      s += k.box(206, 116 + 72 * i, 210, 54, 'kafka' + (i + 1), t('broker + controller', 'broker + controlador'), C.green, 'node' + i, t('A Kafka 4.4.0 node with both roles: it stores partition replicas and takes part in the KRaft metadata quorum.', 'Un nodo de Kafka 4.4.0 con los dos roles: guarda réplicas de particiones y participa del quórum de metadatos KRaft.'));
      s += k.line(418, 143 + 72 * i, 438, 143 + 72 * i, C.muted, true);
      s += k.cyl(442, 116 + 72 * i, 104, 54, 'kafka' + (i + 1) + '-data', '', C.muted, 'vol' + i, t('A named volume: the log of this node lives here, so stopping the container erases nothing.', 'Un volumen con nombre: el log de este nodo vive acá, así que detener el contenedor no borra nada.'));
      if (step === 2 && i < 2) s += k.line(311, 172 + 72 * i, 311, 184 + 72 * i, C.blue, true);
    }
    s += k.box(206, 350, 210, 56, t('Lab client', 'Cliente del lab'), t('in the Docker network', 'en la red de Docker'), C.purple, 'client', t('A client inside the Docker network. It reaches the brokers by name: kafka1:9092.', 'Un cliente adentro de la red de Docker. Llega a los brokers por nombre: kafka1:9092.'));
    s += k.route([[206, 378], [192, 378], [192, 154], [204, 154]], C.purple);
    s += k.box(20, 110, 140, 66, t('Producer', 'Productor'), t('on your computer', 'en tu computadora'), C.orange, 'producer', t('A client outside Docker. It reaches the cluster through the port that kafka1 publishes: localhost:19092.', 'Un cliente fuera de Docker. Llega al clúster por el puerto que publica kafka1: localhost:19092.'));
    s += k.line(160, 136, 204, 136, C.orange);
    if (step === 1) s += k.chip(20, 188, 'localhost:19092', C.amber) + k.chip(426, 367, 'kafka1:9092', C.mint);
    if (step === 2) s += k.chip(580, 130, 'Kafka 4.4.0 · KRaft', C.mint);
    s += k.txt(380, 448, [t('A container runs an image; a volume keeps its data.', 'Un contenedor corre una imagen; un volumen guarda sus datos.'), t('Inside a container, localhost is that same container.', 'Adentro de un contenedor, localhost es ese mismo contenedor.'), t('Combined roles keep the lab small; production runs controllers apart.', 'Los roles juntos achican el laboratorio; en producción los controladores corren aparte.')][step], 13, C.muted, 'middle');
    return s;
  };

  // 02 An event is a fact: the café writes, billing and the kitchen read at their own pace.
  M['event-log'] = (k) => {
    const { step, state, t, C } = k;
    const count = Math.min(7, Math.max(4 + step, k.value('count', 4 + step)));
    const records = Array.from({ length: count }, (_, i) => ({
      label: 'E' + (i + 1),
      id: 'e' + (i + 1),
      info: t(`OrderPlaced number ${i + 1}, at offset ${i} of P0. Reading it does not remove it.`, `OrderPlaced número ${i + 1}, en el offset ${i} de P0. Leerlo no lo borra.`),
    }));
    let s = head(k, 'AN EVENT IS A FACT', 'UN EVENTO ES UN HECHO', [
      ['The café writes down what happened.', 'El café anota lo que pasó.'],
      ['New facts go at the end; reading takes nothing away.', 'Los hechos nuevos van al final; leer no se lleva nada.'],
      ['A replay reaches back only to what is retained.', 'Un repaso llega solo hasta lo retenido.'],
    ]);
    s += k.box(30, 112, 140, 66, t('Café', 'Café'), t('producer', 'productor'), C.orange, 'cafe', t('The café publishes each order once, as a fact in the past tense: OrderPlaced.', 'El café publica cada pedido una sola vez, como un hecho en pasado: OrderPlaced.'));
    s += k.arrow(170, 145, 197, 145, C.orange);
    s += k.log(200, 115, 530, t('topic orders · partition P0', 'tópico orders · partición P0'), records, 'p0', t('An ordered log: each record goes at the end with the next offset, and stays there after it is read.', 'Un log ordenado: cada mensaje va al final con el offset siguiente, y queda ahí después de leerse.'));
    // Each reader reads from its position in P0: an arrow from there down to the reader. From scene 2 on, a marker names the position.
    const slot = (i) => 241.5 + 69 * i;
    // A position is the next offset to read: the kitchen, at 4, waits at the end of the log until E5 arrives.
    const readers = [[Math.min(count, k.value('pos', 1)), 310, t('billing', 'caja')], [4, 517.5, t('kitchen', 'cocina')]];
    readers.forEach(([pos, cx, name]) => {
      const x = slot(pos), from = step >= 1 ? 216 : 178;
      if (step >= 1) s += k.marker(x, 182, name);
      s += Math.abs(x - cx) < 1 ? k.line(cx, from, cx, 298, C.purple, true) : k.route([[x, from], [x, 262], [cx, 262], [cx, 298]], C.purple, true);
    });
    s += k.box(215, 300, 190, 64, t('Billing', 'Caja'), t('group billing', 'grupo billing'), C.purple, 'billing', t('Billing reads every order with its own group, at its own pace, and keeps its own position.', 'La caja lee cada pedido con su propio grupo, a su ritmo, y lleva su propia posición.'));
    s += k.box(422.5, 300, 190, 64, t('Kitchen', 'Cocina'), t('group kitchen', 'grupo kitchen'), C.purple, 'kitchen', t('The kitchen reads the same orders with another group. Neither takes records away from the other.', 'La cocina lee los mismos pedidos con otro grupo. Ninguna le saca mensajes a la otra.'));
    if (step === 2) {
      s += k.line(310, 366, 310, 384, C.red, true);
      s += k.box(215, 386, 190, 54, t('Payments', 'Cobros'), t('outside Kafka', 'fuera de Kafka'), C.red, 'payments', t('An external effect of billing: replaying an event must not repeat it, so it needs its own deduplication.', 'Un efecto externo de la caja: repasar un evento no tiene que repetirlo, así que necesita su propia deduplicación.'));
    }
    k.button('append', 'Append an order', 'Agregá un pedido');
    if (step >= 1) k.button('read', 'Move billing', 'Mové la caja');
    return s;
  };

  // 03 Inside a record: key, value, headers and timestamp, and the address the broker gives it.
  M['inside-record'] = (k) => {
    const { step, state, t, C } = k;
    // The reader can write another key and choose which clock the timestamp keeps: CreateTime, the
    // producer's, or LogAppendTime, the broker's when it appends the record.
    const key = String(state.key || 'order-42').slice(0, 30);
    const append = state.ts === 'LogAppendTime';
    // The key chooses the partition: Murmur2 of its bytes, modulo the three partitions of orders.
    const p = k.murmur2(key) % 3;
    let s = head(k, `INSIDE A RECORD · ${key.toUpperCase()}`, `ADENTRO DE UN MENSAJE · ${key.toUpperCase()}`, [
      ['Four fields, four jobs.', 'Cuatro campos, cuatro trabajos.'],
      ['Context travels with the fact.', 'El contexto viaja con el hecho.'],
      ['The address arrives after the append.', 'La dirección llega después de agregarlo.'],
    ]);
    s += k.box(20, 150, 130, 80, t('Café', 'Café'), t('producer', 'productor'), C.orange, 'producer', t('The producer builds the record and its serializers turn key and value into bytes.', 'El productor arma el mensaje y sus serializers convierten clave y valor en bytes.'));
    s += k.zone(172, 92, 410, 230, t('RECORD', 'MENSAJE'));
    s += k.box(190, 120, 374, 50, t(`key · ${key}`, `clave · ${key}`), t('the entity the fact is about', 'la entidad de la que habla el hecho'), C.orange, 'key', t('The key often names an entity. It chooses the partition and can repeat in many records.', 'La clave suele nombrar una entidad. Elige la partición y puede repetirse en muchos mensajes.'));
    s += k.box(190, 180, 374, 58, t('value', 'valor'), '{"event":"OrderPlaced","eventId":"E42","amount":120}', C.green, 'value', t('The value holds the fact, as bytes. Kafka imposes no format: the consumer must read the one the producer wrote.', 'El valor tiene el hecho, como bytes. Kafka no impone formato: el consumidor tiene que leer el que escribió el productor.'));
    s += k.box(190, 248, 180, 56, t('headers', 'headers'), 'trace-id · schema', C.blue, 'headers', t('Context beside the fact, such as a trace ID. Headers do not choose the partition.', 'Contexto al lado del hecho, como un ID de traza. Los headers no eligen la partición.'));
    s += k.box(384, 248, 180, 56, 'timestamp', append ? '10:42:05 · LogAppendTime' : '10:42:03 · CreateTime', C.blue, 'timestamp', append ? t('With message.timestamp.type=LogAppendTime the broker writes its own time when it appends the record, two seconds after the producer created it here.', 'Con message.timestamp.type=LogAppendTime el broker escribe su propia hora cuando agrega el mensaje, acá dos segundos después de que el productor lo creó.') : t('By default the time the producer created the record; message.timestamp.type can make it the append time.', 'Por defecto la hora en que el productor creó el mensaje; message.timestamp.type puede hacerla la hora de ingreso.'));
    s += k.arrow(150, 190, 170, 190, C.orange) + k.arrow(584, 200, 608, 200, C.green);
    s += k.box(610, 150, 130, 100, 'Broker', `orders · P${p}`, C.green, 'broker', t('The broker appends the record to the partition and only then gives it an offset.', 'El broker agrega el mensaje a la partición y recién ahí le da un offset.'));
    if (step === 2) s += k.box(190, 340, 374, 50, `orders · P${p} · offset 7`, t('given by the broker, after the append', 'lo da el broker, después de agregarlo'), C.green, 'address', t('Topic, partition and offset name a place in the log, not the business fact.', 'Tópico, partición y offset nombran un lugar del log, no el hecho de negocio.'));
    else s += k.txt(377, 370, [t('Kafka keeps key and value as bytes.', 'Kafka guarda clave y valor como bytes.'), t('Which clock does a timestamp describe?', '¿Qué reloj describe un timestamp?')][step], 13, C.muted, 'middle');
    k.field('key', 'Record key', 'Clave', key, 30);
    k.choice('ts', 'Timestamp', 'Timestamp', ['CreateTime', 'LogAppendTime'], append ? 'LogAppendTime' : 'CreateTime');
    return s;
  };

  // 04 One topic, many logs: three partitions, each with its own offsets and its own leader.
  M['topic-partitions'] = (k) => {
    const { step, state, t, C } = k;
    const n = Math.max(1, Math.min(4, Number(state.n) || 3));
    const gap = n > 3 ? 68 : 80;
    let s = head(k, 'ONE TOPIC, MANY LOGS', 'UN TÓPICO, VARIOS LOGS', [
      ['Each partition counts its own offsets.', 'Cada partición cuenta sus propios offsets.'],
      ['Leaders spread the work over the brokers.', 'Los líderes reparten el trabajo entre los brokers.'],
      ['Order holds inside a partition, not across them.', 'El orden vale adentro de una partición, no entre ellas.'],
    ]);
    s += k.box(20, 190, 120, 70, t('Café', 'Café'), t('producer', 'productor'), C.orange, 'cafe', t('The café writes every order to the topic orders; the key of each record chooses its partition.', 'El café escribe cada pedido en el tópico orders; la clave de cada mensaje elige su partición.'));
    for (let p = 0; p < n; p++) {
      const y = 112 + gap * p;
      s += k.log(170, y, 390, t(`orders · P${p}`, `orders · P${p}`), ['E1', 'E2', 'E3', 'E4'].map((label, i) => ({ label, id: `p${p}-${i}`, info: t(`Offset ${i} of P${p}. Other partitions also have an offset ${i}.`, `Offset ${i} de P${p}. Las otras particiones también tienen un offset ${i}.`) })), 'lane' + p, t(`Partition P${p}: an ordered log with offsets of its own, starting at 0.`, `Partición P${p}: un log ordenado con offsets propios, que empiezan en 0.`));
      s += k.line(140, 225, 168, y + 30, C.orange);
      if (step >= 1) {
        s += k.line(560, y + 30, 583, y + 30, C.green, true);
        s += k.box(585, y + 4, 155, 54, `Broker ${(p % 3) + 1}`, t(`leader of P${p}`, `líder de P${p}`), C.green, 'broker' + p, t(`Broker ${(p % 3) + 1} leads P${p}: writes and reads of P${p} go to it.`, `El broker ${(p % 3) + 1} lidera P${p}: las escrituras y lecturas de P${p} van a él.`));
      }
    }
    s += k.txt(380, 444, [t('Offset 4 can exist in P0 and in P1: two different records.', 'El offset 4 puede existir en P0 y en P1: dos mensajes distintos.'), t('More partitions: more files, metadata, replication and recovery work.', 'Más particiones: más archivos, metadatos, replicación y recuperación.'), t('P0 offset 3 is neither before nor after P1 offset 2.', 'P0 offset 3 no está antes ni después de P1 offset 2.')][step], 13, C.muted, 'middle');
    k.range('n', 'Partitions', 'Particiones', 1, 4, n);
    return s;
  };

  // 05 Keys choose a lane: Murmur2 of the key bytes, modulo the partition count.
  M['key-partition'] = (k) => {
    const { step, state, t, C } = k;
    const n = Math.max(1, Math.min(4, Number(state.n) || (step === 2 ? 4 : 3)));
    const key = String(state.key || 'order-42').slice(0, 24);
    const target = k.murmur2(key) % n;
    let s = head(k, 'THE KEY CHOOSES THE LANE', 'LA CLAVE ELIGE EL CARRIL', [
      ['Same bytes, same count, same partition.', 'Mismos bytes, misma cantidad, misma partición.'],
      ['The key decides what stays in order.', 'La clave decide qué queda en orden.'],
      ['Adding partitions moves keys, not old records.', 'Agregar particiones mueve claves, no mensajes viejos.'],
    ]);
    // A long key is cut to fit its box and its record; the whole key is in their detail.
    const cut = (x, max) => (x.length > max ? x.slice(0, max - 1) + '…' : x);
    s += k.box(20, 92, 180, 58, cut(key, 16), t('key · UTF-8 bytes', 'clave · bytes UTF-8'), C.orange, 'key', t(`The producer serializes the key, ${key}; the partitioner hashes those bytes.`, `El productor serializa la clave, ${key}; el partitioner procesa esos bytes.`));
    s += k.arrow(200, 121, 236, 121, C.orange);
    s += k.box(238, 92, 230, 58, `Murmur2 % ${n}`, `= ${target}`, C.blue, 'hash', t('A positive Murmur2 hash of the key bytes, modulo the number of partitions. Same bytes and same count give the same partition.', 'Un hash Murmur2 positivo de los bytes de la clave, módulo la cantidad de particiones. Mismos bytes y misma cantidad dan la misma partición.'));
    // The history was written with up to three partitions; a fourth one starts empty.
    const written = Math.min(n, 3);
    const lanes = Array.from({ length: n }, () => []);
    ['order-42', 'order-1', 'order-2', 'store-1', 'order-42', 'order-1', 'store-3', 'order-2'].forEach((x) => lanes[k.murmur2(x) % written].push(x));
    const gap = n > 3 ? 68 : 80;
    // Once the reader changes the key or the count, the record with that key lands at the end of its
    // partition, with the next offset; the scenes are told without it, and they draw their own records
    // there. A lane shows its last five records, with their real offsets, and then that one.
    const tried = state.key !== undefined || state.n !== undefined;
    const next = lanes[target].length;
    let slot = 0;
    for (let p = 0; p < n; p++) {
      const y = 176 + gap * p;
      const from = Math.max(0, lanes[p].length - 5);
      const shown = lanes[p].slice(from).map((x, i) => ({ label: x, offset: from + i, id: `k${p}-${from + i}`, info: t(`Key ${x}, offset ${from + i} of P${p}.`, `Clave ${x}, offset ${from + i} de P${p}.`) }));
      if (p === target && tried) {
        shown.push({ label: cut(key, 8), offset: next, fill: 'amber', stroke: 'orange', id: 'yours', info: t(`The record with key ${key} goes to P${p}, at offset ${next}: Murmur2 of its bytes, modulo ${n}, gives ${p}.`, `El mensaje con clave ${key} va a P${p}, en el offset ${next}: Murmur2 de sus bytes, módulo ${n}, da ${p}.`) });
        slot = shown.length - 1;
      }
      s += k.txt(160, y + 36, 'P' + p, 14, p === target ? C.orange : C.muted, 'end', 'font-weight="650"');
      s += k.log(180, y, 420, '', shown, 'lane' + p, t(`Partition P${p}: records keep the partition they were written to.`, `Partición P${p}: los mensajes se quedan en la partición donde se escribieron.`));
      if (p === 3 && p !== target) s += k.chip(500, y + 20, t('new, empty', 'nueva, vacía'), C.amber);
    }
    const ty = 176 + gap * target + 30;
    s += k.route([[353, 150], [353, 164], [610, 164], [610, ty], [tried ? 180 + 12 + 69 * slot + 63 : 602, ty]], C.orange, true);
    // Scene 1 told over the key and the count the reader chose.
    if (tried && step === 0)
      k.story([
        { en: `The producer takes the key, ${key}, and serializes it: as text, its UTF-8 bytes.`, es: `El productor toma la clave, ${key}, y la serializa: como texto, sus bytes UTF-8.`, mark: ['key'], at: 'key' },
        { en: `It hashes those bytes with Murmur2, keeps the value positive and takes it modulo the partition count, ${n}. Here that gives ${target}.`, es: `Procesa esos bytes con Murmur2, deja el valor positivo y le aplica el módulo de la cantidad de particiones, ${n}. Acá da ${target}.`, go: [cut(key, 10), 'key', 'hash'], mark: ['hash'] },
        { en: `So the record goes to P${target}, at offset ${next}, after the records already there.`, es: `Así que el mensaje va a P${target}, en el offset ${next}, después de los mensajes que ya estaban.`, go: [cut(key, 10), 'hash', 'yours'], mark: ['lane' + target] },
        { en: `The same bytes and the same count always give the same partition: every event of ${key} lands in P${target}, in the order it was sent.`, es: `Los mismos bytes y la misma cantidad dan siempre la misma partición: cada evento de ${key} cae en P${target}, en el orden en que se envió.`, mark: ['yours'], at: 'yours' },
      ]);
    if (tried) s += k.txt(380, n > 3 ? 456 : 432, t(`Your record with key ${cut(key, 16)} goes to P${target}, at offset ${next}.`, `Tu mensaje con clave ${cut(key, 16)} va a P${target}, en el offset ${next}.`), 13, C.orange, 'middle', 'font-weight="600"');
    k.field('key', 'Record key', 'Clave', key);
    k.range('n', 'Partitions', 'Particiones', 1, 4, n);
    return s;
  };

  // 06 The producer's waiting room: buffer, batches, the I/O thread and the answer.
  M['producer-inside'] = (k) => {
    const { step, state, t, C } = k;
    const per = Math.max(1, Math.min(6, Number(state.n) || 3));
    let s = head(k, 'INSIDE THE PRODUCER', 'ADENTRO DEL PRODUCTOR', [
      ['send() fills a batch; it does not wait.', 'send() llena un batch; no espera.'],
      ['A whole batch travels compressed.', 'Un batch entero viaja comprimido.'],
      ['The answer arrives later, or never.', 'La respuesta llega después, o nunca.'],
    ]);
    s += k.box(20, 128, 140, 80, t('Kitchen app', 'App de cocina'), 'send()', C.orange, 'send', t('send() puts the record in the buffer and returns at once, with a Future.', 'send() deja el mensaje en el buffer y vuelve enseguida, con un Future.'));
    s += k.line(160, 168, 188, 168, C.orange);
    s += k.zone(190, 92, 310, 214, 'BUFFER · buffer.memory');
    s += tray(k, 205, 120, 280, 84, t('batch for P0', 'batch para P0'), ['E1', 'E2'], 'batch', t('Records for the same partition gather in one batch until batch.size or linger.ms. If the buffer fills, send() blocks up to max.block.ms.', 'Los mensajes de la misma partición se juntan en un batch hasta batch.size o linger.ms. Si el buffer se llena, send() se bloquea hasta max.block.ms.'));
    s += tray(k, 205, 214, 280, 80, t('batch for P1', 'batch para P1'), ['E9'], 'batch1', t('Another partition, another batch: it fills and leaves on its own.', 'Otra partición, otro batch: se llena y sale por su cuenta.'));
    if (step >= 1) s += k.chip(392, 128, 'zstd', C.amber);
    s += k.line(500, 168, 558, 168, C.orange);
    s += k.txt(529, 150, t('I/O thread', 'hilo de E/S'), 11, C.muted, 'middle');
    s += k.box(560, 128, 180, 80, 'Broker', t('leader · acks=all', 'líder · acks=all'), C.green, 'broker', t('With acks=all the leader answers once the in-sync replicas have the batch.', 'Con acks=all el líder responde cuando las réplicas in-sync tienen el batch.'));
    if (step === 2) s += k.route([[650, 208], [650, 326], [90, 326], [90, 210]], C.green, true) + k.chip(300, 314, t('answer: Future · callback', 'respuesta: Future · callback'), C.mint) + k.chip(586, 98, 'delivery.timeout.ms', C.panelAlt);
    s += k.metric(230, 398, 12, t('records', 'mensajes'));
    s += k.metric(530, 398, Math.ceil(12 / per), t('network requests', 'pedidos de red'));
    s += k.txt(380, 450, t(`batch of ${per}: fewer requests, longer waits`, `batch de ${per}: menos pedidos de red, más espera`), 13, C.muted, 'middle');
    k.range('n', 'Records per batch', 'Mensajes por batch', 1, 6, per);
    return s;
  };

  // 07 The producer in Java: one KafkaProducer, a ProducerRecord, a Future or a callback.
  M['java-producer'] = (k) => {
    const { step, t, C } = k;
    let s = head(k, 'THE PRODUCER IN JAVA', 'EL PRODUCTOR EN JAVA', [
      ['One producer, shared by every thread.', 'Un productor, compartido por todos los hilos.'],
      ['send() returns a Future at once.', 'send() devuelve un Future enseguida.'],
      ['The result arrives; close() lets the buffer drain.', 'El resultado llega; close() deja vaciar el buffer.'],
      ['The interceptors go first, and the partitioner, last.', 'Primero van los interceptors, y al final, el partitioner.'],
    ]);
    if (step === 3) {
      s += k.zone(136, 88, 246, 118, 'interceptor.classes=Audit,Tracing');
      [
        ['send()', t('your code', 'tu código'), C.orange, 'bsend', t('The call of your code. It is not touched to add a header.', 'La llamada de tu código. No se toca para agregar un header.')],
        ['Audit', t('writes a log', 'anota en un log'), C.blue, 'iaudit', t('A ProducerInterceptor. onSend() gets the record and returns it.', 'Un ProducerInterceptor. onSend() recibe el mensaje y lo devuelve.')],
        ['Tracing', t('adds a header', 'suma un header'), C.blue, 'itracing', t('The second interceptor: it gets what the first one returned.', 'El segundo interceptor: recibe lo que devolvió el primero.')],
        ['Serializers', t('key and value', 'clave y valor'), C.ink, 'iser', t('From objects to bytes.', 'De objetos a bytes.')],
        ['Partitioner', t('if none is named', 'si no hay una'), C.ink, 'ipart', t('It is asked only if the ProducerRecord names no partition.', 'Se le pregunta solo si el ProducerRecord no nombra una partición.')],
        ['Buffer', 'batches', C.green, 'ibuf', t('From here on, the I/O thread sends it.', 'De acá en más, lo manda el hilo de E/S.')],
      ].forEach(([a, b, color, id, info], i) => {
        const x = 20 + 123.2 * i;
        s += k.box(x, 120, 104, 66, a, b, color, id, info);
        if (i < 5) s += k.line(x + 104, 153, x + 121, 153, C.muted);
      });
      s += note(k, 20, 244, 352, 84, 'interceptor.classes', [t('a header in every record, by configuration', 'un header en cada mensaje, por configuración'), t('the order of the list is the order of the calls', 'el orden de la lista es el de las llamadas')], C.blue, 'nint', t('It goes in the configuration of each producer.', 'Va en la configuración de cada productor.'));
      s += note(k, 388, 244, 352, 84, 'ProducerRecord("parcels", 2, "P-881", …)', [t('it goes to partition 2', 'va a la partición 2'), t('the key travels, for compaction and for readers', 'la clave viaja, para la compaction y los lectores')], C.orange, 'npart', t('Topic, partition, key and value.', 'Tópico, partición, clave y valor.'));
      return s;
    }
    s += k.box(20, 104, 150, 52, t('thread 1', 'hilo 1'), '', C.orange, 'thread1', t('A thread of the application.', 'Un hilo de la aplicación.'));
    s += k.box(20, 172, 150, 52, t('thread 2', 'hilo 2'), '', C.orange, 'thread2', t('Another thread: it shares the same producer.', 'Otro hilo: comparte el mismo productor.'));
    s += k.arrow(170, 130, 208, 150, C.orange) + k.arrow(170, 198, 208, 172, C.orange);
    s += k.box(210, 104, 210, 120, '', '', C.orange, 'producer', t('One object per application: it is thread safe, and one shared producer is usually faster than several. The three settings are required: they have no default.', 'Un objeto por aplicación: es seguro entre hilos, y un productor compartido suele ser más rápido que varios. Las tres configuraciones son obligatorias: no tienen valor por defecto.')).replace('aria-label=""', 'aria-label="KafkaProducer"');
    s += k.txt(315, 130, 'KafkaProducer', 16, C.orange, 'middle', 'font-weight="650"') + k.txt(315, 150, t('required:', 'obligatorias:'), 11, C.muted, 'middle');
    ['bootstrap.servers', 'key.serializer', 'value.serializer'].forEach((x, i) => (s += k.txt(315, 168 + 17 * i, x, 12, C.ink, 'middle')));
    s += k.box(210, 240, 210, 56, 'ProducerRecord', t('topic · key · value · headers', 'tópico · clave · valor · headers'), C.orange, 'record', t('Topic and value, and if you want key, partition, timestamp and headers.', 'Tópico y valor, y si querés clave, partición, timestamp y headers.'));
    s += k.arrow(420, 164, 448, 164, C.blue);
    s += k.box(450, 104, 120, 120, t('buffer', 'buffer'), t('batches', 'batches'), C.blue, 'buffer', t('Records wait here until the I/O thread sends them. flush() and close() wait until it is empty.', 'Los mensajes esperan acá hasta que el hilo de E/S los manda. flush() y close() esperan a que se vacíe.'));
    s += k.arrow(570, 164, 598, 164, C.green);
    s += k.box(600, 104, 140, 120, 'Broker', 'orders', C.green, 'broker', t('It stores the batch and answers with the partition and offset of each record.', 'Guarda el batch y responde con la partición y el offset de cada mensaje.'));
    s += k.route([[210, 196], [194, 196], [194, 358], [208, 358]], C.purple, true);
    s += k.box(210, 330, 150, 56, 'Future', t('get() waits', 'get() espera'), C.purple, 'future', t('send() returns it at once. get() blocks the thread until the answer arrives.', 'send() lo devuelve enseguida. get() bloquea el hilo hasta que llega la respuesta.'));
    s += k.box(380, 330, 160, 56, 'Callback', t('on the I/O thread', 'en el hilo de E/S'), C.purple, 'callback', t('Runs later on the I/O thread of the producer, so it must be short.', 'Corre después en el hilo de E/S del productor, así que tiene que ser corto.'));
    s += k.box(560, 330, 180, 56, 'RecordMetadata', t('topic · partition · offset', 'tópico · partición · offset'), C.green, 'meta', t('What a successful send returns: where the record landed.', 'Lo que devuelve un envío exitoso: dónde quedó el mensaje.'));
    s += k.line(670, 224, 670, 328, C.green, true);
    s += k.line(558, 358, 542, 358, C.green) + k.route([[650, 388], [650, 404], [285, 404], [285, 390]], C.green, true);
    if (step === 2) s += k.chip(450, 236, 'flush() · close()', C.amber);
    return s;
  };

  // 08 One stream, independent teams: a group shares the partitions, another group reads them all again.
  M['consumer-groups'] = (k) => {
    const { step, t, C } = k;
    const n = Math.max(1, Math.min(5, Number(k.value('n', step === 0 ? 2 : 4))));
    let s = head(k, 'ONE STREAM, INDEPENDENT TEAMS', 'UN FLUJO, EQUIPOS INDEPENDIENTES', [
      ['Inside a group, each partition has one owner.', 'Adentro de un grupo, cada partición tiene un dueño.'],
      ['Three partitions keep three members busy.', 'Tres particiones ocupan a tres miembros.'],
      ['Another group reads the same history.', 'Otro grupo lee la misma historia.'],
    ]);
    s += topic(k, 245, 235);
    const list = Array.from({ length: n }, (_, i) => {
      const parts = [0, 1, 2].filter((p) => p % n === i);
      return {
        name: t(`Consumer ${i + 1}`, `Consumidor ${i + 1}`),
        sub: parts.length ? parts.map((p) => 'P' + p).join(' · ') : t('idle', 'sin partición'),
        color: parts.length ? C.purple : C.muted,
        id: 'member' + i,
        info: parts.length ? t(`A member of kitchen. It reads ${parts.map((p) => 'P' + p).join(' and ')}; no other member of kitchen does.`, `Un miembro de kitchen. Lee ${parts.map((p) => 'P' + p).join(' y ')}; ningún otro miembro de kitchen lo hace.`) : t('A member with no partition: it waits, and takes over if another member leaves.', 'Un miembro sin partición: espera, y toma el trabajo si otro miembro se va.'),
        parts,
      };
    });
    s += group(k, 525, 215, t('GROUP kitchen', 'GRUPO kitchen'), list, 482, 538);
    if (step === 2) s += group(k, 20, 180, t('GROUP billing', 'GRUPO billing'), [{ name: t('Billing', 'Caja'), sub: 'P0 · P1 · P2', color: C.purple, id: 'billing', info: t('The only member of billing: it reads every partition, with bookmarks of its own.', 'El único miembro de billing: lee todas las particiones, con señaladores propios.'), parts: [0, 1, 2] }], 243, 187);
    k.range('n', 'Consumers in kitchen', 'Consumidores en kitchen', 1, 5, n);
    return s;
  };

  // 09 A bookmark, not a receipt: the position in memory, the committed offset, the lag.
  M['offset-lag'] = (k) => {
    const { step, t, C } = k;
    const count = Math.min(6, Math.max(1, k.value('count', 6)));
    const pos = Math.min(count, k.value('pos', 3));
    const commit = Math.min(count, k.value('commit', 3));
    const at = (o) => 71.5 + 69 * o;
    let s = head(k, 'A BOOKMARK, NOT A RECEIPT', 'UN SEÑALADOR, NO UN RECIBO', [
      ['The commit is where to resume.', 'El commit es dónde seguir.'],
      ['Lag counts offsets, not time.', 'El lag cuenta offsets, no tiempo.'],
      ['A valid bookmark wins over the reset policy.', 'Un señalador válido le gana a la política de reinicio.'],
      ['Four numbers, and a way back.', 'Cuatro números, y una forma de volver.'],
    ]);
    if (step === 3) {
      s += k.log(30, 112, 500, '', ['13:50', '13:58', '14:00', '14:02', '14:05', '14:09'].map((label, i) => ({ label, offset: 40 + i, id: 'h' + i, info: t(`Offset ${40 + i}, written at ${label}.`, `Offset ${40 + i}, escrito a las ${label}.`) })), 'hours', t('Partition P0, with the hour of each record. What came before 40, retention deleted.', 'La partición P0, con la hora de cada mensaje. Lo anterior al 40 lo borró la retention.'));
      s += `<rect x="456" y="121" width="59" height="43" rx="6" fill="none" stroke="${C.muted}" stroke-dasharray="4 4"/>` + k.txt(485.5, 140, t('end', 'fin'), 12, C.muted, 'middle') + k.txt(485.5, 155, 46, 10, C.muted, 'middle');
      k.details('four', t('beginningOffsets() gives 40, committed() 43, position() 44 and endOffsets() 46, the one after the last.', 'beginningOffsets() da 40, committed() 43, position() 44 y endOffsets() 46, el siguiente al último.'));
      s += `<g class="selectable" tabindex="0" role="button" aria-label="${t('The four numbers', 'Los cuatro números')}" data-node="four"><rect x="14" y="178" width="530" height="98" rx="10" fill="none" stroke="none"/>` + k.marker(at(0), 182, 'beginningOffsets()', C.blue) + k.marker(at(4), 182, 'position()', C.purple) + k.marker(at(3), 236, 'committed()', C.green) + k.marker(at(6), 236, 'endOffsets()', C.blue) + '</g>';
      s += k.box(560, 112, 180, 61, t('Kitchen', 'Cocina'), t('group kitchen', 'grupo kitchen'), C.purple, 'consumer', t('The consumer of the kitchen.', 'El consumidor de la cocina.'));
      s += note(k, 20, 306, 232, 84, '--to-datetime', ['kafka-consumer-groups.sh', t('with the group stopped', 'con el grupo detenido')], C.blue, 'ntool', t('kafka-consumer-groups.sh --reset-offsets --to-datetime, with --dry-run first and --execute after that.', 'kafka-consumer-groups.sh --reset-offsets --to-datetime, primero con --dry-run y después con --execute.'));
      s += note(k, 264, 306, 232, 84, 'offsetsForTimes()', [t('the first offset from that hour on', 'el primer offset desde esa hora'), t('then seek(), in your code', 'después seek(), en tu código')], C.purple, 'ncode', t('One answer for each partition.', 'Una respuesta por cada partición.'));
      s += note(k, 508, 306, 232, 84, t('With no bookmark', 'Sin señalador'), [t('7 days with no members: it goes', '7 días sin miembros: se va'), t('auto.offset.reset=none: it stops', 'auto.offset.reset=none: para')], C.red, 'nlost', t('offsets.retention.minutes is 10080 by default: 7 days, from the moment when the group has no members.', 'offsets.retention.minutes vale 10080 por defecto: 7 días, desde que el grupo se queda sin miembros.'));
      return s;
    }
    const recs = Array.from({ length: count }, (_, i) => ({ label: 'E' + (i + 1), id: 'r' + i, gone: step === 2 && i === 4, info: t(`Offset ${i} of P0.`, `Offset ${i} de P0.`) }));
    s += k.log(30, 112, 500, 'orders · P0', recs, 'p0', t('Partition P0 of orders, read by the group kitchen.', 'La partición P0 de orders, que lee el grupo kitchen.'));
    s += `<rect x="${42 + 69 * count}" y="121" width="59" height="43" rx="6" fill="none" stroke="${C.muted}" stroke-dasharray="4 4"/>` + k.txt(at(count), 140, t('end', 'fin'), 12, C.muted, 'middle') + k.txt(at(count), 155, count, 10, C.muted, 'middle');
    s += k.marker(at(pos), 182, `${t('position', 'posición')} ${pos}`, C.purple);
    s += k.marker(at(commit), 236, `${t('committed', 'confirmado')} ${commit}`, C.green);
    if (commit < count) s += k.line(at(commit), 300, at(count) - 4, 300, C.blue) + k.txt((at(commit) + at(count)) / 2, 292, `lag ${count - commit}`, 12, C.blue, 'middle', 'font-weight="650"');
    s += k.line(530, 142, 558, 142, C.purple);
    s += k.box(560, 112, 180, 61, t('Kitchen', 'Cocina'), t('group kitchen', 'grupo kitchen'), C.purple, 'consumer', t('The consumer of the kitchen. Its position lives in memory; only a commit survives a restart.', 'El consumidor de la cocina. Su posición vive en memoria; solo un commit sobrevive a un reinicio.'));
    s += k.metric(650, 262, count - commit, t('offset lag', 'lag en offsets'), C.blue);
    s += k.cyl(40, 336, 340, 80, '__consumer_offsets', `kitchen · orders-0 → ${commit}`, C.green, 'offsets', t('An internal topic: for each group and partition, the next offset to read.', 'Un tópico interno: para cada grupo y partición, el próximo offset a leer.'));
    k.button('read', 'Poll one', 'Leé uno');
    k.button('commit', 'Commit position', 'Confirmá la posición');
    return s;
  };

  // 10 The consumer loop: subscribe, poll, process, commit, on one thread.
  M['consumer-loop'] = (k) => {
    const { step, t, C } = k;
    const count = Math.min(6, Math.max(1, k.value('count', 6)));
    const pos = Math.min(count, k.value('pos', step === 2 ? 1 : 3));
    const commit = Math.min(count, k.value('commit', 3));
    let s = head(k, 'THE CONSUMER LOOP', 'EL BUCLE DEL CONSUMIDOR', [
      ['poll, process, commit: in that order.', 'poll, procesar, commit: en ese orden.'],
      ['One thread owns the consumer.', 'Un solo hilo es dueño del consumidor.'],
      ['Commit and seek, on purpose.', 'Commit y seek, a propósito.'],
      ['The consumer asks, and the broker says when.', 'El consumidor pide, y el broker dice cuándo.'],
    ]);
    if (step === 3) {
      s += area(k, 20, 88, 350, 152, t('ZONE A', 'ZONA A'), 'zoneA', t('One data center, or one availability zone.', 'Un centro de datos, o una zona de disponibilidad.'));
      s += area(k, 390, 88, 350, 152, t('ZONE B', 'ZONA B'), 'zoneB', t('Traffic between the two zones costs money.', 'El tráfico entre las dos zonas cuesta plata.'));
      s += k.box(120, 118, 150, 60, 'Broker 1', t('leader of P0', 'líder de P0'), C.green, 'zleader', t('By default, every read goes to the leader.', 'Por defecto, todas las lecturas van al líder.'));
      s += k.box(404, 118, 150, 60, 'Broker 2', t('copy of P0', 'copia de P0'), C.green, 'zfollower', t('A replica of P0 in the zone of the consumer.', 'Una réplica de P0 en la zona del consumidor.'));
      s += k.box(576, 118, 150, 60, t('Consumer', 'Consumidor'), 'client.rack=B', C.purple, 'zconsumer', t('It says in which zone it is.', 'Dice en qué zona está.'));
      s += k.line(270, 148, 401, 148, C.green) + k.line(554, 148, 573, 148, C.purple) + k.route([[195, 180], [195, 222], [700, 222], [700, 181]], C.muted, true);
      s += note(k, 20, 260, 232, 84, 'fetch.min.bytes', [t('the broker waits for more data', 'el broker espera más datos'), t('up to fetch.max.wait.ms: 500 ms', 'hasta fetch.max.wait.ms: 500 ms')], C.blue, 'nmin', t('1 byte by default: the broker answers as soon as there is something.', '1 byte por defecto: el broker contesta apenas hay algo.'));
      s += note(k, 264, 260, 232, 84, 'max.partition.fetch.bytes', [t('1 MB by default', '1 MB por defecto'), t('a larger batch comes all the same', 'un batch más grande llega igual')], C.blue, 'nmax', t('A soft limit, for each partition of a fetch.', 'Un límite blando, para cada partición de un fetch.'));
      s += note(k, 508, 260, 232, 84, 'client.rack', [t('the consumer: in which zone it is', 'el consumidor: en qué zona está'), t('replica.selector.class: the broker', 'replica.selector.class: el broker')], C.purple, 'nrack', t('By default the selector always gives the leader, so client.rack alone changes nothing.', 'Por defecto el selector da siempre el líder, así que client.rack solo no cambia nada.'));
      return s;
    }
    s += k.log(30, 112, 430, 'orders · P0', Array.from({ length: count }, (_, i) => ({ label: 'E' + (i + 1), id: 'r' + i })), 'p0', t('Partition P0 of orders, assigned to this consumer by its group.', 'La partición P0 de orders, que el grupo le asignó a este consumidor.'));
    s += k.marker(71.5 + 69 * pos, 182, `${t('position', 'posición')} ${pos}`, C.purple);
    s += k.line(488, 142, 464, 142, C.blue, true);
    s += k.box(490, 112, 250, 61, 'subscribe(orders)', t('the group assigns P0', 'el grupo le asigna P0'), C.blue, 'subscribe', t('subscribe() joins the group, which assigns partitions. assign() would name them, with no group balancing.', 'subscribe() entra al grupo, que asigna particiones. assign() las nombraría, sin reparto del grupo.'));
    s += area(k, 30, 236, 430, 120, t('LOOP THREAD', 'HILO DEL BUCLE'), 'thread', t('The only thread that may use the consumer: KafkaConsumer is not thread safe.', 'El único hilo que puede usar el consumidor: KafkaConsumer no es seguro entre hilos.'));
    s += k.box(50, 272, 110, 50, 'poll()', 'max.poll.records', C.purple, 'poll', t('Fetches up to max.poll.records records. Rebalance callbacks also run inside it.', 'Trae hasta max.poll.records mensajes. Los callbacks de rebalance también corren adentro.'));
    s += k.line(160, 297, 188, 297, C.muted);
    s += k.box(190, 272, 110, 50, t('process', 'procesar'), t('your code', 'tu código'), C.ink, 'process', t('The work of the application. Too long between two polls, and the group takes the partitions away.', 'El trabajo de la aplicación. Si tarda demasiado entre dos polls, el grupo le saca las particiones.'));
    s += k.line(300, 297, 328, 297, C.muted);
    s += k.box(330, 272, 110, 50, 'commit', t('next offset', 'próximo offset'), C.green, 'commit', t('Saves the next offset to read, after processing.', 'Guarda el próximo offset a leer, después de procesar.'));
    s += k.route([[385, 322], [385, 342], [105, 342], [105, 324]], C.muted);
    s += k.line(440, 297, 488, 297, C.green);
    s += k.cyl(490, 262, 250, 76, '__consumer_offsets', `kitchen · P0 → ${commit}`, C.green, 'offsets', t('Where the group keeps its committed offsets: a restart resumes from here.', 'Donde el grupo guarda sus committed offsets: un reinicio sigue desde acá.'));
    if (step >= 1) {
      s += k.box(490, 372, 250, 56, t('another thread', 'otro hilo'), 'wakeup()', C.blue, 'other', t('The one call another thread may make: wakeup() makes a waiting poll() throw WakeupException.', 'La única llamada que puede hacer otro hilo: wakeup() hace que un poll() que espera lance WakeupException.'));
      s += k.route([[490, 400], [80, 400], [80, 324]], C.blue, true);
      s += k.chip(300, 244, 'max.poll.interval.ms', C.panelAlt);
    }
    k.button('read', 'Poll one', 'Leé uno');
    k.button('commit', 'Commit position', 'Confirmá la posición');
    return s;
  };

  // 11 When the team changes: the coordinator, heartbeats, and partitions that move.
  M['team-change'] = (k) => {
    const { step, state, t, C } = k;
    const n = Math.max(1, Math.min(5, Number(k.value('n', 3))));
    let s = head(k, 'WHEN THE TEAM CHANGES', 'CUANDO CAMBIA EL EQUIPO', [
      ['A rebalance moves only what must move.', 'Un rebalance mueve solo lo que hace falta.'],
      ['Alive is not the same as progressing.', 'Estar vivo no es lo mismo que avanzar.'],
      ['Know which protocol you run.', 'Sabé qué protocolo corrés.'],
      ['The deal, and the move.', 'El reparto, y el cambio.'],
    ]);
    if (step === 3) {
      const deal = (x, title, id, parts, line, info) => {
        s += area(k, x, 88, 350, 150, title, id, info);
        parts.forEach((p, i) => (s += `<rect x="${x + 14 + 109 * i}" y="120" width="104" height="66" rx="10" fill="${C.white}" stroke="${p ? C.purple : C.muted}" stroke-width="1.5"/>` + k.txt(x + 66 + 109 * i, 146, t('Consumer ', 'Consumidor ') + (i + 1), 12, p ? C.purple : C.muted, 'middle', 'font-weight="650"') + k.txt(x + 66 + 109 * i, 168, p || t('nothing', 'nada'), 12, p ? C.ink : C.red, 'middle')));
        s += k.txt(x + 175, 216, line, 12, C.ink, 'middle');
      };
      deal(20, 'RangeAssignor', 'range', ['A0 B0 C0 D0', '', ''], t('topic by topic, and always from the first', 'tópico por tópico, y siempre desde el primero'), t('Four topics, A to D, of one partition each.', 'Cuatro tópicos, de A a D, de una partición cada uno.'));
      deal(390, 'RoundRobinAssignor', 'robin', ['A0 D0', 'B0', 'C0'], t('all the partitions together', 'todas las particiones juntas'), t('The same four topics. The sticky ones also share them out like this.', 'Los mismos cuatro tópicos. Los sticky también los reparten así.'));
      s += k.txt(20, 274, t('COOPERATIVESTICKYASSIGNOR · A NEW MEMBER JOINS', 'COOPERATIVESTICKYASSIGNOR · ENTRA UN MIEMBRO NUEVO'), 11, C.muted, 'start', 'letter-spacing="1.5" font-weight="700"');
      s += note(k, 20, 290, 340, 92, t('First rebalance', 'Primer rebalance'), [t('Consumer 1 lets go of P2', 'el Consumidor 1 suelta P2'), t('and goes on reading P0', 'y sigue leyendo P0')], C.blue, 'round1', t('A partition cannot be given while someone still has it.', 'Una partición no se puede dar mientras alguien todavía la tiene.'));
      s += k.line(360, 336, 397, 336, C.blue);
      s += note(k, 400, 290, 340, 92, t('Second rebalance', 'Segundo rebalance'), [t('Consumer 3 gets P2', 'el Consumidor 3 recibe P2'), t('and nobody else stopped', 'y nadie más paró')], C.blue, 'round2', t('Two short rounds, instead of one that stops everyone.', 'Dos vueltas cortas, en vez de una que para a todos.'));
      return s;
    }
    s += topic(k, 245, 235);
    const member = (i, parts, extra = {}) => ({
      name: t(`Consumer ${i + 1}`, `Consumidor ${i + 1}`),
      sub: parts.length ? parts.map((p) => 'P' + p).join(' · ') : t('idle', 'sin partición'),
      color: parts.length ? C.purple : C.muted,
      id: 'member' + i,
      info: t('A member of kitchen. It owns its partitions until the group moves them.', 'Un miembro de kitchen. Sus particiones son suyas hasta que el grupo las mueve.'),
      parts,
      ...extra,
    });
    let list = Array.from({ length: n }, (_, i) => member(i, [0, 1, 2].filter((p) => p % n === i)));
    // Scene 2 as told: consumer 2 stopped sending heartbeats, and consumer 1 took P1.
    if (step === 1 && state.n === undefined) list = [member(0, [0, 1]), member(1, [], { sub: t('no heartbeats', 'sin heartbeats'), color: C.red, gone: true }), member(2, [2])];
    if (step === 2) list[0].sub += t(' · leader', ' · líder');
    s += group(k, 525, 215, t('GROUP kitchen', 'GRUPO kitchen'), list, 482, 538);
    const bottom = 126 + 58 * list.length;
    s += k.box(245, 372, 235, 58, t('Group coordinator', 'Coordinador del grupo'), t('a broker', 'un broker'), C.blue, 'coordinator', t('A broker that keeps the members of the group, receives their heartbeats and runs each rebalance.', 'Un broker que lleva los miembros del grupo, recibe sus heartbeats y conduce cada rebalance.'));
    s += k.route(bottom < 390 ? [[632, bottom], [632, 401], [484, 401]] : [[525, 401], [484, 401]], C.blue, true);
    s += k.chip(250, 342, [t('join · rebalance', 'entra · rebalance'), t('heartbeats', 'heartbeats'), 'group.protocol'][step], C.panelAlt);
    k.range('n', 'Members', 'Miembros', 1, 5, n);
    return s;
  };

  // 12 Copies that follow a leader: three replicas of P0, the ISR, the high watermark, a new leader.
  M['replica-set'] = (k) => {
    const { step, t, C } = k;
    // Scene 4: six partitions of three replicas. Who leads each one, after Broker 3 came back, and a broker that is new.
    if (step === 3) {
      let s = k.heading(t('COPIES THAT FOLLOW A LEADER', 'COPIAS QUE SIGUEN A UN LÍDER'), t('The leads go back; the partitions do not move.', 'Los liderazgos vuelven; las particiones no se mueven.'));
      const lead = [0, 1, 0, 0, 1, 1], first = [0, 1, 2, 0, 1, 2];
      for (let b = 0; b < 4; b++) {
        const x = 20 + 183 * b, n = lead.filter((l) => l === b).length;
        s += area(k, x, 92, 171, 176, 'BROKER ' + (b + 1), 'b' + (b + 1), b === 3 ? t('A new broker: it has no partition until you move one to it.', 'Un broker nuevo: no tiene ninguna partición hasta que le muevas una.') : t(`Broker ${b + 1} has a replica of the six partitions, and leads ${n}.`, `El Broker ${b + 1} tiene una réplica de las seis particiones, y lidera ${n}.`));
        if (b === 3) { s += k.txt(x + 85, 190, t('empty', 'vacío'), 15, C.muted, 'middle'); continue; }
        for (let p = 0; p < 6; p++) {
          const cx = x + 13 + 50 * (p % 3), cy = 126 + 54 * Math.floor(p / 3), l = lead[p] === b, want = !l && first[p] === b;
          s += `<rect x="${cx}" y="${cy}" width="45" height="44" rx="7" fill="${l ? C.mint : C.white}" stroke="${l ? C.green : want ? C.blue : C.line}" stroke-width="${l || want ? 2 : 1}"${want ? ' stroke-dasharray="4 3"' : ''}/>` + k.txt(cx + 22.5, cy + 19, 'P' + p, 13, l ? C.green : C.muted, 'middle', 'font-weight="650"') + k.txt(cx + 22.5, cy + 34, l ? t('leads', 'lidera') : want ? t('first', 'primera') : t('copy', 'copia'), 10, want ? C.blue : C.muted, 'middle');
        }
        s += k.txt(x + 85, 255, t(`leads ${n}`, `lidera ${n}`), 12, n ? C.green : C.red, 'middle', 'font-weight="650"');
      }
      s += note(k, 20, 290, 352, 90, 'Preferred leader', [t('the first in the list of replicas', 'la primera en la lista de réplicas'), t('P2: 3, 1, 2. Its lead goes back to Broker 3', 'P2: 3, 1, 2. Su liderazgo vuelve al Broker 3')], C.blue, 'pref', t('auto.leader.rebalance.enable is true by default. kafka-leader-election.sh does it at once.', 'auto.leader.rebalance.enable es true por defecto. kafka-leader-election.sh lo hace en el momento.'));
      s += note(k, 388, 290, 352, 90, 'kafka-reassign-partitions.sh', [t('you say which replica goes to which broker', 'vos decís qué réplica va a qué broker'), t('it copies the log, and then lets the old one go', 'copia el log, y después suelta la vieja')], C.green, 'move', t('It can be limited, so that the copy does not take the whole network.', 'Se puede limitar, para que la copia no ocupe toda la red.'));
      return s;
    }
    const none = t('none', 'ninguno');
    const fail = ['Broker 1', 'Broker 2', 'Broker 3'].indexOf(k.value('fail', none));
    // Scene by scene: the copies each broker holds, and who left the ISR in the scene before.
    const held = [[4, 4, 4], [5, 5, 4], [5, 5, 5]][step];
    const out = step === 2 ? [2] : [];
    if (fail >= 0 && !out.includes(fail)) out.push(fail);
    const isr = [0, 1, 2].filter((i) => !out.includes(i));
    const leader = isr.length ? isr[0] : 0;
    const hw = Math.min(...isr.map((i) => held[i]));
    let s = head(k, 'COPIES THAT FOLLOW A LEADER', 'COPIAS QUE SIGUEN A UN LÍDER', [
      ['Three copies of one partition, one leader.', 'Tres copias de una partición, un líder.'],
      ['Committed means every ISR copy has it.', 'Confirmado quiere decir que lo tienen todas las copias del ISR.'],
      ['A new leader comes from the ISR.', 'Un líder nuevo sale del ISR.'],
    ]);
    s += k.box(20, 118, 100, 61, t('Café', 'Café'), t('producer', 'productor'), C.orange, 'cafe', t('The café writes to the leader of P0, and only to the leader.', 'El café escribe en el líder de P0, y solo en el líder.'));
    s += k.route([[120, 148], [130, 148], [130, 148 + 92 * leader], [138, 148 + 92 * leader]], C.orange);
    for (let i = 0; i < 3; i++) {
      const y = 118 + 92 * i;
      const down = out.includes(i);
      const role = down ? (fail === i ? t('stopped', 'detenido') : t('out of the ISR', 'fuera del ISR')) : i === leader ? t('leader', 'líder') : t('follower', 'follower');
      s += k.box(140, y, 120, 61, `Broker ${i + 1}`, role, down ? C.red : C.green, 'broker' + i, t(`Broker ${i + 1} holds one copy of orders P0.`, `El broker ${i + 1} guarda una copia de orders P0.`));
      s += k.log(280, y, 440, '', Array.from({ length: held[i] }, (_, j) => ({ label: 'E' + (j + 1) })), 'replica' + i, t(`The copy of P0 on Broker ${i + 1}: the same records, in the same order, as the leader.`, `La copia de P0 en el broker ${i + 1}: los mismos mensajes, en el mismo orden, que el líder.`));
      if (fail === i) s += k.cross(244, y + 30);
      if (i !== leader && !down) s += k.route([[720, 148 + 92 * leader], [738, 148 + 92 * leader], [738, y + 30], [722, y + 30]], C.green, true);
    }
    const x = 287 + 69 * hw;
    s += `<path d="M${x} 110V372" stroke="${C.blue}" stroke-width="2" stroke-dasharray="4 4"/>` + k.txt(x, 104, `high watermark ${hw}`, 11, C.blue, 'middle', 'font-weight="650"');
    s += k.txt(20, 220, 'ISR', 12, C.muted, 'start', 'font-weight="700" letter-spacing="1.5"') + k.txt(20, 240, isr.map((i) => 'B' + (i + 1)).join(' · '), 13, C.green);
    if (step === 2) s += k.box(20, 390, 240, 54, t('KRaft controller', 'Controlador KRaft'), t('elects leaders from the ISR', 'elige líderes del ISR'), C.blue, 'controller', t('The controller quorum keeps the metadata, and picks a new leader from the ISR when the leader is lost.', 'El quórum de controladores guarda los metadatos, y elige un líder nuevo del ISR cuando se pierde el líder.'));
    else s += k.txt(380, 420, [t('Replication factor 3: three copies of one partition.', 'Replication factor 3: tres copias de una partición.'), t('Copies on one machine share the fate of that machine.', 'Las copias en una sola máquina comparten la suerte de esa máquina.')][step], 13, C.muted, 'middle');
    // Scene 1 told over the broker the reader stopped: who leads, who copies, who left the ISR.
    if (step === 0 && fail >= 0) {
      const name = (i) => `Broker ${i + 1}`, listEn = isr.map(name).join(' and '), listEs = isr.map(name).join(' y ');
      const cy = (i) => 148.5 + 92 * i, follower = isr.find((i) => i !== leader);
      const beats = [
        { en: `orders P0 has three copies, on three brokers. ${name(fail)} is stopped: its copy no longer follows, and the ISR is now ${listEn}.`, es: `orders P0 tiene tres copias, en tres brokers. ${name(fail)} está detenido: su copia ya no sigue al líder, y el ISR queda en ${listEs}.`, mark: ['replica0', 'replica1', 'replica2'], at: 'broker' + fail },
        { en: `The leader is ${name(leader)}${fail === 0 ? ', elected from the ISR because Broker 1 is stopped' : ''}: the writes of the café go to it.`, es: `El líder es ${name(leader)}${fail === 0 ? ', elegido del ISR porque Broker 1 está detenido' : ''}: las escrituras del café van a él.`, go: ['E5', 'cafe', [597.5, cy(leader)]], add: [['rec', 568, 127 + 92 * leader, 'E5', '4', 'orange']] },
      ];
      if (follower !== undefined)
        beats.push({ en: `${name(follower)} fetches from the leader and appends E5. ${name(fail)} copies nothing until it comes back and catches up.`, es: `${name(follower)} trae del líder y agrega E5. ${name(fail)} no copia nada hasta que vuelva y se ponga al día.`, go: ['E5', [597.5, cy(leader)], [597.5, cy(follower)], 'green'], add: [['rec', 568, 127 + 92 * follower, 'E5', '4', 'green']], mark: ['replica' + follower] });
      k.story(beats);
    }
    k.choice('fail', 'Stopped broker', 'Broker detenido', [none, 'Broker 1', 'Broker 2', 'Broker 3'], fail >= 0 ? `Broker ${fail + 1}` : none);
    return s;
  };

  // 13 What does saved mean: acks, the ISR and min.insync.replicas decide whether a write is accepted.
  M['acks-isr'] = (k) => {
    const { step, state, t, C } = k;
    const acks = String(k.value('acks', 'all'));
    const n = Math.max(1, Math.min(3, Number(k.value('n', step === 0 ? 3 : 2))));
    const ok = acks !== 'all' || n >= 2;
    let s = head(k, 'WHAT DOES SAVED MEAN?', '¿QUÉ QUIERE DECIR GUARDADO?', [
      ['acks says when the leader answers.', 'acks dice cuándo responde el líder.'],
      ['acks=all needs a floor of copies.', 'acks=all necesita un piso de copias.'],
      ['A refused write beats a lost one.', 'Una escritura rechazada es mejor que una perdida.'],
    ]);
    s += k.box(20, 190, 130, 70, t('Café', 'Café'), `acks=${acks}`, C.orange, 'producer', t('The producer chooses with acks when the leader may answer.', 'El productor elige con acks cuándo puede responder el líder.'));
    s += k.line(150, 210, 296, 152, C.orange);
    if (acks !== '0') s += k.line(298, 172, 152, 238, ok ? C.green : C.red, true);
    for (let i = 0; i < 3; i++) {
      const y = 118 + 92 * i;
      const down = i >= n;
      s += k.box(300, y, 200, 61, `Broker ${i + 1}`, down ? t('stopped: out of the ISR', 'detenido: fuera del ISR') : i === 0 ? t('leader · in the ISR', 'líder · en el ISR') : t('follower · in the ISR', 'follower · en el ISR'), down ? C.red : C.green, 'broker' + i, t(`Broker ${i + 1}: one copy of orders P0.`, `Broker ${i + 1}: una copia de orders P0.`));
      if (down) s += k.cross(478, y + 30);
      else if (i > 0) s += k.route([[500, 148], [520, 148], [520, y + 30], [502, y + 30]], C.green, true);
    }
    s += area(k, 550, 104, 190, 150, t('TOPIC orders', 'TÓPICO orders'), 'config', t('The settings that decide whether a write with acks=all is accepted.', 'La configuración que decide si se acepta una escritura con acks=all.'));
    s += k.chip(566, 136, `acks=${acks}`, C.amber) + k.chip(566, 168, `ISR: ${n}`, C.mint);
    if (step >= 1) s += k.chip(566, 200, 'min.insync.replicas=2', C.panelAlt);
    const verdict = acks === '0' ? [t('no answer', 'sin respuesta'), t('nobody confirms it', 'nadie lo confirma'), C.muted] : ok ? [t('accepted', 'aceptada'), acks === '1' ? t('by the leader alone', 'solo por el líder') : t(`${n} copies in the ISR`, `${n} copias en el ISR`), C.green] : ['NotEnoughReplicas', t('refused, and visible', 'rechazada, y visible'), C.red];
    s += k.box(550, 290, 190, 70, verdict[0], verdict[1], verdict[2], 'result', t('What the producer learns about this write.', 'Lo que el productor sabe de esta escritura.'));
    s += k.txt(380, 430, [t('An acknowledgment is about storage, not processing.', 'Una confirmación habla de guardar, no de procesar.'), t('acks=all asks min.insync.replicas copies in the ISR.', 'acks=all pide min.insync.replicas copias en el ISR.'), t('It is not a backup: recovery needs copies of its own.', 'No es un backup: recuperar necesita copias propias.')][step], 13, C.muted, 'middle');
    // Scenes 2 and 3 told over the acks and the in-sync replicas the reader chose.
    if (step >= 1 && (state.acks !== undefined || state.n !== undefined)) {
      const isr = Array.from({ length: n }, (_, i) => 'broker' + i);
      const beats = [
        { en: `The topic sets min.insync.replicas=2, and the ISR has ${n === 1 ? 'one copy, the leader' : n + ' copies'}. The producer sends E6 with acks=${acks}.`, es: `El tópico fija min.insync.replicas=2, y el ISR tiene ${n === 1 ? 'una copia, la del líder' : n + ' copias'}. El productor manda E6 con acks=${acks}.`, mark: ['config', ...isr], at: 'config' },
      ];
      if (acks === '0')
        beats.push(
          { en: 'With acks=0 the producer waits for no answer: E6 leaves, and nobody confirms it, whatever the ISR.', es: 'Con acks=0 el productor no espera ninguna respuesta: E6 sale, y nadie lo confirma, sea cual sea el ISR.', go: ['E6', 'producer', 'broker0', 'red'] },
          { en: 'If E6 never arrives, the producer does not learn it.', es: 'Si E6 nunca llega, el productor no se entera.', mark: ['result'], at: 'result' },
        );
      else if (acks === '1')
        beats.push(
          { en: 'E6 reaches the leader. With acks=1 the floor of copies does not apply: the leader answers as soon as it writes E6.', es: 'E6 llega al líder. Con acks=1 el piso de copias no se aplica: el líder responde apenas escribe E6.', go: ['E6', 'producer', 'broker0'], mark: ['broker0'] },
          { en: n > 1 ? 'The answer arrives before the followers copy E6: if the leader fails now, an acknowledged write can be lost.' : 'The answer arrives with no other copy of E6: if this broker fails, an acknowledged write can be lost.', es: n > 1 ? 'La respuesta llega antes de que los followers copien E6: si el líder cae ahora, una escritura confirmada se puede perder.' : 'La respuesta llega sin ninguna otra copia de E6: si este broker cae, se puede perder una escritura confirmada.', go: ['acks=1', 'broker0', 'producer', 'green'], mark: ['result'] },
        );
      else if (ok)
        beats.push(
          { en: `E6 reaches the leader, and the ${n - 1 === 1 ? 'follower' : 'followers'} in the ISR copy it.`, es: `E6 llega al líder, y ${n - 1 === 1 ? 'el follower' : 'los followers'} del ISR lo copian.`, go: ['E6', 'producer', 'broker0'], mark: isr },
          { en: `${n} copies in the ISR reach the floor of two: the leader answers. The acknowledgment is about storage, not processing.`, es: `${n} copias en el ISR alcanzan el piso de dos: el líder responde. La confirmación habla de guardar, no de procesar.`, go: ['acks=all', 'broker0', 'producer', 'green'], mark: ['result'] },
        );
      else
        beats.push(
          { en: 'E6 reaches the leader with acks=all. The ISR has one copy, below the floor of two: the write fails with NotEnoughReplicas.', es: 'E6 llega al líder con acks=all. El ISR tiene una copia, por debajo del piso de dos: la escritura falla con NotEnoughReplicas.', go: ['E6', 'producer', 'broker0', 'red'], mark: ['broker0'] },
          { en: 'The refusal is visible, and nothing gets acknowledged that only one copy holds.', es: 'El rechazo se ve, y no se confirma nada que tenga una sola copia.', mark: ['result'], at: 'result' },
        );
      k.story(beats);
    }
    k.range('n', 'In-sync replicas', 'Réplicas in-sync', 1, 3, n);
    k.choice('acks', 'acks', 'acks', ['0', '1', 'all'], acks);
    return s;
  };

  // 14 Retry or give up: retriable errors, size limits on two sides, and a record nobody can read.
  M['errors-dlq'] = (k) => {
    const { step, state, t, C } = k;
    // The size of the record, chosen by the reader, against max.request.size, 1 MB by default: a bigger
    // record fails in the producer itself, with a permanent error that no retry fixes.
    const size = Math.max(100, Math.min(2000, Number(state.size) || 300));
    const permanent = size > 1024;
    let s = head(k, 'RETRY OR GIVE UP', 'REINTENTAR O RENDIRSE', [
      ['Some errors pass if you wait.', 'Algunos errores pasan si esperás.'],
      ['Too large, in two places.', 'Demasiado grande, en dos lugares.'],
      ['One bad record blocks its partition.', 'Un mensaje malo bloquea su partición.'],
    ]);
    s += k.box(20, 112, 140, 64, t('Kitchen app', 'App de cocina'), 'send()', C.orange, 'app', t('The application that sends, and that learns the result in its callback.', 'La aplicación que envía, y que se entera del resultado en su callback.'));
    s += k.line(160, 144, 188, 144, C.orange);
    s += k.box(190, 112, 170, 64, 'KafkaProducer', 'max.request.size', C.orange, 'producer', t('Retries retriable errors by itself until delivery.timeout.ms. Refuses a record bigger than max.request.size before sending.', 'Reintenta solo los retriable errors hasta delivery.timeout.ms. Rechaza un mensaje más grande que max.request.size antes de mandarlo.'));
    s += k.line(360, 144, 388, 144, C.orange);
    s += k.box(390, 112, 170, 64, t('Leader of P0', 'Líder de P0'), 'max.message.bytes', C.green, 'leader', t('Refuses a batch bigger than the max.message.bytes of the topic.', 'Rechaza un batch más grande que el max.message.bytes del tópico.'));
    s += k.line(560, 144, 588, 144, permanent ? C.red : C.green, true);
    s += k.box(590, 112, 150, 64, 'callback', permanent ? 'RecordTooLarge' : t('offset 3', 'offset 3'), permanent ? C.red : C.green, 'callback', t('Where the application learns the result: metadata, or an exception.', 'Donde la aplicación se entera del resultado: metadata, o una excepción.'));
    const recs = ['E39', 'E40', 'E41'].map((label, i) => ({ label, id: 'r' + i, stroke: step === 2 && i === 2 ? 'red' : '', info: step === 2 && i === 2 ? t('Its value is not-a-number: the deserializer of the consumer cannot read it.', 'Su valor es not-a-number: el deserializer del consumidor no lo puede leer.') : '' }));
    if (step >= 1) recs.push({ label: 'E42', id: 'r3' });
    s += k.line(475, 178, 475, 220, C.green);
    s += k.log(190, 226, 550, 'orders · P0', recs, 'p0', t('Partition P0 of orders.', 'La partición P0 de orders.'));
    s += k.line(188, 256, 162, 256, C.purple);
    s += k.box(20, 226, 140, 61, t('Consumer', 'Consumidor'), t('kitchen · poll()', 'cocina · poll()'), C.purple, 'consumer', t('It reads P0. A record it cannot deserialize makes every poll() fail at that offset.', 'Lee P0. Un mensaje que no puede deserializar hace fallar cada poll() en ese offset.'));
    if (step === 2) {
      s += k.marker(369.5, 292, t('position 2', 'posición 2'), C.red);
      s += k.route([[90, 287], [90, 381], [468, 381]], C.orange, true);
      s += k.box(470, 352, 270, 58, t('dead letter topic', 'dead letter topic'), 'orders.dlq', C.green, 'dlq', t('Where a consumer copies a record it decided to skip, to look at it later.', 'Donde un consumidor copia un mensaje que decidió saltear, para revisarlo después.'));
    } else s += k.txt(380, 340, [t('Retriable: NotLeaderOrFollower, timeouts. Permanent: too large, no permission.', 'Retriable: NotLeaderOrFollower, timeouts. Permanentes: muy grande, sin permiso.'), t('Both limits are about 1 MB by default.', 'Los dos límites son de alrededor de 1 MB por omisión.')][step], 13, C.muted, 'middle');
    s += k.chip(20, 184, t(`record of ${size} KB`, `mensaje de ${size} KB`), permanent ? C.ghost : C.mint);
    k.range('size', 'Record size, KB', 'Tamaño del mensaje, KB', 100, 2000, size);
    return s;
  };

  // 15 History has a horizon: segments, retention, and the first offset still readable.
  M['retention-segments'] = (k) => {
    const { step, state, t, C } = k;
    // retention.ms in days, chosen by the reader, against the age of the newest record of the closed
    // segment: 5 days in the first two scenes, 8 in the last. Older than the retention, it is deleted whole.
    const days = Math.max(1, Math.min(10, Number(state.days) || 7));
    const age = step === 2 ? 8 : 5;
    const expired = age > days;
    const at = (o) => 71.5 + 69 * o;
    let s = head(k, 'HISTORY HAS A HORIZON', 'LA HISTORIA TIENE UN HORIZONTE', [
      ['Records go into segments.', 'Los mensajes van a segments.'],
      ['Retention deletes whole segments.', 'La retention borra segments enteros.'],
      ['Recovery must fit inside retention.', 'La recuperación tiene que entrar en la retention.'],
      ['The old segments, in a cheaper place.', 'Los segments viejos, en un lugar más barato.'],
    ]);
    if (step === 3) {
      s += note(k, 20, 88, 352, 76, t('The broker, for who says nothing', 'El broker, para quien no dice nada'), [t('log.retention.hours=168: seven days', 'log.retention.hours=168: siete días'), 'ms > minutes > hours'], C.muted, 'rbroker', t('Three ways to say the same thing. If there are several, the smallest unit rules.', 'Tres formas de decir lo mismo. Si hay varias, manda la unidad más chica.'));
      s += note(k, 388, 88, 352, 76, t('The topic readings', 'El tópico readings'), [t('retention.ms: two years', 'retention.ms: dos años'), t('it rules over the broker', 'le gana al broker')], C.green, 'rtopic', t('What a topic sets for itself rules over the value of the broker.', 'Lo que un tópico fija para sí le gana al valor del broker.'));
      s += area(k, 20, 184, 352, 124, t('DISK OF THE BROKER', 'DISCO DEL BROKER'), 'disk', t('Fast, and expensive. It keeps the active segment and the closed ones of local.retention.ms.', 'Rápido, y caro. Guarda el active segment y los cerrados de local.retention.ms.'));
      [[t('closed', 'cerrado'), C.white, C.muted], [t('closed', 'cerrado'), C.white, C.muted], [t('active', 'activo'), C.mint, C.green]].forEach(([n, f, c], i) => (s += `<rect x="${36 + 108 * i}" y="214" width="100" height="44" rx="7" fill="${f}" stroke="${c}" stroke-width="1.5"/>` + k.txt(86 + 108 * i, 241, n, 12, C.ink, 'middle')));
      s += k.txt(196, 288, t('local.retention.ms: two weeks', 'local.retention.ms: dos semanas'), 12, C.muted, 'middle');
      s += k.line(372, 236, 452, 236, C.orange);
      s += k.cyl(456, 184, 284, 124, t('Remote storage', 'Almacenamiento remoto'), t('closed segments, up to two years', 'segments cerrados, hasta dos años'), C.orange, 'remote', t('Cheap and slower: S3 or something like it. Only closed segments go there. The brokers need remote.log.storage.system.enable=true, and the topic remote.storage.enable=true.', 'Barato y más lento: S3 o algo así. Ahí van solo segments cerrados. Los brokers necesitan remote.log.storage.system.enable=true, y el tópico remote.storage.enable=true.'));
      s += k.line(196, 336, 196, 310, C.purple);
      s += k.box(20, 338, 352, 60, t('Consumer', 'Consumidor'), t('it asks for any offset, as always', 'pide cualquier offset, como siempre'), C.purple, 'reader', t('It does not know where the record was.', 'No sabe dónde estaba el mensaje.'));
      s += note(k, 388, 338, 352, 60, 'kafka-delete-records.sh', [t('all that is before an offset goes', 'se va todo lo anterior a un offset')], C.red, 'cut', t('It moves the log start offset by hand. It does not come back.', 'Mueve el log start offset a mano. No se deshace.'));
      return s;
    }
    const count = step === 0 ? 6 : 7;
    s += k.log(30, 130, 500, '', Array.from({ length: count }, (_, i) => ({ label: 'E' + i, gone: expired && i < 3 })), 'p0', t('Partition P0 of orders, stored as segment files.', 'La partición P0 de orders, guardada en archivos de segment.'));
    const seg = (x, w, title, id, info, color) => {
      k.details(id, info);
      return `<g class="selectable" tabindex="0" role="button" aria-label="${title}" data-node="${id}"><rect x="${x}" y="134" width="${w}" height="53" rx="8" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="6 4"/></g>` + k.txt(x, 122, title, 12, color, 'start', 'font-weight="650"');
    };
    s += seg(36, 209, expired ? t('closed segment: deleted', 'segment cerrado: borrado') : t('closed segment', 'segment cerrado'), 'closed', t('Full or old enough, so it was rolled: retention may delete it, whole.', 'Lleno o con la edad suficiente, así que se cerró: la retention lo puede borrar, entero.'), expired ? C.red : C.muted);
    s += seg(243, 280, t('active segment', 'active segment'), 'active', t('Where new records are appended. Retention deletes it only when all its records have expired.', 'Donde se agregan los mensajes nuevos. La retention lo borra solo cuando vencieron todos sus mensajes.'), C.green);
    const start = expired ? 3 : 0;
    s += k.marker(at(start), 200, `${t('log start', 'inicio del log')} ${start}`, C.blue);
    if (step === 1) s += k.marker(at(1), 246, t('slow group: 1', 'grupo lento: 1'), C.purple);
    const ret = t(`retention.ms = ${days} days`, `retention.ms = ${days} días`);
    if (step < 2) s += k.chip(560, 140, ret, C.panelAlt) + k.chip(560, 172, 'retention.bytes = -1', C.panelAlt) + k.chip(560, 204, t(`closed segment: ${age} days old`, `segment cerrado: ${age} días`), expired ? C.ghost : C.mint);
    else {
      s += `<rect x="40" y="300" width="680" height="30" rx="8" fill="${C.mint}" stroke="${C.green}"/>` + k.txt(380, 320, ret, 12, C.ink, 'middle');
      for (let d = 0; d <= 7; d++) s += k.txt(40 + (680 / 7) * d, 400, d + (d === 7 ? t(' days', ' días') : ''), 11, C.muted, 'middle');
    }
    k.range('days', 'Retention, days', 'Retention, días', 1, 10, days);
    return s;
  };

  // 16 Keep the latest known value: a compacted log and the table it rebuilds.
  M['compaction-table'] = (k) => {
    const { step, t, C } = k;
    const cleaned = !!k.value('toggle', false);
    let s = head(k, 'KEEP THE LATEST KNOWN VALUE', 'GUARDÁ EL ÚLTIMO VALOR CONOCIDO', [
      ['Each key is a row; the log is its changes.', 'Cada clave es una fila; el log son sus cambios.'],
      ['A tombstone deletes a row.', 'Un tombstone borra una fila.'],
      ['The cleaner leaves gaps, never new numbers.', 'El limpiador deja huecos, nunca números nuevos.'],
    ]);
    const recs = ['A=10', 'B=20', 'A=30'].map((label, i) => ({ label, id: cleaned && i < 2 ? '' : 'c' + i, gone: cleaned && i < 2, info: t('A change to the row of its key.', 'Un cambio a la fila de su clave.') }));
    if (step >= 1) recs.push({ label: 'B=null', id: 'c3', stroke: 'red', info: t('A tombstone: key B, value null. It deletes row B, and stays for delete.retention.ms.', 'Un tombstone: clave B, valor null. Borra la fila B, y queda durante delete.retention.ms.') });
    s += k.log(30, 130, 420, 'orders-by-key · P0', recs, 'p0', t('A compacted topic: for each key, the latest value survives the cleaner.', 'Un tópico compactado: de cada clave, el último valor sobrevive al limpiador.'));
    s += k.line(452, 160, 518, 160, C.purple);
    k.details('table', t('The table a reader rebuilds by applying the log in order: one row per key.', 'La tabla que arma un lector aplicando el log en orden: una fila por clave.'));
    s += `<g class="selectable" tabindex="0" role="button" aria-label="table" data-node="table"><rect x="520" y="112" width="220" height="130" rx="12" fill="${C.white}" stroke="${C.purple}" stroke-width="1.5"/></g>`;
    s += k.txt(540, 138, t('TABLE', 'TABLA'), 11, C.purple, 'start', 'letter-spacing="1.5" font-weight="700"') + `<path d="M536 148H724" stroke="${C.line}"/>`;
    s += k.txt(546, 176, 'A', 15, C.ink, 'start', 'font-weight="650"') + k.txt(640, 176, '30', 15, C.ink, 'start');
    s += step >= 1 ? k.txt(546, 212, 'B', 15, C.muted, 'start', 'text-decoration="line-through"') + k.txt(640, 212, t('deleted', 'borrada'), 13, C.red, 'start') : k.txt(546, 212, 'B', 15, C.ink, 'start', 'font-weight="650"') + k.txt(640, 212, '20', 15, C.ink, 'start');
    s += k.box(30, 300, 220, 58, t('Log cleaner', 'Limpiador del log'), t('runs later, in the background', 'corre después, de fondo'), C.blue, 'cleaner', t('A background thread of the broker: it copies closed segments without the older value of each key.', 'Un hilo de fondo del broker: copia los segments cerrados sin el valor viejo de cada clave.'));
    s += k.line(140, 298, 140, 196, C.blue, true);
    s += k.chip(300, 316, step === 2 ? 'cleanup.policy=compact,delete' : 'cleanup.policy=compact', C.panelAlt);
    if (step >= 1) s += k.chip(300, 348, 'delete.retention.ms', C.panelAlt);
    k.toggle('toggle', 'Cleaner', 'Limpiador', [[false, 'Not run yet', 'Sin correr'], [true, 'Ran', 'Corrió']], cleaned);
    return s;
  };

  // 17 The crash between two actions: the order of commit and effect decides the guarantee.
  M['crash-timeline'] = (k) => {
    const { step, t, C } = k;
    let s = head(k, 'THE CRASH BETWEEN TWO ACTIONS', 'LA CAÍDA ENTRE DOS ACCIONES', [
      ['Commit first: at most once.', 'Primero el commit: at-most-once.'],
      ['Effect first: at least once.', 'Primero el efecto: at-least-once.'],
      ['A poison event needs a plan.', 'Un evento venenoso necesita un plan.'],
    ]);
    // Three columns in each row: x 40 (190 wide), x 270 (180) and x 490 (230).
    const X = [40, 270, 490], W = [190, 180, 230];
    const cell = (c, y, label, sub, color, id, info) => k.box(X[c], y, W[c], 56, label, sub, color, id, info);
    // A step that never happens: drawn in grey, with a dashed border.
    const never = (c, y, label, sub, id, info) => cell(c, y, label, sub, C.muted, id, info).replace('stroke-width="1.5"', 'stroke-width="1.5" stroke-dasharray="6 5"');
    const link = (c, y, color = C.muted, dash = false) => k.line(X[c] + W[c], y + 28, X[c + 1] - 2, y + 28, color, dash);
    const top = (labels, strokes, committed) => {
      let r = k.log(30, 112, 240, 'orders · P0', labels.map((label, i) => ({ label, id: 'r' + i, stroke: strokes[i] || '' })), 'p0', t('Partition P0 of orders.', 'La partición P0 de orders.'));
      r += k.line(272, 142, 298, 142, C.purple);
      r += k.box(300, 112, 170, 61, t('Kitchen', 'Cocina'), t('consumer', 'consumidor'), C.purple, 'consumer', t('The kitchen consumer: it cooks each order, and commits its position.', 'El consumidor de la cocina: cocina cada pedido, y confirma su posición.'));
      r += k.line(470, 142, 518, 142, C.green, true);
      r += k.cyl(520, 106, 220, 72, '__consumer_offsets', `kitchen · P0 → ${committed}`, C.green, 'offsets', t(`The bookmark of the group: the next offset to read is ${committed}. After a restart the group resumes there, whatever was cooked.`, `El señalador del grupo: el próximo offset a leer es ${committed}. Después de un reinicio el grupo sigue ahí, se haya cocinado lo que se haya cocinado.`));
      return r;
    };
    // Two rows: what happens before the crash, and what the group does when it comes back.
    const rows = (a, b) =>
      area(k, 20, 196, 720, 104, a, 'before', t('The two actions, in the order the code runs them.', 'Las dos acciones, en el orden en que las corre el código.')) +
      area(k, 20, 316, 720, 104, b, 'after', t('What the group does next: it reads from the offset it committed.', 'Lo que hace el grupo después: lee desde el offset que confirmó.'));
    if (step < 2) {
      const crash = !k.value('toggle', false);
      const commitFirst = step === 0;
      // The offset of the bookmark, the times E1 is cooked and what the restart reads.
      const committed = commitFirst || !crash ? 1 : 0;
      const times = crash ? (commitFirst ? 0 : 2) : 1;
      s += top(['E1', 'E2', 'E3'], [crash ? (commitFirst ? 'red' : 'orange') : ''], committed);
      s += rows(t('BEFORE THE CRASH', 'ANTES DE LA CAÍDA'), crash ? t('AFTER THE RESTART', 'DESPUÉS DEL REINICIO') : t('THE NEXT POLL', 'EL PRÓXIMO POLL'));
      const commit = [t('commit', 'commit'), t('offset 1: next is E2', 'offset 1: sigue E2'), C.green, t('Saves offset 1 in __consumer_offsets: the group will resume at E2.', 'Guarda el offset 1 en __consumer_offsets: el grupo va a seguir en E2.')];
      const cook = [t('cook E1', 'cocinar E1'), t('the effect', 'el efecto'), C.orange, t('The work of the application: the order of E1 is cooked.', 'El trabajo de la aplicación: se cocina el pedido de E1.')];
      const [a, b] = commitFirst ? [commit, cook] : [cook, commit];
      s += cell(0, 226, '1. ' + a[0], a[1], a[2], 'first', a[3]);
      if (crash) {
        s += link(0, 226);
        s += cell(1, 226, t('crash', 'caída'), commitFirst ? t('before the effect', 'antes del efecto') : t('before the commit', 'antes del commit'), C.red, 'gap', t('The process dies between the two actions.', 'El proceso se muere entre las dos acciones.'));
        s += k.cross(X[1] + 28, 254);
        s += link(1, 226, C.muted, true);
        s += never(2, 226, '2. ' + b[0], t('never happens', 'nunca pasa'), 'second', t('The process died before it got here.', 'El proceso se murió antes de llegar acá.'));
      } else {
        s += k.line(X[0] + W[0], 254, X[2] - 2, 254, C.muted);
        s += k.chip(X[1] + 52, 243, t('no crash', 'sin caída'), C.mint);
        s += cell(2, 226, '2. ' + b[0], b[1], b[2], 'second', b[3]);
      }
      s += cell(0, 346, t(`reads from offset ${committed}`, `lee desde el offset ${committed}`), t('what the bookmark says', 'lo que dice el señalador'), C.purple, 'resume', t('The consumer asks the group for its committed offset and polls from there.', 'El consumidor le pide al grupo su committed offset y hace poll desde ahí.'));
      s += link(0, 346);
      const again = crash && !commitFirst;
      s += cell(1, 346, again ? t('cook E1 again', 'cocinar E1 otra vez') : t('cook E2', 'cocinar E2'), again ? t('a duplicate', 'un duplicado') : crash ? t('E1 was skipped', 'E1 quedó salteado') : t('E1 was cooked', 'E1 se cocinó'), C.orange, 'next', again ? t('E1 is read and cooked a second time: the effect has to tolerate it.', 'E1 se lee y se cocina por segunda vez: el efecto lo tiene que tolerar.') : t('The next order. Nobody comes back for E1.', 'El pedido siguiente. Nadie vuelve a buscar E1.'));
      s += link(1, 346);
      const guarantee = crash ? (commitFirst ? t('at most once', 'at-most-once') : t('at least once', 'at-least-once')) : t('once, with no crash', 'una vez, sin caída');
      s += cell(2, 346, t(`E1 cooked: ${times}`, `E1 cocinado: ${times}`), guarantee, times === 1 ? C.green : C.red, 'result', t('How many times the order of E1 was cooked, and the guarantee that gives.', 'Cuántas veces se cocinó el pedido de E1, y la garantía que eso da.'));
      k.toggle('toggle', 'Between the two actions', 'Entre las dos acciones', [[false, 'Crash', 'Con caída'], [true, 'No crash', 'Sin caída']], !crash);
      return s;
    }
    // Scene 3: E7 fails every time. After the retries, the consumer sends it to the dead letter topic
    // and then commits, or retries without end.
    const dlt = String(k.value('plan', 'dlt')) === 'dlt';
    s += top(['E6', 'E7', 'E8'], ['', 'red'], dlt ? 2 : 1);
    // The key of each event: E7 and E8 belong to the same order.
    ['order-3', 'order-7', 'order-7'].forEach((key, i) => (s += k.chip(71.5 + 69 * i - 31, 170, key, i ? C.amber : C.mint)));
    s += rows(t('E7 FAILS EVERY TIME', 'E7 FALLA SIEMPRE'), t('THEN', 'DESPUÉS'));
    s += cell(0, 226, t('1. retry E7', '1. reintentar E7'), t('a bounded number of times', 'una cantidad acotada de veces'), C.red, 'first', t('E7 cannot be applied: no retry will fix it.', 'E7 no se puede aplicar: ningún reintento lo arregla.'));
    s += link(0, 226);
    if (dlt) {
      s += cell(1, 226, t('2. publish E7', '2. publicar E7'), t('with its error', 'con su error'), C.orange, 'publish', t('The consumer writes E7 and its error to another topic.', 'El consumidor escribe E7 y su error en otro tópico.'));
      s += link(1, 226, C.orange);
      s += k.cyl(X[2], 220, W[2], 68, t('dead letter topic', 'dead letter topic'), t('E7 + its error', 'E7 + su error'), C.green, 'dlq', t('Where E7 goes, with its error, so that someone owns it and can replay it.', 'Donde va E7, con su error, para que alguien sea su dueño y lo pueda reprocesar.'));
      s += cell(0, 346, t('3. commit', '3. commit'), t('offset 2, after publishing', 'offset 2, después de publicar'), C.green, 'commit', t('The bookmark moves past E7 once E7 is safe in the dead letter topic.', 'El señalador pasa E7 cuando E7 ya está a salvo en el dead letter topic.'));
      s += link(0, 346);
      s += cell(1, 346, t('cook E8', 'cocinar E8'), t('order-7, before E7', 'order-7, antes que E7'), C.orange, 'next', t('E8 is the same order as E7, and it is cooked first.', 'E8 es del mismo pedido que E7, y se cocina primero.'));
      s += link(1, 346);
      s += cell(2, 346, t('order-7 out of order', 'order-7 fuera de orden'), t('decide it on purpose', 'decidilo a propósito'), C.red, 'result', t('The partition moves on, but the events of order-7 no longer arrive in order.', 'La partición sigue, pero los eventos de order-7 ya no llegan en orden.'));
    } else {
      s += cell(1, 226, t('2. retry', '2. reintentar'), t('again, without end', 'otra vez, sin fin'), C.red, 'publish', t('Each retry fails the same way.', 'Cada reintento falla igual.'));
      s += link(1, 226, C.muted, true);
      s += never(2, 226, t('publish', 'publicar'), t('never happens', 'nunca pasa'), 'dlq', t('Nothing leaves P0: E7 stays where it is.', 'Nada sale de P0: E7 se queda donde está.'));
      s += never(0, 346, t('commit', 'commit'), t('the bookmark stays at 1', 'el señalador sigue en 1'), 'commit', t('No commit moves the bookmark past E7.', 'Ningún commit mueve el señalador más allá de E7.'));
      s += link(0, 346);
      s += never(1, 346, t('E8 waits', 'E8 espera'), t('order kept', 'el orden se mantiene'), 'next', t('E8 waits behind E7, like every record after it.', 'E8 espera detrás de E7, como cada mensaje que viene después.'));
      s += link(1, 346);
      s += cell(2, 346, t('P0 stuck', 'P0 trabada'), t('the lag grows', 'el lag crece'), C.red, 'result', t('The whole partition stops behind one event.', 'Toda la partición se frena detrás de un evento.'));
    }
    k.toggle('plan', 'After the retries', 'Después de los reintentos', [['dlt', 'Dead letter topic', 'Dead letter topic'], ['retry', 'Retry without end', 'Reintentar sin fin']], dlt ? 'dlt' : 'retry');
    return s;
  };

  // 18 Two different kinds of duplicate: a producer retry, and a second send of the application.
  M['idempotent-producer'] = (k) => {
    const { step, t, C } = k;
    const twice = !!k.value('toggle', step >= 1);
    let s = head(k, 'TWO KINDS OF DUPLICATE', 'DOS CLASES DE DUPLICADO', [
      ['A retry keeps its sequence number.', 'Un reintento conserva su sequence number.'],
      ['A second send is a second record.', 'Un segundo envío es un segundo mensaje.'],
      ['The business ID deduplicates the effect.', 'El ID de negocio deduplica el efecto.'],
    ]);
    s += k.box(20, 112, 140, 64, t('Kitchen app', 'App de cocina'), 'send()', C.orange, 'app', t('The application: E42 carries a business ID of its own, eventId E42.', 'La aplicación: E42 lleva un ID de negocio propio, eventId E42.'));
    s += k.line(160, 144, 188, 144, C.orange);
    s += k.box(190, 112, 190, 64, 'KafkaProducer', t(`PID 7 · next seq ${twice ? 2 : 1}`, `PID 7 · próxima seq ${twice ? 2 : 1}`), C.orange, 'sequence', t('seq is the sequence number. With enable.idempotence, every batch carries it, with the producer ID.', 'seq es el sequence number. Con enable.idempotence, cada batch lo lleva, junto con el producer ID.'));
    s += k.line(380, 144, 418, 144, C.orange);
    s += k.box(420, 112, 180, 64, t('Leader of P0', 'Líder de P0'), t(`last seq of PID 7: ${twice ? 1 : 0}`, `última seq de PID 7: ${twice ? 1 : 0}`), C.green, 'broker', t('It remembers the last sequence number of each producer, and keeps one copy of a batch it already has.', 'Recuerda el último sequence number de cada productor, y guarda una sola copia de un batch que ya tiene.'));
    const recs = [{ label: 'E40', id: 'r0' }, { label: 'E41', id: 'r1' }, { label: 'E42', id: 'r2' }];
    if (twice) recs.push({ label: 'E42', id: 'r3', stroke: 'red', info: t('The same business event, written a second time by a second send().', 'El mismo evento de negocio, escrito otra vez por un segundo send().') });
    s += k.line(510, 178, 510, 224, C.green);
    s += k.log(190, 226, 550, 'orders · P0', recs, 'stored', t('What P0 stores.', 'Lo que guarda P0.'));
    if (step === 2) {
      s += k.route([[300, 288], [300, 336]], C.purple);
      s += k.box(190, 338, 220, 64, t('Idempotent sink', 'Sink idempotente'), t('ID + effect, one transaction', 'ID + efecto, una transacción'), C.purple, 'sink', t('It writes the effect and the event ID together, in one database transaction.', 'Escribe el efecto y el ID del evento juntos, en una transacción de la base.'));
      s += k.line(410, 370, 468, 370, C.green);
      s += k.cyl(470, 334, 270, 72, t('Database', 'Base de datos'), 'eventId UNIQUE', C.green, 'db', t('A unique constraint on the event ID: a second E42 is rejected, and its effect is not applied.', 'Una restricción única sobre el ID del evento: un segundo E42 se rechaza, y su efecto no se aplica.'));
    } else s += k.txt(380, 360, twice ? t('Two send() calls: two records, sequence numbers 0 and 1.', 'Dos llamadas a send(): dos mensajes, sequence numbers 0 y 1.') : t('A retry with the same sequence number: one record.', 'Un reintento con el mismo sequence number: un mensaje.'), 14, twice ? C.red : C.green, 'middle');
    k.toggle('toggle', 'The duplicate', 'El duplicado', [[false, 'Producer retry', 'Reintento del productor'], [true, 'Second send', 'Segundo envío']], twice);
    return s;
  };

  // 19 Make the boundary atomic: output records and input offsets commit together, or not at all.
  M['exactly-once'] = (k) => {
    const { step, t, C } = k;
    const aborted = !!k.value('toggle', false);
    const iso = String(k.value('isolation', 'read_committed'));
    let s = head(k, 'MAKE THE BOUNDARY ATOMIC', 'HACÉ ATÓMICO EL LÍMITE', [
      ['Visible together, or not at all.', 'Visibles juntos, o nada.'],
      ['The input offset commits with the output.', 'El offset de entrada se confirma con la salida.'],
      ['Exactly once names its boundary.', 'Exactly-once nombra su límite.'],
    ]);
    s += k.log(30, 124, 230, 'orders · input', ['E1', 'E2', 'E3'].map((label, i) => ({ label, id: 'i' + i })), 'input', t('The input topic of the processor.', 'El tópico de entrada del procesador.'));
    s += k.zone(276, 92, 474, 220, t('ONE KAFKA TRANSACTION', 'UNA TRANSACCIÓN DE KAFKA'));
    s += k.line(262, 160, 288, 160, C.purple);
    s += k.box(290, 124, 160, 85, t('Processor', 'Procesador'), 'transactional.id', C.blue, 'tx', t('It reads, processes and writes inside a transaction. Its stable transactional.id lets the broker fence an old instance.', 'Lee, procesa y escribe adentro de una transacción. Su transactional.id estable le permite al broker aislar una instancia vieja.'));
    const out = (p) => [{ label: 'E1', id: `o${p}`, stroke: aborted ? 'red' : '', offset: aborted ? t('aborted', 'abortado') : 0 }];
    s += k.log(490, 124, 250, '', out(0), 'output', t('tickets P0: one of the two output partitions.', 'tickets P0: una de las dos particiones de salida.'));
    s += k.log(490, 206, 250, '', out(1), 'output1', t('tickets P1: the other output partition.', 'tickets P1: la otra partición de salida.'));
    s += k.txt(740, 120, 'tickets · P0', 11, C.muted, 'end') + k.txt(740, 202, 'tickets · P1', 11, C.muted, 'end');
    s += k.arrow(450, 160, 488, 154, C.orange) + k.arrow(450, 180, 488, 236, C.orange);
    s += k.line(370, 211, 370, 226, C.green);
    s += k.cyl(290, 228, 160, 70, '__consumer_offsets', t('next = 1', 'siguiente = 1'), C.green, 'offsets', t('The next input offset, written inside the same transaction as the output.', 'El próximo offset de entrada, escrito adentro de la misma transacción que la salida.'));
    s += k.box(30, 230, 230, 60, t('Coordinator', 'Coordinador'), t('of transactions · a broker', 'de transacciones · un broker'), C.blue, 'coordinator', t('A broker that records the outcome of each transaction and writes its commit or abort markers.', 'Un broker que registra el resultado de cada transacción y escribe sus marcas de commit o abort.'));
    const sees = aborted && iso === 'read_uncommitted';
    s += k.line(615, 269, 615, 338, C.purple);
    s += k.box(490, 340, 250, 60, t('Reader', 'Lector'), aborted ? (sees ? t('read_uncommitted: sees aborted E1', 'read_uncommitted: ve E1 abortado') : t('read_committed: skips aborted E1', 'read_committed: saltea E1 abortado')) : iso, sees ? C.red : C.purple, 'reader', t('A consumer of tickets. With read_committed it sees only committed transactions, and waits at the last stable offset.', 'Un consumidor de tickets. Con read_committed ve solo transacciones confirmadas, y espera en el last stable offset.'));
    if (step === 2) {
      s += k.route([[290, 196], [270, 196], [270, 368], [262, 368]], C.red, true);
      s += k.box(30, 340, 230, 60, 'Email', t('outside Kafka', 'fuera de Kafka'), C.red, 'email', t('An external effect: a Kafka transaction cannot take it back.', 'Un efecto externo: una transacción de Kafka no lo puede deshacer.'));
    }
    k.toggle('toggle', 'Transaction', 'Transacción', [[false, 'Commit', 'Commit'], [true, 'Abort', 'Abort']], aborted);
    k.choice('isolation', 'Reader isolation', 'Isolation level del lector', ['read_committed', 'read_uncommitted'], iso);
    return s;
  };

  // 20 A contract that can evolve: the registry keeps versions; the broker keeps bytes.
  M['schema-registry'] = (k) => {
    const { step, state, t, C } = k;
    // From scene 2 on the reader chooses the change of v2 and the rule of the subject. As the schema
    // registry defines them: BACKWARD lets the new reader read the old data, FORWARD lets the old
    // reader read the new data, FULL asks for both. Each change says which of the three accept it.
    const changes = [
      ['add currency = "EUR"', 'agregar currency = "EUR"', 'v2  { amount: string, currency: string = "EUR" }', [true, true, true]],
      ['add currency, no default', 'agregar currency sin default', 'v2  { amount: string, currency: string }', [false, true, false]],
      ['amount: string to int', 'amount: de string a int', 'v2  { amount: int }', [false, false, false]],
      ['remove amount', 'quitar amount', 'v2  { }', [true, false, false]],
    ];
    const modes = ['BACKWARD', 'FORWARD', 'FULL'];
    const ci = Math.max(0, changes.findIndex((c) => c[0] === state.change || c[1] === state.change));
    const mi = Math.max(0, modes.indexOf(state.mode));
    const breaking = !changes[ci][3][mi];
    let s = head(k, 'A CONTRACT THAT CAN EVOLVE', 'UN CONTRATO QUE PUEDE EVOLUCIONAR', [
      ['Kafka stores bytes; a schema gives them meaning.', 'Kafka guarda bytes; un schema les da sentido.'],
      ['Compatibility says who can read whose data.', 'La compatibilidad dice quién puede leer los datos de quién.'],
      ['Evolve on purpose.', 'Evolucioná a propósito.'],
      ['It answers over HTTP, and each client remembers.', 'Contesta por HTTP, y cada cliente se acuerda.'],
    ]);
    if (step === 3) {
      s += note(k, 20, 88, 232, 84, 'auto.register.schemas=false', [t('the producer registers nothing', 'el productor no registra nada'), t('the pipeline does, after a review', 'lo hace el pipeline, revisado')], C.orange, 'sauto', t('If the schema is not there, the send fails.', 'Si el schema no está, el envío falla.'));
      s += note(k, 264, 88, 232, 84, 'Schema registry', [t('it keeps them in the topic _schemas', 'los guarda en el tópico _schemas'), 'orders-value: FORWARD'], C.blue, 'sreg', t('The rest follows the global rule, BACKWARD. The one of a subject wins over it.', 'El resto sigue la regla global, BACKWARD. La de un subject le gana.'));
      s += note(k, 508, 88, 232, 84, 'specific.avro.reader=true', [t('the consumer gets an Invoice', 'el consumidor recibe un Invoice'), t('and not a GenericRecord', 'y no un GenericRecord')], C.purple, 'sspec', t('Invoice is the class that the build generates from the schema. It has to be in the classpath.', 'Invoice es la clase que genera el build desde el schema. Tiene que estar en el classpath.'));
      s += area(k, 20, 188, 720, 132, t('REST API OF THE REGISTRY', 'API REST DEL REGISTRY'), 'rest', t('Every client talks to it over HTTP, and a pipeline can too.', 'Todos los clientes le hablan por HTTP, y un pipeline también puede.'));
      [['GET /schemas/ids/7', t('the schema that has that number', 'el schema que tiene ese número')], ['GET /subjects', t('the names under which they are kept', 'los nombres con que están guardados')], ['POST /subjects/orders-value/versions', t('registers a version, if the rule allows it', 'registra una versión, si la regla lo permite')], ['POST /compatibility/subjects/orders-value/versions/latest', t('tries it out, and stores nothing', 'la prueba, y no guarda nada')]].forEach(([a, b], i) => (s += k.txt(34, 232 + 24 * i, a, 12, C.blue, 'start', 'font-weight="650"') + k.txt(432, 232 + 24 * i, b, 12, C.ink)));
      s += note(k, 20, 336, 352, 84, 'TopicRecordNameStrategy', [t('several types of event in one topic', 'varios tipos de evento en un tópico'), t('a subject for each: orders-Created, orders-Paid', 'un subject para cada uno: orders-Created, orders-Paid')], C.green, 'snames', t('RecordNameStrategy leaves the topic out of the name: only Created and Paid.', 'RecordNameStrategy deja el tópico afuera del nombre: solo Created y Paid.'));
      s += note(k, 388, 336, 352, 84, 'Schema references', [t('Money is registered only once', 'Money se registra una sola vez'), t('Invoice points to its version 2', 'Invoice apunta a su versión 2')], C.green, 'srefs', t('Since the version is fixed, a change in Money takes nobody by surprise.', 'Como la versión está fija, un cambio en Money no sorprende a nadie.'));
      return s;
    }
    s += k.box(20, 112, 150, 64, t('Writer', 'Escritor'), t('serializer', 'serializer'), C.orange, 'writer', t('It serializes each order with a schema, and registers that schema first.', 'Serializa cada pedido con un schema, y antes registra ese schema.'));
    s += k.line(170, 144, 298, 144, C.orange);
    s += k.box(300, 112, 160, 64, 'Kafka', t('stores bytes', 'guarda bytes'), C.green, 'kafka', t('The broker stores the bytes as they come: it checks no field of them.', 'El broker guarda los bytes como llegan: no revisa ninguno de sus campos.'));
    s += k.line(460, 144, 588, 144, C.purple);
    s += k.box(590, 112, 150, 64, t('Reader', 'Lector'), t('deserializer', 'deserializer'), C.purple, 'reader', t('It fetches the schema by the ID in front of each value, and reads with its own version.', 'Busca el schema por el ID que va delante de cada valor, y lee con su propia versión.'));
    s += k.route([[95, 178], [95, 270], [248, 270]], C.blue, true) + k.route([[665, 178], [665, 270], [512, 270]], C.blue, true);
    s += k.box(250, 230, 260, 80, t('Schema registry', 'Schema registry'), t('subject orders-value', 'subject orders-value'), C.blue, 'registry', t('A separate service, not the broker: it keeps the versions of each subject and checks each new one.', 'Un servicio aparte, no el broker: guarda las versiones de cada subject y revisa cada versión nueva.'));
    // The versions of the subject, as one object that a beat can talk about.
    k.details('versions', t('The versions of the subject orders-value: each schema, with its fields and their types.', 'Las versiones del subject orders-value: cada schema, con sus campos y sus tipos.'));
    s += `<g class="selectable" tabindex="0" role="button" aria-label="versions" data-node="versions"><rect x="172" y="318" width="352" height="${step >= 1 ? 64 : 34}" rx="8" fill="none" stroke="${C.line}"/></g>` + k.chip(180, 324, 'v1  { amount: string }', C.mint);
    if (step >= 1) s += k.chip(180, 354, changes[ci][2], breaking ? C.ghost : C.mint);
    const reads = [t('compatible: v2 reads v1', 'compatible: v2 lee v1'), t('compatible: v1 reads v2', 'compatible: v1 lee v2'), t('compatible both ways', 'compatible en los dos sentidos')][mi];
    if (step >= 1) s += k.box(540, 330, 200, 70, modes[mi], breaking ? t('INCOMPATIBLE · rejected', 'INCOMPATIBLE · rechazada') : reads, breaking ? C.red : C.green, 'check', [t('BACKWARD asks: can a reader with v2 read data written with v1?', 'BACKWARD pregunta: ¿un lector con v2 puede leer datos escritos con v1?'), t('FORWARD asks: can a reader with v1 read data written with v2?', 'FORWARD pregunta: ¿un lector con v1 puede leer datos escritos con v2?'), t('FULL asks both: can each version read data written with the other?', 'FULL pregunta las dos: ¿cada versión puede leer datos escritos con la otra?')][mi]);
    if (step === 2) {
      k.details('wire', t('Each value on the wire: a magic byte, the schema ID, then the encoded value.', 'Cada valor en el cable: un byte mágico, el ID del schema, y después el valor codificado.'));
      s += `<g class="selectable" tabindex="0" role="button" aria-label="wire" data-node="wire"><rect x="20" y="404" width="470" height="34" rx="6" fill="${C.white}" stroke="${C.line}"/></g>`;
      s += `<rect x="20" y="404" width="70" height="34" rx="6" fill="${C.panelAlt}"/><rect x="90" y="404" width="120" height="34" fill="${C.amber}"/>` + k.txt(55, 426, '0', 12, C.ink, 'middle') + k.txt(150, 426, t('schema ID 2', 'ID de schema 2'), 12, C.ink, 'middle') + k.txt(350, 426, t('value, encoded', 'valor, codificado'), 12, C.ink, 'middle');
    }
    if (step >= 1) {
      k.choice('change', 'Change in v2', 'Cambio en v2', changes.map((c) => t(c[0], c[1])), t(changes[ci][0], changes[ci][1]));
      k.choice('mode', 'Compatibility', 'Compatibilidad', modes, modes[mi]);
    }
    return s;
  };

  // 21 Kafka Connect, without programming: a Connect worker, a connector, its task and a converter.
  M['connect-standalone'] = (k) => {
    const { step, t, C } = k;
    const failed = !!k.value('toggle', false);
    let s = head(k, 'KAFKA CONNECT: MOVE DATA WITHOUT PROGRAMMING', 'KAFKA CONNECT: MOVÉ DATOS SIN PROGRAMAR', [
      ['A program already written, in four pieces.', 'Un programa ya escrito, en cuatro piezas.'],
      ['A source remembers where it read.', 'Un source recuerda hasta dónde leyó.'],
      ['Look at the tasks too.', 'Mirá también las tareas.'],
      ['A sink reads a topic and writes to another system.', 'Un sink lee un tópico y escribe en otro sistema.'],
    ]);
    if (step === 3) {
      s += k.log(20, 124, 219, 'orders · P0', [{ label: 'order-1' }, { label: 'order-2' }, { label: 'order-3' }], 'src', t('A topic that the sink reads.', 'Un tópico que lee el sink.'));
      s += k.line(241, 155, 297, 155, C.purple);
      s += k.box(300, 114, 200, 82, t('Sink task 0', 'Tarea 0 del sink'), 'group connect-orders-db', C.purple, 'stask', t('The task of the connector orders-db. It reads as the consumer group connect-orders-db, so its lag is seen like the one of any group.', 'La tarea del connector orders-db. Lee como el consumer group connect-orders-db, así que su lag se ve como el de cualquier grupo.'));
      s += k.line(500, 155, 566, 155, C.orange);
      s += k.cyl(570, 104, 170, 102, 'PostgreSQL', t('table orders', 'tabla orders'), C.ink, 'sdb', t('The other system: here, a table of a database.', 'El otro sistema: acá, una tabla de una base.'));
      s += note(k, 20, 234, 350, 80, t('Written, and not committed', 'Escrito, y sin confirmar'), [t('it writes the same rows again', 'escribe otra vez las mismas filas'), t('upsert by key: the table stays the same', 'upsert por clave: la tabla queda igual')], C.red, 'supsert', t('The sink commits its offsets after it writes. A crash in between repeats the batch.', 'El sink confirma sus offsets después de escribir. Una caída en el medio repite el lote.'));
      s += note(k, 390, 234, 350, 80, 'put-batch-avg-time-ms', [t('it goes up: the database is slow', 'sube: la lenta es la base'), t('it is steady: look at the tasks', 'está estable: mirá las tareas')], C.blue, 'sslow', t('The average time that the other system takes to accept a batch.', 'El tiempo medio que tarda el otro sistema en aceptar un lote.'));
      s += note(k, 20, 334, 720, 80, t('tasks.max, up to the number of partitions', 'tasks.max, hasta la cantidad de particiones'), [t('with 5 partitions and tasks.max=12, five tasks have work', 'con 5 particiones y tasks.max=12, cinco tareas tienen trabajo'), t('a partition goes to one task: the order of a key is kept', 'una partición va a una sola tarea: el orden de una clave se conserva')], C.green, 'stasks', t('The tasks of a sink share the partitions, like the members of any consumer group.', 'Las tareas de un sink se reparten las particiones, como los miembros de cualquier consumer group.'));
      return s;
    }
    s += k.box(20, 214, 130, 70, 'input.txt', t('a text file', 'un archivo de texto'), C.ink, 'file', t('The source: a file, one record per line.', 'El source: un archivo, un mensaje por línea.'));
    s += area(k, 170, 100, 400, 210, 'KAFKA CONNECT · CONNECT WORKER · STANDALONE', 'worker', t('Kafka Connect running: a process apart from the brokers. It is started, stopped, and it can crash. The connector and its tasks run in it.', 'Kafka Connect andando: un proceso aparte de los brokers. Se arranca, se detiene, y se puede caer. El connector y sus tareas corren en él.'));
    s += k.box(190, 132, 360, 54, t('Connector', 'Connector'), `FileStreamSource · RUNNING`, C.blue, 'connector', t('A configuration with a name: read this file and write it to lab21. It creates the tasks, here one, and moves no data itself.', 'Una configuración con un nombre: leé este archivo y escribilo en lab21. Crea las tareas, acá una, y no mueve datos.'));
    s += k.line(250, 186, 250, 212, C.blue) + k.txt(258, 204, t('creates', 'crea'), 12, C.blue);
    s += k.box(190, 214, 160, 70, t('Task 0', 'Tarea 0'), failed ? 'FAILED' : 'RUNNING', failed ? C.red : C.orange, 'task', t('It moves the data: it reads new lines, and hands each one on as a record. It can fail while its connector says RUNNING.', 'Mueve los datos: lee las líneas nuevas, y pasa cada una como un mensaje. Puede fallar mientras su connector dice RUNNING.'));
    if (failed) s += k.cross(334, 230);
    s += k.box(380, 214, 170, 70, t('Converter', 'Converter'), 'StringConverter', C.orange, 'converter', t('It turns each record into the bytes that Kafka stores.', 'Convierte cada mensaje en los bytes que guarda Kafka.'));
    s += k.line(150, 249, 188, 249, C.orange) + k.line(350, 249, 378, 249, C.orange) + k.line(550, 249, 588, 249, C.orange);
    s += k.log(590, 219, 150, 'lab21', [{ label: 'line 0', id: 'k0' }], 'lab21', t('The topic lab21: this connector is a source, which imports.', 'El tópico lab21: este connector es un source, que importa.'));
    if (step === 1) {
      s += k.route([[270, 284], [270, 360], [288, 360]], C.blue, true);
      s += k.box(290, 334, 230, 56, t('Source offset', 'Source offset'), t('a local file, in standalone', 'un archivo local, en standalone'), C.blue, 'offsets', t('How far the source read the file. Distributed Connect workers keep it in an internal Kafka topic instead.', 'Hasta dónde leyó el source el archivo. Los Connect workers distribuidos lo guardan en un tópico interno de Kafka.'));
      s += k.chip(540, 352, t('distributed: connect-offsets', 'distribuido: connect-offsets'), C.panelAlt);
    }
    k.toggle('toggle', 'Task', 'Tarea', [[false, 'Running', 'Andando'], [true, 'Failed', 'Fallada']], failed);
    return s;
  };

  // 22 Configure and deploy a connector: a cluster of Connect workers, its REST API, and the record that fails.
  M['connect-distributed'] = (k) => {
    const { step, t, C } = k;
    const failed = !!k.value('toggle', false);
    let s = head(k, 'KAFKA CONNECT: CONFIGURE AND DEPLOY A CONNECTOR', 'KAFKA CONNECT: CONFIGURÁ Y DESPLEGÁ UN CONNECTOR', [
      ['Many Connect workers, one cluster.', 'Muchos Connect workers, un clúster.'],
      ['A connector is a configuration.', 'Un connector es una configuración.'],
      ['Decide what a failed record does.', 'Decidí qué hace un mensaje que falla.'],
      ['Each setting has its place.', 'Cada opción tiene su lugar.'],
    ]);
    if (step === 3) {
      s += area(k, 20, 88, 350, 272, t('CONNECT WORKER · ITS FILE', 'CONNECT WORKER · SU ARCHIVO'), 'wfile', t('What is of the whole cluster. All the Connect workers have the same.', 'Lo que es de todo el clúster. Todos los Connect workers tienen lo mismo.'));
      s += note(k, 34, 118, 322, 100, t('group.id, and three topics', 'group.id, y tres tópicos'), ['config.storage.topic', 'offset.storage.topic', 'status.storage.topic'], C.blue, 'wcluster', t('What makes them one cluster. The topic of the configurations has a single partition, and the three are compacted.', 'Lo que los hace un solo clúster. El tópico de las configuraciones tiene una sola partición, y los tres son compactados.'));
      s += note(k, 34, 228, 322, 56, 'plugin.path', [t('the plugins, in every Connect worker', 'los plugins, en todos los Connect workers')], C.blue, 'wplugin', t('The folders where each Connect worker looks for its plugins: connectors, converters and SMTs.', 'Las carpetas donde cada Connect worker busca sus plugins: connectors, converters y SMT.'));
      s += note(k, 34, 294, 322, 56, t('A new version of a plugin', 'Una versión nueva de un plugin'), [t('copy to all, restart one, check, next', 'copiar en todos, reiniciar uno, mirar, seguir')], C.muted, 'wnext', t('One Connect worker at a time: the others go on with the tasks.', 'De a un Connect worker por vez: los otros siguen con las tareas.'));
      s += area(k, 390, 88, 350, 272, t('CONNECTOR · ITS CONFIGURATION', 'CONNECTOR · SU CONFIGURACIÓN'), 'cfile', t('What is of one job. It goes through the REST API.', 'Lo que es de un trabajo. Va por la API REST.'));
      s += note(k, 404, 118, 322, 70, 'topics.regex=audit-.*', [t('all that match, the future ones too', 'todos los que coinciden, también los futuros')], C.orange, 'ctopics', t('Instead of topics, a pattern.', 'En vez de topics, un patrón.'));
      s += note(k, 404, 198, 322, 70, 'consumer.override.max.poll.records=50', [t('only for the consumer of this sink', 'solo para el consumidor de este sink')], C.orange, 'cover', t('The prefix says for which client it is. In a source, producer.override.', 'El prefijo dice para qué cliente es. En un source, producer.override.'));
      s += note(k, 404, 278, 322, 70, '${file:db.txt:pass}', [t('a reference, and not the password', 'una referencia, y no la contraseña')], C.orange, 'csecret', t('A config provider, FileConfigProvider: it reads the value of pass from the file db.txt of each Connect worker.', 'Un config provider, FileConfigProvider: lee el valor de pass del archivo db.txt de cada Connect worker.'));
      s += note(k, 190, 376, 400, 60, 'PUT /connector-plugins/…/config/validate', [t('it says what is wrong, and creates nothing', 'dice qué está mal, y no crea nada')], C.blue, 'validate', t('A request to the REST API that only tries a configuration out.', 'Un pedido a la API REST que solo prueba una configuración.'));
      return s;
    }
    s += k.zone(20, 92, 720, 206, t('CONNECT CLUSTER · group.id = connect', 'CLÚSTER DE CONNECT · group.id = connect'));
    s += area(k, 36, 120, 330, 164, 'CONNECT WORKER 1', 'worker1', t('A Connect worker of the cluster: a process.', 'Un Connect worker del clúster: un proceso.'));
    s += area(k, 394, 120, 330, 164, 'CONNECT WORKER 2', 'worker2', t('Another Connect worker with the same group.id: if one dies, the other takes its tasks.', 'Otro Connect worker con el mismo group.id: si uno se cae, el otro toma sus tareas.'));
    s += k.box(52, 148, 298, 50, 'orders-file', 'FileStreamSource · tasks.max=3 · RUNNING', C.blue, 'connector', t('A connector is a configuration, sent to the REST API. tasks.max is a ceiling: this one creates a single task.', 'Un connector es una configuración, mandada a la API REST. tasks.max es un techo: este crea una sola tarea.'));
    s += k.line(98, 198, 98, 211, C.blue) + k.txt(105, 209, t('creates', 'crea'), 10, C.blue);
    const taskFailed = failed && step < 2;
    s += k.box(52, 212, 92, 56, t('Task 0', 'Tarea 0'), taskFailed ? 'FAILED' : 'RUNNING', taskFailed ? C.red : C.orange, 'task', t('The only task of this connector.', 'La única tarea de este connector.'));
    s += k.box(152, 212, 96, 56, 'SMTs', 'Hoist · Insert', C.orange, 'smt', t('The SMTs, single message transforms, in order: HoistField wraps the line in a field, InsertField adds origin.', 'Los SMT, single message transforms, en orden: HoistField envuelve la línea en un campo, InsertField agrega origin.'));
    s += k.box(256, 212, 94, 56, 'JSON', t('converter', 'converter'), C.orange, 'converter', t('The converter of this connector: it turns the record into bytes for Kafka.', 'El converter de este connector: convierte el mensaje en bytes para Kafka.'));
    if (step === 2) {
      s += k.box(410, 148, 298, 50, 'orders-sink', 'errors.tolerance=all · RUNNING', C.purple, 'sink', t('A sink connector: it exports a topic. With errors.tolerance=all it skips a record it cannot convert.', 'Un sink connector: exporta un tópico. Con errors.tolerance=all saltea un mensaje que no puede convertir.'));
      s += k.line(456, 198, 456, 211, C.blue) + k.txt(463, 209, t('creates', 'crea'), 10, C.blue);
      s += k.box(410, 212, 298, 56, t('Sink task 0', 'Tarea 0 del sink'), failed ? 'FAILED' : 'RUNNING', failed ? C.red : C.purple, 'sinktask', t('The task of the sink: it reads the topic as a consumer group.', 'La tarea del sink: lee el tópico como un consumer group.'));
    } else s += k.txt(559, 210, t('ready to take tasks', 'lista para tomar tareas'), 13, C.muted, 'middle');
    s += k.route([[110, 328], [110, 300]], C.blue);
    s += k.box(20, 330, 180, 64, 'REST API', 'PUT /connectors/…/config', C.blue, 'rest', t('Where a connector is created or updated, in any Connect worker of the cluster.', 'Donde se crea o actualiza un connector, en cualquier Connect worker del clúster.'));
    s += k.route([[250, 298], [250, 322]], C.green, true);
    s += k.cyl(220, 324, 280, 76, t('Internal topics', 'Tópicos internos'), 'configs · offsets · status', C.green, 'internal', t('Where the cluster keeps configurations, source offsets and statuses.', 'Donde el clúster guarda configuraciones, source offsets y estados.'));
    s += k.route([[303, 268], [303, 310], [630, 310], [630, 328]], C.orange);
    s += k.box(520, 330, 220, 60, 'lab22', t('the records of the file', 'los mensajes del archivo'), C.green, 'topic', t('The topic the source writes to, and the sink reads.', 'El tópico donde escribe el source, y que lee el sink.'));
    if (step === 2) {
      s += k.route([[700, 328], [700, 270]], C.purple);
      s += k.route([[708, 252], [748, 252], [748, 424], [742, 424]], C.orange, true);
      s += k.box(520, 400, 220, 48, t('dead letter topic', 'dead letter topic'), 'lab22-dlq', C.green, 'dlq', t('errors.deadletterqueue.topic.name: each skipped record lands here, with its error in the headers.', 'errors.deadletterqueue.topic.name: cada mensaje salteado cae acá, con su error en los headers.'));
    }
    k.toggle('toggle', 'Task', 'Tarea', [[false, 'Running', 'Andando'], [true, 'Failed', 'Fallada']], failed);
    return s;
  };

  // 23 From a database to an event: CDC reads the log of the database; an outbox gives the change a business meaning.
  M['outbox-cdc'] = (k) => {
    const { step, t, C } = k;
    const crashed = !!k.value('toggle', false);
    let s = head(k, 'FROM A DATABASE TO AN EVENT', 'DE UNA BASE DE DATOS A UN EVENTO', [
      ['CDC reads the log of the database.', 'CDC lee el log de la base.'],
      ['One transaction: the row and its event.', 'Una transacción: la fila y su evento.'],
      ['The event ID survives a retry.', 'El ID del evento sobrevive a un reintento.'],
    ]);
    s += k.box(20, 112, 130, 64, t('Café', 'Café'), t('application', 'aplicación'), C.orange, 'cafe', t('The application of the café: it saves orders in PostgreSQL.', 'La aplicación del café: guarda pedidos en PostgreSQL.'));
    s += k.line(150, 150, 194, 155, C.orange);
    s += area(k, 180, 96, 300, 232, 'POSTGRESQL', 'db', t('The database of the café.', 'La base de datos del café.'));
    s += k.box(196, 126, 268, 54, 'orders', 'order-42 · ACCEPTED', C.green, 'order', t('The table of orders: the row of order-42.', 'La tabla de pedidos: la fila de order-42.'));
    if (step >= 1) s += k.box(196, 190, 268, 54, 'outbox', crashed ? t('event-42 · still pending', 'event-42 · todavía pendiente') : t('event-42 · pending', 'event-42 · pendiente'), C.green, 'outbox', t('The outbox table: the event row, written in the same transaction as the order.', 'La tabla outbox: la fila del evento, escrita en la misma transacción que el pedido.'));
    s += k.box(196, 258, 268, 54, t('Transaction log', 'Log de transacciones'), 'WAL', C.muted, 'wal', t('Every committed change, in order: what a CDC connector reads.', 'Cada cambio confirmado, en orden: lo que lee un connector CDC.'));
    const relay = step === 0 ? [t('CDC connector', 'Connector CDC'), t('a Kafka Connect source', 'un source de Kafka Connect')] : [t('Relay', 'Relay'), crashed ? t('crashed before marking sent', 'se cayó antes de marcar enviado') : t('publishes pending rows', 'publica las filas pendientes')];
    s += k.box(510, 170, 230, 64, relay[0], relay[1], crashed && step >= 1 ? C.red : C.blue, 'relay', t('It reads the database and writes to Kafka: a CDC connector reads the log, a relay polls the outbox.', 'Lee la base y escribe en Kafka: un connector CDC lee el log, un relay consulta la outbox.'));
    s += step === 0 ? k.route([[464, 285], [492, 285], [492, 202], [508, 202]], C.purple, true) : k.route([[464, 217], [492, 217], [492, 202], [508, 202]], C.purple, true);
    s += k.line(625, 234, 625, 298, C.orange);
    s += k.log(510, 300, 230, 'orders.events', [], 'topic', t('The topic of the events of the café.', 'El tópico de los eventos del café.'));
    if (step === 2) {
      s += k.route([[551, 362], [551, 412], [222, 412]], C.purple);
      s += k.box(20, 384, 200, 56, t('Consumer', 'Consumidor'), t('drops a repeated event ID', 'descarta un ID de evento repetido'), C.purple, 'consumer', t('It keeps the event IDs it applied, so a second E42 changes nothing.', 'Guarda los IDs de evento que aplicó, así que un segundo E42 no cambia nada.'));
    }
    // The relay exists from scene 2 on; before it, there is nothing to crash.
    if (step >= 1) k.toggle('toggle', 'Relay', 'Relay', [[false, 'Running', 'Andando'], [true, 'Crashed', 'Caído']], crashed);
    return s;
  };

  // The third scene of 24: the count by customer, when the key of the orders is the order. On the left,
  // the two orders of c1 in two partitions, so in two instances; on the right, the same instances after
  // the repartition topic. The partitions are those of the real partitioner with three: o1 and c2 go to
  // P1; o2, o3 and c1, to P2.
  const repartition = (k) => {
    const { t, C } = k;
    let s = k.heading(t('A STREAM BECOMES A TABLE', 'UN STREAM SE VUELVE UNA TABLA'), t('A new key means one more trip through Kafka.', 'Una clave nueva quiere decir una vuelta más por Kafka.'));
    const own = t('An order, with its customer inside. Its key is the order.', 'Un pedido, con su cliente adentro. Su clave es el pedido.'), again = t('The same order, written again with the customer as the key.', 'El mismo pedido, escrito de nuevo con el cliente como clave.');
    const rows = [
      { y: 130, p: 'P1', n: 'A', orders: [['o1', 'c1']], keyed: [['c2', 'o2']], total: 'c2 → 1' },
      { y: 310, p: 'P2', n: 'B', orders: [['o2', 'c2'], ['o3', 'c1']], keyed: [['c1', 'o1'], ['c1', 'o3']], total: 'c1 → 2' },
    ];
    for (const { y, p, n, orders, keyed, total } of rows) {
      s += k.log(16, y, 150, t('orders · ', 'pedidos · ') + p, orders.map(([label, offset]) => ({ label, offset, id: label, info: own })), 'orders' + p, t(`Partition ${p} of the orders. The key, the order, chose it when the record was written.`, `Partición ${p} de los pedidos. La eligió la clave, el pedido, cuando se escribió el mensaje.`));
      s += area(k, 188, y - 34, 154, 150, t('INSTANCE ', 'INSTANCIA ') + n, 'inst' + n, t(`One instance of your application. It reads only ${p}.`, `Una instancia de tu aplicación. Lee solo ${p}.`));
      s += k.box(200, y, 130, 54, 'selectKey()', t('key: the customer', 'clave: el cliente'), C.blue, 'select' + n, t('It changes the key in memory. The record stays in its partition.', 'Cambia la clave en la memoria. El mensaje sigue en su partición.'));
      s += k.log(406, y, 150, 'repartition topic · ' + p, keyed.map(([label, offset]) => ({ label, offset, id: label + offset, info: again })), 'keyed' + p, t(`Partition ${p} of the repartition topic: all the records of a customer are in the same one. Kafka Streams creates this topic.`, `Partición ${p} del repartition topic: todos los mensajes de un cliente están en la misma. Este tópico lo crea Kafka Streams.`));
      s += area(k, 578, y - 34, 170, 150, t('INSTANCE ', 'INSTANCIA ') + n, 'again' + n, t(`The same instance ${n}: now it reads ${p} of the repartition topic.`, `La misma instancia ${n}: ahora lee ${p} del repartition topic.`));
      s += k.box(590, y, 146, 34, 'count()', '', C.blue, 'count' + n, t('It adds one for each record of its customer.', 'Suma uno por cada mensaje de su cliente.')) + k.cyl(590, y + 52, 146, 58, 'state store', total, C.green, 'total' + n, t('The counts of the customers of its partition, whole.', 'Las cuentas de los clientes de su partición, completas.'));
      s += k.line(168, y + 27, 197, y + 27, C.purple) + k.line(558, y + 17, 587, y + 17, C.purple) + k.line(650, y + 36, 650, y + 60, C.green) + k.line(676, y + 60, 676, y + 36, C.purple);
    }
    s += k.line(332, 164, 403, 322, C.orange) + k.line(332, 326, 403, 178, C.orange) + k.line(332, 345, 403, 345, C.orange);
    s += k.txt(380, 450, t('Each topic also has a P0, empty in this example.', 'Cada tópico tiene también una P0, vacía en este ejemplo.'), 11, C.muted, 'middle');
    return s;
  };

  // 24 A stream becomes a table: a topology inside your process, a local store, its changelog. count()
  // reads and writes the state store; the KTable is the name of that table in the code, not another copy.
  // What goes on along the topology is each change, and it ends in the output topic.
  M['streams-topology'] = (k) => {
    const { step, t, C } = k;
    if (step === 2) return repartition(k);
    const count = Math.min(5, Math.max(1, k.value('count', 3)));
    const events = ['A', 'A', 'B', 'A', 'B'].slice(0, count);
    const totals = {};
    const changes = events.map((x) => `${x}→${(totals[x] = (totals[x] || 0) + 1)}`);
    const table = Object.entries(totals).map(([x, n]) => `${x} → ${n}`).join(' · ');
    let s = head(k, 'A STREAM BECOMES A TABLE', 'UN STREAM SE VUELVE UNA TABLA', [
      ['A topology runs inside your process.', 'Una topología corre adentro de tu proceso.'],
      ['A changelog makes local state recoverable.', 'Un changelog hace recuperable el estado local.'],
      ['', ''],
      ['One record at a time, and a clock.', 'Un mensaje por vez, y un reloj.'],
      ['Each crossing needs a Serde.', 'Cada cruce necesita un Serde.'],
    ]);
    if (step === 4) {
      s += area(k, 196, 96, 368, 262, t('YOUR PROGRAM · OBJECTS', 'TU PROGRAMA · OBJETOS'), 'sprog', t('In memory there are objects: a text, a Double. No Serde is needed from one step to the next.', 'En la memoria hay objetos: un texto, un Double. De un paso al siguiente no hace falta ningún Serde.'));
      s += k.box(16, 140, 130, 62, t('sales', 'ventas'), 'bytes · "20.5"', C.orange, 'sbytes', t('The topic keeps bytes. These are the ones of a text.', 'El tópico guarda bytes. Estos son los de un texto.')) + k.box(614, 140, 130, 62, t('totals', 'totales'), 'bytes · 30.5', C.orange, 'stotal', t('The output topic, also in bytes.', 'El tópico de salida, también en bytes.'));
      s += k.box(216, 140, 150, 62, 'mapValues()', t('"20.5" → 20.5 · a Double', '"20.5" → 20.5 · un Double'), C.blue, 'smap', t('It parses the text. The result is a Double, in memory.', 'Convierte el texto. El resultado es un Double, en la memoria.')) + k.box(394, 140, 150, 62, 'reduce()', t('adds up the Doubles', 'suma los Double'), C.blue, 'sreduce', t('It has to keep the sum: it saves it in the store.', 'Tiene que guardar la suma: la escribe en el store.'));
      s += k.line(146, 171, 213, 171, C.purple) + k.line(366, 171, 391, 171, C.purple) + k.line(544, 171, 611, 171, C.purple) + k.line(469, 204, 469, 274, C.green);
      s += k.cyl(394, 276, 150, 66, 'state store', 'bytes', C.green, 'sstore', t('On the disk of the instance, in bytes: this crossing needs a Serde too.', 'En el disco de la instancia, en bytes: este cruce también necesita un Serde.'));
      s += k.chip(148, 212, 'Consumed', C.amber) + k.chip(570, 212, 'Produced', C.amber) + k.chip(480, 222, 'Grouped', C.amber) + k.chip(480, 246, 'Materialized', C.amber);
      s += note(k, 214, 234, 158, 104, 'Serde', [t('serializer:', 'serializer:'), t('   object → bytes', '   objeto → bytes'), 'deserializer:', t('   bytes → object', '   bytes → objeto')], C.purple, 'serde', t('One class with the two: Serdes.String(), Serdes.Double(), or one of your own for an object.', 'Una clase con los dos: Serdes.String(), Serdes.Double(), o una tuya para un objeto.'));
      s += note(k, 16, 372, 728, 78, t('The line that was missing', 'La línea que faltaba'), ['.groupByKey(Grouped.with(Serdes.String(), Serdes.Double()))', t('default.value.serde is String: without that line, reduce() fails with a ClassCastException', 'default.value.serde es String: sin esa línea, reduce() falla con una ClassCastException')], C.ink, 'sfix', t('reduce() and its store take the Serde of the group.', 'reduce() y su store toman el Serde del grupo.'));
      return s;
    }
    if (step === 3) {
      s += k.box(20, 116, 110, 56, 'o1', t('one record', 'un mensaje'), C.purple, 'pin', t('Each record of the input, one at a time.', 'Cada mensaje de la entrada, de a uno.'));
      s += k.line(130, 144, 167, 144, C.purple);
      s += k.box(170, 112, 200, 64, 'Processor', 'process(record)', C.blue, 'pproc', t('Your class. Its context gives it the stores, the forward() to the next step and the schedule() of a punctuator.', 'Tu clase. Su contexto le da los stores, el forward() al paso siguiente y el schedule() de un punctuator.'));
      s += k.line(370, 134, 437, 120, C.orange) + k.line(370, 154, 437, 170, C.orange);
      s += k.box(440, 96, 300, 46, t('to the kitchen', 'a la cocina'), '', C.orange, 'pout1', t('One of the two next steps.', 'Uno de los dos pasos siguientes.')) + k.box(440, 150, 300, 46, t('to review', 'a revisión'), '', C.orange, 'pout2', t('The other one: your code chooses, for each record.', 'El otro: elige tu código, por cada mensaje.'));
      s += k.line(250, 178, 250, 215, C.green) + k.line(290, 215, 290, 179, C.purple);
      s += k.cyl(170, 212, 200, 74, 'state store', t('it reads and saves', 'lee y guarda'), C.green, 'pstore', t('With the same changelog as those of the DSL.', 'Con el mismo changelog que los del DSL.'));
      s += note(k, 440, 212, 300, 82, 'Punctuator', [t('STREAM_TIME: only if records come in', 'STREAM_TIME: solo si entran mensajes'), t('WALL_CLOCK_TIME: by the clock', 'WALL_CLOCK_TIME: por el reloj')], C.blue, 'pclock', t('context.schedule() sets how often, and which of the two times.', 'context.schedule() fija cada cuánto, y con cuál de los dos tiempos.'));
      s += note(k, 20, 316, 330, 100, t('A prefix for each client inside', 'Un prefijo para cada cliente de adentro'), ['consumer.max.poll.records=100', 'producer.linger.ms=20', 'main.consumer. · restore.consumer.'], C.ink, 'pprefix', t('In the configuration of Kafka Streams. There is also admin.', 'En la configuración de Kafka Streams. También está admin.'));
      s += note(k, 366, 316, 374, 100, t('To process it all again', 'Para procesar todo otra vez'), [t('1. stop every instance', '1. detener todas las instancias'), t('2. kafka-streams-application-reset.sh', '2. kafka-streams-application-reset.sh'), t('3. start, with cleanUp() before start()', '3. levantar, con cleanUp() antes de start()')], C.red, 'preset', t('With an instance alive, the result would be wrong.', 'Con una instancia viva, el resultado saldría mal.'));
      return s;
    }
    s += k.log(20, 112, 355, t('orders · input topic', 'orders · tópico de entrada'), events.map((label, i) => ({ label, id: 's' + i, info: t(`An event with key ${label}.`, `Un evento con clave ${label}.`) })), 'stream', t('The input topic: one event after another. In your code it is a KStream.', 'El tópico de entrada: un evento tras otro. En tu código es un KStream.'));
    s += k.log(385, 112, 355, t('counts · output topic', 'counts · tópico de salida'), changes.map((label, i) => ({ label, id: 'o' + i, info: t(`The count changed: ${label}.`, `La cuenta cambió: ${label}.`) })), 'out', t('The output topic: one record for each change of the count.', 'El tópico de salida: un mensaje por cada cambio de la cuenta.'));
    s += area(k, 20, 186, 720, 184, '', 'app', t('Kafka Streams is a library: the topology runs here, not in the broker.', 'Kafka Streams es una biblioteca: la topología corre acá, no en el broker.')) + k.txt(236, 205, t('YOUR JAVA PROCESS · KAFKA STREAMS', 'TU PROCESO JAVA · KAFKA STREAMS'), 11, C.muted, 'start', 'letter-spacing="1.5" font-weight="700"');
    s += k.line(111, 175, 111, 213, C.purple);
    s += k.box(36, 216, 150, 50, 'groupByKey()', t('same key', 'misma clave'), C.blue, 'op1', t('It says that the records are taken by their key, the one they already have.', 'Dice que los mensajes se toman por su clave, la que ya traen.'));
    s += k.box(236, 216, 150, 50, 'count()', t('adds one per key', 'suma uno por clave'), C.blue, 'op2', t('For each record it reads the count of its key from the state store, adds one and saves it again.', 'Por cada mensaje lee del state store la cuenta de su clave, suma uno y la vuelve a guardar.'));
    s += k.box(560, 216, 164, 50, 'toStream()', t('and to(), which writes', 'y to(), que escribe'), C.blue, 'op3', t('It turns each change of the table into an event, and to() writes it to the output topic.', 'Convierte cada cambio de la tabla en un evento, y to() lo escribe en el tópico de salida.'));
    s += k.line(188, 241, 233, 241, C.blue);
    s += k.line(388, 241, 557, 241, C.blue) + k.txt(472, 232, t('each change', 'cada cambio'), 11, C.muted, 'middle');
    s += k.line(642, 214, 642, 177, C.orange);
    s += k.line(290, 268, 290, 299, C.green) + k.line(332, 300, 332, 269, C.purple);
    s += k.txt(282, 287, t('saves', 'guarda'), 11, C.muted, 'end') + k.txt(340, 287, t('reads', 'lee'), 11, C.muted);
    s += k.cyl(236, 296, 250, 66, 'state store', table, C.green, 'store', t('Where the counts are kept: on the disk of this instance.', 'Donde están guardadas las cuentas: en el disco de esta instancia.'));
    s += k.txt(499, 335, '=', 20, C.purple, 'middle', 'font-weight="650"');
    k.details('table', t('It is not another copy: KTable is the name that the table of the state store has in your code. It is what count() returns.', 'No es otra copia: KTable es el nombre que tiene en tu código la tabla del state store. Es lo que devuelve count().'));
    s += `<g class="selectable" tabindex="0" role="button" aria-label="KTable" data-node="table"><rect x="512" y="304" width="212" height="50" rx="12" fill="${C.glass}" stroke="${C.purple}" stroke-width="1.5" stroke-dasharray="5 5"/>${k.txt(618, 325, 'KTable', 15, C.purple, 'middle', 'font-weight="650"')}${k.txt(618, 344, t('its name in your code', 'su nombre en tu código'), 11, C.muted, 'middle')}</g>`;
    s += k.box(36, 304, 164, 50, 'Serdes', 'bytes ⇄ String, Long', C.ink, 'serdes', t('A serializer with its deserializer, for each key and value the topology reads or writes.', 'Un serializer con su deserializer, para cada clave y valor que la topología lee o escribe.'));
    if (step >= 1) {
      s += k.line(470, 359, 470, 391, C.green, true);
      s += k.log(385, 394, 355, 'changelog', changes.map((label, i) => ({ label, id: 'ch' + i })), 'changelog', t('A Kafka topic with every change of the store: a lost store is rebuilt from it.', 'Un tópico de Kafka con cada cambio del store: un store perdido se reconstruye desde acá.'));
    }
    k.button('append', 'Add an event', 'Agregá un evento');
    return s;
  };

  // The page "What Kafka is": one café with a table (0), and 300 cafés whose orders many systems need (1).
  M['why-kafka'] = (k) => {
    const { step, t, C } = k;
    if (step === 0) {
      let s = k.heading(t('ONE CAFÉ', 'UN SOLO CAFÉ'), t('A table between the till and the kitchen is enough.', 'Alcanza con una tabla entre la caja y la cocina.'));
      s += k.box(30, 190, 160, 80, t('Till', 'Caja'), t('saves the order', 'guarda el pedido'), C.orange, 'till', t('It inserts a row for each order.', 'Inserta una fila por cada pedido.'));
      s += k.cyl(290, 150, 180, 160, t('Table: orders', 'Tabla: pedidos'), t('o1 ready · o2 pending', 'o1 listo · o2 pendiente'), C.green, 'table', t('One row for each order, with its state. Any query answers at once.', 'Una fila por pedido, con su estado. Cualquier consulta contesta en el momento.'));
      s += k.box(570, 190, 160, 80, t('Kitchen', 'Cocina'), t('looks for the pending', 'busca los pendientes'), C.purple, 'kitchen', t('It asks for the pending orders and, when one is done, changes its state.', 'Pide los pedidos pendientes y, cuando uno está hecho, le cambia el estado.'));
      s += k.line(192, 230, 287, 230, C.orange) + k.line(473, 214, 567, 214, C.purple) + k.line(567, 248, 473, 248, C.green);
      s += k.txt(520, 204, t('pending', 'pendientes'), 12, C.muted, 'middle') + k.txt(520, 268, t('o2 ready', 'o2 listo'), 12, C.muted, 'middle');
      return s + k.txt(380, 400, t('Two programs, one table, nothing else to run.', 'Dos programas, una tabla y nada más para operar.'), 13, C.muted, 'middle');
    }
    let s = k.heading(t('300 CAFÉS', '300 CAFÉS'), t('It is written once; each system reads it at its own pace.', 'Se escribe una vez; cada sistema lo lee a su ritmo.'));
    s += k.box(20, 214, 130, 76, t('300 tills', '300 cajas'), t('they know no reader', 'no conocen a nadie'), C.orange, 'tills', t('They write each order once. They do not know who will read it, today or next year.', 'Escriben cada pedido una vez. No saben quién lo va a leer, hoy o el año que viene.'));
    s += k.log(200, 222, 219, t('topic: orders', 'tópico: pedidos'), [0, 1, 2].map((i) => ({ label: 'o' + (i + 1), offset: i, id: 'o' + i, info: t('The order ' + (i + 1) + '. Reading it does not take it out.', 'El pedido ' + (i + 1) + '. Leerlo no lo saca.') })), 'topic', t('What happened, in order, for as long as you decide to keep it.', 'Lo que pasó, en orden, por el tiempo que decidas guardarlo.'));
    s += k.line(152, 252, 197, 252, C.orange);
    [
      [t('Kitchen', 'Cocina'), t('its table: what to prepare', 'su tabla: qué preparar')],
      [t('Billing', 'Facturación'), t('its table: invoices', 'su tabla: facturas')],
      [t('Stock', 'Stock'), t('its table: what is left', 'su tabla: qué queda')],
      [t('Points', 'Puntos'), t('its table: points of each customer', 'su tabla: puntos por cliente')],
      [t('Reports', 'Informes'), t('its table: sales', 'su tabla: ventas')],
      [t('One more, tomorrow', 'Otro más, mañana'), t('it starts from the beginning', 'empieza desde el principio')],
    ].forEach(([name, sub], i) => {
      const y = 84 + 61 * i, late = i === 5;
      s += k.box(520, y, 220, 52, name, sub, late ? C.blue : C.purple, 'r' + i, late ? t('A system that did not exist when the orders were written. It reads those the topic still has, and nobody has to change anything.', 'Un sistema que no existía cuando se escribieron los pedidos. Lee los que el tópico todavía tiene, y nadie tiene que cambiar nada.') : t('It is a group of its own, with its own bookmark, and it keeps in its database only what it needs.', 'Es un grupo aparte, con su propio señalador, y guarda en su base solo lo que necesita.'));
      s += k.arrow(421, 252, 517, y + 26, late ? C.blue : C.purple, late);
    });
    return s;
  };

  // The page "What Kafka Streams is": the total of each customer, by hand (0) and with the library (1).
  // What is in Kafka goes on the left and what is in your application on the right, in both.
  M['streams-about'] = (k) => {
    const { step, t, C } = k;
    const kafka = (h) => area(k, 20, 92, 280, h, t('KAFKA · TOPICS', 'KAFKA · TÓPICOS'), 'kafka', t('The brokers store these topics. They do none of the work of the drawing.', 'Los brokers guardan estos tópicos. No hacen nada del trabajo del dibujo.'));
    const orders = k.box(36, 122, 248, 54, t('orders', 'pedidos'), t('key: the order', 'clave: el pedido'), C.orange, 'orders', t('The orders of the café: c1 spends 100, c2 spends 50, c1 spends 200. The key is the order, not the customer.', 'Los pedidos del café: c1 gasta 100, c2 gasta 50, c1 gasta 200. La clave es el pedido, no el cliente.'));
    const result = (y) => k.box(36, y, 248, 54, t('totals', 'totales'), t('key: the customer', 'clave: el cliente'), C.orange, 'totals', t('The result, for whoever wants to read it: each new total of each customer.', 'El resultado, para quien lo quiera leer: cada total nuevo de cada cliente.'));
    if (step === 0) {
      let s = k.heading(t('BY HAND', 'A MANO'), t('The memory is in another server.', 'La memoria está en otro servidor.'));
      s += kafka(330) + orders + result(338);
      s += area(k, 350, 92, 190, 330, t('YOUR APPLICATION', 'TU APLICACIÓN'), 'app', t('A program of yours, with a consumer and a producer.', 'Un programa tuyo, con un consumidor y un productor.'));
      s += k.box(364, 122, 162, 54, t('consumer', 'consumidor'), t('reads an order', 'lee un pedido'), C.purple, 'consumer', t('It reads an order and asks the database to add its amount.', 'Lee un pedido y le pide a la base que sume su monto.'));
      s += k.box(364, 338, 162, 54, t('producer', 'productor'), t('sends the new total', 'manda el total nuevo'), C.orange, 'producer', t('It sends the total that the database gave back.', 'Manda el total que devolvió la base.'));
      s += k.cyl(584, 208, 156, 92, t('database', 'base de datos'), 'c1 → 300', C.ink, 'database', t('One row for each customer. It is a server apart: one more thing to run, and a trip for each order.', 'Una fila por cliente. Es un servidor aparte: una cosa más para operar, y un viaje por cada pedido.'));
      s += k.line(286, 149, 361, 149, C.purple) + k.line(361, 365, 287, 365, C.orange);
      s += k.route([[528, 149], [662, 149], [662, 204]], C.blue) + k.route([[662, 303], [662, 365], [530, 365]], C.blue);
      s += k.txt(662, 136, t('add 200 to c1', 'sumá 200 a c1'), 12, C.muted, 'middle') + k.txt(662, 384, t('c1 has 300', 'c1 tiene 300'), 12, C.muted, 'middle');
      return s;
    }
    let s = k.heading(t('WITH KAFKA STREAMS', 'CON KAFKA STREAMS'), t('The memory is in your application; its copy, in Kafka.', 'La memoria está en tu aplicación; su copia, en Kafka.'));
    s += kafka(350) + orders;
    s += k.box(36, 204, 248, 54, 'repartition topic', t('key: the customer', 'clave: el cliente'), C.blue, 'repartition', t('The same orders, written again with the customer as the key: all those of c1 go to the same partition. The library creates this topic.', 'Los mismos pedidos, escritos de nuevo con el cliente como clave: todos los de c1 van a la misma partición. Este tópico lo crea la biblioteca.'));
    s += k.box(36, 368, 248, 54, 'changelog', t('each change of the table', 'cada cambio de la tabla'), C.green, 'changelog', t('Each change of the state store. Another machine can rebuild the table by reading it. The library creates this topic.', 'Cada cambio del state store. Otra máquina puede rehacer la tabla leyéndolo. Este tópico lo crea la biblioteca.'));
    s += result(286);
    s += area(k, 410, 92, 330, 350, t('YOUR APPLICATION · KAFKA STREAMS', 'TU APLICACIÓN · KAFKA STREAMS'), 'app', t('Your Java program, with the library inside. All the work of the drawing is done here.', 'Tu programa Java, con la biblioteca adentro. Todo el trabajo del dibujo se hace acá.'));
    s += k.box(440, 122, 270, 54, t('1 · group by customer', '1 · agrupá por cliente'), 'groupBy()', C.purple, 'group', t('It reads each order and gives it a new key, the customer.', 'Lee cada pedido y le da una clave nueva, el cliente.'));
    s += k.box(440, 212, 270, 54, t('2 · add up', '2 · sumá'), 'aggregate()', C.purple, 'add', t('It adds the amount to the total of that customer. c1 starts at 0, goes to 100 and then to 300.', 'Suma el monto al total de ese cliente. c1 empieza en 0, pasa a 100 y después a 300.'));
    s += k.cyl(440, 300, 270, 92, 'state store', 'c1 → 300 · c2 → 50', C.green, 'store', t('The table of totals, on the disk of your application.', 'La tabla de totales, en el disco de tu aplicación.'));
    s += k.line(286, 149, 437, 149, C.purple) + k.line(437, 166, 287, 218, C.orange) + k.line(286, 236, 437, 230, C.purple);
    // aggregate() reads the total and saves the new one; the result goes out of the function, not of the store.
    s += k.line(552, 268, 552, 303, C.green) + k.line(598, 303, 598, 269, C.purple) + k.line(437, 257, 287, 306, C.orange) + k.line(437, 372, 287, 392, C.green);
    s += k.txt(544, 289, t('saves', 'guarda'), 11, C.muted, 'end') + k.txt(606, 289, t('reads', 'lee'), 11, C.muted);
    return s;
  };

  // 25 State, aggregations and joins. Scene 1, the total of each customer: what is in Kafka on the left,
  // what is in the application on the right. Scene 2, three joins, one panel each. Scene 3, a query to the
  // instance that holds the key. Partitions are those of the real partitioner with three: c2 goes to P1,
  // c1 and c3 to P2.
  M['streams-stateful'] = (k) => {
    const { step, t, C } = k;
    let s = head(k, 'STATE, AGGREGATIONS AND JOINS', 'ESTADO, AGREGACIONES Y JOINS', [
      ['How much has each customer spent?', '¿Cuánto gastó cada cliente?'],
      ['Three joins, three rules.', 'Tres joins, tres reglas.'],
      ['Ask the instance that holds the key.', 'Preguntale a la instancia que tiene la clave.'],
      ['What goes out, what stays, and what takes memory.', 'Qué sale, qué se queda y qué ocupa memoria.'],
    ]);
    if (step === 0) {
      s += area(k, 12, 84, 324, 364, t('KAFKA · TOPICS', 'KAFKA · TÓPICOS'), 'kafka', t('Topics, on the brokers. The brokers keep them and do none of the adding.', 'Tópicos, en los brokers. Los brokers los guardan y no hacen ninguna suma.'));
      const spent = [['o1', 'c1', 100], ['o2', 'c2', 50], ['o3', 'c1', 200], ['o4', 'c3', 70]];
      s += k.log(24, 132, 300, t('orders · key: the order', 'pedidos · clave: el pedido'), spent.map(([o, c, n], i) => ({ label: o, offset: c + ':' + n, id: 'so' + i, info: t(`Order ${o}: ${c} spent ${n}. The key is the order.`, `Pedido ${o}: ${c} gastó ${n}. La clave es el pedido.`) })), 'orders', t('The orders of the café, with the order as the key. The customer is inside the value.', 'Los pedidos del café, con el pedido como clave. El cliente está adentro del valor.'));
      s += k.log(24, 224, 300, t('repartition topic · key: the customer', 'repartition topic · clave: el cliente'), spent.map(([o, c, n], i) => ({ label: c, offset: n, id: 're' + i, info: t(`Order ${o}, written again with ${c} as the key.`, `El pedido ${o}, escrito de nuevo con ${c} como clave.`) })), 'repartition', t('The same orders, now with the customer as the key: all those of c1 go to the same partition. Kafka Streams creates this topic.', 'Los mismos pedidos, ahora con el cliente como clave: todos los de c1 van a la misma partición. Este tópico lo crea Kafka Streams.'));
      s += k.box(24, 380, 300, 52, 'changelog', t('each change of the state store', 'cada cambio del state store'), C.green, 'changelog', t('Each new total, in Kafka. Another instance can rebuild the state store by reading it. Kafka Streams creates this topic.', 'Cada total nuevo, en Kafka. Otra instancia puede rehacer el state store leyéndolo. Este tópico lo crea Kafka Streams.'));
      s += k.box(24, 306, 300, 52, t('totals', 'totales'), t('the result, for whoever reads it', 'el resultado, para quien lo lea'), C.orange, 'totals', t('The output topic of the application: each new total of each customer.', 'El tópico de salida de la aplicación: cada total nuevo de cada cliente.'));
      s += area(k, 400, 84, 348, 364, t('YOUR APPLICATION', 'TU APLICACIÓN'), 'app', t('Your Java program, with Kafka Streams inside. The grouping and the adding are done here.', 'Tu programa Java, con Kafka Streams adentro. Acá se agrupa y se suma.'));
      s += k.box(424, 136, 300, 54, t('1 · group by customer', '1 · agrupá por cliente'), 'groupBy()', C.purple, 'group', t('It reads each order and gives it a new key, the customer.', 'Lee cada pedido y le da una clave nueva, el cliente.'));
      s += k.box(424, 228, 300, 54, t('2 · add up, from 0', '2 · sumá, desde 0'), 'aggregate()', C.purple, 'agg', t('It adds each amount to the total of its customer. The initializer says where a new customer starts: at 0. What it returns is a KTable: the name, in your code, of the table of the state store.', 'Suma cada monto al total de su cliente. El initializer dice desde dónde arranca un cliente nuevo: desde 0. Lo que devuelve es una KTable: el nombre, en tu código, de la tabla del state store.'));
      s += k.cyl(424, 324, 300, 96, t('3 · state store', '3 · state store'), 'c1 → 300 · c2 → 50 · c3 → 70', C.green, 'store', t('The table of totals, on the disk of your application.', 'La tabla de totales, en el disco de tu aplicación.'));
      s += k.line(326, 156, 421, 156, C.purple) + k.line(421, 176, 327, 238, C.orange) + k.line(326, 258, 421, 246, C.purple);
      // aggregate() reads the total and saves the new one; the result goes out of the function, not of the store.
      s += k.line(552, 284, 552, 327, C.green) + k.line(598, 327, 598, 285, C.purple) + k.line(421, 272, 327, 326, C.orange) + k.line(421, 386, 327, 404, C.green);
      s += k.txt(544, 308, t('saves', 'guarda'), 11, C.muted, 'end') + k.txt(606, 308, t('reads', 'lee'), 11, C.muted);
      return s;
    }
    if (step === 1) {
      s += area(k, 12, 84, 736, 210, t('1 · STREAM + TABLE', '1 · STREAM + TABLA'), 'byTable', t('Each order looks up the row of its customer. The two topics have the same key and the same number of partitions.', 'Cada pedido busca la fila de su cliente. Los dos tópicos tienen la misma clave y la misma cantidad de particiones.'));
      const row = (y, p, orders, who, name, inst, id) =>
        k.log(24, y, 152, t(`orders · P${p}`, `pedidos · P${p}`), orders.map((o, i) => ({ label: o, offset: who, id: id + 'o' + i, info: t(`Order ${o}, with ${who} as the key.`, `Pedido ${o}, con ${who} como clave.`) })), 'orders' + p, t(`Partition P${p} of the orders, with the customer as the key.`, `Partición P${p} de los pedidos, con el cliente como clave.`)) +
        k.log(620, y, 104, t(`customers · P${p}`, `clientes · P${p}`), [{ label: who, offset: name, id: id + 'c', info: t(`${who} is ${name}.`, `${who} es ${name}.`) }], 'customers' + p, t(`Partition P${p} of the customers: the same number as that of their orders.`, `Partición P${p} de los clientes: el mismo número que la de sus pedidos.`)) +
        k.zone(204, y - 22, 366, 88, '') + k.txt(218, y - 6, inst, 11, C.muted, 'start', 'letter-spacing="1.5" font-weight="700"') +
        k.box(218, y + 4, 142, 54, 'join()', t('out: ', 'sale: ') + orders[0] + ' · ' + name, C.purple, 'join' + p, t('It has the order and its customer at hand, because both came from the same partition number. A new order comes out, with the name, and it goes on to the next step.', 'Tiene a mano el pedido y su cliente, porque los dos vinieron del mismo número de partición. Sale un pedido nuevo, con el nombre, y sigue al próximo paso.')) +
        k.cyl(424, y - 6, 134, 68, 'state store', 'KTable: ' + who + ' → ' + name, C.green, 'table' + p, t('Only the customers of its partition. KTable is the name of this table in your code.', 'Solo los clientes de su partición. KTable es el nombre de esta tabla en tu código.')) +
        k.line(178, y + 30, 215, y + 30, C.purple) + k.line(618, y + 30, 561, y + 30, C.purple) +
        k.line(362, y + 24, 421, y + 24, C.blue) + k.line(422, y + 40, 363, y + 40, C.purple) + k.txt(392, y + 18, who + '?', 11, C.muted, 'middle') + k.txt(392, y + 55, name, 11, C.muted, 'middle');
      s += row(132, 1, ['o2'], 'c2', 'Beto', t('INSTANCE A', 'INSTANCIA A'), 'a') + row(224, 2, ['o1', 'o3'], 'c1', 'Ana', t('INSTANCE B', 'INSTANCIA B'), 'b');
      s += area(k, 12, 306, 362, 142, '2 · STREAM + GLOBALKTABLE', 'byGlobal', t('Every instance keeps the whole table, so the partition of the order does not matter.', 'Cada instancia guarda la tabla entera, así que la partición del pedido no importa.'));
      s += k.box(28, 334, 330, 26, t('customers, all the partitions', 'clientes, todas las particiones'), '', C.orange, 'allCustomers', t('Every instance reads the whole topic of customers.', 'Cada instancia lee el tópico entero de clientes.'));
      for (const [x, n] of [[28, 'A'], [200, 'B']]) s += k.line(x + 79, 361, x + 79, 383, C.purple) + k.cyl(x, 381, 158, 62, t('instance ', 'instancia ') + n, 'c1 → Ana · c2 → Beto', C.green, 'global' + n, t('The whole table of customers, on this instance.', 'La tabla entera de clientes, en esta instancia.'));
      s += area(k, 386, 306, 362, 142, '3 · STREAM + STREAM', 'byWindow', t('Two events that happen: an order and its payment. They join only inside a window of time.', 'Dos eventos que pasan: un pedido y su pago. Se unen solo adentro de una ventana de tiempo.'));
      s += `<rect x="402" y="336" width="196" height="62" rx="10" fill="${C.amber}" opacity="0.45"/>`;
      s += k.rec(414, 345, 'o1', t('order', 'pedido'), 'mint', 'order1', t('Order o1, at second 3.', 'El pedido o1, en el segundo 3.')) + k.rec(527, 345, 'o1', t('payment', 'pago'), 'mint', 'pay1', t('The payment of o1, at second 8: inside the window, so they join.', 'El pago de o1, en el segundo 8: adentro de la ventana, así que se unen.')) + k.rec(668, 345, 'o2', t('payment', 'pago'), 'mint', 'pay2', t('The payment of o2, a day later: its order is out of the window, so they do not join.', 'El pago de o2, un día después: su pedido quedó afuera de la ventana, así que no se unen.'));
      s += k.line(402, 410, 734, 410, C.line) + k.txt(500, 430, t('window: they join', 'ventana: se unen'), 12, C.muted, 'middle') + k.txt(697, 430, t('too late', 'muy tarde'), 12, C.muted, 'middle');
      return s;
    }
    if (step === 3) {
      s += k.box(20, 112, 170, 66, 'aggregate()', t('5 changes of c1', '5 cambios de c1'), C.purple, 'cagg', t('c1 buys five times in one second.', 'c1 compra cinco veces en un segundo.'));
      s += k.line(190, 145, 237, 145, C.purple);
      s += k.box(240, 112, 200, 66, 'cache', 'statestore.cache.max.bytes', C.blue, 'ccache', t('In memory. It keeps the last change of each key until it fills up or until commit.interval.ms.', 'En memoria. Guarda el último cambio de cada clave hasta que se llena o hasta commit.interval.ms.'));
      s += k.line(440, 145, 487, 145, C.orange);
      s += k.box(490, 112, 250, 66, t('totals · output topic', 'totales · tópico de salida'), 'cleanup.policy=compact', C.orange, 'cout', t('You create it: Kafka Streams does not configure the output topics.', 'Lo creás vos: Kafka Streams no configura los tópicos de salida.'));
      s += k.line(340, 180, 340, 213, C.green);
      s += k.cyl(240, 210, 200, 76, 'state store', 'c1 → 300', C.green, 'cstore', t('RocksDB, on the disk of the instance, with its changelog in Kafka.', 'RocksDB, en el disco de la instancia, con su changelog en Kafka.'));
      s += note(k, 20, 312, 232, 84, 'KeyValueIterator', [t('all() and range() return one', 'all() y range() devuelven uno'), t('close it when you finish', 'cerralo cuando termines')], C.red, 'citer', t('Its memory is of RocksDB, outside the heap of Java.', 'Su memoria es de RocksDB, afuera del heap de Java.'));
      s += note(k, 264, 312, 232, 84, t('Retention of a window', 'Retention de una ventana'), [t('size + grace period, at least', 'tamaño + grace period, al menos'), '1 h + 15 min = 1 h 15 min'], C.blue, 'cret', t('It can be longer, for example to query old windows.', 'Puede ser más larga, por ejemplo para consultar ventanas viejas.'));
      s += note(k, 508, 312, 232, 84, t('A new version', 'Una versión nueva'), [t('the store has the old values', 'el store tiene los valores viejos'), t('read them, or change its name', 'leelos, o cambiale el nombre')], C.orange, 'cnew', t('Or do a reset, and process everything again.', 'O hacé un reset, y procesá todo otra vez.'));
      return s;
    }
    s += area(k, 12, 84, 248, 364, t('KAFKA · TOPICS', 'KAFKA · TÓPICOS'), 'kafka', t('The records already grouped by customer, in their partitions.', 'Los mensajes ya agrupados por cliente, en sus particiones.'));
    s += k.log(24, 134, 224, 'repartition topic · P1', [{ label: 'c2', offset: 50, id: 'q0', info: t('An order of the customer c2: here the key is the customer, and its amount is 50.', 'Un pedido del cliente c2: acá la clave es el cliente, y su monto es 50.') }], 'lane1', t('Partition P1: instance A reads it.', 'Partición P1: la lee la instancia A.'));
    s += k.log(24, 372, 224, 'repartition topic · P2', [['c1', 100], ['c1', 200], ['c3', 70]].map(([label, offset], i) => ({ label, offset, id: 'r' + i })), 'lane2', t('Partition P2: instance B reads it.', 'Partición P2: la lee la instancia B.'));
    s += area(k, 312, 84, 436, 364, t('YOUR APPLICATION · TWO INSTANCES', 'TU APLICACIÓN · DOS INSTANCIAS'), 'app', t('The same program, started twice. They share the partitions between them.', 'El mismo programa, levantado dos veces. Se reparten las particiones.'));
    // The topology writes the state store; your code only reads it. ya and yc: the rows of aggregate() and of your code.
    const inst = (y, n, sub, id, ya, yc) =>
      area(k, 326, y, 408, 140, t('INSTANCE ', 'INSTANCIA ') + n, 'inst' + n, t('One instance, with the totals of the customers of its partitions.', 'Una instancia, con los totales de los clientes de sus particiones.')) +
      k.box(342, ya, 168, 50, 'aggregate()', t('the topology: it adds up', 'la topología: suma'), C.purple, 'agg' + id, t('The only one that changes the state store: it reads the total and saves the new one.', 'La única que cambia el state store: lee el total y guarda el nuevo.')) +
      k.box(342, yc, 168, 50, t('Your code', 'Tu código'), t('interactive query: it reads', 'interactive query: lee'), C.blue, 'code' + id, t('It reads the state store directly, without an output topic. It cannot change it.', 'Lee el state store directamente, sin un tópico de salida. No lo puede cambiar.')) +
      k.cyl(570, y + 30, 150, 96, 'state store', sub, C.green, 'store' + id, t('Only the totals of the customers of its partitions.', 'Solo los totales de los clientes de sus particiones.')) +
      k.line(512, ya + 17, 567, ya + 17, C.green) + k.line(568, ya + 31, 513, ya + 31, C.purple) + k.line(568, yc + 23, 513, yc + 23, C.purple);
    s += inst(114, 'A', 'c2 → 50', '', 140, 196) + inst(296, 'B', 'c1 → 300 · c3 → 70', 'B', 378, 322);
    s += k.line(250, 165, 339, 165, C.purple) + k.line(250, 403, 339, 403, C.purple);
    s += k.line(470, 248, 470, 319, C.blue, true) + k.txt(480, 280, t('a call that you write', 'una llamada que escribís vos'), 12, C.muted);
    return s;
  };

  // 26 Windows. Scene 1: one counter that never stops, and the same orders counted by the hour. Scene 2:
  // when each order happened, above, and when it arrived, below. Scene 3: the five orders of the lab; what
  // each one does comes from FIVE, in assets/curriculum.js. Scene 4: other windows, one strip each.
  M['windows-grace'] = (k) => {
    const { step, t, C } = k;
    const L = (v) => (v && typeof v === 'object' ? t(v.en, v.es) : v);
    let s = head(k, 'WINDOWS', 'VENTANAS', [
      ['The same orders, with one counter and with one for each hour.', 'Los mismos pedidos, con un solo contador y con uno por hora.'],
      ['One order in which things happen, another in which they arrive.', 'Un orden en que las cosas pasan, y otro en que llegan.'],
      ['A window closes at its end plus the grace period.', 'Una ventana cierra en su final más el grace period.'],
      ['Choose the window by the question.', 'Elegí la ventana por la pregunta.'],
      ['Two failures, 10 seconds apart at most.', 'Dos fallas, a 10 segundos como mucho.'],
    ]);
    const shape = (x, y, w, h, id, info, fill, stroke, inside = '') => {
      k.details(id, info);
      return `<g class="selectable" tabindex="0" role="button" aria-label="${id}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>${inside}</g>`;
    };
    const dot = (x, y, color = C.orange) => `<circle cx="${x}" cy="${y}" r="6" fill="${color}"/>`;
    if (step === 0) {
      // Ten orders between 9 and 13 h; each hour is 144 wide.
      const orders = [34, 74, 122, 236, 322, 352, 396, 430, 492, 548];
      s += k.zone(12, 82, 736, 84, t('WITH NO WINDOWS', 'SIN VENTANAS'));
      orders.forEach((x) => (s += dot(x, 136)));
      s += k.box(616, 94, 120, 60, '10', t('orders, and rising', 'pedidos, y sube'), C.green, 'total', t('A single counter for the whole topic. It only goes up, because the topic never ends.', 'Un solo contador para todo el tópico. Solo sube, porque el tópico no termina nunca.'));
      s += k.zone(12, 178, 736, 124, t('WITH A WINDOW FOR EACH HOUR', 'CON UNA VENTANA POR HORA'));
      [3, 1, 4, 2].forEach((n, i) => {
        s += k.box(24 + 144 * i, 214, 136, 74, n + ' ' + (n === 1 ? t('order', 'pedido') : t('orders', 'pedidos')), t(`from ${9 + i} to ${10 + i} h`, `de ${9 + i} a ${10 + i} h`), C.green, 'h' + i, t(`The window from ${9 + i} to ${10 + i} h has a count of its own: ${n}. An order of ${10 + i} h sharp already belongs to the next one.`, `La ventana de ${9 + i} a ${10 + i} h tiene su propio conteo: ${n}. Un pedido de las ${10 + i} en punto ya es de la siguiente.`));
      });
      s += k.txt(676, 246, t('it sold most', 'vendió más'), 12, C.muted, 'middle') + k.txt(676, 263, t('from 11 to 12', 'de 11 a 12'), 12, C.ink, 'middle', 'font-weight="650"');
      s += k.txt(24, 330, t('WHAT PEOPLE USE THEM FOR', 'PARA QUÉ SE USAN'), 11, C.muted, 'start', 'letter-spacing="1.5" font-weight="700"');
      [
        [t('Measure by period', 'Medir por período'), t('orders in each hour, sales of a day', 'pedidos por hora, ventas de un día'), t('A report: one number for each period, which you can compare with the one before.', 'Un informe: un número por período, que podés comparar con el anterior.')],
        [t('Notice something odd', 'Notar algo raro'), t('3 rejected payments in a minute', '3 pagos rechazados en un minuto'), t('Three rejected payments in a month say nothing. In one minute, someone may be trying cards.', 'Tres pagos rechazados en un mes no dicen nada. En un minuto, puede que alguien esté probando tarjetas.')],
        [t('Match two events', 'Juntar dos eventos'), t('an order and its payment', 'un pedido y su pago'), t('Two streams: each order waits a while for its payment, and not forever.', 'Dos streams: cada pedido espera un rato a su pago, y no para siempre.')],
      ].forEach(([a, b, info], i) => (s += k.box(24 + 242 * i, 344, 228, 72, a, b, C.purple, 'use' + i, info)));
      return s;
    }
    if (step === 1) {
      const x = (seconds) => 60 + 30 * seconds;
      s += k.txt(60, 100, t('WHEN IT HAPPENED', 'CUÁNDO PASÓ'), 11, C.muted, 'start', 'letter-spacing="1.5" font-weight="700"');
      [0, 1].forEach((w) => {
        s += shape(x(10 * w) + 2, 110, 296, 92, 'w' + w, t(`The window [${10 * w}, ${10 * w + 10}): from second ${10 * w}, which it includes, to second ${10 * w + 10}, which it does not.`, `La ventana [${10 * w}, ${10 * w + 10}): desde el segundo ${10 * w}, que está incluido, hasta el ${10 * w + 10}, que no.`), C.white, C.green) + k.txt(x(10 * w) + 14, 130, `[${10 * w}, ${10 * w + 10})`, 13, C.green, 'start', 'font-weight="650"');
      });
      const records = [[1, t('from the till', 'de la caja'), 0], [12, t('from the till', 'de la caja'), 1], [4, t('from the tablet', 'de la tablet'), 2]];
      records.forEach(([at, from, i]) => {
        s += k.line(x(at), 188, 281.5 + 69 * i, 326, at === 4 ? C.purple : C.line, at === 4);
        s += k.rec(x(at) - 29.5, 142, at + ' s', from.split(' ').pop(), 'mint', 'e' + at, t(`An order ${from}. It happened at second ${at}: that is its timestamp.`, `Un pedido ${from}. Pasó en el segundo ${at}: ese es su timestamp.`));
      });
      s += k.box(24, 250, 150, 60, t('Tablet', 'Tablet'), t('no wifi for a while', 'sin wifi un rato'), C.purple, 'tablet', t('It writes down the time when the order is taken, and sends it when it can.', 'Anota la hora cuando se toma el pedido, y lo manda cuando puede.'));
      s += k.log(240, 320, 219, '', records.map(([at], i) => ({ label: at + ' s', offset: i, id: 'a' + i, info: t(`Offset ${i}: it was the ${['first', 'second', 'third'][i]} to arrive, and it happened at second ${at}.`, `Offset ${i}: llegó ${['primero', 'segundo', 'tercero'][i]}, y pasó en el segundo ${at}.`) })), 'p0', t('Partition P0 of lab26. The offset is the order of arrival.', 'Partición P0 de lab26. El offset es el orden de llegada.'));
      s += k.txt(240, 400, t('WHEN IT ARRIVED: offsets 0, 1, 2', 'CUÁNDO LLEGÓ: offsets 0, 1, 2'), 11, C.muted, 'start', 'letter-spacing="1" font-weight="700"');
      s += k.box(540, 316, 190, 70, '12 s', 'stream time', C.blue, 'time', t('The highest timestamp that the task has seen. It never goes back, and only a newer record moves it.', 'El timestamp más alto que vio la tarea. Nunca vuelve atrás, y solo lo mueve un mensaje más nuevo.'));
      s += k.txt(380, 440, t('The one of 4 s crosses another line: it happened before, and arrived after.', 'El de 4 s cruza otra línea: pasó antes, y llegó después.'), 13, C.muted, 'middle');
      return s;
    }
    if (step === 2) {
      const five = window.KAFKA_COURSE.five, { x, row, spot } = five;
      const grace = [0, 5, 25].includes(k.value('grace', 5)) ? k.value('grace', 5) : 5;
      const all = five.walk(grace), end = all[4], paint = (r) => C[five.color(r)];
      s += `<rect x="12" y="80" width="736" height="148" rx="12" fill="${C.white}" stroke="${C.line}"/>`;
      for (let w = 0; w < 4; w++)
        s += k.box(x(10 * w) + 4, 88, 162, 74, five.name(w), '', C.green, 'w' + w, t(`A tumbling window of ten seconds, for the key A. It closes when stream time reaches ${10 * w + 10 + grace}: its end plus the grace period.`, `Una ventana tumbling de diez segundos, para la clave A. Cierra cuando el stream time llega a ${10 * w + 10 + grace}: su final más el grace period.`)).replace('y="130"', 'y="112"') + k.txt(x(10 * w) + 85, 137, L(five.holds(end, w)), 11, C.muted, 'middle', 'font-weight="650"');
      all.forEach((r) => (s += r.counted ? dot(spot(r.at), 153) : k.txt(spot(r.at) + (r.at < 4 ? 8 : 0), 159, '✕', 17, C.red, 'middle')));
      if (grace) s += shape(x(10), 168, 17 * grace, 7, 'wait', t(`The grace period: once second 10 has gone by, [0, 10) still takes orders for ${grace} seconds of stream time.`, `El grace period: pasado el segundo 10, [0, 10) sigue aceptando pedidos durante ${grace} segundos de stream time.`), C.amber, C.orange);
      s += k.txt(grace === 25 ? 744 : x(10 + grace) + 8, 176, grace ? t(`[0, 10) waits until ${10 + grace}`, `[0, 10) espera hasta ${10 + grace}`) : t('[0, 10) does not wait', '[0, 10) no espera'), 11, C.muted, grace === 25 ? 'end' : 'start');
      s += `<path d="M${x(0)} 186H${x(40)}" stroke="${C.line}" stroke-width="2"/>`;
      s += k.txt(x(end.time), 203, '▲', 12, C.blue, 'middle') + k.txt(x(end.time), 219, `stream time ${end.time} s`, 12, C.blue, 'middle');
      const title = (at, text) => k.txt(at, 245, text, 10, C.muted, 'start', 'letter-spacing="0.8" font-weight="700"');
      s += title(20, t('ARRIVES', 'LLEGA')) + title(74, t('TIME', 'HORA')) + title(118, 'STREAM') + title(182, t('WHAT HAPPENS', 'QUÉ PASA')) + title(458, t('COMES OUT TO ', 'SALE A ') + (grace === 5 ? 'lab26-windows' : 'lab26-other-grace'));
      all.forEach((r, i) => {
        s += shape(12, row(i), 422, 29, 'row' + i, t(`Order number ${i + 1} to arrive, of second ${r.at}. ${L(five.says(r))}.`, `El pedido número ${i + 1} en llegar, del segundo ${r.at}. ${L(five.says(r))}.`), C.white, C.line);
        s += k.txt(36, row(i) + 19, i + 1 + t('', '.º'), 12, C.muted, 'middle') + k.txt(90, row(i) + 19, r.at + ' s', 13, C.ink, 'middle', 'font-weight="650"');
        s += k.txt(136, row(i) + 19, String(r.time), 12, C.blue, 'middle') + k.txt(182, row(i) + 19, L(five.says(r)), 12, paint(r));
      });
      s += shape(446, row(0), 302, row(4) + 29 - row(0), 'out', t('The lab writes a new count for each order that got in. An application in production usually has a cache, which joins some of those intermediate counts.', 'El laboratorio escribe un conteo nuevo por cada pedido que entró. Una aplicación en producción suele tener una caché, que junta algunos de esos conteos intermedios.'), C.white, C.orange);
      all.forEach((r, i) => (s += k.txt(466, row(i) + 19, L(five.comesOut(r)), 12, r.counted ? C.ink : C.muted)));
      s += k.txt(380, 442, t('All five have the key A. Another key would have its own counts.', 'Los cinco tienen la clave A. Otra clave tendría sus propios conteos.'), 12, C.muted, 'middle');
      k.toggle('grace', 'Grace period', 'Grace period', [[0, '0 s', '0 s'], [5, '5 s', '5 s'], [25, '25 s', '25 s']], grace);
      if (grace !== 5) k.story(five.story(grace));
      return s;
    }
    if (step === 4) {
      // Four strips of 20 seconds, 25 to a second.
      const x = (v) => 232 + 25 * v;
      const strip = (i, id, name, text, info) => shape(12, 84 + 92 * i, 736, 84, id, info, C.glass, C.line) + k.txt(26, 110 + 92 * i, name, 15, C.green, 'start', 'font-weight="650"') + text.map((line, j) => k.txt(26, 130 + 92 * i + 15 * j, line, 11, C.muted)).join('');
      const bar = (id, from, to, y, h, info, warn) => shape(x(from) + 1, y, 25 * (to - from) - 2, h, id, info, warn ? C.white : C.mint, warn ? C.red : C.green);
      const at = (v, y, name, left) => dot(x(v), y, C.red) + k.txt(x(v) + (left ? -11 : 11), y + 4, name || String(v), 11, C.ink, left ? 'end' : 'start', 'font-weight="650"');
      s += strip(0, 'cuts', 'Tumbling', [t('the clock cuts at 10:', 'el reloj corta en 10:'), t('5 s apart, and separated', 'a 5 s, y separadas')], t('The failures at 8 and 13 are in two windows.', 'Las fallas de 8 y 13 están en dos ventanas.'));
      s += bar('k0', 0, 10, 100, 52, t('From second 0 to 10: it has the one at 8.', 'Del segundo 0 al 10: tiene la de 8.'), true) + bar('k1', 10, 20, 100, 52, t('From second 10 to 20: it has the one at 13.', 'Del segundo 10 al 20: tiene la de 13.'), true) + at(8, 126, '8', true) + at(13, 126);
      s += strip(1, 'hops', 'Hopping', [t('one each second: 9.6 s', 'una por segundo: a 9,6 s,'), t('apart, and in no window', 'y en ninguna ventana')], t('Between the window that starts at 0 and the one that starts at 1 there is no other.', 'Entre la ventana que arranca en 0 y la que arranca en 1 no hay otra.'));
      s += bar('h0', 0, 10, 202, 24, t('From 0 to 10: it has the one at 0.9.', 'De 0 a 10: tiene la de 0,9.'), true) + bar('h1', 1, 11, 230, 24, t('From 1 to 11: it has the one at 10.5.', 'De 1 a 11: tiene la de 10,5.'), true) + at(0.9, 214, t('0.9', '0,9')) + at(10.5, 242, t('10.5', '10,5'), true);
      s += strip(2, 'chain', t('Session', 'Sesión'), [t('no silence of 10: one', 'sin un silencio de 10:'), t('session, 16 s long', 'una sesión de 16 s')], t('Each failure keeps the session open.', 'Cada falla mantiene abierta la sesión.'));
      s += bar('c0', 0, 16, 284, 52, t('From the first failure to the last one: 16 seconds.', 'De la primera falla a la última: 16 segundos.'), true) + at(0.5, 310, '0') + at(8, 310) + at(15.5, 310, '16', true);
      s += strip(3, 'slides', 'Sliding', [t('each failure looks at the', 'cada falla mira los 10'), t('10 seconds before it', 'segundos de antes')], t('SlidingWindows with the most time that can go between two records, both ends included.', 'SlidingWindows con el tiempo máximo que puede haber entre dos mensajes, con los dos bordes incluidos.'));
      s += bar('l0', 0.5, 10.5, 367, 32, t('It ends at the failure of 10.5, and has the one at 0.9: 9.6 seconds.', 'Termina en la falla de 10,5, y tiene la de 0,9: 9,6 segundos.')) + bar('l1', 3, 13, 405, 32, t('It ends at the failure of 13, and has the one at 8: 5 seconds.', 'Termina en la falla de 13, y tiene la de 8: 5 segundos.')) + at(0.9, 383, t('0.9', '0,9')) + at(10.1, 383, t('10.5', '10,5'), true) + at(8, 421, '8', true) + at(12.6, 421, '13', true);
      return s;
    }
    // Four strips of 40 minutes, 12 to a minute.
    const x = (m) => 240 + 12 * m;
    const strip = (i, id, name, text, info) => shape(12, 84 + 92 * i, 736, 84, id, info, C.glass, C.line) + k.txt(26, 112 + 92 * i, name, 15, C.green, 'start', 'font-weight="650"') + text.map((line, j) => k.txt(26, 132 + 92 * i + 15 * j, line, 11, C.muted)).join('');
    const bar = (id, from, to, y, h, info) => shape(x(from) + 1, y, 12 * (to - from) - 2, h, id, info, C.mint, C.green);
    const clicks = [2, 6, 8, 21, 24, 35];
    s += strip(0, 'tumbling', 'Tumbling', [t('10 minutes each,', 'de 10 minutos,'), t('one after the other', 'una atrás de la otra')], t('TimeWindows with a size and nothing else. Each record falls in one window.', 'TimeWindows con un tamaño y nada más. Cada mensaje cae en una ventana.'));
    [0, 1, 2, 3].forEach((i) => (s += bar('t' + i, 10 * i, 10 * i + 10, 100, 52, t(`From minute ${10 * i} to ${10 * i + 10}.`, `Del minuto ${10 * i} al ${10 * i + 10}.`))));
    s += strip(1, 'hopping', 'Hopping', [t('10 minutes each,', 'de 10 minutos,'), t('one every 5: they overlap', 'una cada 5: se superponen')], t('TimeWindows with a size and an advance smaller than it. Sliding windows are a close relative: they move with each record, and not at a fixed pace.', 'TimeWindows con un tamaño y un avance más chico. Las sliding son parecidas: se mueven con cada mensaje, y no a un paso fijo.'));
    [0, 10, 20, 30].forEach((m, i) => (s += bar('p' + i, m, m + 10, 188, 24, t(`From minute ${m} to ${m + 10}.`, `Del minuto ${m} al ${m + 10}.`))));
    [5, 15, 25].forEach((m, i) => (s += bar('p' + (4 + i), m, m + 10, 222, 24, t(`From minute ${m} to ${m + 10}.`, `Del minuto ${m} al ${m + 10}.`))));
    s += strip(2, 'session', t('Session', 'Sesión'), [t('no fixed size: it closes', 'sin tamaño fijo: cierra'), t('after a silence of 10', 'tras un silencio de 10')], t('SessionWindows with a gap of inactivity. Its size depends on what happens.', 'SessionWindows con un tiempo de inactividad. Su tamaño depende de lo que pasa.'));
    [[1, 9], [20, 25], [34, 36]].forEach(([a, b], i) => (s += bar('s' + i, a, b, 284, 52, t(`Session ${i + 1}: there was a silence of more than 10 minutes before the next one.`, `Sesión ${i + 1}: hubo un silencio de más de 10 minutos hasta la siguiente.`))));
    clicks.forEach((m) => (s += dot(x(m), 126) + dot(x(m), 310) + dot(x(m), 200) + (m >= 5 && m < 35 ? dot(x(m), 234) : '')));
    s += strip(3, 'join', t('Join of streams', 'Join de streams'), [t('same key, and at most', 'misma clave, y a 10'), t('10 minutes apart', 'minutos como mucho')], t('JoinWindows with the most time that can go by between the two.', 'JoinWindows con el tiempo máximo que puede pasar entre los dos.'));
    [[3, 9, 'o1', true], [23, 39, 'o2', false]].forEach(([a, b, name, ok]) => {
      s += `<path d="M${x(a)} 406H${x(b)}" stroke="${ok ? C.purple : C.red}" stroke-width="2.5" ${ok ? '' : 'stroke-dasharray="5 5"'}/>` + dot(x(a), 406) + dot(x(b), 406, ok ? C.purple : C.red);
      s += k.txt(x(a), 388, name, 12, C.ink, 'middle', 'font-weight="650"') + k.txt(x(b), 388, t('payment', 'pago'), 11, C.muted, 'middle') + k.txt((x(a) + x(b)) / 2, 434, ok ? t('6 min: they join', '6 min: se unen') : t('16 min: they do not join', '16 min: no se unen'), 11, ok ? C.purple : C.red, 'middle');
    });
    return s;
  };

  // 27 Streams from the inside: partitions make tasks, threads run them, a standby keeps a warm copy.
  // A task runs in a thread, and a thread in an instance, so each is drawn inside the other, with the
  // state store that the task owns by its side. The column of a task is that of its partition.
  M['streams-scaling'] = (k) => {
    const { step, t, C } = k;
    const n = Math.max(1, Math.min(4, Number(k.value('n', 2))));
    const X = [100, 312, 548];
    let s = head(k, 'STREAMS FROM THE INSIDE', 'STREAMS POR DENTRO', [
      ['Partitions become tasks.', 'Las particiones se vuelven tareas.'],
      ['A standby keeps a warm copy.', 'Un standby guarda una copia lista.'],
      ['A bad record needs a decision.', 'Un mensaje malo necesita una decisión.'],
    ]);
    const caps = (x, y, text) => k.txt(x, y, text, 11, C.muted, 'end', 'letter-spacing="1.5" font-weight="700"');
    const thread = (x, y, w, h, i, id, label) => {
      k.details(id, t('A stream thread: it runs the tasks assigned to it.', 'Un hilo de Streams: corre las tareas que le asignan.'));
      return `<g class="selectable" tabindex="0" role="button" aria-label="${t('Thread', 'Hilo')} ${i}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.panelAlt}" stroke="${C.blue}" stroke-width="1.5"/></g>` + label;
    };
    const task = (p, y) =>
      k.box(X[p], y, 62, 36, '0_' + p, '', C.purple, 'task' + p, t(`Task 0_${p}: it processes the records of P${p}.`, `La tarea 0_${p}: procesa los mensajes de P${p}.`)) +
      // A low cylinder: its name goes under the lid, smaller than in the others.
      k.cyl(X[p] + 72, y - 2, 78, 40, 'store', '', C.green, 'store' + p, t(`The state store of task 0_${p}: only the keys of P${p}.`, `El state store de la tarea 0_${p}: solo las claves de P${p}.`)).replace(`y="${y + 26}"`, `y="${y + 31}"`).replace('font-size="15"', 'font-size="12"');
    for (let p = 0; p < 3; p++) s += k.log(X[p], 112, 162, `orders · P${p}`, ['E1', 'E2'].map((label, i) => ({ label, id: `g${p}-${i}`, stroke: step === 2 && p === 0 && i === 1 ? 'red' : '' })), 'partition' + p, t(`Partition P${p} of the input.`, `Partición P${p} de la entrada.`));
    const instA = t('One instance: num.stream.threads sets how many threads it runs.', 'Una instancia: num.stream.threads decide cuántos hilos corre.');
    if (step === 0) {
      s += area(k, 20, 188, 720, 236, '', 'instA', instA) + caps(726, 207, t('INSTANCE A', 'INSTANCIA A'));
      const own = Array.from({ length: n }, () => []);
      [0, 1, 2].forEach((p) => own[p % n].push(p));
      const y = (i) => 216 + 50 * i;
      own.forEach((tasks, i) => (s += thread(34, y(i), 692, 46, i + 1, 'thread' + i, k.txt(42, y(i) + 28, t('Thread ', 'Hilo ') + (i + 1), 12, C.blue, 'start', 'font-weight="650"') + (tasks.length ? '' : k.txt(380, y(i) + 28, t('no task', 'sin tarea'), 13, C.muted, 'middle')))));
      own.forEach((tasks, i) => tasks.forEach((p) => (s += k.line(X[p] + 44, 175, X[p] + 44, y(i) + 3, C.purple) + task(p, y(i) + 5))));
      k.range('n', 'Stream threads in A', 'Hilos en A', 1, 4, n);
      return s;
    }
    s += area(k, 76, 188, 410, 128, '', 'instA', instA) + caps(474, 207, t('INSTANCE A', 'INSTANCIA A'));
    s += area(k, 524, 188, 200, 128, '', 'instB', t('Instance B: another machine with the same program.', 'La instancia B: otra máquina con el mismo programa.')) + caps(712, 207, t('INSTANCE B', 'INSTANCIA B'));
    [0, 1, 2].forEach((p) => {
      const i = p === 1 ? 2 : 1;
      s += thread(X[p] - 10, 218, 170, 86, i, p === 2 ? 'threadB' : 'thread' + p, k.txt(X[p] + 150, 237, t('Thread ', 'Hilo ') + i, 13, C.blue, 'end', 'font-weight="650"'));
      s += k.line(X[p] + 44, 175, X[p] + 44, 250, C.purple) + task(p, 254);
    });
    if (step === 1) {
      s += k.log(X[2], 372, 162, 'changelog · P2', ['A→1', 'A→2'].map((label, i) => ({ label, id: 'ch' + i })), 'changelog', t('Each change of the store of 0_2, in Kafka.', 'Cada cambio del store de 0_2, en Kafka.'));
      s += k.line(X[2] + 111, 370, X[2] + 111, 294, C.green, true);
      s += k.txt(526, 392, t('Without a standby, B replays the whole changelog.', 'Sin un standby, B repasa el changelog entero.'), 13, C.ink, 'end') + k.txt(526, 414, t('With num.standby.replicas=1 it already had a copy:', 'Con num.standby.replicas=1 ya tenía una copia:'), 13, C.ink, 'end') + k.txt(526, 432, t('it replays only what is missing.', 'repasa solo lo que le falta.'), 13, C.ink, 'end');
    }
    if (step === 2) {
      s += k.line(X[0] + 31, 292, X[0] + 31, 369, C.orange);
      s += k.box(20, 372, 286, 56, 'dead letter topic', 'lab27-dlq', C.orange, 'dlq', t('Where a skipped record is copied, so that skipping leaves a trace.', 'Donde se copia un mensaje salteado, para que saltearlo deje rastro.'));
    }
    return s;
  };

  // 28 Identity, permission, privacy: SASL says who, ACLs say what, TLS keeps it private.
  M['security-acl'] = (k) => {
    const { step, t, C } = k;
    // Who asks for what: cashier writes, kitchen reads, or kitchen tries to write.
    const ask = k.value('ask', 'cashier');
    const kitchen = ask !== 'cashier', denied = ask === 'denied';
    let s = head(k, 'IDENTITY, PERMISSION, PRIVACY', 'IDENTIDAD, PERMISO, PRIVACIDAD', [
      ['Authentication asks who you are.', 'La autenticación pregunta quién sos.'],
      ['Authorization asks what you may do.', 'La autorización pregunta qué podés hacer.'],
      ['The client must match the listener.', 'El cliente tiene que coincidir con el listener.'],
      ['Two certificates, and four steps.', 'Dos certificados, y cuatro pasos.'],
    ]);
    if (step === 3) {
      s += k.box(20, 100, 200, 92, t('Client', 'Cliente'), 'truststore · keystore', C.orange, 'tclient', t('Its truststore says whom it believes. Its keystore has its own certificate and its private key.', 'Su truststore dice a quién le cree. Su keystore tiene su propio certificado y su clave privada.'));
      s += k.box(540, 100, 200, 92, 'kafka1.internal', t('its certificate has that name', 'su certificado tiene ese nombre'), C.green, 'tbroker', t('The name in the certificate has to be the one that the client called, or another one that is written in it.', 'El nombre del certificado tiene que ser el que llamó el cliente, u otro que esté escrito ahí.'));
      s += k.line(538, 124, 223, 124, C.green) + k.txt(402, 116, t('this is me: do you believe it?', 'soy yo: ¿me creés?'), 12, C.green, 'middle');
      s += k.line(223, 170, 537, 170, C.orange, true) + k.txt(380, 188, 'ssl.client.auth=required', 12, C.orange, 'middle');
      s += k.txt(20, 228, t('FROM PLAINTEXT TO TLS, WITH NO OUTAGE', 'DE PLAINTEXT A TLS, SIN CORTES'), 11, C.muted, 'start', 'letter-spacing="1.5" font-weight="700"');
      [[t('Open 9093', 'Abrir 9093'), t('broker by broker', 'broker por broker')], [t('The clients', 'Los clientes'), t('go to 9093', 'pasan a 9093')], [t('The brokers', 'Los brokers'), t('talk through 9093', 'se hablan por 9093')], [t('Close 9092', 'Cerrar 9092'), t('nobody is left there', 'ya no queda nadie')]].forEach(([a, b], i) => {
        const x = 20 + 184 * i;
        s += k.box(x, 242, 168, 70, i + 1 + '. ' + a, b, i === 3 ? C.red : C.blue, 'p' + (i + 1), t('For a while both ports are open, so nobody is left outside.', 'Por un rato los dos puertos están abiertos, así nadie queda afuera.'));
        if (i < 3) s += k.line(x + 168, 277, x + 182, 277, C.line);
      });
      s += note(k, 20, 336, 720, 82, t('What it costs', 'Lo que cuesta'), [t('with no TLS: from the page cache to the network, with no copy in between. That is zero-copy', 'sin TLS: del page cache a la red, sin una copia en el medio. Eso es zero-copy'), t('with TLS: the broker encrypts first, and that takes processor', 'con TLS: el broker cifra primero, y eso lleva procesador')], C.muted, 'zero', t('It is the price of nobody reading it on the way.', 'Es el precio de que nadie lo lea en el camino.'));
      return s;
    }
    s += k.box(20, 120, 160, 60, 'cashier', 'User:cashier', C.orange, 'cashier', t('The application that takes the orders: a principal with WRITE on orders.', 'La aplicación que toma los pedidos: un principal con WRITE sobre orders.'));
    s += k.box(20, 210, 160, 60, 'kitchen', 'User:kitchen', C.purple, 'kitchen', t('The application that prepares the orders: a principal with READ on orders, without WRITE.', 'La aplicación que prepara los pedidos: un principal con READ sobre orders, sin WRITE.'));
    s += k.zone(206, 100, 534, 192, 'BROKER');
    s += k.arrow(180, 150, 226, 182, kitchen ? C.muted : C.orange) + k.arrow(180, 240, 226, 198, kitchen ? C.purple : C.muted);
    s += k.box(228, 150, 150, 80, 'SASL', t('who are you?', '¿quién sos?'), C.blue, 'authn', t('Authentication, with a mechanism such as SCRAM or OAUTHBEARER.', 'Autenticación, con un mecanismo como SCRAM u OAUTHBEARER.'));
    s += k.line(378, 190, 412, 190, C.blue);
    s += k.box(414, 150, 150, 80, 'ACLs', t('what may you do?', '¿qué podés hacer?'), C.blue, 'acl', t('Authorization: each ACL allows an operation on a resource to a principal.', 'Autorización: cada ACL le permite a un principal una operación sobre un recurso.'));
    s += k.line(564, 190, 598, 190, denied && step >= 1 ? C.red : C.green);
    s += k.box(600, 150, 124, 80, 'orders', t('topic', 'tópico'), C.green, 'topic', t('The resource: the topic orders.', 'El recurso: el tópico orders.'));
    if (denied && step >= 1) s += k.cross(582, 190);
    if (step >= 1) {
      k.details('acltable', t('The ACLs of the cluster: principal, operation, resource.', 'Las ACLs del clúster: principal, operación, recurso.'));
      s += `<g class="selectable" tabindex="0" role="button" aria-label="ACLs" data-node="acltable"><rect x="414" y="304" width="326" height="96" rx="10" fill="${C.white}" stroke="${C.blue}"/></g>`;
      [['User:cashier', 'WRITE', 'topic orders'], ['User:kitchen', 'READ', 'topic orders'], ['User:kitchen', 'READ', 'group kitchen']].forEach((r, i) => (s += k.txt(428, 330 + 26 * i, r[0], 12, C.ink) + k.txt(530, 330 + 26 * i, r[1], 12, C.blue, 'start', 'font-weight="650"') + k.txt(600, 330 + 26 * i, r[2], 12, C.muted)));
      s += k.box(20, 304, 370, 56, denied ? 'TopicAuthorizationException' : kitchen ? t('read allowed', 'lectura permitida') : t('write allowed', 'escritura permitida'), denied ? t('kitchen is known, but may not write', 'kitchen es conocido, pero no puede escribir') : kitchen ? t('kitchen has READ on orders and on its group', 'kitchen tiene READ sobre orders y sobre su grupo') : t('cashier has WRITE on orders', 'cashier tiene WRITE sobre orders'), denied ? C.red : C.green, 'result', t('What the client gets for its request.', 'Lo que recibe el cliente por su pedido.'));
    } else s += k.txt(380, 330, t('SASL authenticates; TLS encrypts. Two different layers.', 'SASL autentica; TLS cifra. Dos capas distintas.'), 13, C.muted, 'middle');
    if (step === 2) {
      s += k.box(20, 376, 370, 64, t('Client configuration', 'Configuración del cliente'), 'security.protocol · sasl.mechanism · truststore', C.ink, 'config', t('security.protocol picks PLAINTEXT, SSL, SASL_PLAINTEXT or SASL_SSL; SASL adds the mechanism and credentials, TLS a truststore.', 'security.protocol elige PLAINTEXT, SSL, SASL_PLAINTEXT o SASL_SSL; SASL agrega el mecanismo y las credenciales, TLS un truststore.'));
      s += k.txt(577, 428, t('lab: SASL_PLAINTEXT, demo credentials, no TLS', 'lab: SASL_PLAINTEXT, credenciales de demo, sin TLS'), 12, C.red, 'middle');
    }
    k.toggle('ask', 'Request', 'Pedido', [['cashier', 'cashier writes', 'cashier escribe'], ['kitchen', 'kitchen reads', 'kitchen lee'], ['denied', 'kitchen writes', 'kitchen escribe']], ask);
    return s;
  };

  // 29 Observe the system, not one light: an end-to-end probe, rates and lag, then the constrained resource.
  M['operations-metrics'] = (k) => {
    const { step, t, C } = k;
    const rate = Math.max(1, Math.min(15, Number(k.value('rate', 10))));
    const read = Math.max(1, Math.min(15, Number(k.value('readRate', 8))));
    const growth = (rate - read) * 100;
    let s = head(k, 'OBSERVE THE SYSTEM, NOT ONE LIGHT', 'OBSERVÁ EL SISTEMA, NO UNA LUZ', [
      ['Start with what a customer would ask.', 'Empezá por lo que preguntaría un cliente.'],
      ['A trend with a symptom.', 'Una tendencia con un síntoma.'],
      ['Find what is slow before scaling.', 'Encontrá lo lento antes de escalar.'],
      ['Three at 0, one at 1, and where the time goes.', 'Tres en 0, una en 1, y dónde se va el tiempo.'],
    ]);
    if (step === 3) {
      s += area(k, 20, 84, 352, 250, 'BROKERS', 'mbrokers', t('What each broker and the controller say, by JMX.', 'Lo que dicen cada broker y el controlador, por JMX.'));
      s += area(k, 388, 84, 352, 250, t('CLIENTS', 'CLIENTES'), 'mclients', t('They come out by JMX in the process of your application: the broker does not know them.', 'Salen por JMX en el proceso de tu aplicación: el broker no las conoce.'));
      const row = (x, i, title, line, color, id, info) => (s += note(k, x, 110 + 55 * i, 324, 51, title, [line], color, id, info));
      row(34, 0, 'UnderReplicatedPartitions = 0', t('above 0: less margin, and all still works', 'más de 0: menos margen, y todo anda'), C.blue, 'murp', t('Partitions with a replica outside the ISR.', 'Particiones con una réplica afuera del ISR.'));
      row(34, 1, 'UnderMinIsrPartitionCount = 0', t('above 0: writes with acks=all fail', 'más de 0: fallan las escrituras con acks=all'), C.orange, 'mmin', t('Partitions whose ISR is under min.insync.replicas.', 'Particiones con el ISR por debajo de min.insync.replicas.'));
      row(34, 2, 'OfflinePartitionsCount = 0', t('above 0: nobody reads or writes there', 'más de 0: ahí nadie lee ni escribe'), C.red, 'moff', t('Partitions with no leader.', 'Particiones sin líder.'));
      row(34, 3, 'ActiveControllerCount = 1', t('the sum of the whole cluster', 'la suma de todo el clúster'), C.green, 'mctl', t('With 0, nobody can elect a leader.', 'Con 0, nadie puede elegir un líder.'));
      row(402, 0, 'record-queue-time-avg', t('how long a batch waits in the producer', 'cuánto espera un batch en el productor'), C.orange, 'mqueue', t('Compare it with request-latency-avg, the round trip to the broker.', 'Comparala con request-latency-avg, la ida y vuelta al broker.'));
      row(402, 1, 'bufferpool-wait-ratio', t('send() waits for room in the buffer', 'send() espera lugar en el buffer'), C.orange, 'mpool', t('The part of the time that send() waits for memory.', 'La parte del tiempo que send() espera memoria.'));
      row(402, 2, 'commit-latency-avg', t('how long the coordinator takes', 'cuánto tarda el coordinador'), C.purple, 'mcommit', t('Of the consumer. fetch-latency-avg is the one of the reads.', 'Del consumidor. fetch-latency-avg es la de las lecturas.'));
      row(402, 3, 'metrics.recording.level=debug', t('Kafka Streams: each step and each store', 'Kafka Streams: cada paso y cada store'), C.blue, 'mdebug', t('It is info by default. The detail has a cost.', 'Por defecto vale info. El detalle tiene un costo.'));
      [['Source', t('no lag: it reads late?', 'sin lag: ¿lee tarde?'), C.ink, 'chsource', t('A source has no consumer group: look at how late it reads.', 'Un source no tiene consumer group: mirá qué tan tarde lee.')], ['Kafka Streams', 'lag 90 000', C.red, 'chstreams', t('The work is piling up here: this is the slow one.', 'Acá se junta el trabajo: este es el lento.')], ['Sink', 'lag 3', C.green, 'chsink', t('It is up to date, even if what it gets is an hour late.', 'Está al día, aunque lo que recibe llegue una hora tarde.')]].forEach(([a, b, color, id, info], i) => {
        s += k.box(20 + 260 * i, 356, 200, 60, a, b, color, id, info);
        if (i < 2) s += k.line(220 + 260 * i, 386, 277 + 260 * i, 386, C.muted);
      });
      return s;
    }
    s += k.box(200, 100, 360, 52, t('Probe: order-42, end to end', 'Sonda: order-42, de punta a punta'), t('target: 2 s', 'meta: 2 s'), C.blue, 'probe', t('A known order sent on purpose, timed from the producer to the kitchen.', 'Un pedido conocido mandado a propósito, medido del productor a la cocina.'));
    s += k.box(20, 190, 150, 80, t('Café', 'Café'), `${rate * 100}/s`, C.orange, 'producer', t('The producers: record-error-rate, record-retry-rate, request-latency-avg.', 'Los productores: record-error-rate, record-retry-rate, request-latency-avg.'));
    s += k.line(170, 230, 198, 230, C.orange);
    s += k.box(200, 190, 360, 80, 'orders', growth > 0 ? t(`lag grows ${growth}/s`, `el lag crece ${growth}/s`) : growth < 0 ? t(`lag drains ${-growth}/s`, `el lag baja ${-growth}/s`) : t('lag steady', 'lag estable'), growth > 0 ? C.red : C.green, 'topic', t('The brokers: under-replicated and offline partitions say whether the copies are healthy.', 'Los brokers: las particiones sub-replicadas y offline dicen si las copias están sanas.'));
    s += k.line(560, 230, 588, 230, C.purple);
    s += k.box(590, 190, 150, 80, t('Kitchen', 'Cocina'), `${read * 100}/s`, C.purple, 'consumer', t('The consumers: records-lag-max, rebalance-rate-per-hour, time-between-poll-avg.', 'Los consumidores: records-lag-max, rebalance-rate-per-hour, time-between-poll-avg.'));
    if (step === 1) {
      ['record-error-rate', 'record-retry-rate', 'request-latency-avg'].forEach((m, i) => (s += k.chip(20, 286 + 28 * i, m, C.panelAlt)));
      ['under-replicated', 'offline partitions'].forEach((m, i) => (s += k.chip(300, 286 + 28 * i, m, C.panelAlt)));
      ['records-lag-max', 'rebalance-rate-per-hour', 'time-between-poll-avg'].forEach((m, i) => (s += k.chip(580, 286 + 28 * i, m, C.panelAlt)));
    }
    if (step === 2) {
      s += k.box(20, 296, 220, 60, t('slow dependency', 'dependencia lenta'), t('the database of the kitchen', 'la base de la cocina'), C.red, 'dep', t('A downstream system that slows every record down.', 'Un sistema de abajo que hace más lento cada mensaje.'));
      s += k.box(270, 296, 220, 60, t('hot partition', 'partición caliente'), t('one key gets most records', 'una clave recibe casi todo'), C.red, 'hot', t('One partition with most of the load: only one consumer can read it.', 'Una partición con casi toda la carga: solo un consumidor la puede leer.'));
      s += k.box(520, 296, 220, 60, t('repeated failures', 'fallas repetidas'), t('the same record, retried', 'el mismo mensaje, reintentado'), C.red, 'fail', t('A record that fails every time, and holds its partition.', 'Un mensaje que falla siempre, y frena su partición.'));
    }
    s += k.metric(380, 418, growth > 0 ? `+${growth}` : `${growth}`, t('lag change per second', 'cambio del lag por segundo'), growth > 0 ? C.red : C.green);
    k.range('rate', 'Produced (×100/s)', 'Producidos (×100/s)', 1, 15, rate);
    k.range('readRate', 'Consumed (×100/s)', 'Consumidos (×100/s)', 1, 15, read);
    return s;
  };

  // 30 Looking is not touching: a shared console, its read-only setting, and the broker that really decides.
  M['admin-ui'] = (k) => {
    const { step, t, C } = k;
    const change = !!k.value('toggle', false);
    let s = head(k, 'LOOKING IS NOT TOUCHING', 'MIRAR NO ES TOCAR', [
      ['One screen for the whole team.', 'Una pantalla para todo el equipo.'],
      ['Read-only is a console setting.', 'Solo lectura es una opción de la consola.'],
      ['The same lag through another window.', 'El mismo lag por otra ventana.'],
    ]);
    s += k.box(20, 130, 170, 80, t('Browser', 'Navegador'), t('the team', 'el equipo'), C.ink, 'browser', t('The team opens the console here.', 'El equipo abre la consola acá.'));
    s += k.line(190, 170, 238, 170, change && step >= 1 ? C.red : C.purple);
    if (change && step >= 1) s += k.cross(214, 170);
    s += k.box(240, 130, 220, 80, 'Kafbat UI', t('Admin and consumer APIs', 'APIs de Admin y de consumidor'), C.blue, 'console', t('A team console: it reads the cluster with the same APIs as the scripts.', 'Una consola del equipo: lee el clúster con las mismas APIs que los scripts.'));
    if (step >= 1) s += k.chip(240, 222, 'KAFKA_CLUSTERS_0_READONLY=true', C.amber);
    s += k.line(460, 170, 518, 170, C.purple);
    s += k.box(520, 110, 220, 120, t('Kafka cluster', 'Clúster de Kafka'), t('authentication + ACLs decide', 'autenticación + ACLs deciden'), C.green, 'cluster', t('What protects the cluster: authentication and ACLs on the broker.', 'Lo que protege al clúster: autenticación y ACLs en el broker.'));
    if (step >= 1) {
      s += k.box(20, 300, 170, 70, 'Script', t('the same credentials', 'las mismas credenciales'), C.orange, 'script', t('A client with the same credentials: it never passes through the console.', 'Un cliente con las mismas credenciales: nunca pasa por la consola.'));
      s += k.route([[190, 335], [630, 335], [630, 232]], C.orange);
    }
    if (step === 2) s += k.box(240, 380, 500, 56, t('lag of kitchen: 6', 'lag de kitchen: 6'), t('end of the log minus committed offset, per partition, added up', 'fin del log menos committed offset, por partición, sumado'), C.blue, 'lag', t('The console and the command line compute it the same way, from the same offsets.', 'La consola y la línea de comandos lo calculan igual, con los mismos offsets.'));
    s += k.txt(380, step === 2 ? 290 : 420, change ? t('Request: change. A read-only console refuses it; the broker would decide with ACLs.', 'Pedido: cambiar. Una consola de solo lectura lo rechaza; el broker decidiría con ACLs.') : t('Request: look. Browsing joins no group and commits nothing.', 'Pedido: mirar. Mirar no entra a ningún grupo ni confirma nada.'), 12, change ? C.red : C.muted, 'middle');
    k.toggle('toggle', 'Request', 'Pedido', [[false, 'Look', 'Mirar'], [true, 'Change', 'Cambiar']], change);
    return s;
  };

  // 31 Admin API and command line: one script per resource, console clients, and the Java Admin client.
  M['admin-scripts'] = (k) => {
    const { step, t, C } = k;
    let s = head(k, 'ADMIN API AND COMMAND LINE', 'ADMIN API Y LÍNEA DE COMANDOS', [
      ['One script per resource.', 'Un script por recurso.'],
      ['Console clients for a quick look.', 'Clientes de consola para mirar rápido.'],
      ['The same operations from Java.', 'Las mismas operaciones desde Java.'],
      ['What each change does to a cluster that is running.', 'Qué le hace cada cambio a un clúster en marcha.'],
    ]);
    if (step === 3) {
      [
        ['kafka-configs.sh --entity-default', '--entity-type brokers · message.max.bytes', t('All the brokers, with no restart', 'Todos los brokers, sin reiniciar'), t('only the options that can change while they run', 'solo las opciones que cambian en marcha'), C.green],
        ['kafka-configs.sh · producer_byte_rate', '--entity-type clients --entity-name reports', t('A quota: the client waits', 'Una cuota: el cliente espera'), t('no error, and its throttle time goes up', 'sin error, y sube su throttle time'), C.blue],
        [t('A producer writes to ordrs', 'Un productor escribe en ordrs'), 'auto.create.topics.enable=true', t('An empty topic, with that name', 'Un tópico vacío, con ese nombre'), t('no error: who reads orders goes on waiting', 'sin error: quien lee orders sigue esperando'), C.red],
        ['kafka-topics.sh --delete, --create', t('the same name: orders', 'el mismo nombre: orders'), t('Another topic, from offset 0', 'Otro tópico, desde el offset 0'), t('the offsets of its groups went too', 'también se fueron los offsets de sus grupos'), C.red],
      ].forEach(([a, b, c, d, color], i) => {
        const y = 92 + 86 * i;
        s += note(k, 20, y, 338, 66, a, [b], C.ink, 'c' + (i + 1), t('What someone does.', 'Lo que alguien hace.'));
        s += k.line(358, y + 33, 398, y + 33, color);
        s += note(k, 402, y, 338, 66, c, [d], color, 'r' + (i + 1), t('What happens in the cluster.', 'Lo que pasa en el clúster.'));
      });
      return s;
    }
    s += k.zone(20, 92, 260, 296, 'TERMINAL · bin/');
    // Each script with what it is for; its detail has an example and its code, from assets/scripts.js.
    ['topics', 'configs', 'groups', 'acls', 'cprod', 'ccons'].forEach((id, i) => {
      const y = 122 + 43 * i, x = window.KAFKA_SCRIPTS[id];
      k.details(id, t(x.about.en, x.about.es));
      k.script(id);
      s += `<g class="selectable" tabindex="0" role="button" aria-label="${x.name}" data-node="${id}"><rect x="32" y="${y}" width="236" height="38" rx="7" fill="${C.white}" stroke="${(step === 1) === i >= 4 ? C.blue : C.line}"/>${k.txt(44, y + 16, x.name, 12, C.ink, 'start', 'font-weight="600"')}${k.txt(44, y + 31, t(x.use.en, x.use.es), 11, C.muted)}</g>`;
    });
    s += k.route([[280, 147], [358, 147]], C.blue, true);
    for (let i = 0; i < 3; i++) s += k.box(360, 120 + 70 * i, 150, 54, 'kafka' + (i + 1), i === 0 ? '--bootstrap-server' : 'broker', C.green, 'node' + i, t('A node of the cluster. Any one of them answers with the metadata of the whole cluster: one address in --bootstrap-server is enough.', 'Un nodo del clúster. Cualquiera responde con los metadatos de todo el clúster: una dirección en --bootstrap-server alcanza.'));
    s += k.line(435, 176, 435, 188, C.green, true) + k.line(435, 246, 435, 258, C.green, true);
    s += k.box(570, 112, 170, 80, 'Admin', t('the Java client', 'el cliente Java'), C.blue, 'client', t('The Java client for the same work as the scripts. Each call returns futures.', 'El cliente Java para el mismo trabajo que los scripts. Cada llamada devuelve futures.'));
    s += k.line(568, 150, 512, 150, C.blue);
    ['createTopics', 'describeTopics', 'createPartitions', 'alterConsumerGroupOffsets'].forEach((m, i) => (s += k.txt(576, 216 + 20 * i, m, 12, step === 2 ? C.blue : C.muted)));
    if (step >= 1) s += k.line(435, 316, 435, 338, C.purple);
    if (step >= 1) s += k.box(360, 340, 380, 70, t('Console consumer output', 'Salida del consumidor de consola'), 'order-1    created', C.purple, 'output', t('What kafka-console-consumer.sh prints. With print.key it shows the key too.', 'Lo que imprime kafka-console-consumer.sh. Con print.key muestra también la clave.'));
    if (step === 2) s += k.chip(20, 398, t('partitions: added, never removed', 'particiones: se agregan, nunca se quitan'), C.amber);
    return s;
  };

  // 32 Test without a cluster: mocks for the clients, a driver for the topology, and what only a cluster shows.
  M['testing-layers'] = (k) => {
    const { step, t, C } = k;
    let s = head(k, 'TEST WITHOUT A CLUSTER', 'PROBÁ SIN UN CLÚSTER', [
      ['Depend on the interface; the mock fits.', 'Dependé de la interfaz; el mock encaja.'],
      ['Same topology, same Serdes, no broker.', 'Misma topología, mismos Serdes, sin broker.'],
      ['A mock answers what you told it.', 'Un mock contesta lo que le dijiste.'],
      ['A small test for each piece, and a failure for the whole.', 'Una prueba chica por pieza, y una falla para el conjunto.'],
    ]);
    if (step === 3) {
      s += area(k, 20, 84, 720, 200, t('NO CLUSTER', 'SIN CLÚSTER'), 'uno', t('Ordinary classes, tested like any other.', 'Clases comunes, que se prueban como cualquier otra.'));
      s += note(k, 34, 112, 338, 76, 'schema.registry.url=mock://tests', [t('a registry in memory', 'un registry en memoria'), t('no server to start', 'ningún servidor que levantar')], C.blue, 'umock', t('It comes in the serializers of Confluent.', 'Viene en los serializers de Confluent.'));
      s += note(k, 388, 112, 338, 76, 'MockProcessorContext', [t('what the Processor forwards', 'lo que el Processor pasa al siguiente'), t('and the punctuators that it schedules', 'y los punctuators que programa')], C.purple, 'uctx', t('In kafka-streams-test-utils, like the driver.', 'En kafka-streams-test-utils, como el driver.'));
      s += note(k, 34, 196, 338, 76, t('An SMT of your own', 'Un SMT propio'), ['configure(…) · apply(record)', t('a normal one, a tombstone, a missing field', 'uno normal, un tombstone, un campo que falta')], C.orange, 'usmt', t('It returns another record, or null if it drops it.', 'Devuelve otro mensaje, o null si lo descarta.'));
      s += note(k, 388, 196, 338, 76, t('A connector of your own', 'Un connector propio'), [t('taskConfigs(2): how it splits the work', 'taskConfigs(2): cómo reparte el trabajo'), t('poll(): what the task returns', 'poll(): qué devuelve la tarea')], C.orange, 'uconn', t('What Kafka Connect does around it needs a real Connect worker.', 'Lo que hace Kafka Connect alrededor necesita un Connect worker real.'));
      s += area(k, 20, 298, 720, 136, t('A REAL BROKER', 'UN BROKER REAL'), 'ureal', t('What a mock cannot tell you.', 'Lo que un mock no te puede decir.'));
      s += note(k, 34, 326, 338, 96, 'Exactly once', [t('stop the program halfway', 'cortar el programa a la mitad'), t('read the output with read_committed', 'leer la salida con read_committed'), t('compare with a run with no failures', 'comparar con una corrida sin fallas')], C.red, 'uonce', t('The three together: without the failure, the test proves nothing.', 'Las tres juntas: sin la falla, la prueba no prueba nada.'));
      s += note(k, 388, 326, 338, 96, t('Two builds at once', 'Dos builds a la vez'), [t('topics and groups with a random name', 'tópicos y grupos con un nombre al azar'), t('or a broker for each: Testcontainers', 'o un broker para cada uno: Testcontainers')], C.green, 'utwo', t('Otherwise they share the group, and split the partitions.', 'Si no, comparten el grupo, y se reparten las particiones.'));
      return s;
    }
    s += k.zone(20, 92, 440, 300, t('UNIT TEST · NO CLUSTER', 'TEST UNITARIO · SIN CLÚSTER'));
    s += k.box(40, 124, 400, 56, t('Your code', 'Tu código'), t('it takes Producer and Consumer, the interfaces', 'recibe Producer y Consumer, las interfaces'), C.ink, 'code', t('Code that accepts the interfaces can take a real client or a mock.', 'Un código que acepta las interfaces puede recibir un cliente real o un mock.'));
    s += k.box(40, 202, 190, 60, 'MockProducer', 'history() · completeNext()', C.orange, 'mockp', t('It keeps what your code sent, and the test decides when each send completes or fails.', 'Guarda lo que mandó tu código, y el test decide cuándo termina o falla cada envío.'));
    s += k.box(250, 202, 190, 60, 'MockConsumer', 'assign · addRecord', C.purple, 'mockc', t('The test assigns partitions, sets offsets and adds the records your code will poll.', 'El test asigna particiones, fija offsets y agrega los mensajes que tu código va a leer.'));
    s += k.line(135, 182, 135, 200, C.orange) + k.line(345, 200, 345, 182, C.purple);
    if (step >= 1) {
      s += k.txt(40, 296, 'TopologyTestDriver', 12, C.blue, 'start', 'font-weight="650"');
      s += k.box(40, 308, 130, 60, 'TestInputTopic', 'pipeInput()', C.orange, 'tin', t('The test pipes records in, one at a time, and advances time itself.', 'El test mete mensajes, de a uno, y avanza el tiempo él mismo.'));
      s += k.line(170, 338, 184, 338, C.orange);
      s += k.box(186, 308, 100, 60, t('topology', 'topología'), t('your Serdes', 'tus Serdes'), C.blue, 'topo', t('The same topology and the same Serdes as in production.', 'La misma topología y los mismos Serdes que en producción.'));
      s += k.line(286, 338, 300, 338, C.purple);
      s += k.box(302, 308, 138, 60, 'TestOutputTopic', 'readKeyValue()', C.purple, 'tout', t('What the topology wrote, for the test to read.', 'Lo que escribió la topología, para que lo lea el test.'));
    }
    s += area(k, 490, 92, 250, 300, t('REAL CLUSTER · DOCKER', 'CLÚSTER REAL · DOCKER'), 'docker', t('What only a real cluster can show you.', 'Lo que solo te puede mostrar un clúster real.'));
    s += k.box(506, 124, 218, 50, t('replicas', 'réplicas'), t('and leader election', 'y elección de líder'), C.green, 'replicas', t('Copies on other brokers: a mock has none.', 'Copias en otros brokers: un mock no tiene.'));
    s += k.box(506, 186, 218, 50, t('group coordinator', 'coordinador del grupo'), t('rebalances', 'rebalances'), C.blue, 'coord', t('Membership, heartbeats and rebalances happen in the broker.', 'Membresía, heartbeats y rebalances pasan en el broker.'));
    s += k.box(506, 248, 218, 50, t('network and failures', 'red y fallas'), t('timeouts · authorization', 'timeouts · autorización'), C.red, 'net', t('Timeouts, lost answers, permissions: delivery under failure.', 'Timeouts, respuestas perdidas, permisos: la entrega cuando algo falla.'));
    if (step === 2) s += k.box(506, 310, 218, 50, t('dead letter topic', 'dead letter topic'), 'lab27-dlq', C.green, 'dlq', t('The copy of a skipped record: the driver does not show it; the lab on the cluster does.', 'La copia de un mensaje salteado: el driver no la muestra; el lab en el clúster sí.'));
    s += k.txt(380, 428, [t('A unit test checks your code, with no cluster at all.', 'Un test unitario prueba tu código, sin ningún clúster.'), t('Time moves only when the test advances it.', 'El tiempo avanza solo cuando el test lo avanza.'), t('Unit tests for your logic; a real broker for Kafka.', 'Tests unitarios para tu lógica; un broker real para Kafka.')][step], 13, C.muted, 'middle');
    return s;
  };

  // 33 Deploy a client application: one image, its settings at start, instances that share the partitions.
  M['deploy-instances'] = (k) => {
    const { step, t, C } = k;
    const n = Math.max(1, Math.min(5, Number(k.value('n', [2, 4, 3][step]))));
    let s = head(k, 'DEPLOY A CLIENT APPLICATION', 'DESPLEGÁ UNA APLICACIÓN CLIENTE', [
      ['Build once; configure at start.', 'Construí una vez; configurá al arrancar.'],
      ['Instances are members of a group.', 'Las instancias son miembros de un grupo.'],
      ['A stable identity turns a restart into a pause.', 'Una identidad estable vuelve un reinicio una pausa.'],
    ]);
    s += k.box(20, 112, 200, 64, 'kitchen-app', t('one image', 'una imagen'), C.orange, 'image', t('The application, built once as one image.', 'La aplicación, construida una vez como una imagen.'));
    s += area(k, 20, 196, 200, step === 2 ? 158 : 130, t('AT START', 'AL ARRANCAR'), 'env', t('Environment variables: each instance gets its settings when it starts.', 'Variables de entorno: cada instancia recibe su configuración cuando arranca.'));
    ['bootstrap.servers', 'group.id=kitchen', 'client.id=kitchen-N'].concat(step === 2 ? ['group.instance.id'] : []).forEach((x, i) => (s += k.chip(34, 226 + 28 * i, x, i === 3 ? C.amber : C.panelAlt)));
    s += topic(k, 245, 235);
    const list = Array.from({ length: n }, (_, i) => {
      const parts = [0, 1, 2].filter((p) => p % n === i);
      return {
        name: t(`Instance ${i + 1}`, `Instancia ${i + 1}`),
        sub: `kitchen-${i + 1} · ` + (parts.length ? parts.map((p) => 'P' + p).join(' ') : t('idle', 'sin partición')) + (step === 2 && i === 0 ? t(' · static', ' · estática') : ''),
        color: parts.length ? C.purple : C.muted,
        id: 'member' + i,
        info: t('One running copy of the image, a member of the group kitchen.', 'Una copia corriendo de la imagen, miembro del grupo kitchen.'),
        parts,
      };
    });
    s += group(k, 525, 215, t('GROUP kitchen', 'GRUPO kitchen'), list, 482, 538);
    k.range('n', 'Instances', 'Instancias', 1, 5, n);
    return s;
  };

  // 34 Ship an order, survive a failure: the whole café pipeline, its contract and what the result proves.
  M['capstone-pipeline'] = (k) => {
    const { step, t, C } = k;
    const aborted = !!k.value('toggle', false);
    let s = head(k, 'SHIP AN ORDER. SURVIVE A FAILURE.', 'MANDÁ UN PEDIDO. SOBREVIVÍ A UNA FALLA.', [
      ['Start from a contract.', 'Empezá por un contrato.'],
      ['Predict, then inject the failure.', 'Predecí, después inyectá la falla.'],
      ['Name the guarantee and its limit.', 'Nombrá la garantía y su límite.'],
    ]);
    s += k.box(20, 120, 130, 60, t('Café', 'Café'), t('accepts orders', 'acepta pedidos'), C.orange, 'cafe', t('The producer of accepted orders.', 'El productor de pedidos aceptados.'));
    s += k.line(150, 150, 178, 150, C.orange);
    s += k.box(180, 120, 170, 60, 'orders', t('3 partitions · RF 3', '3 particiones · RF 3'), C.green, 'input', t('The input: key = order ID, so the events of an order keep their order.', 'La entrada: clave = ID del pedido, así los eventos de un pedido conservan su orden.'));
    s += k.zone(366, 92, 374, 200, t('ONE KAFKA TRANSACTION', 'UNA TRANSACCIÓN DE KAFKA'));
    s += k.line(350, 150, 378, 150, C.purple);
    s += k.box(380, 120, 170, 70, t('Processor', 'Procesador'), 'exactly_once_v2', C.blue, 'tx', t('It reads, writes the output and commits the input offset in one transaction.', 'Lee, escribe la salida y confirma el offset de entrada en una transacción.'));
    s += k.line(550, 155, 578, 155, aborted ? C.red : C.orange);
    s += k.box(580, 120, 150, 70, 'ready-for-kitchen', aborted ? t('aborted: invisible', 'abortado: invisible') : t('3 partitions · RF 3', '3 particiones · RF 3'), aborted ? C.red : C.green, 'output', t('The output: one event per accepted order, visible only once committed.', 'La salida: un evento por pedido aceptado, visible solo una vez confirmado.'));
    s += k.line(465, 190, 465, 210, C.green);
    s += k.cyl(380, 212, 170, 64, '__consumer_offsets', aborted ? t('did not move', 'no se movió') : t('next input offset', 'próximo offset de entrada'), C.green, 'commit', t('The bookmark of the processor, committed with its output.', 'El señalador del procesador, confirmado con su salida.'));
    s += k.line(655, 190, 655, 308, C.purple);
    s += k.box(560, 310, 180, 60, t('Kitchen', 'Cocina'), t('read_committed · outside', 'read_committed · afuera'), C.purple, 'kitchen', t('What the kitchen does, cooking or printing, stays outside the Kafka transaction.', 'Lo que hace la cocina, cocinar o imprimir, queda afuera de la transacción de Kafka.'));
    s += k.box(20, 200, 330, 70, t('Contract', 'Contrato'), t('one accepted order, one ready-for-kitchen event', 'un pedido aceptado, un evento para la cocina'), C.ink, 'contract', t('The boundary stated before writing code: ordering, durability and processing.', 'El límite dicho antes de escribir código: orden, durabilidad y procesamiento.'));
    if (step >= 1) {
      s += area(k, 380, 300, 170, 70, t('BROKERS · ISR', 'BROKERS · ISR'), 'brokers', t('Three brokers: stop one, and the committed output is still there.', 'Tres brokers: detené uno, y la salida confirmada sigue ahí.'));
      [0, 1, 2].forEach((i) => (s += k.chip(392 + 50 * i, 334, 'B' + (i + 1), C.mint)));
    }
    if (step === 2) {
      k.details('checks', t('What the run proves, and what it does not.', 'Lo que prueba la corrida, y lo que no.'));
      s += `<g class="selectable" tabindex="0" role="button" aria-label="checks" data-node="checks"><rect x="20" y="292" width="330" height="150" rx="12" fill="${C.white}" stroke="${C.green}"/></g>`;
      [[t('6 orders in, 6 events out', '6 pedidos entran, 6 eventos salen'), C.green], [t('lag 0', 'lag 0'), C.green], [t('reads after a broker failed', 'se lee después de caer un broker'), C.green], [t('not proven: the kitchen, capacity,', 'no probado: la cocina, la capacidad,'), C.red], [t('disaster recovery', 'la recuperación ante desastres'), C.red]].forEach(([x, c], i) => (s += k.txt(36, 318 + 26 * i, x, 13, c)));
    }
    k.toggle('toggle', 'Transaction', 'Transacción', [[false, 'Commit', 'Commit'], [true, 'Abort', 'Abort']], aborted);
    return s;
  };

  // 35 Read and write with Spring: the same Kafka concepts, inside a Spring Boot application.
  M['spring-app'] = (k) => {
    const { step, t, C } = k;
    const listened = !!k.value('toggle', false);
    let s = head(k, 'READ AND WRITE WITH SPRING', 'LEER Y ESCRIBIR CON SPRING', [
      ['KafkaTemplate writes.', 'KafkaTemplate escribe.'],
      ['@KafkaListener reads, then commits.', '@KafkaListener lee, después confirma.'],
      ['Spring does not move the boundaries.', 'Spring no mueve los límites.'],
      ['Three tools that meet in the topics.', 'Tres herramientas que se encuentran en los tópicos.'],
    ]);
    if (step === 3) {
      s += area(k, 20, 96, 268, 250, t('YOUR APPLICATION', 'TU APLICACIÓN'), 'app', t('One process: a Spring Boot application, with Kafka Streams inside it.', 'Un solo proceso: una aplicación Spring Boot, con Kafka Streams adentro.'));
      s += k.box(34, 126, 240, 56, 'KafkaTemplate', t('Spring · writes one record', 'Spring · escribe un mensaje'), C.orange, 'write', t('Spring writes: a record for each order that arrives.', 'Spring escribe: un mensaje por cada pedido que llega.'));
      s += k.box(34, 202, 240, 56, 'Kafka Streams', '@EnableKafkaStreams', C.blue, 'streams', t('A library inside the application: a @Bean receives the StreamsBuilder and says what to compute. spring.kafka.streams.application-id names it.', 'Una librería adentro de la aplicación: un @Bean recibe el StreamsBuilder y dice qué calcular. spring.kafka.streams.application-id le pone nombre.'));
      s += k.box(34, 278, 240, 56, '@KafkaListener', t('Spring · handles one record', 'Spring · atiende un mensaje'), C.purple, 'listen', t('Spring reads: a method that handles each record, one at a time.', 'Spring lee: un método que atiende cada mensaje, de a uno.'));
      const tp = [['orders', t('The orders that the application writes.', 'Los pedidos que escribe la aplicación.')], ['customers', t('The customers that Connect copies from the table.', 'Los clientes que Connect copia de la tabla.')], ['totals', t('What Kafka Streams worked out.', 'Lo que calculó Kafka Streams.')]];
      tp.forEach(([name, info], n) => (s += k.box(372, 126 + 76 * n, 136, 56, name, t('topic', 'tópico'), C.green, name, info)));
      s += k.line(274, 154, 370, 154, C.orange);
      s += k.route([[372, 170], [322, 170], [322, 220], [276, 220]], C.purple);
      s += k.line(372, 230, 276, 230, C.purple);
      s += k.route([[274, 242], [322, 242], [322, 296], [370, 296]], C.orange);
      s += k.line(372, 316, 276, 316, C.purple);
      s += area(k, 580, 172, 160, 98, 'CONNECT WORKER', 'worker', t('Another process, apart from the application. It runs the connectors you configure.', 'Otro proceso, aparte de la aplicación. Corre los connectors que configurás.'));
      s += k.box(592, 202, 136, 56, 'source connector', t('configured, no code', 'configurado, sin código'), C.blue, 'connector', t('A connector that reads a table and writes each row to a topic.', 'Un connector que lee una tabla y escribe cada fila en un tópico.'));
      s += k.line(592, 230, 510, 230, C.orange);
      s += k.cyl(592, 288, 136, 48, t('customers', 'clientes'), t('a table', 'una tabla'), C.muted, 'db', t('A table of a relational database.', 'Una tabla de una base de datos relacional.'));
      s += k.line(660, 288, 660, 260, C.purple);
      s += k.pill(20, 412, 232, t('One by one: Spring', 'De a uno: Spring'), C.amber);
      s += k.pill(264, 412, 232, t('Combine, add up: Streams', 'Combinar, sumar: Streams'), C.panelAlt);
      s += k.pill(508, 412, 232, t('Bring in, take out: Connect', 'Traer, llevar: Connect'), C.mint);
      return s;
    }
    s += k.box(20, 124, 150, 50, 'curl', 'POST /orders/order-42', C.ink, 'client', t('An HTTP request with a JSON event.', 'Un pedido HTTP con un evento JSON.'));
    s += k.line(170, 149, 204, 149, C.orange);
    s += k.zone(190, 92, 330, 340, 'SPRING BOOT');
    s += k.box(206, 124, 298, 50, 'OrderController', '@PostMapping → 202', C.blue, 'http', t('It answers 202 only after the broker acknowledged the send.', 'Contesta 202 solo después de que el broker confirmó el envío.'));
    s += k.line(355, 174, 355, 186, C.orange);
    s += k.box(206, 188, 298, 50, 'OrderProducer', 'KafkaTemplate.send(topic, orderId, event)', C.orange, 'template', t('kafkaTemplate.send("lab35", orderId, event): the key is the order ID; JacksonJsonSerializer writes the bytes.', 'kafkaTemplate.send("lab35", orderId, event): la clave es el ID del pedido; JacksonJsonSerializer escribe los bytes.'));
    s += k.line(504, 213, 558, 213, C.orange);
    s += k.box(560, 188, 180, 60, 'lab35', t('partition · offset', 'partición · offset'), C.green, 'topic', t('NewTopic lab35: three partitions, three replicas, min.insync.replicas=2.', 'NewTopic lab35: tres particiones, tres réplicas, min.insync.replicas=2.'));
    s += k.route([[650, 248], [650, 266], [530, 266], [530, 315], [506, 315]], C.purple);
    s += k.box(206, 290, 298, 50, 'OrderConsumer', '@KafkaListener · spring-kitchen', C.purple, 'listener', t('It receives a ConsumerRecord<String, OrderPlaced>. With AckMode RECORD the container commits after it returns.', 'Recibe un ConsumerRecord<String, OrderPlaced>. Con AckMode RECORD el contenedor confirma cuando vuelve.'));
    s += k.route([[355, 340], [355, 356], [620, 356], [620, 340]], C.green, true);
    s += k.cyl(560, 278, 180, 60, '__consumer_offsets', 'spring-kitchen', C.green, 'commit', t('The committed offset of spring-kitchen.', 'El committed offset de spring-kitchen.'));
    s += k.box(206, 372, 298, 50, 'KafkaConfig', 'NewTopic · 3 · 3 · min ISR 2', C.ink, 'config', t('The configuration: the topic as a NewTopic, serializers, AckMode RECORD.', 'La configuración: el tópico como NewTopic, serializers, AckMode RECORD.'));
    s += k.chip(540, 400, listened ? t('listener done: commit', 'listener terminó: commit') : t('ack: P0 · offset 7', 'confirmación: P0 · offset 7'), listened ? C.mint : C.amber);
    k.toggle('toggle', 'Show', 'Mostrá', [[false, 'Send acknowledged', 'Envío confirmado'], [true, 'Listener done', 'Listener terminado']], listened);
    return s;
  };

  return M;
})();

/* The magnifiers of the big picture: a piece opened to show how it works inside, step by step.
   A magnifier sits on its piece, and magnifies the lane of it that it names, if any; a stop can
   open it on one of its steps (lupa: [id, step] in assets/big-picture-data.js). Each step is a
   drawing and a caption in both languages, drawn with the helpers of assets/figures.js. The
   facts come from the configuration, design, operations and Streams documentation of Kafka 4.4,
   the Javadoc of its clients, KIP-98, the design of Kafka transactions, and the reference of
   Spring for Apache Kafka. */
window.KAFKA_LUPAS = (() => {
  const { B, svg, box, label, line, arrow, fig } = window.KAFKA_FIGURES;
  const done = (...v) => v.map((x) => [x, '']), wait = (x) => [x, 'gl-warn'], ok = (x) => [x, 'gl-hot'], gone = (x) => [x, 'gl-gone'], mark = (x) => [x, 'gl-dark'];

  /* The producer: what send() does, the buffers of unsent records with one open batch per
     partition, the I/O thread and the leader of P0. A row is a list of record classes, or a batch
     drawn as one box. */
  const producer = (s, caption) => fig((t) => {
    let out = box(12, 10, 96, 32, [['send()', 'gl-m'], [s.blocked ? t('blocks', 'se bloquea') : 'order-42', 'gl-s gl-m']], s.blocked ? 'gl-warn' : '');
    out += arrow(108, 26, 124, 26) + box(126, 10, 96, 32, [t('serializer', 'serializer')]) + arrow(222, 26, 238, 26) + box(240, 10, 96, 32, [t('partitioner', 'partitioner')]);
    out += box(12, 54, 250, 118, [], 'gl-frame');
    s.rows.forEach((r, i) => {
      const y = 66 + i * 34;
      out += label(20, y + 15, 'P' + i, 'gl-s gl-m gl-b');
      if (r.batch) out += box(44, y, 142, 22, [[t(...r.batch), 'gl-s']], 'gl-hot');
      else for (let k = 0; k < 6; k++) out += box(44 + k * 24, y, 22, 22, [], k < r.cells.length ? r.cells[k] : 'gl-next');
      if (r.status) out += label(196, y + 15, t(...r.status[0]), 'gl-s gl-m ' + r.status[1]);
    });
    out += box(300, 58, 128, 34, [t('I/O thread', 'hilo de E/S')]) + box(300, 136, 128, 40, [t('leader of P0', 'líder de P0'), [s.leader ? t(...s.leader) : 'kafka1', 'gl-s gl-m']], s.leader ? 'gl-hot' : '');
    if (s.intake) out += arrow(288, 42, 104, 64);
    // The batch leaves from the end of its row, or from the border when a status stands there.
    if (s.out) out += arrow(s.rows[0].status ? 262 : 190, 77, 298, 75) + arrow(364, 92, 364, 134);
    if (s.seq) out += label(358, 118, 'seq 7', 'gl-s gl-m', 'end');
    if (s.retry) out += arrow(320, 134, 320, 94, 'gl-warn gl-dash') + label(320, 119, '×', 'gl-x', 'middle') + arrow(400, 94, 400, 134) + label(394, 118, t('retry', 'reintento'), 'gl-s gl-t-ok', 'end');
    out += label(12, 188, t('one open batch per partition, up to batch.size, all within buffer.memory', 'un batch abierto por partición, hasta batch.size, todos dentro de buffer.memory'), 'gl-s');
    return svg(440, 194, out);
  }, caption);
  const row = (...cells) => ({ cells }), full = (cls) => Array(6).fill(cls);

  /* A partition on disk: P0 as segments, each one with its index; the drawing follows the lab of
     the journey that deletes old records. A segment: where it starts, its offsets, its state. */
  const disk = (s, caption) => fig((t) => {
    let out = label(12, 14, t('P0 on disk', 'P0 en disco'), 'gl-s gl-b');
    for (const g of s.segs) {
      const w = g.cells.length * 28 + 8, cls = { closed: 'gl-dim', active: 'gl-hot', gone: 'gl-gone' }[g.state];
      out += label(g.x, 30, g.state === 'active' ? t(`active, from ${g.from}`, `activo, desde ${g.from}`) : t(`closed, from ${g.from}`, `cerrado, desde ${g.from}`), 'gl-s' + (g.state === 'gone' ? ' gl-t-warn' : ''));
      out += box(g.x, 36, w, 54, [], cls);
      g.cells.forEach(([v, c], k) => { out += box(g.x + 4 + k * 28, 42, 24, 24, [[v, 'gl-s gl-m']], g.state === 'gone' ? 'gl-gone' : c); });
      out += box(g.x + 4, 70, w - 8, 16, [[t('index', 'índice'), 'gl-s']], g.state === 'gone' ? 'gl-gone' : '');
    }
    out += box(330, 40, 98, 28, [[t('new records', 'mensajes nuevos'), 'gl-s']]) + arrow(328, 54, s.next + 2, 54);
    if (s.start) out += line(96, 32, 96, 96, 'gl-mark') + label(100, 104, 'log start offset = 2', 'gl-s gl-m gl-t-warn');
    s.notes.forEach(([en, es, cls], i) => { out += label(12, 110 + i * 14, t(en, es), 'gl-s' + (cls ? ' ' + cls : '')); });
    if (s.group) out += box(12, 112, 120, 32, [['billing', 'gl-b'], [t('committed: 1', 'confirmado: 1'), 'gl-s gl-m']], 'gl-warn') + label(146, 124, t('earliest: offset 2', 'earliest: offset 2'), 'gl-s gl-m') + label(146, 138, t('latest, the default: offset 4', 'latest, por defecto: offset 4'), 'gl-s gl-m');
    return svg(440, 150, out);
  }, caption);
  const next = (v) => [v, 'gl-next'];

  /* Compaction: the records of the lab of the journey on compaction, A=10, B=20, A=30 and a
     tombstone for B, in a closed segment, and the empty active segment that follows. */
  const RECS = [['0', 'A=10'], ['1', 'B=20'], ['2', 'A=30'], ['3', 'B=null']];
  const cleaner = (s, caption) => fig((t) => {
    let out = label(12, 20, t(...s.part), 'gl-s');
    RECS.forEach(([o, kv], i) => { out += box(12 + i * 56, 30, 52, 34, [[o, 'gl-s gl-m'], [kv, 'gl-m']], s.recs[i]); });
    out += label(262, 20, t('active segment', 'active segment'), 'gl-s') + box(262, 26, 64, 42, [], 'gl-hot') + box(268, 30, 52, 34, [['4', 'gl-s gl-m'], ['', '']], 'gl-next');
    if (s.map) {
      out += box(12, 84, 128, 40, [t('cleaner thread', 'hilo del cleaner')], 'gl-key') + arrow(120, 66, 84, 82) + arrow(140, 104, 158, 104);
      out += box(160, 84, 168, 40, [t('last offset per key', 'último offset por clave'), ['A → 2 · B → 3', 'gl-m']], 'gl-hot');
    }
    if (s.table) out += box(12, 116, 168, 28, [t('table: A=30, no B', 'tabla: A=30, sin B')], 'gl-hot');
    s.notes.forEach(([en, es, cls], i) => { out += label(12, (s.map ? 142 : 100) + i * 14, t(en, es), 'gl-s' + (cls ? ' ' + cls : '')); });
    return svg(440, 150, out);
  }, caption);

  /* The group coordinator: the kitchen group, its three members, and __consumer_offsets. A
     member: its state and the partitions it gets, written under it. With `plan`, the round trip to
     the group leader, in order: the members go down to it, the plan comes up, and it is handed out. */
  const MEMBERS = [12, 160, 308];
  const group = (s, caption) => fig((t) => {
    let out = label(12, 22, t('kitchen group', 'grupo kitchen'), 'gl-s gl-b');
    if (s.protocol) out += label(12, 36, 'group.protocol=consumer', 'gl-s gl-m');
    out += box(150, 12, 140, 40, s.protocol ? [t('group coordinator', 'group coordinator'), [t('computes the assignment', 'calcula la asignación'), 'gl-s']] : [t('group', 'coordinador'), t('coordinator', 'de grupos')], 'gl-key');
    out += box(306, 12, 122, 40, [['__consumer_offsets', 'gl-s gl-m'], [s.offsets || '', 'gl-s gl-m']], 'gl-frame') + arrow(290, 32, 304, 32);
    s.members.forEach(([state, cls, parts], i) => {
      const x = MEMBERS[i];
      out += box(x, 118, 120, 40, state ? [t(`member ${i + 1}`, `miembro ${i + 1}`), [t(...state), 'gl-s']] : [t(`member ${i + 1}`, `miembro ${i + 1}`)], cls);
      if (parts) out += label(x + 60, 174, parts, 'gl-s gl-m', 'middle');
    });
    const ends = [[72, 116, 184, 56], [220, 116, 220, 56], [368, 116, 256, 56]];
    if (s.plan) {
      out += arrow(160, 54, 44, 116) + label(84, 84, t('1 the members', '1 los miembros'), 'gl-s', 'end') + arrow(84, 116, 192, 56, 'gl-ok') + label(140, 102, t('2 the plan', '2 el reparto'), 'gl-s gl-b');
      out += arrow(226, 54, 226, 116) + arrow(262, 54, 368, 116) + label(336, 84, t('3 what each one gets', '3 lo de cada uno'), 'gl-s');
    }
    for (const [i, dir, cls] of s.arrows || []) {
      const [x1, y1, x2, y2] = ends[i];
      out += dir === 'up' ? arrow(x1, y1, x2, y2, cls) : arrow(x2, y2, x1, y1, cls);
    }
    for (const [x, y, text, cls, anchor] of s.labels || []) out += label(x, y, typeof text === 'string' ? text : t(...text), cls, anchor);
    return svg(440, 184, out);
  }, caption);

  /* The Spring listener: its container, the listener method, the records of one poll() and the
     group coordinator. Offsets 40 to 45 of P0. */
  const listener = (s, caption) => fig((t) => {
    let out = box(12, 12, 150, 40, [t('listener container', 'contenedor del listener'), [t('one thread', 'un hilo'), 'gl-s']], 'gl-key');
    out += box(278, 12, 150, 40, [['@KafkaListener', 'gl-m'], [t(...(s.method || ['your method', 'tu método'])), 'gl-s']], s.methodCls || '');
    out += arrow(162, 32, 276, 32) + label(219, 26, t('one record at a time', 'un mensaje por vez'), 'gl-s', 'middle');
    out += arrow(48, 52, 48, 74) + label(54, 68, 'poll()', 'gl-s gl-m');
    s.cells.forEach((c, k) => { out += box(12 + k * 30, 76, 26, 24, [[String(40 + k), 'gl-s gl-m']], c); });
    out += label(12, 114, t('up to max.poll.records, 500 by default', 'hasta max.poll.records, 500 por defecto'), 'gl-s');
    if (s.seek) out += label(100, 68, t('seek back to 42', 'seek de vuelta a 42'), 'gl-s gl-t-warn');
    out += box(278, 76, 150, 40, [t('group coordinator', 'group coordinator'), [s.committed, 'gl-s gl-m']]);
    if (s.commit) out += arrow(162, 46, 276, 88);
    s.notes.forEach(([en, es, cls], i) => { out += label(12, 136 + i * 14, t(en, es), 'gl-s' + (cls ? ' ' + cls : '')); });
    return svg(440, 160, out);
  }, caption);

  /* The KRaft controllers: three controllers with their copy of the metadata log, and three
     brokers. A log is a list of entry classes: '' kept, 'gl-hot' the newest, 'gl-next' missing. */
  const COL = [12, 156, 300];
  const kraft = (s, caption) => fig((t) => {
    let out = '';
    s.ctrl.forEach(([role, cls, log], i) => {
      const x = COL[i];
      out += box(x, 12, 128, 40, [t(`controller ${i + 1}`, `controlador ${i + 1}`), [t(...role), 'gl-s']], cls);
      log.forEach((c, k) => { out += box(x + 8 + k * 26, 58, 22, 18, [], cls === 'gl-gone' ? 'gl-gone' : c); });
    });
    if (s.brokers) s.brokers.forEach(([line2, cls], i) => { out += box(COL[i], 120, 128, 36, [`kafka${i + 1}`, [t(...line2), 'gl-s']], cls); });
    for (const [x1, y1, x2, y2, cls] of s.arrows || []) out += arrow(x1, y1, x2, y2, cls);
    for (const [x, y, text, cls, anchor] of s.labels || []) out += label(x, y, typeof text === 'string' ? text : t(...text), cls, anchor);
    out += label(12, 176, t(...s.note[0]), 'gl-s' + (s.note[1] ? ' ' + s.note[1] : ''));
    return svg(440, 184, out);
  }, caption);
  const down = (i) => [76, 80, COL[i] + 64, 118, 'gl-plain'];

  /* Kafka Streams: two instances of one application, three slots each. A task: its slot, its
     partition, and what it shows: its store, the store being restored, or a standby copy. */
  const SLOT = [18, 82, 146, 230, 294, 358];
  const streams = (s, caption) => fig((t) => {
    let out = label(12, 14, t('instance 1', 'instancia 1'), 'gl-s gl-b') + label(224, 14, t('instance 2', 'instancia 2'), 'gl-s gl-b');
    out += box(12, 20, 204, 78, [], s.gone === 1 ? 'gl-gone' : 'gl-frame') + box(224, 20, 204, 78, [], s.gone === 2 ? 'gl-gone' : 'gl-frame');
    for (const [slot, p, show] of s.tasks) {
      const x = SLOT[slot];
      if (show !== 'standby') out += box(x, 28, 60, 24, [[t(`task P${p}`, `tarea P${p}`), 'gl-s']], show === 'gone' ? 'gl-gone' : '');
      if (show && show !== 'gone') {
        out += box(x, 64, 60, 24, [[show === 'standby' ? `standby P${p}` : 'store', 'gl-s']], show === 'standby' ? 'gl-next' : 'gl-dim');
        if (show !== 'standby') out += box(x, 116, 60, 24, [[`changelog P${p}`, 'gl-s']]) + (show === 'restore' ? arrow(x + 30, 116, x + 30, 90, 'gl-warn') : arrow(x + 30, 88, x + 30, 114));
      }
    }
    out += label(12, 156, t(...s.note), 'gl-s');
    return svg(440, 162, out);
  }, caption);

  /* Replication: the three replicas of P0, one column per broker. A fetch is drawn the way the
     records travel, from the leader to the follower that asks for them. */
  const COLS = { kafka2: 12, kafka1: 158, kafka3: 304 };
  const FETCH = {
    'kafka1>kafka2': arrow(157, 35, 138, 35),
    'kafka1>kafka3': arrow(283, 35, 302, 35),
    'kafka2>kafka1': arrow(138, 35, 156, 35),
    'kafka2>kafka3': '<g class="gl-arrow"><path d="M74 18V7H366"/></g>' + arrow(366, 7, 366, 16),
  };
  const replicas = (brokers, hw, fetch, caption) => fig((t) => {
    const role = { leader: t('leader', 'líder'), follower: t('follower', 'follower'), down: t('down', 'caído'), behind: t('behind', 'atrasada') };
    let out = '';
    for (const [name, x] of Object.entries(COLS)) {
      const b = brokers[name];
      out += box(x, 18, 124, 34, [[name, 'gl-b'], [role[b.role], 'gl-s']], { leader: 'gl-key', down: 'gl-gone', behind: 'gl-warn' }[b.role] || '');
      for (let k = 0; k < 5; k++) {
        const has = k < b.leo, cls = b.role === 'down' ? 'gl-gone' : !has ? 'gl-next' : k >= hw ? 'gl-warn' : '';
        out += box(x + 7 + k * 22, 64, 20, 24, [[has ? String(k) : '', 'gl-s gl-m']], cls);
      }
      out += line(x + 6 + hw * 22, 58, x + 6 + hw * 22, 94, 'gl-mark');
      out += label(x + 62, 108, b.isr ? t('in the ISR', 'en el ISR') : t('out of the ISR', 'fuera del ISR'), 'gl-s ' + (b.isr ? 'gl-t-ok' : 'gl-t-warn'), 'middle');
    }
    out += fetch.map((f) => FETCH[f]).join('');
    out += line(12, 118, 12, 130, 'gl-mark') + label(18, 128, t('high watermark: readers see the offsets to its left', 'high watermark: quien lee ve los offsets a su izquierda'), 'gl-s');
    return svg(440, 136, out);
  }, caption);
  const lead = (k1, k2, k3) => ({ kafka1: k1, kafka2: k2, kafka3: k3 });
  const R = (role, leo, isr = true) => ({ role, leo, isr });

  /* Transactions: the processor, its coordinator, the transaction log and the partitions that the
     transaction writes to: two output partitions and the partition of __consumer_offsets that
     keeps the group. */
  const txn = (s, caption) => fig((t) => {
    let out = box(12, 12, 128, 40, [[t('processor', 'procesador')], ['orders-eos', 'gl-s gl-m']]);
    out += box(156, 12, 128, 40, [[t('transaction', 'coordinador de')], [t('coordinator', 'transacciones')]], 'gl-key');
    out += box(300, 8, 128, 100, [], 'gl-frame') + label(306, 22, '__transaction_state', 'gl-s gl-m');
    ['orders-eos', t('PID 7, epoch 5', 'PID 7, epoch 5'), ...s.log].forEach((x, i) => { out += label(306, 36 + i * 14, x, 'gl-s gl-m' + (i === 0 ? ' gl-b' : '')); });
    out += arrow(140, 32, 154, 32) + arrow(284, 32, 298, 32);
    if (s.old) out += box(12, 64, 128, 32, [[t('older instance', 'instancia anterior')], ['epoch 4', 'gl-s gl-m']], 'gl-gone') + arrow(140, 80, 198, 55, 'gl-warn') + label(169, 73, '×', 'gl-x', 'middle');
    const logs = [[12, 'out-0', s.out0], [156, 'out-1', s.out1], [300, '__consumer_offsets', s.offsets]];
    for (const [x, name, cells] of logs) {
      cells.forEach(([v, cls], k) => { out += box(x + k * 25, 158, 22, 24, [[v, 'gl-s gl-m']], cls); });
      out += label(x, 196, name, 'gl-s gl-m');
    }
    for (const [x1, y1, x2, y2, cls] of s.arrows || []) out += arrow(x1, y1, x2, y2, cls);
    return svg(440, 204, out);
  }, caption);
  const toMarks = (cls) => [[220, 52, 98, 154, cls], [220, 52, 217, 154, cls], [220, 52, 361, 154, cls]];

  /* Kafka Connect: a Connect worker, the connector of the lab of lesson 21, its task and what it
     remembers. s.two draws the distributed mode instead: two Connect workers and the topics of Kafka
     where they keep the state. */
  const connect = (s, caption) => fig((t) => {
    if (s.two) {
      const one = (x, n, alive) => box(x, 8, 200, 108, [], alive ? 'gl-frame' : 'gl-gone') + label(x + 8, 22, `Connect worker ${n}` + (alive ? '' : t(', down', ', caído')), 'gl-s gl-b' + (alive ? '' : ' gl-t-warn'));
      const pair = (x, cls) => box(x + 10, 32, 180, 28, ['orders-file'], cls) + box(x + 10, 78, 180, 28, [t('task 0', 'tarea 0')], cls) + arrow(x + 40, 60, x + 40, 76, cls === 'gl-gone' ? 'gl-dash' : '');
      return svg(440, 178, one(10, 1, false) + pair(10, 'gl-gone') + one(230, 2, true) + pair(230, 'gl-hot') +
        arrow(212, 92, 238, 92, 'gl-dash') + box(90, 138, 260, 30, [[t('in Kafka: configurations, offsets, status', 'en Kafka: configuraciones, offsets, estado'), 'gl-s']], 'gl-key') + arrow(330, 136, 330, 118));
    }
    let out = box(92, 8, 236, 128, [], 'gl-frame') + label(100, 22, 'Connect worker', 'gl-s gl-b');
    out += box(102, 30, 216, 30, ['course-file-source', [t('connector', 'connector') + (s.state ? ' · RUNNING' : ''), 'gl-s']], s.on === 'connector' ? 'gl-hot' : '');
    out += box(6, 90, 66, 34, ['input.txt'], s.on === 'path' ? 'gl-hot' : '') + box(350, 90, 84, 34, ['lab21', [t('topic', 'tópico'), 'gl-s']], s.on === 'path' ? 'gl-hot' : '');
    if (s.task) {
      out += arrow(126, 60, 126, 88) + label(133, 78, t('creates', 'crea'), 'gl-s');
      out += box(102, 90, 78, 34, [t('task 0', 'tarea 0'), ...(s.state ? [[s.state, 'gl-s']] : [])], s.state === 'FAILED' ? 'gl-warn' : s.on === 'task' || s.on === 'path' ? 'gl-hot' : '');
      out += box(236, 90, 82, 34, [t('converter', 'converter')], s.on === 'path' ? 'gl-hot' : '');
      out += arrow(72, 107, 100, 107) + arrow(180, 107, 234, 107) + arrow(318, 107, 348, 107);
      if (s.on === 'path') out += label(207, 101, t('SMTs', 'SMT'), 'gl-s', 'middle') + label(334, 84, t('bytes', 'bytes'), 'gl-s', 'middle');
    }
    if (s.memory) out += box(102, 146, 216, 26, [[t('source offset: how far it read', 'source offset: hasta dónde leyó'), 'gl-s']], 'gl-key') + arrow(141, 124, 141, 144);
    s.notes?.forEach(([en, es, cls], i) => { out += label(6, 156 + i * 14, t(en, es), 'gl-s' + (cls ? ' ' + cls : '')); });
    return svg(440, 178, out);
  }, caption);

  return {
    producer: {
      node: 'producer',
      title: B('The producer, inside', 'El productor por dentro'),
      steps: [
        producer({ rows: [row('', '', 'gl-hot'), row(''), row('', '')], intake: true },
          B('send() returns as soon as the record is in the buffer. The producer serializes the key and the value, the partitioner picks the partition, and the record joins the open batch of that partition: the producer keeps a buffer of unsent records for each partition.', 'send() vuelve apenas el mensaje queda en el buffer. El productor serializa la clave y el valor, el partitioner elige la partición y el mensaje se suma al batch abierto de esa partición: el productor guarda un buffer de mensajes sin enviar por cada partición.')),
        producer({ rows: [{ cells: full('gl-hot'), status: [['batch.size', 'batch.size'], 'gl-t-ok'] }, { cells: ['', ''], status: [['linger.ms', 'linger.ms'], 'gl-t-warn'] }, row('', '')], out: true },
          B('A batch leaves when it reaches batch.size, 16384 bytes by default, or once linger.ms has passed, 5 ms by default. A background I/O thread turns the ready batches into requests to the brokers: each batch goes to the leader of its partition. Two metrics tell the wait from the trip: record-queue-time-avg is how long a batch waits here before it leaves, and request-latency-avg, how long the broker takes to answer.', 'Un batch sale cuando llega a batch.size, 16384 bytes por defecto, o cuando pasó linger.ms, 5 ms por defecto. Un hilo de E/S en segundo plano convierte los batches listos en pedidos a los brokers: cada batch va al líder de su partición. Dos métricas separan la espera del viaje: record-queue-time-avg es cuánto espera un batch acá antes de salir, y request-latency-avg, cuánto tarda el broker en contestar.')),
        producer({ rows: [{ batch: ['batch 7, producer 9', 'batch 7, productor 9'] }, row('', ''), row('', '', '')], out: true, seq: true },
          B('With idempotence, on by default, the broker gives the producer an ID and the producer numbers its batches for each partition: here producer 9, batch 7 of P0. Up to 5 requests can wait for an answer on each connection, max.in.flight.requests.per.connection, and the order holds.', 'Con idempotencia, activada por defecto, el broker le da un ID al productor y el productor numera sus batches por partición: acá productor 9, batch 7 de P0. Hasta 5 pedidos pueden esperar respuesta en cada conexión, max.in.flight.requests.per.connection, y el orden se mantiene.')),
        producer({ rows: [{ batch: ['batch 7, producer 9', 'batch 7, productor 9'] }, row('', ''), row('', '', '')], retry: true, leader: ['batch 7 seen: OK', 'batch 7 ya visto: OK'] },
          B('The answer is lost. The producer sends batch 7 again with the same producer ID; the leader has already appended it, so it answers success and appends nothing. Retries go on until delivery.timeout.ms, 2 minutes by default.', 'Se pierde la respuesta. El productor manda de nuevo el batch 7 con el mismo producer ID; el líder ya lo agregó, así que responde éxito y no agrega nada. Los reintentos siguen hasta delivery.timeout.ms, 2 minutos por defecto.')),
        producer({ rows: [{ cells: full('gl-warn'), status: [['full', 'lleno'], 'gl-t-warn'] }, { cells: full('gl-warn'), status: [['full', 'lleno'], 'gl-t-warn'] }, { cells: full('gl-warn'), status: [['full', 'lleno'], 'gl-t-warn'] }], blocked: true },
          B('If records arrive faster than batches leave, the buffer fills up: buffer.memory, 32 MiB by default. Then send() blocks for up to max.block.ms, one minute by default, and after that it fails.', 'Si los mensajes llegan más rápido de lo que salen los batches, el buffer se llena: buffer.memory, 32 MiB por defecto. Entonces send() se bloquea hasta max.block.ms, un minuto por defecto, y después falla.')),
      ],
    },
    disk: {
      node: 'orders',
      lane: 0,
      title: B('A partition on disk', 'Una partición en disco'),
      steps: [
        disk({ segs: [{ x: 12, from: 0, state: 'closed', cells: done('0', '1') }, { x: 100, from: 2, state: 'active', cells: [...done('2', '3'), next('4')] }], next: 184, notes: [['Reading deletes nothing: the cleanup policy does.', 'Leer no borra nada: borra la política de limpieza.']] },
          B('On disk, P0 is a series of segment files, each with an index that maps offsets to positions in the file. New records always go into the last one, the active segment: here a closed segment holds offsets 0 and 1, and the active one starts at 2.', 'En disco, P0 es una serie de archivos de segment, cada uno con un índice que lleva de offsets a posiciones en el archivo. Los mensajes nuevos van siempre al último, el active segment: acá un segment cerrado guarda los offsets 0 y 1, y el activo empieza en 2.')),
        disk({ segs: [{ x: 12, from: 0, state: 'gone', cells: done('0', '1') }, { x: 100, from: 2, state: 'active', cells: [...done('2', '3'), next('4')] }], next: 184, notes: [['Older than retention.ms: deleted whole.', 'Más viejo que retention.ms: se borra entero.', 'gl-t-warn'], ['The broker checks every five minutes.', 'El broker revisa cada cinco minutos.']] },
          B('Every five minutes the broker looks for segments to delete. With cleanup.policy=delete, the default, a segment whose newest record is older than retention.ms, 7 days by default, goes whole, whether anyone read it or not. The active one stays while new records keep coming in.', 'Cada cinco minutos el broker busca segments para borrar. Con cleanup.policy=delete, el valor por defecto, un segment cuyo mensaje más nuevo pasó retention.ms, 7 días por defecto, se va entero, lo haya leído alguien o no. El activo se queda mientras le sigan llegando mensajes.')),
        disk({ segs: [{ x: 100, from: 2, state: 'active', cells: [...done('2', '3'), next('4')] }], next: 184, start: true, notes: [], group: true },
          B('The log start offset of P0 is now 2, and offsets 2 and 3 keep their numbers. Billing had committed offset 1, which no longer exists: auto.offset.reset sends it to offset 2 with earliest, or to the end, offset 4, with latest, the default.', 'El log start offset de P0 ahora es 2, y los offsets 2 y 3 mantienen sus números. Billing había confirmado el offset 1, que ya no existe: auto.offset.reset lo manda al offset 2 con earliest, o al final, el offset 4, con latest, el valor por defecto.')),
        disk({ segs: [{ x: 100, from: 2, state: 'closed', cells: done('2', '3') }, { x: 180, from: 4, state: 'active', cells: [next('4')] }], next: 208, notes: [['The active segment closes at segment.bytes or after segment.ms.', 'El active segment se cierra en segment.bytes o después de segment.ms.']] },
          B('The active segment closes when it reaches segment.bytes, 1 GiB by default, or after segment.ms, 7 days by default, and a new one opens at the next offset, 4. From then on, offsets 2 and 3 have no newer records beside them: when 3 expires, both go.', 'El active segment se cierra cuando llega a segment.bytes, 1 GiB por defecto, o después de segment.ms, 7 días por defecto, y se abre uno nuevo en el próximo offset, 4. Desde ahí, los offsets 2 y 3 ya no tienen al lado mensajes más nuevos: cuando vence el 3, se van los dos.')),
      ],
    },
    compaction: {
      node: 'orders',
      lane: 0,
      title: B('Compaction, inside', 'La compaction por dentro'),
      steps: [
        cleaner({ part: ['head: dirty, written since the last cleaning', 'cabeza: sucia, escrita desde la última limpieza'], recs: ['', '', '', 'gl-warn'], notes: [['B=null is a tombstone: a key with a null value.', 'B=null es un tombstone: una clave con valor nulo.']] },
          B('In a compacted topic, the records written since the last cleaning are the dirty part of the log, the head; what was already cleaned is the clean part, the tail. Compaction never happens on write, and never in the active segment.', 'En un tópico compactado, los mensajes escritos desde la última limpieza son la parte sucia del log, la cabeza; lo que ya se limpió es la parte limpia, la cola. La compaction nunca ocurre al escribir, ni en el active segment.')),
        cleaner({ part: ['head: dirty, written since the last cleaning', 'cabeza: sucia, escrita desde la última limpieza'], recs: ['', '', 'gl-hot', 'gl-hot'], map: true, notes: [['min.cleanable.dirty.ratio, 0.5 by default', 'min.cleanable.dirty.ratio, 0.5 por defecto']] },
          B('A cleaner thread picks the log with the largest share of dirty data, once that share passes min.cleanable.dirty.ratio, 0.5 by default. It reads the head and builds a summary with the last offset of each key: A at 2, B at 3.', 'Un hilo del cleaner elige el log con la mayor proporción de datos sucios, una vez que esa proporción pasa min.cleanable.dirty.ratio, 0,5 por defecto. Lee la cabeza y arma un resumen con el último offset de cada clave: A en 2, B en 3.')),
        cleaner({ part: ['tail: clean, the offsets are kept', 'cola: limpia, los offsets se mantienen'], recs: ['gl-gone', 'gl-gone', '', 'gl-warn'], notes: [['A=10 and B=20 go: their key comes again later.', 'A=10 y B=20 se van: su clave vuelve a aparecer después.'], ['While it copies, it needs one extra segment of disk.', 'Mientras copia, necesita un segment de disco extra.']] },
          B('It copies the log from the start, without the records whose key appears again later: A=10 and B=20 go. Each clean segment takes the place of the old one, so the cleaning needs only one extra segment of disk. A=30 and B=null keep offsets 2 and 3.', 'Copia el log desde el principio, sin los mensajes cuya clave aparece de nuevo más adelante: A=10 y B=20 se van. Cada segment limpio ocupa el lugar del viejo, así que la limpieza necesita un solo segment de disco extra. A=30 y B=null mantienen los offsets 2 y 3.')),
        cleaner({ part: ['tail: clean, the offsets are kept', 'cola: limpia, los offsets se mantienen'], recs: ['gl-gone', 'gl-gone', 'gl-hot', 'gl-warn'], table: true, notes: [['The tombstone stays delete.retention.ms, 1 day.', 'El tombstone queda delete.retention.ms, 1 día.', 'gl-t-warn']] },
          B('The tombstone deleted B: whoever rebuilds the table from the topic gets A=30 and no B. It stays for delete.retention.ms, one day by default, so a reader that rebuilds its state from offset 0 sees the delete; a later cleaning removes it too.', 'El tombstone borró B: quien reconstruye la tabla desde el tópico obtiene A=30 y nada de B. Queda durante delete.retention.ms, un día por defecto, para que quien reconstruye su estado desde el offset 0 vea el borrado; una limpieza posterior lo saca también.')),
      ],
    },
    replicas: {
      node: 'followers',
      title: B('Replication, inside', 'La replicación por dentro'),
      steps: [
        replicas(lead(R('leader', 3), R('follower', 3), R('follower', 3)), 3, [],
          B('P0 has three copies: the leader on kafka1 takes every write, and the followers on kafka2 and kafka3 keep a copy of its log. All three are in the ISR, and readers see up to the high watermark: offsets 0 to 2.', 'P0 tiene tres copias: el líder en kafka1 recibe cada escritura, y los followers en kafka2 y kafka3 guardan una copia de su log. Las tres están en el ISR, y quien lee ve hasta el high watermark: los offsets 0 a 2.')),
        replicas(lead(R('leader', 4), R('follower', 3), R('follower', 3)), 3, [],
          B('The leader appends the record at offset 3. Only the leader has it, so it stays above the high watermark and no reader sees it yet.', 'El líder agrega el mensaje en el offset 3. Solo lo tiene el líder, así que queda arriba del high watermark y nadie lo ve todavía.')),
        replicas(lead(R('leader', 4), R('follower', 4), R('follower', 4)), 3, ['kafka1>kafka2', 'kafka1>kafka3'],
          B('Each follower fetches from the leader what comes after its last offset, just as a consumer would, and appends offset 3 to its own log.', 'Cada follower le pide al líder lo que viene después de su último offset, igual que lo haría un consumidor, y agrega el offset 3 a su propio log.')),
        replicas(lead(R('leader', 4), R('follower', 4), R('follower', 4)), 4, [],
          B('Once every replica in the ISR has offset 3, the record is committed: the high watermark moves past it, readers see it, and a producer with acks=all gets its answer.', 'Cuando todas las réplicas del ISR tienen el offset 3, el mensaje está confirmado: el high watermark pasa después de él, quien lee lo ve, y un productor con acks=all recibe su respuesta.')),
        replicas(lead(R('down', 4, false), R('leader', 4), R('follower', 4)), 4, ['kafka2>kafka3'],
          B('The broker of the leader fails. The controllers make kafka2 the new leader: it is in the ISR, so it has every committed record. kafka3 now fetches from kafka2, and the ISR shrinks to two. With unclean.leader.election.enable false, its default, only a replica in the ISR can be chosen.', 'Cae el broker del líder. Los controladores hacen líder a kafka2: está en el ISR, así que tiene todos los mensajes confirmados. kafka3 ahora le pide a kafka2, y el ISR baja a dos. Con unclean.leader.election.enable en false, su valor por defecto, solo se puede elegir una réplica del ISR.')),
        replicas(lead(R('follower', 4), R('leader', 4), R('follower', 4)), 4, ['kafka2>kafka1', 'kafka2>kafka3'],
          B('kafka1 comes back as a follower: it copies from the new leader what it missed and, once it has caught up, rejoins the ISR.', 'kafka1 vuelve como follower: copia del líder nuevo lo que se perdió y, cuando se pone al día, vuelve al ISR.')),
        replicas(lead(R('follower', 5), R('leader', 5), R('behind', 4, false)), 5, ['kafka2>kafka1'],
          B('A follower that stays behind longer than replica.lag.time.max.ms, 30 seconds by default, leaves the ISR: here kafka3. Writes and the high watermark go on with the rest; with acks=all, min.insync.replicas says how many replicas the ISR needs for a write to be accepted.', 'Un follower que queda atrás más de replica.lag.time.max.ms, 30 segundos por defecto, sale del ISR: acá, kafka3. Las escrituras y el high watermark siguen con el resto; con acks=all, min.insync.replicas dice cuántas réplicas necesita el ISR para que se acepte una escritura.')),
      ],
    },
    kraft: {
      node: 'controllers',
      title: B('The KRaft controllers, inside', 'Los controladores KRaft por dentro'),
      steps: [
        kraft({ ctrl: [[['active', 'activo'], 'gl-key', ['', '', '', 'gl-hot']], [['standby', 'en espera'], '', ['', '', '', 'gl-hot']], [['standby', 'en espera'], '', ['', '', '', 'gl-next']]], note: [['a change counts once 2 of the 3 have it', 'un cambio vale cuando lo tienen 2 de los 3']] },
          B('Three controllers form the metadata quorum: one is the active controller and makes the changes, the other two are hot standbys. They agree by majority, so with three controllers one can fail. What they keep is a log, __cluster_metadata: topics, partitions, configurations, ACLs and quotas. The offsets of the groups are not there, they are in __consumer_offsets, and the metrics are read by JMX.', 'Tres controladores forman el quorum de metadatos: uno es el controlador activo y hace los cambios, los otros dos esperan listos para reemplazarlo. Se ponen de acuerdo por mayoría, así que con tres controladores uno puede fallar. Lo que guardan es un log, __cluster_metadata: tópicos, particiones, configuraciones, ACLs y cuotas. Los offsets de los grupos no están ahí, están en __consumer_offsets, y las métricas se leen por JMX.')),
        kraft({ ctrl: [[['active', 'activo'], 'gl-key', ['', '', '', '']], [['standby', 'en espera'], '', ['', '', '', '']], [['standby', 'en espera'], '', ['', '', '', '']]], brokers: [[['metadata copy', 'copia de metadatos'], ''], [['metadata copy', 'copia de metadatos'], ''], [['metadata copy', 'copia de metadatos'], '']], arrows: [down(0), down(1), down(2)], note: [['a client asks any broker for the metadata', 'un cliente le pide los metadatos a cualquier broker']] },
          B('Every broker keeps a copy of the metadata: topics, partitions, and the leader and ISR of each partition. A client asks any broker for it, and then talks to each leader directly.', 'Cada broker guarda una copia de los metadatos: tópicos, particiones, y el líder y el ISR de cada partición. Un cliente se los pide a cualquier broker, y después habla directo con cada líder.')),
        kraft({ ctrl: [[['active', 'activo'], 'gl-key', ['', '', '', '']], [['standby', 'en espera'], '', ['', '', '', '']], [['standby', 'en espera'], '', ['', '', '', '']]], brokers: [[['stopped', 'detenido'], 'gl-gone'], [['heartbeat every 2 s', 'heartbeat cada 2 s'], ''], [['heartbeat every 2 s', 'heartbeat cada 2 s'], '']], arrows: [[214, 118, 96, 80], [358, 118, 104, 80]], labels: [[76, 104, '×', 'gl-x', 'middle']], note: [['no heartbeat within broker.session.timeout.ms, 9 s: kafka1 is offline', 'sin heartbeat dentro de broker.session.timeout.ms, 9 s: kafka1 queda fuera de línea'], 'gl-t-warn'] },
          B('Each broker sends a heartbeat to the active controller, every 2 seconds by default. If none arrives within broker.session.timeout.ms, 9 seconds by default, the controller considers the broker offline.', 'Cada broker le manda un heartbeat al controlador activo, cada 2 segundos por defecto. Si no llega ninguno dentro de broker.session.timeout.ms, 9 segundos por defecto, el controlador considera que el broker está fuera de línea.')),
        kraft({ ctrl: [[['active', 'activo'], 'gl-key', ['', '', '', 'gl-hot']], [['standby', 'en espera'], '', ['', '', '', 'gl-hot']], [['standby', 'en espera'], '', ['', '', '', 'gl-hot']]], brokers: [[['stopped', 'detenido'], 'gl-gone'], [['leader of P0', 'líder de P0'], 'gl-hot'], [['follower of P0', 'follower de P0'], '']], arrows: [down(1), down(2)], note: [['P0: leader kafka2, ISR kafka2 and kafka3', 'P0: líder kafka2, ISR kafka2 y kafka3']] },
          B('The active controller chooses a new leader from the ISR for each partition that broker led, and records the change in the metadata. The brokers get it from there, and the clients learn it when they refresh their metadata.', 'El controlador activo elige un líder nuevo dentro del ISR para cada partición que lideraba ese broker, y anota el cambio en los metadatos. Los brokers lo reciben de ahí, y los clientes se enteran cuando actualizan sus metadatos.')),
        kraft({ ctrl: [[['stopped', 'detenido'], 'gl-gone', ['', '', '', '']], [['active', 'activo'], 'gl-key', ['', '', '', '']], [['standby', 'en espera'], '', ['', '', '', '']]], brokers: [[['metadata copy', 'copia de metadatos'], ''], [['metadata copy', 'copia de metadatos'], ''], [['metadata copy', 'copia de metadatos'], '']], note: [['2 of 3 are still a majority', '2 de 3 siguen siendo mayoría']] },
          B('If the active controller fails, the other two are still a majority: one of them becomes the active controller and the cluster goes on. With 3 controllers the cluster tolerates one failure; to tolerate N, it needs 2N + 1.', 'Si falla el controlador activo, los otros dos siguen siendo mayoría: uno de ellos pasa a ser el controlador activo y el clúster sigue. Con 3 controladores el clúster tolera una falla; para tolerar N, necesita 2N + 1.')),
      ],
    },
    group: {
      node: 'groupcoord',
      title: B('The group coordinator, inside', 'El group coordinator por dentro'),
      steps: [
        group({ members: [[null, '', 'P0 P1'], [null, '', 'P2'], [['joins', 'se une'], 'gl-next', '']], arrows: [[0, 'up'], [1, 'up'], [2, 'up', 'gl-dash']], offsets: 'kitchen P0 → 40' },
          B('One broker is the group coordinator of the kitchen group. Its members are consumers, and a third one starts with the same group.id and joins: the group changed, so the coordinator starts a rebalance, and every member joins again with its subscription.', 'Un broker es el coordinador del grupo kitchen. Sus miembros son consumidores, y un tercero arranca con el mismo group.id y se une: el grupo cambió, así que el coordinador empieza un rebalance, y cada miembro se vuelve a unir con su suscripción.')),
        group({ plan: true, members: [[['the group leader', 'el líder del grupo'], 'gl-hot', 'P0'], [null, '', 'P1'], [null, '', 'P2']], offsets: 'kitchen P0 → 40' },
          B('In the classic protocol, the default, the one that decides is a member. The coordinator picks a group leader, usually the first one that joined, and gives it the subscriptions of all. The leader runs the assignor of partition.assignment.strategy and sends back the plan, and the coordinator hands each member its partitions: now one each.', 'En el protocolo clásico, el que viene por defecto, el que decide es un miembro. El coordinador elige un líder del grupo, en general el primero que entró, y le pasa las suscripciones de todos. El líder corre el asignador de partition.assignment.strategy y devuelve el reparto, y el coordinador le entrega a cada miembro sus particiones: ahora una cada uno.')),
        group({ members: [[null, '', 'P0 P1'], [['no heartbeat', 'sin heartbeat'], 'gl-gone', ''], [null, '', 'P2']], arrows: [[0, 'up', 'gl-dash'], [2, 'up', 'gl-dash']], labels: [[124, 84, ['heartbeat, 3 s', 'heartbeat, 3 s'], 'gl-s', 'end'], [220, 90, '×', 'gl-x', 'middle'], [228, 76, '45 s', 'gl-s gl-t-warn']], offsets: 'kitchen P0 → 40' },
          B('Each member sends a heartbeat every 3 seconds, heartbeat.interval.ms. With no heartbeat for 45 seconds, session.timeout.ms, the coordinator removes member 2 and rebalances: its partition goes to another member, which starts at the committed offset.', 'Cada miembro manda un heartbeat cada 3 segundos, heartbeat.interval.ms. Sin heartbeats durante 45 segundos, session.timeout.ms, el coordinador saca al miembro 2 y rebalancea: su partición pasa a otro miembro, que arranca en el committed offset.')),
        group({ members: [[null, '', 'P0'], [null, '', 'P1'], [null, '', 'P2']], arrows: [[0, 'up']], labels: [[124, 84, ['commit P0: 43', 'commit P0: 43'], 'gl-s gl-m', 'end']], offsets: 'kitchen P0 → 43' },
          B('A commit goes to the coordinator, which appends it to __consumer_offsets: 50 partitions by default, compacted, so the latest committed offset of each group and partition stays. The member resumes there after a restart or a rebalance.', 'Un commit va al coordinador, que lo agrega a __consumer_offsets: 50 particiones por defecto, compactado, así que queda el último committed offset de cada grupo y partición. El miembro retoma ahí después de reiniciar o de un rebalance.')),
        group({ protocol: true, members: [[null, '', 'P0'], [null, '', 'P1'], [null, '', 'P2']], arrows: [[0, 'down'], [1, 'down'], [2, 'down']], offsets: 'kitchen P0 → 43' },
          B('With group.protocol=consumer, the newer protocol, there is no group leader: the coordinator itself computes the assignment, and the broker sets the heartbeat interval and the session timeout. A rebalance no longer stops the whole group at once.', 'Con group.protocol=consumer, el protocolo más nuevo, no hay líder del grupo: el coordinador mismo calcula la asignación, y el broker fija el intervalo de heartbeat y el timeout de sesión. Un rebalance ya no frena a todo el grupo a la vez.')),
      ],
    },
    listener: {
      node: 'listener',
      title: B('The Spring listener, inside', 'El listener de Spring por dentro'),
      steps: [
        listener({ cells: ['', '', '', '', '', ''], committed: 'P0 → 40', notes: [['concurrency=3 starts three containers: three members of the group', 'concurrency=3 arranca tres contenedores: tres miembros del grupo']] },
          B('The listener container runs the consumer loop on one thread: poll() returns up to max.poll.records, 500 by default, from the partitions that the member owns. With concurrency=3, Spring starts three containers, three members of the group.', 'El contenedor del listener corre el bucle del consumidor en un hilo: poll() devuelve hasta max.poll.records, 500 por defecto, de las particiones que tiene el miembro. Con concurrency=3, Spring arranca tres contenedores, tres miembros del grupo.')),
        listener({ cells: ['gl-hot', 'gl-hot', 'gl-dark', '', '', ''], committed: 'P0 → 42', commit: true, notes: [['AckMode.RECORD: commit 42 as soon as 41 returns', 'AckMode.RECORD: commit 42 apenas vuelve el 41'], ['AckMode.BATCH, the default: commit 46 after the whole poll', 'AckMode.BATCH, por defecto: commit 46 después de todo el poll']] },
          B('The container calls the listener once per record, in order. With AckMode.BATCH, the default, it commits once every record of the poll is processed; with AckMode.RECORD, after each record. Spring turns enable.auto.commit off.', 'El contenedor llama al listener una vez por mensaje, en orden. Con AckMode.BATCH, el que viene por defecto, hace commit cuando procesó todos los mensajes del poll; con AckMode.RECORD, después de cada mensaje. Spring apaga enable.auto.commit.')),
        listener({ cells: ['gl-hot', 'gl-hot', 'gl-warn', '', '', ''], method: ['throws', 'lanza una excepción'], methodCls: 'gl-warn', seek: true, committed: 'P0 → 42', commit: true, notes: [['10 attempts by default, with no pause', '10 intentos por defecto, sin pausa', 'gl-t-warn'], ['then the record is logged and skipped, or a recoverer takes it', 'después el mensaje se registra y se saltea, o lo toma un recoverer']] },
          B('The listener throws on offset 42. The DefaultErrorHandler commits the records before it and seeks back, so the next poll() returns 42 again: 10 attempts by default, with no pause. Then it logs the record and goes on, unless a recoverer, such as the DeadLetterPublishingRecoverer, takes it.', 'El listener lanza una excepción en el offset 42. El DefaultErrorHandler hace commit de los mensajes anteriores y vuelve atrás con seek, así que el próximo poll() devuelve otra vez el 42: 10 intentos por defecto, sin pausa. Después registra el mensaje y sigue, salvo que lo tome un recoverer, como el DeadLetterPublishingRecoverer.')),
        listener({ cells: ['gl-hot', 'gl-dark', '', '', '', ''], method: ['still running', 'sigue corriendo'], methodCls: 'gl-warn', committed: 'P0 → 41', notes: [['heartbeats keep coming from another thread', 'los heartbeats siguen llegando desde otro hilo', 'gl-t-ok'], ['5 minutes without poll(): the member leaves the group', '5 minutos sin poll(): el miembro deja el grupo', 'gl-t-warn']] },
          B('Between two calls to poll(), at most max.poll.interval.ms may pass, 5 minutes by default. Heartbeats come from a background thread, so a slow listener looks alive; past that limit, though, the member leaves the group and its partitions go to others.', 'Entre dos llamadas a poll() pueden pasar como mucho max.poll.interval.ms, 5 minutos por defecto. Los heartbeats salen de un hilo en segundo plano, así que un listener lento parece vivo; pero pasado ese límite, el miembro deja el grupo y sus particiones pasan a otros.')),
      ],
    },
    transactions: {
      node: 'txcoord',
      title: B('The transaction coordinator, inside', 'El transaction coordinator por dentro'),
      steps: [
        txn({ log: [], old: true, out0: done('a', 'b'), out1: done('c'), offsets: done('41') },
          B('initTransactions finds the coordinator of the transactional.id, orders-eos, and gets a producer ID with a new epoch: 7 and 5 here. An older instance that still uses epoch 4 is fenced, and a transaction it left unfinished is rolled forward or rolled back first.', 'initTransactions encuentra al coordinador del transactional.id, orders-eos, y obtiene un producer ID con un epoch nuevo: 7 y 5 acá. Una instancia anterior que todavía usa el epoch 4 queda excluida, y una transacción que dejó sin terminar se completa o se deshace primero.')),
        txn({ log: ['+ out-0, out-1'], out0: [...done('a', 'b'), wait('x')], out1: [...done('c'), wait('y')], offsets: done('41'), arrows: [[76, 52, 73, 154], [100, 52, 192, 154]] },
          B('The first write to each partition adds it to the transaction, and the coordinator records it in __transaction_state. The records x and y are already in the partition logs, but read_committed readers do not see them yet.', 'La primera escritura en cada partición la suma a la transacción, y el coordinador la anota en __transaction_state. Los mensajes x e y ya están en los logs de las particiones, pero quien lee con read_committed todavía no los ve.')),
        txn({ log: ['+ out-0, out-1', '+ __consumer_offsets'], out0: [...done('a', 'b'), wait('x')], out1: [...done('c'), wait('y')], offsets: [...done('41'), wait('43')], arrows: [[120, 52, 336, 154, 'gl-dash']] },
          B('sendOffsetsToTransaction puts the input offsets in the same transaction: the coordinator adds the partition of __consumer_offsets that keeps the group, and offset 43 waits there with the outputs.', 'sendOffsetsToTransaction pone los offsets de entrada en la misma transacción: el coordinador suma la partición de __consumer_offsets que guarda al grupo, y el offset 43 espera ahí junto con las salidas.')),
        txn({ log: ['1 PREPARE_COMMIT', '3 COMMITTED'], out0: [...done('a', 'b'), ok('x'), mark('C')], out1: [...done('c'), ok('y'), mark('C')], offsets: [...done('41'), ok('43'), mark('C')], arrows: toMarks('') },
          B('The commit, in three steps: 1, the coordinator writes PREPARE_COMMIT to the transaction log; 2, a COMMIT marker in each partition makes outputs and offsets visible together; 3, it writes COMMITTED. The transaction log is replicated, so it keeps a record of every transaction.', 'El commit, en tres pasos: 1, el coordinador escribe PREPARE_COMMIT en el log de transacciones; 2, un marcador COMMIT en cada partición hace visibles juntas las salidas y los offsets; 3, escribe COMMITTED. El log de transacciones está replicado, así que guarda un registro de cada transacción.')),
        txn({ log: ['1 PREPARE_ABORT', '3 ABORTED'], out0: [...done('a', 'b'), gone('x'), mark('A')], out1: [...done('c'), gone('y'), mark('A')], offsets: [...done('41'), gone('43'), mark('A')], arrows: toMarks('gl-warn') },
          B('An abort follows the same three steps with PREPARE_ABORT, ABORT markers and ABORTED: read_committed readers skip x and y, and offset 43 does not count. The coordinator aborts by itself a transaction left open longer than transaction.timeout.ms, one minute by default.', 'Un abort sigue los mismos tres pasos con PREPARE_ABORT, marcadores ABORT y ABORTED: quien lee con read_committed saltea x e y, y el offset 43 no cuenta. El coordinador aborta por su cuenta una transacción abierta más de transaction.timeout.ms, un minuto por defecto.')),
      ],
    },
    connect: {
      node: 'connect',
      title: B('Kafka Connect, inside', 'Kafka Connect por dentro'),
      steps: [
        connect({ on: 'connector', notes: [['connector.class=FileStreamSource', 'connector.class=FileStreamSource', 'gl-m'], ['file=/data/input.txt   topic=lab21', 'file=/data/input.txt   topic=lab21', 'gl-m']] },
          B('The Connect worker is a process. When it starts, it reads the configuration of a connector: which plugin to use, which file to read and which topic to write to. The connector is that configuration, running in the Connect worker. It is not a process of its own.', 'El Connect worker es un proceso. Cuando arranca, lee la configuración de un connector: qué plugin usar, qué archivo leer y en qué tópico escribir. El connector es esa configuración, corriendo en el Connect worker. No es un proceso aparte.')),
        connect({ on: 'task', task: true, notes: [['one file: one task, whatever tasks.max says', 'un archivo: una tarea, diga lo que diga tasks.max']] },
          B('The connector decides how to split the work, and creates the tasks. It moves no data. A single file cannot be split, so it creates one task; tasks.max is only a ceiling.', 'El connector decide cómo repartir el trabajo, y crea las tareas. No mueve datos. Un solo archivo no se puede repartir, así que crea una tarea; tasks.max es solo un techo.')),
        connect({ on: 'path', task: true, notes: [['read, transform, convert, write', 'leer, transformar, convertir, escribir']] },
          B('The path of one line. The task reads it from the file. The single message transforms, if the connector names some, change it. The converter turns it into bytes, and a producer inside the Connect worker writes it to the topic.', 'El camino de una línea. La tarea la lee del archivo. Los single message transforms, si el connector nombra alguno, la cambian. El converter la pasa a bytes, y un productor adentro del Connect worker la escribe en el tópico.')),
        connect({ task: true, memory: true },
          B('The source offset says how far the file was read. In standalone mode it is kept in a local file; in distributed mode, in a topic of Kafka. It is what lets the task go on after a restart, and it is not the offset of the record in lab21.', 'El source offset dice hasta dónde se leyó el archivo. En modo standalone se guarda en un archivo local; en modo distribuido, en un tópico de Kafka. Es lo que le permite a la tarea seguir después de un reinicio, y no es el offset del mensaje en lab21.')),
        connect({ task: true, state: 'FAILED', notes: [['the connector says RUNNING, and nothing arrives', 'el connector dice RUNNING, y no llega nada', 'gl-t-warn']] },
          B('A task fails on its own. The connector still says RUNNING, because the Connect worker runs it, and no record reaches the topic. That is why you look at both states, and at the data.', 'Una tarea falla por su cuenta. El connector sigue diciendo RUNNING, porque el Connect worker lo está corriendo, y no llega ningún mensaje al tópico. Por eso se miran los dos estados, y los datos.')),
        connect({ two: true },
          B('In distributed mode there are several Connect workers. Connect worker 1 goes down: the connector still exists, because its configuration is in Kafka, and Connect worker 2 runs it and its task from the last source offset that was saved.', 'En modo distribuido hay varios Connect workers. Se cae el Connect worker 1: el connector sigue existiendo, porque su configuración está en Kafka, y el Connect worker 2 lo corre, con su tarea, desde el último source offset guardado.')),
      ],
    },
    streams: {
      node: 'processor',
      title: B('Kafka Streams, inside', 'Kafka Streams por dentro'),
      steps: [
        streams({ tasks: [[0, 0], [1, 1], [3, 2]], note: ['application.id: their group and the prefix of their internal topics', 'application.id: su grupo y el prefijo de sus tópicos internos'] },
          B('The topology runs as tasks: Kafka Streams creates them from the partitions of the input, one per partition here, and a task always keeps the same partitions. The instances of the application, which share its application.id, split the tasks.', 'La topología corre como tareas: Kafka Streams las crea a partir de las particiones de la entrada, una por partición acá, y una tarea conserva siempre las mismas particiones. Las instancias de la aplicación, que comparten su application.id, se reparten las tareas.')),
        streams({ tasks: [[0, 0, 'store'], [1, 1, 'store'], [3, 2, 'store']], note: ['every change of a store also goes to its changelog, compacted', 'cada cambio de un store va también a su changelog, compactado'] },
          B('Each task has its own local state store: here, its share of order-counts. Every change of a store also goes to a changelog topic, which is compacted, so the store can be rebuilt on another instance.', 'Cada tarea tiene su propio state store local: acá, su parte de order-counts. Cada cambio de un store va también a un tópico changelog, que está compactado, así que el store se puede reconstruir en otra instancia.')),
        streams({ gone: 2, tasks: [[0, 0, 'store'], [1, 1, 'store'], [2, 2, 'restore'], [3, 2, 'gone']], note: ['the store of P2 is rebuilt from its changelog before the task goes on', 'el store de P2 se reconstruye desde su changelog antes de que la tarea siga'] },
          B('Instance 2 fails, and its task moves to instance 1. Before the task processes anything there, Kafka Streams restores its store by replaying the changelog of P2.', 'Falla la instancia 2, y su tarea pasa a la instancia 1. Antes de que la tarea procese nada ahí, Kafka Streams restaura su store reproduciendo el changelog de P2.')),
        streams({ tasks: [[0, 0, 'store'], [1, 1, 'store'], [3, 2, 'store'], [4, 0, 'standby']], note: ['num.standby.replicas, 0 by default', 'num.standby.replicas, 0 por defecto'] },
          B('To shorten that restore, num.standby.replicas, 0 by default, keeps standby replicas: fully replicated copies of a store on other instances. When a task moves, Kafka Streams assigns it to an instance that already has such a copy.', 'Para acortar esa restauración, num.standby.replicas, 0 por defecto, mantiene réplicas standby: copias completas de un store en otras instancias. Cuando una tarea se mueve, Kafka Streams la asigna a una instancia que ya tiene esa copia.')),
      ],
    },
  };
})();

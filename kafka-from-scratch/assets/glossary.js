/* The course glossary: one entry per concept, in English and Rioplatense Spanish. The lessons open
   it with G (assets/app.js) and the big picture links every mention of a term in its texts to it
   (assets/big-picture.js): a summary when pointed at, a card when clicked.
   An entry: id; term, the name in each language; short, what it is in one or two sentences, the
   summary of the big picture; more, what follows from it; match, the words that name it in each
   language, its own name among them (a word with a capital letter matches only as written); skip,
   phrases that contain one of those words and mean something else; see, related terms; lessons,
   the lesson that teaches it, by slug; figure, a drawing for the concepts that need one.
   Figures are drawn with the helpers of assets/figures.js, shared with the magnifiers of the big
   picture. Their numbers come from the real partitioner: check.mjs compares them with murmur2.
   Defaults are those of Apache Kafka 4.4 and Spring for Apache Kafka, from their reference
   documentation. */
window.KAFKA_GLOSSARY = (() => {
  const { B, svg, box, label, line, arrow, under, over, fig } = window.KAFKA_FIGURES;

  /* The figures. Each one is drawn once per language: t(en, es) picks the text. */
  const F = {};
  // The partitioner, step by step, for the key of journey A and for a key whose hash is negative.
  F.murmur = fig((t) => {
    const rows = [
      [t('key', 'clave'), '', 'order-42', 'order-2', '', ''],
      [t('murmur2 of its bytes', 'murmur2 de sus bytes'), '', '501153024', '-1055499005', '', 'gl-warn'],
      [t('made positive', 'hecho positivo'), '& 0x7fffffff', '501153024', '1091984643', '', ''],
      [t('modulo 3', 'módulo 3'), '% 3', '0', '0', '', ''],
      [t('partition', 'partición'), '', 'P0', 'P0', 'gl-hot', 'gl-hot'],
    ];
    return svg(360, 162, rows.map(([name, sub, a, b, ca, cb], i) => {
      const y = 6 + i * 32;
      return `${sub ? label(8, y + 10, name) + label(8, y + 21, sub, 'gl-s gl-m') : label(8, y + 15, name)}${box(128, y, 100, 22, [[a, 'gl-m']], ca)}${box(240, y, 112, 22, [[b, 'gl-m']], cb)}${i < rows.length - 1 ? arrow(178, y + 22, 178, y + 32) + arrow(296, y + 22, 296, y + 32) : ''}`;
    }).join(''));
  }, B('The partitioner, step by step: murmur2 of the key\'s bytes, made positive, modulo the number of partitions. order-2 gives a negative hash; clearing its sign bit makes it positive.', 'El partitioner, paso a paso: murmur2 de los bytes de la clave, hecho positivo, módulo la cantidad de particiones. order-2 da un hash negativo; apagarle el bit de signo lo vuelve positivo.'));
  // The same two keys with three and with four partitions.
  F.modulo = fig((t) => {
    const row = (y, count, keys, w, gap) => label(8, y + 23, t(`${count} partitions`, `${count} particiones`)) + keys.map((k, p) => box(100 + p * (w + gap), y, w, 38, [[`P${p}`, 'gl-s'], [k, 'gl-m']], k ? 'gl-hot' : '')).join('');
    return svg(360, 134,
      label(8, 13, 'order-1: 1221710326 % 3 = 1, % 4 = 2', 'gl-s gl-m') +
      label(8, 27, 'order-2: 1091984643 % 3 = 0, % 4 = 3', 'gl-s gl-m') +
      row(38, 3, ['order-2', 'order-1', ''], 78, 6) +
      row(90, 4, ['', '', 'order-1', 'order-2'], 58, 5));
  }, B('The same hash, another remainder: with four partitions order-1 moves from P1 to P2 and order-2 from P0 to P3. The records already written stay where they were.', 'El mismo hash, otro resto: con cuatro particiones order-1 pasa de P1 a P2 y order-2 de P0 a P3. Los mensajes ya escritos se quedan donde estaban.'));
  // One partition: offsets, the record the followers do not have yet, and the three marks.
  F.log = fig((t) => {
    let s = over(10, 224, 22) + label(117, 15, t('readers see these', 'quien lee ve estos'), 'gl-s', 'middle') + label(250, 15, t('not yet', 'todavía no'), 'gl-s gl-t-warn', 'middle');
    for (let k = 0; k < 6; k++) s += box(10 + k * 44, 30, 40, 30, [[String(k), 'gl-m']], k === 5 ? 'gl-warn' : '');
    s += box(274, 30, 40, 30, [[t('next', 'próximo'), 'gl-s']], 'gl-next');
    s += line(10, 62, 10, 70, 'gl-mark') + line(228, 62, 228, 70, 'gl-mark') + line(294, 62, 294, 70, 'gl-mark');
    s += label(10, 82, 'log start offset 0', 'gl-s') + label(228, 82, 'high watermark 5', 'gl-s', 'middle') + label(294, 98, t('log end offset 6', 'log end offset 6'), 'gl-s', 'middle');
    return svg(360, 104, s);
  }, B('A partition grows only at its end. Offset 5 is on the leader but not yet on every in-sync replica, so it sits above the high watermark and readers do not see it yet.', 'Una partición crece solo por el final. El offset 5 está en el líder pero todavía no en todas las réplicas in-sync, así que queda arriba del high watermark y quien lee todavía no lo ve.'));
  // A group's bookmark and its lag.
  F.commit = fig((t) => {
    let s = label(219, 13, t('committed offset 5', 'committed offset 5'), 'gl-s gl-t-ok', 'middle') + arrow(219, 17, 219, 30, 'gl-ok');
    for (let k = 0; k < 8; k++) s += box(10 + k * 38, 32, 34, 30, [[String(k), 'gl-m']], k < 5 ? 'gl-dim' : '');
    s += box(314, 32, 34, 30, [[t('next', 'próx.'), 'gl-s']], 'gl-next');
    s += under(200, 314, 72) + label(257, 86, 'lag = 8 - 5 = 3', 'gl-s gl-m', 'middle') + label(350, 102, t('log end offset 8', 'log end offset 8'), 'gl-s', 'end');
    s += label(10, 86, t('already read', 'ya leídos'), 'gl-s');
    return svg(360, 108, s);
  }, B('The group read offsets 0 to 4 and committed 5: the next one to read. Its lag is the distance to the log end offset, in offsets.', 'El grupo leyó los offsets 0 a 4 y confirmó el 5: el próximo a leer. Su lag es la distancia hasta el log end offset, en offsets.'));
  // Segments of a partition, retention and the log start offset.
  F.seg = fig((t) => {
    let s = '';
    const seg = (x0, offs, name, cls, nameCls) => {
      let r = over(x0, x0 + offs.length * 36 - 4, 20) + label(x0 + (offs.length * 36 - 4) / 2, 13, name, 'gl-s' + (nameCls ? ' ' + nameCls : ''), 'middle');
      offs.forEach((o, i) => { r += box(x0 + i * 36, 28, 32, 30, [[String(o), 'gl-m']], cls); });
      return r;
    };
    s += seg(10, [0, 1, 2], t('deleted, whole', 'borrado entero'), 'gl-gone', 'gl-t-warn');
    s += seg(124, [3, 4, 5], t('closed', 'cerrado'), '', '');
    s += seg(238, [6, 7], t('active', 'activo'), 'gl-hot', 'gl-t-ok');
    s += box(310, 28, 32, 30, [[t('next', 'próx.'), 'gl-s']], 'gl-next');
    s += line(124, 60, 124, 68, 'gl-mark') + label(124, 80, 'log start offset 3', 'gl-s');
    s += arrow(340, 96, 16, 96, 'gl-plain') + label(10, 110, t('older', 'más viejo'), 'gl-s') + label(350, 110, t('newer', 'más nuevo'), 'gl-s', 'end');
    return svg(360, 114, s);
  }, B('A partition on disk is a series of segments, and new records go to the active one. Retention deletes a closed segment whole; the records that stay keep their offsets.', 'Una partición en disco es una serie de segments, y los mensajes nuevos van al activo. La retention borra un segment cerrado entero; los mensajes que quedan conservan sus offsets.'));
  // Compaction and a tombstone, before and after.
  F.comp = fig((t) => {
    const recs = [['A=10'], ['B=20'], ['A=30'], ['B=null'], ['C=7']];
    const row = (y, name, gone) => label(10, y - 4, name, 'gl-s gl-b') + recs.map(([v], k) => box(10 + k * 68, y, 62, 30, [[String(k), 'gl-s'], [v, 'gl-m']], gone.includes(k) ? 'gl-gone' : k === 3 ? 'gl-dark' : '')).join('');
    return svg(360, 146,
      row(16, t('written', 'escritos'), []) +
      row(64, t('after the cleaner', 'después del limpiador'), [0, 1]) +
      row(112, t('after delete.retention.ms', 'pasado delete.retention.ms'), [0, 1, 3]));
  }, B('The cleaner keeps the latest record of each key. B=null is a tombstone: it deletes key B, and it goes too after delete.retention.ms. Offsets never change; the gaps stay.', 'El limpiador conserva el último mensaje de cada clave. B=null es un tombstone: borra la clave B, y también se va pasado delete.retention.ms. Los offsets nunca cambian; los huecos quedan.'));
  // Batches waiting in the producer, one per partition.
  F.batch = fig((t) => {
    const rows = [[0, 6, t('full at batch.size: it leaves now', 'lleno según batch.size: sale ya'), true], [1, 2, t('waits up to linger.ms for more', 'espera hasta linger.ms por más'), false], [2, 1, t('waits too', 'también espera'), false]];
    return svg(360, 124, rows.map(([p, count, note, sent]) => {
      const y = 8 + p * 40;
      let r = label(8, y + 15, `P${p}`, 'gl-b') + box(28, y, 172, 22, [], 'gl-frame');
      for (let k = 0; k < count; k++) r += box(32 + k * 28, y + 3, 24, 16, [], 'gl-hot');
      return r + label(28, y + 33, note, 'gl-s' + (sent ? ' gl-t-ok' : '')) + (sent ? arrow(204, y + 11, 288, y + 11) : '');
    }).join('') + box(290, 8, 62, 102, [[t('leader', 'líder')], ['P0', 'gl-s']], 'gl-key'));
  }, B('The producer keeps one batch per partition. A batch leaves when it is full or when linger.ms has passed, and the leader of that partition appends it whole.', 'El productor arma un batch por partición. Un batch sale cuando está lleno o cuando pasó linger.ms, y el líder de esa partición lo agrega entero.'));
  // Three replicas of one partition and the high watermark.
  F.repl = fig((t) => {
    const cols = [[10, 'kafka1', t('leader', 'líder'), 5, 'gl-key'], [128, 'kafka2', t('follower', 'follower'), 5, ''], [246, 'kafka3', t('follower', 'follower'), 4, '']];
    let s = '';
    for (const [x, name, role, count, cls] of cols) {
      s += box(x, 6, 104, 32, [[name, 'gl-b'], [role, 'gl-s']], cls);
      for (let k = 0; k < 5; k++) s += box(x + 2 + k * 20, 46, 18, 22, [[k < count ? String(k) : '', 'gl-s gl-m']], k < count ? '' : 'gl-next');
      s += line(x + 81, 42, x + 81, 72, 'gl-mark');
    }
    s += under(10, 350, 84) + label(180, 98, 'ISR: kafka1, kafka2, kafka3', 'gl-s', 'middle');
    s += label(180, 116, t('high watermark 4: offset 4 is not on kafka3 yet', 'high watermark 4: el offset 4 todavía no está en kafka3'), 'gl-s gl-t-warn', 'middle');
    s += label(180, 130, t('readers see offsets 0 to 3', 'quien lee ve los offsets 0 a 3'), 'gl-s', 'middle');
    return svg(360, 136, s);
  }, B('Replication factor 3: the leader on kafka1 and two followers that copy its log. The high watermark stops where every in-sync replica has the records.', 'Replication factor 3: el líder en kafka1 y dos followers que copian su log. El high watermark se detiene donde todas las réplicas in-sync tienen los mensajes.'));
  // acks=all, as a sequence.
  F.acks = fig((t) => svg(360, 128,
    box(10, 4, 92, 24, [t('producer', 'productor')]) + box(134, 4, 92, 24, [t('leader', 'líder')], 'gl-key') + box(258, 4, 92, 24, [t('followers', 'followers')]) +
    line(56, 28, 56, 108, 'gl-life') + line(180, 28, 180, 108, 'gl-life') + line(304, 28, 304, 108, 'gl-life') +
    arrow(56, 48, 180, 48) + label(118, 43, t('1 send', '1 envío'), 'gl-s', 'middle') +
    arrow(304, 70, 180, 70) + label(242, 65, t('2 fetch', '2 copian'), 'gl-s', 'middle') +
    arrow(180, 94, 56, 94, 'gl-ok') + label(118, 89, t('3 answer: acks=all', '3 respuesta: acks=all'), 'gl-s', 'middle') +
    label(180, 122, t('with acks=1 the leader answers before step 2', 'con acks=1 el líder responde antes del paso 2'), 'gl-s', 'middle')),
  B('With acks=all the leader answers only when every in-sync replica has the record. With acks=1 it answers at once, and a record that only it had can be lost.', 'Con acks=all el líder responde recién cuando todas las réplicas in-sync tienen el mensaje. Con acks=1 responde enseguida, y un mensaje que solo tenía él se puede perder.'));
  // Two groups read the same topic.
  F.groups = fig((t) => {
    let s = label(10, 11, t('orders topic', 'tópico de pedidos'), 'gl-s');
    for (let p = 0; p < 3; p++) s += box(10, 16 + p * 40, 62, 30, [[`P${p}`, 'gl-b']], 'gl-hot');
    s += box(150, 6, 202, 62, [], 'gl-frame') + label(158, 20, t('kitchen group', 'grupo cocina'), 'gl-s gl-b');
    s += box(158, 26, 90, 34, [[t('member 1', 'miembro 1')], ['P0, P1', 'gl-s gl-m']]) + box(254, 26, 90, 34, [[t('member 2', 'miembro 2')], ['P2', 'gl-s gl-m']]);
    s += box(150, 76, 202, 62, [], 'gl-frame') + label(158, 90, t('billing group', 'grupo caja'), 'gl-s gl-b');
    s += box(158, 96, 186, 34, [[t('member 1', 'miembro 1')], ['P0, P1, P2', 'gl-s gl-m']]);
    s += arrow(74, 54, 148, 37) + arrow(74, 66, 148, 107);
    return svg(360, 142, s);
  }, B('Inside a group, each partition goes to one member. Each group reads every record, with its own committed offsets.', 'Dentro de un grupo, cada partición va a un miembro. Cada grupo lee todos los mensajes, con sus propios committed offsets.'));
  // A third member joins: the partitions are split again.
  F.reb = fig((t) => svg(360, 126,
    label(8, 12, t('before: 2 members', 'antes: 2 miembros'), 'gl-s gl-b') +
    box(8, 18, 100, 32, [[t('member 1', 'miembro 1')], ['P0, P1', 'gl-s gl-m']]) + box(116, 18, 100, 32, [[t('member 2', 'miembro 2')], ['P2', 'gl-s gl-m']]) +
    box(232, 18, 120, 32, [t('member 3 joins', 'entra el miembro 3')], 'gl-warn') +
    arrow(180, 54, 180, 72) +
    label(8, 86, t('after: 3 members', 'después: 3 miembros'), 'gl-s gl-b') +
    box(8, 92, 100, 32, [[t('member 1', 'miembro 1')], ['P0', 'gl-s gl-m']]) + box(116, 92, 100, 32, [[t('member 2', 'miembro 2')], ['P2', 'gl-s gl-m']]) +
    box(224, 92, 128, 32, [[t('member 3', 'miembro 3')], ['P1', 'gl-s gl-m']], 'gl-hot')),
  B('A member joins and the group splits its partitions again. P1 moves to member 3, which starts reading it at the committed offset.', 'Entra un miembro y el grupo vuelve a repartir sus particiones. P1 pasa al miembro 3, que empieza a leerla en el committed offset.'));
  // Heartbeats, a crash and the session timeout.
  F.hb = fig((t) => {
    const x = (s) => 14 + s * 5.6;
    let s = label(8, 11, t('member 1', 'miembro 1'), 'gl-s') + label(8, 43, t('member 2', 'miembro 2'), 'gl-s');
    for (let k = 0; k <= 60; k += 3) s += line(x(k), 15, x(k), 25, 'gl-tick');
    for (let k = 0; k <= 9; k += 3) s += line(x(k), 47, x(k), 57, 'gl-tick');
    s += label(x(10.5), 57, '×', 'gl-x', 'middle');
    s += under(x(9), x(54), 68) + label(x(31.5), 80, t('45 s without heartbeats: session.timeout.ms', '45 s sin heartbeats: session.timeout.ms'), 'gl-s', 'middle');
    s += line(x(54), 40, x(54), 62, 'gl-mark') + label(x(54) + 4, 52, t('removed', 'afuera'), 'gl-s gl-t-warn');
    s += line(14, 90, 350, 90);
    for (const k of [0, 15, 30, 45, 60]) s += line(x(k), 90, x(k), 94) + label(x(k), 104, `${k} s`, 'gl-s', k === 60 ? 'end' : k === 0 ? 'start' : 'middle');
    return svg(360, 108, s);
  }, B('Each member sends a heartbeat every 3 seconds. Member 2 crashes; 45 seconds later the coordinator removes it and the group rebalances.', 'Cada miembro manda un heartbeat cada 3 segundos. El miembro 2 cae; 45 segundos después el coordinador lo saca y el grupo se rebalancea.'));
  // An idempotent retry.
  F.idem = fig((t) => svg(360, 154,
    box(8, 4, 84, 22, [t('producer', 'productor')]) + box(250, 4, 102, 22, [t('leader of P0', 'líder de P0')], 'gl-key') +
    line(50, 26, 50, 150, 'gl-life') + line(300, 26, 300, 150, 'gl-life') +
    arrow(50, 42, 300, 42) + label(175, 37, t('batch: producer ID 7, seq. number 12', 'batch: producer ID 7, seq. number 12'), 'gl-s', 'middle') +
    label(296, 56, t('appends it at offset 3', 'lo agrega en el offset 3'), 'gl-s gl-t-ok', 'end') +
    arrow(300, 80, 172, 80, 'gl-warn') + label(164, 84, '×', 'gl-x', 'middle') + label(236, 75, t('answer lost', 'respuesta perdida'), 'gl-s gl-t-warn', 'middle') +
    arrow(50, 104, 300, 104) + label(175, 99, t('same batch: ID 7, seq. number 12', 'mismo batch: ID 7, seq. number 12'), 'gl-s', 'middle') +
    label(296, 118, t('already appended: writes nothing', 'ya lo tiene: no escribe nada'), 'gl-s gl-t-ok', 'end') +
    arrow(300, 142, 50, 142, 'gl-ok') + label(175, 137, t('answer: offset 3', 'respuesta: offset 3'), 'gl-s', 'middle')),
  B('The answer is lost and the producer sends the batch again, with the same producer ID and sequence number. The leader recognizes it and stores it once.', 'Se pierde la respuesta y el productor vuelve a mandar el batch, con el mismo producer ID y el mismo sequence number. El líder lo reconoce y lo guarda una vez.'));
  // Commit before or after the effect, with a crash in between.
  F.deliv = fig((t) => {
    const row = (y, name, second, outcome, cls) => label(8, y - 6, name, 'gl-s gl-b') + box(8, y, 52, 24, [t('read', 'lee')]) + arrow(60, y + 12, 72, y + 12) + box(74, y, 60, 24, [second]) + arrow(134, y + 12, 146, y + 12) + label(156, y + 17, '×', 'gl-x', 'middle') + label(168, y + 16, outcome, 'gl-s ' + cls);
    return svg(360, 100,
      row(18, t('commit, then effect', 'commit, después efecto'), 'commit', t('crash: effect lost, at most once', 'cae: se pierde, at-most-once'), 'gl-t-warn') +
      row(68, t('effect, then commit', 'efecto, después commit'), t('effect', 'efecto'), t('crash: effect again, at least once', 'cae: se repite, at-least-once'), 'gl-t-ok'));
  }, B('Where the commit goes decides what a crash does: before the effect it can lose the effect, after it the effect can repeat.', 'Dónde va el commit decide qué hace una caída: antes del efecto puede perderlo, después el efecto se puede repetir.'));
  // A transaction in a partition: a commit marker and an open transaction.
  F.txn = fig((t) => {
    const cells = [['a', ''], ['b', ''], ['commit', 'gl-dark'], ['x', 'gl-warn'], ['y', 'gl-warn']];
    let s = over(10, 106, 24) + label(10, 16, t('read_committed reads these', 'read_committed lee estos'), 'gl-s gl-t-ok');
    s += over(160, 256, 24) + label(208, 16, t('open transaction', 'transacción abierta'), 'gl-s gl-t-warn', 'middle');
    cells.forEach(([v, cls], k) => { s += box(10 + k * 50, 32, 46, 30, [[String(k), 'gl-s'], [v, 'gl-m']], cls); });
    s += box(260, 32, 46, 30, [[t('next', 'próx.'), 'gl-s']], 'gl-next');
    s += line(158, 64, 158, 72, 'gl-mark') + label(158, 86, t('last stable offset 3', 'last stable offset 3'), 'gl-s', 'middle');
    return svg(360, 92, s);
  }, B('Offset 2 is a commit marker: a or b became visible with it. Offsets 3 and 4 belong to a transaction that is still open, so a read_committed reader stops at the last stable offset.', 'El offset 2 es un marcador de commit: con él se volvieron visibles a y b. Los offsets 3 y 4 son de una transacción todavía abierta, así que quien lee con read_committed se detiene en el last stable offset.'));
  // Bootstrap, metadata and the leader.
  F.boot = fig((t) => svg(360, 124,
    box(8, 44, 84, 34, [[t('client', 'cliente')], ['bootstrap', 'gl-s gl-m']]) +
    box(262, 6, 90, 32, [['kafka1', 'gl-b'], [t('leader of P0', 'líder de P0'), 'gl-s']], 'gl-key') + box(262, 48, 90, 30, [['kafka2', 'gl-b']]) + box(262, 90, 90, 30, [['kafka3', 'gl-b']]) +
    arrow(92, 58, 260, 61) + label(176, 54, t('1 asks for metadata', '1 pide metadatos'), 'gl-s', 'middle') +
    arrow(260, 70, 92, 70) + label(176, 84, t('2 P0: leader kafka1', '2 P0: líder kafka1'), 'gl-s', 'middle') +
    arrow(92, 48, 260, 24, 'gl-ok') + label(150, 25, t('3 sends to the leader', '3 manda al líder'), 'gl-s gl-t-ok', 'middle')),
  B('One broker that answers is enough: it gives the client the metadata of the whole cluster, and the client then talks to the leader of each partition directly.', 'Alcanza con un broker que conteste: le da al cliente los metadatos de todo el clúster, y después el cliente habla directo con el líder de cada partición.'));
  // The KRaft quorum.
  F.kraft = fig((t) => svg(360, 98,
    box(10, 8, 100, 38, [['kafka1', 'gl-b'], [t('active controller', 'controlador activo'), 'gl-s']], 'gl-key') +
    box(130, 8, 100, 38, [['kafka2', 'gl-b'], [t('controller', 'controlador'), 'gl-s']]) +
    box(250, 8, 100, 38, [['kafka3', 'gl-b'], [t('controller', 'controlador'), 'gl-s']]) +
    line(60, 46, 60, 58) + line(60, 58, 300, 58) + arrow(180, 58, 180, 48) + arrow(300, 58, 300, 48) +
    label(180, 72, t('the metadata log, copied to each controller', 'el log de metadatos, copiado a cada controlador'), 'gl-s', 'middle') +
    label(180, 90, t('2 of 3 make a majority: one may fail', '2 de 3 forman mayoría: uno puede caer'), 'gl-s gl-b', 'middle')),
  B('The active controller writes each change to the metadata log, and the change counts once a majority of the controllers has it.', 'El controlador activo escribe cada cambio en el log de metadatos, y el cambio vale cuando lo tiene una mayoría de los controladores.'));
  // A record that cannot be read goes to a dead letter topic.
  F.dlt = fig((t) => svg(360, 110,
    box(10, 8, 46, 30, [['0', 'gl-s'], ['10', 'gl-m']]) + box(60, 8, 46, 30, [['1', 'gl-s'], ['20', 'gl-m']]) +
    box(110, 8, 92, 30, [['2', 'gl-s'], ['not-a-number', 'gl-m']], 'gl-warn') + box(206, 8, 46, 30, [['3', 'gl-s'], ['40', 'gl-m']]) +
    label(33, 52, '✓', 'gl-t-ok', 'middle') + label(83, 52, '✓', 'gl-t-ok', 'middle') + label(156, 52, t('fails', 'falla'), 'gl-s gl-t-warn', 'middle') + label(229, 52, '✓', 'gl-t-ok', 'middle') +
    box(10, 68, 120, 36, [[t('consumer', 'consumidor')], [t('seeks to offset 3', 'hace seek al 3'), 'gl-s']]) +
    arrow(170, 56, 296, 68, 'gl-warn') + label(240, 56, t('copied', 'se copia'), 'gl-s', 'middle') +
    box(250, 70, 102, 36, ['dead letter', 'topic'], 'gl-warn')),
  B('The consumer cannot deserialize offset 2. It copies the record to a dead letter topic and seeks to offset 3, so the partition goes on.', 'El consumidor no puede deserializar el offset 2. Copia el mensaje a un dead letter topic y hace seek al offset 3, así la partición sigue.'));
  // The outbox and its relay.
  F.outbox = fig((t) => svg(360, 118,
    box(8, 6, 140, 90, [], 'gl-frame') + label(16, 20, t('one database transaction', 'una transacción de base'), 'gl-s gl-b') +
    box(16, 28, 124, 24, [t('order row', 'fila del pedido')]) + box(16, 60, 124, 30, [[t('outbox row', 'fila del outbox')], ['outbox-E42', 'gl-m gl-s']]) +
    box(178, 60, 70, 30, [t('relay', 'relay')]) + box(280, 60, 72, 30, [t('topic', 'tópico')], 'gl-hot') +
    arrow(140, 75, 176, 75) + arrow(248, 75, 278, 75) +
    line(213, 58, 213, 42) + arrow(213, 42, 152, 42, 'gl-dash') + label(220, 36, t('then marks it sent', 'después la marca enviada'), 'gl-s') +
    label(180, 112, t('a crash before marking sends it again', 'si cae antes de marcar, la vuelve a mandar'), 'gl-s gl-t-warn', 'middle')),
  B('The order and its event commit together in the database. The relay publishes the event and then marks the row; a crash in between publishes it twice, with the same event ID.', 'El pedido y su evento se confirman juntos en la base. El relay publica el evento y después marca la fila; una caída en el medio lo publica dos veces, con el mismo ID de evento.'));
  // Windows, grace and stream time.
  F.window = fig((t) => {
    const x = (s) => 14 + s * 10;
    let s = box(x(0), 20, 100, 26, [t('0 to 10 s', '0 a 10 s')], 'gl-dim') + box(x(10), 20, 100, 26, [t('10 to 20 s', '10 a 20 s')], 'gl-dim') + box(x(20), 20, 100, 26, [t('20 to 30 s', '20 a 30 s')], 'gl-hot');
    s += label(x(8), 13, t('late, 8 s: dropped', 'tarde, 8 s: se descarta'), 'gl-s gl-t-warn', 'middle');
    s += under(x(10), x(15), 58) + label(x(12.5), 70, t('grace 5 s', 'grace 5 s'), 'gl-s', 'middle');
    s += line(x(27), 50, x(27), 80, 'gl-mark') + label(x(27), 92, t('stream time 27 s', 'stream time 27 s'), 'gl-s gl-t-warn', 'middle');
    s += line(14, 100, 334, 100);
    for (const k of [0, 10, 20, 30]) s += line(x(k), 100, x(k), 104) + label(x(k), 114, `${k} s`, 'gl-s', k === 0 ? 'start' : 'middle');
    return svg(360, 118, s);
  }, B('Stream time is 27 s. The first two windows already closed, each 5 s of grace after its end, so a record with timestamp 8 s that arrives now is dropped.', 'El stream time es 27 s. Las dos primeras ventanas ya cerraron, cada una 5 s de grace period después de su final, así que un mensaje con timestamp 8 s que llega ahora se descarta.'));
  // A stream becomes a table, kept in a store and backed by a changelog.
  F.stream = fig((t) => svg(360, 124,
    label(8, 12, t('stream: one event per order', 'stream: un evento por pedido'), 'gl-s') +
    box(8, 18, 44, 26, [['A', 'gl-m']], 'gl-hot') + box(56, 18, 44, 26, [['B', 'gl-m']], 'gl-hot') + box(104, 18, 44, 26, [['A', 'gl-m']], 'gl-hot') +
    arrow(152, 31, 198, 31) + label(175, 26, 'count', 'gl-s gl-m', 'middle') +
    box(200, 6, 152, 60, [], 'gl-frame') + label(208, 20, t('table: count per key', 'tabla: conteo por clave'), 'gl-s gl-b') +
    box(208, 28, 64, 28, [['A 2', 'gl-m']]) + box(280, 28, 64, 28, [['B 1', 'gl-m']]) +
    label(276, 80, t('kept in the state store', 'guardada en el state store'), 'gl-s', 'middle') + arrow(276, 84, 276, 96) +
    label(8, 113, t('changelog topic', 'tópico changelog'), 'gl-s gl-b') +
    box(140, 98, 64, 22, [['A=1', 'gl-m']]) + box(210, 98, 64, 22, [['B=1', 'gl-m']]) + box(280, 98, 64, 22, [['A=2', 'gl-m']])),
  B('A count turns a stream of events into a table with one row per key. The table lives in a local state store, and every change also goes to a changelog topic.', 'Un conteo convierte un stream de eventos en una tabla con una fila por clave. La tabla vive en un state store local, y cada cambio también va a un tópico changelog.'));
  // The two orders of c1 in two partitions, and together after the repartition topic.
  F.repartition = fig((t) => svg(360, 124,
    label(8, 12, t('key: the order', 'clave: el pedido'), 'gl-s gl-b') + label(352, 12, t('key: the customer', 'clave: el cliente'), 'gl-s gl-b', 'end') +
    box(8, 20, 130, 40, [], 'gl-frame') + label(16, 44, 'P1', 'gl-s gl-m') + box(40, 27, 44, 26, [['o1 c1', 'gl-s']], 'gl-hot') +
    box(8, 74, 130, 40, [], 'gl-frame') + label(16, 98, 'P2', 'gl-s gl-m') + box(40, 81, 44, 26, [['o2 c2', 'gl-s']]) + box(88, 81, 44, 26, [['o3 c1', 'gl-s']], 'gl-hot') +
    arrow(142, 42, 218, 88) + arrow(142, 88, 218, 46) + arrow(142, 96, 218, 98) +
    box(222, 20, 130, 40, [], 'gl-frame') + label(230, 44, 'P1', 'gl-s gl-m') + box(254, 27, 44, 26, [['c2 o2', 'gl-s']]) +
    box(222, 74, 130, 40, [], 'gl-frame') + label(230, 98, 'P2', 'gl-s gl-m') + box(254, 81, 44, 26, [['c1 o1', 'gl-s']], 'gl-hot') + box(302, 81, 44, 26, [['c1 o3', 'gl-s']], 'gl-hot')),
  B('The two orders of customer c1 are in different partitions, because their key is the order. Written again with the customer as the key, they are together, and one instance counts both.', 'Los dos pedidos del cliente c1 están en particiones distintas, porque su clave es el pedido. Escritos de nuevo con el cliente como clave, quedan juntos, y una sola instancia cuenta los dos.'));
  // A source connector.
  F.connect = fig((t) => svg(360, 90,
    box(8, 30, 70, 30, [t('a file', 'un archivo')]) + arrow(78, 45, 104, 45) +
    box(106, 6, 150, 78, [], 'gl-frame') + label(114, 20, 'Connect worker', 'gl-s gl-b') +
    box(114, 26, 134, 22, [t('connector', 'connector')], 'gl-key') + box(114, 56, 64, 22, [t('task 1', 'tarea 1')]) + box(184, 56, 64, 22, [t('task 2', 'tarea 2')]) +
    arrow(256, 45, 282, 45) + box(284, 30, 68, 30, [t('topic', 'tópico')], 'gl-hot')),
  B('The Connect worker is the process. The connector says what to copy and creates the tasks. The tasks read the other system and write to the topic.', 'El Connect worker es el proceso. El connector dice qué copiar y crea las tareas. Las tareas leen el otro sistema y escriben en el tópico.'));

  // One line of the file of lab 22 through its two transforms, on its way to the topic.
  F.smt = fig((t) => svg(360, 116,
    box(4, 42, 62, 30, [t('a line', 'una línea')]) + arrow(66, 57, 84, 57) +
    box(86, 42, 82, 30, ['HoistField', ['SMT 1', 'gl-s']], 'gl-key') + arrow(168, 57, 186, 57) +
    box(188, 42, 82, 30, ['InsertField', ['SMT 2', 'gl-s']], 'gl-key') + arrow(270, 57, 288, 57) +
    box(290, 42, 66, 30, [t('topic', 'tópico')], 'gl-hot') +
    label(35, 32, 'order 42', 'gl-s gl-m', 'middle') +
    label(127, 32, 'line: order 42', 'gl-s gl-m', 'middle') +
    label(260, 18, 'line: order 42', 'gl-s gl-m', 'middle') + label(260, 32, 'origin: orders.txt', 'gl-s gl-m', 'middle') +
    label(180, 98, t('one record at a time, in the order of the configuration', 'de a un mensaje por vez, en el orden de la configuración'), 'gl-s', 'middle')),
  B('The two of lab 22: HoistField puts the line in a field, and InsertField adds where it came from. Then the converter turns the record into bytes for the topic.', 'Los dos del laboratorio 22: HoistField pone la línea en un campo, e InsertField agrega de dónde vino. Después el converter pasa el mensaje a bytes para el tópico.'));

  // The two sides of Kafka: what brings data in and what takes it out.
  F.sides = fig((t) => svg(360, 66,
    box(8, 24, 80, 30, [t('a database', 'una base')]) + arrow(88, 39, 138, 39) + label(113, 16, 'source', 'gl-s gl-b', 'middle') +
    box(140, 24, 80, 30, [t('Kafka topic', 'tópico')], 'gl-hot') + arrow(220, 39, 270, 39) + label(245, 16, 'sink', 'gl-s gl-b', 'middle') +
    box(272, 24, 80, 30, [t('a file', 'un archivo')])),
  B('Seen from Kafka, a source brings data in and a sink takes it out.', 'Vistos desde Kafka, un source trae datos y un sink se los lleva.'));

  /* The terms, roughly in the order of the course. The terms of the exam keep their English name in
     Spanish too; their entry says once what they are called in Spanish. */
  const T = (id, term, short, more, match, rest = {}) => ({ id, term, short, ...(more ? { more } : {}), match, ...rest });
  const same = (...w) => ({ en: w, es: w });
  return [
    T('event', B('Event', 'Evento'),
      B('A fact that happened, with its identity and context: order 42 was placed. In Kafka an event travels as a record, and nobody changes it afterwards.', 'Un hecho que ocurrió, con su identidad y su contexto: se hizo el pedido 42. En Kafka un evento viaja como un mensaje, y después nadie lo cambia.'),
      null, { en: ['event', 'events'], es: ['evento', 'eventos'] },
      { skip: same('orderId, event'), see: ['record', 'event-id'], lessons: ['event-log'] }),
    T('record', B('Record', 'Mensaje'),
      B('What Kafka stores: a key, a value, a timestamp and optional headers, all as bytes, at an offset of one partition. Once written, a record does not change or move.', 'Lo que guarda Kafka: una clave, un valor, un timestamp y headers opcionales, todo como bytes, en un offset de una partición. Una vez escrito, un mensaje no cambia ni se mueve.'),
      B('Reading a record does not remove it: every group reads the same records, until retention or compaction removes them. Two sends of the same event are two records.', 'Leer un mensaje no lo borra: cada grupo lee los mismos mensajes, hasta que los saca la retention o la compaction. Dos envíos del mismo evento son dos mensajes.'),
      { en: ['record', 'records'], es: ['mensaje', 'mensajes'] },
      { skip: { en: ['with its own record'], es: [] }, see: ['key', 'value', 'offset', 'header', 'timestamp'], lessons: ['record'] }),
    T('key', B('Key', 'Clave'),
      B('Bytes that say what a record is about, such as an order ID. The producer picks the partition from the key, so the records of one key stay in one partition, in order.', 'Bytes que dicen de qué habla un mensaje, como el ID de un pedido. El productor elige la partición según la clave, así que los mensajes de una clave quedan en una partición, en orden.'),
      B('A key is not unique: two records with the same key are two records. A record can have no key; then the producer spreads records over the partitions. In a compacted topic, the key names the row that each record updates.', 'Una clave no es única: dos mensajes con la misma clave son dos mensajes. Un mensaje puede no tener clave; entonces el productor reparte los mensajes entre las particiones. En un tópico compactado, la clave nombra la fila que actualiza cada mensaje.'),
      { en: ['key', 'keys'], es: ['clave', 'claves'] },
      { see: ['partitioner', 'murmur2', 'compaction'], lessons: ['keys-order'] }),
    T('value', B('Value', 'Valor'),
      B('The content of a record: here, the order in JSON. Kafka keeps it as bytes and never looks inside; the serializer and the deserializer give it a shape.', 'El contenido de un mensaje: acá, el pedido en JSON. Kafka lo guarda como bytes y nunca mira adentro; el serializer y el deserializer le dan forma.'),
      B('A value can be null. A null value with a key is a tombstone: in a compacted topic it deletes that key.', 'Un valor puede ser null. Un valor null con clave es un tombstone: en un tópico compactado borra esa clave.'),
      { en: ['value', 'values'], es: ['valor', 'valores'] },
      { skip: { en: ['three values', 'default value'], es: ['tres valores', 'valor por defecto'] }, see: ['tombstone', 'serializer'], lessons: ['record'] }),
    T('header', B('Header', 'Header'),
      B('An optional key and value of metadata that travels with a record, such as event-type or a trace ID. Readers can route or trace by it without opening the value.', 'Un par opcional de clave y valor con metadatos que viaja con el mensaje, como event-type o un ID de traza. Quien lee puede rutear o seguir la traza sin abrir el valor. En español, «cabecera».'),
      null, { en: ['header', 'headers'], es: ['header', 'headers'] },
      { see: ['record'], lessons: ['record'] }),
    T('timestamp', B('Timestamp', 'Timestamp'),
      B('The time of a record, in milliseconds since 1970. By default it is CreateTime: when the producer created the record. A topic can use LogAppendTime instead: when the broker appended it.', 'El tiempo de un mensaje, en milisegundos desde 1970. Por defecto es CreateTime: cuándo lo creó el productor. Un tópico puede usar LogAppendTime en su lugar: cuándo lo agregó el broker.'),
      null, same('timestamp', 'timestamps'),
      { see: ['window', 'stream-time'], lessons: ['record'] }),
    T('topic', B('Topic', 'Tópico'),
      B('A named stream of records of one kind, split into partitions. Producers write to it by name; each group reads it at its own pace, and reading does not empty it.', 'Un flujo con nombre de mensajes de una misma clase, dividido en particiones. Los productores escriben en él por su nombre; cada grupo lo lee a su ritmo, y leer no lo vacía.'),
      B('A topic is not a queue: records stay until its cleanup policy removes them. Settings such as retention.ms or cleanup.policy belong to the topic.', 'Un tópico no es una cola: los mensajes quedan hasta que los saca su política de limpieza. Configuraciones como retention.ms o cleanup.policy son del tópico.'),
      { en: ['topic', 'topics'], es: ['tópico', 'tópicos'] },
      { see: ['partition', 'retention', 'cleanup-policy'], lessons: ['partitions'] }),
    T('partition', B('Partition', 'Partición'),
      B('One ordered, append-only log of a topic, with its own offsets. Order holds inside a partition and not across partitions, and a group gives each partition to one member at a time.', 'Un log ordenado de un tópico, en el que solo se agrega, con sus propios offsets. El orden vale dentro de una partición y no entre particiones, y un grupo le da cada partición a un solo miembro a la vez.'),
      B('A partition has a leader and followers on other brokers. The partition count is the most members of a group that can work at once, and adding partitions moves keys.', 'Una partición tiene un líder y followers en otros brokers. La cantidad de particiones es el máximo de miembros de un grupo que pueden trabajar a la vez, y sumar particiones mueve claves.'),
      { en: ['partition', 'partitions'], es: ['partición', 'particiones'] },
      { figure: F.log, see: ['offset', 'leader', 'partitioner', 'consumer-group'], lessons: ['partitions'] }),
    T('offset', B('Offset', 'Offset'),
      B('The position of a record in its partition: 0, 1, 2 and so on, given by the leader when it appends the record. It is not a global ID: offset 0 exists in every partition.', 'La posición de un mensaje en su partición: 0, 1, 2 y así, la que le da el líder al agregarlo. No es un ID global: el offset 0 existe en cada partición.'),
      B('Offsets never change. Retention and compaction remove records and leave gaps, and transaction markers take offsets too. That is why an offset cannot identify an event across copies.', 'Los offsets nunca cambian. La retention y la compaction sacan mensajes y dejan huecos, y los transaction markers también ocupan offsets. Por eso un offset no sirve para identificar un evento entre copias.'),
      same('offset', 'offsets'),
      { figure: F.log, see: ['committed-offset', 'log-end-offset', 'log-start-offset', 'high-watermark'], lessons: ['offsets'] }),
    T('log', B('Log', 'Log'),
      B('A sequence of records that only grows at its end. Each partition is a log: Kafka keeps it on disk as segment files and never rewrites what is already there.', 'Una secuencia de mensajes que solo crece por el final. Cada partición es un log: Kafka lo guarda en disco como archivos de segment y nunca reescribe lo que ya está.'),
      null, { en: ['log', 'logs', 'append-only log'], es: ['log', 'logs'] },
      { skip: { en: ['change log', 'the log shows the error'], es: ['el log muestra el error'] }, figure: F.log, see: ['partition', 'segment', 'offset'], lessons: ['event-log'] }),
    T('broker', B('Broker', 'Broker'),
      B('A Kafka server. It keeps replicas of partitions on disk, takes the writes of the partitions it leads and answers clients. In the lab, kafka1, kafka2 and kafka3 are brokers.', 'Un servidor de Kafka. Guarda réplicas de particiones en disco, recibe las escrituras de las particiones que lidera y atiende a los clientes. En el laboratorio, kafka1, kafka2 y kafka3 son brokers.'),
      B('Brokers also hold roles: the group coordinator of some groups and the transaction coordinator of some transactional IDs. In the lab each node is also a KRaft controller.', 'Los brokers tienen además roles: group coordinator de algunos grupos y transaction coordinator de algunos transactional.id. En el laboratorio cada nodo es también un controlador KRaft.'),
      same('broker', 'brokers'),
      { see: ['cluster', 'leader', 'kraft'], lessons: ['start'] }),
    T('cluster', B('Cluster', 'Clúster'),
      B('A set of brokers that work as one Kafka, with controllers that keep its metadata. A client finds it through any of its bootstrap servers.', 'Un conjunto de brokers que funcionan como un solo Kafka, con controladores que guardan sus metadatos. Un cliente lo encuentra por cualquiera de sus bootstrap servers.'),
      B('A second cluster, such as a MirrorMaker 2 copy, is another system: its offsets do not match the offsets of this one.', 'Un segundo clúster, como una copia de MirrorMaker 2, es otro sistema: sus offsets no coinciden con los de este.'),
      { en: ['cluster', 'clusters'], es: ['clúster', 'clústeres'] },
      { see: ['broker', 'kraft', 'bootstrap-servers'], lessons: ['start'] }),
    T('producer', B('Producer', 'Productor'),
      B('A client that writes records to topics. Its library serializes key and value, picks the partition, groups records in batches and waits for the acknowledgment that acks asks for.', 'Un cliente que escribe mensajes en tópicos. Su biblioteca serializa clave y valor, elige la partición, agrupa los mensajes en batches y espera la confirmación que pide acks.'),
      B('With idempotence on, the default, its own retries write each batch once. A second call to send() is not a retry.', 'Con la idempotencia activada, como viene por defecto, sus propios reintentos escriben cada batch una vez. Una segunda llamada a send() no es un reintento.'),
      { en: ['producer', 'producers'], es: ['productor', 'productores'] },
      { figure: F.batch, see: ['partitioner', 'batch', 'acks', 'idempotence'], lessons: ['producer'] }),
    T('consumer', B('Consumer', 'Consumidor'),
      B('A client that reads records: it asks for them with poll and keeps a position in each partition. Consumers that share a group.id split the partitions of a topic between them.', 'Un cliente que lee mensajes: los pide con poll y lleva una posición en cada partición. Los consumidores que comparten un group.id se reparten las particiones de un tópico.'),
      B('The broker never pushes records. A consumer reads at its own pace and commits its offsets to say where to resume.', 'El broker nunca empuja mensajes. Un consumidor lee a su ritmo y confirma sus offsets para decir dónde retomar.'),
      { en: ['consumer', 'consumers'], es: ['consumidor', 'consumidores'] },
      { figure: F.groups, see: ['poll', 'consumer-group', 'committed-offset'], lessons: ['consumer-groups'] }),
    T('serializer', B('Serializer', 'Serializer'),
      B('Turns the key or the value into bytes before the producer sends them, for example as JSON or Avro. The reader needs the matching deserializer.', 'Convierte la clave o el valor en bytes antes de que el productor los mande, por ejemplo como JSON o Avro. Quien lee necesita el deserializer que corresponde. En español, «serializador».'),
      null, { en: ['serializer', 'serializers', 'JacksonJsonSerializer', 'serializes', 'serialized'], es: ['serializer', 'serializers', 'JacksonJsonSerializer', 'serializa', 'serializado'] },
      { see: ['deserializer', 'schema', 'value'], lessons: ['schemas'] }),
    T('deserializer', B('Deserializer', 'Deserializer'),
      B('Turns the bytes of a key or a value back into an object when a consumer reads. If it fails, poll() throws RecordDeserializationException, and the position stays on that record.', 'Vuelve a convertir en objeto los bytes de una clave o de un valor cuando un consumidor lee. Si falla, poll() lanza RecordDeserializationException, y la posición queda en ese mensaje. En español, «deserializador».'),
      B('Every later poll() fails the same way until the application decides: stop, or seek past the record, usually after copying it to a dead letter topic.', 'Cada poll() siguiente falla igual hasta que la aplicación decide: parar, o hacer seek más allá del mensaje, en general después de copiarlo a un dead letter topic.'),
      { en: ['deserializer', 'deserializers', 'deserialization', 'deserialized', 'RecordDeserializationException'], es: ['deserializer', 'deserializers', 'deserialización', 'deserializar', 'RecordDeserializationException'] },
      { figure: F.dlt, see: ['dead-letter-topic', 'seek', 'serializer'], lessons: ['errors-retries'] }),
    T('partitioner', B('Partitioner', 'Partitioner'),
      B('The part of the producer that picks the partition of each record. With a key: murmur2 of the key\'s bytes, made positive, modulo the number of partitions. The same key lands in the same partition while that number holds.', 'La parte del productor que elige la partición de cada mensaje. Con clave: murmur2 de los bytes de la clave, hecho positivo, módulo la cantidad de particiones. La misma clave cae en la misma partición mientras esa cantidad no cambie. En español, «particionador».'),
      B('Without a key, the producer fills a batch for one partition and then moves to another. A record can also name its partition, and then nothing is computed.', 'Sin clave, el productor llena un batch para una partición y después pasa a otra. Un mensaje también puede nombrar su partición, y entonces no se calcula nada.'),
      { en: ['partitioner'], es: ['partitioner'] },
      { figure: F.murmur, see: ['murmur2', 'modulo', 'key'], lessons: ['keys-order'] }),
    T('murmur2', B('murmur2', 'murmur2'),
      B('The hash function that the producer applies to a key\'s bytes: fast, not cryptographic, 32 bits. The same bytes always give the same number, so the same key always gives the same partition.', 'La función de hash que el productor aplica a los bytes de una clave: rápida, no criptográfica, de 32 bits. Los mismos bytes dan siempre el mismo número, así que la misma clave da siempre la misma partición.'),
      B('The number can be negative, so the partitioner clears its sign bit (& 0x7fffffff) before taking it modulo the partition count. order-42 gives 501153024, and 501153024 modulo 3 is 0: partition 0. A client in another language must use this same hash to send a key to the same partition.', 'El número puede ser negativo, así que el partitioner le apaga el bit de signo (& 0x7fffffff) antes de aplicar módulo la cantidad de particiones. order-42 da 501153024, y 501153024 módulo 3 es 0: la partición 0. Un cliente en otro lenguaje tiene que usar este mismo hash para mandar una clave a la misma partición.'),
      same('murmur2'),
      { figure: F.murmur, see: ['hash', 'modulo', 'partitioner'], lessons: ['keys-order'] }),
    T('hash', B('Hash', 'Hash'),
      B('A function that turns any input into a number of fixed size. The same input always gives the same number, and inputs that differ a little give numbers that differ a lot.', 'Una función que convierte cualquier entrada en un número de tamaño fijo. La misma entrada da siempre el mismo número, y entradas apenas distintas dan números muy distintos.'),
      B('The producer hashes each key with murmur2, which spreads keys evenly over the partitions.', 'El productor calcula el hash de cada clave con murmur2, que reparte las claves de forma pareja entre las particiones.'),
      { en: ['hash', 'hashes', 'hashed'], es: ['hash'] },
      { figure: F.murmur, see: ['murmur2', 'partitioner'], lessons: ['keys-order'] }),
    T('modulo', B('Modulo', 'Módulo'),
      B('The remainder of a division: 7 modulo 3 is 1. The partitioner takes the hash modulo the number of partitions, so the result is always a partition from 0 to that number minus 1.', 'El resto de una división: 7 módulo 3 es 1. El partitioner aplica módulo la cantidad de particiones al hash, así que el resultado es siempre una partición de 0 a esa cantidad menos 1.'),
      B('That is why adding partitions moves keys: the same hash leaves another remainder. order-1 goes to partition 1 with 3 partitions and to partition 2 with 4. Records already written stay where they were.', 'Por eso sumar particiones mueve claves: el mismo hash deja otro resto. order-1 va a la partición 1 con 3 particiones y a la 2 con 4. Los mensajes ya escritos se quedan donde estaban.'),
      { en: ['modulo'], es: ['módulo'] },
      { figure: F.modulo, see: ['murmur2', 'partitioner', 'partition'], lessons: ['keys-order'] }),
    T('batch', B('Batch', 'Batch'),
      B('Records for the same partition that the producer sends together, in one request. Fewer, larger requests carry more records per second; each record waits a little for its batch.', 'Mensajes para la misma partición que el productor manda juntos, en un solo pedido. Menos pedidos y más grandes llevan más mensajes por segundo; cada mensaje espera un poco a su batch. En español, «lote».'),
      B('A batch leaves when it reaches batch.size, or when linger.ms has passed. The leader appends the whole batch, and an idempotent producer numbers each batch.', 'Un batch sale cuando llega a batch.size, o cuando pasó linger.ms. El líder agrega el batch entero, y un productor idempotente numera cada batch.'),
      { en: ['batch', 'batches'], es: ['batch', 'batches'] },
      { figure: F.batch, see: ['linger-ms', 'batch-size', 'producer'], lessons: ['producer'] }),
    T('linger-ms', B('linger.ms', 'linger.ms'),
      B('Producer setting: how long a batch that is not full waits for more records before it leaves. In Kafka 4.4 the default is 5 ms: a little latency for larger batches.', 'Configuración del productor: cuánto espera un batch que no está lleno por más mensajes antes de salir. En Kafka 4.4 el valor por defecto es 5 ms: un poco de latencia a cambio de batches más grandes.'),
      null, same('linger.ms'),
      { figure: F.batch, see: ['batch', 'batch-size'], lessons: ['producer'] }),
    T('batch-size', B('batch.size', 'batch.size'),
      B('Producer setting: the most bytes the producer puts in one batch for a partition, 16384 by default. A full batch leaves without waiting for linger.ms.', 'Configuración del productor: la mayor cantidad de bytes que el productor pone en un batch para una partición, 16384 por defecto. Un batch lleno sale sin esperar linger.ms.'),
      null, same('batch.size'),
      { figure: F.batch, see: ['batch', 'linger-ms'], lessons: ['producer'] }),
    T('acks', B('acks', 'acks'),
      B('Producer setting: how many replicas must have a record before the leader answers. 0, no answer; 1, the leader alone; all, every in-sync replica. The default is all.', 'Configuración del productor: cuántas réplicas tienen que tener un mensaje antes de que el líder responda. 0, sin respuesta; 1, solo el líder; all, todas las réplicas in-sync. El valor por defecto es all.'),
      B('With acks=all, the topic\'s min.insync.replicas sets the floor: below it the write fails instead of being weaker. With acks=1, a record that only the leader had can be lost if the leader fails.', 'Con acks=all, el min.insync.replicas del tópico pone el piso: por debajo, la escritura falla en lugar de ser más débil. Con acks=1, un mensaje que solo tenía el líder se puede perder si el líder cae.'),
      same('acks'),
      { figure: F.acks, see: ['acknowledgment', 'isr', 'min-insync-replicas'], lessons: ['durability'] }),
    T('acknowledgment', B('Acknowledgment', 'Confirmación'),
      B('The broker\'s answer to a write: the topic, the partition and the offset where the record was stored. It means stored, not processed by anyone.', 'La respuesta del broker a una escritura: el tópico, la partición y el offset donde quedó guardado el mensaje. Quiere decir guardado, no procesado por alguien.'),
      B('acks says when it is sent. If it is lost on the way back, the producer cannot tell whether the record was stored, and retries.', 'acks dice cuándo se manda. Si se pierde en el camino de vuelta, el productor no puede saber si el mensaje quedó guardado, y reintenta.'),
      { en: ['acknowledgment', 'acknowledgments'], es: ['confirmación', 'confirmaciones'] },
      { figure: F.acks, see: ['acks', 'retriable-error'], lessons: ['durability'] }),
    T('delivery-timeout-ms', B('delivery.timeout.ms', 'delivery.timeout.ms'),
      B('Producer setting: the longest time to report success or failure after send() returns, retries included. 2 minutes by default; after that the producer reports the failure.', 'Configuración del productor: el tiempo máximo para informar éxito o error después de que send() vuelve, reintentos incluidos. 2 minutos por defecto; después, el productor informa el error.'),
      null, same('delivery.timeout.ms'),
      { see: ['retriable-error', 'idempotence'], lessons: ['errors-retries'] }),
    T('retriable-error', B('Retriable error', 'Retriable error'),
      B('An error that can go away by trying again, such as a leader that moved to another broker. The producer retries it by itself, with fresh metadata, until delivery.timeout.ms runs out.', 'Un error que puede desaparecer si se vuelve a probar, como un líder que pasó a otro broker. El productor lo reintenta por su cuenta, con metadatos nuevos, hasta que se cumple delivery.timeout.ms. En español, «error reintentable».'),
      null, { en: ['retriable error', 'retriable errors'], es: ['retriable error', 'retriable errors'] },
      { see: ['metadata', 'delivery-timeout-ms', 'idempotence'], lessons: ['errors-retries'] }),
    T('idempotence', B('Idempotence', 'Idempotencia'),
      B('Doing something twice has the same effect as doing it once. An idempotent producer makes its own retries safe; an idempotent reader stores the event ID with its effect and skips repeats.', 'Hacer algo dos veces tiene el mismo efecto que hacerlo una. Un productor idempotente vuelve seguros sus propios reintentos; un lector idempotente guarda el ID del evento junto con su efecto y saltea las repeticiones.'),
      B('Producer idempotence covers the retries of one producer only: a second call to send(), or an application that restarts and sends again, writes a second record.', 'La idempotencia del productor cubre solo los reintentos de un productor: una segunda llamada a send(), o una aplicación que reinicia y vuelve a mandar, escribe un segundo mensaje.'),
      { en: ['idempotence', 'idempotent'], es: ['idempotencia', 'idempotente'] },
      { figure: F.idem, see: ['producer-id', 'sequence-number', 'enable-idempotence', 'event-id'], lessons: ['idempotence'] }),
    T('enable-idempotence', B('enable.idempotence', 'enable.idempotence'),
      B('Producer setting, true by default: the broker gives the producer an ID, the producer numbers its batches, and a retried batch is written once.', 'Configuración del productor, activada por defecto: el broker le da un ID al productor, el productor numera sus batches, y un batch reintentado se escribe una sola vez.'),
      null, same('enable.idempotence'),
      { figure: F.idem, see: ['idempotence', 'producer-id'], lessons: ['idempotence'] }),
    T('producer-id', B('Producer ID', 'Producer ID'),
      B('A number that the broker gives an idempotent producer. With it and a sequence number per partition, the leader recognizes a batch it already appended and does not write it again.', 'Un número que el broker le da a un productor idempotente. Con él y un sequence number por partición, el líder reconoce un batch que ya agregó y no lo vuelve a escribir. En español, «ID de productor».'),
      null, { en: ['producer ID', 'producer IDs'], es: ['producer ID', 'producer IDs'] },
      { figure: F.idem, see: ['sequence-number', 'idempotence'], lessons: ['idempotence'] }),
    T('sequence-number', B('Sequence number', 'Sequence number'),
      B('The number an idempotent producer gives each record before sending it: 0, 1, 2 and so on, counting per partition. The leader remembers the last ones it stored for each producer ID, and drops a batch it has already seen.', 'El número que un productor idempotente le da a cada mensaje antes de mandarlo: 0, 1, 2 y así, contando por partición. El líder recuerda los últimos que guardó para cada producer ID, y descarta un batch que ya vio. En español, «número de secuencia».'),
      null, { en: ['sequence number', 'sequence numbers'], es: ['sequence number', 'sequence numbers'] },
      { figure: F.idem, see: ['producer-id', 'idempotence'], lessons: ['idempotence'] }),
    T('leader', B('Leader', 'Líder'),
      B('The replica of a partition that takes its writes and, by default, serves its reads. Each partition has one leader at a time; if its broker fails, the controllers choose another among the in-sync replicas.', 'La réplica de una partición que recibe sus escrituras y, por defecto, atiende sus lecturas. Cada partición tiene un líder a la vez; si su broker cae, los controladores eligen otro entre las réplicas in-sync.'),
      null, { en: ['leader', 'leaders'], es: ['líder', 'líderes'] },
      { figure: F.repl, see: ['follower', 'isr', 'replica'], lessons: ['replication'] }),
    T('follower', B('Follower', 'Follower'),
      B('A replica of a partition on another broker. It fetches the leader\'s log to stay a copy; if it keeps up, it is in the ISR and can become the leader.', 'Una réplica de una partición en otro broker. Copia el log del líder para seguir siendo una copia; si sigue el ritmo, está en el ISR y puede pasar a ser líder. En español, «seguidora».'),
      null, { en: ['follower', 'followers'], es: ['follower', 'followers'] },
      { figure: F.repl, see: ['leader', 'isr', 'replica'], lessons: ['replication'] }),
    T('replica', B('Replica', 'Réplica'),
      B('A copy of a partition on one broker. One replica is the leader and the rest are followers; together they keep the records readable when a broker fails.', 'Una copia de una partición en un broker. Una réplica es el líder y las demás son followers; entre todas mantienen legibles los mensajes cuando cae un broker.'),
      B('Replicas are not backups: whatever removes a record, such as retention or a deleted topic, removes it from every replica.', 'Las réplicas no son backups: lo que saca un mensaje, como la retention o un tópico borrado, lo saca de todas las réplicas.'),
      { en: ['replica', 'replicas', 'replicated', 'replication'], es: ['réplica', 'réplicas', 'replicado', 'replicada', 'replicación'] },
      { figure: F.repl, see: ['replication-factor', 'leader', 'follower', 'isr'], lessons: ['replication'] }),
    T('replication-factor', B('Replication factor', 'Replication factor'),
      B('How many replicas each partition has. Replication factor 3 means three copies on three brokers: a leader and two followers. It is not the number of partitions.', 'Cuántas réplicas tiene cada partición. Replication factor 3 quiere decir tres copias en tres brokers: un líder y dos followers. No es la cantidad de particiones. En español, «factor de replicación».'),
      null, { en: ['replication factor'], es: ['replication factor'] },
      { figure: F.repl, see: ['replica', 'isr'], lessons: ['replication'] }),
    T('isr', B('ISR', 'ISR'),
      B('In-sync replicas: the leader and the followers that keep up with it. With acks=all a write waits for all of them, and a new leader is chosen among them.', 'Las réplicas in-sync: el líder y los followers que siguen su ritmo. Con acks=all una escritura espera a todas, y un líder nuevo se elige entre ellas. En español, «réplicas sincronizadas».'),
      B('A follower that falls behind leaves the ISR and comes back once it catches up. min.insync.replicas sets how small the ISR may get before writes with acks=all fail.', 'Un follower que se atrasa sale del ISR y vuelve cuando se pone al día. min.insync.replicas fija cuán chico puede quedar el ISR antes de que fallen las escrituras con acks=all.'),
      { en: ['ISR', 'in-sync replica', 'in-sync replicas', 'in-sync follower'], es: ['ISR', 'réplica in-sync', 'réplicas in-sync', 'follower in-sync'] },
      { figure: F.repl, see: ['min-insync-replicas', 'acks', 'high-watermark'], lessons: ['replication'] }),
    T('min-insync-replicas', B('min.insync.replicas', 'min.insync.replicas'),
      B('Topic or broker setting: the fewest in-sync replicas, the leader included, that a write with acks=all needs. Below it the write fails with an error instead of being weaker.', 'Configuración del tópico o del broker: la menor cantidad de réplicas in-sync, el líder incluido, que necesita una escritura con acks=all. Por debajo, la escritura falla con un error en lugar de ser más débil.'),
      B('The default is 1. With replication factor 3, 2 is common: one broker can be down and writes go on.', 'El valor por defecto es 1. Con replication factor 3 es común usar 2: puede faltar un broker y las escrituras siguen.'),
      same('min.insync.replicas'),
      { figure: F.acks, see: ['acks', 'isr'], lessons: ['durability'] }),
    T('high-watermark', B('High watermark', 'High watermark'),
      B('The offset up to which every in-sync replica has the records of a partition. Records below it are committed and readers see them; a record above it is only on some replicas and stays hidden.', 'El offset hasta el que todas las réplicas in-sync tienen los mensajes de una partición. Los mensajes de abajo están confirmados y quien lee los ve; uno de arriba está solo en algunas réplicas y queda oculto.'),
      B('A committed record survives the loss of the leader, because the new leader comes from the ISR and has it.', 'Un mensaje confirmado sobrevive a la caída del líder, porque el líder nuevo sale del ISR y lo tiene.'),
      same('high watermark'),
      { figure: F.repl, see: ['isr', 'log-end-offset', 'last-stable-offset'], lessons: ['replication'] }),
    T('log-end-offset', B('Log end offset', 'Log end offset'),
      B('The offset that the next record of a partition will get: one past the last record. Lag is measured from it.', 'El offset que va a recibir el próximo mensaje de una partición: uno más que el último mensaje. El lag se mide desde ahí. En español, «offset final del log».'),
      null, { en: ['log end offset'], es: ['log end offset'] },
      { figure: F.log, see: ['lag', 'high-watermark', 'offset'], lessons: ['offsets'] }),
    T('log-start-offset', B('Log start offset', 'Log start offset'),
      B('The first offset that still exists in a partition. Retention moves it forward when it deletes a segment; the records that remain keep their numbers.', 'El primer offset que todavía existe en una partición. La retention lo corre hacia adelante cuando borra un segment; los mensajes que quedan conservan sus números.'),
      B('A group whose committed offset fell below it has lost those records: auto.offset.reset decides where it goes on.', 'Un grupo cuyo committed offset quedó por debajo perdió esos mensajes: auto.offset.reset decide dónde sigue.'),
      same('log start offset'),
      { figure: F.seg, see: ['retention', 'segment', 'auto-offset-reset'], lessons: ['retention'] }),
    T('kraft', B('KRaft controller', 'Controlador KRaft'),
      B('A node that keeps the cluster metadata: topics, partitions, leaders and configuration. The controllers replicate it in a log and agree by majority; one of them, the active controller, makes the changes.', 'Un nodo que guarda los metadatos del clúster: tópicos, particiones, líderes y configuración. Los controladores los replican en un log y acuerdan por mayoría; uno de ellos, el controlador activo, hace los cambios.'),
      B('With three controllers, two make a majority, so one can fail. They keep no records of your topics. In the lab each node is a broker and a controller.', 'Con tres controladores, dos forman mayoría, así que uno puede caer. No guardan mensajes de tus tópicos. En el laboratorio cada nodo es broker y controlador.'),
      { en: ['KRaft controller', 'KRaft controllers', 'KRaft', 'controller', 'controllers', 'active controller', 'quorum'], es: ['controlador KRaft', 'controladores KRaft', 'KRaft', 'controlador', 'controladores', 'controlador activo', 'quórum'] },
      { figure: F.kraft, see: ['metadata', 'cluster', 'leader'], lessons: ['start'] }),
    T('metadata', B('Metadata', 'Metadatos'),
      B('The map of the cluster: topics, partitions, the leader and ISR of each partition, and configuration. The controllers agree on it; every broker has a copy, and every client keeps one to know whom to ask.', 'El mapa del clúster: tópicos, particiones, el líder y el ISR de cada partición, y la configuración. Los controladores lo acuerdan; cada broker tiene una copia, y cada cliente guarda una para saber a quién pedirle.'),
      null, { en: ['metadata', 'cluster metadata', 'metadata log'], es: ['metadatos', 'metadatos del clúster', 'log de metadatos'] },
      { figure: F.boot, see: ['kraft', 'bootstrap-servers', 'leader'], lessons: ['start'] }),
    T('bootstrap-servers', B('Bootstrap servers', 'Bootstrap servers'),
      B('The host:port list a client starts with, bootstrap.servers. One broker that answers is enough: from it the client gets the metadata of the whole cluster, and then it talks to each leader directly.', 'La lista de host:puerto con la que arranca un cliente, bootstrap.servers. Alcanza con un broker que conteste: de él el cliente obtiene los metadatos de todo el clúster, y después habla directo con cada líder. En español, «servidores de arranque».'),
      null, { en: ['bootstrap servers', 'bootstrap.servers', 'bootstrap'], es: ['bootstrap servers', 'bootstrap.servers', 'bootstrap'] },
      { figure: F.boot, see: ['metadata', 'advertised-listener'], lessons: ['start'] }),
    T('advertised-listener', B('Advertised listener', 'Advertised listener'),
      B('The address a broker gives clients to reach it. Bootstrap finds the cluster; the advertised listeners say where to connect next. In the lab it is kafka1:9092 inside Docker and localhost:19092 from your computer.', 'La dirección que un broker les da a los clientes para llegar a él. Bootstrap encuentra el clúster; los advertised listeners dicen dónde conectarse después. En el laboratorio es kafka1:9092 adentro de Docker y localhost:19092 desde tu computadora. En español, «listener anunciado».'),
      null, { en: ['advertised listener', 'advertised listeners'], es: ['advertised listener', 'advertised listeners'] },
      { figure: F.boot, see: ['bootstrap-servers', 'metadata'], lessons: ['start'] }),
    T('segment', B('Segment', 'Segment'),
      B('One file of a partition\'s log on disk. New records go to the last one, the active segment; a segment closes at segment.bytes or after segment.ms, and retention deletes closed segments whole.', 'Un archivo del log de una partición en disco. Los mensajes nuevos van al último, el active segment; un segment se cierra al llegar a segment.bytes o después de segment.ms, y la retention borra segments cerrados enteros. En español, «segmento».'),
      null, { en: ['segment', 'segments'], es: ['segment', 'segments'] },
      { figure: F.seg, see: ['active-segment', 'retention', 'segment-bytes'], lessons: ['retention'] }),
    T('active-segment', B('Active segment', 'Active segment'),
      B('The last segment of a partition, the one that receives new records. Retention deletes only closed segments, and compaction never touches the active one.', 'El último segment de una partición, el que recibe los mensajes nuevos. La retention borra solo segments cerrados, y la compaction nunca toca el activo. En español, «segmento activo».'),
      null, { en: ['active segment'], es: ['active segment'] },
      { figure: F.seg, see: ['segment', 'segment-ms'], lessons: ['retention'] }),
    T('segment-bytes', B('segment.bytes', 'segment.bytes'),
      B('Topic setting: the size at which the active segment closes and a new one opens. 1 GiB by default.', 'Configuración del tópico: el tamaño al que se cierra el active segment y se abre uno nuevo. 1 GiB por defecto.'),
      null, same('segment.bytes'),
      { see: ['segment', 'segment-ms'], lessons: ['retention'] }),
    T('segment-ms', B('segment.ms', 'segment.ms'),
      B('Topic setting: the time after which the active segment closes even if it is not full. 7 days by default.', 'Configuración del tópico: el tiempo después del cual se cierra el active segment aunque no esté lleno. 7 días por defecto.'),
      null, same('segment.ms'),
      { see: ['segment', 'segment-bytes'], lessons: ['retention'] }),
    T('retention', B('Retention', 'Retention'),
      B('How much history a topic keeps. With cleanup.policy=delete, a closed segment goes whole once it is older than retention.ms or the partition is over retention.bytes, whether anyone read it or not.', 'Cuánta historia conserva un tópico. Con cleanup.policy=delete, un segment cerrado se va entero cuando es más viejo que retention.ms o la partición pasa de retention.bytes, lo haya leído alguien o no. En español, «retención».'),
      B('The broker looks for segments to delete every five minutes. Offsets are not renumbered: the log start offset moves forward, and a group that fell behind loses what it had not read.', 'El broker busca segments para borrar cada cinco minutos. Los offsets no se renumeran: el log start offset avanza, y un grupo que quedó atrás pierde lo que no había leído.'),
      { en: ['retention'], es: ['retention'] },
      { figure: F.seg, see: ['retention-ms', 'retention-bytes', 'log-start-offset', 'cleanup-policy'], lessons: ['retention'] }),
    T('retention-ms', B('retention.ms', 'retention.ms'),
      B('Topic setting: how long a closed segment is kept before it is deleted. 7 days by default; -1 means no time limit.', 'Configuración del tópico: cuánto se conserva un segment cerrado antes de borrarlo. 7 días por defecto; -1 quiere decir sin límite de tiempo.'),
      null, same('retention.ms'),
      { figure: F.seg, see: ['retention', 'retention-bytes'], lessons: ['retention'] }),
    T('retention-bytes', B('retention.bytes', 'retention.bytes'),
      B('Topic setting: the most bytes a partition keeps; while it is over, the oldest segment goes. -1, the default, means no size limit.', 'Configuración del tópico: la mayor cantidad de bytes que conserva una partición; mientras la pasa, se va el segment más viejo. -1, el valor por defecto, quiere decir sin límite de tamaño.'),
      null, same('retention.bytes'),
      { see: ['retention', 'retention-ms'], lessons: ['retention'] }),
    T('cleanup-policy', B('cleanup.policy', 'cleanup.policy'),
      B('Topic setting that says how old records go. delete, the default, removes old segments by age or size; compact keeps the latest record of each key; a topic can use both.', 'Configuración del tópico que dice cómo se van los mensajes viejos. delete, el valor por defecto, saca segments viejos por antigüedad o tamaño; compact conserva el último mensaje de cada clave; un tópico puede usar las dos.'),
      null, { en: ['cleanup.policy', 'cleanup policy'], es: ['cleanup.policy', 'política de limpieza'] },
      { see: ['retention', 'compaction'], lessons: ['retention'] }),
    T('compaction', B('Compaction', 'Compaction'),
      B('A cleanup policy that keeps at least the latest record of each key. The log cleaner copies closed segments without the older records of each key; the records that stay keep their offsets and their order.', 'Una política de limpieza que conserva al menos el último mensaje de cada clave. El limpiador del log copia los segments cerrados sin los mensajes viejos de cada clave; los que quedan conservan sus offsets y su orden. En español, «compactación».'),
      B('It happens later, never when a record is written, and never in the active segment. A reader that asks for an offset that is gone gets the next record that is still there.', 'Pasa después, nunca al escribir el mensaje, y nunca en el active segment. Quien pide un offset que ya no está recibe el próximo mensaje que sigue ahí.'),
      { en: ['compaction', 'compacted', 'cleaner', 'log cleaner'], es: ['compaction', 'compactado', 'compactada', 'limpiador', 'limpiador del log'] },
      { figure: F.comp, see: ['tombstone', 'cleanup-policy', 'active-segment'], lessons: ['compaction'] }),
    T('tombstone', B('Tombstone', 'Tombstone'),
      B('A record with a key and a null value. In a compacted topic it deletes that key: the cleaner later removes the older records of the key, and the tombstone itself after delete.retention.ms.', 'Un mensaje con clave y valor null. En un tópico compactado borra esa clave: después el limpiador saca los mensajes viejos de esa clave, y el tombstone mismo pasado delete.retention.ms.'),
      null, same('tombstone', 'tombstones'),
      { figure: F.comp, see: ['compaction', 'delete-retention-ms'], lessons: ['compaction'] }),
    T('delete-retention-ms', B('delete.retention.ms', 'delete.retention.ms'),
      B('Topic setting of compacted topics: how long a tombstone stays readable before the cleaner removes it, one day by default. A reader that rebuilds its state from offset 0 must finish within it to see every delete.', 'Configuración de los tópicos compactados: cuánto queda legible un tombstone antes de que el limpiador lo saque, un día por defecto. Quien reconstruye su estado desde el offset 0 tiene que terminar dentro de ese tiempo para ver cada borrado.'),
      null, same('delete.retention.ms'),
      { figure: F.comp, see: ['tombstone', 'compaction'], lessons: ['compaction'] }),
    T('consumer-group', B('Consumer group', 'Consumer group'),
      B('Consumers that share a group.id and split the partitions of a topic: each partition goes to one member at a time. Different groups read the same records independently, each with its own committed offsets.', 'Consumidores que comparten un group.id y se reparten las particiones de un tópico: cada partición va a un solo miembro a la vez. Grupos distintos leen los mismos mensajes sin depender uno de otro, cada uno con sus committed offsets. En español, «grupo de consumidores».'),
      B('A group with more members than partitions leaves some members idle. The group coordinator tracks the members and runs the rebalances.', 'Un grupo con más miembros que particiones deja miembros sin trabajo. El group coordinator sigue a los miembros y lleva los rebalances.'),
      { en: ['consumer group', 'consumer groups', 'group', 'groups'], es: ['consumer group', 'consumer groups', 'grupo', 'grupos'] },
      { skip: { en: ['group of records', 'groups records'], es: ['grupo de mensajes'] }, figure: F.groups, see: ['group-id', 'partition-owner', 'rebalance', 'committed-offset', 'group-coordinator'], lessons: ['consumer-groups'] }),
    T('partition-owner', B('Owner of a partition', 'Dueño de una partición'),
      B('Inside a consumer group, the member that has a partition assigned: the only one of that group that reads it. Each partition has one owner per group at a time; another group has its own.', 'Adentro de un consumer group, el miembro que tiene asignada una partición: el único de ese grupo que la lee. Cada partición tiene un solo dueño por grupo a la vez; otro grupo tiene el suyo.'),
      B('The owner reads the partition in order and commits its offsets. A member can own several partitions, but a partition never has two owners in the same group. In a rebalance a partition can change owner, and the new one starts at the committed offset.', 'El dueño lee la partición en orden y confirma sus offsets. Un miembro puede ser dueño de varias particiones, pero una partición nunca tiene dos dueños en el mismo grupo. En un rebalance una partición puede cambiar de dueño, y el nuevo empieza en el committed offset.'),
      { en: ['owner of a partition', 'owner', 'owners'], es: ['dueño de una partición', 'dueño', 'dueños'] },
      { skip: { en: ['needs an owner', 'an owner and a way', 'the owner wants'], es: ['es dueño del consumidor', 'un dueño y una forma', 'el dueño quiere'] }, figure: F.groups, see: ['consumer-group', 'rebalance', 'committed-offset'], lessons: ['consumer-groups'] }),
    T('group-id', B('group.id', 'group.id'),
      B('Consumer setting that names the group a consumer joins. Same group.id: the partitions are split. Another group.id: a separate reader of the whole topic, with its own offsets.', 'Configuración del consumidor que nombra el grupo al que se suma. Mismo group.id: se reparten las particiones. Otro group.id: otro lector de todo el tópico, con sus propios offsets.'),
      null, { en: ['group.id', 'group ID', 'group IDs'], es: ['group.id', 'ID de grupo', 'IDs de grupo'] },
      { figure: F.groups, see: ['consumer-group', 'committed-offset'], lessons: ['consumer-groups'] }),
    T('partition-assignment-strategy', B('partition.assignment.strategy', 'partition.assignment.strategy'),
      B('Consumer setting with the assignors that decide which member gets which partitions in the classic protocol. The default list is Range, then CooperativeSticky.', 'Configuración del consumidor con los asignadores que deciden qué miembro se queda con qué particiones en el protocolo clásico. La lista por defecto es Range y después CooperativeSticky.'),
      null, same('partition.assignment.strategy'),
      { figure: F.reb, see: ['rebalance', 'classic-protocol'], lessons: ['rebalances'] }),
    T('rebalance', B('Rebalance', 'Rebalance'),
      B('The group splits its partitions again because a member joined, left or failed, or the topic changed. The new owner of each partition starts at its committed offset, so what was read and not committed is read again.', 'El grupo vuelve a repartir sus particiones porque un miembro entró, salió o cayó, o porque cambió el tópico. El dueño nuevo de cada partición empieza en su committed offset, así que lo que se leyó y no se confirmó se vuelve a leer. En español, «rebalanceo».'),
      B('A member that gives up a partition can commit first, in its rebalance callback. A rebalance starts when heartbeats stop for session.timeout.ms, or when a member does not call poll() within max.poll.interval.ms and leaves.', 'Un miembro que deja una partición puede confirmar antes, en su callback de rebalance. Un rebalance arranca cuando faltan heartbeats durante session.timeout.ms, o cuando un miembro no llama a poll() dentro de max.poll.interval.ms y se va.'),
      { en: ['rebalance', 'rebalances', 'rebalancing', 'rebalanced'], es: ['rebalance', 'rebalances', 'rebalancear', 'rebalancea'] },
      { figure: F.reb, see: ['heartbeat', 'max-poll-interval-ms', 'committed-offset', 'partition-assignment-strategy'], lessons: ['rebalances'] }),
    T('group-coordinator', B('Group coordinator', 'Group coordinator'),
      B('A role of one broker for each group: it tracks the members, runs the rebalances and stores the group\'s committed offsets in __consumer_offsets.', 'Un rol de un broker para cada grupo: sigue a los miembros, lleva los rebalances y guarda los committed offsets del grupo en __consumer_offsets. En español, «coordinador del grupo».'),
      null, { en: ['group coordinator'], es: ['group coordinator'] },
      { see: ['consumer-group', 'consumer-offsets', 'heartbeat'], lessons: ['rebalances'] }),
    T('heartbeat', B('Heartbeat', 'Heartbeat'),
      B('A small request that each member sends to the group coordinator to say it is alive, every 3 seconds by default (heartbeat.interval.ms). Without heartbeats for session.timeout.ms, the member is removed.', 'Un aviso chico que cada miembro le manda al group coordinator para decir que está vivo, cada 3 segundos por defecto (heartbeat.interval.ms). Sin heartbeats durante session.timeout.ms, el miembro queda afuera. En español, «latido».'),
      B('Heartbeats come from a background thread: they show that the process lives, not that it makes progress. Progress is what max.poll.interval.ms watches.', 'Los heartbeats salen de un hilo aparte: muestran que el proceso vive, no que avanza. El avance es lo que vigila max.poll.interval.ms.'),
      { en: ['heartbeat', 'heartbeats'], es: ['heartbeat', 'heartbeats'] },
      { figure: F.hb, see: ['session-timeout-ms', 'heartbeat-interval-ms', 'rebalance'], lessons: ['rebalances'] }),
    T('heartbeat-interval-ms', B('heartbeat.interval.ms', 'heartbeat.interval.ms'),
      B('Consumer setting: the time between heartbeats, 3 seconds by default, ideally no more than a third of session.timeout.ms. Classic protocol only.', 'Configuración del consumidor: el tiempo entre heartbeats, 3 segundos por defecto, idealmente no más de un tercio de session.timeout.ms. Solo en el protocolo clásico.'),
      null, same('heartbeat.interval.ms'),
      { figure: F.hb, see: ['heartbeat', 'session-timeout-ms'], lessons: ['rebalances'] }),
    T('session-timeout-ms', B('session.timeout.ms', 'session.timeout.ms'),
      B('Consumer setting: how long the coordinator waits without heartbeats before it removes a member and rebalances, 45 seconds by default. Classic protocol only; with the consumer protocol, the broker sets it.', 'Configuración del consumidor: cuánto espera el coordinador sin heartbeats antes de sacar a un miembro y rebalancear, 45 segundos por defecto. Solo en el protocolo clásico; con el protocolo consumer, lo fija el broker.'),
      null, same('session.timeout.ms'),
      { figure: F.hb, see: ['heartbeat', 'rebalance', 'classic-protocol'], lessons: ['rebalances'] }),
    T('max-poll-interval-ms', B('max.poll.interval.ms', 'max.poll.interval.ms'),
      B('Consumer setting: the longest time between two calls to poll(), 5 minutes by default. A member that takes longer leaves the group and its partitions go to others, even though it is alive.', 'Configuración del consumidor: el tiempo máximo entre dos llamadas a poll(), 5 minutos por defecto. Un miembro que tarda más sale del grupo y sus particiones pasan a otros, aunque esté vivo.'),
      B('Slow processing looks like a crash. Ask for fewer records per poll() with max.poll.records, or allow a longer interval.', 'Procesar lento se ve igual que caerse. Pedí menos mensajes por poll() con max.poll.records, o permití un intervalo más largo.'),
      same('max.poll.interval.ms'),
      { see: ['poll', 'rebalance', 'heartbeat'], lessons: ['consumer-loop'] }),
    T('poll', B('poll', 'poll'),
      B('The consumer call that asks the brokers for the next records of its partitions. Kafka never pushes records: a consumer reads at its own pace, and its rebalance callbacks run inside poll().', 'La llamada del consumidor que les pide a los brokers los próximos mensajes de sus particiones. Kafka nunca empuja mensajes: un consumidor lee a su ritmo, y sus callbacks de rebalance corren dentro de poll().'),
      null, { en: ['poll', 'poll()', 'polls'], es: ['poll', 'poll()'] },
      { skip: { en: ['polls the unsent'], es: [] }, see: ['consumer', 'max-poll-interval-ms', 'seek'], lessons: ['consumer-loop'] }),
    T('committed-offset', B('Committed offset', 'Committed offset'),
      B('A group\'s bookmark in a partition: the offset of the next record to read. The group coordinator keeps it in __consumer_offsets, and a member resumes there after a restart or a rebalance.', 'El señalador de un grupo en una partición: el offset del próximo mensaje a leer. El group coordinator lo guarda en __consumer_offsets, y un miembro retoma ahí después de reiniciar o de un rebalance. En español, «offset confirmado».'),
      B('It says where to resume, not that the work finished. Committing after the effect gives at least once; committing before, at most once.', 'Dice dónde retomar, no que el trabajo terminó. Confirmar después del efecto da at-least-once; confirmar antes, at-most-once.'),
      { en: ['committed offset', 'committed offsets', 'bookmark', 'bookmarks'], es: ['committed offset', 'committed offsets', 'señalador', 'señaladores'] },
      { figure: F.commit, see: ['lag', 'consumer-offsets', 'auto-offset-reset', 'at-least-once'], lessons: ['offsets'] }),
    T('consumer-offsets', B('__consumer_offsets', '__consumer_offsets'),
      B('The internal topic where the group coordinators keep committed offsets. It is compacted, so it keeps the latest committed offset of each group and partition.', 'El tópico interno donde los group coordinators guardan los committed offsets. Es compactado, así que conserva el último committed offset de cada grupo y partición.'),
      null, same('__consumer_offsets'),
      { see: ['committed-offset', 'compaction', 'group-coordinator'], lessons: ['offsets'] }),
    T('lag', B('Lag', 'Lag'),
      B('How far a group is behind in a partition: the log end offset minus its committed offset. A distance in offsets, not in seconds or in business work.', 'Cuánto está atrasado un grupo en una partición: el log end offset menos su committed offset. Una distancia en offsets, no en segundos ni en trabajo de negocio.'),
      B('Gaps left by compaction or by transaction markers make it differ from a count of records.', 'Los huecos que dejan la compaction o los transaction markers hacen que no coincida con una cantidad de mensajes.'),
      same('lag'),
      { figure: F.commit, see: ['log-end-offset', 'committed-offset'], lessons: ['operations'] }),
    T('auto-offset-reset', B('auto.offset.reset', 'auto.offset.reset'),
      B('Consumer setting for a group with no committed offset, or with one that no longer exists: earliest starts at the first record that remains, latest, the default, at the end. A valid committed offset always wins.', 'Configuración del consumidor para un grupo sin committed offset, o con uno que ya no existe: earliest empieza en el primer mensaje que queda, latest, el valor por defecto, en el final. Un committed offset válido siempre gana.'),
      null, same('auto.offset.reset'),
      { see: ['committed-offset', 'log-start-offset'], lessons: ['offsets'] }),
    T('auto-commit', B('Auto-commit', 'Auto-commit'),
      B('The consumer commits its offsets by itself every 5 seconds (enable.auto.commit, true in the Kafka client). Spring\'s listener container turns it off and commits according to its AckMode.', 'El consumidor confirma sus offsets por su cuenta cada 5 segundos (enable.auto.commit, activado en el cliente de Kafka). El contenedor de listeners de Spring lo apaga y confirma según su AckMode.'),
      null, same('auto-commit', 'enable.auto.commit'),
      { see: ['committed-offset', 'ackmode'], lessons: ['consumer-loop'] }),
    T('seek', B('seek', 'seek'),
      B('The consumer call that moves its position in a partition to a given offset: to skip a record that cannot be read, or to read again from an earlier point.', 'La llamada del consumidor que mueve su posición en una partición a un offset dado: para saltear un mensaje que no se puede leer, o para volver a leer desde un punto anterior.'),
      B('It moves the position of this consumer only; the committed offset changes when the group commits.', 'Mueve solo la posición de este consumidor; el committed offset cambia cuando el grupo confirma.'),
      { en: ['seek', 'seeks'], es: ['seek'] },
      { figure: F.dlt, see: ['deserializer', 'committed-offset', 'poll'], lessons: ['errors-retries'] }),
    T('classic-protocol', B('Classic protocol', 'Protocolo clásico'),
      B('The group protocol in which the members run the assignment, with heartbeats and session.timeout.ms set on the client. It is the default of group.protocol; the newer consumer protocol moves the assignment to the broker.', 'El protocolo de grupo en el que los miembros hacen la asignación, con heartbeats y session.timeout.ms fijados en el cliente. Es el valor por defecto de group.protocol; el protocolo consumer, más nuevo, pasa la asignación al broker.'),
      null, { en: ['classic protocol', 'group.protocol'], es: ['protocolo clásico', 'group.protocol'] },
      { see: ['rebalance', 'session-timeout-ms', 'partition-assignment-strategy'], lessons: ['rebalances'] }),
    T('at-most-once', B('At most once', 'At-most-once'),
      B('Commit before the effect: a crash in between loses the effect, so a record can be processed zero times.', 'Confirmar antes del efecto: una caída en el medio pierde el efecto, así que un mensaje puede procesarse cero veces. En español, «como máximo una vez».'),
      null, { en: ['at most once', 'at-most-once'], es: ['at-most-once'] },
      { figure: F.deliv, see: ['at-least-once', 'committed-offset'], lessons: ['delivery'] }),
    T('at-least-once', B('At least once', 'At-least-once'),
      B('Commit after the effect: a crash in between repeats the effect after the restart. Effects must be safe to repeat, usually by event ID.', 'Confirmar después del efecto: una caída en el medio repite el efecto después de reiniciar. Los efectos tienen que poder repetirse sin daño, en general por ID de evento. En español, «al menos una vez».'),
      null, { en: ['at least once', 'at-least-once'], es: ['at-least-once'] },
      { figure: F.deliv, see: ['at-most-once', 'exactly-once', 'idempotence', 'event-id'], lessons: ['delivery'] }),
    T('exactly-once', B('Exactly once', 'Exactly-once'),
      B('Each input changes the output once. Kafka gives it from Kafka to Kafka: output records and input offsets commit in one transaction. An email or a payment stays outside it.', 'Cada entrada cambia la salida una sola vez. Kafka lo da de Kafka a Kafka: los mensajes de salida y los offsets de entrada se confirman en una transacción. Un correo o un pago quedan afuera. En español, «exactamente una vez».'),
      null, { en: ['exactly once', 'exactly-once'], es: ['exactly-once'] },
      { figure: F.txn, see: ['transaction', 'at-least-once'], lessons: ['transactions'] }),
    T('transaction', B('Transaction', 'Transacción'),
      B('Records written to several partitions, and the consumer offsets, that commit or abort together. Readers with read_committed see them only after the commit.', 'Mensajes escritos en varias particiones, y los offsets del consumidor, que se confirman o se abortan juntos. Quien lee con read_committed los ve recién después del commit.'),
      B('A Kafka transaction covers Kafka only: a database, an email or a payment cannot join it.', 'Una transacción de Kafka cubre solo Kafka: una base de datos, un correo o un pago no pueden sumarse.'),
      { en: ['transaction', 'transactions', 'transactional'], es: ['transacción', 'transacciones', 'transaccional'] },
      { skip: { en: ['database transaction', 'transaction of its own database'], es: ['transacción de base de datos', 'transacción de base', 'transacción de su propia base'] }, figure: F.txn, see: ['transactional-id', 'transaction-coordinator', 'read-committed', 'exactly-once'], lessons: ['transactions'] }),
    T('transactional-id', B('transactional.id', 'transactional.id'),
      B('Producer setting: a stable name for a transactional producer. initTransactions with it fences any older instance with the same ID, so a zombie cannot write.', 'Configuración del productor: un nombre estable para un productor transaccional. initTransactions con ese nombre excluye cualquier instancia anterior con el mismo ID, así que un zombi no puede escribir.'),
      null, same('transactional.id'),
      { see: ['fencing', 'transaction', 'transaction-coordinator'], lessons: ['transactions'] }),
    T('fencing', B('Fencing', 'Fencing'),
      B('When an instance starts with the same transactional.id, the coordinator rejects the older one: a zombie that may still be running cannot write any more.', 'Cuando arranca una instancia con el mismo transactional.id, el coordinador rechaza la anterior: un zombi que quizás sigue corriendo ya no puede escribir. En español, «exclusión».'),
      null, { en: ['fencing', 'fences', 'fenced'], es: ['fencing', 'excluye'] },
      { see: ['transactional-id', 'transaction-coordinator'], lessons: ['transactions'] }),
    T('transaction-coordinator', B('Transaction coordinator', 'Transaction coordinator'),
      B('A role of one broker for each transactional.id: it registers the producer, fences older instances, keeps the state in __transaction_state and writes the commit or abort markers.', 'Un rol de un broker para cada transactional.id: registra al productor, excluye instancias anteriores, guarda el estado en __transaction_state y escribe los marcadores de commit o abort. En español, «coordinador de transacciones».'),
      null, { en: ['transaction coordinator'], es: ['transaction coordinator'] },
      { see: ['transaction', 'transaction-marker', 'transaction-state'], lessons: ['transactions'] }),
    T('transaction-state', B('__transaction_state', '__transaction_state'),
      B('The internal topic where the transaction coordinators keep the state of each transactional.id and of its open transaction.', 'El tópico interno donde los transaction coordinators guardan el estado de cada transactional.id y de su transacción abierta.'),
      null, same('__transaction_state'),
      { see: ['transaction-coordinator'], lessons: ['transactions'] }),
    T('transaction-marker', B('Transaction marker', 'Transaction marker'),
      B('The control record that the coordinator writes in each partition of a transaction to say commit or abort. Control means that Kafka writes it for itself: no consumer receives it. It takes an offset, so offsets have gaps that are not records.', 'El control record que el coordinador escribe en cada partición de una transacción para decir commit o abort. De control quiere decir que Kafka lo escribe para sí misma: ningún consumidor lo recibe. Ocupa un offset, así que los offsets tienen huecos que no son mensajes. En español, «marcador de transacción».'),
      null, { en: ['transaction marker', 'transaction markers', 'control records', 'control record', 'commit or abort markers', 'commit markers', 'commit marker', 'markers', 'marker'], es: ['transaction marker', 'transaction markers', 'control records', 'control record', 'marcadores de commit o abort', 'marcadores de confirmación', 'marcadores', 'marcador'] },
      { figure: F.txn, see: ['transaction', 'last-stable-offset'], lessons: ['transactions'] }),
    T('read-committed', B('read_committed', 'read_committed'),
      B('A consumer isolation.level that shows the records of a transaction only after its commit, and never those of an aborted one. The default, read_uncommitted, shows everything.', 'Un isolation.level del consumidor que muestra los mensajes de una transacción recién después de su commit, y nunca los de una abortada. El de por defecto, read_uncommitted, muestra todo.'),
      B('A read_committed consumer reads up to the last stable offset: an open transaction holds back the records after it.', 'Un consumidor read_committed lee hasta el last stable offset: una transacción abierta frena los mensajes que vienen después.'),
      same('read_committed', 'isolation.level'),
      { figure: F.txn, see: ['last-stable-offset', 'transaction'], lessons: ['transactions'] }),
    T('last-stable-offset', B('Last stable offset', 'Last stable offset'),
      B('The first offset of a partition that belongs to a transaction still open. A read_committed consumer reads only below it, so an open transaction holds back what comes after it.', 'El primer offset de una partición que pertenece a una transacción todavía abierta. Un consumidor read_committed lee solo por debajo, así que una transacción abierta frena lo que viene después. En español, «último offset estable».'),
      null, { en: ['last stable offset', 'LSO'], es: ['last stable offset', 'LSO'] },
      { figure: F.txn, see: ['read-committed', 'high-watermark'], lessons: ['transactions'] }),
    T('dead-letter-topic', B('Dead letter topic', 'Dead letter topic'),
      B('A topic where an application copies the records it cannot process, so their partition can go on and someone can look at them later.', 'Un tópico donde una aplicación copia los mensajes que no puede procesar, para que su partición siga avanzando y alguien los pueda mirar después. En español, «tópico de mensajes muertos».'),
      B('The consumer client has none built in: the application writes it, or a framework does, such as Spring Kafka or Kafka Connect. Tolerating errors without one loses records in silence.', 'El cliente consumidor no trae uno: lo escribe la aplicación, o un framework como Spring Kafka o Kafka Connect. Tolerar errores sin uno pierde mensajes en silencio.'),
      { en: ['dead letter topic', 'dead letter topics'], es: ['dead letter topic', 'dead letter topics'] },
      { figure: F.dlt, see: ['deserializer', 'seek'], lessons: ['errors-retries'] }),
    T('event-id', B('Event ID', 'ID de evento'),
      B('A stable business identity written with the event, such as outbox-E42. It survives retries and copies, so a reader can apply each event once; an offset cannot do that.', 'Una identidad de negocio estable que se escribe con el evento, como outbox-E42. Sobrevive a reintentos y copias, así que quien lee puede aplicar cada evento una vez; un offset no puede.'),
      null, { en: ['event ID', 'event IDs'], es: ['ID de evento', 'IDs de evento', 'ID del evento', 'ID propio'] },
      { figure: F.outbox, see: ['idempotence', 'outbox', 'at-least-once'], lessons: ['idempotence'] }),
    T('outbox', B('Outbox', 'Outbox'),
      B('A table where the application writes the event in the same database transaction as the business change. A relay publishes it to Kafka later, at least once, so the event ID makes repeats harmless.', 'Una tabla donde la aplicación escribe el evento en la misma transacción de base de datos que el cambio de negocio. Un relay lo publica en Kafka después, at-least-once, así que el ID del evento vuelve inofensivas las repeticiones.'),
      null, same('outbox'),
      { figure: F.outbox, see: ['event-id', 'cdc', 'at-least-once'], lessons: ['cdc-outbox'] }),
    T('cdc', B('CDC', 'CDC'),
      B('Change data capture: reading the change log of a database to publish its changes as events, for example with Debezium. It can relay an outbox table without polling it.', 'Captura de cambios de datos: leer el registro de cambios de una base de datos para publicar sus cambios como eventos, por ejemplo con Debezium. Puede retransmitir una tabla de outbox sin consultarla.'),
      null, { en: ['CDC', 'change data capture'], es: ['CDC', 'captura de cambios de datos'] },
      { see: ['outbox', 'kafka-connect'], lessons: ['cdc-outbox'] }),
    T('kafka-streams', B('Kafka Streams', 'Kafka Streams'),
      B('A Java library for processing topics inside your own application. A program is a topology of steps, such as filter, groupByKey and count, with local state backed by changelog topics.', 'Una biblioteca Java para procesar tópicos adentro de tu propia aplicación. Un programa es una topología de pasos, como filter, groupByKey y count, con estado local respaldado por tópicos changelog.'),
      B('Its application.id names its group and its internal topics, and it can run with exactly once inside Kafka.', 'Su application.id nombra su grupo y sus tópicos internos, y puede correr con exactly-once dentro de Kafka.'),
      same('Kafka Streams'),
      { figure: F.stream, see: ['topology', 'kstream', 'ktable', 'state-store', 'application-id'], lessons: ['streams'] }),
    T('topology', B('Topology', 'Topología'),
      B('The chain of steps that a Kafka Streams application runs: the topics it reads, what it does with each record, and the topics it writes. You describe it in your code, and your application runs it.', 'La cadena de pasos que corre una aplicación de Kafka Streams: los tópicos que lee, qué hace con cada mensaje y los tópicos que escribe. La describís en tu código, y la corre tu aplicación.'),
      null, { en: ['topology', 'topologies'], es: ['topología', 'topologías'] },
      { see: ['kafka-streams', 'kstream', 'repartition-topic'], lessons: ['streams'] }),
    T('kstream', B('KStream', 'KStream'),
      B('In Kafka Streams, a sequence of events: each record is a new fact, and two records with the same key are two events.', 'En Kafka Streams, una secuencia de eventos: cada mensaje es un hecho nuevo, y dos mensajes con la misma clave son dos eventos.'),
      null, same('KStream'),
      { figure: F.stream, see: ['ktable', 'kafka-streams'], lessons: ['streams'] }),
    T('ktable', B('KTable', 'KTable'),
      B('In Kafka Streams, a table built from a keyed stream: each record updates the row of its key, and a null value deletes it.', 'En Kafka Streams, una tabla armada a partir de un stream con clave: cada mensaje actualiza la fila de su clave, y un valor null la borra.'),
      null, same('KTable'),
      { figure: F.stream, see: ['kstream', 'compaction', 'state-store'], lessons: ['streams'] }),
    T('state-store', B('State store', 'State store'),
      B('The local storage of a Kafka Streams task, on its own disk, for counts, aggregations or joins. Every change also goes to a changelog topic, so a lost store can be rebuilt.', 'El almacenamiento local de una tarea de Kafka Streams, en su propio disco, para conteos, agregaciones o joins. Cada cambio también va a un tópico changelog, así un store perdido se puede reconstruir. En español, «almacén de estado».'),
      null, { en: ['state store', 'state stores', 'store'], es: ['state store', 'state stores', 'store'] },
      { figure: F.stream, see: ['changelog', 'kafka-streams'], lessons: ['streams'] }),
    T('repartition-topic', B('Repartition topic', 'Repartition topic'),
      B('A topic that Kafka Streams creates when you change the key of the records and then group or join them. A new key does not move a record from its partition, so it writes them there with that key and reads them back: those of one key are together, and one instance adds them up.', 'Un tópico que Kafka Streams crea cuando cambiás la clave de los mensajes y después los agrupás o hacés un join. Una clave nueva no mueve un mensaje de su partición, así que los escribe ahí con esa clave y los vuelve a leer: los de una misma clave quedan juntos, y una sola instancia los suma. En español, «tópico de reparticionado».'),
      B('It costs one more write and one more read of each record. With the key that the records already had, or after filter or mapValues, which do not touch it, there is none.', 'Cuesta una escritura y una lectura más de cada mensaje. Con la clave que los mensajes ya tenían, o después de filter o mapValues, que no la tocan, no hay ninguno.'), { en: ['repartition topic', 'repartition topics'], es: ['repartition topic', 'repartition topics'] },
      { figure: F.repartition, see: ['kafka-streams', 'key', 'partition', 'co-partitioning'], lessons: ['streams'] }),
    T('changelog', B('Changelog', 'Changelog'),
      B('A compacted topic that records every change of a state store, so the store can be rebuilt on another machine.', 'Un tópico compactado que registra cada cambio de un state store, para que el store se pueda reconstruir en otra máquina.'),
      null, { en: ['changelog', 'changelogs', 'changelog topic', 'changelog topics'], es: ['changelog', 'changelogs', 'tópico changelog', 'tópicos changelog'] },
      { figure: F.stream, see: ['state-store', 'compaction'], lessons: ['streams'] }),
    T('aggregate', B('aggregate', 'aggregate'),
      B('The Kafka Streams step that folds the records of each key into one value, such as a total. It starts from an initializer, and its result can be of another type than the records: text comes in, a number comes out.', 'El paso de Kafka Streams que junta los mensajes de cada clave en un solo valor, como un total. Arranca de un initializer, y su resultado puede ser de otro tipo que los mensajes: entra texto, sale un número. En español, «agregar».'),
      B('count and reduce are shorter versions of it. The values are kept in a state store.', 'count y reduce son versiones más cortas. Los valores se guardan en un state store.'), same('aggregate', 'aggregate()'),
      { see: ['initializer', 'reduce', 'state-store', 'repartition-topic'], lessons: ['streams-state'] }),
    T('initializer', B('Initializer', 'Initializer'),
      B('The value from which an aggregate starts for a key it had never seen: 0 for a total.', 'El valor desde el que arranca un aggregate para una clave que nunca había visto: 0 para un total. En español, «inicializador».'),
      null, same('initializer'),
      { see: ['aggregate'], lessons: ['streams-state'] }),
    T('reduce', B('reduce', 'reduce'),
      B('The Kafka Streams step that joins the values of each key two at a time, and gives back a value of the same type. The first value of a key is where it starts, so it has no initializer.', 'El paso de Kafka Streams que junta de a dos los valores de cada clave, y devuelve un valor del mismo tipo. Arranca del primer valor de la clave, así que no tiene initializer.'),
      null, same('reduce', 'reduce()'),
      { skip: { en: ['Reduce many records', 'Reduce the lag'], es: ['reduce los rebalances'] }, see: ['aggregate'], lessons: ['streams-state'] }),
    T('join', B('Join', 'Join'),
      B('The Kafka Streams step that completes the records of one stream with those of a table, or of another stream, by their key: an order with the name of its customer.', 'El paso de Kafka Streams que completa los mensajes de un stream con los de una tabla, o de otro stream, por su clave: un pedido con el nombre de su cliente. En español, «unión».'),
      B('With a table, only a record of the stream triggers it. With another stream, both have to fall inside a window.', 'Con una tabla, lo dispara solo un mensaje del stream. Con otro stream, los dos tienen que caer adentro de una ventana.'), { en: ['join', 'join()'], es: ['join', 'joins', 'join()'] },
      { skip: { en: ['another team join', 'does not join', 'Join, leave', 'members join', 'Transform, join and aggregate'] }, see: ['co-partitioning', 'globalktable', 'ktable', 'window'], lessons: ['streams-state'] }),
    T('co-partitioning', B('Co-partitioning', 'Co-partitioning'),
      B('Two topics with the same key, the same number of partitions and the same partitioner. So the records of one key are in the same partition number in both, and one task reads them together. A join needs it, unless the table is a GlobalKTable.', 'Dos tópicos con la misma clave, la misma cantidad de particiones y el mismo partitioner. Así los mensajes de una clave están en el mismo número de partición en los dos, y una sola tarea los lee juntos. Un join lo necesita, salvo que la tabla sea una GlobalKTable. En español, «co-particionado».'),
      B('Kafka Streams checks the number of partitions when it starts. It cannot check the partitioner.', 'Kafka Streams revisa la cantidad de particiones cuando arranca. El partitioner no lo puede revisar.'), { en: ['co-partitioning', 'co-partitioned'], es: ['co-partitioning'] },
      { see: ['join', 'partitioner', 'globalktable'], lessons: ['streams-state'] }),
    T('globalktable', B('GlobalKTable', 'GlobalKTable'),
      B('A table that every instance of the application keeps whole, with all the partitions of its topic. A join with it needs no co-partitioning; in return, it takes more disk and more reading.', 'Una tabla que cada instancia de la aplicación guarda entera, con todas las particiones de su tópico. Un join con ella no necesita co-partitioning; a cambio, ocupa más disco y hay que leer más.'),
      null, same('GlobalKTable'),
      { see: ['ktable', 'join', 'co-partitioning'], lessons: ['streams-state'] }),
    T('interactive-query', B('Interactive query', 'Interactive query'),
      B('A read of a state store from your own code, without an output topic. It is read only, and each instance answers only for the keys of its partitions.', 'Una lectura de un state store desde tu propio código, sin un tópico de salida. Es de solo lectura, y cada instancia contesta solo por las claves de sus particiones. En español, «consulta interactiva».'),
      null, { en: ['interactive query', 'interactive queries'], es: ['interactive query', 'interactive queries'] },
      { see: ['state-store', 'kafka-streams'], lessons: ['streams-state'] }),
    T('window', B('Window', 'Ventana'),
      B('A time bucket for an aggregation, such as a count every 10 seconds. Kafka Streams puts each record in a window by its timestamp, and closes the window by stream time plus grace.', 'Un tramo de tiempo para una agregación, como un conteo cada 10 segundos. Kafka Streams pone cada mensaje en una ventana según su timestamp, y cierra la ventana según el stream time más el grace period.'),
      null, { en: ['window', 'windows'], es: ['ventana', 'ventanas'] },
      { skip: { en: ['crash window'], es: ['ventana de falla', 'ventana de caída'] }, figure: F.window, see: ['grace', 'stream-time', 'timestamp'], lessons: ['time-windows'] }),
    T('grace', B('Grace', 'Grace period'),
      B('How late a record may arrive after its window ends, measured in stream time, and still count. After the grace period the window closes and later records are dropped.', 'Cuánto puede llegar tarde un mensaje después del final de su ventana, medido en stream time, y todavía contar. Pasado el grace period, la ventana se cierra y los mensajes más tardíos se descartan. En español, «período de gracia».'),
      null, { en: ['grace'], es: ['grace period'] },
      { figure: F.window, see: ['window', 'stream-time'], lessons: ['time-windows'] }),
    T('stream-time', B('Stream time', 'Stream time'),
      B('The clock of Kafka Streams for windows: the largest record timestamp that a task has seen so far. It moves with the data, not with the wall clock, so with no new records a window does not close.', 'El reloj de Kafka Streams para las ventanas: el mayor timestamp de mensaje que vio hasta ahora una tarea. Avanza con los datos, no con el reloj de pared, así que sin mensajes nuevos una ventana no se cierra. En español, «hora del flujo».'),
      null, { en: ['stream time'], es: ['stream time'] },
      { figure: F.window, see: ['window', 'grace', 'timestamp'], lessons: ['time-windows'] }),
    T('application-id', B('application.id', 'application.id'),
      B('The name of a Kafka Streams application. It is also its group.id and the prefix of its internal topics, so it must be unique in the cluster.', 'El nombre de una aplicación de Kafka Streams. Es también su group.id y el prefijo de sus tópicos internos, así que tiene que ser único en el clúster.'),
      null, same('application.id'),
      { see: ['kafka-streams', 'group-id'], lessons: ['streams'] }),
    T('kafka-connect', B('Kafka Connect', 'Kafka Connect'),
      B('A program that comes with Kafka and copies data between Kafka and other systems, with a configuration and no code of yours. It runs in processes apart from the brokers, the Connect workers, which run the connectors and their tasks: source connectors write into Kafka, and sink connectors read from it.', 'Un programa que viene con Kafka y copia datos entre Kafka y otros sistemas, con una configuración y sin código tuyo. Corre en procesos aparte de los brokers, los Connect workers, que ejecutan los connectors y sus tareas: los source connectors escriben en Kafka, y los sink connectors leen de él.'),
      B('Kafka Streams is something else: a library to write a program of yours, which transforms or adds up what is already in Kafka.', 'Kafka Streams es otra cosa: una biblioteca para escribir un programa tuyo, que transforma o suma lo que ya está en Kafka.'), same('Kafka Connect', 'Connect'),
      { figure: F.connect, see: ['connect-worker', 'connector', 'connect-task', 'smt', 'mirrormaker', 'dead-letter-topic'], lessons: ['connect'] }),
    T('connector', B('Connector', 'Connector'),
      B('What Kafka Connect has to copy, and from where to where: a configuration with a name, such as this file into that topic. It runs in a Connect worker and creates the tasks that move the data. It is not a process of its own.', 'Qué tiene que copiar Kafka Connect, y de dónde a dónde: una configuración con un nombre, como este archivo a aquel tópico. Corre en un Connect worker y crea las tareas que mueven los datos. No es un proceso aparte. En español, «conector».'),
      B('The word is used for three things: the plugin, which is the code, such as FileStreamSource; the configuration that uses it; and what runs from it in a Connect worker, reported as RUNNING. RUNNING does not prove that its tasks run. Deleting a connector does not stop the Connect worker.', 'La palabra se usa para tres cosas: el plugin, que es el código, como FileStreamSource; la configuración que lo usa; y lo que corre a partir de ella en un Connect worker, y figura como RUNNING. RUNNING no prueba que corran sus tareas. Borrar un connector no detiene al Connect worker.'), { en: ['connector', 'connectors'], es: ['connector', 'connectors'] },
      { figure: F.connect, see: ['connect-worker', 'connect-task', 'smt', 'kafka-connect'], lessons: ['connect'] }),
    T('connect-worker', B('Connect worker', 'Connect worker'),
      B('The process of Kafka Connect: it is started, it is stopped, and it can crash. The connectors and their tasks run in it. The exam and the documentation often say just worker.', 'El proceso de Kafka Connect: se arranca, se detiene, y se puede caer. Los connectors y sus tareas corren en él. El examen y la documentación muchas veces dicen worker a secas.'),
      B('In standalone mode there is one, and it keeps its state in local files. In distributed mode, several with the same group.id form a cluster and keep the state in Kafka topics: if one falls, the connectors still exist and the others take over the tasks.', 'En modo standalone hay uno, y guarda su estado en archivos locales. En modo distribuido, varios con el mismo group.id forman un clúster y guardan el estado en tópicos de Kafka: si uno se cae, los connectors siguen existiendo y los demás toman las tareas.'), { en: ['Connect worker', 'Connect workers'], es: ['Connect worker', 'Connect workers'] },
      { figure: F.connect, see: ['connector', 'connect-task', 'kafka-connect'], lessons: ['connect', 'connect-deploy'] }),
    T('connect-task', B('Connect task', 'Tarea de Connect'),
      B('The part of Kafka Connect that moves the data: it reads the other system and writes to Kafka, or the other way. A connector creates its tasks, and each one runs in a Connect worker and can fail on its own.', 'La parte de Kafka Connect que mueve los datos: lee el otro sistema y escribe en Kafka, o al revés. Un connector crea sus tareas, y cada una corre en un Connect worker y puede fallar por su cuenta.'),
      B('tasks.max is a ceiling: the connector creates as many as it can share out. A failed task stays FAILED until someone restarts it.', 'tasks.max es un techo: el connector crea las que puede repartir. Una tarea que falló queda en FAILED hasta que alguien la reinicia.'), { en: ['Connect task', 'Connect tasks', 'task 0'], es: ['tarea de Connect', 'tareas de Connect', 'tarea 0'] },
      { figure: F.connect, see: ['connector', 'connect-worker'], lessons: ['connect', 'connect-deploy'] }),
    T('source', B('Source', 'Source'),
      B('What brings data into Kafka from another system: a file, a database. It is always named from the side of Kafka. In Kafka Connect, a source connector reads the other system and writes to a topic.', 'Lo que trae datos a Kafka desde otro sistema: un archivo, una base de datos. Se nombra siempre desde el lado de Kafka. En Kafka Connect, un source connector lee el otro sistema y escribe en un tópico. En español, «origen».'),
      B('It has to remember how far it read in the other system: a line of the file, a position in the log of the database. That place is its source offset, and it is not a Kafka offset.', 'Tiene que recordar hasta dónde leyó en el otro sistema: una línea del archivo, una posición en el log de la base. Ese lugar es su source offset, y no es un offset de Kafka.'),
      same('source', 'sources', 'source connector', 'source connectors', 'file source', 'source offset', 'source offsets'),
      { skip: { en: ['source file', 'source code', 'source walkthrough', 'open source', 'read the source', 'inspect the source', 'ship with the source', 'client source', 'entire source', 'primary source', 'its source'], es: ['open source'] }, figure: F.sides, see: ['sink', 'connector', 'kafka-connect'], lessons: ['connect'] }),
    T('sink', B('Sink', 'Sink'),
      B('Where the data ends up outside Kafka: whatever reads a topic and writes to a database, a file or another system. It is always named from the side of Kafka. In Kafka Connect, a sink connector does it.', 'Adonde van a parar los datos afuera de Kafka: lo que lee un tópico y escribe en una base, un archivo u otro sistema. Se nombra siempre desde el lado de Kafka. En Kafka Connect lo hace un sink connector. En español, «destino».'),
      B('Inside it is a consumer, with its group and its committed offsets. The word is also used for any code of yours that reads a record and does something outside. An idempotent sink does it once even if the record arrives twice: it stores the event ID together with the effect.', 'Por dentro es un consumidor, con su grupo y sus committed offsets. La palabra se usa también para cualquier código tuyo que lee un mensaje y hace algo afuera. Un sink idempotente lo hace una sola vez aunque el mensaje llegue dos veces: guarda el ID del evento junto con el efecto.'),
      { en: ['sink', 'sinks', 'sink connector', 'sink connectors', 'idempotent sink', 'sink task'], es: ['sink', 'sinks', 'sink connector', 'sink connectors', 'sink idempotente', 'tarea sink'] },
      { figure: F.sides, see: ['source', 'connector', 'idempotence', 'dead-letter-topic'], lessons: ['connect'] }),
    T('smt', B('SMT', 'SMT'),
      B('Single Message Transform: a small change that Kafka Connect makes to each record on its way: rename a field, hide a card number, add where it came from, send it to another topic. It is set in the configuration of the connector, without writing code.', 'Single Message Transform, transformación de un solo mensaje: un cambio chico que Kafka Connect le hace a cada mensaje en el camino: renombrar un campo, ocultar un número de tarjeta, agregar de dónde vino, mandarlo a otro tópico. Se pone en la configuración del connector, sin escribir código.'),
      B('Single means that it sees one record at a time: it cannot add up, join or remember the previous one; for that there is Kafka Streams. With a source connector it runs before the record is written to Kafka; with a sink connector, after it is read and before it goes out. Several run in the order in which transforms names them, and a predicate limits one to some records. Kafka brings HoistField, InsertField, ReplaceField, MaskField, RegexRouter, Filter and others.', 'Single quiere decir que ve un mensaje por vez: no puede sumar, unir ni acordarse del anterior; para eso está Kafka Streams. Con un source connector corre antes de que el mensaje se escriba en Kafka; con un sink connector, después de leerlo y antes de que salga. Varios corren en el orden en que los nombra transforms, y un predicate limita uno a algunos mensajes. Kafka trae HoistField, InsertField, ReplaceField, MaskField, RegexRouter, Filter y otros.'),
      { en: ['SMT', 'SMTs', 'single message transform', 'single message transforms', 'the transforms', 'two transforms', 'names transforms'], es: ['SMT', 'SMTs', 'single message transform', 'single message transforms', 'las transforms', 'dos transforms', 'nombra transforms'] },
      { figure: F.smt, see: ['connector', 'kafka-connect', 'source', 'sink', 'kafka-streams'], lessons: ['connect-deploy'] }),
    T('mirrormaker', B('MirrorMaker 2', 'MirrorMaker 2'),
      B('A tool built on Kafka Connect that copies topics from one cluster to another. The copy gets its own offsets there: event IDs, not offsets, connect the two.', 'Una herramienta hecha sobre Kafka Connect que copia tópicos de un clúster a otro. La copia recibe allá sus propios offsets: lo que une a los dos son los IDs de evento, no los offsets.'),
      null, same('MirrorMaker 2', 'MirrorMaker'),
      { see: ['kafka-connect', 'cluster'], lessons: ['connect'] }),
    T('kafkatemplate', B('KafkaTemplate', 'KafkaTemplate'),
      B('The class of Spring for Apache Kafka for sending records. send(topic, key, value) hands the record to the producer and returns a future that completes with the topic, partition and offset once the broker acknowledges it.', 'La clase de Spring for Apache Kafka para mandar mensajes. send(topic, key, value) le pasa el mensaje al productor y devuelve un future que se completa con el tópico, la partición y el offset cuando el broker lo confirma.'),
      null, same('KafkaTemplate', 'KafkaTemplate.send', 'KafkaTemplate.send(topic, orderId, event)'),
      { see: ['producer', 'acknowledgment'], lessons: ['spring-java'] }),
    T('kafka-listener', B('@KafkaListener', '@KafkaListener'),
      B('The annotation of Spring for Apache Kafka for a listener method. Spring runs the consumer loop, calls poll() for you and commits the offsets according to the AckMode of its container.', 'La anotación de Spring for Apache Kafka para un método que escucha. Spring corre el loop del consumidor, hace el poll() por vos y confirma los offsets según el AckMode de su contenedor.'),
      null, same('@KafkaListener'),
      { see: ['ackmode', 'consumer-record', 'poll'], lessons: ['spring-java'] }),
    T('ackmode', B('AckMode', 'AckMode'),
      B('The setting of a Spring listener container that says when it commits offsets. AckMode.RECORD commits when the listener returns from each record; AckMode.BATCH, the default, once all the records of a poll() are processed.', 'La configuración de un contenedor de listeners de Spring que dice cuándo confirma los offsets. AckMode.RECORD confirma cuando el listener vuelve de cada mensaje; AckMode.BATCH, el de por defecto, cuando se procesaron todos los mensajes de un poll().'),
      null, same('AckMode', 'AckMode.RECORD'),
      { see: ['kafka-listener', 'auto-commit', 'committed-offset'], lessons: ['spring-java'] }),
    T('consumer-record', B('ConsumerRecord', 'ConsumerRecord'),
      B('The class of the Kafka client for a record that a consumer received: topic, partition, offset, key, value, headers and timestamp.', 'La clase del cliente de Kafka para un mensaje que recibió un consumidor: tópico, partición, offset, clave, valor, headers y timestamp.'),
      null, same('ConsumerRecord'),
      { see: ['record', 'kafka-listener'], lessons: ['spring-java'] }),
    T('schema', B('Schema', 'Schema'),
      B('A contract that defines the structure and the meaning of the data in a key or a value. Producers and consumers agree on it, so a change must stay compatible.', 'Un contrato que define la estructura y el significado de los datos de una clave o de un valor. Productores y consumidores lo acuerdan, así que un cambio tiene que seguir siendo compatible. En español, «esquema».'),
      null, { en: ['schema', 'schemas'], es: ['schema', 'schemas'] },
      { see: ['avro', 'schema-registry', 'backward-compatibility', 'serializer'], lessons: ['schemas'] }),
    T('avro', B('Avro', 'Avro'),
      B('A format that turns data into bytes by following a schema. It writes only the values, without the names of the fields, so the bytes cannot be read without the schema. It is a project of its own: Kafka does not need it.', 'Un formato que convierte datos en bytes siguiendo un schema. Escribe solo los valores, sin los nombres de los campos, así que los bytes no se pueden leer sin el schema. Es un proyecto aparte: Kafka no lo necesita.'),
      B('In Avro, a record is a value with fields, and not a Kafka record. An int can be read as a long, but a string cannot be read as an int.', 'En Avro, un record es un valor con campos, y no un mensaje de Kafka. Un int se puede leer como long, pero un string no se puede leer como int.'), { en: ['Avro'], es: ['Avro'] },
      { see: ['schema', 'schema-id', 'protobuf', 'json-schema'], lessons: ['schemas'] }),
    T('protobuf', B('Protobuf', 'Protobuf'),
      B('A binary format, like Avro, that identifies each field with a number instead of its name. A number must never be given to another field.', 'Un formato binario, como Avro, que identifica cada campo con un número en vez de su nombre. Un número nunca se le puede dar a otro campo.'),
      null, { en: ['Protobuf'], es: ['Protobuf'] },
      { see: ['schema', 'avro', 'json-schema'], lessons: ['schemas'] }),
    T('json-schema', B('JSON Schema', 'JSON Schema'),
      B('A way to say which fields a JSON document has to have, and the type of each one. The data stays plain JSON, with the names of its fields; the schema is kept apart.', 'Una forma de decir qué campos tiene que tener un documento JSON, y el tipo de cada uno. Los datos siguen siendo JSON común, con los nombres de sus campos; el schema se guarda aparte.'),
      null, { en: ['JSON Schema'], es: ['JSON Schema'] },
      { see: ['schema', 'avro', 'protobuf'], lessons: ['schemas'] }),
    T('schema-registry', B('Schema registry', 'Schema registry'),
      B('A service apart from the brokers that keeps the versions of each schema, and checks every new version against a compatibility rule before it accepts it. A value carries only the ID of its schema.', 'Un servicio aparte de los brokers que guarda las versiones de cada schema, y revisa cada versión nueva contra una regla de compatibilidad antes de aceptarla. Un valor lleva solo el ID de su schema. En español, «registro de schemas».'),
      B('It compares schemas, and does not know who reads the topic: what it guarantees is that a program with one version could read the data of the other.', 'Compara schemas, y no sabe quién lee el tópico: lo que garantiza es que un programa con una versión podría leer los datos de la otra.'), { en: ['schema registry', 'schema registries', 'registry'], es: ['schema registry', 'registry'] },
      { see: ['schema', 'subject', 'schema-id', 'backward-compatibility'], lessons: ['schemas'] }),
    T('subject', B('Subject', 'Subject'),
      B('The name under which a schema registry keeps the versions of one schema. By default it is the topic plus -value or -key, like orders-value.', 'El nombre bajo el que un schema registry guarda las versiones de un schema. Por defecto es el tópico más -value o -key, como orders-value.'),
      null, { en: ['subject', 'subjects'], es: ['subject', 'subjects'] },
      { see: ['schema-registry', 'schema'], lessons: ['schemas'] }),
    T('schema-id', B('Schema ID', 'Schema ID'),
      B('The number that a serializer puts in front of each value to say which schema it was written with. The deserializer asks the schema registry for that schema, and then it can read the value.', 'El número que un serializer pone delante de cada valor para decir con qué schema se escribió. El deserializer le pide ese schema al schema registry, y entonces puede leer el valor. En español, «ID del schema».'),
      null, { en: ['schema ID', 'schema IDs'], es: ['schema ID', 'ID del schema'] },
      { see: ['schema-registry', 'serializer', 'deserializer'], lessons: ['schemas'] }),
    T('backward-compatibility', B('Backward compatibility', 'Backward compatibility'),
      B('A program with the new schema can read data written with the old one: it looks back. It lets consumers upgrade first, while old records stay in the topic.', 'Un programa con el schema nuevo puede leer datos escritos con el viejo: mira para atrás. Permite actualizar primero a los consumidores, mientras los mensajes viejos siguen en el tópico. En español, «compatibilidad hacia atrás».'),
      B('Adding a field with a default passes, and so does removing a field. It is the default mode of the schema registry of Confluent.', 'Agregar un campo con valor por defecto pasa, y quitar un campo también. Es el modo por defecto del schema registry de Confluent.'), { en: ['backward compatibility', 'backward compatible', 'BACKWARD'], es: ['backward compatibility', 'BACKWARD'] },
      { see: ['forward-compatibility', 'full-compatibility', 'transitive-compatibility', 'schema'], lessons: ['schemas'] }),
    T('forward-compatibility', B('Forward compatibility', 'Forward compatibility'),
      B('A program that is still on the old schema can read data written with the new one: it looks ahead. It lets producers upgrade first.', 'Un programa que sigue con el schema viejo puede leer datos escritos con el nuevo: mira para adelante. Permite actualizar primero a los productores. En español, «compatibilidad hacia adelante».'),
      B('Adding a field passes: the old program ignores it. Removing one passes only if the old schema gives it a default.', 'Agregar un campo pasa: el programa viejo lo ignora. Quitar uno pasa solo si el schema viejo le da un valor por defecto.'), { en: ['forward compatibility', 'forward compatible', 'FORWARD'], es: ['forward compatibility', 'FORWARD'] },
      { see: ['backward-compatibility', 'full-compatibility', 'schema'], lessons: ['schemas'] }),
    T('full-compatibility', B('Full compatibility', 'Full compatibility'),
      B('Backward and forward compatibility at once: each version can read data written with the other, so producers and consumers can upgrade in any order.', 'Backward y forward compatibility a la vez: cada versión puede leer datos escritos con la otra, así que productores y consumidores se actualizan en cualquier orden. En español, «compatibilidad total».'),
      null, { en: ['full compatibility', 'full compatible', 'FULL'], es: ['full compatibility', 'FULL'] },
      { see: ['backward-compatibility', 'forward-compatibility', 'schema'], lessons: ['schemas'] }),
    T('transitive-compatibility', B('Transitive compatibility', 'Transitive compatibility'),
      B('A check against every earlier version of a schema, and not only the last one: BACKWARD_TRANSITIVE, FORWARD_TRANSITIVE and FULL_TRANSITIVE. It matters to whoever reads a topic from its beginning, where every version may appear.', 'Una revisión contra todas las versiones anteriores de un schema, y no solo contra la última: BACKWARD_TRANSITIVE, FORWARD_TRANSITIVE y FULL_TRANSITIVE. Le importa a quien lee un tópico desde el principio, donde puede aparecer cualquier versión. En español, «compatibilidad transitiva».'),
      null, { en: ['transitive compatibility', 'transitive modes', 'transitive mode'], es: ['transitive compatibility', 'modos transitivos', 'modo transitivo'] },
      { see: ['backward-compatibility', 'schema-registry'], lessons: ['schemas'] }),
    T('acl', B('ACL', 'ACL'),
      B('A rule that allows or denies a principal an operation on a resource, such as reading a topic or writing to it. With authentication, ACLs are what protect the cluster.', 'Una regla que permite o rechaza una operación de un principal sobre un recurso, como leer un tópico o escribir en él. Junto con la autenticación, las ACLs son lo que protege el clúster.'),
      null, same('ACL', 'ACLs'),
      { see: ['cluster'], lessons: ['security'] }),
  ];
})();

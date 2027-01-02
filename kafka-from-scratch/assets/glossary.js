/* The course glossary: one entry per concept, in English and Rioplatense Spanish. The lessons open
   it with G (assets/app.js) and the big picture links every mention of a term in its texts to it
   (assets/big-picture.js): a summary when pointed at, a card when clicked.
   An entry: id; term, the name in each language; short, what it is in one or two sentences, the
   summary of the big picture; more, what follows from it; match, the words that name it in each
   language, its own name among them (a word with a capital letter matches only as written); skip,
   phrases that contain one of those words and mean something else; lessons,
   the lesson that teaches it, by slug; figure, a drawing for the concepts that need one; notes,
   more paragraphs with a title each, such as where a metric is read, and its lines of code if it has any; at, where each big picture
   draws it, from the list AT; rel, how it relates to the others, from RELATIONS; example, for a
   function of Kafka Streams, its code with what goes in and what comes out, from glossary-code.js.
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
  // Three clients, and which of them each quota holds back.
  F.quota = fig((t) => {
    const x = [108, 192, 276], who = [['reports', 'shop'], ['billing', 'shop'], ['reports', 'lab']];
    const row = (y, name, value, held) => label(8, y + 12, name, 'gl-s gl-b') + label(8, y + 24, value, 'gl-s gl-m') + x.map((v, i) => box(v, y, 76, 28, [[held[i] ? t('waits', 'espera') : t('goes on', 'sigue'), 'gl-s']], held[i] ? 'gl-warn' : 'gl-dim')).join('');
    return svg(360, 158,
      label(8, 14, 'client.id', 'gl-s gl-b') + label(8, 28, t('user', 'usuario'), 'gl-s gl-b') + who.map(([c, u], i) => label(x[i] + 38, 14, c, 'gl-s gl-m', 'middle') + label(x[i] + 38, 28, u, 'gl-s gl-m', 'middle')).join('') +
      row(42, t('for a user', 'para un usuario'), 'shop', [1, 1, 0]) + row(80, t('for a client.id', 'para un client.id'), 'reports', [1, 0, 1]) + row(118, t('for both', 'para los dos'), 'shop, reports', [1, 0, 0]));
  }, B('Three clients, all of them over the limit. Which ones each quota holds back.', 'Tres clientes, todos por encima del límite. A cuáles frena cada cuota.'));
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
  // The round trip of the classic protocol: the coordinator asks, the group leader decides.
  F.glead = fig((t) => svg(360, 146,
    box(106, 4, 148, 32, [['group coordinator', 'gl-b'], [t('a broker', 'un broker'), 'gl-s']], 'gl-key') +
    box(8, 92, 108, 34, [[t('member 1', 'miembro 1')], [t('the group leader', 'el líder del grupo'), 'gl-s']], 'gl-hot') + box(128, 92, 104, 34, [t('member 2', 'miembro 2')]) + box(244, 92, 108, 34, [t('member 3', 'miembro 3')]) +
    arrow(124, 38, 32, 90) + label(68, 62, t('1 the members', '1 los miembros'), 'gl-s', 'end') +
    arrow(70, 90, 150, 38, 'gl-ok') + label(114, 78, t('2 the plan', '2 el reparto'), 'gl-s gl-b') +
    arrow(184, 38, 184, 90) + arrow(216, 38, 298, 90) + label(272, 62, t('3 to each one', '3 a cada uno'), 'gl-s') +
    label(62, 141, 'P0', 'gl-s gl-m', 'middle') + label(180, 141, 'P1', 'gl-s gl-m', 'middle') + label(298, 141, 'P2', 'gl-s gl-m', 'middle')),
  B('The coordinator gives the group leader the list of members. The leader works out who gets what and sends it back, and the coordinator hands it out.', 'El coordinador le pasa al líder del grupo la lista de los miembros. El líder calcula quién se queda con qué y lo devuelve, y el coordinador lo reparte.'));
  // The two rounds of a cooperative rebalance: first the partition is let go, then it is given.
  F.coop = fig((t) => {
    const row = (y, name, cells) => label(8, y - 6, name, 'gl-s gl-b') + cells.map(([who, what, cls], i) => box(8 + i * 118, y, 108, 34, [[t(`member ${who}`, `miembro ${who}`)], [what, 'gl-s gl-m']], cls)).join('');
    return svg(360, 174,
      row(18, t('before: member 3 joins', 'antes: entra el miembro 3'), [[1, 'P0, P1', ''], [2, 'P2', ''], [3, '', 'gl-next']]) +
      row(76, t('first rebalance: member 1 lets P1 go', 'primer rebalance: el miembro 1 suelta P1'), [[1, 'P0', 'gl-warn'], [2, 'P2', ''], [3, '', 'gl-next']]) +
      row(134, t('second rebalance: member 3 gets P1', 'segundo rebalance: el miembro 3 recibe P1'), [[1, 'P0', ''], [2, 'P2', ''], [3, 'P1', 'gl-hot']]));
  }, B('P0 and P2 are read all the time: only P1 changes owner. If no partition had to change owner, there would be no second rebalance.', 'P0 y P2 se leen todo el tiempo: solo P1 cambia de dueño. Si ninguna partición tuviera que cambiar de dueño, no habría un segundo rebalance.'));
  // How each assignor deals two topics of three partitions between two members.
  const deal = (rows, c) => fig((t) => svg(360, 16 + 62 * rows.length, rows.map(([name, a, b, cls, note], i) => label(8, 14 + 62 * i, t(...name), 'gl-s gl-b') +
    [a, b].map((x, j) => box(8 + 118 * j, 20 + 62 * i, 110, 34, [[t(`member ${j + 1}`, `miembro ${j + 1}`)], [x, 'gl-s gl-m']], j === 0 ? cls : '')).join('') + label(246, 41 + 62 * i, t(...note), 'gl-s')).join('')), c);
  F.range = deal([[['RangeAssignor: each topic apart', 'RangeAssignor: cada tópico por separado'], 'A0 A1 B0 B1', 'A2 B2', 'gl-warn', ['4 and 2', '4 y 2']], [['the others: all together', 'los demás: todas juntas'], 'A0 A2 B1', 'A1 B0 B2', 'gl-hot', ['3 and 3', '3 y 3']]],
    B('Two topics, A and B, with three partitions each, and two members. In each topic there is one partition left over, and Range gives it to the first member, twice.', 'Dos tópicos, A y B, con tres particiones cada uno, y dos miembros. En cada tópico sobra una partición, y Range se la da al primer miembro, las dos veces.'));
  F.robin = deal([[['RoundRobinAssignor: one for each, in turn', 'RoundRobinAssignor: una a cada uno, por turno'], 'A0 A2 B1', 'A1 B0 B2', 'gl-hot', ['3 and 3', '3 y 3']]],
    B('It puts the partitions of all the topics in one line, A0, A1, A2, B0, B1, B2, and deals them like cards.', 'Pone las particiones de todos los tópicos en una sola fila, A0, A1, A2, B0, B1, B2, y las reparte como cartas.'));
  // A crash between the count and the commit, with each value of processing.guarantee.
  F.guar = fig((t) => {
    const row = (y, name, cells) => label(8, y - 6, name, 'gl-s gl-b') + cells.map(([a, b, cls], i) => box(8 + 88 * i, y, 80, 34, [[a], [b, 'gl-s']], cls)).join('') + cells.slice(1).map((_, i) => arrow(88 + 88 * i, y + 17, 95 + 88 * i, y + 17)).join('');
    return svg(360, 132,
      row(20, t('at_least_once, the default', 'at_least_once, el valor por defecto'), [[t('reads E7', 'lee E7'), ''], [t('total: 8', 'total: 8'), t('kept', 'guardado')], [t('it crashes', 'se cae'), t('with no commit', 'sin confirmar'), 'gl-warn'], [t('E7 again', 'otra vez E7'), 'total: 9', 'gl-warn']]) +
      row(88, 'exactly_once_v2', [[t('reads E7', 'lee E7'), ''], [t('total: 8', 'total: 8'), t('not committed', 'sin confirmar')], [t('it crashes', 'se cae'), t('all is undone', 'se anula todo'), 'gl-warn'], [t('E7 again', 'otra vez E7'), 'total: 8', 'gl-hot']]));
  }, B('E7 is the eighth record. The same crash, with each value: with the first one E7 counts twice; with the second one, the offset, the state and the output go in one transaction, and it counts once.', 'E7 es el octavo mensaje. La misma caída, con cada valor: con el primero E7 cuenta dos veces; con el segundo, el offset, el estado y la salida van en una sola transacción, y cuenta una vez.'));
  // The steps of a deployment pipeline that registers schemas.
  F.pipe = fig((t) => {
    const cells = [[t('the change', 'el cambio'), 'order.avsc'], [t('the review', 'la revisión'), t('a person', 'una persona')], [t('compatible?', '¿es compatible?'), t('asks the registry', 'le pregunta'), 'gl-key'], [t('registers it', 'lo registra'), t('in the registry', 'en el registry'), 'gl-hot'], [t('deploys', 'despliega'), t('the application', 'la aplicación')]];
    return svg(360, 118, label(8, 70, t('the pipeline does these three', 'estos tres los hace el pipeline'), 'gl-s gl-b') +
      cells.slice(0, 2).map(([a, b, cls], i) => box(8 + 122 * i, 8, 106, 34, [[a], [b, 'gl-s']], cls)).join('') + arrow(114, 25, 129, 25) +
      cells.slice(2).map(([a, b, cls], i) => box(8 + 122 * i, 78, 106, 34, [[a], [b, 'gl-s']], cls)).join('') + arrow(114, 95, 129, 95) + arrow(236, 95, 251, 95) + line(236, 25, 300, 25) + line(300, 25, 300, 54) + line(300, 54, 4, 54) + line(4, 54, 4, 95));
  }, B('If the change is not compatible, or nobody approved it, the pipeline stops and the application is not deployed.', 'Si el cambio no es compatible, o nadie lo aprobó, el pipeline se frena y la aplicación no se despliega.'));
  // The number of a Protobuf field is what the bytes carry.
  F.proto = fig((t) => svg(360, 150,
    label(8, 12, t('the schema that wrote it', 'el schema que lo escribió'), 'gl-s gl-b') + box(8, 18, 150, 28, [['string discount = 4;', 'gl-s gl-m']]) +
    label(212, 12, t('the bytes, in the topic', 'los bytes, en el tópico'), 'gl-s gl-b') + box(212, 18, 140, 28, [['4: "10%"', 'gl-s gl-m']], 'gl-key') + arrow(160, 32, 210, 32) +
    label(8, 80, t('a schema that uses the 4 again', 'un schema que vuelve a usar el 4'), 'gl-s gl-b') + box(8, 86, 150, 28, [['string coupon = 4;', 'gl-s gl-m']], 'gl-warn') + box(212, 86, 140, 28, [['coupon = "10%"', 'gl-s gl-m']], 'gl-warn') + arrow(160, 100, 210, 100) + arrow(282, 48, 282, 84) +
    label(8, 138, t('the right way: reserved 4; and the new field gets the 5', 'lo correcto: reserved 4; y el campo nuevo lleva el 5'), 'gl-s')),
  B('The 4 is not a value: it says which field it is. The name is not in the bytes, so the old discount is read as a coupon, with no error.', 'El 4 no es un valor: dice cuál campo es. El nombre no está en los bytes, así que el descuento viejo se lee como un cupón, sin ningún error.'));
  // A Serde: an object on one side, its bytes on the other, and the four places where it is said.
  F.serde = fig((t) => svg(360, 152,
    label(8, 12, t('in your code: an object', 'en tu código: un objeto'), 'gl-s gl-b') + box(8, 20, 104, 54, [['20.5'], ['Double', 'gl-s']]) +
    label(352, 12, t('in Kafka and on disk: bytes', 'en Kafka y en el disco: bytes'), 'gl-s gl-b', 'end') + box(238, 20, 114, 54, [['40 34 80 00', 'gl-s gl-m'], ['00 00 00 00', 'gl-s gl-m']], 'gl-key') +
    arrow(116, 36, 234, 36) + label(175, 31, 'serializer', 'gl-s', 'middle') + arrow(234, 60, 116, 60) + label(175, 72, 'deserializer', 'gl-s', 'middle') +
    label(8, 98, t('where you say which one:', 'dónde decís cuál:'), 'gl-s gl-b') +
    [['Consumed', t('to read', 'al leer')], ['Grouped', t('to group', 'al agrupar')], ['Materialized', t('for the store', 'en el store')], ['Produced', t('to write', 'al escribir')]].map(([a, b], i) => box(8 + 88 * i, 104, 80, 38, [[a, 'gl-s gl-m'], [b, 'gl-s']])).join('')),
  B('The eight bytes are those of the number 20.5 as a Double. A Serde of String would not know what to do with that number: it expects a text.', 'Los ocho bytes son los del número 20.5 como Double. Un Serde de String no sabría qué hacer con ese número: espera un texto.'));
  // The four kinds of window, each with the records that it puts together. Bars: [from, to, row, class]; dots: [when, row]. 0 to 24, 14 units each.
  const wins = (rows, bars, dots, ticks, c) => fig((t) => {
    const x = (v) => 12 + 14 * v, y = (r) => 8 + 32 * r;
    return svg(360, 30 + 32 * rows, bars.map(([a, b, r, cls]) => box(x(a), y(r), x(b) - x(a) - 2, 26, [], cls || '')).join('') +
      dots.map(([v, r, cls]) => `<circle class="gl-dot ${cls || ''}" cx="${x(v)}" cy="${y(r) + 13}" r="4"/>`).join('') +
      line(12, 12 + 32 * rows, 348, 12 + 32 * rows) + ticks.map(([v, name]) => line(x(v), 12 + 32 * rows, x(v), 16 + 32 * rows) + label(x(v), 27 + 32 * rows, Array.isArray(name) ? t(...name) : name, 'gl-s', v === 0 ? 'start' : v === 24 ? 'end' : 'middle')).join(''));
  }, c);
  F.tumbling = wins(1, [[0, 8, 0], [8, 16, 0, 'gl-hot'], [16, 24, 0]], [[2, 0], [6, 0], [10, 0], [13, 0], [21, 0]], [[0, '10:00'], [8, '11:00'], [16, '12:00'], [24, '13:00']],
    B('One hour each, one after the other. Each sale falls in one window, and is counted once.', 'De una hora cada una, una atrás de la otra. Cada venta cae en una sola ventana, y se cuenta una vez.'));
  F.hopping = wins(3, [[0, 12, 0], [12, 24, 0], [4, 16, 1, 'gl-hot'], [8, 20, 2, 'gl-hot']], [[10, 0], [10, 1], [10, 2]], [[0, '10:00'], [4, '10:20'], [8, '10:40'], [12, '11:00'], [24, '12:00']],
    B('One hour each, and a new one every 20 minutes. The sale of 10:50 falls in three windows.', 'De una hora cada una, y una nueva cada 20 minutos. La venta de las 10:50 cae en tres ventanas.'));
  F.session = wins(1, [[1, 7, 0, 'gl-hot'], [16, 20, 0, 'gl-hot']], [[1.6, 0], [3, 0], [6.2, 0], [16.6, 0], [19.2, 0]], [[1, '10:00'], [7, '10:20'], [11.5, ['silence', 'silencio']], [16, '11:10'], [20, '11:25']],
    B('The clicks of one user. Each click keeps the window open; a silence longer than the one you chose closes it, and the next click opens another.', 'Los clics de un usuario. Cada clic mantiene abierta la ventana; un silencio más largo que el que elegiste la cierra, y el clic siguiente abre otra.'));
  F.sliding = wins(2, [[1, 11, 0], [9, 19, 1, 'gl-hot']], [[10.4, 0], [10.4, 1], [18.4, 1]], [[1, '0 s'], [11, '10 s'], [19, '18 s']],
    B('The window of each failure is the 10 seconds before it. That of second 18 also has the one of second 10: they are 8 seconds apart.', 'La ventana de cada falla son los 10 segundos anteriores. La del segundo 18 tiene también la del segundo 10: están a 8 segundos.'));
  // Two instances of one application, with their threads and their tasks.
  F.inst = fig((t) => {
    const one = (x, n, threads) => box(x, 6, 166, 104, [], 'gl-frame') + label(x + 8, 20, t(`instance ${n}: a process`, `instancia ${n}: un proceso`), 'gl-s gl-b') +
      threads.map(([name, tasks], i) => label(x + 8, 42 + i * 34, name, 'gl-s') + tasks.map((k, j) => box(x + 62 + j * 50, 28 + i * 34, 44, 24, [[k, 'gl-s gl-m']], 'gl-hot')).join('')).join('') +
      label(x + 8, 103, t('its disk: the state of its tasks', 'su disco: el estado de sus tareas'), 'gl-s');
    return svg(360, 130, one(8, 1, [[t('thread 1', 'hilo 1'), ['0_0', '0_3']], [t('thread 2', 'hilo 2'), ['0_1']]]) + one(186, 2, [[t('thread 1', 'hilo 1'), ['0_2']], [t('thread 2', 'hilo 2'), ['0_4']]]) +
      label(180, 125, t('the same application.id: one application', 'el mismo application.id: una sola aplicación'), 'gl-s', 'middle'));
  }, B('One Kafka Streams application in two instances, with two threads each. The five tasks are shared out among the four threads.', 'Una aplicación de Kafka Streams en dos instancias, con dos hilos cada una. Las cinco tareas se reparten entre los cuatro hilos.'));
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
  /* Where the data of a stream and of a table is: on the left what Kafka keeps, on the disk of the
     brokers; then what your application keeps, each instance on its own disk. */
  const kept = (x, y, k, v, cls = '') => box(x, y, 30, 22, [[k, 'gl-s gl-m']], cls) + box(x + 30, y, 40, 22, [[v, 'gl-s gl-m']], cls);
  F.kstream = fig((t) => svg(360, 118,
    label(8, 11, t('Kafka: its disk', 'Kafka: su disco'), 'gl-s gl-b') + label(128, 11, t('your application: memory', 'tu aplicación: memoria'), 'gl-s gl-b') +
    box(8, 18, 86, 96, [], 'gl-frame') + label(16, 32, t('topic', 'tópico'), 'gl-s') + kept(16, 38, 'o1', '100', 'gl-hot') + kept(16, 62, 'o2', '50', 'gl-hot') + kept(16, 86, 'o3', '200', 'gl-hot') +
    arrow(96, 66, 126, 66) + box(128, 18, 224, 96, [], 'gl-frame') + box(138, 48, 62, 36, [['stream()', 'gl-s gl-m']], 'gl-dark') + arrow(202, 66, 216, 66) + kept(218, 55, 'o2', '50', 'gl-next') + arrow(290, 66, 304, 66) +
    label(328, 63, t('next', 'próxima'), 'gl-s', 'middle') + label(328, 76, t('function', 'función'), 'gl-s', 'middle') + label(253, 100, t('it goes by, and nothing is kept', 'pasa, y no queda nada'), 'gl-s', 'middle')),
  B('The three orders are in the topic, and they are still there after they are read. Through the application they only go by.', 'Los tres pedidos están en el tópico, y ahí siguen después de leerlos. Por la aplicación solo pasan.'));
  F.ktable = fig((t) => svg(360, 138,
    label(8, 11, t('Kafka: its disk', 'Kafka: su disco'), 'gl-s gl-b') + label(180, 11, t('your application: its disk', 'tu aplicación: su disco'), 'gl-s gl-b', 'middle') + label(352, 11, t('Kafka: its disk', 'Kafka: su disco'), 'gl-s gl-b', 'end') +
    box(8, 18, 86, 96, [], 'gl-frame') + label(16, 32, t('topic', 'tópico'), 'gl-s') + kept(16, 38, 'c1', '100') + kept(16, 62, 'c2', '50') + kept(16, 86, 'c1', '200') +
    arrow(96, 52, 126, 42) + arrow(96, 80, 126, 92) +
    box(128, 18, 104, 46, [], 'gl-frame') + label(136, 32, t('instance 1', 'instancia 1'), 'gl-s') + kept(136, 38, 'c2', '50', 'gl-hot') +
    box(128, 68, 104, 46, [], 'gl-frame') + label(136, 82, t('instance 2', 'instancia 2'), 'gl-s') + kept(136, 88, 'c1', '300', 'gl-hot') +
    arrow(234, 42, 264, 52) + arrow(234, 92, 264, 80) +
    box(266, 18, 86, 96, [], 'gl-frame') + label(274, 32, 'changelog', 'gl-s') + kept(274, 50, 'c2', '50') + kept(274, 74, 'c1', '300') +
    label(180, 130, t('the table is here, split between the two', 'la tabla está acá, repartida entre las dos'), 'gl-s', 'middle')),
  B('A total by customer. Each instance keeps on its disk the customers of its partitions, and the changelog has the copy with which a lost disk is rebuilt.', 'Un total por cliente. Cada instancia guarda en su disco los clientes de sus particiones, y el changelog tiene la copia con la que se rehace un disco perdido.'));
  F.globaltable = fig((t) => svg(360, 118,
    label(8, 11, t('Kafka: its disk', 'Kafka: su disco'), 'gl-s gl-b') + label(240, 11, t('your application: its disk', 'tu aplicación: su disco'), 'gl-s gl-b', 'middle') +
    box(8, 18, 86, 96, [], 'gl-frame') + label(16, 32, t('topic', 'tópico'), 'gl-s') + kept(16, 50, 'c1', 'Ana') + kept(16, 74, 'c2', 'Beto') +
    arrow(96, 52, 126, 42) + arrow(96, 80, 126, 92) +
    box(128, 18, 224, 46, [], 'gl-frame') + label(136, 32, t('instance 1', 'instancia 1'), 'gl-s') + kept(136, 38, 'c1', 'Ana', 'gl-hot') + kept(212, 38, 'c2', 'Beto', 'gl-hot') +
    box(128, 68, 224, 46, [], 'gl-frame') + label(136, 82, t('instance 2', 'instancia 2'), 'gl-s') + kept(136, 88, 'c1', 'Ana', 'gl-hot') + kept(212, 88, 'c2', 'Beto', 'gl-hot')),
  B('Each instance has the two customers on its own disk, whichever partition they are in.', 'Cada instancia tiene los dos clientes en su propio disco, estén en la partición que estén.'));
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
  /* How the terms relate. Each pair is written once, here, and the card of each of the two says it from its
     side: that is why no card names another one that does not name it. A pair has one relation only. In `alt`
     and `mix` a line is a group, and all of them relate to each other; in the rest, the first word is the whole,
     the general one, the one that is set or the one that needs. `with` is for what goes together and is none of
     the others. A metric is read by JMX: that is not written. */
  const RELATIONS = {
    kind: [
      'window tumbling-window hopping-window session-window sliding-window',
      'schema avro protobuf json-schema', 'connector source sink', 'replica leader follower', 'cleanup-policy retention compaction',
      'partition-assignment-strategy range-assignor round-robin-assignor sticky-assignor cooperative-rebalance', 'processing-guarantee at-least-once exactly-once',
      'segment active-segment', 'log partition', 'record consumer-record', 'hash murmur2', 'consumer group-leader partition-owner', 'join fn-left-join', 'value tombstone', 'offset high-watermark last-stable-offset log-start-offset',
    ],
    part: [
      'serde serializer deserializer',
      'cluster broker kraft topic', 'broker replica group-coordinator transaction-coordinator', 'topic partition', 'log segment offset', 'record key value header timestamp', 'batch record',
      'consumer-group consumer', 'kraft metadata', 'transaction transaction-marker', 'transaction-coordinator transaction-state', 'kafka-connect connect-worker connector', 'connector connect-task smt',
      'kafka-streams topology', 'topology fn-stream fn-to processor-api', 'schema-registry subject', 'subject schema', 'schema schema-id', 'instance state-store', 'aggregate initializer',
    ],
    alt: [
      'tumbling-window hopping-window session-window sliding-window',
      'avro protobuf json-schema', 'source sink', 'leader follower', 'at-most-once at-least-once exactly-once', 'retention compaction', 'range-assignor round-robin-assignor sticky-assignor cooperative-rebalance',
      'kstream ktable globalktable', 'backward-compatibility forward-compatibility full-compatibility', 'auto-commit ackmode', 'dead-letter-topic seek', 'aggregate reduce fn-count',
      'fn-stream fn-table fn-global-table', 'fn-map fn-map-values fn-flat-map fn-select-key', 'fn-group-by-key fn-group-by', 'fn-peek fn-foreach', 'fn-filter fn-split', 'processor-api kstream',
    ],
    mix: [
      'event record', 'offset committed-offset', 'committed-offset log-end-offset', 'high-watermark log-end-offset', 'high-watermark last-stable-offset', 'acknowledgment committed-offset',
      'group-leader leader', 'group-leader group-coordinator', 'group-coordinator transaction-coordinator', 'partition-owner leader', 'session-timeout-ms max-poll-interval-ms', 'heartbeat-interval-ms session-timeout-ms', 'heartbeat poll',
      'batch-size linger-ms', 'acks min-insync-replicas', 'replication-factor min-insync-replicas', 'segment-ms retention-ms', 'retention-ms delete-retention-ms', 'bootstrap-servers advertised-listener',
      'producer-id transactional-id', 'producer-id event-id', 'idempotence exactly-once', 'repartition-topic changelog', 'subject topic', 'connect-worker connect-task', 'connect-worker broker', 'kafka-connect kafka-streams', 'smt kafka-streams',
      'timestamp stream-time', 'fn-to-table fn-table', 'fn-to fn-to-stream', 'fn-merge join', 'quota acl', 'instance consumer', 'deployment-pipeline topology', 'round-robin-assignor partitioner', 'processing-guarantee enable-idempotence', 'mirrormaker replica',
      'metric-record-queue-time-avg metric-request-latency-avg', 'metric-record-error-rate metric-record-retry-rate', 'metric-batch-size-avg metric-records-per-request-avg', 'metric-bufferpool-wait-ratio metric-buffer-available-bytes', 'metric-produce-throttle-time-avg metric-fetch-throttle-time-avg',
      'metric-underreplicatedpartitions metric-underminisrpartitioncount metric-offlinepartitionscount', 'metric-activecontrollercount metric-offlinepartitionscount', 'metric-records-lag-max metric-records-consumed-rate', 'metric-fetch-latency-avg metric-fetch-rate', 'metric-poll-idle-ratio-avg metric-time-between-poll-avg', 'metric-poll-idle-ratio-avg metric-fetch-latency-avg',
      'metric-heartbeat-rate metric-time-between-poll-avg', 'metric-commit-latency-avg metric-commit-rate', 'metric-rebalance-rate-per-hour metric-rebalance-latency-avg', 'metric-alive-stream-threads metric-process-rate', 'metric-put-batch-avg-time-ms metric-records-lag-max',
    ],
    need: [
      'state-store serde', 'reduce serde', 'aggregate serde', 'repartition-topic serde', 'kstream serde',
      'producer serializer partitioner metadata', 'consumer deserializer', 'kafkatemplate producer', 'kafka-listener consumer', 'partitioner key murmur2', 'murmur2 modulo', 'acks isr', 'acknowledgment acks', 'idempotence producer-id sequence-number acks',
      'compaction key tombstone', 'consumer-group group-coordinator', 'group-coordinator consumer-offsets heartbeat', 'group-leader partition-assignment-strategy', 'committed-offset consumer-offsets', 'consumer-offsets compaction', 'lag committed-offset log-end-offset',
      'exactly-once transaction', 'transaction transaction-coordinator idempotence', 'read-committed last-stable-offset', 'interactive-query state-store', 'ktable state-store', 'globalktable state-store', 'state-store changelog', 'changelog compaction', 'aggregate state-store', 'reduce state-store', 'fn-count state-store',
      'join co-partitioning window', 'window timestamp stream-time', 'instance application-id', 'repartition-topic key', 'serializer schema', 'deserializer schema-id', 'mirrormaker kafka-connect', 'outbox event-id', 'sink idempotence', 'fn-windowed-by window', 'fn-suppress window grace',
      'fn-group-by repartition-topic', 'fn-repartition repartition-topic', 'fn-to serializer', 'fn-stream deserializer', 'fn-group-by-key key', 'seek poll', 'fn-foreach topology',
    ],
    set: [
      'producer acks bootstrap-servers delivery-timeout-ms', 'batch batch-size linger-ms', 'consumer group-id auto-offset-reset auto-commit read-committed', 'idempotence enable-idempotence', 'retriable-error delivery-timeout-ms', 'isr min-insync-replicas', 'topic cleanup-policy replication-factor',
      'retention retention-ms retention-bytes', 'active-segment segment-bytes segment-ms', 'tombstone delete-retention-ms', 'heartbeat heartbeat-interval-ms session-timeout-ms', 'poll max-poll-interval-ms', 'rebalance partition-assignment-strategy', 'kafka-streams application-id processing-guarantee',
      'transaction transactional-id', 'kafka-listener ackmode', 'broker advertised-listener', 'window grace', 'subject backward-compatibility forward-compatibility full-compatibility transitive-compatibility', 'replica replication-factor',
    ],
    measure: [
      'lag metric-records-lag-max', 'batch metric-batch-size-avg metric-records-per-request-avg', 'producer metric-record-queue-time-avg metric-request-latency-avg metric-bufferpool-wait-ratio metric-buffer-available-bytes', 'retriable-error metric-record-error-rate metric-record-retry-rate',
      'quota metric-produce-throttle-time-avg metric-fetch-throttle-time-avg', 'consumer metric-records-consumed-rate metric-fetch-latency-avg metric-fetch-rate', 'poll metric-poll-idle-ratio-avg metric-time-between-poll-avg', 'heartbeat metric-heartbeat-rate', 'committed-offset metric-commit-latency-avg metric-commit-rate',
      'rebalance metric-rebalance-rate-per-hour metric-rebalance-latency-avg', 'isr metric-underreplicatedpartitions metric-underminisrpartitioncount', 'leader metric-offlinepartitionscount', 'kraft metric-activecontrollercount', 'kafka-streams metric-alive-stream-threads metric-process-rate', 'grace metric-dropped-records-total', 'sink metric-put-batch-avg-time-ms',
    ],
    with: [
      'serde schema', 'serde fn-map-values', 'serde fn-group-by-key', 'sliding-window timestamp', 'session-window key', 'hopping-window fn-windowed-by', 'tumbling-window fn-windowed-by', 'sliding-window fn-windowed-by', 'session-window fn-windowed-by', 'lag consumer-group', 'lag topic',
      'event event-id', 'event topic', 'hash partitioner', 'sequence-number producer-id', 'segment-bytes segment-ms', 'retention-ms retention-bytes', 'transaction-state transaction-marker', 'interactive-query kafka-streams', 'compaction active-segment', 'retention log', 'seek deserializer', 'seek committed-offset', 'serializer deserializer', 'partition key', 'partition partitioner', 'partition partition-owner', 'log-start-offset retention', 'auto-offset-reset committed-offset', 'auto-offset-reset log-start-offset', 'rebalance committed-offset', 'rebalance consumer-group', 'rebalance group-leader', 'rebalance cooperative-rebalance', 'rebalance group-coordinator', 'rebalance max-poll-interval-ms', 'rebalance session-timeout-ms',
      'consumer-group committed-offset', 'consumer-group partition-owner', 'auto-commit committed-offset', 'ackmode committed-offset', 'classic-protocol rebalance', 'classic-protocol group-leader', 'classic-protocol partition-assignment-strategy', 'classic-protocol heartbeat', 'at-most-once committed-offset', 'at-least-once committed-offset', 'at-least-once event-id', 'idempotence event-id', 'acknowledgment retriable-error', 'idempotence retriable-error', 'follower isr', 'leader isr', 'high-watermark isr',
      'last-stable-offset transaction', 'read-committed transaction', 'fencing transactional-id', 'fencing transaction-coordinator', 'transaction-marker last-stable-offset', 'transactional-id transaction-coordinator', 'processing-guarantee transaction', 'outbox cdc', 'cdc kafka-connect', 'sink dead-letter-topic', 'kafka-connect dead-letter-topic', 'deserializer dead-letter-topic', 'kafka-listener dead-letter-topic', 'metadata bootstrap-servers', 'metadata advertised-listener', 'metadata leader',
      'application-id group-id', 'instance transactional-id', 'instance consumer-group', 'ktable compaction', 'ktable changelog', 'join globalktable', 'join ktable', 'co-partitioning partitioner', 'co-partitioning globalktable', 'co-partitioning range-assignor', 'repartition-topic co-partitioning', 'grace stream-time', 'topology repartition-topic', 'topology kstream', 'topology ktable', 'kafka-streams kstream', 'kafka-streams ktable', 'kafka-streams state-store', 'kafka-streams producer', 'kafka-streams consumer', 'processor-api state-store',
      'fn-stream kstream', 'fn-table ktable', 'fn-global-table globalktable', 'fn-to-table ktable', 'fn-to-stream kstream', 'fn-to-stream ktable', 'fn-to-table fn-to-stream', 'fn-filter kstream', 'fn-split fn-merge', 'fn-merge kstream', 'fn-map repartition-topic', 'fn-flat-map repartition-topic', 'fn-select-key repartition-topic', 'fn-select-key fn-group-by', 'fn-map-values kstream', 'fn-group-by-key fn-count', 'fn-group-by fn-count', 'fn-group-by-key aggregate', 'fn-group-by-key reduce', 'fn-repartition co-partitioning', 'fn-left-join window', 'fn-left-join co-partitioning', 'fn-suppress fn-windowed-by', 'fn-suppress stream-time', 'fn-peek exactly-once', 'fn-foreach exactly-once', 'fn-peek kstream', 'initializer fn-group-by-key',
      'schema deserializer', 'schema-id schema-registry', 'schema-registry serializer', 'schema backward-compatibility', 'schema forward-compatibility', 'schema full-compatibility', 'transitive-compatibility backward-compatibility', 'transitive-compatibility forward-compatibility', 'deployment-pipeline schema-registry', 'deployment-pipeline connector', 'deployment-pipeline backward-compatibility', 'acl topic', 'acl cluster', 'quota broker', 'quota producer', 'mirrormaker cluster', 'consumer-record deserializer', 'jmx lag', 'kafkatemplate acknowledgment', 'modulo partition', 'value serializer', 'header event-id',
      'metric-time-between-poll-avg max-poll-interval-ms', 'metric-heartbeat-rate session-timeout-ms', 'metric-batch-size-avg linger-ms', 'metric-record-queue-time-avg linger-ms', 'metric-request-latency-avg acks', 'metric-record-error-rate delivery-timeout-ms', 'metric-underminisrpartitioncount acks', 'metric-rebalance-latency-avg partition-assignment-strategy', 'metric-records-lag-max metric-poll-idle-ratio-avg', 'metric-process-rate topology', 'metric-dropped-records-total window', 'metric-commit-rate auto-commit', 'metric-put-batch-avg-time-ms connect-task',
    ],
  };
  // The two sides of each relation: for the first word of a line, and for the others.
  const SIDES = { kind: ['kinds', 'kindOf'], part: ['has', 'partOf'], alt: ['alt', 'alt'], mix: ['mix', 'mix'], need: ['needs', 'usedBy'], set: ['setBy', 'sets'], measure: ['measuredBy', 'measures'], with: ['with', 'with'] };
  // What a card says of each side, in this order.
  const SAYS = {
    kindOf: B('A kind of', 'Es un tipo de'), kinds: B('Kinds', 'Tipos'), partOf: B('Part of', 'Es parte de'), has: B('It has', 'Tiene'),
    alt: B('Alternatives', 'Alternativas'), mix: B('Not to be confused with', 'No confundir con'), needs: B('Needs', 'Necesita'), usedBy: B('Used by', 'Lo usa'),
    setBy: B('Configured with', 'Se configura con'), sets: B('It configures', 'Configura'), measuredBy: B('Measured with', 'Se mide con'), measures: B('It measures', 'Mide'), with: B('Goes with', 'Va junto con'),
  };
  function relate(terms) {
    const by = Object.fromEntries(terms.map((g) => [g.id, {}])), pairs = new Map();
    const put = (kind, a, b) => {
      const key = [a, b].sort().join(' '), [one, other] = SIDES[kind];
      if (!by[a] || !by[b] || a === b) throw new Error(`glossary: ${kind} names a term that does not exist: ${a} ${b}`);
      if (pairs.has(key)) throw new Error(`glossary: ${a} and ${b} are related twice, as ${pairs.get(key)} and ${kind}`);
      pairs.set(key, kind);
      (by[a][one] ||= []).push(b);
      (by[b][other] ||= []).push(a);
    };
    for (const [kind, lines] of Object.entries(RELATIONS))
      for (const line of lines) {
        const [a, ...rest] = line.split(' ');
        if (kind === 'alt' || kind === 'mix') [a, ...rest].forEach((x, i, all) => all.slice(i + 1).forEach((y) => put(kind, x, y)));
        else rest.forEach((b) => put(kind, a, b));
      }
    for (const g of terms) if (g.id.startsWith('metric-')) put('need', g.id, 'jmx');
    for (const g of terms) g.rel = Object.fromEntries(Object.keys(SAYS).filter((k) => by[g.id][k]).map((k) => [k, by[g.id][k]]));
    terms.relations = SAYS;
    for (const g of terms) if (window.KAFKA_GLOSSARY_CODE?.[g.id]) g.example = window.KAFKA_GLOSSARY_CODE[g.id];
    return terms;
  }
  const T = (id, term, short, more, match, rest = {}) => ({ id, term, short, ...(more ? { more } : {}), match, ...rest });
  const same = (...w) => ({ en: w, es: w });
  /* The metrics: one entry each, all with the same drawing. Above, the stretch that the metric looks
     at, lit in the path of a record or in the cluster; below, how its line looks on a good day and
     with a problem. The numbers of the lines are an example, and the drawing says so. An entry has
     two notes more than the others: where the metric is read, and what it is confused with. Names,
     units and MBeans are those of the source code of Apache Kafka 4.3. */
  const PATHS = {
    produce: (t) => ['send()', t('batch waits', 'batch espera'), t('network', 'red'), 'broker'],
    consume: (t) => ['broker', t('network', 'red'), 'poll()', t('your code', 'tu código'), 'commit'],
    group: (t) => [t('consumer', 'consumidor'), 'heartbeat', 'group coordinator'],
    rebalance: (t) => [t('a member changes', 'cambia un miembro'), 'rebalance', t('back to reading', 'vuelve a leer')],
    streams: (t) => [t('input topic', 'tópico de entrada'), t('stream thread', 'hilo de Streams'), t('output topic', 'tópico de salida')],
    sink: (t) => [t('topic', 'tópico'), t('sink task', 'tarea del sink'), t('other system', 'otro sistema')],
    replicas: (t) => [t('broker 1: leader', 'broker 1: leader'), t('broker 2: follower', 'broker 2: follower'), t('broker 3: follower', 'broker 3: follower')],
    controllers: (t) => [t('controller 1: active', 'controller 1: activo'), t('controller 2: standby', 'controller 2: en espera'), t('controller 3: standby', 'controller 3: en espera')],
  };
  // path: a row of PATHS; at: the first and the last box that the metric looks at; what: the words
  // under them; good and bad: the values of each line, the figure of its title and its reason.
  const metricFigure = ({ path, at, what, good, bad }) => fig((t) => {
    const names = PATHS[path](t), n = names.length, gap = n > 4 ? 9 : 14, w = (338 - gap * (n - 1)) / n, x = (i) => 11 + i * (w + gap);
    const top = Math.max(...good.v, ...bad.v), x1 = x(at[0]), x2 = x(at[1]) + w;
    let s = names.map((name, i) => box(x(i), 8, w, 24, [[name, 'gl-s']], i >= at[0] && i <= at[1] ? 'gl-hot' : 'gl-dim') + (i && !['replicas', 'controllers'].includes(path) ? arrow(x(i) - gap + 1, 20, x(i) - 1, 20, 'gl-plain') : '')).join('');
    s += under(x1, x2, 41);
    const anchor = at[0] === 0 && at[1] < n - 1 ? 'start' : at[1] === n - 1 && at[0] > 0 ? 'end' : 'middle';
    s += label(anchor === 'start' ? x1 : anchor === 'end' ? x2 : (x1 + x2) / 2, 54, t(what.en, what.es), 'gl-s', anchor);
    for (const [k, c, x0] of [['ok', good, 11], ['warn', bad, 189]]) {
      s += label(x0, 78, `${k === 'ok' ? t('Healthy', 'Sano') : t('Problem', 'Problema')}: ${t(c.at.en, c.at.es)}`, `gl-b gl-t-${k}`);
      s += line(x0, 86, x0, 132) + line(x0, 132, x0 + 160, 132);
      const p = c.v.map((v, i) => [x0 + 3 + (i * 154) / (c.v.length - 1), 130 - (v / (top || 1)) * 40]);
      for (let i = 1; i < p.length; i++) s += line(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], `gl-line ${k === 'ok' ? 'gl-tick' : 'gl-mark'}`);
      s += label(x0, 145, t(c.why.en, c.why.es), 'gl-s');
    }
    return svg(360, 164, s + label(180, 160, t('Time goes to the right. Example numbers.', 'El tiempo va hacia la derecha. Números de ejemplo.'), 'gl-s', 'middle'));
  }, B(`What the metric looks at, and how its line looks when all is well (${good.at.en}) and with a problem (${bad.at.en}: ${bad.why.en}). Example numbers.`,
    `Qué mira la métrica, y cómo se ve su línea cuando está todo bien (${good.at.es}) y con un problema (${bad.at.es}: ${bad.why.es}). Números de ejemplo.`));
  // Where a client, a broker, Kafka Streams or a sink task publishes its metrics.
  const APP = B('in the process of your application', 'en el proceso de tu aplicación');
  const MBEANS = {
    producer: ['kafka.producer:type=producer-metrics,client-id=…', APP],
    fetch: ['kafka.consumer:type=consumer-fetch-manager-metrics,client-id=…', APP],
    consumer: ['kafka.consumer:type=consumer-metrics,client-id=…', APP],
    coordinator: ['kafka.consumer:type=consumer-coordinator-metrics,client-id=…', APP],
    replicas: ['kafka.server:type=ReplicaManager,name=…', B('in each broker', 'en cada broker')],
    controller: ['kafka.controller:type=KafkaController,name=…', B('in the controllers', 'en los controllers')],
    streams: ['kafka.streams:type=stream-metrics,client-id=…', APP],
    thread: ['kafka.streams:type=stream-thread-metrics,thread-id=…', APP],
    task: ['kafka.streams:type=stream-task-metrics,thread-id=…,task-id=…', APP],
    sink: ['kafka.connect:type=sink-task-metrics,connector=…,task=…', B('in the Connect worker', 'en el Connect worker')],
  };
  const metric = (names, from, figure, short, more, mix, lessons = ['operations']) => {
    const name = names[0], [bean, where] = MBEANS[from], full = bean.includes('name=…') ? bean.replace('…', name) : bean;
    return { id: 'metric-' + name.toLowerCase(), term: B(name, name), short, more, match: { en: names, es: names },
      notes: [[B('Where it is read', 'Dónde se lee'), B(`By JMX, ${where.en}: ${full}`, `Por JMX, ${where.es}: ${full}`)], [B('Do not confuse it', 'Con qué se confunde'), mix]],
      figure: metricFigure(figure), lessons };
  };
  // A line: its values, the figure of its title and its reason.
  const L = (v, en, es, whyEn, whyEs) => ({ v, at: B(en, es), why: B(whyEn, whyEs) });
  const METRICS = [
    { id: 'jmx', term: B('JMX', 'JMX'),
      short: B('The way a Java process publishes its metrics. Kafka uses it in brokers, clients, Kafka Streams and Connect workers. Each group of metrics is an MBean, with a name that says whose they are.', 'La forma en que un proceso Java publica sus métricas. Kafka la usa en los brokers, los clientes, Kafka Streams y los Connect workers. Cada grupo de métricas es un MBean, con un nombre que dice de quién son.'),
      more: B('A name that ends in -avg, -max or -rate covers about the last minute; one that ends in -total only grows. A metric belongs to one process: for the whole application, add up or compare its instances.', 'Un nombre que termina en -avg, -max o -rate cubre más o menos el último minuto; uno que termina en -total solo crece. Una métrica es de un proceso: para toda la aplicación, sumá o compará sus instancias.'),
      match: { en: ['JMX', 'MBean', 'MBeans'], es: ['JMX', 'MBean', 'MBeans'] },
      notes: [
        [B('With a tool', 'Con una herramienta'), B('Open the port of JMX when the process starts (JMX_PORT, in the scripts of Kafka). Then use JConsole, or the script of Kafka: kafka-jmx.sh --jmx-url service:jmx:rmi:///jndi/rmi://localhost:9999/jmxrmi --object-name "kafka.server:type=ReplicaManager,name=UnderReplicatedPartitions" --one-time', 'Abrí el puerto de JMX cuando arranca el proceso (JMX_PORT, en los scripts de Kafka). Después usá JConsole, o el script de Kafka: kafka-jmx.sh --jmx-url service:jmx:rmi:///jndi/rmi://localhost:9999/jmxrmi --object-name "kafka.server:type=ReplicaManager,name=UnderReplicatedPartitions" --one-time')],
        [B('In your code', 'En tu código'), B('The method metrics() of KafkaProducer, KafkaConsumer and KafkaStreams returns the same numbers, with no port to open. For a trial, kafka-producer-perf-test.sh has --print-metrics.', 'El método metrics() de KafkaProducer, KafkaConsumer y KafkaStreams devuelve los mismos números, sin abrir ningún puerto. Para una prueba, kafka-producer-perf-test.sh tiene --print-metrics.')],
        [B('In production', 'En producción'), B('An agent or an exporter reads the MBeans all the time and sends them to the monitoring system, which keeps the history, draws the lines and raises the alerts.', 'Un agente o un exportador lee los MBeans todo el tiempo y los manda al sistema de monitoreo, que guarda la historia, dibuja las líneas y dispara las alertas.')],
        [B('Without JMX', 'Sin JMX'), B('kafka-consumer-groups.sh --describe shows the lag of a group, and kafka-topics.sh --describe --under-replicated-partitions the partitions with a copy that is behind.', 'kafka-consumer-groups.sh --describe muestra el lag de un grupo, y kafka-topics.sh --describe --under-replicated-partitions las particiones con una copia atrasada.')],
      ],
      figure: fig((t) => svg(360, 118,
        box(8, 20, 104, 76, [], 'gl-frame') + label(60, 14, t('any Kafka process', 'cualquier proceso de Kafka'), 'gl-s', 'middle') +
        box(18, 30, 84, 24, [['MBean', 'gl-s']], 'gl-hot') + box(18, 62, 84, 24, [['MBean', 'gl-s']], 'gl-hot') +
        arrow(114, 42, 168, 24) + arrow(114, 58, 168, 58) + arrow(114, 74, 168, 94) +
        box(172, 10, 86, 26, [[t('kafka-jmx.sh', 'kafka-jmx.sh'), 'gl-s']]) + label(266, 26, t('look once', 'mirar una vez'), 'gl-s') +
        box(172, 45, 86, 26, [[t('exporter', 'exportador'), 'gl-s']]) + arrow(260, 58, 280, 58) + box(284, 45, 68, 26, [[t('monitoring', 'monitoreo'), 'gl-s']], 'gl-hot') +
        box(172, 80, 86, 26, [['metrics()', 'gl-m gl-s']]) + label(266, 96, t('from your code', 'desde tu código'), 'gl-s')),
        B('A Kafka process publishes MBeans. A tool looks at them once, an exporter reads them all the time for the monitoring system, and your code has them in metrics().', 'Un proceso de Kafka publica MBeans. Una herramienta los mira una vez, un exportador los lee todo el tiempo para el sistema de monitoreo, y tu código los tiene en metrics().')),
      lessons: ['operations'] },

    // The producer.
    metric(['record-queue-time-avg'], 'producer',
      { path: 'produce', at: [1, 1], what: B('from the batch opened to the batch sent', 'desde que se abre el batch hasta que sale'), good: L([5, 6, 5, 7, 5, 6, 5], '6 ms', '6 ms', 'close to linger.ms', 'cerca de linger.ms'), bad: L([5, 6, 20, 60, 120, 200, 300], '300 ms, and up', '300 ms, y sube', 'more comes in than goes out', 'entra más de lo que sale') },
      B('How long a batch waits in the memory of the producer before it is sent, in milliseconds.', 'Cuánto espera un batch en la memoria del productor antes de salir, en milisegundos.'),
      B('Read it next to request-latency-avg: this one is the wait before leaving, that one is the trip. If only this one goes up, look at the producer: a high linger.ms, more records than it manages to send, or a quota.', 'Leela al lado de request-latency-avg: esta es la espera antes de salir, la otra es el viaje. Si sube solo esta, mirá el productor: un linger.ms alto, más mensajes de los que llega a mandar, o una cuota.'),
      B('A slow consumer does not move it: the consumer reads later, from the log. Neither do acks nor the replicas, whose time is inside request-latency-avg.', 'Un consumidor lento no la mueve: el consumidor lee después, del log. Tampoco acks ni las réplicas, cuyo tiempo está dentro de request-latency-avg.')),
    metric(['request-latency-avg'], 'producer',
      { path: 'produce', at: [2, 3], what: B('there and back, with the wait for the replicas', 'ida y vuelta, con la espera de las réplicas'), good: L([4, 5, 4, 5, 4, 5, 4], '5 ms', '5 ms', 'brokers and network are fine', 'brokers y red andan bien'), bad: L([4, 5, 40, 70, 80, 75, 80], '80 ms', '80 ms', 'slow broker, network or replica', 'lentos el broker, la red o una réplica') },
      B('How long a request of the producer takes, from the moment it is sent to the answer of the broker, in milliseconds.', 'Cuánto tarda un pedido del productor, desde que sale hasta que el broker contesta, en milisegundos.'),
      B('With acks=all it includes the wait for the replicas in sync. If it goes up, the time goes to the brokers or to the network.', 'Con acks=all incluye la espera de las réplicas en sincronía. Si sube, el tiempo se va en los brokers o en la red.'),
      B('It does not start at send(): what the record waits before leaving is record-queue-time-avg.', 'No empieza en send(): lo que el mensaje espera antes de salir es record-queue-time-avg.')),
    metric(['batch-size-avg'], 'producer',
      { path: 'produce', at: [1, 1], what: B('how many bytes each batch takes', 'cuántos bytes lleva cada batch'), good: L([14, 15, 14, 15, 15, 14, 15], '15 KB of 16', '15 KB de 16', 'batches leave almost full', 'salen casi llenos'), bad: L([14, 13, 5, 1, 1, 1, 1], '1 KB of 16', '1 KB de 16', 'many small requests', 'muchos pedidos chicos') },
      B('The average bytes of a batch, for each partition and request. It is compared with batch.size, 16384 by default.', 'Los bytes de un batch, en promedio, por partición y por pedido. Se compara con batch.size, 16384 por defecto.'),
      B('Far below batch.size, the batches leave half empty: with a longer linger.ms they fill more, in exchange for a small wait. It is measured after compression.', 'Muy por debajo de batch.size, los batches salen medio vacíos: con un linger.ms más largo se llenan más, a cambio de esperar un poco. Se mide después de comprimir.'),
      B('batch.size is the limit that you set; this is what really leaves. Raising batch.size does nothing if the batches are not filling.', 'batch.size es el límite que ponés; esto es lo que sale de verdad. Subir batch.size no cambia nada si los batches no se llenan.')),
    metric(['records-per-request-avg'], 'producer',
      { path: 'produce', at: [2, 2], what: B('how many records travel in each request', 'cuántos mensajes viajan en cada pedido'), good: L([90, 100, 95, 100, 98, 100, 100], '100', '100', 'the trip is shared', 'el viaje se reparte'), bad: L([90, 60, 20, 2, 1, 1, 1], '1', '1', 'one trip for each record', 'un viaje por mensaje') },
      B('How many records go in each request, on average.', 'Cuántos mensajes van en cada pedido, en promedio.'),
      B('Close to 1, each record pays for a whole trip. Look for a flush() or a get() after each send(), or for a very short linger.ms.', 'Cerca de 1, cada mensaje paga un viaje entero. Buscá un flush() o un get() después de cada send(), o un linger.ms muy corto.'),
      B('batch-size-avg counts bytes, and this counts records: with large records, a full batch may have only a few.', 'batch-size-avg cuenta bytes, y esta cuenta mensajes: con mensajes grandes, un batch lleno puede tener pocos.')),
    metric(['bufferpool-wait-ratio'], 'producer',
      { path: 'produce', at: [0, 0], what: B('send() waits for room', 'send() espera lugar'), good: L([0, 0, 0, 0, 0, 0, 0], '0', '0', 'there is always room', 'siempre hay lugar'), bad: L([0, 0, 0.1, 0.3, 0.6, 0.7, 0.8], '0.8', '0,8', 'the buffer is full', 'el buffer está lleno') },
      B('The part of the time that send() spends waiting for free memory, from 0 to 1.', 'La parte del tiempo que send() pasa esperando memoria libre, de 0 a 1.'),
      B('Above 0, the memory of buffer.memory is full: records come in faster than they leave. After max.block.ms of waiting, the send fails with a TimeoutException.', 'Si pasa de 0, la memoria de buffer.memory está llena: los mensajes entran más rápido de lo que salen. Después de max.block.ms esperando, el envío falla con una TimeoutException.'),
      B('Here your thread waits, before the record enters the buffer. In record-queue-time-avg the one that waits is a batch that is already inside.', 'Acá espera tu hilo, antes de que el mensaje entre en el buffer. En record-queue-time-avg espera un batch que ya está adentro.')),
    metric(['buffer-available-bytes'], 'producer',
      { path: 'produce', at: [1, 1], what: B('free memory for the batches', 'memoria libre para los batches'), good: L([30, 31, 30, 32, 31, 32, 31], '31 MB of 32', '31 MB de 32', 'plenty of room', 'sobra lugar'), bad: L([30, 26, 20, 12, 5, 1, 0], '0 of 32 MB', '0 de 32 MB', 'send() is about to wait', 'send() está por esperar') },
      B('How many bytes of buffer.memory are free. The default is 32 MB.', 'Cuántos bytes de buffer.memory están libres. Por defecto son 32 MB.'),
      B('It goes down before send() starts to wait, so it warns earlier than bufferpool-wait-ratio.', 'Baja antes de que send() empiece a esperar, así que avisa antes que bufferpool-wait-ratio.'),
      B('Here low is bad: it counts what is free, not what is used.', 'Acá lo malo es que baje: cuenta lo libre, no lo usado.')),
    metric(['record-error-rate', 'record-error-total'], 'producer',
      { path: 'produce', at: [0, 3], what: B('sends that ended in an error', 'envíos que terminaron en error'), good: L([0, 0, 0, 0, 0, 0, 0], '0 per second', '0 por segundo', 'nothing was lost', 'no se perdió nada'), bad: L([0, 0, 0, 12, 14, 13, 14], '14 per second', '14 por segundo', 'records that did not arrive', 'mensajes que no llegaron') },
      B('How many records per second failed for good. record-error-total is the count since the producer started.', 'Cuántos mensajes por segundo fallaron del todo. record-error-total es la cuenta desde que arrancó el productor.'),
      B('Above 0, there are records that did not reach the topic: the callback or the future of each one has the reason.', 'Si pasa de 0, hay mensajes que no llegaron al tópico: el callback o el future de cada uno tiene el motivo.'),
      B('record-retry-rate counts attempts that may still end well. This one counts those that ended badly.', 'record-retry-rate cuenta intentos que todavía pueden salir bien. Esta cuenta los que terminaron mal.')),
    metric(['record-retry-rate'], 'producer',
      { path: 'produce', at: [2, 3], what: B('sends that are tried again', 'envíos que se intentan de nuevo'), good: L([0, 0, 0, 1, 0, 0, 0], 'almost 0', 'casi 0', 'one now and then is normal', 'alguno suelto es normal'), bad: L([0, 5, 30, 50, 60, 55, 60], '60 per second', '60 por segundo', 'something fails and comes back', 'algo falla y vuelve') },
      B('How many records per second the producer sends again after a temporary error.', 'Cuántos mensajes por segundo manda otra vez el productor después de un error pasajero.'),
      B('A short rise is normal when a leader changes. If it stays high, look at the brokers and at the network: each record has until delivery.timeout.ms.', 'Que suba un rato es normal cuando cambia un leader. Si se queda alta, mirá los brokers y la red: cada mensaje tiene tiempo hasta delivery.timeout.ms.'),
      B('Retries are not losses. The ones that were lost are in record-error-rate.', 'Los reintentos no son pérdidas. Lo perdido está en record-error-rate.')),
    metric(['produce-throttle-time-avg'], 'producer',
      { path: 'produce', at: [3, 3], what: B('the broker asks for a pause', 'el broker pide una pausa'), good: L([0, 0, 0, 0, 0, 0, 0], '0 ms', '0 ms', 'below the quota', 'por debajo de la cuota'), bad: L([0, 0, 100, 300, 400, 400, 400], '400 ms', '400 ms', 'above the quota', 'por encima de la cuota') },
      B('How long the broker held this producer back because of a quota, in milliseconds.', 'Cuánto frenó el broker a este productor por una cuota, en milisegundos.'),
      B('Above 0, somebody set a quota for this client and it goes over it. More linger.ms or more memory do not help: write less, or raise the quota.', 'Si pasa de 0, alguien le puso una cuota a este cliente y la pasa. Más linger.ms o más memoria no ayudan: escribí menos, o subí la cuota.'),
      B('A slow broker shows in request-latency-avg. This one is a pause that the cluster asks for on purpose.', 'Un broker lento se ve en request-latency-avg. Esta es una pausa que el clúster pide a propósito.')),

    // The consumer.
    metric(['records-lag-max'], 'fetch',
      { path: 'consume', at: [0, 2], what: B('what is in the log and was not read yet', 'lo que está en el log y no se leyó'), good: L([20, 60, 30, 50, 20, 40, 30], '30, up and down', '30, sube y baja', 'it catches up', 'se pone al día'), bad: L([20, 100, 250, 400, 600, 800, 1000], '1000, and up', '1000, y sube', 'reads less than what is written', 'lee menos de lo que se escribe') },
      B('The lag of the partition that is furthest behind, among those of this consumer, in records.', 'El lag de la partición más atrasada, entre las de este consumidor, en mensajes.'),
      B('What matters is the slope: a peak that comes down is fine; a line that only goes up means it reads less than what is written.', 'Lo que importa es la pendiente: un pico que baja está bien; una línea que solo sube quiere decir que lee menos de lo que se escribe.'),
      B('It counts from the position of the consumer, and kafka-consumer-groups.sh from the committed offset. And if the consumer is dead it publishes nothing: that is why the lag is also watched from outside.', 'Cuenta desde la posición del consumidor, y kafka-consumer-groups.sh desde el committed offset. Y si el consumidor está muerto no publica nada: por eso el lag se mira también desde afuera.')),
    metric(['records-consumed-rate'], 'fetch',
      { path: 'consume', at: [2, 2], what: B('records that poll() delivers', 'mensajes que entrega poll()'), good: L([950, 1000, 980, 1000, 1010, 990, 1000], '1000 per second', '1000 por segundo', 'the same as is written', 'lo mismo que se escribe'), bad: L([950, 1000, 700, 400, 200, 100, 80], '80 per second', '80 por segundo', 'the rest waits in the log', 'el resto espera en el log') },
      B('How many records per second this consumer reads.', 'Cuántos mensajes por segundo lee este consumidor.'),
      B('Compare it with what the producers write to the topic. records-consumed-total is the same, counted since the start.', 'Compará con lo que los productores escriben en el tópico. records-consumed-total es lo mismo, contado desde el arranque.'),
      B('Low is not always bad: with nothing new in the topic it is 0. The one that says whether it is behind is records-lag-max.', 'Que sea baja no siempre es malo: sin nada nuevo en el tópico es 0. La que dice si está atrasado es records-lag-max.')),
    metric(['fetch-latency-avg'], 'fetch',
      { path: 'consume', at: [0, 1], what: B('from the fetch to its answer', 'del fetch a su respuesta'), good: L([8, 10, 9, 10, 8, 9, 10], '10 ms, with data', '10 ms, con datos', 'Kafka answers fast', 'Kafka contesta rápido'), bad: L([8, 10, 80, 200, 300, 280, 300], '300 ms, with data', '300 ms, con datos', 'broker or network are slow', 'lentos el broker o la red') },
      B('How long a fetch takes: from the request of the consumer to the answer of the broker, in milliseconds.', 'Cuánto tarda un fetch: desde el pedido del consumidor hasta la respuesta del broker, en milisegundos.'),
      B('If the lag grows and this one is high, look at the brokers and the network. If the lag grows and this one is low, the slow part is your code.', 'Si crece el lag y esta está alta, mirá los brokers y la red. Si crece el lag y esta está baja, lo lento es tu código.'),
      B('With a quiet topic it goes up and nothing is wrong: the broker waits for data, up to fetch.max.wait.ms (500 ms).', 'Con un tópico tranquilo sube y no hay ningún problema: el broker espera a que haya datos, hasta fetch.max.wait.ms (500 ms).')),
    metric(['fetch-rate'], 'fetch',
      { path: 'consume', at: [0, 1], what: B('how many fetches it asks for', 'cuántos fetches pide'), good: L([4, 5, 4, 5, 5, 4, 5], '5 per second', '5 por segundo', 'each one brings a lot', 'cada uno trae bastante'), bad: L([4, 20, 80, 150, 200, 190, 200], '200 per second', '200 por segundo', 'each one brings very little', 'cada uno trae muy poco') },
      B('How many fetches per second the consumer sends.', 'Cuántos fetches por segundo manda el consumidor.'),
      B('Many fetches with few records in each one load the brokers for nothing. fetch.min.bytes makes the broker wait until it has more to give.', 'Muchos fetches con pocos mensajes en cada uno cargan a los brokers para nada. fetch.min.bytes hace que el broker espere hasta tener más para dar.'),
      B('It counts requests, not records: those are in records-consumed-rate.', 'Cuenta pedidos, no mensajes: esos están en records-consumed-rate.')),
    metric(['fetch-throttle-time-avg'], 'fetch',
      { path: 'consume', at: [0, 0], what: B('the broker asks for a pause', 'el broker pide una pausa'), good: L([0, 0, 0, 0, 0, 0, 0], '0 ms', '0 ms', 'below the quota', 'por debajo de la cuota'), bad: L([0, 0, 200, 500, 600, 600, 600], '600 ms', '600 ms', 'above the quota', 'por encima de la cuota') },
      B('How long the broker held this consumer back because of a quota, in milliseconds.', 'Cuánto frenó el broker a este consumidor por una cuota, en milisegundos.'),
      B('Above 0 with a growing lag, the limit is the quota, and not your code.', 'Si pasa de 0 y el lag crece, el límite es la cuota, y no tu código.'),
      B('It is not fetch-latency-avg: that is how long the answer takes, and this is a pause asked for on purpose.', 'No es fetch-latency-avg: esa es cuánto tarda la respuesta, y esta es una pausa pedida a propósito.')),
    metric(['poll-idle-ratio-avg'], 'consumer',
      { path: 'consume', at: [2, 3], what: B('how the time is split: poll() or your code', 'cómo se reparte el tiempo: poll() o tu código'), good: L([0.8, 0.7, 0.8, 0.75, 0.8, 0.7, 0.8], '0.8', '0,8', 'it has time to spare', 'le sobra tiempo'), bad: L([0.8, 0.7, 0.4, 0.2, 0.05, 0.03, 0.02], '0.02', '0,02', 'your code takes it all', 'tu código se lleva todo') },
      B('The part of the time that the consumer spends inside poll(), waiting for records, from 0 to 1.', 'La parte del tiempo que el consumidor pasa adentro de poll(), esperando mensajes, de 0 a 1.'),
      B('Close to 1, it waits for work. Close to 0, almost all the time goes to processing: make that faster, or add consumers if there are partitions for them.', 'Cerca de 1, espera trabajo. Cerca de 0, casi todo el tiempo se va en procesar: hacé eso más rápido, o sumá consumidores si hay particiones para ellos.'),
      B('Idle sounds bad, and here high is good: it means that it keeps up.', 'Idle quiere decir ocioso y suena mal, pero acá alto es bueno: quiere decir que da abasto.')),
    metric(['time-between-poll-avg', 'time-between-poll-max'], 'consumer',
      { path: 'consume', at: [2, 4], what: B('from one poll() to the next', 'de un poll() al siguiente'), good: L([1, 1, 2, 1, 1, 2, 1], '1 s', '1 s', 'far from the limit, 5 min', 'lejos del límite, 5 min'), bad: L([1, 40, 100, 180, 250, 290, 299], '299 s', '299 s', 'about to leave the group', 'a punto de salir del grupo') },
      B('How much time passes between one call to poll() and the next, in milliseconds: the average, and the longest one in time-between-poll-max.', 'Cuánto tiempo pasa entre una llamada a poll() y la siguiente, en milisegundos: el promedio, y la más larga en time-between-poll-max.'),
      B('Compare the maximum with max.poll.interval.ms, 5 minutes by default: if it goes over it, the consumer leaves the group and there is a rebalance.', 'Compará la máxima con max.poll.interval.ms, 5 minutos por defecto: si lo pasa, el consumidor sale del grupo y hay un rebalance.'),
      B('Heartbeats go in another thread: heartbeat-rate can be perfect while the processing is stuck.', 'Los heartbeats van en otro hilo: heartbeat-rate puede estar perfecta mientras el procesamiento está trabado.')),
    metric(['heartbeat-rate'], 'coordinator',
      { path: 'group', at: [0, 1], what: B('signs of life that it sends', 'señales de vida que manda'), good: L([0.33, 0.33, 0.33, 0.33, 0.33, 0.33, 0.33], '1 every 3 s', '1 cada 3 s', 'the default interval', 'el intervalo por defecto'), bad: L([0.33, 0.33, 0.3, 0.15, 0.05, 0, 0], '0', '0', 'the group thinks it is dead', 'el grupo lo da por muerto') },
      B('How many heartbeats per second the consumer sends to its group coordinator.', 'Cuántos heartbeats por segundo le manda el consumidor a su group coordinator.'),
      B('With heartbeat.interval.ms at 3 seconds it is about 0.33. If they stop for session.timeout.ms, 45 seconds by default, the group takes its partitions away.', 'Con heartbeat.interval.ms en 3 segundos ronda 0,33. Si faltan durante session.timeout.ms, 45 segundos por defecto, el grupo le saca las particiones.'),
      B('It says that the process is alive, not that it makes progress. For that, look at time-between-poll-max and the lag.', 'Dice que el proceso está vivo, no que avanza. Para eso, mirá time-between-poll-max y el lag.')),
    metric(['commit-latency-avg'], 'coordinator',
      { path: 'consume', at: [4, 4], what: B('how long a commit takes', 'cuánto tarda un commit'), good: L([4, 5, 4, 5, 5, 4, 5], '5 ms', '5 ms', 'the coordinator is fine', 'el coordinador anda bien'), bad: L([4, 5, 50, 120, 200, 180, 200], '200 ms', '200 ms', 'slow coordinator', 'coordinador lento') },
      B('How long the group coordinator takes to answer a commit of offsets, in milliseconds.', 'Cuánto tarda el group coordinator en contestar un commit de offsets, en milisegundos.'),
      B('With commitSync() your code waits all that time. If you commit after each record, it is paid once for each record.', 'Con commitSync() tu código espera todo ese tiempo. Si confirmás después de cada mensaje, se paga una vez por mensaje.'),
      B('It does not include processing: only the trip to the coordinator and its write to __consumer_offsets.', 'No incluye el procesamiento: solo el viaje al coordinador y su escritura en __consumer_offsets.')),
    metric(['commit-rate'], 'coordinator',
      { path: 'consume', at: [4, 4], what: B('how many commits it makes', 'cuántos commits hace'), good: L([0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2], '1 every 5 s', '1 cada 5 s', 'the default auto commit', 'el auto commit por defecto'), bad: L([0.2, 100, 300, 500, 500, 480, 500], '500 per second', '500 por segundo', 'one for each record', 'uno por mensaje') },
      B('How many commits per second the consumer makes.', 'Cuántos commits por segundo hace el consumidor.'),
      B('Very high, it commits too often, and the coordinator pays for it. At 0 while it reads, nothing is being saved: a restart goes back to the last commit.', 'Muy alta, confirma demasiado seguido, y lo paga el coordinador. En 0 mientras lee, no se está guardando nada: un reinicio vuelve al último commit.'),
      B('More commits do not mean less lag. They mean fewer repeated records after a crash.', 'Más commits no quieren decir menos lag. Quieren decir menos mensajes repetidos después de una caída.')),
    metric(['rebalance-rate-per-hour'], 'coordinator',
      { path: 'rebalance', at: [1, 1], what: B('how many in an hour', 'cuántos en una hora'), good: L([0, 0, 1, 0, 0, 0, 0], 'almost 0', 'casi 0', 'only when you deploy', 'solo cuando desplegás'), bad: L([0, 5, 15, 25, 30, 28, 30], '30 per hour', '30 por hora', 'members come and go', 'miembros que entran y salen') },
      B('How many rebalances per hour this consumer takes part in.', 'En cuántos rebalances por hora participa este consumidor.'),
      B('If it does not come down, some member keeps leaving: it takes too long between polls, it restarts, or its heartbeats do not arrive.', 'Si no baja, algún miembro sale todo el tiempo: tarda demasiado entre polls, se reinicia, o sus heartbeats no llegan.'),
      B('This says how often; rebalance-latency-avg says how long each one takes. A few long ones and many short ones are different problems.', 'Esta dice cada cuánto; rebalance-latency-avg, cuánto dura cada uno. Pocos y largos o muchos y cortos son problemas distintos.'),
      ['operations', 'rebalances']),
    metric(['rebalance-latency-avg'], 'coordinator',
      { path: 'rebalance', at: [1, 1], what: B('how long each one takes', 'cuánto dura cada uno'), good: L([1, 1, 1, 2, 1, 1, 1], '1 s', '1 s', 'all answer at once', 'todos contestan enseguida'), bad: L([1, 5, 15, 30, 45, 40, 45], '45 s', '45 s', 'one member is late to join', 'un miembro tarda en sumarse') },
      B('How long the group takes to complete a rebalance, in milliseconds.', 'Cuánto tarda el grupo en completar un rebalance, en milisegundos.'),
      B('With an eager assignor nobody reads during all that time. CooperativeStickyAssignor stops only the partitions that move.', 'Con un assignor eager nadie lee durante todo ese tiempo. CooperativeStickyAssignor frena solo las particiones que se mueven.'),
      B('It is not how often they happen: that is rebalance-rate-per-hour.', 'No es cada cuánto ocurren: eso es rebalance-rate-per-hour.'),
      ['operations', 'rebalances']),

    // The brokers and the controllers.
    metric(['UnderReplicatedPartitions'], 'replicas',
      { path: 'replicas', at: [2, 2], what: B('a copy that is behind', 'una copia atrasada'), good: L([0, 0, 0, 0, 0, 0, 0], '0', '0', 'all the copies are up to date', 'todas las copias al día'), bad: L([0, 0, 25, 25, 25, 25, 25], '25, and it stays', '25, y se queda', 'a broker is down or slow', 'un broker caído o lento') },
      B('How many partitions have fewer replicas in sync than they should. Healthy: 0.', 'Cuántas particiones tienen menos réplicas en sincronía de las que deberían. Sano: 0.'),
      B('Everything still works, but there is less margin. If it goes up and stays, look for a broker that is down, a slow disk or the network. In a restart it goes up for a moment.', 'Todo sigue andando, pero queda menos margen. Si sube y se queda, buscá un broker caído, un disco lento o la red. En un reinicio sube un momento.'),
      B('It does not mean that writes fail: that is UnderMinIsrPartitionCount. Each broker counts the partitions that it leads, so add up all the brokers.', 'No quiere decir que las escrituras fallen: eso es UnderMinIsrPartitionCount. Cada broker cuenta las particiones que lidera, así que sumá todos los brokers.'),
      ['operations', 'replication']),
    metric(['UnderMinIsrPartitionCount'], 'replicas',
      { path: 'replicas', at: [1, 2], what: B('fewer copies in sync than the minimum', 'menos copias en sincronía que el mínimo'), good: L([0, 0, 0, 0, 0, 0, 0], '0', '0', 'acks=all is accepted', 'se acepta acks=all'), bad: L([0, 0, 0, 8, 8, 8, 8], '8', '8', 'acks=all is rejected there', 'ahí se rechaza acks=all') },
      B('How many partitions have fewer replicas in sync than min.insync.replicas asks for. Healthy: 0.', 'Cuántas particiones tienen menos réplicas en sincronía de las que pide min.insync.replicas. Sano: 0.'),
      B('Above 0, the writes with acks=all to those partitions fail with NotEnoughReplicasException. Consumers can still read what is there.', 'Si pasa de 0, las escrituras con acks=all en esas particiones fallan con NotEnoughReplicasException. Los consumidores todavía pueden leer lo que hay.'),
      B('UnderReplicatedPartitions warns before: with three replicas and a minimum of two, one broker down moves that one, and two move this one.', 'UnderReplicatedPartitions avisa antes: con tres réplicas y un mínimo de dos, un broker caído mueve aquella, y dos mueven esta.'),
      ['operations', 'durability']),
    metric(['OfflinePartitionsCount'], 'controller',
      { path: 'replicas', at: [0, 2], what: B('no copy can lead', 'ninguna copia puede liderar'), good: L([0, 0, 0, 0, 0, 0, 0], '0', '0', 'all have a leader', 'todas tienen leader'), bad: L([0, 0, 0, 3, 3, 3, 3], '3', '3', 'nobody reads or writes there', 'ahí nadie lee ni escribe') },
      B('How many partitions have no leader. Healthy: 0.', 'Cuántas particiones no tienen leader. Sano: 0.'),
      B('It is the most urgent of the three: those partitions neither read nor write until a replica that can lead comes back.', 'Es la más urgente de las tres: en esas particiones no se lee ni se escribe hasta que vuelva una réplica que pueda liderar.'),
      B('It is read in the controller, and the other two in the brokers.', 'Se lee en el controller, y las otras dos en los brokers.'),
      ['operations', 'replication']),
    metric(['ActiveControllerCount'], 'controller',
      { path: 'controllers', at: [0, 2], what: B('the sum of all has to be 1', 'la suma de todos tiene que dar 1'), good: L([1, 1, 1, 1, 1, 1, 1], '1', '1', 'one, and only one, decides', 'decide uno, y uno solo'), bad: L([1, 1, 1, 0, 0, 0, 0], '0, and it stays', '0, y se queda', 'nobody decides on changes', 'nadie decide los cambios') },
      B('It is 1 in the controller that is active and 0 in the others. Healthy: the sum of the cluster is exactly 1.', 'Vale 1 en el controller activo y 0 en los demás. Sano: la suma del clúster es exactamente 1.'),
      B('At 0 for more than a moment, leaders are not elected and topics cannot be created or changed.', 'En 0 por más de un momento, no se eligen leaders y no se pueden crear ni cambiar tópicos.'),
      B('A 0 in one process is normal: it is on standby. The alert goes on the sum.', 'Un 0 en un proceso es normal: está en espera. La alerta va sobre la suma.'),
      ['operations', 'replication']),

    // Kafka Streams and Kafka Connect.
    metric(['alive-stream-threads'], 'streams',
      { path: 'streams', at: [1, 1], what: B('how many threads are still alive', 'cuántos hilos siguen vivos'), good: L([4, 4, 4, 4, 4, 4, 4], '4 of 4', '4 de 4', 'as many as you set', 'los que configuraste'), bad: L([4, 4, 3, 3, 1, 0, 0], '0 of 4', '0 de 4', 'it is running and does nothing', 'está prendida y no hace nada') },
      B('How many stream threads of this instance are running or taking part in a rebalance.', 'Cuántos hilos de Kafka Streams de esta instancia están corriendo o participando de un rebalance.'),
      B('Compare it with num.stream.threads. If it goes down, a thread died from an exception. At 0 the process may still be up, and nobody processes.', 'Compará con num.stream.threads. Si baja, un hilo murió por una excepción. En 0 el proceso puede seguir prendido, y nadie procesa.'),
      B('That the process answers is not enough: a health check of Kafka Streams looks at this or at the state of the client.', 'Que el proceso conteste no alcanza: el health check de una aplicación de Kafka Streams mira esto o el estado del cliente.'),
      ['streams-internals']),
    metric(['process-rate'], 'thread',
      { path: 'streams', at: [1, 1], what: B('records that go through the topology', 'mensajes que pasan por la topología'), good: L([480, 500, 490, 500, 510, 495, 500], '500 per second', '500 por segundo', 'the same as comes in', 'lo mismo que entra'), bad: L([480, 500, 300, 150, 60, 40, 40], '40 per second', '40 por segundo', 'a slow step, or a store', 'un paso lento, o un store') },
      B('How many records per second a stream thread processes.', 'Cuántos mensajes por segundo procesa un hilo de Kafka Streams.'),
      B('Compare it with what enters the topic. To know which step is the slow one, set metrics.recording.level=debug: the metrics of each processor and each store appear.', 'Compará con lo que entra al tópico. Para saber qué paso es el lento, poné metrics.recording.level=debug: aparecen las métricas de cada procesador y cada store.'),
      B('At 0 it can be that nothing comes in, or that the thread died: alive-stream-threads tells them apart.', 'En 0 puede ser que no entre nada, o que el hilo se haya muerto: alive-stream-threads los distingue.'),
      ['streams-internals']),
    metric(['dropped-records-total'], 'task',
      { path: 'streams', at: [1, 1], what: B('records skipped, without a result', 'mensajes salteados, sin resultado'), good: L([0, 0, 0, 0, 0, 0, 0], '0, flat', '0, plana', 'nothing is skipped', 'no se saltea nada'), bad: L([0, 0, 40, 90, 150, 220, 300], '300, and up', '300, y sube', 'data is lost in silence', 'se pierden datos en silencio') },
      B('How many records Kafka Streams has skipped since the task started.', 'Cuántos mensajes salteó Kafka Streams desde que empezó la tarea.'),
      B('Usual reasons: it cannot be read and the handler says to go on, it arrived after the grace of its window, or it has no key where one is needed.', 'Motivos comunes: no se puede leer y el handler dice que siga, llegó después del grace de su ventana, o no tiene clave donde hace falta.'),
      B('It is a total, so it never goes down. What matters is whether it grows; dropped-records-rate shows that directly.', 'Es un total, así que nunca baja. Lo que importa es si crece; dropped-records-rate lo muestra directo.'),
      ['streams-internals']),
    metric(['put-batch-avg-time-ms'], 'sink',
      { path: 'sink', at: [1, 2], what: B('how long the other system takes with a batch', 'cuánto tarda el otro sistema con un lote'), good: L([30, 35, 30, 40, 35, 30, 35], '35 ms', '35 ms', 'the database keeps up', 'la base da abasto'), bad: L([30, 60, 200, 500, 800, 900, 900], '900 ms', '900 ms', 'the slow one is the database', 'la lenta es la base') },
      B('How long a sink task takes to write a batch of records in the other system, in milliseconds.', 'Cuánto tarda la tarea de un sink en escribir un lote de mensajes en el otro sistema, en milisegundos.'),
      B('If the lag of the connector grows and this one goes up, the slow part is the destination, and not Kafka.', 'Si crece el lag del connector y sube esta, lo lento es el destino, y no Kafka.'),
      B('The lag of a sink says that it is behind; this one says where. The group to look at is connect- plus the name of the connector.', 'El lag de un sink dice que está atrasado; esta dice dónde. El grupo que hay que mirar es connect- más el nombre del connector.'),
      ['connect']),
  ];

  /* Where each term is drawn: in the big picture, big, and in the one of Kafka Streams, streams. Each
     name is a piece, a part of a piece (piece.part) or an area (area:id), as in the data of each picture.
     The first picture is the one that draws it best, and the card links to it from the other. A term
     that no picture draws, such as the schema registry, has no entry. */
  const AT = {}, lanes = ['orders.p0', 'orders.p1', 'orders.p2'], clients = ['kitchen', 'billing', 'listener'], split = ['kitchen', 'billing', 'groupcoord'];
  const at = (ids, big, streams, home = 'big') => ids.split(' ').forEach((id) => {
    AT[id] = Object.fromEntries((home === 'big' ? [['big', big], ['streams', streams]] : [['streams', streams], ['big', big]]).filter(([, l]) => l));
  });
  at('event record key value header timestamp schema avro protobuf json-schema schema-id', ['orders.p0.3']);
  at('topic', ['orders', 'output'], ['area:kafka']);
  at('partition', lanes, ['orders.p0', 'orders.p1', 'orders.p2', 'repart.p0', 'repart.p1', 'repart.p2']);
  at('offset log', lanes);
  at('broker', ['orders', 'followers', 'groupcoord', 'txcoord']);
  at('cluster advertised-listener acl quota', ['area:cluster']);
  at('producer serializer partitioner murmur2 hash modulo batch linger-ms batch-size acks delivery-timeout-ms retriable-error enable-idempotence metric-record-queue-time-avg metric-batch-size-avg metric-records-per-request-avg metric-bufferpool-wait-ratio metric-buffer-available-bytes metric-record-error-rate metric-record-retry-rate metric-produce-throttle-time-avg', ['producer']);
  at('acknowledgment idempotence producer-id sequence-number metric-request-latency-avg', ['producer', 'orders']);
  at('consumer deserializer max-poll-interval-ms poll seek auto-offset-reset auto-commit consumer-record metric-records-lag-max metric-records-consumed-rate metric-fetch-latency-avg metric-fetch-rate metric-fetch-throttle-time-avg metric-poll-idle-ratio-avg metric-time-between-poll-avg', clients);
  at('bootstrap-servers', ['producer', ...clients, 'processor']);
  at('leader metric-offlinepartitionscount', ['orders']);
  at('follower metric-underreplicatedpartitions', ['followers']);
  at('replica replication-factor isr min-insync-replicas metric-underminisrpartitioncount', ['orders', 'followers']);
  at('high-watermark log-end-offset', ['orders.p0.next', 'orders.p1.next', 'orders.p2.next']);
  at('log-start-offset', ['orders.p0.0', 'orders.p1.0', 'orders.p2.0']);
  at('kraft metadata metric-activecontrollercount', ['controllers']);
  at('segment segment-bytes segment-ms', ['orders.p0']);
  at('active-segment', ['orders.p0.2', 'orders.p0.3', 'orders.p0.next']);
  at('retention retention-ms retention-bytes cleanup-policy compaction tombstone delete-retention-ms', ['orders']);
  at('consumer-group partition-owner group-id', clients, ['area:inst1', 'area:inst2']);
  at('partition-assignment-strategy range-assignor round-robin-assignor sticky-assignor rebalance cooperative-rebalance group-leader heartbeat heartbeat-interval-ms session-timeout-ms classic-protocol metric-heartbeat-rate metric-commit-latency-avg metric-commit-rate metric-rebalance-rate-per-hour metric-rebalance-latency-avg', split);
  at('group-coordinator', ['groupcoord']);
  at('committed-offset consumer-offsets', ['groupcoord.table']);
  at('lag', ['orders.p0.next', 'orders.p1.next', 'orders.p2.next', 'groupcoord.table']);
  at('at-most-once at-least-once', ['processor', 'output', 'effects', 'groupcoord']);
  at('exactly-once transaction', ['processor', 'txcoord', 'output', 'groupcoord']);
  at('transactional-id fencing', ['processor', 'txcoord']);
  at('transaction-coordinator transaction-state', ['txcoord']);
  at('transaction-marker', ['output', 'groupcoord']);
  at('read-committed last-stable-offset', ['output']);
  at('dead-letter-topic', ['output'], ['dlq']);
  at('event-id', ['db', 'orders.p0.3']);
  at('outbox cdc', ['db', 'relay']);
  at('kafka-connect connector connect-worker connect-task source smt metric-put-batch-avg-time-ms', ['connect']);
  at('sink', ['effects']);
  at('mirrormaker', ['mirror']);
  at('kafkatemplate', ['springout']);
  at('kafka-listener ackmode', ['listener']);
  at('kafka-streams application-id processing-guarantee instance metric-alive-stream-threads metric-process-rate', ['processor', 'store'], ['area:inst1', 'area:inst2'], 'streams');
  at('processor-api', ['processor'], ['area:inst1', 'area:inst2'], 'streams');
  at('topology', ['processor'], ['read1', 'join1', 'group1', 'sum1', 'read2', 'join2', 'group2', 'sum2'], 'streams');
  at('kstream', ['orders', 'processor'], ['orders', 'read1', 'read2'], 'streams');
  at('metric-dropped-records-total', ['processor'], ['read1', 'read2'], 'streams');
  at('ktable', ['store'], ['sum1', 'store1', 'sum2', 'store2'], 'streams');
  at('state-store', ['store'], ['names1', 'store1', 'names2', 'store2'], 'streams');
  at('repartition-topic', ['output'], ['repart'], 'streams');
  at('changelog', ['output'], ['changelog'], 'streams');
  at('aggregate initializer reduce grace stream-time', ['processor'], ['sum1', 'sum2'], 'streams');
  at('window tumbling-window hopping-window session-window sliding-window', ['processor', 'store'], ['sum1', 'store1', 'sum2', 'store2'], 'streams');
  at('join', ['processor'], ['join1', 'join2'], 'streams');
  at('serde', ['processor', 'store'], ['read1', 'store1', 'read2', 'store2'], 'streams');
  at('co-partitioning', ['processor']);
  at('globalktable', ['store'], ['names1', 'names2'], 'streams');
  at('interactive-query', ['store'], ['api1', 'store1', 'api2', 'store2'], 'streams');

  /* The functions of Kafka Streams: one entry each, all with the same drawing. On the left, the records
     that come in, with their key and their value; in the middle, the function and what it does here; on
     the right, what goes out. A record that does not go on is faded. The orders are those of the
     big picture of Kafka Streams. What each one says is in the Javadoc of Apache Kafka 4.3. */
  const step = (name, what, ins, outs, caption) => fig((t) => {
    const say = (v) => (Array.isArray(v) ? t(...v) : v), rows = Math.max(ins.length, outs.length, 2), h = rows * 28;
    const side = (list, x) => list.map(([k, v, cls = ''], i) => {
      const y = 18 + (h - list.length * 28) / 2 + i * 28;
      return box(x, y, 34, 22, [[say(k), 'gl-s gl-m']], cls) + box(x + 34, y, 64, 22, [[say(v), 'gl-s gl-m']], cls);
    }).join('');
    const mid = 18 + (h - 6) / 2;
    return svg(360, h + 20, label(8, 11, t('comes in', 'llega'), 'gl-s gl-b') + label(352, 11, t('goes out', 'sale'), 'gl-s gl-b', 'end') +
      side(ins, 8) + arrow(109, mid, 126, mid) + box(128, mid - 21, 104, 42, [[name, 'gl-s gl-m gl-b'], [t(...what), 'gl-s']], 'gl-dark') + (outs.length ? arrow(234, mid, 251, mid) + side(outs, 254) : label(303, mid + 4, t('nothing', 'nada'), 'gl-s', 'middle')));
  }, caption);
  const FN = [
    ['fn-stream', 'stream()', ['stream()'],
      B('The function of Kafka Streams that opens a topic as a KStream: it reads each record and turns its bytes into data that the next functions can use.', 'La función de Kafka Streams que abre un tópico como un KStream: lee cada mensaje y convierte sus bytes en datos que las funciones siguientes pueden usar.'),
      B('A topology starts with stream(), table() or globalTable(). A record whose bytes it cannot read stops the application by default, unless a handler decides something else.', 'Una topología empieza con stream(), table() o globalTable(). Un mensaje cuyos bytes no puede leer detiene la aplicación por defecto, salvo que un handler decida otra cosa.'),
      step('stream()', ['bytes into data', 'bytes a datos'], [['6f31', '63 31 …'], ['6f32', '63 32 …']], [['o1', 'c1 100', 'gl-hot'], ['o2', 'c2 50', 'gl-hot']], B('The topic keeps bytes. What comes out is an order with its customer and its amount.', 'El tópico guarda bytes. Lo que sale es un pedido con su cliente y su monto.')),
      'streams', ['read1', 'read2']],
    ['fn-table', 'table()', ['table()'],
      B('The function of Kafka Streams that opens a topic as a KTable: of each key only the latest value counts, and a null value deletes the key.', 'La función de Kafka Streams que abre un tópico como una KTable: de cada clave vale solo el último valor, y un valor null borra la clave.'),
      B('It keeps them in a state store only when something needs it, such as a join, and each instance only the keys of its partitions. A record with no key is dropped.', 'Los guarda en un state store solo cuando algo lo necesita, como un join, y cada instancia solo las claves de sus particiones. Un mensaje sin clave se descarta.'),
      step('table()', ['the latest one', 'el último'], [['c1', 'Ana'], ['c2', 'Beto'], ['c1', 'Eva']], [['c1', 'Eva', 'gl-hot'], ['c2', 'Beto']], B('Eva takes the place of Ana, because both have the key c1.', 'Eva ocupa el lugar de Ana, porque las dos tienen la clave c1.')),
      'streams', null],
    ['fn-global-table', 'globalTable()', ['globalTable()', 'globalTable'],
      B('The function of Kafka Streams that opens a topic as a GlobalKTable: every instance reads the whole topic and keeps it on its own disk.', 'La función de Kafka Streams que abre un tópico como una GlobalKTable: cada instancia lee el tópico entero y lo guarda en su propio disco.'),
      B('A join with it needs no co-partitioning. It has no changelog: the topic itself serves to rebuild it.', 'Un join con ella no necesita co-partitioning. No tiene changelog: para rehacerla alcanza con el mismo tópico.'), null,
      'streams-state', ['names1', 'names2']],
    ['fn-filter', 'filter()', ['filter()', 'filterNot()', 'filterNot'],
      B('The function of Kafka Streams that lets a record go on only if it meets a condition. The others are dropped. filterNot() does the opposite.', 'La función de Kafka Streams que deja seguir a un mensaje solo si cumple una condición. Los demás se descartan. filterNot() hace lo contrario.'),
      B('It does not touch the key and keeps nothing, so it needs neither a repartition topic nor a state store.', 'No toca la clave y no guarda nada, así que no necesita ni repartition topic ni state store.'),
      step('filter()', ['amount over 60', 'monto mayor a 60'], [['o1', 'c1 100'], ['o2', 'c2 50'], ['o3', 'c1 200']], [['o1', 'c1 100', 'gl-hot'], ['o2', 'c2 50', 'gl-gone'], ['o3', 'c1 200', 'gl-hot']], B('o2 is under the limit and does not go on.', 'o2 no llega al límite y no sigue.')),
      'streams', null],
    ['fn-map', 'map()', ['map()'],
      B('The function of Kafka Streams that makes one new record out of each one, with another key, another value or both.', 'La función de Kafka Streams que arma un mensaje nuevo a partir de cada uno, con otra clave, otro valor o las dos cosas.'),
      B('Since it may change the key, a group or a join after it goes through a repartition topic. When only the value changes, mapValues() is enough and avoids it.', 'Como puede cambiar la clave, agrupar o hacer un join después pasa por un repartition topic. Si cambia solo el valor, mapValues() alcanza y lo evita.'),
      step('map()', ['key and value', 'clave y valor'], [['o1', 'c1 100'], ['o2', 'c2 50']], [['c1', '100', 'gl-hot'], ['c2', '50', 'gl-hot']], B('The key was the order and now it is the customer. The value keeps only the amount.', 'La clave era el pedido y ahora es el cliente. En el valor queda solo el monto.')),
      'streams', null],
    ['fn-map-values', 'mapValues()', ['mapValues()', 'mapValues'],
      B('The function of Kafka Streams that changes the value of each record and leaves its key as it was. One record comes in, one goes out.', 'La función de Kafka Streams que cambia el valor de cada mensaje y deja su clave como estaba. Entra un mensaje, sale uno.'),
      B('With the same key, each record is still in its partition, so there is no repartition topic after it. It can read the key, and cannot change it.', 'Con la misma clave, cada mensaje sigue en su partición, así que después no hay repartition topic. Puede leer la clave, y no cambiarla.'),
      step('mapValues()', ['only the value', 'solo el valor'], [['o1', 'c1 100'], ['o2', 'c2 50']], [['o1', '100', 'gl-hot'], ['o2', '50', 'gl-hot']], B('The keys are the same. Of the value, only the amount is left.', 'Las claves son las mismas. Del valor queda solo el monto.')),
      'streams', null],
    ['fn-flat-map', 'flatMap()', ['flatMap()', 'flatMapValues()', 'flatMapValues'],
      B('The function of Kafka Streams that makes zero, one or several records out of each one. flatMapValues() does the same without touching the key.', 'La función de Kafka Streams que saca cero, uno o varios mensajes de cada uno. flatMapValues() hace lo mismo sin tocar la clave.'),
      B('flatMap() may change the key, so a group or a join after it goes through a repartition topic. After flatMapValues() it does not.', 'flatMap() puede cambiar la clave, así que agrupar o hacer un join después pasa por un repartition topic. Después de flatMapValues(), no.'),
      step('flatMapValues()', ['one per item', 'uno por ítem'], [['o1', ['tea, bun', 'té, pan']], ['o2', ['tea', 'té']]], [['o1', ['tea', 'té'], 'gl-hot'], ['o1', ['bun', 'pan'], 'gl-hot'], ['o2', ['tea', 'té'], 'gl-hot']], B('The order with two items gives two records, both with its key.', 'El pedido con dos ítems da dos mensajes, los dos con su clave.')),
      'streams', null],
    ['fn-select-key', 'selectKey()', ['selectKey()', 'selectKey'],
      B('The function of Kafka Streams that gives each record a new key, often taken out of its value, and leaves the value as it was.', 'La función de Kafka Streams que le pone a cada mensaje una clave nueva, muchas veces sacada de su valor, y deja el valor como estaba.'),
      B('It does not move the record, which is still in the partition of the old key. The group or the join that comes after moves it, through a repartition topic.', 'No mueve el mensaje, que sigue en la partición de la clave vieja. Lo mueve el agrupamiento o el join que viene después, por un repartition topic.'),
      step('selectKey()', ['only the key', 'solo la clave'], [['o1', 'c1 100'], ['o2', 'c2 50']], [['c1', 'c1 100', 'gl-hot'], ['c2', 'c2 50', 'gl-hot']], B('The value is the same. The key was the order and now it is the customer.', 'El valor es el mismo. La clave era el pedido y ahora es el cliente.')),
      'streams', null],
    ['fn-peek', 'peek()', ['peek()'],
      B('The function of Kafka Streams that runs an action of yours on each record, such as writing a log, and lets the record go on unchanged.', 'La función de Kafka Streams que ejecuta una acción tuya con cada mensaje, como escribir un log, y lo deja seguir sin cambios.'),
      B('The action is outside exactly-once: after a failure it may run more than once for the same record. foreach() does the same and ends there.', 'La acción queda afuera del exactly-once: después de una falla se puede ejecutar más de una vez con el mismo mensaje. foreach() hace lo mismo y termina ahí.'),
      step('peek()', ['writes a log', 'escribe un log'], [['o1', 'c1 100'], ['o2', 'c2 50']], [['o1', 'c1 100'], ['o2', 'c2 50']], B('What goes out is what came in. The log is an effect on the side.', 'Sale lo mismo que llegó. El log es un efecto aparte.')),
      'streams', null],
    ['fn-foreach', 'foreach()', ['foreach()'],
      B('The function of Kafka Streams that runs an action of yours on each record and ends there: it gives back no stream, so no other function can follow.', 'La función de Kafka Streams que ejecuta una acción tuya con cada mensaje y termina ahí: no devuelve un stream, así que no puede seguir otra función.'),
      B('The action is outside exactly-once, and may run more than once after a failure. To look at a record and let it go on, there is peek().', 'La acción queda afuera del exactly-once, y se puede ejecutar más de una vez después de una falla. Para mirar un mensaje y dejarlo seguir está peek().'),
      step('foreach()', ['prints a ticket', 'imprime un ticket'], [['o1', 'c1 100'], ['o2', 'c2 50']], [], B('The records end here. What is left is the effect.', 'Los mensajes terminan acá. Lo que queda es el efecto.')),
      'streams', null],
    ['fn-group-by-key', 'groupByKey()', ['groupByKey()', 'groupByKey'],
      B('The function of Kafka Streams that groups the records by the key that they already have. It is the step before a count, a reduce or an aggregate.', 'La función de Kafka Streams que agrupa los mensajes por la clave que ya tienen. Es el paso anterior a un count, un reduce o un aggregate.'),
      B('It adds a repartition topic only when a function before it may have changed the key, such as map() or selectKey(). A record with no key is dropped.', 'Suma un repartition topic solo si una función anterior pudo cambiar la clave, como map() o selectKey(). Un mensaje sin clave se descarta.'),
      step('groupByKey()', ['by its own key', 'por su clave'], [['o1', 'A'], ['o2', 'B'], ['o1', 'C']], [['o1', 'A, C', 'gl-hot'], ['o2', 'B']], B('The two events of o1 end up in the same group.', 'Los dos eventos de o1 quedan en el mismo grupo.')),
      'streams', ['group1', 'group2']],
    ['fn-group-by', 'groupBy()', ['groupBy()', 'groupBy'],
      B('The function of Kafka Streams that groups the records by a new key, which you choose. It is the same as selectKey() followed by groupByKey().', 'La función de Kafka Streams que agrupa los mensajes por una clave nueva, que elegís vos. Es lo mismo que selectKey() seguido de groupByKey().'),
      B('It always goes through a repartition topic, because the records of the new key may be in different partitions.', 'Siempre pasa por un repartition topic, porque los mensajes de la clave nueva pueden estar en particiones distintas.'),
      step('groupBy()', ['by the customer', 'por el cliente'], [['o1', 'c1 100'], ['o2', 'c2 50'], ['o3', 'c1 200']], [['c1', '100, 200', 'gl-hot'], ['c2', '50']], B('The two orders of c1 had different keys. With the customer as the key they are together.', 'Los dos pedidos de c1 tenían claves distintas. Con el cliente como clave quedan juntos.')),
      'streams', ['group1', 'repart', 'group2']],
    ['fn-count', 'count()', ['count()'],
      B('The function of Kafka Streams that counts the records of each key, after they are grouped. Its result is a KTable, and the number is kept in a state store.', 'La función de Kafka Streams que cuenta los mensajes de cada clave, después de agruparlos. Su resultado es una KTable, y el número se guarda en un state store.'),
      B('Each record gives a new number, unless the cache joins several changes into one. A record with no key or no value does not count.', 'Cada mensaje da un número nuevo, salvo que el cache junte varios cambios en uno. Un mensaje sin clave o sin valor no cuenta.'),
      step('count()', ['adds one', 'suma uno'], [['c1', '100'], ['c2', '50'], ['c1', '200']], [['c1', '1'], ['c2', '1'], ['c1', '2', 'gl-hot']], B('The second order of c1 finds the 1 in the state store, and gives 2.', 'El segundo pedido de c1 encuentra el 1 en el state store, y da 2.')),
      'streams', ['sum1', 'store1', 'sum2', 'store2']],
    ['fn-windowed-by', 'windowedBy()', ['windowedBy()', 'windowedBy'],
      B('The function of Kafka Streams that splits each group into windows of time, so a count or an aggregate gives one result for each key and each window.', 'La función de Kafka Streams que parte cada grupo en ventanas de tiempo, así un count o un aggregate da un resultado por cada clave y cada ventana.'),
      B('It goes between the group and the count. The key of the result brings its window too.', 'Va entre el agrupamiento y el conteo. La clave del resultado trae también su ventana.'), 'window',
      'time-windows', ['sum1', 'sum2']],
    ['fn-suppress', 'suppress()', ['suppress()'],
      B('The function of Kafka Streams that holds back the updates of a KTable. With untilWindowCloses() it gives a single result for each key and window, once the window has closed.', 'La función de Kafka Streams que retiene las actualizaciones de una KTable. Con untilWindowCloses() da un solo resultado por clave y ventana, cuando la ventana ya cerró.'),
      B('The window closes by stream time, with its grace period: if no new records arrive, that result does not come out.', 'La ventana cierra según el stream time, con su grace period: si no llegan mensajes nuevos, ese resultado no sale.'),
      step('suppress()', ['until it closes', 'hasta que cierra'], [['c1', '1'], ['c1', '2'], ['c1', '3']], [['c1', '3', 'gl-hot']], B('The count of a window went through 1, 2 and 3. Only the last number goes out.', 'La cuenta de una ventana pasó por 1, 2 y 3. Sale solo el último número.')),
      'time-windows', null],
    ['fn-left-join', 'leftJoin()', ['leftJoin()', 'leftJoin', 'outerJoin()', 'outerJoin'],
      B('A join that loses no record of the left side: the ones with no match go out too, with null in the place of the other one. outerJoin() does it with both sides.', 'Un join que no pierde ningún mensaje del lado izquierdo: los que no encuentran pareja también salen, con null en el lugar del otro. outerJoin() hace eso con los dos lados.'),
      B('Between two streams, the one with no match goes out when the window of the join closes. outerJoin() exists between two streams or two tables, and not between a stream and a table.', 'Entre dos streams, el que no encontró pareja sale cuando cierra la ventana del join. outerJoin() existe entre dos streams o entre dos tablas, y no entre un stream y una tabla.'),
      step('leftJoin()', ['c1 is Ana', 'c1 es Ana'], [['o1', 'c1 100'], ['o4', 'c3 70']], [['o1', 'Ana 100', 'gl-hot'], ['o4', 'null 70', 'gl-warn']], B('c3 has no name yet, and its order goes out all the same. With join() it would not go out.', 'c3 todavía no tiene nombre, y su pedido sale igual. Con join() no saldría.')),
      'streams-state', ['join1', 'join2']],
    ['fn-merge', 'merge()', ['merge()'],
      B('The function of Kafka Streams that puts two streams together into one, with the records of both and no change in any.', 'La función de Kafka Streams que junta dos streams en uno, con los mensajes de los dos y sin cambiar ninguno.'),
      B('It is not a join: it does not look at the keys nor pair anything. The order holds within each stream, and not between the two.', 'No es un join: no mira las claves ni arma parejas. El orden vale adentro de cada stream, y no entre los dos.'),
      step('merge()', ['web and shop', 'web y local'], [['o1', ['web', 'web']], ['o2', ['shop', 'local']], ['o3', ['web', 'web']]], [['o1', ['web', 'web'], 'gl-hot'], ['o2', ['shop', 'local'], 'gl-hot'], ['o3', ['web', 'web'], 'gl-hot']], B('The orders of the web and those of the shop were two streams, and now they are one.', 'Los pedidos de la web y los del local eran dos streams, y ahora son uno.')),
      'streams', null],
    ['fn-split', 'split()', ['split()', 'branch()'],
      B('The function of Kafka Streams that sends each record to one branch out of several: the first one whose condition it meets. Each branch() is a stream of its own.', 'La función de Kafka Streams que manda cada mensaje a una rama entre varias: la primera cuya condición cumple. Cada branch() es un stream aparte.'),
      B('A record goes to one branch at most. The ones that meet no condition go to defaultBranch(), if there is one.', 'Un mensaje va a una sola rama como máximo. Los que no cumplen ninguna condición van a defaultBranch(), si está.'),
      step('split()', ['over 60, or not', 'más de 60, o no'], [['o1', '100'], ['o2', '50'], ['o3', '200']], [['o1', '100', 'gl-hot'], ['o3', '200', 'gl-hot'], ['o2', '50']], B('o1 and o3 go to one branch, and o2 to the other. None of them goes to both.', 'o1 y o3 van a una rama, y o2 a la otra. Ninguno va a las dos.')),
      'streams', null],
    ['fn-repartition', 'repartition()', ['repartition()'],
      B('The function of Kafka Streams that sends the stream through a repartition topic because you ask for it: to give it another number of partitions, for example.', 'La función de Kafka Streams que pasa el stream por un repartition topic porque se lo pedís: para darle otra cantidad de particiones, por ejemplo.'),
      B('groupBy() and the joins do it by themselves when the key has changed.', 'groupBy() y los joins lo hacen solos cuando la clave cambió.'), 'repartition',
      'streams-internals', ['repart']],
    ['fn-to-stream', 'toStream()', ['toStream()', 'toStream'],
      B('The function of Kafka Streams that reads a KTable as a stream: each change of the table is one more record. It copies nothing: only the way to read it changes.', 'La función de Kafka Streams que lee una KTable como un stream: cada cambio de la tabla es un mensaje más. No copia nada: cambia solo la forma de leerla.'),
      B('It goes between a count and to(), since what is written to a topic is a stream.', 'Va entre un count y to(), porque lo que se escribe en un tópico es un stream.'),
      step('toStream()', ['each change', 'cada cambio'], [['c1', '100'], ['c2', '50'], ['c1', '300']], [['c1', '100', 'gl-hot'], ['c2', '50', 'gl-hot'], ['c1', '300', 'gl-hot']], B('In the table, 300 took the place of 100. In the stream, both are there.', 'En la tabla, 300 ocupó el lugar de 100. En el stream están los dos.')),
      'streams', ['totals']],
    ['fn-to-table', 'toTable()', ['toTable()', 'toTable'],
      B('The function of Kafka Streams that reads a stream as a KTable: each record replaces the one before it with the same key.', 'La función de Kafka Streams que lee un stream como una KTable: cada mensaje reemplaza al anterior de su misma clave.'),
      B('If the key changed before, it goes through a repartition topic. A record with no key is dropped.', 'Si la clave cambió antes, pasa por un repartition topic. Un mensaje sin clave se descarta.'),
      step('toTable()', ['the latest one', 'el último'], [['c1', '100'], ['c2', '50'], ['c1', '300']], [['c1', '300', 'gl-hot'], ['c2', '50']], B('Of c1 only 300 is left, which came last.', 'De c1 queda solo 300, que llegó último.')),
      'streams', null],
    ['fn-to', 'to()', ['to()'],
      B('The function of Kafka Streams that writes the stream to a topic, and ends there.', 'La función de Kafka Streams que escribe el stream en un tópico, y termina ahí.'),
      B('The topic has to exist before the application starts: Kafka Streams creates only its internal ones.', 'El tópico tiene que existir antes de que arranque la aplicación: Kafka Streams crea solo los internos.'),
      step('to()', ['data into bytes', 'datos a bytes'], [['o1', 'Ana 100'], ['o2', 'Beto 50']], [['6f31', '41 6e …', 'gl-hot'], ['6f32', '42 65 …', 'gl-hot']], B('What stream() did when reading, to() does the other way round when writing.', 'Lo que hizo stream() al leer, to() lo hace al revés al escribir.')),
      'streams', ['enriched', 'totals']],
  ].map(([id, name, words, short, more, figure, lesson, streams]) => {
    at(id, ['processor'], streams || ['area:inst1', 'area:inst2'], 'streams');
    return T(id, B(name, name), short, more, same(...words), { ...(figure ? { figure: typeof figure === 'string' ? F[figure] : figure } : {}), lessons: [lesson] });
  });

  return relate([
    T('event', B('Event', 'Evento'),
      B('A fact that happened, with its identity and context: order 42 was placed. In Kafka an event travels as a record, and nobody changes it afterwards.', 'Un hecho que ocurrió, con su identidad y su contexto: se hizo el pedido 42. En Kafka un evento viaja como un mensaje, y después nadie lo cambia.'),
      null, { en: ['event', 'events'], es: ['evento', 'eventos'] },
      { skip: same('orderId, event'), lessons: ['event-log'] }),
    T('record', B('Record', 'Mensaje'),
      B('What Kafka stores: a key, a value, a timestamp and optional headers, all as bytes, at an offset of one partition. Once written, a record does not change or move.', 'Lo que guarda Kafka: una clave, un valor, un timestamp y headers opcionales, todo como bytes, en un offset de una partición. Una vez escrito, un mensaje no cambia ni se mueve.'),
      B('Reading a record does not remove it: every group reads the same records, until retention or compaction removes them. Two sends of the same event are two records.', 'Leer un mensaje no lo borra: cada grupo lee los mismos mensajes, hasta que los saca la retention o la compaction. Dos envíos del mismo evento son dos mensajes.'),
      { en: ['record', 'records'], es: ['mensaje', 'mensajes'] },
      { skip: { en: ['with its own record'], es: [] }, lessons: ['record'] }),
    T('key', B('Key', 'Clave'),
      B('Bytes that say what a record is about, such as an order ID. The producer picks the partition from the key, so the records of one key stay in one partition, in order.', 'Bytes que dicen de qué habla un mensaje, como el ID de un pedido. El productor elige la partición según la clave, así que los mensajes de una clave quedan en una partición, en orden.'),
      B('A key is not unique: two records with the same key are two records. A record can have no key; then the producer spreads records over the partitions. In a compacted topic, the key names the row that each record updates.', 'Una clave no es única: dos mensajes con la misma clave son dos mensajes. Un mensaje puede no tener clave; entonces el productor reparte los mensajes entre las particiones. En un tópico compactado, la clave nombra la fila que actualiza cada mensaje.'),
      { en: ['key', 'keys'], es: ['clave', 'claves'] },
      { lessons: ['keys-order'] }),
    T('value', B('Value', 'Valor'),
      B('The content of a record: here, the order in JSON. Kafka keeps it as bytes and never looks inside; the serializer and the deserializer give it a shape.', 'El contenido de un mensaje: acá, el pedido en JSON. Kafka lo guarda como bytes y nunca mira adentro; el serializer y el deserializer le dan forma.'),
      B('A value can be null. A null value with a key is a tombstone: in a compacted topic it deletes that key.', 'Un valor puede ser null. Un valor null con clave es un tombstone: en un tópico compactado borra esa clave.'),
      { en: ['value', 'values'], es: ['valor', 'valores'] },
      { skip: { en: ['three values', 'default value'], es: ['tres valores', 'valor por defecto'] }, lessons: ['record'] }),
    T('header', B('Header', 'Header'),
      B('An optional key and value of metadata that travels with a record, such as event-type or a trace ID. Readers can route or trace by it without opening the value.', 'Un par opcional de clave y valor con metadatos que viaja con el mensaje, como event-type o un ID de traza. Quien lee puede rutear o seguir la traza sin abrir el valor. En español, «cabecera».'),
      null, { en: ['header', 'headers'], es: ['header', 'headers'] },
      { lessons: ['record'] }),
    T('timestamp', B('Timestamp', 'Timestamp'),
      B('The time of a record, in milliseconds since 1970. By default it is CreateTime: when the producer created the record. A topic can use LogAppendTime instead: when the broker appended it.', 'El tiempo de un mensaje, en milisegundos desde 1970. Por defecto es CreateTime: cuándo lo creó el productor. Un tópico puede usar LogAppendTime en su lugar: cuándo lo agregó el broker.'),
      null, same('timestamp', 'timestamps'),
      { lessons: ['record'] }),
    T('topic', B('Topic', 'Tópico'),
      B('A named stream of records of one kind, split into partitions. Producers write to it by name; each group reads it at its own pace, and reading does not empty it.', 'Un flujo con nombre de mensajes de una misma clase, dividido en particiones. Los productores escriben en él por su nombre; cada grupo lo lee a su ritmo, y leer no lo vacía.'),
      B('A topic is not a queue: records stay until its cleanup policy removes them. Settings such as retention.ms or cleanup.policy belong to the topic.', 'Un tópico no es una cola: los mensajes quedan hasta que los saca su política de limpieza. Configuraciones como retention.ms o cleanup.policy son del tópico.'),
      { en: ['topic', 'topics'], es: ['tópico', 'tópicos'] },
      { lessons: ['partitions'] }),
    T('partition', B('Partition', 'Partición'),
      B('One ordered, append-only log of a topic, with its own offsets. Order holds inside a partition and not across partitions, and a group gives each partition to one member at a time.', 'Un log ordenado de un tópico, en el que solo se agrega, con sus propios offsets. El orden vale dentro de una partición y no entre particiones, y un grupo le da cada partición a un solo miembro a la vez.'),
      B('A partition has a leader and followers on other brokers. The partition count is the most members of a group that can work at once, and adding partitions moves keys.', 'Una partición tiene un líder y followers en otros brokers. La cantidad de particiones es el máximo de miembros de un grupo que pueden trabajar a la vez, y sumar particiones mueve claves.'),
      { en: ['partition', 'partitions'], es: ['partición', 'particiones'] },
      { figure: F.log, lessons: ['partitions'] }),
    T('offset', B('Offset', 'Offset'),
      B('The position of a record in its partition: 0, 1, 2 and so on, given by the leader when it appends the record. It is not a global ID: offset 0 exists in every partition.', 'La posición de un mensaje en su partición: 0, 1, 2 y así, la que le da el líder al agregarlo. No es un ID global: el offset 0 existe en cada partición.'),
      B('Offsets never change. Retention and compaction remove records and leave gaps, and transaction markers take offsets too. That is why an offset cannot identify an event across copies.', 'Los offsets nunca cambian. La retention y la compaction sacan mensajes y dejan huecos, y los transaction markers también ocupan offsets. Por eso un offset no sirve para identificar un evento entre copias.'),
      same('offset', 'offsets'),
      { figure: F.log, lessons: ['offsets'] }),
    T('log', B('Log', 'Log'),
      B('A sequence of records that only grows at its end. Each partition is a log: Kafka keeps it on disk as segment files and never rewrites what is already there.', 'Una secuencia de mensajes que solo crece por el final. Cada partición es un log: Kafka lo guarda en disco como archivos de segment y nunca reescribe lo que ya está.'),
      null, { en: ['log', 'logs', 'append-only log'], es: ['log', 'logs'] },
      { skip: { en: ['change log', 'the log shows the error'], es: ['el log muestra el error'] }, figure: F.log, lessons: ['event-log'] }),
    T('broker', B('Broker', 'Broker'),
      B('A Kafka server. It keeps replicas of partitions on disk, takes the writes of the partitions it leads and answers clients. In the lab, kafka1, kafka2 and kafka3 are brokers.', 'Un servidor de Kafka. Guarda réplicas de particiones en disco, recibe las escrituras de las particiones que lidera y atiende a los clientes. En el laboratorio, kafka1, kafka2 y kafka3 son brokers.'),
      B('Brokers also hold roles: the group coordinator of some groups and the transaction coordinator of some transactional IDs. In the lab each node is also a KRaft controller.', 'Los brokers tienen además roles: group coordinator de algunos grupos y transaction coordinator de algunos transactional.id. En el laboratorio cada nodo es también un controlador KRaft.'),
      same('broker', 'brokers'),
      { lessons: ['start'] }),
    T('cluster', B('Cluster', 'Clúster'),
      B('A set of brokers that work as one Kafka, with controllers that keep its metadata. A client finds it through any of its bootstrap servers.', 'Un conjunto de brokers que funcionan como un solo Kafka, con controladores que guardan sus metadatos. Un cliente lo encuentra por cualquiera de sus bootstrap servers.'),
      B('A second cluster, such as a MirrorMaker 2 copy, is another system: its offsets do not match the offsets of this one.', 'Un segundo clúster, como una copia de MirrorMaker 2, es otro sistema: sus offsets no coinciden con los de este.'),
      { en: ['cluster', 'clusters'], es: ['clúster', 'clústeres'] },
      { lessons: ['start'] }),
    T('producer', B('Producer', 'Productor'),
      B('A client that writes records to topics. Its library serializes key and value, picks the partition, groups records in batches and waits for the acknowledgment that acks asks for.', 'Un cliente que escribe mensajes en tópicos. Su biblioteca serializa clave y valor, elige la partición, agrupa los mensajes en batches y espera la confirmación que pide acks.'),
      B('With idempotence on, the default, its own retries write each batch once. A second call to send() is not a retry.', 'Con la idempotencia activada, como viene por defecto, sus propios reintentos escriben cada batch una vez. Una segunda llamada a send() no es un reintento.'),
      { en: ['producer', 'producers'], es: ['productor', 'productores'] },
      { figure: F.batch, lessons: ['producer'] }),
    T('consumer', B('Consumer', 'Consumidor'),
      B('A client that reads records: it asks for them with poll and keeps a position in each partition. Consumers that share a group.id split the partitions of a topic between them.', 'Un cliente que lee mensajes: los pide con poll y lleva una posición en cada partición. Los consumidores que comparten un group.id se reparten las particiones de un tópico.'),
      B('The broker never pushes records. A consumer reads at its own pace and commits its offsets to say where to resume.', 'El broker nunca empuja mensajes. Un consumidor lee a su ritmo y confirma sus offsets para decir dónde retomar.'),
      { en: ['consumer', 'consumers'], es: ['consumidor', 'consumidores'] },
      { figure: F.groups, lessons: ['consumer-groups'] }),
    T('serializer', B('Serializer', 'Serializer'),
      B('Turns the key or the value into bytes before the producer sends them, for example as JSON or Avro. The reader needs the matching deserializer. A producer does not start without one for the key and one for the value: key.serializer and value.serializer have no default.', 'Convierte la clave o el valor en bytes antes de que el productor los mande, por ejemplo como JSON o Avro. Quien lee necesita el deserializer que corresponde. Un productor no arranca sin uno para la clave y otro para el valor: key.serializer y value.serializer no tienen valor por defecto. En español, «serializador».'),
      null, { en: ['serializer', 'serializers', 'key.serializer', 'value.serializer', 'JacksonJsonSerializer', 'serializes', 'serialized'], es: ['serializer', 'serializers', 'key.serializer', 'value.serializer', 'JacksonJsonSerializer', 'serializa', 'serializado'] },
      { lessons: ['schemas'] }),
    T('deserializer', B('Deserializer', 'Deserializer'),
      B('Turns the bytes of a key or a value back into an object when a consumer reads. Both are required: key.deserializer and value.deserializer have no default. If it fails, poll() throws RecordDeserializationException, and the position stays on that record.', 'Vuelve a convertir en objeto los bytes de una clave o de un valor cuando un consumidor lee. Los dos son obligatorios: key.deserializer y value.deserializer no tienen valor por defecto. Si falla, poll() lanza RecordDeserializationException, y la posición queda en ese mensaje. En español, «deserializador».'),
      B('Every later poll() fails the same way until the application decides: stop, or seek past the record, usually after copying it to a dead letter topic.', 'Cada poll() siguiente falla igual hasta que la aplicación decide: parar, o hacer seek más allá del mensaje, en general después de copiarlo a un dead letter topic.'),
      { en: ['deserializer', 'deserializers', 'key.deserializer', 'value.deserializer', 'deserialization', 'deserialized', 'RecordDeserializationException'], es: ['deserializer', 'deserializers', 'key.deserializer', 'value.deserializer', 'deserialización', 'deserializar', 'RecordDeserializationException'] },
      { figure: F.dlt, lessons: ['errors-retries'] }),
    T('serde', B('Serde', 'Serde'),
      B('A serializer and its deserializer together: what Kafka Streams uses to turn a key or a value into bytes, and back. Serdes.String() and Serdes.Double() come with Kafka.', 'Un serializer y su deserializer juntos: lo que usa Kafka Streams para pasar una clave o un valor a bytes, y de vuelta. Serdes.String() y Serdes.Double() vienen con Kafka.'),
      B('It is needed each time a record crosses the edge of the program: to read a topic, to save in a state store or a repartition topic, and to write. If you do not say which one, default.key.serde and default.value.serde are used. When a step changes the type, say the new one with Consumed, Grouped, Materialized or Produced: without it, saving fails with a ClassCastException.', 'Hace falta cada vez que un mensaje cruza el borde del programa: para leer un tópico, para guardar en un state store o en un repartition topic, y para escribir. Si no decís cuál, se usan default.key.serde y default.value.serde. Cuando un paso cambia el tipo, decí el nuevo con Consumed, Grouped, Materialized o Produced: sin eso, al guardar falla con una ClassCastException.'),
      same('serde', 'serdes', 'default.key.serde', 'default.value.serde'), { figure: F.serde, lessons: ['streams', 'streams-state'] }),
    T('partitioner', B('Partitioner', 'Partitioner'),
      B('The part of the producer that picks the partition of each record. With a key: murmur2 of the key\'s bytes, made positive, modulo the number of partitions. The same key lands in the same partition while that number holds.', 'La parte del productor que elige la partición de cada mensaje. Con clave: murmur2 de los bytes de la clave, hecho positivo, módulo la cantidad de particiones. La misma clave cae en la misma partición mientras esa cantidad no cambie. En español, «particionador».'),
      B('Without a key, the producer fills a batch for one partition and then moves to another. A record can also name its partition, and then nothing is computed.', 'Sin clave, el productor llena un batch para una partición y después pasa a otra. Un mensaje también puede nombrar su partición, y entonces no se calcula nada.'),
      { en: ['partitioner'], es: ['partitioner'] },
      { figure: F.murmur, lessons: ['keys-order'] }),
    T('murmur2', B('murmur2', 'murmur2'),
      B('The hash function that the producer applies to a key\'s bytes: fast, not cryptographic, 32 bits. The same bytes always give the same number, so the same key always gives the same partition.', 'La función de hash que el productor aplica a los bytes de una clave: rápida, no criptográfica, de 32 bits. Los mismos bytes dan siempre el mismo número, así que la misma clave da siempre la misma partición.'),
      B('The number can be negative, so the partitioner clears its sign bit (& 0x7fffffff) before taking it modulo the partition count. order-42 gives 501153024, and 501153024 modulo 3 is 0: partition 0. A client in another language must use this same hash to send a key to the same partition.', 'El número puede ser negativo, así que el partitioner le apaga el bit de signo (& 0x7fffffff) antes de aplicar módulo la cantidad de particiones. order-42 da 501153024, y 501153024 módulo 3 es 0: la partición 0. Un cliente en otro lenguaje tiene que usar este mismo hash para mandar una clave a la misma partición.'),
      same('murmur2'),
      { figure: F.murmur, lessons: ['keys-order'] }),
    T('hash', B('Hash', 'Hash'),
      B('A function that turns any input into a number of fixed size. The same input always gives the same number, and inputs that differ a little give numbers that differ a lot.', 'Una función que convierte cualquier entrada en un número de tamaño fijo. La misma entrada da siempre el mismo número, y entradas apenas distintas dan números muy distintos.'),
      B('The producer hashes each key with murmur2, which spreads keys evenly over the partitions.', 'El productor calcula el hash de cada clave con murmur2, que reparte las claves de forma pareja entre las particiones.'),
      { en: ['hash', 'hashes', 'hashed'], es: ['hash'] },
      { figure: F.murmur, lessons: ['keys-order'] }),
    T('modulo', B('Modulo', 'Módulo'),
      B('The remainder of a division: 7 modulo 3 is 1. The partitioner takes the hash modulo the number of partitions, so the result is always a partition from 0 to that number minus 1.', 'El resto de una división: 7 módulo 3 es 1. El partitioner aplica módulo la cantidad de particiones al hash, así que el resultado es siempre una partición de 0 a esa cantidad menos 1.'),
      B('That is why adding partitions moves keys: the same hash leaves another remainder. order-1 goes to partition 1 with 3 partitions and to partition 2 with 4. Records already written stay where they were.', 'Por eso sumar particiones mueve claves: el mismo hash deja otro resto. order-1 va a la partición 1 con 3 particiones y a la 2 con 4. Los mensajes ya escritos se quedan donde estaban.'),
      { en: ['modulo'], es: ['módulo'] },
      { figure: F.modulo, lessons: ['keys-order'] }),
    T('batch', B('Batch', 'Batch'),
      B('Records for the same partition that the producer sends together, in one request. Fewer, larger requests carry more records per second; each record waits a little for its batch.', 'Mensajes para la misma partición que el productor manda juntos, en un solo pedido. Menos pedidos y más grandes llevan más mensajes por segundo; cada mensaje espera un poco a su batch. En español, «lote».'),
      B('A batch leaves when it reaches batch.size, or when linger.ms has passed. The leader appends the whole batch, and an idempotent producer numbers each batch.', 'Un batch sale cuando llega a batch.size, o cuando pasó linger.ms. El líder agrega el batch entero, y un productor idempotente numera cada batch.'),
      { en: ['batch', 'batches'], es: ['batch', 'batches'] },
      { figure: F.batch, lessons: ['producer'] }),
    T('linger-ms', B('linger.ms', 'linger.ms'),
      B('Producer setting: how long a batch that is not full waits for more records before it leaves. In Kafka 4.4 the default is 5 ms: a little latency for larger batches.', 'Configuración del productor: cuánto espera un batch que no está lleno por más mensajes antes de salir. En Kafka 4.4 el valor por defecto es 5 ms: un poco de latencia a cambio de batches más grandes.'),
      null, same('linger.ms'),
      { figure: F.batch, lessons: ['producer'] }),
    T('batch-size', B('batch.size', 'batch.size'),
      B('Producer setting: the most bytes the producer puts in one batch for a partition, 16384 by default. A full batch leaves without waiting for linger.ms.', 'Configuración del productor: la mayor cantidad de bytes que el productor pone en un batch para una partición, 16384 por defecto. Un batch lleno sale sin esperar linger.ms.'),
      null, same('batch.size'),
      { figure: F.batch, lessons: ['producer'] }),
    T('acks', B('acks', 'acks'),
      B('Producer setting: how many replicas must have a record before the leader answers. 0, no answer; 1, the leader alone; all, every in-sync replica. The default is all.', 'Configuración del productor: cuántas réplicas tienen que tener un mensaje antes de que el líder responda. 0, sin respuesta; 1, solo el líder; all, todas las réplicas in-sync. El valor por defecto es all.'),
      B('With acks=all, the topic\'s min.insync.replicas sets the floor: below it the write fails instead of being weaker. With acks=1, a record that only the leader had can be lost if the leader fails.', 'Con acks=all, el min.insync.replicas del tópico pone el piso: por debajo, la escritura falla en lugar de ser más débil. Con acks=1, un mensaje que solo tenía el líder se puede perder si el líder cae.'),
      same('acks'),
      { figure: F.acks, lessons: ['durability'] }),
    T('acknowledgment', B('Acknowledgment', 'Confirmación'),
      B('The broker\'s answer to a write: the topic, the partition and the offset where the record was stored. It means stored, not processed by anyone.', 'La respuesta del broker a una escritura: el tópico, la partición y el offset donde quedó guardado el mensaje. Quiere decir guardado, no procesado por alguien.'),
      B('acks says when it is sent. If it is lost on the way back, the producer cannot tell whether the record was stored, and retries.', 'acks dice cuándo se manda. Si se pierde en el camino de vuelta, el productor no puede saber si el mensaje quedó guardado, y reintenta.'),
      { en: ['acknowledgment', 'acknowledgments'], es: ['confirmación', 'confirmaciones'] },
      { figure: F.acks, lessons: ['durability'] }),
    T('delivery-timeout-ms', B('delivery.timeout.ms', 'delivery.timeout.ms'),
      B('Producer setting: the longest time to report success or failure after send() returns, retries included. 2 minutes by default; after that the producer reports the failure.', 'Configuración del productor: el tiempo máximo para informar éxito o error después de que send() vuelve, reintentos incluidos. 2 minutos por defecto; después, el productor informa el error.'),
      null, same('delivery.timeout.ms'),
      { lessons: ['errors-retries'] }),
    T('retriable-error', B('Retriable error', 'Retriable error'),
      B('An error that can go away by trying again, such as a leader that moved to another broker. The producer retries it by itself, with fresh metadata, until delivery.timeout.ms runs out.', 'Un error que puede desaparecer si se vuelve a probar, como un líder que pasó a otro broker. El productor lo reintenta por su cuenta, con metadatos nuevos, hasta que se cumple delivery.timeout.ms. En español, «error reintentable».'),
      null, { en: ['retriable error', 'retriable errors'], es: ['retriable error', 'retriable errors'] },
      { lessons: ['errors-retries'] }),
    T('idempotence', B('Idempotence', 'Idempotencia'),
      B('Doing something twice has the same effect as doing it once. An idempotent producer makes its own retries safe; an idempotent reader stores the event ID with its effect and skips repeats.', 'Hacer algo dos veces tiene el mismo efecto que hacerlo una. Un productor idempotente vuelve seguros sus propios reintentos; un lector idempotente guarda el ID del evento junto con su efecto y saltea las repeticiones.'),
      B('Producer idempotence covers the retries of one producer only: a second call to send(), or an application that restarts and sends again, writes a second record.', 'La idempotencia del productor cubre solo los reintentos de un productor: una segunda llamada a send(), o una aplicación que reinicia y vuelve a mandar, escribe un segundo mensaje.'),
      { en: ['idempotence', 'idempotent'], es: ['idempotencia', 'idempotente'] },
      { figure: F.idem, lessons: ['idempotence'] }),
    T('enable-idempotence', B('enable.idempotence', 'enable.idempotence'),
      B('Producer setting, true by default: the broker gives the producer an ID, the producer numbers its batches, and a retried batch is written once.', 'Configuración del productor, activada por defecto: el broker le da un ID al productor, el productor numera sus batches, y un batch reintentado se escribe una sola vez.'),
      null, same('enable.idempotence'),
      { figure: F.idem, lessons: ['idempotence'] }),
    T('producer-id', B('Producer ID', 'Producer ID'),
      B('A number that the broker gives an idempotent producer. With it and a sequence number per partition, the leader recognizes a batch it already appended and does not write it again.', 'Un número que el broker le da a un productor idempotente. Con él y un sequence number por partición, el líder reconoce un batch que ya agregó y no lo vuelve a escribir. En español, «ID de productor».'),
      null, { en: ['producer ID', 'producer IDs'], es: ['producer ID', 'producer IDs'] },
      { figure: F.idem, lessons: ['idempotence'] }),
    T('sequence-number', B('Sequence number', 'Sequence number'),
      B('The number an idempotent producer gives each record before sending it: 0, 1, 2 and so on, counting per partition. The leader remembers the last ones it stored for each producer ID, and drops a batch it has already seen.', 'El número que un productor idempotente le da a cada mensaje antes de mandarlo: 0, 1, 2 y así, contando por partición. El líder recuerda los últimos que guardó para cada producer ID, y descarta un batch que ya vio. En español, «número de secuencia».'),
      null, { en: ['sequence number', 'sequence numbers'], es: ['sequence number', 'sequence numbers'] },
      { figure: F.idem, lessons: ['idempotence'] }),
    T('leader', B('Leader', 'Líder'),
      B('The replica of a partition that takes its writes and, by default, serves its reads. Each partition has one leader at a time; if its broker fails, the controllers choose another among the in-sync replicas.', 'La réplica de una partición que recibe sus escrituras y, por defecto, atiende sus lecturas. Cada partición tiene un líder a la vez; si su broker cae, los controladores eligen otro entre las réplicas in-sync.'),
      null, { en: ['leader', 'leaders'], es: ['líder', 'líderes'] },
      { figure: F.repl, lessons: ['replication'] }),
    T('follower', B('Follower', 'Follower'),
      B('A replica of a partition on another broker. It fetches the leader\'s log to stay a copy; if it keeps up, it is in the ISR and can become the leader.', 'Una réplica de una partición en otro broker. Copia el log del líder para seguir siendo una copia; si sigue el ritmo, está en el ISR y puede pasar a ser líder. En español, «seguidora».'),
      null, { en: ['follower', 'followers'], es: ['follower', 'followers'] },
      { figure: F.repl, lessons: ['replication'] }),
    T('replica', B('Replica', 'Réplica'),
      B('A copy of a partition on one broker. One replica is the leader and the rest are followers; together they keep the records readable when a broker fails.', 'Una copia de una partición en un broker. Una réplica es el líder y las demás son followers; entre todas mantienen legibles los mensajes cuando cae un broker.'),
      B('Replicas are not backups: whatever removes a record, such as retention or a deleted topic, removes it from every replica.', 'Las réplicas no son backups: lo que saca un mensaje, como la retention o un tópico borrado, lo saca de todas las réplicas.'),
      { en: ['replica', 'replicas', 'replicated', 'replication'], es: ['réplica', 'réplicas', 'replicado', 'replicada', 'replicación'] },
      { figure: F.repl, lessons: ['replication'] }),
    T('replication-factor', B('Replication factor', 'Replication factor'),
      B('How many replicas each partition has. Replication factor 3 means three copies on three brokers: a leader and two followers. It is not the number of partitions.', 'Cuántas réplicas tiene cada partición. Replication factor 3 quiere decir tres copias en tres brokers: un líder y dos followers. No es la cantidad de particiones. En español, «factor de replicación».'),
      null, { en: ['replication factor'], es: ['replication factor'] },
      { figure: F.repl, lessons: ['replication'] }),
    T('isr', B('ISR', 'ISR'),
      B('In-sync replicas: the leader and the followers that keep up with it. With acks=all a write waits for all of them, and a new leader is chosen among them.', 'Las réplicas in-sync: el líder y los followers que siguen su ritmo. Con acks=all una escritura espera a todas, y un líder nuevo se elige entre ellas. En español, «réplicas sincronizadas».'),
      B('A follower that falls behind leaves the ISR and comes back once it catches up. min.insync.replicas sets how small the ISR may get before writes with acks=all fail.', 'Un follower que se atrasa sale del ISR y vuelve cuando se pone al día. min.insync.replicas fija cuán chico puede quedar el ISR antes de que fallen las escrituras con acks=all.'),
      { en: ['ISR', 'in-sync replica', 'in-sync replicas', 'in-sync follower'], es: ['ISR', 'réplica in-sync', 'réplicas in-sync', 'follower in-sync'] },
      { figure: F.repl, lessons: ['replication'] }),
    T('min-insync-replicas', B('min.insync.replicas', 'min.insync.replicas'),
      B('Topic or broker setting: the fewest in-sync replicas, the leader included, that a write with acks=all needs. Below it the write fails with an error instead of being weaker.', 'Configuración del tópico o del broker: la menor cantidad de réplicas in-sync, el líder incluido, que necesita una escritura con acks=all. Por debajo, la escritura falla con un error en lugar de ser más débil.'),
      B('The default is 1. With replication factor 3, 2 is common: one broker can be down and writes go on.', 'El valor por defecto es 1. Con replication factor 3 es común usar 2: puede faltar un broker y las escrituras siguen.'),
      same('min.insync.replicas'),
      { figure: F.acks, lessons: ['durability'] }),
    T('high-watermark', B('High watermark', 'High watermark'),
      B('The offset up to which every in-sync replica has the records of a partition. Records below it are committed and readers see them; a record above it is only on some replicas and stays hidden.', 'El offset hasta el que todas las réplicas in-sync tienen los mensajes de una partición. Los mensajes de abajo están confirmados y quien lee los ve; uno de arriba está solo en algunas réplicas y queda oculto.'),
      B('A committed record survives the loss of the leader, because the new leader comes from the ISR and has it.', 'Un mensaje confirmado sobrevive a la caída del líder, porque el líder nuevo sale del ISR y lo tiene.'),
      same('high watermark'),
      { figure: F.repl, lessons: ['replication'] }),
    T('log-end-offset', B('Log end offset', 'Log end offset'),
      B('The offset that the next record of a partition will get: one past the last record. Lag is measured from it.', 'El offset que va a recibir el próximo mensaje de una partición: uno más que el último mensaje. El lag se mide desde ahí. En español, «offset final del log».'),
      null, { en: ['log end offset'], es: ['log end offset'] },
      { figure: F.log, lessons: ['offsets'] }),
    T('log-start-offset', B('Log start offset', 'Log start offset'),
      B('The first offset that still exists in a partition. Retention moves it forward when it deletes a segment; the records that remain keep their numbers.', 'El primer offset que todavía existe en una partición. La retention lo corre hacia adelante cuando borra un segment; los mensajes que quedan conservan sus números.'),
      B('A group whose committed offset fell below it has lost those records: auto.offset.reset decides where it goes on.', 'Un grupo cuyo committed offset quedó por debajo perdió esos mensajes: auto.offset.reset decide dónde sigue.'),
      same('log start offset'),
      { figure: F.seg, lessons: ['retention'] }),
    T('kraft', B('KRaft controller', 'Controlador KRaft'),
      B('A node that keeps the cluster metadata: topics, partitions, leaders and configuration. The controllers replicate it in a log and agree by majority; one of them, the active controller, makes the changes.', 'Un nodo que guarda los metadatos del clúster: tópicos, particiones, líderes y configuración. Los controladores los replican en un log y acuerdan por mayoría; uno de ellos, el controlador activo, hace los cambios.'),
      B('With three controllers, two make a majority, so one can fail. Their log, __cluster_metadata, also keeps the ACLs and the quotas. It has no records of your topics, and no offsets of the groups: those are in __consumer_offsets. In the lab each node is a broker and a controller.', 'Con tres controladores, dos forman mayoría, así que uno puede caer. Su log, __cluster_metadata, guarda también las ACLs y las cuotas. No tiene mensajes de tus tópicos, ni los offsets de los grupos: esos están en __consumer_offsets. En el laboratorio cada nodo es broker y controlador.'),
      { en: ['KRaft controller', 'KRaft controllers', 'KRaft', 'controller', 'controllers', 'active controller', 'quorum'], es: ['controlador KRaft', 'controladores KRaft', 'KRaft', 'controlador', 'controladores', 'controlador activo', 'quórum'] },
      { figure: F.kraft, lessons: ['start'] }),
    T('metadata', B('Metadata', 'Metadatos'),
      B('The map of the cluster: topics, partitions, the leader and ISR of each partition, and configuration. The controllers agree on it; every broker has a copy, and every client keeps one to know whom to ask.', 'El mapa del clúster: tópicos, particiones, el líder y el ISR de cada partición, y la configuración. Los controladores lo acuerdan; cada broker tiene una copia, y cada cliente guarda una para saber a quién pedirle.'),
      null, { en: ['metadata', 'cluster metadata', 'metadata log'], es: ['metadatos', 'metadatos del clúster', 'log de metadatos'] },
      { figure: F.boot, lessons: ['start'] }),
    T('bootstrap-servers', B('Bootstrap servers', 'Bootstrap servers'),
      B('The host:port list a client starts with, bootstrap.servers. One broker that answers is enough: from it the client gets the metadata of the whole cluster, and then it talks to each leader directly.', 'La lista de host:puerto con la que arranca un cliente, bootstrap.servers. Alcanza con un broker que conteste: de él el cliente obtiene los metadatos de todo el clúster, y después habla directo con cada líder. En español, «servidores de arranque».'),
      null, { en: ['bootstrap servers', 'bootstrap.servers', 'bootstrap'], es: ['bootstrap servers', 'bootstrap.servers', 'bootstrap'] },
      { figure: F.boot, lessons: ['start'] }),
    T('advertised-listener', B('Advertised listener', 'Advertised listener'),
      B('The address a broker gives clients to reach it. Bootstrap finds the cluster; the advertised listeners say where to connect next. In the lab it is kafka1:9092 inside Docker and localhost:19092 from your computer.', 'La dirección que un broker les da a los clientes para llegar a él. Bootstrap encuentra el clúster; los advertised listeners dicen dónde conectarse después. En el laboratorio es kafka1:9092 adentro de Docker y localhost:19092 desde tu computadora. En español, «listener anunciado».'),
      null, { en: ['advertised listener', 'advertised listeners'], es: ['advertised listener', 'advertised listeners'] },
      { figure: F.boot, lessons: ['start'] }),
    T('segment', B('Segment', 'Segment'),
      B('One file of a partition\'s log on disk. New records go to the last one, the active segment; a segment closes at segment.bytes or after segment.ms, and retention deletes whole segments.', 'Un archivo del log de una partición en disco. Los mensajes nuevos van al último, el active segment; un segment se cierra al llegar a segment.bytes o después de segment.ms, y la retention borra segments enteros. En español, «segmento».'),
      null, { en: ['segment', 'segments'], es: ['segment', 'segments'] },
      { figure: F.seg, lessons: ['retention'] }),
    T('active-segment', B('Active segment', 'Active segment'),
      B('The last segment of a partition, the one that receives new records. It is the last one that retention deletes: only when all its records have expired, and then the broker opens an empty one first. Compaction never touches it.', 'El último segment de una partición, el que recibe los mensajes nuevos. Es el último que borra la retention: solo cuando vencieron todos sus mensajes, y entonces el broker abre antes uno vacío. La compaction nunca lo toca. En español, «segmento activo».'),
      null, { en: ['active segment'], es: ['active segment'] },
      { figure: F.seg, lessons: ['retention'] }),
    T('segment-bytes', B('segment.bytes', 'segment.bytes'),
      B('Topic setting: the size at which the active segment closes and a new one opens. 1 GiB by default.', 'Configuración del tópico: el tamaño al que se cierra el active segment y se abre uno nuevo. 1 GiB por defecto.'),
      null, same('segment.bytes'),
      { lessons: ['retention'] }),
    T('segment-ms', B('segment.ms', 'segment.ms'),
      B('Topic setting: the time after which the active segment closes even if it is not full. 7 days by default.', 'Configuración del tópico: el tiempo después del cual se cierra el active segment aunque no esté lleno. 7 días por defecto.'),
      null, same('segment.ms'),
      { lessons: ['retention'] }),
    T('retention', B('Retention', 'Retention'),
      B('How much history a topic keeps. With cleanup.policy=delete, a segment goes whole once its newest record is older than retention.ms or the partition is over retention.bytes, whether anyone read it or not.', 'Cuánta historia conserva un tópico. Con cleanup.policy=delete, un segment se va entero cuando su mensaje más nuevo es más viejo que retention.ms o la partición pasa de retention.bytes, lo haya leído alguien o no. En español, «retención».'),
      B('The broker looks for segments to delete every five minutes. Offsets are not renumbered: the log start offset moves forward, and a group that fell behind loses what it had not read.', 'El broker busca segments para borrar cada cinco minutos. Los offsets no se renumeran: el log start offset avanza, y un grupo que quedó atrás pierde lo que no había leído.'),
      { en: ['retention'], es: ['retention'] },
      { figure: F.seg, lessons: ['retention'] }),
    T('retention-ms', B('retention.ms', 'retention.ms'),
      B('Topic setting: how long records are kept. A segment is deleted when its newest record passes that age, so the older ones beside it stay until then. 7 days by default; -1 means no time limit.', 'Configuración del tópico: cuánto se conservan los mensajes. Un segment se borra cuando su mensaje más nuevo pasa esa edad, así que los más viejos que lo acompañan se quedan hasta entonces. 7 días por defecto; -1 quiere decir sin límite de tiempo.'),
      null, same('retention.ms'),
      { figure: F.seg, lessons: ['retention'] }),
    T('retention-bytes', B('retention.bytes', 'retention.bytes'),
      B('Topic setting: the most bytes a partition keeps; while it is over, the oldest segment goes. -1, the default, means no size limit.', 'Configuración del tópico: la mayor cantidad de bytes que conserva una partición; mientras la pasa, se va el segment más viejo. -1, el valor por defecto, quiere decir sin límite de tamaño.'),
      null, same('retention.bytes'),
      { lessons: ['retention'] }),
    T('cleanup-policy', B('cleanup.policy', 'cleanup.policy'),
      B('Topic setting that says how old records go. delete, the default, removes old segments by age or size; compact keeps the latest record of each key; a topic can use both.', 'Configuración del tópico que dice cómo se van los mensajes viejos. delete, el valor por defecto, saca segments viejos por antigüedad o tamaño; compact conserva el último mensaje de cada clave; un tópico puede usar las dos.'),
      null, { en: ['cleanup.policy', 'cleanup policy'], es: ['cleanup.policy', 'política de limpieza'] },
      { lessons: ['retention'] }),
    T('compaction', B('Compaction', 'Compaction'),
      B('A cleanup policy that keeps at least the latest record of each key. The log cleaner copies closed segments without the older records of each key; the records that stay keep their offsets and their order.', 'Una política de limpieza que conserva al menos el último mensaje de cada clave. El limpiador del log copia los segments cerrados sin los mensajes viejos de cada clave; los que quedan conservan sus offsets y su orden. En español, «compactación».'),
      B('It happens later, never when a record is written, and never in the active segment. A reader that asks for an offset that is gone gets the next record that is still there.', 'Pasa después, nunca al escribir el mensaje, y nunca en el active segment. Quien pide un offset que ya no está recibe el próximo mensaje que sigue ahí.'),
      { en: ['compaction', 'compacted', 'cleaner', 'log cleaner'], es: ['compaction', 'compactado', 'compactada', 'limpiador', 'limpiador del log'] },
      { figure: F.comp, lessons: ['compaction'] }),
    T('tombstone', B('Tombstone', 'Tombstone'),
      B('A record with a key and a null value. In a compacted topic it deletes that key: the cleaner later removes the older records of the key, and the tombstone itself after delete.retention.ms.', 'Un mensaje con clave y valor null. En un tópico compactado borra esa clave: después el limpiador saca los mensajes viejos de esa clave, y el tombstone mismo pasado delete.retention.ms.'),
      null, same('tombstone', 'tombstones'),
      { figure: F.comp, lessons: ['compaction'] }),
    T('delete-retention-ms', B('delete.retention.ms', 'delete.retention.ms'),
      B('Topic setting of compacted topics: how long a tombstone stays readable before the cleaner removes it, one day by default. A reader that rebuilds its state from offset 0 must finish within it to see every delete.', 'Configuración de los tópicos compactados: cuánto queda legible un tombstone antes de que el limpiador lo saque, un día por defecto. Quien reconstruye su estado desde el offset 0 tiene que terminar dentro de ese tiempo para ver cada borrado.'),
      null, same('delete.retention.ms'),
      { figure: F.comp, lessons: ['compaction'] }),
    T('consumer-group', B('Consumer group', 'Consumer group'),
      B('Consumers that share a group.id and split the partitions of a topic: each partition goes to one member at a time. Different groups read the same records independently, each with its own committed offsets.', 'Consumidores que comparten un group.id y se reparten las particiones de un tópico: cada partición va a un solo miembro a la vez. Grupos distintos leen los mismos mensajes sin depender uno de otro, cada uno con sus committed offsets. En español, «grupo de consumidores».'),
      B('A group with more members than partitions leaves some members idle. The group coordinator tracks the members and runs the rebalances.', 'Un grupo con más miembros que particiones deja miembros sin trabajo. El group coordinator sigue a los miembros y lleva los rebalances.'),
      { en: ['consumer group', 'consumer groups', 'group', 'groups'], es: ['consumer group', 'consumer groups', 'grupo', 'grupos'] },
      { skip: { en: ['group of records', 'groups records'], es: ['grupo de mensajes'] }, figure: F.groups, lessons: ['consumer-groups'] }),
    T('partition-owner', B('Owner of a partition', 'Dueño de una partición'),
      B('Inside a consumer group, the member that has a partition assigned: the only one of that group that reads it. Each partition has one owner per group at a time; another group has its own.', 'Adentro de un consumer group, el miembro que tiene asignada una partición: el único de ese grupo que la lee. Cada partición tiene un solo dueño por grupo a la vez; otro grupo tiene el suyo.'),
      B('The owner reads the partition in order and commits its offsets. A member can own several partitions, but a partition never has two owners in the same group. In a rebalance a partition can change owner, and the new one starts at the committed offset.', 'El dueño lee la partición en orden y confirma sus offsets. Un miembro puede ser dueño de varias particiones, pero una partición nunca tiene dos dueños en el mismo grupo. En un rebalance una partición puede cambiar de dueño, y el nuevo empieza en el committed offset.'),
      { en: ['owner of a partition', 'owner', 'owners'], es: ['dueño de una partición', 'dueño', 'dueños'] },
      { skip: { en: ['needs an owner', 'an owner and a way', 'the owner wants'], es: ['es dueño del consumidor', 'un dueño y una forma', 'el dueño quiere'] }, figure: F.groups, lessons: ['consumer-groups'] }),
    T('group-id', B('group.id', 'group.id'),
      B('Consumer setting that names the group a consumer joins. Same group.id: the partitions are split. Another group.id: a separate reader of the whole topic, with its own offsets.', 'Configuración del consumidor que nombra el grupo al que se suma. Mismo group.id: se reparten las particiones. Otro group.id: otro lector de todo el tópico, con sus propios offsets.'),
      null, { en: ['group.id', 'group ID', 'group IDs'], es: ['group.id', 'ID de grupo', 'IDs de grupo'] },
      { figure: F.groups, lessons: ['consumer-groups'] }),
    T('partition-assignment-strategy', B('partition.assignment.strategy', 'partition.assignment.strategy'),
      B('Consumer setting with the assignors that decide which member gets which partitions in the classic protocol. The default list is Range, then CooperativeSticky.', 'Configuración del consumidor con los asignadores que deciden qué miembro se queda con qué particiones en el protocolo clásico. La lista por defecto es Range y después CooperativeSticky.'),
      null, same('partition.assignment.strategy'),
      { figure: F.reb, lessons: ['rebalances'] }),
    T('rebalance', B('Rebalance', 'Rebalance'),
      B('The group splits its partitions again because a member joined, left or failed, or because the topic has more partitions. The new owner of each partition starts at its committed offset, so what was read and not committed is read again.', 'El grupo vuelve a repartir sus particiones porque un miembro entró, salió o cayó, o porque al tópico le agregaron particiones. El dueño nuevo de cada partición empieza en su committed offset, así que lo que se leyó y no se confirmó se vuelve a leer. En español, «rebalanceo».'),
      B('A member that gives up a partition can commit first, in its rebalance callback. A rebalance starts when heartbeats stop for session.timeout.ms, or when a member does not call poll() within max.poll.interval.ms and leaves.', 'Un miembro que deja una partición puede confirmar antes, en su callback de rebalance. Un rebalance arranca cuando faltan heartbeats durante session.timeout.ms, o cuando un miembro no llama a poll() dentro de max.poll.interval.ms y se va.'),
      { en: ['rebalance', 'rebalances', 'rebalancing', 'rebalanced'], es: ['rebalance', 'rebalances', 'rebalancear', 'rebalancea'] },
      { figure: F.reb, lessons: ['rebalances'] }),
    T('cooperative-rebalance', B('Cooperative rebalance', 'Rebalance cooperativo'),
      B('A rebalance in which each member gives up only the partitions that change owner, and goes on reading the rest. CooperativeStickyAssignor works this way. With an eager assignor, such as RangeAssignor, every member gives up all its partitions first.', 'Un rebalance en el que cada miembro suelta solo las particiones que cambian de dueño, y sigue leyendo las demás. Así trabaja CooperativeStickyAssignor. Con un asignador eager, como RangeAssignor, cada miembro suelta antes todas sus particiones.'),
      B('That is why two rebalances in a row are normal: in the first one the owner lets the partition go, and in the second one the new member gets it. If no partition changes owner, there is only one. Every member of the group has to use it; the default, RangeAssignor, is eager.', 'Por eso es normal ver dos rebalances seguidos: en el primero el dueño suelta la partición, y en el segundo la recibe el miembro nuevo. Si ninguna partición cambia de dueño, hay uno solo. Lo tienen que usar todos los miembros del grupo; el que viene por defecto, RangeAssignor, es eager.'),
      { en: ['cooperative rebalance', 'cooperative rebalances', 'CooperativeStickyAssignor', 'cooperative sticky', 'cooperative assignment', 'eager'], es: ['rebalance cooperativo', 'rebalances cooperativos', 'CooperativeStickyAssignor', 'cooperative sticky', 'asignación cooperativa', 'eager'] },
      { figure: F.coop, lessons: ['rebalances'] }),
    T('range-assignor', B('RangeAssignor', 'RangeAssignor'),
      B('The assignor that deals each topic apart: it divides its partitions among the members, and what is left over goes to the first ones. It is the first of the default list.', 'El asignador que reparte cada tópico por separado: divide sus particiones entre los miembros, y lo que sobra va a los primeros. Es el primero de la lista por defecto.'),
      B('It does not remember what it dealt in the topic before. With many small topics, the first members have nearly all. In return, a member gets the same partition number of each topic, and that is good for joining them.', 'No se acuerda de lo que repartió en el tópico anterior. Con muchos tópicos chicos, los primeros miembros tienen casi todo. A cambio, un miembro recibe el mismo número de partición de cada tópico, y eso sirve para cruzarlos.'),
      same('RangeAssignor', 'Range'), { figure: F.range, lessons: ['rebalances'] }),
    T('round-robin-assignor', B('RoundRobinAssignor', 'RoundRobinAssignor'),
      B('The assignor that puts the partitions of all the topics in one line and deals them one by one, in turn, among the members.', 'El asignador que pone las particiones de todos los tópicos en una sola fila y las reparte de a una, por turno, entre los miembros.'),
      B('It is even, but it starts again in each rebalance: when a member joins, many partitions may change owner. It has nothing to do with the partition that a producer picks.', 'Es parejo, pero empieza de nuevo en cada rebalance: cuando entra un miembro, pueden cambiar de dueño muchas particiones. No tiene nada que ver con la partición que elige un productor.'),
      same('RoundRobinAssignor'), { figure: F.robin, lessons: ['rebalances'] }),
    T('sticky-assignor', B('StickyAssignor', 'StickyAssignor'),
      B('The assignor that deals evenly and, in each rebalance, leaves with each member as many as it can of the partitions that it already had.', 'El asignador que reparte parejo y, en cada rebalance, le deja a cada miembro todas las que puede de las particiones que ya tenía.'),
      B('It is eager: everyone gives up everything first, and then gets nearly the same back. CooperativeStickyAssignor deals in the same way, and does not make them give it up.', 'Es eager: primero todos sueltan todo, y después recuperan casi lo mismo. CooperativeStickyAssignor reparte igual, y no se lo hace soltar.'),
      same('StickyAssignor'), { lessons: ['rebalances'] }),
    T('group-coordinator', B('Group coordinator', 'Group coordinator'),
      B('A role of one broker for each group: it tracks the members, runs the rebalances and stores the group\'s committed offsets in __consumer_offsets.', 'Un rol de un broker para cada grupo: sigue a los miembros, lleva los rebalances y guarda los committed offsets del grupo en __consumer_offsets. En español, «coordinador del grupo».'),
      B('In the classic protocol it does not decide who gets which partition: it asks a member, the group leader, and hands out the answer. With group.protocol=consumer it decides itself.', 'En el protocolo clásico no decide quién se queda con qué partición: se lo pregunta a un miembro, el líder del grupo, y reparte la respuesta. Con group.protocol=consumer decide él mismo.'), { en: ['group coordinator'], es: ['group coordinator', 'coordinador del grupo'] },
      { figure: F.glead, lessons: ['rebalances'] }),
    T('group-leader', B('Group leader', 'Líder del grupo'),
      B('In the classic protocol, the member that works out who gets which partition. The group coordinator picks it, usually the first one that joined, and gives it the subscriptions of all the members.', 'En el protocolo clásico, el miembro que calcula quién se queda con qué partición. Lo elige el group coordinator, en general el primero que entró, y le pasa las suscripciones de todos los miembros.'),
      B('It is one of your consumers, and it runs the assignor of partition.assignment.strategy. It is not the leader of a partition, which is a replica in a broker. With group.protocol=consumer there is no group leader: the coordinator works it out.', 'Es uno de tus consumidores, y corre el asignador de partition.assignment.strategy. No es el líder de una partición, que es una réplica en un broker. Con group.protocol=consumer no hay líder del grupo: lo calcula el coordinador.'),
      { en: ['group leader'], es: ['líder del grupo'] },
      { figure: F.glead, lessons: ['rebalances'] }),
    T('instance', B('Instance', 'Instancia'),
      B('One running copy of your program: a process. It is not a machine, which can run several, nor a thread, nor a task. To share out the work, you start more instances with the same group.id or, in Kafka Streams, with the same application.id.', 'Una copia de tu programa que está corriendo: un proceso. No es una máquina, que puede correr varias, ni un hilo, ni una tarea. Para repartir el trabajo arrancás más instancias con el mismo group.id o, en Kafka Streams, con el mismo application.id.'),
      B('In Kafka Streams each instance has one or more threads, num.stream.threads, and the tasks are shared out among the threads of all the instances. On its disk it keeps only the state of its own tasks. If it stops, the others take them.', 'En Kafka Streams cada instancia tiene uno o más hilos, num.stream.threads, y las tareas se reparten entre los hilos de todas las instancias. En su disco guarda solo el estado de sus propias tareas. Si se cae, las toman las demás.'),
      { en: ['instance', 'instances'], es: ['instancia', 'instancias'] },
      { skip: { en: ['KafkaProducer instances', 'that one instance', 'Sharing one instance'], es: ['instancias de KafkaProducer', 'esa única instancia', 'Compartir una instancia'] }, figure: F.inst, notes: [[B('In a setting', 'En una configuración'), B('group.instance.id gives a member a fixed name, so a quick restart causes no rebalance. transactional.id has to be different in each instance, and the same one after it restarts.', 'group.instance.id le da a un miembro un nombre fijo, así un reinicio corto no causa un rebalance. transactional.id tiene que ser distinto en cada instancia, y el mismo después de reiniciarla.')]], lessons: ['consumer-groups', 'streams'] }),
    T('heartbeat', B('Heartbeat', 'Heartbeat'),
      B('A small request that each member sends to the group coordinator to say it is alive, every 3 seconds by default (heartbeat.interval.ms). Without heartbeats for session.timeout.ms, the member is removed.', 'Un aviso chico que cada miembro le manda al group coordinator para decir que está vivo, cada 3 segundos por defecto (heartbeat.interval.ms). Sin heartbeats durante session.timeout.ms, el miembro queda afuera. En español, «latido».'),
      B('Heartbeats come from a background thread: they show that the process lives, not that it makes progress. Progress is what max.poll.interval.ms watches.', 'Los heartbeats salen de un hilo aparte: muestran que el proceso vive, no que avanza. El avance es lo que vigila max.poll.interval.ms.'),
      { en: ['heartbeat', 'heartbeats'], es: ['heartbeat', 'heartbeats'] },
      { figure: F.hb, lessons: ['rebalances'] }),
    T('heartbeat-interval-ms', B('heartbeat.interval.ms', 'heartbeat.interval.ms'),
      B('Consumer setting: the time between heartbeats, 3 seconds by default, ideally no more than a third of session.timeout.ms. Classic protocol only.', 'Configuración del consumidor: el tiempo entre heartbeats, 3 segundos por defecto, idealmente no más de un tercio de session.timeout.ms. Solo en el protocolo clásico.'),
      null, same('heartbeat.interval.ms'),
      { figure: F.hb, lessons: ['rebalances'] }),
    T('session-timeout-ms', B('session.timeout.ms', 'session.timeout.ms'),
      B('Consumer setting: how long the coordinator waits without heartbeats before it removes a member and rebalances, 45 seconds by default. Classic protocol only; with the consumer protocol, the broker sets it.', 'Configuración del consumidor: cuánto espera el coordinador sin heartbeats antes de sacar a un miembro y rebalancear, 45 segundos por defecto. Solo en el protocolo clásico; con el protocolo consumer, lo fija el broker.'),
      null, same('session.timeout.ms'),
      { figure: F.hb, lessons: ['rebalances'] }),
    T('max-poll-interval-ms', B('max.poll.interval.ms', 'max.poll.interval.ms'),
      B('Consumer setting: the longest time between two calls to poll(), 5 minutes by default. A member that takes longer leaves the group and its partitions go to others, even though it is alive.', 'Configuración del consumidor: el tiempo máximo entre dos llamadas a poll(), 5 minutos por defecto. Un miembro que tarda más sale del grupo y sus particiones pasan a otros, aunque esté vivo.'),
      B('Slow processing looks like a crash. Ask for fewer records per poll() with max.poll.records, or allow a longer interval.', 'Procesar lento se ve igual que caerse. Pedí menos mensajes por poll() con max.poll.records, o permití un intervalo más largo.'),
      same('max.poll.interval.ms'),
      { lessons: ['consumer-loop'] }),
    T('poll', B('poll', 'poll'),
      B('The consumer call that asks the brokers for the next records of its partitions. Kafka never pushes records: a consumer reads at its own pace, and its rebalance callbacks run inside poll().', 'La llamada del consumidor que les pide a los brokers los próximos mensajes de sus particiones. Kafka nunca empuja mensajes: un consumidor lee a su ritmo, y sus callbacks de rebalance corren dentro de poll().'),
      null, { en: ['poll', 'poll()', 'polls'], es: ['poll', 'poll()'] },
      { skip: { en: ['polls the unsent'], es: [] }, lessons: ['consumer-loop'] }),
    T('committed-offset', B('Committed offset', 'Committed offset'),
      B('A group\'s bookmark in a partition: the offset of the next record to read. The group coordinator keeps it in __consumer_offsets, and a member resumes there after a restart or a rebalance.', 'El señalador de un grupo en una partición: el offset del próximo mensaje a leer. El group coordinator lo guarda en __consumer_offsets, y un miembro retoma ahí después de reiniciar o de un rebalance. En español, «offset confirmado».'),
      B('It says where to resume, not that the work finished. Committing after the effect gives at least once; committing before, at most once.', 'Dice dónde retomar, no que el trabajo terminó. Confirmar después del efecto da at-least-once; confirmar antes, at-most-once.'),
      { en: ['committed offset', 'committed offsets', 'bookmark', 'bookmarks'], es: ['committed offset', 'committed offsets', 'señalador', 'señaladores'] },
      { figure: F.commit, lessons: ['offsets'] }),
    T('consumer-offsets', B('__consumer_offsets', '__consumer_offsets'),
      B('The internal topic where the group coordinators keep committed offsets. It is compacted, so it keeps the latest committed offset of each group and partition.', 'El tópico interno donde los group coordinators guardan los committed offsets. Es compactado, así que conserva el último committed offset de cada grupo y partición.'),
      null, same('__consumer_offsets'),
      { lessons: ['offsets'] }),
    T('lag', B('Lag', 'Lag'),
      B('How far a group is behind in a partition of a topic: the log end offset minus its committed offset. A distance in offsets, not in seconds or in business work.', 'Cuánto está atrasado un grupo en una partición de un tópico: el log end offset menos su committed offset. Una distancia en offsets, no en segundos ni en trabajo de negocio.'),
      B('It is always of a group: two groups that read the same topic have two lags, and a topic on its own has none. "The lag of the topic" is a short way to say it when only one reads it. The metric records-lag-max counts from what the consumer has read, and not from its last commit. Gaps left by compaction or by transaction markers make it differ from a count of records.', 'Es siempre de un grupo: dos grupos que leen el mismo tópico tienen dos lags, y un tópico solo no tiene ninguno. «El lag del tópico» es una forma corta de decirlo cuando lo lee uno solo. La métrica records-lag-max cuenta desde lo que el consumidor leyó, y no desde su último commit. Los huecos que dejan la compaction o los transaction markers hacen que no coincida con una cantidad de mensajes.'),
      same('lag'),
      { figure: F.commit, lessons: ['operations'] }),
    T('auto-offset-reset', B('auto.offset.reset', 'auto.offset.reset'),
      B('Consumer setting for a group with no committed offset, or with one that no longer exists: earliest starts at the first record that remains, latest, the default, at the end. A valid committed offset always wins.', 'Configuración del consumidor para un grupo sin committed offset, o con uno que ya no existe: earliest empieza en el primer mensaje que queda, latest, el valor por defecto, en el final. Un committed offset válido siempre gana.'),
      null, same('auto.offset.reset'),
      { lessons: ['offsets'] }),
    T('auto-commit', B('Auto-commit', 'Auto-commit'),
      B('The consumer commits its offsets by itself every 5 seconds (enable.auto.commit, true in the Kafka client). Spring\'s listener container turns it off and commits according to its AckMode.', 'El consumidor confirma sus offsets por su cuenta cada 5 segundos (enable.auto.commit, activado en el cliente de Kafka). El contenedor de listeners de Spring lo apaga y confirma según su AckMode.'),
      null, same('auto-commit', 'enable.auto.commit'),
      { lessons: ['consumer-loop'] }),
    T('seek', B('seek', 'seek'),
      B('The consumer call that moves its position in a partition to a given offset: to skip a record that cannot be read, or to read again from an earlier point.', 'La llamada del consumidor que mueve su posición en una partición a un offset dado: para saltear un mensaje que no se puede leer, o para volver a leer desde un punto anterior.'),
      B('It moves the position of this consumer only; the committed offset changes when the group commits.', 'Mueve solo la posición de este consumidor; el committed offset cambia cuando el grupo confirma.'),
      { en: ['seek', 'seeks'], es: ['seek'] },
      { figure: F.dlt, lessons: ['errors-retries'] }),
    T('classic-protocol', B('Classic protocol', 'Protocolo clásico'),
      B('The group protocol in which the members run the assignment, with heartbeats and session.timeout.ms set on the client. It is the default of group.protocol; the newer consumer protocol moves the assignment to the broker.', 'El protocolo de grupo en el que los miembros hacen la asignación, con heartbeats y session.timeout.ms fijados en el cliente. Es el valor por defecto de group.protocol; el protocolo consumer, más nuevo, pasa la asignación al broker.'),
      null, { en: ['classic protocol', 'group.protocol'], es: ['protocolo clásico', 'group.protocol'] },
      { lessons: ['rebalances'] }),
    T('at-most-once', B('At most once', 'At-most-once'),
      B('Commit before the effect: a crash in between loses the effect, so a record can be processed zero times.', 'Confirmar antes del efecto: una caída en el medio pierde el efecto, así que un mensaje puede procesarse cero veces. En español, «como máximo una vez».'),
      null, { en: ['at most once', 'at-most-once'], es: ['at-most-once'] },
      { figure: F.deliv, lessons: ['delivery'] }),
    T('at-least-once', B('At least once', 'At-least-once'),
      B('Commit after the effect: a crash in between repeats the effect after the restart. Effects must be safe to repeat, usually by event ID.', 'Confirmar después del efecto: una caída en el medio repite el efecto después de reiniciar. Los efectos tienen que poder repetirse sin daño, en general por ID de evento. En español, «al menos una vez».'),
      null, { en: ['at least once', 'at-least-once'], es: ['at-least-once'] },
      { figure: F.deliv, lessons: ['delivery'] }),
    T('exactly-once', B('Exactly once', 'Exactly-once'),
      B('Each input changes the output once. Kafka gives it from Kafka to Kafka: output records and input offsets commit in one transaction. An email or a payment stays outside it.', 'Cada entrada cambia la salida una sola vez. Kafka lo da de Kafka a Kafka: los mensajes de salida y los offsets de entrada se confirman en una transacción. Un correo o un pago quedan afuera. En español, «exactamente una vez».'),
      null, { en: ['exactly once', 'exactly-once'], es: ['exactly-once'] },
      { figure: F.txn, lessons: ['transactions'] }),
    T('transaction', B('Transaction', 'Transacción'),
      B('Records written to several partitions, and the consumer offsets, that commit or abort together. Readers with read_committed see them only after the commit.', 'Mensajes escritos en varias particiones, y los offsets del consumidor, que se confirman o se abortan juntos. Quien lee con read_committed los ve recién después del commit.'),
      B('A Kafka transaction covers Kafka only: a database, an email or a payment cannot join it.', 'Una transacción de Kafka cubre solo Kafka: una base de datos, un correo o un pago no pueden sumarse.'),
      { en: ['transaction', 'transactions', 'transactional'], es: ['transacción', 'transacciones', 'transaccional'] },
      { skip: { en: ['database transaction', 'transaction of its own database'], es: ['transacción de base de datos', 'transacción de base', 'transacción de su propia base'] }, figure: F.txn, lessons: ['transactions'] }),
    T('transactional-id', B('transactional.id', 'transactional.id'),
      B('Producer setting: a stable name for a transactional producer. initTransactions with it fences any older instance with the same ID, so a zombie cannot write.', 'Configuración del productor: un nombre estable para un productor transaccional. initTransactions con ese nombre excluye cualquier instancia anterior con el mismo ID, así que un zombi no puede escribir.'),
      null, same('transactional.id'),
      { lessons: ['transactions'] }),
    T('fencing', B('Fencing', 'Fencing'),
      B('When an instance starts with the same transactional.id, the coordinator rejects the older one: a zombie that may still be running cannot write any more.', 'Cuando arranca una instancia con el mismo transactional.id, el coordinador rechaza la anterior: un zombi que quizás sigue corriendo ya no puede escribir. En español, «exclusión».'),
      null, { en: ['fencing', 'fences', 'fenced'], es: ['fencing', 'excluye'] },
      { lessons: ['transactions'] }),
    T('transaction-coordinator', B('Transaction coordinator', 'Transaction coordinator'),
      B('A role of one broker for each transactional.id: it registers the producer, fences older instances, keeps the state in __transaction_state and writes the commit or abort markers.', 'Un rol de un broker para cada transactional.id: registra al productor, excluye instancias anteriores, guarda el estado en __transaction_state y escribe los marcadores de commit o abort. En español, «coordinador de transacciones».'),
      null, { en: ['transaction coordinator'], es: ['transaction coordinator'] },
      { lessons: ['transactions'] }),
    T('transaction-state', B('__transaction_state', '__transaction_state'),
      B('The internal topic where the transaction coordinators keep the state of each transactional.id and of its open transaction.', 'El tópico interno donde los transaction coordinators guardan el estado de cada transactional.id y de su transacción abierta.'),
      null, same('__transaction_state'),
      { lessons: ['transactions'] }),
    T('transaction-marker', B('Transaction marker', 'Transaction marker'),
      B('The control record that the coordinator writes in each partition of a transaction to say commit or abort. Control means that Kafka writes it for itself: no consumer receives it. It takes an offset, so offsets have gaps that are not records.', 'El control record que el coordinador escribe en cada partición de una transacción para decir commit o abort. De control quiere decir que Kafka lo escribe para sí misma: ningún consumidor lo recibe. Ocupa un offset, así que los offsets tienen huecos que no son mensajes. En español, «marcador de transacción».'),
      null, { en: ['transaction marker', 'transaction markers', 'control records', 'control record', 'commit or abort markers', 'commit markers', 'commit marker', 'markers', 'marker'], es: ['transaction marker', 'transaction markers', 'control records', 'control record', 'marcadores de commit o abort', 'marcadores de confirmación', 'marcadores', 'marcador'] },
      { figure: F.txn, lessons: ['transactions'] }),
    T('read-committed', B('read_committed', 'read_committed'),
      B('A consumer isolation.level that shows the records of a transaction only after its commit, and never those of an aborted one. The default, read_uncommitted, shows everything.', 'Un isolation.level del consumidor que muestra los mensajes de una transacción recién después de su commit, y nunca los de una abortada. El de por defecto, read_uncommitted, muestra todo.'),
      B('A read_committed consumer reads up to the last stable offset: an open transaction holds back the records after it.', 'Un consumidor read_committed lee hasta el last stable offset: una transacción abierta frena los mensajes que vienen después.'),
      same('read_committed', 'isolation.level'),
      { figure: F.txn, lessons: ['transactions'] }),
    T('last-stable-offset', B('Last stable offset', 'Last stable offset'),
      B('The first offset of a partition that belongs to a transaction still open. A read_committed consumer reads only below it, so an open transaction holds back what comes after it.', 'El primer offset de una partición que pertenece a una transacción todavía abierta. Un consumidor read_committed lee solo por debajo, así que una transacción abierta frena lo que viene después. En español, «último offset estable».'),
      null, { en: ['last stable offset', 'LSO'], es: ['last stable offset', 'LSO'] },
      { figure: F.txn, lessons: ['transactions'] }),
    T('dead-letter-topic', B('Dead letter topic', 'Dead letter topic'),
      B('A topic where an application copies the records it cannot process, so their partition can go on and someone can look at them later.', 'Un tópico donde una aplicación copia los mensajes que no puede procesar, para que su partición siga avanzando y alguien los pueda mirar después. En español, «tópico de mensajes muertos».'),
      B('The consumer client has none built in: the application writes it, or a framework does, such as Spring Kafka or Kafka Connect. Tolerating errors without one loses records in silence.', 'El cliente consumidor no trae uno: lo escribe la aplicación, o un framework como Spring Kafka o Kafka Connect. Tolerar errores sin uno pierde mensajes en silencio.'),
      { en: ['dead letter topic', 'dead letter topics'], es: ['dead letter topic', 'dead letter topics'] },
      { figure: F.dlt, lessons: ['errors-retries'] }),
    T('event-id', B('Event ID', 'ID de evento'),
      B('A stable business identity written with the event, such as outbox-E42. It survives retries and copies, so a reader can apply each event once; an offset cannot do that.', 'Una identidad de negocio estable que se escribe con el evento, como outbox-E42. Sobrevive a reintentos y copias, así que quien lee puede aplicar cada evento una vez; un offset no puede.'),
      null, { en: ['event ID', 'event IDs'], es: ['ID de evento', 'IDs de evento', 'ID del evento', 'ID propio'] },
      { figure: F.outbox, lessons: ['idempotence'] }),
    T('outbox', B('Outbox', 'Outbox'),
      B('A table where the application writes the event in the same database transaction as the business change. A relay publishes it to Kafka later, at least once, so the event ID makes repeats harmless.', 'Una tabla donde la aplicación escribe el evento en la misma transacción de base de datos que el cambio de negocio. Un relay lo publica en Kafka después, at-least-once, así que el ID del evento vuelve inofensivas las repeticiones.'),
      null, same('outbox'),
      { figure: F.outbox, lessons: ['cdc-outbox'] }),
    T('cdc', B('CDC', 'CDC'),
      B('Change data capture: reading the change log of a database to publish its changes as events, for example with Debezium. It can relay an outbox table without polling it.', 'Captura de cambios de datos: leer el registro de cambios de una base de datos para publicar sus cambios como eventos, por ejemplo con Debezium. Puede retransmitir una tabla de outbox sin consultarla.'),
      null, { en: ['CDC', 'change data capture'], es: ['CDC', 'captura de cambios de datos'] },
      { lessons: ['cdc-outbox'] }),
    T('kafka-streams', B('Kafka Streams', 'Kafka Streams'),
      B('A Java library for processing topics inside your own application. A program is a topology of steps, such as filter, groupByKey and count, with local state backed by changelog topics.', 'Una biblioteca Java para procesar tópicos adentro de tu propia aplicación. Un programa es una topología de pasos, como filter, groupByKey y count, con estado local respaldado por tópicos changelog.'),
      B('Its application.id names its group and its internal topics, and it can run with exactly once inside Kafka.', 'Su application.id nombra su grupo y sus tópicos internos, y puede correr con exactly-once dentro de Kafka.'),
      same('Kafka Streams'),
      { figure: F.stream, lessons: ['streams'] }),
    T('topology', B('Topology', 'Topología'),
      B('The chain of steps that a Kafka Streams application runs: the topics it reads, what it does with each record, and the topics it writes. You describe it in your code, and your application runs it.', 'La cadena de pasos que corre una aplicación de Kafka Streams: los tópicos que lee, qué hace con cada mensaje y los tópicos que escribe. La describís en tu código, y la corre tu aplicación.'),
      null, { en: ['topology', 'topologies'], es: ['topología', 'topologías'] },
      { lessons: ['streams'] }),
    T('kstream', B('KStream', 'KStream'),
      B('In Kafka Streams, a sequence of events: each record is a new fact, and two records with the same key are two events.', 'En Kafka Streams, una secuencia de eventos: cada mensaje es un hecho nuevo, y dos mensajes con la misma clave son dos eventos.'),
      null, same('KStream'),
      { figure: F.kstream, notes: [
        [B('How it is created', 'Cómo se crea'), B('In your code, while you put the topology together: stream() opens a topic as a KStream, and functions such as filter() or toStream() give back another one. These lines read nothing yet, they describe the steps. The records start to move with start().', 'En tu código, mientras armás la topología: stream() abre un tópico como un KStream, y funciones como filter() o toStream() devuelven otro. Estas líneas todavía no leen nada, describen los pasos. Los mensajes empiezan a moverse con start().'),
          `KStream<String, String> orders =
    builder.stream("orders");

KStream<String, String> paid =
    orders.filter((id, v) ->
        v.startsWith("PAID"));`],
        [B('Where its data is', 'Dónde están sus datos'), B('In the topic, on the disk of the brokers. A KStream is a Java object that says how to read them, and it keeps none: each record goes through the memory of your application, from one function to the next, and is gone. To see it again, the topic has to be read again.', 'En el tópico, en el disco de los brokers. Un KStream es un objeto de Java que dice cómo leerlos, y no guarda ninguno: cada mensaje pasa por la memoria de tu aplicación, de una función a la siguiente, y sigue de largo. Para verlo de nuevo hay que leer otra vez el tópico.')],
      ],
        lessons: ['streams'] }),
    T('ktable', B('KTable', 'KTable'),
      B('In Kafka Streams, a table built from a keyed stream: each record updates the row of its key, and a null value deletes it.', 'En Kafka Streams, una tabla armada a partir de un stream con clave: cada mensaje actualiza la fila de su clave, y un valor null la borra.'),
      null, same('KTable'),
      { figure: F.ktable, notes: [
        [B('How it is created', 'Cómo se crea'), B('In your code, in two ways: from a topic, with table(), or as the result of a calculation. count(), reduce and aggregate give back a KTable. These lines describe a step, and the table fills up when the application starts and reads.', 'En tu código, de dos formas: desde un tópico, con table(), o como resultado de un cálculo. count(), reduce y aggregate devuelven una KTable. Estas líneas describen un paso, y la tabla se llena cuando la aplicación arranca y lee.'),
          `KTable<String, String> customers =
    builder.table("customers");

KTable<String, Long> counts =
    orders.groupByKey().count();`],
        [B('Where its data is', 'Dónde están sus datos'), B('In a state store: files on the disk of each instance of your application, RocksDB by default. No place has the whole table, because each instance keeps the keys of its partitions. Each change also goes to a changelog, in Kafka, with which the table is rebuilt if that disk is lost.', 'En un state store: archivos en el disco de cada instancia de tu aplicación, RocksDB por defecto. En ningún lado está la tabla entera, porque cada instancia guarda las claves de sus particiones. Cada cambio va también a un changelog, en Kafka, con el que se rehace la tabla si se pierde ese disco.')],
        [B('When it keeps nothing', 'Cuándo no guarda nada'), B('A count, a reduce and an aggregate always have their state store. A table that comes from table(), from toTable() or from another table has one only when something needs it: a join, a group, or a name that you give it with Materialized. Otherwise its changes go by, and nothing is kept.', 'Un count, un reduce y un aggregate siempre tienen su state store. Una tabla que sale de table(), de toTable() o de otra tabla tiene uno solo cuando algo lo necesita: un join, un agrupamiento o un nombre que le ponés con Materialized. Si no, sus cambios pasan y no se guarda nada.')],
      ],
        lessons: ['streams'] }),
    T('state-store', B('State store', 'State store'),
      B('The local storage of a Kafka Streams task, on its own disk, for counts, aggregations or joins. Every change also goes to a changelog topic, so a lost store can be rebuilt.', 'El almacenamiento local de una tarea de Kafka Streams, en su propio disco, para conteos, agregaciones o joins. Cada cambio también va a un tópico changelog, así un store perdido se puede reconstruir. En español, «almacén de estado».'),
      B('They are files that the same Java program opens, RocksDB by default, in the folder of state.dir, with one folder for each task. By default that folder is a temporary one of the system: in production it goes on a disk that is still there after a restart. It is not a server, and only your application reads it.', 'Son archivos que abre el mismo programa Java, RocksDB por defecto, en la carpeta de state.dir, con una carpeta por cada tarea. Por defecto esa carpeta es una temporal del sistema: en producción va en un disco que siga ahí después de reiniciar. No es un servidor, y solo lo lee tu aplicación.'), { en: ['state store', 'state stores', 'store'], es: ['state store', 'state stores', 'store'] },
      { figure: F.stream, lessons: ['streams'] }),
    T('repartition-topic', B('Repartition topic', 'Repartition topic'),
      B('A topic that Kafka Streams creates when you change the key of the records and then group or join them. A new key does not move a record from its partition, so it writes them there with that key and reads them back: those of one key are together, and one instance adds them up.', 'Un tópico que Kafka Streams crea cuando cambiás la clave de los mensajes y después los agrupás o hacés un join. Una clave nueva no mueve un mensaje de su partición, así que los escribe ahí con esa clave y los vuelve a leer: los de una misma clave quedan juntos, y una sola instancia los suma. En español, «tópico de reparticionado».'),
      B('It costs one more write and one more read of each record. With the key that the records already had, or after filter or mapValues, which do not touch it, there is none.', 'Cuesta una escritura y una lectura más de cada mensaje. Con la clave que los mensajes ya tenían, o después de filter o mapValues, que no la tocan, no hay ninguno.'), { en: ['repartition topic', 'repartition topics'], es: ['repartition topic', 'repartition topics'] },
      { figure: F.repartition, lessons: ['streams'] }),
    T('changelog', B('Changelog', 'Changelog'),
      B('A compacted topic that records every change of a state store, so the store can be rebuilt on another machine.', 'Un tópico compactado que registra cada cambio de un state store, para que el store se pueda reconstruir en otra máquina.'),
      null, { en: ['changelog', 'changelogs', 'changelog topic', 'changelog topics'], es: ['changelog', 'changelogs', 'tópico changelog', 'tópicos changelog'] },
      { figure: F.stream, lessons: ['streams'] }),
    T('aggregate', B('aggregate', 'aggregate'),
      B('The Kafka Streams step that folds the records of each key into one value, such as a total. It starts from an initializer, and its result can be of another type than the records: text comes in, a number comes out.', 'El paso de Kafka Streams que junta los mensajes de cada clave en un solo valor, como un total. Arranca de un initializer, y su resultado puede ser de otro tipo que los mensajes: entra texto, sale un número. En español, «agregar».'),
      B('count and reduce are shorter versions of it. The values are kept in a state store.', 'count y reduce son versiones más cortas. Los valores se guardan en un state store.'), same('aggregate', 'aggregate()'),
      { figure: step('aggregate()', ['from 0, adds up', 'desde 0, suma'], [['c1', '100'], ['c2', '50'], ['c1', '200']], [['c1', '100'], ['c2', '50'], ['c1', '300', 'gl-hot']], B('c1 starts at 0 and gets to 100. Its second order takes it to 300.', 'c1 arranca en 0 y llega a 100. Su segundo pedido lo lleva a 300.')),
        lessons: ['streams-state'] }),
    T('initializer', B('Initializer', 'Initializer'),
      B('The value from which an aggregate starts for a key it had never seen: 0 for a total.', 'El valor desde el que arranca un aggregate para una clave que nunca había visto: 0 para un total. En español, «inicializador».'),
      null, same('initializer'),
      { lessons: ['streams-state'] }),
    T('reduce', B('reduce', 'reduce'),
      B('The Kafka Streams step that joins the values of each key two at a time, and gives back a value of the same type. The first value of a key is where it starts, so it has no initializer.', 'El paso de Kafka Streams que junta de a dos los valores de cada clave, y devuelve un valor del mismo tipo. Arranca del primer valor de la clave, así que no tiene initializer.'),
      null, same('reduce', 'reduce()'),
      { skip: { en: ['Reduce many records', 'Reduce the lag'], es: ['reduce los rebalances'] }, figure: step('reduce()', ['two at a time', 'de a dos'], [['c1', '100'], ['c2', '50'], ['c1', '200']], [['c1', '100'], ['c2', '50'], ['c1', '300', 'gl-hot']], B('The first value of c1 is the 100. The second one is joined to it, and gives 300.', 'El primer valor de c1 es el 100. El segundo se junta con él, y da 300.')),
        lessons: ['streams-state'] }),
    T('join', B('Join', 'Join'),
      B('The Kafka Streams step that completes the records of one stream with those of a table, or of another stream, by their key: an order with the name of its customer.', 'El paso de Kafka Streams que completa los mensajes de un stream con los de una tabla, o de otro stream, por su clave: un pedido con el nombre de su cliente. En español, «unión».'),
      B('With a table, only a record of the stream triggers it. With another stream, both have to fall inside a window.', 'Con una tabla, lo dispara solo un mensaje del stream. Con otro stream, los dos tienen que caer adentro de una ventana.'), { en: ['join', 'join()'], es: ['join', 'joins', 'join()'] },
      { skip: { en: ['another team join', 'does not join', 'Join, leave', 'members join', 'Transform, join and aggregate'] }, figure: step('join()', ['c1 is Ana', 'c1 es Ana'], [['o1', 'c1 100'], ['o4', 'c3 70']], [['o1', 'Ana 100', 'gl-hot'], ['o4', 'c3 70', 'gl-gone']], B('c3 has no name yet, and its order does not go out. With leftJoin() it would.', 'c3 todavía no tiene nombre, y su pedido no sale. Con leftJoin() saldría.')),
        lessons: ['streams-state'] }),
    T('co-partitioning', B('Co-partitioning', 'Co-partitioning'),
      B('Two topics with the same key, the same number of partitions and the same partitioner. So the records of one key are in the same partition number in both, and one task reads them together. A join needs it, unless the table is a GlobalKTable.', 'Dos tópicos con la misma clave, la misma cantidad de particiones y el mismo partitioner. Así los mensajes de una clave están en el mismo número de partición en los dos, y una sola tarea los lee juntos. Un join lo necesita, salvo que la tabla sea una GlobalKTable. En español, «co-particionado».'),
      B('Kafka Streams checks the number of partitions when it starts. It cannot check the partitioner.', 'Kafka Streams revisa la cantidad de particiones cuando arranca. El partitioner no lo puede revisar.'), { en: ['co-partitioning', 'co-partitioned'], es: ['co-partitioning'] },
      { lessons: ['streams-state'] }),
    T('globalktable', B('GlobalKTable', 'GlobalKTable'),
      B('A table that every instance of the application keeps whole, with all the partitions of its topic. A join with it needs no co-partitioning; in return, it takes more disk and more reading.', 'Una tabla que cada instancia de la aplicación guarda entera, con todas las particiones de su tópico. Un join con ella no necesita co-partitioning; a cambio, ocupa más disco y hay que leer más.'),
      null, same('GlobalKTable'),
      { figure: F.globaltable, notes: [
        [B('How it is created', 'Cómo se crea'), B('In your code, with globalTable(), and always from a topic: a calculation gives a KTable, and never a GlobalKTable.', 'En tu código, con globalTable(), y siempre desde un tópico: un cálculo da una KTable, y nunca una GlobalKTable.'),
          `GlobalKTable<String, String> customers =
    builder.globalTable("customers");`],
        [B('Where its data is', 'Dónde están sus datos'), B('In a state store on the disk of each instance, and each one has the whole table. It has no changelog: to rebuild it, the application reads its topic again.', 'En un state store en el disco de cada instancia, y cada una tiene la tabla entera. No tiene changelog: para rehacerla, la aplicación lee otra vez su tópico.')],
      ],
        lessons: ['streams-state'] }),
    T('interactive-query', B('Interactive query', 'Interactive query'),
      B('A read of a state store from your own code, without an output topic. It is read only, and each instance answers only for the keys of its partitions.', 'Una lectura de un state store desde tu propio código, sin un tópico de salida. Es de solo lectura, y cada instancia contesta solo por las claves de sus particiones. En español, «consulta interactiva».'),
      null, { en: ['interactive query', 'interactive queries'], es: ['interactive query', 'interactive queries'] },
      { lessons: ['streams-state'] }),
    T('window', B('Window', 'Ventana'),
      B('A time bucket for an aggregation, such as a count every 10 seconds. Kafka Streams puts each record in a window by its timestamp, and closes the window by stream time plus grace.', 'Un tramo de tiempo para una agregación, como un conteo cada 10 segundos. Kafka Streams pone cada mensaje en una ventana según su timestamp, y cierra la ventana según el stream time más el grace period.'),
      null, { en: ['window', 'windows'], es: ['ventana', 'ventanas'] },
      { skip: { en: ['crash window'], es: ['ventana de falla', 'ventana de caída'] }, figure: F.window, lessons: ['time-windows'] }),
    T('tumbling-window', B('Tumbling window', 'Ventana tumbling'),
      B('Windows of a fixed size, one after the other, that do not overlap: each record falls in only one. For a total of each period, such as the sales of each hour.', 'Ventanas de un tamaño fijo, una atrás de la otra, que no se superponen: cada mensaje cae en una sola. Para el total de cada período, como las ventas de cada hora.'),
      B('TimeWindows with a size and nothing else.', 'TimeWindows con un tamaño y nada más.'),
      { en: ['tumbling window', 'tumbling windows', 'tumbling'], es: ['ventana tumbling', 'ventanas tumbling', 'tumbling'] }, { figure: F.tumbling, lessons: ['time-windows'] }),
    T('hopping-window', B('Hopping window', 'Ventana hopping'),
      B('Windows of a fixed size that start one every so often, before the last one ends. They overlap, so a record falls in several. For the last hour, looked at every 5 minutes.', 'Ventanas de un tamaño fijo que arrancan una cada tanto, antes de que termine la anterior. Se superponen, así que un mensaje cae en varias. Para la última hora, mirada cada 5 minutos.'),
      B('TimeWindows with advanceBy() and less than the size. Each record falls in as many windows as times the advance fits in the size: 12, for one hour every 5 minutes.', 'TimeWindows con advanceBy() y menos que el tamaño. Cada mensaje cae en tantas ventanas como veces entra el avance en el tamaño: 12, para una hora cada 5 minutos.'),
      { en: ['hopping window', 'hopping windows', 'hopping'], es: ['ventana hopping', 'ventanas hopping', 'hopping'] }, { figure: F.hopping, lessons: ['time-windows'] }),
    T('session-window', B('Session window', 'Ventana de sesión'),
      B('A window with no fixed size: it lasts while records of its key keep coming, and closes after a silence. For a visit to a web page.', 'Una ventana sin tamaño fijo: dura mientras siguen llegando mensajes de su clave, y cierra después de un silencio. Para una visita a una página web.'),
      B('SessionWindows, with the length of that silence. Each key has its own sessions. A record that arrives between two of them can turn them into one.', 'SessionWindows, con el largo de ese silencio. Cada clave tiene sus propias sesiones. Un mensaje que llega entre dos de ellas las puede unir en una.'),
      { en: ['session window', 'session windows', 'SessionWindows'], es: ['ventana de sesión', 'ventanas de sesión', 'SessionWindows'] }, { figure: F.session, lessons: ['time-windows'] }),
    T('sliding-window', B('Sliding window', 'Ventana sliding'),
      B('A window that comes out of the records and not out of the clock: two records are in the same one when at most a given time goes between them. For two failures less than 10 seconds apart.', 'Una ventana que sale de los mensajes y no del reloj: dos mensajes están en la misma cuando entre ellos pasa, como mucho, un tiempo dado. Para dos fallas a menos de 10 segundos.'),
      B('SlidingWindows, with that time, both ends included. A new window appears only when a record comes in or goes out of it.', 'SlidingWindows, con ese tiempo, con los dos bordes incluidos. Una ventana nueva aparece solo cuando un mensaje entra o sale.'),
      { en: ['sliding window', 'sliding windows', 'SlidingWindows', 'sliding'], es: ['ventana sliding', 'ventanas sliding', 'SlidingWindows', 'sliding'] }, { figure: F.sliding, lessons: ['time-windows'] }),
    T('grace', B('Grace', 'Grace period'),
      B('How late a record may arrive after its window ends, measured in stream time, and still count. After the grace period the window closes and later records are dropped.', 'Cuánto puede llegar tarde un mensaje después del final de su ventana, medido en stream time, y todavía contar. Pasado el grace period, la ventana se cierra y los mensajes más tardíos se descartan. En español, «período de gracia».'),
      null, { en: ['grace'], es: ['grace period'] },
      { figure: F.window, lessons: ['time-windows'] }),
    T('stream-time', B('Stream time', 'Stream time'),
      B('The clock of Kafka Streams for windows: the largest record timestamp that a task has seen so far. It moves with the data, not with the wall clock, so with no new records a window does not close.', 'El reloj de Kafka Streams para las ventanas: el mayor timestamp de mensaje que vio hasta ahora una tarea. Avanza con los datos, no con el reloj de pared, así que sin mensajes nuevos una ventana no se cierra. En español, «hora del flujo».'),
      null, { en: ['stream time'], es: ['stream time'] },
      { figure: F.window, lessons: ['time-windows'] }),
    T('application-id', B('application.id', 'application.id'),
      B('The name of a Kafka Streams application. It is also its group.id and the prefix of its internal topics, so it must be unique in the cluster.', 'El nombre de una aplicación de Kafka Streams. Es también su group.id y el prefijo de sus tópicos internos, así que tiene que ser único en el clúster.'),
      null, same('application.id'),
      { lessons: ['streams'] }),
    T('kafka-connect', B('Kafka Connect', 'Kafka Connect'),
      B('A program that comes with Kafka and copies data between Kafka and other systems, with a configuration and no code of yours. It runs in processes apart from the brokers, the Connect workers, which run the connectors and their tasks: source connectors write into Kafka, and sink connectors read from it.', 'Un programa que viene con Kafka y copia datos entre Kafka y otros sistemas, con una configuración y sin código tuyo. Corre en procesos aparte de los brokers, los Connect workers, que ejecutan los connectors y sus tareas: los source connectors escriben en Kafka, y los sink connectors leen de él.'),
      B('Kafka Streams is something else: a library to write a program of yours, which transforms or adds up what is already in Kafka.', 'Kafka Streams es otra cosa: una biblioteca para escribir un programa tuyo, que transforma o suma lo que ya está en Kafka.'), same('Kafka Connect', 'Connect'),
      { figure: F.connect, lessons: ['connect'] }),
    T('connector', B('Connector', 'Connector'),
      B('What Kafka Connect has to copy, and from where to where: a configuration with a name, such as this file into that topic. It runs in a Connect worker and creates the tasks that move the data. It is not a process of its own.', 'Qué tiene que copiar Kafka Connect, y de dónde a dónde: una configuración con un nombre, como este archivo a aquel tópico. Corre en un Connect worker y crea las tareas que mueven los datos. No es un proceso aparte. En español, «conector».'),
      B('The word is used for three things: the plugin, which is the code, such as FileStreamSource; the configuration that uses it; and what runs from it in a Connect worker, reported as RUNNING. RUNNING does not prove that its tasks run. Deleting a connector does not stop the Connect worker.', 'La palabra se usa para tres cosas: el plugin, que es el código, como FileStreamSource; la configuración que lo usa; y lo que corre a partir de ella en un Connect worker, y figura como RUNNING. RUNNING no prueba que corran sus tareas. Borrar un connector no detiene al Connect worker.'), { en: ['connector', 'connectors'], es: ['connector', 'connectors'] },
      { figure: F.connect, lessons: ['connect'] }),
    T('connect-worker', B('Connect worker', 'Connect worker'),
      B('The process of Kafka Connect: it is started, it is stopped, and it can crash. The connectors and their tasks run in it. The exam and the documentation often say just worker.', 'El proceso de Kafka Connect: se arranca, se detiene, y se puede caer. Los connectors y sus tareas corren en él. El examen y la documentación muchas veces dicen worker a secas.'),
      B('In standalone mode there is one, and it keeps its state in local files. In distributed mode, several with the same group.id form a cluster and keep the state in Kafka topics: if one falls, the connectors still exist and the others take over the tasks.', 'En modo standalone hay uno, y guarda su estado en archivos locales. En modo distribuido, varios con el mismo group.id forman un clúster y guardan el estado en tópicos de Kafka: si uno se cae, los connectors siguen existiendo y los demás toman las tareas.'), { en: ['Connect worker', 'Connect workers'], es: ['Connect worker', 'Connect workers'] },
      { figure: F.connect, lessons: ['connect', 'connect-deploy'] }),
    T('connect-task', B('Connect task', 'Tarea de Connect'),
      B('The part of Kafka Connect that moves the data: it reads the other system and writes to Kafka, or the other way. A connector creates its tasks, and each one runs in a Connect worker and can fail on its own.', 'La parte de Kafka Connect que mueve los datos: lee el otro sistema y escribe en Kafka, o al revés. Un connector crea sus tareas, y cada una corre en un Connect worker y puede fallar por su cuenta.'),
      B('tasks.max is a ceiling: the connector creates as many as it can share out. A failed task stays FAILED until someone restarts it.', 'tasks.max es un techo: el connector crea las que puede repartir. Una tarea que falló queda en FAILED hasta que alguien la reinicia.'), { en: ['Connect task', 'Connect tasks', 'task 0'], es: ['tarea de Connect', 'tareas de Connect', 'tarea 0'] },
      { figure: F.connect, lessons: ['connect', 'connect-deploy'] }),
    T('source', B('Source', 'Source'),
      B('What brings data into Kafka from another system: a file, a database. It is always named from the side of Kafka. In Kafka Connect, a source connector reads the other system and writes to a topic.', 'Lo que trae datos a Kafka desde otro sistema: un archivo, una base de datos. Se nombra siempre desde el lado de Kafka. En Kafka Connect, un source connector lee el otro sistema y escribe en un tópico. En español, «origen».'),
      B('It has to remember how far it read in the other system: a line of the file, a position in the log of the database. That place is its source offset, and it is not a Kafka offset.', 'Tiene que recordar hasta dónde leyó en el otro sistema: una línea del archivo, una posición en el log de la base. Ese lugar es su source offset, y no es un offset de Kafka.'),
      same('source', 'sources', 'source connector', 'source connectors', 'file source', 'source offset', 'source offsets'),
      { skip: { en: ['source file', 'source code', 'source walkthrough', 'open source', 'read the source', 'inspect the source', 'ship with the source', 'client source', 'entire source', 'primary source', 'its source'], es: ['open source'] }, figure: F.sides, lessons: ['connect'] }),
    T('sink', B('Sink', 'Sink'),
      B('Where the data ends up outside Kafka: whatever reads a topic and writes to a database, a file or another system. It is always named from the side of Kafka. In Kafka Connect, a sink connector does it.', 'Adonde van a parar los datos afuera de Kafka: lo que lee un tópico y escribe en una base, un archivo u otro sistema. Se nombra siempre desde el lado de Kafka. En Kafka Connect lo hace un sink connector. En español, «destino».'),
      B('Inside it is a consumer, with its group and its committed offsets. The word is also used for any code of yours that reads a record and does something outside. An idempotent sink does it once even if the record arrives twice: it stores the event ID together with the effect.', 'Por dentro es un consumidor, con su grupo y sus committed offsets. La palabra se usa también para cualquier código tuyo que lee un mensaje y hace algo afuera. Un sink idempotente lo hace una sola vez aunque el mensaje llegue dos veces: guarda el ID del evento junto con el efecto.'),
      { en: ['sink', 'sinks', 'sink connector', 'sink connectors', 'idempotent sink', 'sink task'], es: ['sink', 'sinks', 'sink connector', 'sink connectors', 'sink idempotente', 'tarea sink'] },
      { figure: F.sides, lessons: ['connect'] }),
    T('smt', B('SMT', 'SMT'),
      B('Single Message Transform: a small change that Kafka Connect makes to each record on its way: rename a field, hide a card number, add where it came from, send it to another topic. It is set in the configuration of the connector, without writing code.', 'Single Message Transform, transformación de un solo mensaje: un cambio chico que Kafka Connect le hace a cada mensaje en el camino: renombrar un campo, ocultar un número de tarjeta, agregar de dónde vino, mandarlo a otro tópico. Se pone en la configuración del connector, sin escribir código.'),
      B('Single means that it sees one record at a time: it cannot add up, join or remember the previous one; for that there is Kafka Streams. With a source connector it runs before the record is written to Kafka; with a sink connector, after it is read and before it goes out. Several run in the order in which transforms names them, and a predicate limits one to some records. Kafka brings HoistField, InsertField, ReplaceField, MaskField, RegexRouter, Filter and others.', 'Single quiere decir que ve un mensaje por vez: no puede sumar, unir ni acordarse del anterior; para eso está Kafka Streams. Con un source connector corre antes de que el mensaje se escriba en Kafka; con un sink connector, después de leerlo y antes de que salga. Varios corren en el orden en que los nombra transforms, y un predicate limita uno a algunos mensajes. Kafka trae HoistField, InsertField, ReplaceField, MaskField, RegexRouter, Filter y otros.'),
      { en: ['SMT', 'SMTs', 'single message transform', 'single message transforms', 'the transforms', 'two transforms', 'names transforms'], es: ['SMT', 'SMTs', 'single message transform', 'single message transforms', 'las transforms', 'dos transforms', 'nombra transforms'] },
      { figure: F.smt, lessons: ['connect-deploy'] }),
    T('mirrormaker', B('MirrorMaker 2', 'MirrorMaker 2'),
      B('A tool built on Kafka Connect that copies topics from one cluster to another. The copy gets its own offsets there: event IDs, not offsets, connect the two.', 'Una herramienta hecha sobre Kafka Connect que copia tópicos de un clúster a otro. La copia recibe allá sus propios offsets: lo que une a los dos son los IDs de evento, no los offsets.'),
      null, same('MirrorMaker 2', 'MirrorMaker'),
      { lessons: ['connect'] }),
    T('kafkatemplate', B('KafkaTemplate', 'KafkaTemplate'),
      B('The class of Spring for Apache Kafka for sending records. send(topic, key, value) hands the record to the producer and returns a future that completes with the topic, partition and offset once the broker acknowledges it.', 'La clase de Spring for Apache Kafka para mandar mensajes. send(topic, key, value) le pasa el mensaje al productor y devuelve un future que se completa con el tópico, la partición y el offset cuando el broker lo confirma.'),
      null, same('KafkaTemplate', 'KafkaTemplate.send', 'KafkaTemplate.send(topic, orderId, event)'),
      { lessons: ['spring-java'] }),
    T('kafka-listener', B('@KafkaListener', '@KafkaListener'),
      B('The annotation of Spring for Apache Kafka for a listener method. Spring runs the consumer loop, calls poll() for you and commits the offsets according to the AckMode of its container.', 'La anotación de Spring for Apache Kafka para un método que escucha. Spring corre el loop del consumidor, hace el poll() por vos y confirma los offsets según el AckMode de su contenedor.'),
      null, same('@KafkaListener'),
      { lessons: ['spring-java'] }),
    T('ackmode', B('AckMode', 'AckMode'),
      B('The setting of a Spring listener container that says when it commits offsets. AckMode.RECORD commits when the listener returns from each record; AckMode.BATCH, the default, once all the records of a poll() are processed.', 'La configuración de un contenedor de listeners de Spring que dice cuándo confirma los offsets. AckMode.RECORD confirma cuando el listener vuelve de cada mensaje; AckMode.BATCH, el de por defecto, cuando se procesaron todos los mensajes de un poll().'),
      null, same('AckMode', 'AckMode.RECORD'),
      { lessons: ['spring-java'] }),
    T('consumer-record', B('ConsumerRecord', 'ConsumerRecord'),
      B('The class of the Kafka client for a record that a consumer received: topic, partition, offset, key, value, headers and timestamp.', 'La clase del cliente de Kafka para un mensaje que recibió un consumidor: tópico, partición, offset, clave, valor, headers y timestamp.'),
      null, same('ConsumerRecord'),
      { lessons: ['spring-java'] }),
    T('schema', B('Schema', 'Schema'),
      B('A contract that defines the structure and the meaning of the data in a key or a value. Producers and consumers agree on it, so a change must stay compatible.', 'Un contrato que define la estructura y el significado de los datos de una clave o de un valor. Productores y consumidores lo acuerdan, así que un cambio tiene que seguir siendo compatible. En español, «esquema».'),
      null, { en: ['schema', 'schemas'], es: ['schema', 'schemas'] },
      { lessons: ['schemas'] }),
    T('avro', B('Avro', 'Avro'),
      B('A format that turns data into bytes by following a schema. It writes only the values, without the names of the fields, so the bytes cannot be read without the schema. It is a project of its own: Kafka does not need it.', 'Un formato que convierte datos en bytes siguiendo un schema. Escribe solo los valores, sin los nombres de los campos, así que los bytes no se pueden leer sin el schema. Es un proyecto aparte: Kafka no lo necesita.'),
      B('In Avro, a record is a value with fields, and not a Kafka record. An int can be read as a long, but a string cannot be read as an int.', 'En Avro, un record es un valor con campos, y no un mensaje de Kafka. Un int se puede leer como long, pero un string no se puede leer como int.'), { en: ['Avro'], es: ['Avro'] },
      { lessons: ['schemas'] }),
    T('protobuf', B('Protobuf', 'Protobuf'),
      B('A binary format, like Avro, that identifies each field with a number instead of its name. In string discount = 4; the 4 is not a value: it is the number of that field, and it is what the bytes carry.', 'Un formato binario, como Avro, que identifica cada campo con un número en vez de su nombre. En string discount = 4; el 4 no es un valor: es el número de ese campo, y es lo que llevan los bytes.'),
      B('A number that was used is never given to another field. Whoever deletes a field writes reserved 4; so that nobody can. If not, the old records are read as the new field, with no error. In Avro, instead, fields are looked up by name.', 'Un número que se usó no se le da nunca a otro campo. Quien borra un campo escribe reserved 4; para que nadie pueda. Si no, los mensajes viejos se leen como el campo nuevo, sin ningún error. En Avro, en cambio, los campos se buscan por el nombre.'), { en: ['Protobuf'], es: ['Protobuf'] },
      { figure: F.proto, lessons: ['schemas'] }),
    T('json-schema', B('JSON Schema', 'JSON Schema'),
      B('A way to say which fields a JSON document has to have, and the type of each one. The data stays plain JSON, with the names of its fields; the schema is kept apart.', 'Una forma de decir qué campos tiene que tener un documento JSON, y el tipo de cada uno. Los datos siguen siendo JSON común, con los nombres de sus campos; el schema se guarda aparte.'),
      null, { en: ['JSON Schema'], es: ['JSON Schema'] },
      { lessons: ['schemas'] }),
    T('schema-registry', B('Schema registry', 'Schema registry'),
      B('A service apart from the brokers that keeps the versions of each schema, and checks every new version against a compatibility rule before it accepts it. A value carries only the ID of its schema.', 'Un servicio aparte de los brokers que guarda las versiones de cada schema, y revisa cada versión nueva contra una regla de compatibilidad antes de aceptarla. Un valor lleva solo el ID de su schema. En español, «registro de schemas».'),
      B('It compares schemas, and does not know who reads the topic: what it guarantees is that a program with one version could read the data of the other.', 'Compara schemas, y no sabe quién lee el tópico: lo que garantiza es que un programa con una versión podría leer los datos de la otra.'), { en: ['schema registry', 'schema registries', 'registry'], es: ['schema registry', 'registry'] },
      { lessons: ['schemas'] }),
    T('subject', B('Subject', 'Subject'),
      B('The name under which a schema registry keeps the versions of one schema. By default it is the topic plus -value or -key, like orders-value.', 'El nombre bajo el que un schema registry guarda las versiones de un schema. Por defecto es el tópico más -value o -key, como orders-value.'),
      null, { en: ['subject', 'subjects'], es: ['subject', 'subjects'] },
      { lessons: ['schemas'] }),
    T('schema-id', B('Schema ID', 'Schema ID'),
      B('The number that a serializer puts in front of each value to say which schema it was written with. The deserializer asks the schema registry for that schema, and then it can read the value.', 'El número que un serializer pone delante de cada valor para decir con qué schema se escribió. El deserializer le pide ese schema al schema registry, y entonces puede leer el valor. En español, «ID del schema».'),
      null, { en: ['schema ID', 'schema IDs'], es: ['schema ID', 'ID del schema'] },
      { lessons: ['schemas'] }),
    T('backward-compatibility', B('Backward compatibility', 'Backward compatibility'),
      B('A program with the new schema can read data written with the old one: it looks back. It lets consumers upgrade first, while old records stay in the topic.', 'Un programa con el schema nuevo puede leer datos escritos con el viejo: mira para atrás. Permite actualizar primero a los consumidores, mientras los mensajes viejos siguen en el tópico. En español, «compatibilidad hacia atrás».'),
      B('Adding a field with a default passes, and so does removing a field. It is the default mode of the schema registry of Confluent.', 'Agregar un campo con valor por defecto pasa, y quitar un campo también. Es el modo por defecto del schema registry de Confluent.'), { en: ['backward compatibility', 'backward compatible', 'BACKWARD'], es: ['backward compatibility', 'BACKWARD'] },
      { lessons: ['schemas'] }),
    T('forward-compatibility', B('Forward compatibility', 'Forward compatibility'),
      B('A program that is still on the old schema can read data written with the new one: it looks ahead. It lets producers upgrade first.', 'Un programa que sigue con el schema viejo puede leer datos escritos con el nuevo: mira para adelante. Permite actualizar primero a los productores. En español, «compatibilidad hacia adelante».'),
      B('Adding a field passes: the old program ignores it. Removing one passes only if the old schema gives it a default.', 'Agregar un campo pasa: el programa viejo lo ignora. Quitar uno pasa solo si el schema viejo le da un valor por defecto.'), { en: ['forward compatibility', 'forward compatible', 'FORWARD'], es: ['forward compatibility', 'FORWARD'] },
      { lessons: ['schemas'] }),
    T('full-compatibility', B('Full compatibility', 'Full compatibility'),
      B('Backward and forward compatibility at once: each version can read data written with the other, so producers and consumers can upgrade in any order.', 'Backward y forward compatibility a la vez: cada versión puede leer datos escritos con la otra, así que productores y consumidores se actualizan en cualquier orden. En español, «compatibilidad total».'),
      null, { en: ['full compatibility', 'full compatible', 'FULL'], es: ['full compatibility', 'FULL'] },
      { lessons: ['schemas'] }),
    T('transitive-compatibility', B('Transitive compatibility', 'Transitive compatibility'),
      B('A check against every earlier version of a schema, and not only the last one: BACKWARD_TRANSITIVE, FORWARD_TRANSITIVE and FULL_TRANSITIVE. It matters to whoever reads a topic from its beginning, where every version may appear.', 'Una revisión contra todas las versiones anteriores de un schema, y no solo contra la última: BACKWARD_TRANSITIVE, FORWARD_TRANSITIVE y FULL_TRANSITIVE. Le importa a quien lee un tópico desde el principio, donde puede aparecer cualquier versión. En español, «compatibilidad transitiva».'),
      null, { en: ['transitive compatibility', 'transitive modes', 'transitive mode'], es: ['transitive compatibility', 'modos transitivos', 'modo transitivo'] },
      { lessons: ['schemas'] }),
    T('acl', B('ACL', 'ACL'),
      B('A rule that allows or denies a principal an operation on a resource, such as reading a topic or writing to it. With authentication, ACLs are what protect the cluster.', 'Una regla que permite o rechaza una operación de un principal sobre un recurso, como leer un tópico o escribir en él. Junto con la autenticación, las ACLs son lo que protege el clúster.'),
      null, same('ACL', 'ACLs'),
      { lessons: ['security'] }),
    T('quota', B('Quota', 'Cuota'),
      B('A limit that the brokers put on a client, such as producer_byte_rate: how many bytes per second it may write to each broker. Whoever goes over gets no error: the broker makes it wait.', 'Un límite que los brokers le ponen a un cliente, como producer_byte_rate: cuántos bytes por segundo puede escribir en cada broker. El que se pasa no recibe un error: el broker lo hace esperar.'),
      B('For a user, it holds back every application that comes in with that user. For a client.id, only the one that uses that name. For both, that application with that user. If several match, the one for both counts; if there is none, that of the user, and last, that of the client.id. The application chooses its own client.id: for a limit that nobody gets around, give each one its own user.', 'Para un usuario, frena a todas las aplicaciones que entran con ese usuario. Para un client.id, solo a la que usa ese nombre. Para los dos, a esa aplicación con ese usuario. Si hay varias que coinciden, vale la de los dos; si no hay, la del usuario, y al final, la del client.id. El client.id lo elige la aplicación: para un límite que nadie esquive, dale un usuario propio a cada una.'),
      { en: ['quota', 'quotas'], es: ['cuota', 'cuotas', 'quota', 'quotas'] },
      { figure: F.quota, lessons: ['admin-cli'] }),
    T('processing-guarantee', B('processing.guarantee', 'processing.guarantee'),
      B('The setting of Kafka Streams that says how many times a record counts when something fails. It has two values: at_least_once, the default, and exactly_once_v2.', 'La configuración de Kafka Streams que dice cuántas veces cuenta un mensaje cuando algo falla. Tiene dos valores: at_least_once, el valor por defecto, y exactly_once_v2.'),
      B('With exactly_once_v2, the offset, the state and the output are committed in one transaction. The older values, exactly_once and exactly_once_beta, were removed in Kafka 4: the configuration is checked at the start, and the application does not start, with a ConfigException. The new value has to be written by hand, before moving to Kafka 4.', 'Con exactly_once_v2, el offset, el estado y la salida se confirman en una sola transacción. Los valores viejos, exactly_once y exactly_once_beta, se sacaron en Kafka 4: la configuración se revisa al arrancar, y la aplicación no arranca, con una ConfigException. El valor nuevo hay que escribirlo a mano, antes de pasar a Kafka 4.'),
      same('processing.guarantee', 'exactly_once_v2', 'at_least_once'), { figure: F.guar, lessons: ['streams-internals', 'transactions'] }),
    T('deployment-pipeline', B('Deployment pipeline', 'Pipeline de despliegue'),
      B('The automatic process that builds, tests and deploys your application after each change, also called CI/CD: Jenkins or GitHub Actions, for example. It is not a part of Kafka.', 'El proceso automático que compila, prueba y despliega tu aplicación después de cada cambio, también llamado CI/CD: Jenkins o GitHub Actions, por ejemplo. No es parte de Kafka.'),
      B('It is the place to register a schema or to check the configuration of a connector before anything runs with it. The word pipeline alone also names data that goes through several programs, and that is another thing.', 'Es el lugar para registrar un schema, o para revisar la configuración de un connector antes de que algo corra con ella. La palabra pipeline sola también nombra datos que pasan por varios programas, y eso es otra cosa.'),
      { en: ['deployment pipeline', 'CI/CD'], es: ['pipeline de despliegue', 'CI/CD'] }, { figure: F.pipe, lessons: ['schemas'] }),
    T('processor-api', B('Processor API', 'Processor API'),
      B('The lower level of Kafka Streams: you write the code that handles each record, with its timestamp, its headers, the state stores and actions that run from time to time.', 'El nivel más bajo de Kafka Streams: escribís vos el código que atiende cada mensaje, con su timestamp, sus headers, los state stores y acciones que se ejecutan cada tanto.'),
      B('process() puts it into a topology and may change the key. processValues() cannot, so there is no repartition topic after it.', 'process() la mete en una topología y puede cambiar la clave. processValues() no puede, así que después no hay repartition topic.'),
      same('Processor API', 'process()', 'processValues()'),
      { lessons: ['streams-internals'] }),
    ...FN,
    ...METRICS,
  ].map((g) => (AT[g.id] ? { ...g, at: AT[g.id] } : g)));
})();

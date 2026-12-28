/* Live viewer of the course cluster. Asks /api/state every half second and redraws only when the
   cluster changed or the reader did something. ?topic=lab1 in the address opens it on that topic. Everything that comes from the cluster (names,
   keys, values, headers) is escaped before it reaches the page. */
(() => {
  'use strict';

  const POLL_MS = 500;
  const NEW_MS = 4000;
  const LAB = 'docker compose run --rm lab ';

  // Lesson topic labN -> [lesson number, title EN, title ES]. scripts/check.mjs compares it with
  // the curriculum, so a lesson that changes its topic fails the check until this table follows.
  const LESSONS = {"0":["00","Before you start","Antes de empezar"],"1":["01","Your first Kafka cluster","Tu primer clúster de Kafka"],"2":["02","An event is a fact","Un evento es un hecho"],"3":["03","Inside a record","Adentro de un mensaje"],"4":["04","One topic, many logs","Un tópico, varios logs"],"5":["05","Keys choose a lane","Las claves eligen un carril"],"6":["06","The producer’s waiting room","La sala de espera del productor"],"7":["07","The producer in Java","El productor en Java"],"8":["08","One stream, independent teams","Un flujo, equipos independientes"],"9":["09","A bookmark, not a receipt","Un señalador, no un recibo"],"10":["10","The consumer loop","El ciclo del consumidor"],"11":["11","When the team changes","Cuando cambia el equipo"],"12":["12","Copies that follow a leader","Copias que siguen a un líder"],"13":["13","What does “saved” mean?","¿Qué significa «guardado»?"],"14":["14","Retry or give up","Reintentar o rendirse"],"15":["15","History has a horizon","La historia tiene un horizonte"],"16":["16","Keep the latest known value","Conservá el último valor conocido"],"17":["17","The crash between two actions","La caída entre dos acciones"],"18":["18","Two different kinds of duplicate","Dos clases distintas de duplicado"],"19":["19","Make the boundary atomic","Hacé atómico el límite"],"20":["20","A contract that can evolve","Un contrato que puede evolucionar"],"21":["21","Kafka Connect: move data without programming","Kafka Connect: mové datos sin programar"],"22":["22","Kafka Connect: configure and deploy a connector","Kafka Connect: configurá y desplegá un connector"],"23":["23","From a database to an event","De una base de datos a un evento"],"24":["24","A stream becomes a table","Un stream se convierte en tabla"],"25":["25","State, aggregations and joins","Estado, agregaciones y joins"],"26":["26","Windows: a count for each stretch of time","Ventanas: contar por tramos de tiempo"],"27":["27","Streams from the inside","Streams por dentro"],"28":["28","Identity, permission, privacy","Identidad, permiso, privacidad"],"29":["29","Observe the system, not one light","Observá el sistema, no una luz"],"30":["30","Kafbat UI: looking is not touching","Kafbat UI: mirar no es tocar"],"31":["31","Admin API and command line","Admin API y línea de comandos"],"32":["32","Test without a cluster","Probar sin clúster"],"33":["33","Deploy a client application","Desplegá una aplicación cliente"],"34":["34","Ship an order. Survive a failure.","Entregá un pedido. Sobreviví a una falla."],"35":["35","Read and write with Spring","Leé y escribí con Spring"]};

  // Lessons the texts of the detail point to, by slug. scripts/check.mjs compares it with the
  // curriculum too: a lesson that changes its number changes here and not in each sentence.
  const REFS = {"keys-order":"05","consumer-groups":"08","offsets":"09","rebalances":"11","replication":"12","retention":"15","compaction":"16","transactions":"19","security":"28"};

  const store = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {}
    },
  };
  const query = new URLSearchParams(location.search);
  let lang = query.get('lang') || store.get('visor-lang') || ((navigator.language || '').startsWith('es') ? 'es' : 'en');
  if (lang !== 'es') lang = 'en';

  let data = null;
  let version = 0;
  let status = { ok: false, error: 'Starting', readAt: 0, reached: false };
  let paused = false;
  // Topic chosen by the reader, or asked for in the address (?topic=lab1, the link of a lesson);
  // null follows the activity.
  let pinned = /^[\w.-]{1,249}$/.test(query.get('topic') || '') ? query.get('topic') : null;
  let sel = null; // selected object id
  let hover = null; // record id under the pointer or the focus
  let internal = false;
  const scrolls = new Map(); // "topic:partition" -> where the reader left that row of records
  const seen = new Map(); // record id -> first time it appeared
  let firstLoad = true;
  let lastGood = 0; // time of the last reading in which the cluster answered

  const L = (en, es) => (lang === 'es' ? es : en);
  const e = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const $ = (s) => document.querySelector(s);
  const offsets = (n) => `${n} offset${n === 1 ? '' : 's'}`;
  const app = $('#app');

  // ------------------------------------------------------------------ data helpers

  const lessonOf = (name) => {
    const m = /^lab(\d+)$/.exec(name);
    return m && LESSONS[m[1]] ? { n: Number(m[1]), id: LESSONS[m[1]][0], title: L(LESSONS[m[1]][1], LESSONS[m[1]][2]) } : null;
  };
  const topicByName = (name) => (data ? data.topics.find((t) => t.name === name) : null);
  const groupById = (id) => (data ? data.groups.find((g) => g.id === id) : null);
  const committed = (g, topic, p) => {
    const o = g.offsets.find((x) => x[0] === topic && x[1] === p);
    return o ? o[2] : null;
  };
  const groupsOf = (topic) =>
    data.groups.filter((g) => g.offsets.some((o) => o[0] === topic) || g.members.some((m) => m.assigned.some((a) => a[0] === topic)));
  const colorOf = (id) => {
    let h = 0;
    for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return 'g' + (h % 6);
  };
  const recId = (t, p, o) => `rec:${t}:${p}:${o}`;
  // The lesson a topic belongs to: labN itself or one of its companions, like lab25-customers.
  const ownerOf = (name) => {
    const m = /^lab(\d+)(?:-.+)?$/.exec(name);
    return m ? lessonOf('lab' + m[1]) : null;
  };
  const lessonTopics = () =>
    data.topics
      .filter((t) => lessonOf(t.name))
      .sort((a, b) => lessonOf(a.name).id.localeCompare(lessonOf(b.name).id));
  // One entry per lesson that has topics in the cluster, in the order of the course.
  const lessonGroups = () => {
    const by = new Map();
    for (const t of data.topics) {
      const les = ownerOf(t.name);
      if (!les) continue;
      if (!by.has(les.n)) by.set(les.n, { les, main: null, extra: [] });
      if (lessonOf(t.name)) by.get(les.n).main = t;
      else by.get(les.n).extra.push(t);
    }
    return [...by.values()].sort((a, b) => a.les.id.localeCompare(b.les.id));
  };
  const otherTopics = () => data.topics.filter((t) => !ownerOf(t.name) && (internal || !t.internal));
  const fmtBytes = (n) => {
    const dec = (x) => x.toFixed(1).replace('.', lang === 'es' ? ',' : '.');
    return n < 10000 ? n + ' B' : n < 1e6 ? dec(n / 1000) + ' kB' : dec(n / 1e6) + ' MB';
  };
  const fmtTime = (ms) => new Date(ms).toLocaleTimeString(lang === 'es' ? 'es-AR' : 'en-GB', { hour12: false });
  const fmtStamp = (ms) => {
    const d = new Date(ms);
    return d.toLocaleTimeString(lang === 'es' ? 'es-AR' : 'en-GB', { hour12: false }) + '.' + String(d.getMilliseconds()).padStart(3, '0');
  };
  const pretty = (v) => {
    if (v == null) return 'null';
    try {
      const j = JSON.parse(v);
      if (j && typeof j === 'object') return JSON.stringify(j, null, 2);
    } catch {}
    return v;
  };
  const upBroker = () => (data.brokers.find((b) => b.up) || { id: 1 }).id;

  // The topic on screen: the one the reader pinned, else the lesson topic that changed last.
  function currentTopic() {
    if (pinned && topicByName(pinned)) return topicByName(pinned);
    for (const ev of data.events) {
      if (ev.topic && topicByName(ev.topic) && lessonOf(ev.topic)) return topicByName(ev.topic);
    }
    const lt = lessonTopics();
    if (lt.length) return lt[lt.length - 1];
    return data.topics.find((t) => !t.internal) || null;
  }

  function markNew() {
    const now = Date.now();
    for (const t of data.topics)
      for (const p of t.partitions)
        for (const r of p.records) {
          const id = recId(t.name, p.p, r.o);
          if (!seen.has(id)) seen.set(id, firstLoad ? 0 : now);
        }
    firstLoad = false;
  }
  const isNew = (id) => Date.now() - (seen.get(id) || 0) < NEW_MS;
  const anyNew = () => [...seen.values()].some((t) => Date.now() - t < NEW_MS);

  // ------------------------------------------------------------------ events

  const states = {
    Stable: ['shared out and reading', 'repartido y leyendo'],
    Empty: ['no consumers; its bookmarks stay saved', 'sin consumidores; sus señaladores siguen guardados'],
    PreparingRebalance: ['rebalancing: the assignment is changing', 'rebalanceando: el reparto está cambiando'],
    CompletingRebalance: ['rebalancing: the assignment is changing', 'rebalanceando: el reparto está cambiando'],
    Reconciling: ['rebalancing: members are taking their new partitions', 'rebalanceando: los miembros toman sus particiones nuevas'],
    Assigning: ['rebalancing: the assignment is changing', 'rebalanceando: el reparto está cambiando'],
    Dead: ['deleted', 'borrado'],
  };
  const stateText = (s) => (states[s] ? L(states[s][0], states[s][1]) : s);
  const list = (xs) => xs.map((x) => 'B' + x).join(', ') || L('none', 'ninguna');

  function eventText(ev) {
    switch (ev.code) {
      case 'start':
        return L(`The viewer started reading: ${ev.brokers} broker${ev.brokers === 1 ? '' : 's'}, ${ev.topics} lesson topic${ev.topics === 1 ? '' : 's'}.`, `El visor empezó a leer: ${ev.brokers} broker${ev.brokers === 1 ? '' : 's'}, ${ev.topics} tópico${ev.topics === 1 ? '' : 's'} de lección.`);
      case 'brokerDown':
        return L(`Broker ${ev.broker} stopped responding.`, `El broker ${ev.broker} dejó de responder.`);
      case 'brokerUp':
        return L(`Broker ${ev.broker} is back.`, `El broker ${ev.broker} volvió.`);
      case 'controller':
        return ev.from < 0
          ? L(`The active controller is broker ${ev.to}.`, `El controlador activo es el broker ${ev.to}.`)
          : L(`The active controller moved from broker ${ev.from} to broker ${ev.to}.`, `El controlador activo pasó del broker ${ev.from} al broker ${ev.to}.`);
      case 'topicCreated':
        if (ev.internal) return L(`Kafka created its internal topic ${ev.topic} (${ev.partitions} partitions).`, `Kafka creó su tópico interno ${ev.topic} (${ev.partitions} particiones).`);
        return L(`${ev.topic} was created: ${ev.partitions} partition${ev.partitions === 1 ? '' : 's'} with ${ev.rf} replica${ev.rf === 1 ? '' : 's'} each.`, `Se creó ${ev.topic}: ${ev.partitions} partici${ev.partitions === 1 ? 'ón' : 'ones'} con ${ev.rf} réplica${ev.rf === 1 ? '' : 's'} cada una.`);
      case 'topicDeleted':
        return L(`${ev.topic} was deleted.`, `Se borró ${ev.topic}.`);
      case 'partitionsAdded':
        return L(`${ev.topic} went from ${ev.from} to ${ev.to} partitions.`, `${ev.topic} pasó de ${ev.from} a ${ev.to} particiones.`);
      case 'records': {
        const parts = ev.parts.map((x) => `P${x[0]} +${x[1]}`).join(', ');
        return L(`${ev.topic} received ${ev.count} record${ev.count === 1 ? '' : 's'}: ${parts}.`, `${ev.topic} recibió ${ev.count} mensaje${ev.count === 1 ? '' : 's'}: ${parts}.`);
      }
      case 'startMoved':
        return L(`${ev.topic} P${ev.p}: the start of the log moved from ${ev.from} to ${ev.to}; what was before can no longer be read.`, `${ev.topic} P${ev.p}: el inicio del log pasó de ${ev.from} a ${ev.to}; lo anterior ya no se puede leer.`);
      case 'leader':
        return ev.to < 0
          ? L(`${ev.topic} P${ev.p} has no leader: it cannot be read or written.`, `${ev.topic} P${ev.p} quedó sin líder: no se puede leer ni escribir.`)
          : ev.from < 0
            ? L(`${ev.topic} P${ev.p}: B${ev.to} is the leader again.`, `${ev.topic} P${ev.p}: B${ev.to} vuelve a ser líder.`)
            : L(`${ev.topic} P${ev.p}: the leader moved from B${ev.from} to B${ev.to}.`, `${ev.topic} P${ev.p}: el líder pasó de B${ev.from} a B${ev.to}.`);
      case 'isr':
        return L(`${ev.topic} P${ev.p}: in-sync replicas went from ${list(ev.from)} to ${list(ev.to)}.`, `${ev.topic} P${ev.p}: el ISR pasó de ${list(ev.from)} a ${list(ev.to)}.`);
      case 'internalMoved':
        return L(`${ev.topic}, Kafka’s internal topic: ${ev.leaders} partition${ev.leaders === 1 ? '' : 's'} changed leader and ${ev.isr} changed in-sync replicas.`, `${ev.topic}, tópico interno de Kafka: ${ev.leaders} ${ev.leaders === 1 ? 'partición cambió' : 'particiones cambiaron'} de líder y ${ev.isr} de ISR.`);
      case 'groupCreated':
        return L(`Group ${ev.group} appeared.`, `Apareció el grupo ${ev.group}.`);
      case 'groupDeleted':
        return L(`Group ${ev.group} was deleted.`, `Se borró el grupo ${ev.group}.`);
      case 'groupState':
        return L(`${ev.group} went from ${ev.from} to ${ev.to}: ${stateText(ev.to)}.`, `${ev.group} pasó de ${ev.from} a ${ev.to}: ${stateText(ev.to)}.`);
      case 'assignment':
        if (ev.members === 0) return L(`${ev.group} has no consumers left; its bookmarks stay saved.`, `${ev.group} se quedó sin consumidores; sus señaladores siguen guardados.`);
        return L(`${ev.group}: the partitions were shared out again among ${ev.members} consumer${ev.members === 1 ? '' : 's'}.`, `${ev.group}: se volvieron a repartir las particiones entre ${ev.members} consumidor${ev.members === 1 ? '' : 'es'}.`);
      case 'commit': {
        const parts = ev.parts.map((x) => `P${x[0]} → ${x[2]}`).join(', ');
        return L(`${ev.group} saved its bookmark in ${ev.topic}: ${parts}.`, `${ev.group} guardó su señalador en ${ev.topic}: ${parts}.`);
      }
      default:
        return ev.code;
    }
  }

  // ------------------------------------------------------------------ the detail panel

  function cmd(text, command) {
    return { text, cmd: command || '' };
  }

  function detail(id) {
    if (!id || !data) return null;
    const [kind, ...rest] = id.split(':');
    const gone = { kind: L('GONE', 'YA NO ESTÁ'), title: id.split(':').slice(1).join(' '), what: L('It is no longer in the cluster.', 'Ya no existe en el clúster.'), why: '', now: [], actions: [] };
    if (kind === 'broker') {
      const b = data.brokers.find((x) => String(x.id) === rest[0]);
      if (!b) return gone;
      const leads = data.topics.filter((t) => !t.internal).reduce((s, t) => s + t.partitions.filter((p) => p.leader === b.id).length, 0);
      const k = b.up ? b.id : upBroker();
      const shown = currentTopic();
      const here = shown && !shown.internal ? shown.partitions.filter((p) => p.replicas.includes(b.id)) : [];
      const leaderOf = here.filter((p) => p.leader === b.id).map((p) => 'P' + p.p);
      const followerOf = here.filter((p) => p.leader !== b.id).map((p) => 'P' + p.p + (p.isr.includes(b.id) ? '' : L(' (out of sync)', ' (fuera del ISR)')));
      return {
        kind: 'BROKER',
        title: L('Broker ', 'Broker ') + b.id,
        what: L('A Kafka server. It keeps partition replicas on its disk and serves producers and consumers. In this lab each broker is also a controller (KRaft): the three of them keep the map of the cluster.', 'Un servidor de Kafka. Guarda en su disco réplicas de particiones y atiende a productores y consumidores. En este laboratorio cada broker también es controlador (KRaft): entre los tres llevan el mapa del clúster.'),
        why: L('To spread data and load: each partition has its leader on one broker and copies on others, so the cluster keeps serving when one fails.', 'Repartir datos y carga: cada partición tiene su líder en un broker y copias en otros, así el clúster sigue sirviendo si uno se cae.'),
        now: [
          b.up ? L('Responding.', 'Responde.') : L('Not responding.', 'No responde.'),
          data.controller === b.id ? L('Active controller.', 'Controlador activo.') : '',
          here.length
            ? L(
                `In ${shown.name}, the topic on screen: ${leaderOf.length ? 'leader of ' + leaderOf.join(', ') : 'leader of no partition'}; ${followerOf.length ? 'follower of ' + followerOf.join(', ') : 'follower of none'}. Its replicas are marked in each partition.`,
                `En ${shown.name}, el tópico en pantalla: ${leaderOf.length ? 'líder de ' + leaderOf.join(', ') : 'no es líder de ninguna partición'}; ${followerOf.length ? 'follower de ' + followerOf.join(', ') : 'no es follower de ninguna'}. Sus réplicas quedan marcadas en cada partición.`,
              )
            : shown && !shown.internal
              ? L(`It holds no replica of ${shown.name}, the topic on screen.`, `No tiene ninguna réplica de ${shown.name}, el tópico en pantalla.`)
              : '',
          L(`In the whole cluster: leader of ${leads} partition${leads === 1 ? '' : 's'}.`, `En todo el clúster: líder de ${leads} partici${leads === 1 ? 'ón' : 'ones'}.`),
        ].filter(Boolean),
        actions: [
          b.up ? cmd(L(`Stop it to see what a failure does (lesson ${REFS.replication}):`, `Detenerlo para ver qué pasa cuando falla (lección ${REFS.replication}):`), `docker compose stop kafka${b.id}`) : cmd(L('Start it again:', 'Volver a levantarlo:'), 'docker compose up -d --wait'),
          cmd(L('See who the active controller is:', 'Ver quién es el controlador activo:'), `docker compose exec kafka${k} /opt/kafka/bin/kafka-metadata-quorum.sh --bootstrap-server kafka${k}:9092 describe --status`),
        ],
      };
    }
    if (kind === 'topic') {
      const t = topicByName(rest.join(':'));
      if (!t) return gone;
      const les = lessonOf(t.name);
      const owner = ownerOf(t.name);
      const stored = t.partitions.reduce((s, p) => s + Math.max(0, p.end - p.start), 0);
      const rf = t.partitions.length ? t.partitions[0].replicas.length : 0;
      const cfg = Object.entries(t.config).map(([k, v]) => `${k} ${v}`).join(' · ');
      const special = {
        __consumer_offsets: L(`Kafka’s internal topic where consumer groups keep their bookmarks (lesson ${REFS.offsets}).`, `El tópico interno donde Kafka guarda los señaladores de los grupos (lección ${REFS.offsets}).`),
        __transaction_state: L(`Kafka’s internal topic where the transaction coordinator keeps its state (lesson ${REFS.transactions}).`, `El tópico interno donde el coordinador de transacciones guarda su estado (lección ${REFS.transactions}).`),
      };
      const k = upBroker();
      return {
        kind: t.internal ? L('INTERNAL TOPIC', 'TÓPICO INTERNO') : L('TOPIC', 'TÓPICO'),
        title: t.name,
        what: special[t.name] || L('A name for a stream of events, split into partitions. Each partition is an ordered log that only grows at its end.', 'Un nombre para un stream de eventos, partido en particiones. Cada partición es un log ordenado al que solo se le agrega al final.'),
        why: L('To keep facts of one kind together so that many readers can read them at their own pace, each group with its own bookmark.', 'Juntar los hechos de un mismo tipo para que muchos lectores los lean a su ritmo, cada grupo con su propio señalador.'),
        now: [
          les
            ? L(`Topic of lesson ${les.id}: ${les.title}.`, `Tópico de la lección ${les.id}: ${les.title}.`)
            : owner
              ? L(`One more topic of lesson ${owner.id}: ${owner.title}. Its main topic is lab${owner.n}.`, `Otro tópico de la lección ${owner.id}: ${owner.title}. Su tópico principal es lab${owner.n}.`)
              : '',
          L(`${t.partitions.length} partition${t.partitions.length === 1 ? '' : 's'} · ${rf} replicas each · ${offsets(stored)} between start and end.`, `${t.partitions.length} partici${t.partitions.length === 1 ? 'ón' : 'ones'} · ${rf} réplicas cada una · ${offsets(stored)} entre inicio y fin.`),
          cfg,
        ].filter(Boolean),
        actions: les
          ? [
              cmd(L('Prepare it from scratch for its lesson (stop that lesson’s consumers first; it touches nothing else):', 'Prepararlo de cero para su lección (pará antes sus consumidores; no toca nada más):'), LAB + 'prepare ' + les.n),
              cmd(L('See partitions, leaders and in-sync replicas:', 'Ver particiones, líderes e ISR:'), LAB + 'describe ' + les.n),
              cmd(L('Read all its records:', 'Leer todos sus mensajes:'), LAB + 'read ' + les.n),
              cmd(L(`Add a partition. It can only grow, and it changes where new keys go (lesson ${REFS['keys-order']}):`, `Agregar una partición. Solo se puede aumentar, y cambia a qué partición va cada clave nueva (lección ${REFS['keys-order']}):`), LAB + 'expand ' + les.n + ' ' + (t.partitions.length + 1)),
            ]
          : [cmd(L('Describe it:', 'Describirlo:'), `docker compose exec kafka${k} /opt/kafka/bin/kafka-topics.sh --bootstrap-server kafka${k}:9092 --describe --topic ${t.name}`)],
      };
    }
    if (kind === 'part' || kind === 'end' || kind === 'rep' || kind === 'rec') {
      const name = rest[0];
      const t = topicByName(name);
      const p = t && t.partitions.find((x) => String(x.p) === rest[1]);
      if (!p) return gone;
      const les = lessonOf(name);
      const n = les ? les.n : null;
      const minIsr = Number(t.config['min.insync.replicas'] || 1);
      const where = `${name} / P${p.p}`;
      if (kind === 'part') {
        return {
          kind: L('PARTITION', 'PARTICIÓN'),
          title: where,
          what: L('An ordered log: each new record goes at the end and gets the next offset. Order holds inside a partition, not across partitions.', 'Un log ordenado: cada mensaje nuevo va al final y recibe el offset siguiente. El orden vale dentro de la partición, no entre particiones.'),
          why: L('It is the unit of parallelism: inside a group, each partition is read by a single consumer at a time.', 'Es la unidad de paralelismo: dentro de un grupo, cada partición la lee un solo consumidor a la vez.'),
          now: [
            L(`Start ${p.start}, end ${p.end}: ${offsets(Math.max(0, p.end - p.start))}. In a compacted topic or one with transactions not every offset holds a record.`, `Inicio ${p.start}, fin ${p.end}: ${offsets(Math.max(0, p.end - p.start))}. En un tópico compactado o con transacciones no todos tienen mensaje.`),
            p.leader < 0 ? L('No leader.', 'Sin líder.') : L(`Leader B${p.leader}; replicas ${list(p.replicas)}; in sync ${list(p.isr)}.`, `Líder B${p.leader}; réplicas ${list(p.replicas)}; en el ISR ${list(p.isr)}.`),
          ],
          actions: n
            ? [
                cmd(L('See start and end of every partition:', 'Ver inicio y fin de cada partición:'), LAB + 'offsets ' + n),
                cmd(L('Write one record. The key picks the partition: the same key always lands in the same one.', 'Escribir un mensaje. La clave decide la partición: la misma clave cae siempre en la misma.'), LAB + 'put ' + n + ' order-9 ' + L('hello', 'hola')),
              ]
            : [],
        };
      }
      if (kind === 'end') {
        return {
          kind: L('END OF THE LOG', 'FIN DEL LOG'),
          title: `${where} · offset ${p.end}`,
          what: L(`The next offset of P${p.p}. Kafka reports as end the high watermark: up to here are the records already copied to the in-sync replicas, which are the ones consumers can read.`, `El próximo offset de P${p.p}. Kafka informa como fin el high watermark: hasta acá llegan los mensajes ya copiados en las réplicas del ISR, que son los que los consumidores pueden leer.`),
          why: L('Subtract a group’s bookmark from it and you get its lag: how many records it still has to read.', 'Restándole el señalador de un grupo se obtiene su lag: cuántos mensajes le faltan leer.'),
          now: [L(`End ${p.end}; start ${p.start}.`, `Fin ${p.end}; inicio ${p.start}.`)],
          actions: n ? [cmd(L('See start and end of every partition:', 'Ver inicio y fin de cada partición:'), LAB + 'offsets ' + n)] : [],
        };
      }
      if (kind === 'rep') {
        const b = Number(rest[2]);
        const leader = p.leader === b;
        const inIsr = p.isr.includes(b);
        const copies = p.copies || {};
        const mine = copies[b];
        const sizes = p.replicas
          .map((x) => `B${x} ${copies[x] ? fmtBytes(copies[x][0]) : L('no answer', 'sin respuesta')}${x === p.leader ? L(' (leader)', ' (líder)') : ''}`)
          .join(' · ');
        return {
          kind: leader ? L('LEADER REPLICA', 'RÉPLICA LÍDER') : inIsr ? L('FOLLOWER REPLICA', 'RÉPLICA FOLLOWER') : L('REPLICA OUT OF SYNC', 'RÉPLICA FUERA DEL ISR'),
          title: L(`P${p.p} on broker ${b}`, `P${p.p} en el broker ${b}`),
          what: leader
            ? L(`The copy of P${p.p} that takes the writes and serves the reads. The others copy from it.`, `La copia de P${p.p} que recibe las escrituras y atiende las lecturas. Las demás copian de ella.`)
            : inIsr
              ? L(`A copy of P${p.p} that keeps up by reading from the leader. It is in sync (ISR): if the leader fails it can take over without losing acknowledged records.`, `Una copia de P${p.p} que se mantiene al día leyendo del líder. Está en el ISR: si el líder cae, puede reemplazarlo sin perder mensajes confirmados.`)
              : L(`A copy of P${p.p} that fell behind or whose broker is not responding. It is out of sync: it does not count to acknowledge writes with acks=all.`, `Una copia de P${p.p} que quedó atrasada o cuyo broker no responde. Está fuera del ISR: no cuenta para confirmar escrituras con acks=all.`),
          why: L(`So that an acknowledged record survives a broker failure. With min.insync.replicas ${minIsr}, a write with acks=all needs at least ${minIsr} replicas in sync.`, `Que un mensaje confirmado sobreviva a la caída de un broker. Con min.insync.replicas ${minIsr}, una escritura con acks=all necesita al menos ${minIsr} réplicas en el ISR.`),
          now: [
            mine
              ? L(
                  `This copy: ${fmtBytes(mine[0])} of log on the disk of broker ${b}, ${mine[1]} offset${mine[1] === 1 ? '' : 's'} behind the high watermark.`,
                  `Esta copia: ${fmtBytes(mine[0])} de log en el disco del broker ${b}, ${mine[1]} offset${mine[1] === 1 ? '' : 's'} por detrás del high watermark.`,
                )
              : L(`Broker ${b} gives no figures for this copy now.`, `El broker ${b} no informa datos de esta copia ahora.`),
            L('The copies: ', 'Las copias: ') + sizes + '.',
            L(`In sync: ${list(p.isr)}. Leader: ${p.leader < 0 ? 'none' : 'B' + p.leader}.`, `En el ISR: ${list(p.isr)}. Líder: ${p.leader < 0 ? 'ninguno' : 'B' + p.leader}.`),
            L(
              'The row of records is the partition as its leader serves it. Every copy in sync stores those same records, so the row does not change with the replica you pick; what changes is here.',
              'La fila de mensajes es la partición tal como la sirve su líder. Cada copia del ISR guarda esos mismos mensajes, así que la fila no cambia con la réplica que elijas; lo que cambia está acá.',
            ),
          ],
          actions: [
            n ? cmd(L('See leader, replicas and in-sync replicas:', 'Ver líder, réplicas e ISR:'), LAB + 'describe ' + n) : null,
            leader
              ? cmd(L(`Force a leader change by stopping the broker of this copy (lesson ${REFS.replication}):`, `Provocar un cambio de líder apagando el broker de esta copia (lección ${REFS.replication}):`), `docker compose stop kafka${b}`)
              : inIsr
                ? cmd(L(`Stop the broker of this copy and watch it leave the in-sync replicas (lesson ${REFS.replication}):`, `Apagar el broker de esta copia y ver cómo sale del ISR (lección ${REFS.replication}):`), `docker compose stop kafka${b}`)
                : null,
            cmd(L('Bring back the stopped brokers:', 'Volver a levantar los brokers detenidos:'), 'docker compose up -d --wait'),
          ].filter(Boolean),
        };
      }
      const o = Number(rest[2]);
      const r = p.records.find((x) => x.o === o);
      if (!r) return gone;
      const gs = groupsOf(name);
      const read = gs.filter((g) => (committed(g, name, p.p) ?? -1) > o).map((g) => g.id);
      const unread = gs.filter((g) => !read.includes(g.id)).map((g) => g.id);
      const headers = r.h.length ? r.h.map((h) => `${h[0]}=${h[1] ?? 'null'}`).join(', ') : L('none', 'ninguno');
      return {
        kind: L('RECORD', 'REGISTRO'),
        title: `${where} · offset ${o}`,
        what: L('A stored event: key, value, headers and timestamp, at a fixed position of the partition. It cannot be changed.', 'Un evento guardado: clave, valor, headers y timestamp, en una posición fija de la partición. No se modifica.'),
        why: L('To tell a fact that already happened. Reading it does not remove it: it stays for the next group and for reading it again.', 'Contar un hecho que ya pasó. Leerlo no lo borra: sigue ahí para el próximo grupo y para volver a leerlo.'),
        now: [
          read.length ? L('Already read by ', 'Ya lo leyó ') + read.join(', ') + '.' : '',
          unread.length ? L('Not yet read by ', 'Todavía no lo leyó ') + unread.join(', ') + '.' : '',
          !gs.length ? L('No group reads this topic.', 'Ningún grupo lee este tópico.') : '',
          r.v === null && /compact/.test(t.config['cleanup.policy'] || '')
            ? L(`Its value is null: it is a tombstone, which tells compaction to remove this key (lesson ${REFS.compaction}).`, `Su valor es null: es un tombstone, que le indica a la compaction que borre esta clave (lección ${REFS.compaction}).`)
            : '',
        ].filter(Boolean),
        content: `${L('key', 'clave')}         ${r.k ?? 'null'}\n${L('value', 'valor')}         ${pretty(r.v).replace(/\n/g, '\n              ')}\ntimestamp     ${fmtStamp(r.ts)}\n${L('headers     ', 'headers       ')}${headers}\n${L('size', 'tamaño')}        ${L('key', 'clave')} ${r.kb < 0 ? 'null' : r.kb + ' B'} · ${L('value', 'valor')} ${r.vb < 0 ? 'null' : r.vb + ' B'}`,
        actions: [
          n ? cmd(L('Read it with the rest of the topic:', 'Leerlo junto con el resto del tópico:'), LAB + 'read ' + n) : null,
          cmd(L(`It is not deleted one by one: it leaves through retention (lesson ${REFS.retention}) or, in a compacted topic, when a newer record with the same key arrives (lesson ${REFS.compaction}).`, `No se borra de a uno: sale por retención (lección ${REFS.retention}) o, en un tópico compactado, cuando llega otro con la misma clave (lección ${REFS.compaction}).`)),
        ].filter(Boolean),
      };
    }
    if (kind === 'ptr') {
      const [gid, name, ps] = rest;
      const g = groupById(gid);
      const t = topicByName(name);
      const p = t && t.partitions.find((x) => String(x.p) === ps);
      if (!g || !p) return gone;
      const c = committed(g, name, p.p);
      const les = lessonOf(name);
      return {
        kind: L('BOOKMARK', 'SEÑALADOR'),
        title: L(`${gid} on ${name} / P${p.p}`, `${gid} en ${name} / P${p.p}`),
        what: L(`The next offset group ${gid} will read in P${p.p}. Kafka keeps it in the internal topic __consumer_offsets.`, `El próximo offset que el grupo ${gid} va a leer en P${p.p}. Kafka lo guarda en el tópico interno __consumer_offsets.`),
        why: L(`If the consumer restarts, the group continues from here. It is a bookmark, not a receipt: it does not say whether the record was processed well (lesson ${REFS.offsets}).`, `Si el consumidor se reinicia, el grupo sigue desde acá. Es un señalador, no un recibo: no dice si el mensaje se procesó bien (lección ${REFS.offsets}).`),
        now: [L(`Bookmark ${c}, end ${p.end}, lag ${p.end - c}.`, `Señalador ${c}, fin ${p.end}, lag ${p.end - c}.`)],
        actions: les
          ? [
              cmd(L('See the group’s lag:', 'Ver el lag del grupo:'), LAB + 'lag ' + les.n + ' ' + gid),
              cmd(L('Read again from the beginning (the group must have no consumers):', 'Volver a leer desde el principio (el grupo tiene que estar sin consumidores):'), LAB + 'reset ' + les.n + ' ' + gid),
            ]
          : [],
      };
    }
    if (kind === 'group') {
      const g = groupById(rest.join(':'));
      if (!g) return gone;
      const t = currentTopic();
      const les = t ? lessonOf(t.name) : null;
      const k = upBroker();
      const members = g.members.map((m) => `${m.client}: ${m.assigned.map((a) => `${a[0]} P${a[1]}`).join(', ') || L('nothing', 'nada')}`);
      return {
        kind: L('CONSUMER GROUP', 'CONSUMER GROUP'),
        title: g.id,
        what: L('A team of consumers that shares out the partitions of the topics it reads: each partition is read by a single member at a time.', 'Un equipo de consumidores que se reparte las particiones de los tópicos que lee: cada partición la lee un solo miembro a la vez.'),
        why: L(`So that each system reads the same stream on its own, with its own bookmarks, without taking anything from another group (lesson ${REFS['consumer-groups']}).`, `Que cada sistema lea el mismo stream por su cuenta, con sus propios señaladores, sin quitarle nada a otro grupo (lección ${REFS['consumer-groups']}).`),
        now: [
          `${g.state}: ${stateText(g.state)}.`,
          g.type ? L(`Rebalance protocol: ${g.type.toLowerCase()}.`, `Protocolo de rebalanceo: ${g.type.toLowerCase()}.`) : '',
          ...members,
        ].filter(Boolean),
        actions: les
          ? [
              cmd(L(`Add a consumer in another terminal (it triggers a rebalance, lesson ${REFS.rebalances}):`, `Sumar un consumidor en otra terminal (dispara un rebalanceo, lección ${REFS.rebalances}):`), LAB + 'watch ' + les.n + ' ' + g.id),
              cmd(L('See members and assignments:', 'Ver miembros y asignaciones:'), LAB + 'describe-group ' + g.id),
              cmd(L('See the lag:', 'Ver el lag:'), LAB + 'lag ' + les.n + ' ' + g.id),
            ]
          : [cmd(L('Describe it:', 'Describirlo:'), `docker compose exec kafka${k} /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server kafka${k}:9092 --describe --group ${g.id}`)],
      };
    }
    return null;
  }

  // ------------------------------------------------------------------ rendering

  const ring = (id) => (sel === id ? ' selected' : '');

  function statusInfo() {
    const ago = status.readAt ? Math.max(0, (Date.now() - status.readAt) / 1000) : null;
    if (!status.reached) return { cls: 'down', text: L('No connection with the viewer', 'Sin conexión con el visor') };
    if (!status.ok) return { cls: 'down', text: L('The cluster does not answer', 'El clúster no responde') };
    if (paused) return { cls: 'paused', text: L('Paused', 'Pausado') };
    const s = ago === null ? '' : ago.toFixed(1).replace('.', lang === 'es' ? ',' : '.') + ' s';
    return { cls: 'live', text: L('Live · read ' + s + ' ago', 'En vivo · leído hace ' + s) };
  }

  function header() {
    const { text, cls } = statusInfo();
    return `<header class="top">
      <div class="brand">
        <img src="favicon.svg" alt="" width="20" height="20">
        <div><strong>Kafka from scratch</strong><span class="eyebrow">${L('LIVE VIEWER', 'VISOR EN VIVO')}</span></div>
      </div>
      <div class="controls">
        <span class="status ${cls}" id="status"><span class="dot"></span>${e(text)}</span>
        <button type="button" data-act="pause">${paused ? L('Resume', 'Seguir') : L('Pause', 'Pausar')}</button>
        <div class="langs" role="group" aria-label="${L('Language', 'Idioma')}">
          <button type="button" data-act="en" aria-pressed="${lang === 'en'}">EN</button>
          <button type="button" data-act="es" aria-pressed="${lang === 'es'}">ES</button>
        </div>
      </div>
    </header>`;
  }

  // The detail opens right under what was clicked: the row of brokers, the head of the topic, a
  // partition or a group. This says which of those places an object belongs to.
  const anchorOf = (id) => {
    const [kind, ...rest] = id.split(':');
    if (kind === 'broker') return 'brokers';
    if (kind === 'topic') return 'topic:' + rest.join(':');
    if (kind === 'group') return 'group:' + rest.join(':');
    if (kind === 'ptr') return `lane:${rest[1]}:${rest[2]}`;
    return `lane:${rest[0]}:${rest[1]}`;
  };
  // Is the selected object still on the page? Another topic on screen takes its partitions away.
  const anchored = (id, t) => {
    const a = anchorOf(id);
    if (a === 'brokers') return true;
    if (!t) return false;
    if (a.startsWith('topic:')) return a === 'topic:' + t.name;
    if (a.startsWith('group:')) return groupsOf(t.name).some((g) => 'group:' + g.id === a);
    return a.startsWith(`lane:${t.name}:`);
  };
  // The broker marked across the page: the selected one, or the one that holds the selected replica.
  const markedBroker = () => {
    if (!sel) return null;
    const [kind, ...rest] = sel.split(':');
    return kind === 'broker' ? Number(rest[0]) : kind === 'rep' ? Number(rest[2]) : null;
  };

  function panel(anchor) {
    if (!sel || anchorOf(sel) !== anchor) return '';
    const d = detail(sel);
    if (!d) return '';
    return `<section class="detail" id="detail" aria-label="${L('Detail', 'Detalle')}">
      <div class="detail-head">
        <div><span class="eyebrow green">${e(d.kind)}</span><h2>${e(d.title)}</h2></div>
        <button type="button" class="close" data-act="close" aria-label="${L('Close the detail', 'Cerrar el detalle')}">×</button>
      </div>
      <div class="blocks">
        <div class="block"><span class="eyebrow">${L('WHAT IT IS', 'QUÉ ES')}</span><p>${e(d.what)}</p></div>
        ${d.why ? `<div class="block"><span class="eyebrow">${L('WHAT IT IS FOR', 'PARA QUÉ SIRVE')}</span><p>${e(d.why)}</p></div>` : ''}
        ${d.now.length ? `<div class="block now"><span class="eyebrow">${L('NOW', 'AHORA')}</span>${d.now.map((x) => `<p>${e(x)}</p>`).join('')}</div>` : ''}
        ${d.content ? `<div class="block"><span class="eyebrow">${L('CONTENT', 'CONTENIDO')}</span><code>${e(d.content)}</code></div>` : ''}
        ${d.actions.length ? `<div class="block"><span class="eyebrow">${L('WHAT YOU CAN DO', 'QUÉ PODÉS HACER')}</span>${d.actions.map((a) => `<p>${e(a.text)}</p>${a.cmd ? `<code>${e(a.cmd)}</code>` : ''}`).join('')}<p class="muted small">${L('The viewer runs nothing: run these in your terminal, in the labs folder.', 'El visor no ejecuta nada: corré estos comandos en tu terminal, en la carpeta labs.')}</p></div>` : ''}
      </div>
    </section>`;
  }

  function brokers() {
    const marked = markedBroker();
    const under = panel('brokers');
    return `<section class="brokers" aria-label="Brokers">${data.brokers
      .map((b) => {
        const leads = data.topics.filter((t) => !t.internal).reduce((s, t) => s + t.partitions.filter((p) => p.leader === b.id).length, 0);
        const detailText = !status.ok
          ? L('no answer from the cluster', 'el clúster no responde')
          : b.up
          ? [data.controller === b.id ? L('active controller', 'controlador activo') : '', L(`leader of ${leads} partition${leads === 1 ? '' : 's'}`, `líder de ${leads} partici${leads === 1 ? 'ón' : 'ones'}`)].filter(Boolean).join(' · ')
          : L('not responding', 'no responde');
        return `<button type="button" class="broker${!status.ok ? ' stale' : b.up ? '' : ' down'}${marked === b.id ? ' marked' : ''}${ring('broker:' + b.id)}" data-sel="broker:${b.id}"><span class="dot"></span><span><strong>Broker ${b.id}</strong><small>${e(detailText)}</small></span></button>`;
      })
      .join('')}</section>${under ? `<div class="under-brokers">${under}</div>` : ''}`;
  }

  // The separate broker of the security lesson, while it is running: who may do what, and how many
  // records its topics keep.
  function secure() {
    const s = data.secure;
    if (!s) return '';
    const what = { READ: ['read', 'leer'], WRITE: ['write', 'escribir'], DESCRIBE: ['describe', 'describir'], CREATE: ['create', 'crear'], DELETE: ['delete', 'borrar'], ALTER: ['alter', 'modificar'], ALL: ['everything', 'todo'] };
    const where = { TOPIC: ['topic', 'tópico'], GROUP: ['group', 'grupo'], CLUSTER: ['cluster', 'clúster'], TRANSACTIONAL_ID: ['transactional.id', 'transactional.id'] };
    const rows = s.acls
      .map(([who, op, type, name, may]) => {
        const can = what[op] ? `${L(...what[op])} (${op})` : op;
        const res = where[type] ? L(...where[type]) : type.toLowerCase();
        return `<tr${may === 'DENY' ? ' class="deny"' : ''}><td><strong>${e(who.replace(/^User:/, ''))}</strong></td><td>${may === 'DENY' ? L('may not ', 'no puede ') : L('may ', 'puede ')}${e(can)}</td><td>${e(res)} <span class="mono">${e(name)}</span></td></tr>`;
      })
      .join('');
    const topics = s.topics.map(([name, n]) => `<p class="kept"><span class="mono">${e(name)}</span> ${e(L(`keeps ${n} record${n === 1 ? '' : 's'}`, `guarda ${n} mensaje${n === 1 ? '' : 's'}`))}</p>`).join('');
    return `<section class="secure" aria-label="${L('The secure broker', 'El broker secure')}">
      <div class="secure-head">
        <span class="eyebrow">${L('ANOTHER BROKER · LESSON ', 'OTRO BROKER · LECCIÓN ')}${REFS.security}</span>
        <h2>secure</h2>
        <p>${L('It is not part of the cluster above. It asks for a user and a password, and checks what each user may do.', 'No es parte del clúster de arriba. Pide usuario y contraseña, y revisa qué puede hacer cada usuario.')}</p>
        ${topics}
      </div>
      <div class="secure-acls">
        <span class="eyebrow">${L('PERMISSIONS (ACL)', 'PERMISOS (ACL)')}</span>
        ${rows ? `<table><thead><tr><th>${L('Who', 'Quién')}</th><th>${L('May do', 'Qué puede hacer')}</th><th>${L('On what', 'Sobre qué')}</th></tr></thead><tbody>${rows}</tbody></table><p class="muted small">${L('What is not on this list is rejected. A rejected record is not stored: it changes nothing here.', 'Lo que no está en esta lista se rechaza. Un mensaje rechazado no se guarda: acá no cambia nada.')}</p>` : `<p class="muted">${L('None yet: only the administrator may do something. acl setup creates them.', 'Todavía ninguno: solo el administrador puede hacer algo. acl setup los crea.')}</p>`}
      </div>
    </section>`;
  }

  function topicButton(t, current, les, sub) {
    const on = current && current.name === t.name;
    const stored = t.partitions.reduce((s, p) => s + Math.max(0, p.end - p.start), 0);
    const meta = `${t.partitions.length} ${L(t.partitions.length === 1 ? 'partition' : 'partitions', t.partitions.length === 1 ? 'partición' : 'particiones')} · ${offsets(stored)}`;
    const pin = pinned === t.name ? `<span class="pin">${L('pinned', 'fijado')}</span>` : '';
    const label = les
      ? `<strong>${les.id} · ${e(les.title)}</strong><small>${pin}<span class="mono">${e(t.name)}</span> · ${e(meta)}</small>`
      : `<strong class="mono">${e(t.name)}</strong><small>${pin}${e(meta)}</small>`;
    return `<button type="button" class="topic${les ? ' lesson' : ''}${sub ? ' sub' : ''}${on ? ' current' : ''}" data-topic="${e(t.name)}"${on ? ' aria-current="true"' : ''}>${label}</button>`;
  }

  // The list names each lesson first, in the order of the course, with its topics under it: the
  // reader looks for the lesson they are in, as in the sidebar of the course.
  function nav(current) {
    const lessons = lessonGroups()
      .map((g) => {
        const head = g.main
          ? topicButton(g.main, current, g.les, false)
          : `<div class="topic lesson"><strong>${g.les.id} · ${e(g.les.title)}</strong><small>${e(L(`lab${g.les.n} is not in the cluster`, `lab${g.les.n} no está en el clúster`))}</small></div>`;
        return `<div class="lesson-group">${head}${g.extra.map((t) => topicButton(t, current, null, true)).join('')}</div>`;
      })
      .join('');
    const ot = otherTopics();
    return `<nav class="topics" aria-label="${L('Topics', 'Tópicos')}">
      <span class="eyebrow">${L('LESSONS AND THEIR TOPICS', 'LECCIONES Y SUS TÓPICOS')}</span>
      <button type="button" class="follow${pinned ? '' : ' on'}" data-act="follow" aria-pressed="${!pinned}">${pinned ? L('Follow the activity', 'Seguir la actividad') : L('Following the activity', 'Siguiendo la actividad')}</button>
      <p class="follow-note">${e(pinned ? L(`Staying on ${pinned}, whatever changes. Click the button to follow the activity.`, `Fijo en ${pinned}, cambie lo que cambie. Hacé clic en el botón para seguir la actividad.`) : L('Shows the topic that changed last. Click a lesson to stay on it.', 'Muestra el tópico que cambió último. Hacé clic en una lección para quedarte en ella.'))}</p>
      ${lessons || `<p class="muted">${L('No lesson topic yet.', 'Todavía no hay tópicos de lección.')}</p>`}
      ${ot.length ? `<span class="eyebrow sub">${L('OTHER TOPICS', 'OTROS TÓPICOS')}</span>${ot.map((t) => topicButton(t, current, null, false)).join('')}` : ''}
      <label class="check"><input type="checkbox" data-act="internal"${internal ? ' checked' : ''}> ${L('Show internal topics', 'Mostrar tópicos internos')}</label>
    </nav>`;
  }

  function lane(t, p) {
    const gs = groupsOf(t.name);
    const recs = p.records;
    const slots = [];
    recs.forEach((r) => slots.push({ r }));
    slots.push({ next: true });
    const markersAt = slots.map(() => []);
    for (const g of gs) {
      const c = committed(g, t.name, p.p);
      if (c === null) continue;
      let i = recs.findIndex((r) => r.o >= c);
      if (i < 0) i = recs.length;
      const behind = recs.length && c < recs[0].o;
      markersAt[i].push({ g, c, behind });
    }
    const marked = markedBroker();
    const replicas = p.replicas
      .map((b) => {
        const cls = p.leader === b ? 'leader' : p.isr.includes(b) ? 'follower' : 'out';
        const label = p.leader === b ? L('Leader on', 'Líder en') : p.isr.includes(b) ? L('In-sync follower on', 'Follower del ISR en') : L('Out-of-sync replica on', 'Réplica fuera del ISR en');
        return `<button type="button" class="rep ${cls}${marked === b ? ' marked' : ''}${ring(`rep:${t.name}:${p.p}:${b}`)}" data-sel="rep:${e(t.name)}:${p.p}:${b}" aria-label="${e(label)} B${b}">B${b}</button>`;
      })
      .join('');
    const cells = slots
      .map((s, i) => {
        let body;
        if (s.r) {
          const id = recId(t.name, p.p, s.r.o);
          const fresh = isNew(id);
          body = `<button type="button" class="rec${fresh ? ' fresh' : ''}${ring(id)}" data-sel="${e(id)}" data-rec="${e(id)}" aria-label="${e(L('Record at offset ', 'Registro en offset ') + s.r.o + ', ' + L('key ', 'clave ') + (s.r.k ?? 'null'))}"><span class="off">${s.r.o}${fresh ? L(' · new', ' · nuevo') : ''}</span><strong>${e(s.r.k ?? L('no key', 'sin clave'))}</strong><span class="val">${e(s.r.v ?? 'null')}</span></button>`;
        } else {
          body = `<button type="button" class="next${ring(`end:${t.name}:${p.p}`)}" data-sel="end:${e(t.name)}:${p.p}" aria-label="${e(L('End of the log, offset ', 'Fin del log, offset ') + p.end)}"><span class="off">${p.end}</span><span>${L('next', 'próximo')}</span></button>`;
        }
        const marks = markersAt[i]
          .map((m) => `<button type="button" class="ptr ${colorOf(m.g.id)}${ring(`ptr:${m.g.id}:${t.name}:${p.p}`)}" data-sel="ptr:${e(m.g.id)}:${e(t.name)}:${p.p}" aria-label="${e(L('Bookmark of ', 'Señalador de ') + m.g.id)}"><svg width="10" height="8" viewBox="0 0 10 8" aria-hidden="true"><path d="M5 0L10 8H0Z"></path></svg>${e(m.g.id)}${m.behind ? ' · ' + m.c : ''}</button>`)
          .join('');
        return `<div class="slot">${body}<div class="marks">${marks}</div></div>`;
      })
      .join('');
    const from = Math.max(p.start, p.end - data.window);
    const gaps = recs.some((r, i) => r.o !== (i === 0 ? from : recs[i - 1].o + 1));
    const ends = [
      `${L('start', 'inicio')} ${p.start} · ${L('end', 'fin')} ${p.end}`,
      from > p.start ? L(`offsets ${p.start} to ${from - 1} not shown`, `offsets ${p.start} a ${from - 1} sin mostrar`) : '',
      gaps ? L('offsets without a record: removed by compaction or taken by transaction markers', 'offsets sin mensaje: los quitó la compaction o son marcas de transacción') : '',
    ].filter(Boolean).join(' · ');
    return `<div class="lane${p.leader < 0 ? ' noleader' : ''}">
      <div class="lane-head">
        <button type="button" class="pname${ring(`part:${t.name}:${p.p}`)}" data-sel="part:${e(t.name)}:${p.p}" aria-label="${L('Partition', 'Partición')} P${p.p}">P${p.p}</button>
        <div class="reps">${replicas}</div>
        <small>${e(ends)}</small>
      </div>
      ${t.internal ? '' : `<div class="track" data-track="${e(t.name)}:${p.p}">${cells}</div>`}
    </div>${panel(`lane:${t.name}:${p.p}`)}`;
  }

  // The content of a record under the pointer or the keyboard focus, drawn without redrawing the page.
  function tipHtml(id) {
    const [, name, ps, os] = id.split(':');
    const t = topicByName(name);
    const p = t && t.partitions.find((x) => String(x.p) === ps);
    const r = p && p.records.find((x) => String(x.o) === os);
    if (!r) return '';
    return `<div class="tip" role="tooltip" id="tip"><span class="eyebrow">${e(name)} · P${p.p} · OFFSET ${r.o}</span><span><span class="muted">${L('key', 'clave')}</span> <strong class="mono">${e(r.k ?? 'null')}</strong></span><span class="muted">${L('value', 'valor')}</span><code>${e(pretty(r.v))}</code><span class="muted">timestamp ${e(fmtStamp(r.ts))} · ${r.h.length ? r.h.map((h) => `${h[0]}=${h[1] ?? 'null'}`).map(e).join(', ') : L('no headers', 'sin headers')}</span></div>`;
  }

  function showTip() {
    for (const old of app.querySelectorAll('.tip')) old.remove();
    for (const b of app.querySelectorAll('[aria-describedby="tip"]')) b.removeAttribute('aria-describedby');
    if (!hover) return;
    const b = app.querySelector(`[data-rec="${CSS.escape(hover)}"]`);
    if (!b) return;
    app.insertAdjacentHTML('beforeend', tipHtml(hover));
    b.setAttribute('aria-describedby', 'tip');
    placeTip();
  }

  // The tip floats over the page and not inside the row of its record: the row scrolls sideways
  // and would cut it. It follows its record when something scrolls, and hides if the record leaves
  // the visible part of the row.
  function placeTip() {
    const tip = $('#tip');
    const b = hover ? app.querySelector(`[data-rec="${CSS.escape(hover)}"]`) : null;
    if (!tip || !b) return;
    const r = b.getBoundingClientRect();
    const row = b.closest('[data-track]').getBoundingClientRect();
    tip.hidden = r.right < row.left + 8 || r.left > row.right - 8;
    if (tip.hidden) return;
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    const below = r.bottom + 6;
    tip.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
    tip.style.top = (below + h > innerHeight - 8 && r.top - h - 6 >= 8 ? r.top - h - 6 : below) + 'px';
  }

  function banners(t) {
    const out = [];
    if (!status.ok) {
      return `<div class="banner" role="status"><p>${e(L('The cluster does not answer.', 'El clúster no responde.'))}</p><p>${e(L(`What you see is the last reading in which it answered${lastGood ? ', at ' + fmtTime(lastGood) : ''}. Start it again from the labs folder with docker compose up -d --wait.`, `Lo que ves es la última lectura en la que respondió${lastGood ? ', a las ' + fmtTime(lastGood) : ''}. Levantalo desde la carpeta labs con docker compose up -d --wait.`))}</p></div>`;
    }
    const down = data.brokers.filter((b) => !b.up);
    const under = data.topics.flatMap((x) => x.partitions.filter((p) => p.isr.length < p.replicas.length));
    if (down.length) {
      out.push(L(`Broker ${down.map((b) => b.id).join(', ')} is not responding.`, `${down.length === 1 ? 'El broker' : 'Los brokers'} ${down.map((b) => b.id).join(', ')} no ${down.length === 1 ? 'responde' : 'responden'}.`));
    }
    if (under.length) {
      out.push(L(`${under.length} partition${under.length === 1 ? ' has' : 's have'} fewer in-sync replicas than assigned.`, `${under.length} partici${under.length === 1 ? 'ón tiene' : 'ones tienen'} menos réplicas en el ISR que las asignadas.`));
    }
    if (t) {
      const minIsr = Number(t.config['min.insync.replicas'] || 1);
      for (const p of t.partitions) {
        if (p.leader < 0) out.push(L(`${t.name} P${p.p} has no leader: it can be neither read nor written.`, `${t.name} P${p.p} no tiene líder: no se puede leer ni escribir.`));
        else if (p.isr.length < minIsr) out.push(L(`${t.name} P${p.p} has ${p.isr.length} in-sync replica${p.isr.length === 1 ? '' : 's'}; with min.insync.replicas ${minIsr} it rejects writes with acks=all.`, `${t.name} P${p.p} tiene ${p.isr.length} réplica${p.isr.length === 1 ? '' : 's'} en el ISR; con min.insync.replicas ${minIsr} rechaza escrituras con acks=all.`));
        else if (p.isr.length < p.replicas.length) out.push(L(`${t.name} P${p.p}: ${p.isr.length} of ${p.replicas.length} replicas in sync; with min.insync.replicas ${minIsr} it still accepts writes with acks=all.`, `${t.name} P${p.p}: ${p.isr.length} de ${p.replicas.length} réplicas en el ISR; con min.insync.replicas ${minIsr} todavía acepta escrituras con acks=all.`));
      }
    }
    return out.length ? `<div class="banner" role="status">${out.map((x) => `<p>${e(x)}</p>`).join('')}</div>` : '';
  }

  function main(t) {
    if (!t) {
      // A topic asked for in the address that is not in the cluster yet: say so and wait for it,
      // instead of showing another lesson in its place.
      if (pinned && !topicByName(pinned)) {
        const les = ownerOf(pinned);
        return `<main class="main"><div class="empty">${les ? `<span class="eyebrow green">${e(L('LESSON ', 'LECCIÓN ') + les.id + ' · ' + les.title.toUpperCase())}</span>` : ''}<h1>${e(pinned)}${L(' is not in the cluster yet', ' todavía no está en el clúster')}</h1><p>${les ? L('Run the first step of the lab of that lesson and it appears here by itself:', 'Corré el primer paso del laboratorio de esa lección y aparece acá solo:') : L('It appears here by itself when it is created.', 'Aparece acá solo cuando se crea.')}</p>${les ? `<code>${LAB}prepare ${les.n}</code>` : ''}</div>${feed()}</main>`;
      }
      return `<main class="main"><div class="empty"><h1>${L('No topics yet', 'Todavía no hay tópicos')}</h1><p>${L('Prepare the first lesson topic and it will appear here:', 'Prepará el primer tópico de lección y aparece acá:')}</p><code>${LAB}prepare 1</code></div>${feed()}</main>`;
    }
    const les = ownerOf(t.name);
    const stored = t.partitions.reduce((s, p) => s + Math.max(0, p.end - p.start), 0);
    const rf = t.partitions.length ? t.partitions[0].replicas.length : 0;
    const meta = [
      `${t.partitions.length} ${L(t.partitions.length === 1 ? 'partition' : 'partitions', t.partitions.length === 1 ? 'partición' : 'particiones')}`,
      L(`${rf} replicas each`, `${rf} réplicas cada una`),
      t.config['min.insync.replicas'] ? 'min.insync.replicas ' + t.config['min.insync.replicas'] : '',
      t.config['cleanup.policy'] && t.config['cleanup.policy'] !== 'delete' ? 'cleanup.policy ' + t.config['cleanup.policy'] : '',
      L(`${offsets(stored)} between start and end`, `${offsets(stored)} entre inicio y fin`),
    ].filter(Boolean).join(' · ');
    return `<main class="main">
      ${banners(t)}
      <div class="topic-head">
        <div>
          <span class="eyebrow green">${les ? e(L('LESSON ', 'LECCIÓN ') + les.id + ' · ' + les.title.toUpperCase()) : t.internal ? L('INTERNAL TOPIC', 'TÓPICO INTERNO') : L('TOPIC', 'TÓPICO')}</span>
          <h1><button type="button" class="tname${ring('topic:' + t.name)}" data-sel="topic:${e(t.name)}">${e(t.name)}</button></h1>
          <span class="meta">${e(meta)}</span>
        </div>
        <div class="legend">
          <span><span class="rep leader">B</span>${L('leader', 'líder')}</span>
          <span><span class="rep follower">B</span>${L('in sync (ISR)', 'en el ISR')}</span>
          <span><span class="rep out">B</span>${L('out of sync', 'fuera del ISR')}</span>
          <span><span class="rec-mini fresh">0</span>${L('just arrived', 'recién llegado')}</span>
        </div>
      </div>
      <p class="hint">${L(`Hover a record to see its content. Click any object and, right under it, you see what it is, what it is for and what you can do with it. Each partition shows its last ${data.window} records: scroll its row sideways for the older ones.`, `Pasá el mouse por un mensaje para ver su contenido. Hacé clic en cualquier objeto y, ahí abajo, ves qué es, para qué sirve y qué podés hacer con él. Cada partición muestra sus últimos ${data.window} mensajes: desplazá su fila hacia el costado para ver los anteriores.`)}</p>
      ${panel('topic:' + t.name)}
      ${t.partitions.map((p) => lane(t, p)).join('')}
      ${feed()}
    </main>`;
  }

  function feed() {
    const evs = data.events.slice(0, 14);
    return `<section class="feed" aria-label="${L('What just happened', 'Lo que acaba de pasar')}">
      <span class="eyebrow">${L('WHAT JUST HAPPENED', 'LO QUE ACABA DE PASAR')}</span>
      ${evs.map((ev) => `<div class="ev"><span class="mono muted">${e(fmtTime(ev.t))}</span><span>${e(eventText(ev))}</span></div>`).join('') || `<p class="muted">${L('Nothing yet.', 'Nada todavía.')}</p>`}
    </section>`;
  }

  function aside(t) {
    const gs = t ? groupsOf(t.name) : [];
    const groups = gs
      .map((g) => {
        const rows = t.partitions
          .map((p) => {
            const c = committed(g, t.name, p.p);
            return `<span>P${p.p}</span><span>${c ?? '·'}</span><span>${p.end}</span><span class="b">${c === null ? '·' : Math.max(0, p.end - c)}</span>`;
          })
          .join('');
        const total = t.partitions.reduce((s, p) => {
          const c = committed(g, t.name, p.p);
          return c === null ? s : s + Math.max(0, p.end - c);
        }, 0);
        const mine = g.members
          .map((m) => {
            const parts = m.assigned.filter((a) => a[0] === t.name).map((a) => 'P' + a[1]);
            return parts.length ? `${m.client}: ${parts.join(', ')}` : '';
          })
          .filter(Boolean);
        const membersText = g.members.length
          ? L(`${g.members.length} consumer${g.members.length === 1 ? '' : 's'}`, `${g.members.length} consumidor${g.members.length === 1 ? '' : 'es'}`) + (mine.length ? ': ' + mine.join(' · ') : '')
          : L('No consumers: its bookmarks stay saved', 'Sin consumidores: sus señaladores siguen guardados');
        return `<div class="group${ring('group:' + g.id)}">
          <div class="group-head"><button type="button" class="gname" data-sel="group:${e(g.id)}"><span class="sw ${colorOf(g.id)}"></span>${e(g.id)}</button><span class="pill">${e(g.state)}</span></div>
          <small>${e(membersText)}</small>
          <div class="gtable" role="table" aria-label="${L('Group offsets', 'Offsets del grupo')}"><span class="h">${L('Partition', 'Partición')}</span><span class="h">${L('Bookmark', 'Señalador')}</span><span class="h">${L('End', 'Fin del log')}</span><span class="h">Lag</span>${rows}</div>
          <strong class="small">${L('Total lag: ', 'Lag total: ')}${total}</strong>
        </div>${panel('group:' + g.id)}`;
      })
      .join('');
    return `<aside class="side" aria-label="${L('Groups', 'Grupos')}">
      <span class="eyebrow">${t ? L('GROUPS READING ', 'GRUPOS QUE LEEN ') + e(t.name) : L('GROUPS', 'GRUPOS')}</span>
      ${groups || `<div class="hintbox">${t ? L('No group reads this topic.', 'Ningún grupo lee este tópico.') : ''}</div>`}
      <p class="muted small">${L('Lag says how much a group still has to read, not whether what it read was processed well.', 'El lag dice cuánto le falta leer a cada grupo, no si lo que leyó se procesó bien.')}</p>
    </aside>`;
  }

  function footer() {
    return `<footer class="foot">${L(
      'The viewer reads the cluster every half second with the Admin API and a consumer without a group. It creates no topics or groups and saves no offsets: what you see in the terminal does not change because it is open. It shows the three-broker course cluster and, while it is running, the permissions of the separate broker of the security lesson.',
      'El visor lee el clúster cada medio segundo con la Admin API y un consumidor sin grupo. No crea tópicos ni grupos ni guarda offsets: lo que ves en la terminal no cambia por tenerlo abierto. Muestra el clúster de tres brokers del curso y, mientras está levantado, los permisos del broker aparte de la lección de seguridad.',
    )}</footer>`;
  }

  let rendering = false;
  let queued = false;

  function render() {
    if (rendering) {
      queued = true;
      return;
    }
    rendering = true;
    try {
      draw();
    } finally {
      rendering = false;
    }
    if (queued) {
      queued = false;
      requestAnimationFrame(render);
    }
  }

  // Each row of records scrolls sideways. Before a redraw, note where the reader left each one: at
  // its end, where the new records arrive, or on a given record.
  function keepScrolls() {
    for (const row of app.querySelectorAll('[data-track]')) {
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 2) {
        scrolls.delete(row.dataset.track);
        continue;
      }
      const first = [...row.children].find((s) => s.offsetLeft + s.offsetWidth > row.scrollLeft);
      const rec = first ? first.querySelector('[data-rec]') : null;
      scrolls.set(row.dataset.track, { rec: rec ? rec.dataset.rec : '', dx: first ? first.offsetLeft - row.scrollLeft : 0 });
    }
  }

  function restoreScrolls() {
    const rows = [...app.querySelectorAll('[data-track]')];
    for (const key of [...scrolls.keys()]) if (!rows.some((r) => r.dataset.track === key)) scrolls.delete(key);
    for (const row of rows) {
      const at = scrolls.get(row.dataset.track);
      const cell = at && at.rec ? row.querySelector(`[data-rec="${CSS.escape(at.rec)}"]`) : null;
      row.scrollLeft = cell ? cell.parentElement.offsetLeft - at.dx : at ? 0 : row.scrollWidth;
    }
  }

  // The address names the pinned topic, so that a reload opens the same one, and follows the
  // language when it came in the address, as it does in the link of a lesson.
  function address() {
    try {
      const q = new URLSearchParams(location.search);
      if (pinned) q.set('topic', pinned);
      else q.delete('topic');
      if (q.has('lang')) q.set('lang', lang);
      const s = q.toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
    } catch {}
  }

  function draw() {
    document.documentElement.lang = lang;
    document.title = L('Live viewer · Kafka from scratch', 'Visor en vivo · Kafka from scratch');
    if (!data || !data.brokers || !data.brokers.length) {
      app.innerHTML = header() + `<div class="wait"><h1>${L('Waiting for the cluster', 'Esperando el clúster')}</h1><p>${L('Start it from the labs folder and this page fills in by itself:', 'Levantalo desde la carpeta labs y esta página se completa sola:')}</p><code>docker compose up -d --wait</code></div>` + footer();
      return;
    }
    const focused = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.sel || document.activeElement.dataset.topic || document.activeElement.dataset.act : null;
    const t = pinned && !topicByName(pinned) ? null : currentTopic();
    if (sel && !anchored(sel, t)) sel = null;
    keepScrolls();
    app.innerHTML = header() + brokers() + secure() + `<div class="body">${nav(t)}${main(t)}${aside(t)}</div>` + footer();
    restoreScrolls();
    if (focused) {
      const again = app.querySelector(`[data-sel="${CSS.escape(focused)}"], [data-topic="${CSS.escape(focused)}"], [data-act="${CSS.escape(focused)}"]`);
      if (again) again.focus({ preventScroll: true });
    }
    showTip();
  }

  function renderStatus() {
    const s = $('#status');
    if (!s) return render();
    const { text, cls } = statusInfo();
    s.className = 'status ' + cls;
    s.lastChild.textContent = text;
  }

  // ------------------------------------------------------------------ input

  app.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-sel], [data-topic], [data-act]');
    if (!el) return;
    if (el.dataset.act) {
      const a = el.dataset.act;
      if (a === 'pause') paused = !paused;
      else if (a === 'en' || a === 'es') {
        lang = a;
        store.set('visor-lang', a);
      } else if (a === 'follow') pinned = null;
      else if (a === 'internal') internal = el.checked;
      else if (a === 'close') sel = null;
      address();
      render();
      return;
    }
    if (el.dataset.topic) {
      // Go to that topic and stay on it. The button of the list and the one that follows the
      // activity each lead to a state: clicking again changes nothing, and the page shows which
      // state it is in (the filled button, or the mark of the pinned topic).
      pinned = el.dataset.topic;
      address();
      render();
      return;
    }
    sel = el.dataset.sel;
    render();
    // The detail opened under what was clicked: bring it into view if it fell outside the window.
    const d = $('#detail');
    if (d) d.scrollIntoView({ block: 'nearest' });
  });
  const enter = (ev) => {
    if (rendering) return;
    const el = ev.target.closest('[data-rec]');
    if (el && hover !== el.dataset.rec) {
      hover = el.dataset.rec;
      showTip();
    }
  };
  const leave = (ev) => {
    if (rendering) return;
    const to = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest('[data-rec], .tip') : null;
    if (hover && !to) {
      hover = null;
      showTip();
    }
  };
  app.addEventListener('mouseover', enter);
  app.addEventListener('focusin', enter);
  app.addEventListener('mouseout', leave);
  app.addEventListener('focusout', leave);
  document.addEventListener('scroll', () => hover && placeTip(), true);
  window.addEventListener('resize', () => hover && placeTip());
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && (sel || hover)) {
      sel = null;
      hover = null;
      render();
    }
  });

  // ------------------------------------------------------------------ polling

  async function tick() {
    let changed = false;
    try {
      const r = await fetch('/api/state?v=' + version, { cache: 'no-store' });
      const j = await r.json();
      status = { ok: j.ok, error: j.error, readAt: j.readAt, reached: true };
      if (j.ok) lastGood = j.readAt;
      if (!j.same && j.brokers) {
        data = j;
        version = j.version;
        markNew();
        changed = true;
      }
    } catch {
      status = { ...status, reached: false };
    }
    if (!paused && (changed || anyNew() || !data)) render();
    else renderStatus();
    setTimeout(tick, POLL_MS);
  }

  render();
  tick();
})();

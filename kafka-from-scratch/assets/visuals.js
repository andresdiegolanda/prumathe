/* SVG models are illustrative, deterministic and entirely local.
   Colors come from one palette per skin (light, dark, reading, projector); render() picks the
   palette from its theme argument, or from html[data-theme] when it runs in a browser. */
window.KafkaVisuals = (() => {
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  let language = 'en',
    details = {};
  const t = (en, es) => (language === 'es' ? es : en);
  const PALETTES = {
    light: {
      ink: '#193c3a',
      green: '#247b61',
      mint: '#d4f0df',
      orange: '#dc7841',
      amber: '#f7dba7',
      purple: '#7364b0',
      blue: '#4d82ae',
      red: '#b9524d',
      line: '#b8cbc3',
      muted: '#667b73',
      white: '#fffef8',
      panel: '#edf2eb',
      panelAlt: '#e9ece5',
      glass: '#e5efe6',
      ghost: '#ecddd8',
      fail: '#f3d4cd',
    },
    dark: {
      ink: '#e4ede7',
      green: '#5ec79c',
      mint: '#1f4a3b',
      orange: '#f09a66',
      amber: '#6e5a26',
      purple: '#a79ae0',
      blue: '#7fb0da',
      red: '#e07f78',
      line: '#3b5a50',
      muted: '#9bb0a6',
      white: '#172b27',
      panel: '#1b332e',
      panelAlt: '#203b35',
      glass: '#182f2a',
      ghost: '#45302c',
      fail: '#552c29',
    },
    reading: {
      ink: '#1a2825',
      green: '#247b61',
      mint: '#d4f0df',
      orange: '#d06f38',
      amber: '#f7dba7',
      purple: '#6a5ba8',
      blue: '#45779f',
      red: '#b04a45',
      line: '#aebfb6',
      muted: '#4f655b',
      white: '#fffdf7',
      panel: '#edf1ea',
      panelAlt: '#e8ebe3',
      glass: '#e6eee6',
      ghost: '#ecddd8',
      fail: '#f3d4cd',
    },
    projector: {
      ink: '#0a1d1a',
      green: '#176a4d',
      mint: '#cfe8d6',
      orange: '#c5601f',
      amber: '#f3d08a',
      purple: '#5a4a9c',
      blue: '#356a95',
      red: '#a8403b',
      line: '#8fa89d',
      muted: '#2d443d',
      white: '#ffffff',
      panel: '#e6ece5',
      panelAlt: '#e1e6de',
      glass: '#e3ece3',
      ghost: '#efd6cf',
      fail: '#f2c9bf',
    },
  };
  let C = PALETTES.light;
  function palette(theme) {
    return PALETTES[theme] || PALETTES.light;
  }
  function currentTheme() {
    return typeof document !== 'undefined' ? document.documentElement.dataset.theme : undefined;
  }
  function txt(x, y, s, size = 14, color = C.ink, anchor = 'start', extra = '') {
    return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
  }
  function box(x, y, w, h, label, sub = '', color = C.green, id = '', info = '') {
    if (id) details[id] = info || label;
    return `<g ${id ? `class="selectable" tabindex="0" role="button" aria-label="${esc(label)}" data-node="${id}"` : ''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${C.white}" stroke="${color}" stroke-width="1.5"/>${txt(x + w / 2, y + h / 2 + (sub ? -4 : 5), label, 16, color, 'middle', 'font-weight="650"')}${sub ? txt(x + w / 2, y + h / 2 + 19, sub, 11, C.muted, 'middle') : ''}</g>`;
  }
  function arrow(x, y, x2, y2, color = C.green, dash = false) {
    return `<path d="M${x} ${y} C${(x + x2) / 2} ${y},${(x + x2) / 2} ${y2},${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2" ${dash ? 'stroke-dasharray="5 5"' : ''} marker-end="url(#arrow-${color.slice(1)})"/>`;
  }
  function pill(x, y, w, label, color = C.mint) {
    return `<rect x="${x}" y="${y}" width="${w}" height="29" rx="14" fill="${color}"/>${txt(x + w / 2, y + 19, label, 12, C.ink, 'middle')}`;
  }
  function lane(y, name, records, opts = {}) {
    let s =
      txt(35, y + 30, name, 13, C.muted) +
      `<rect x="120" y="${y}" width="600" height="62" rx="9" fill="${C.panel}" stroke="${C.line}"/>`;
    records.forEach((r, i) => {
      const x = 134 + i * 69;
      const v = typeof r === 'object' ? r : { label: r, offset: i };
      const color = v.deleted ? C.ghost : v.color || C.mint;
      s += `<g class="selectable record-token ${v.deleted ? 'ghost' : ''}" tabindex="0" role="button" data-node="record-${y}-${i}" aria-label="${esc(v.label)}"><rect x="${x}" y="${y + 9}" width="59" height="43" rx="6" fill="${color}" stroke="${v.deleted ? C.red : C.line}"/>${txt(x + 29, y + 28, v.label, 12, C.ink, 'middle')}${txt(x + 29, y + 43, v.offset === undefined ? i : v.offset, 10, C.muted, 'middle')}</g>`;
      details[`record-${y}-${i}`] = t(
        'Record at this partition offset. Its key and business identity can repeat.',
        'Mensaje en este offset de partición. Su clave e identidad de negocio pueden repetirse.',
      );
    });
    return s;
  }
  function heading(a, b) {
    return (
      txt(35, 38, a, 12, C.green, 'start', 'letter-spacing="2" font-weight="700"') +
      txt(35, 66, b, 19, C.ink)
    );
  }
  function metric(x, y, n, label, color = C.green) {
    return (
      txt(x, y, n, 36, color, 'middle', 'font-weight="650"') +
      txt(x, y + 24, label, 12, C.muted, 'middle')
    );
  }
  function murmur2(str) {
    let b = new TextEncoder().encode(str),
      len = b.length,
      h = (0x9747b28c ^ len) | 0,
      m = 0x5bd1e995;
    let i = 0;
    for (; i + 4 <= len; i += 4) {
      let k = b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24);
      k = Math.imul(k, m);
      k ^= k >>> 24;
      k = Math.imul(k, m);
      h = Math.imul(h, m) ^ k;
    }
    let r = len - i;
    if (r === 3) h ^= b[i + 2] << 16;
    if (r >= 2) h ^= b[i + 1] << 8;
    if (r >= 1) {
      h ^= b[i];
      h = Math.imul(h, m);
    }
    h ^= h >>> 13;
    h = Math.imul(h, m);
    h ^= h >>> 15;
    return (h & 0x7fffffff) >>> 0;
  }
  function render(type, step, state, lang, theme) {
    language = lang;
    C = palette(theme || currentTheme());
    details = {};
    let s = '',
      controls = [];
    const n = state.n || 3,
      count = state.count || 4,
      pos = state.pos || 0,
      commit = state.commit || 0,
      toggle = !!state.toggle;
    const button = (action, en, es) => controls.push({ kind: 'button', action, label: t(en, es) });
    const range = (key, en, es, min, max, value) =>
      controls.push({ kind: 'range', key, label: t(en, es), min, max, value });
    const stages = [C.green, C.blue, C.purple];
    if (type === 'method') {
      const phase = Math.max(0, Math.min(3, Number(state.phase) || 0));
      s = heading(
        t('THE COURSE ANATOMY', 'LA ANATOMÍA DEL CURSO'),
        t('Understand here. Test in your terminal.', 'Entendé acá. Probá en tu terminal.'),
      );
      s += box(
        35, 100, 330, 105, t('Browser', 'Navegador'),
        t('Model + 3 scenes: simulation', 'Modelo + 3 escenas: simulación'),
        C.green, 'browser',
        t('Select and change the model to build intuition. No browser diagram contacts Kafka.',
          'Seleccioná y cambiá el modelo para construir intuición. Ningún diagrama contacta Kafka.'),
      );
      s += box(
        395, 100, 330, 105, 'Docker',
        t('Real Kafka: 3 brokers', 'Kafka real: 3 brokers'),
        C.orange, 'docker',
        t('Run commands from the extracted labs folder. Java and Maven run inside containers.',
          'Ejecutá los comandos desde labs descomprimido. Java y Maven corren en contenedores.'),
      );
      s += txt(380, 234,
        t('A diagram is not a broker connection.', 'Un diagrama no es una conexión al broker.'),
        13, C.muted, 'middle');
      const cycle = [
        [t('Intuition', 'Intuición'), t('Manipulate', 'Manipulá'), C.green,
          t('Predict a change, then manipulate the model.', 'Predecí un cambio y manipulá el modelo.')],
        [t('Rule', 'Regla'), t('Name the limit', 'Nombrá el límite'), C.blue,
          t('Explain the guarantee and its boundary.', 'Explicá la garantía y su límite.')],
        [t('Experiment', 'Experimento'), t('Run the lab', 'Ejecutá el lab'), C.orange,
          t('Use your terminal and compare the actual output with your prediction.',
            'Usá tu terminal y compará la salida real con tu predicción.')],
        [t('Checkpoint', 'Control'), t('3 questions', '3 preguntas'), C.purple,
          t('Explain three answers. Progress lives in this browser; you declare the lab done.',
            'Explicá tres respuestas. El avance vive en este navegador; vos declarás el lab hecho.')],
      ];
      cycle.forEach(([label, sub, color, detail], i) => {
        const x = 35 + i * 180;
        s += box(x, 265, 150, 66, label, sub, color, 'cycle' + i, detail);
        if (i < 3) s += arrow(x + 153, 298, x + 176, 298, C.line);
        if (step === 1 && phase === i)
          s += '<circle cx="' + (x + 75) + '" cy="347" r="5" fill="' + color + '"/>';
      });
      if (step === 0) {
        s += pill(120, 382, 520,
          t('The diagram teaches; the experiment tests.', 'El diagrama enseña; el experimento prueba.'),
          C.mint);
      } else if (step === 1) {
        s += txt(380, 389,
          t('You declare the lab done; the quiz cannot detect commands.',
            'Vos declarás el lab hecho; el control no detecta comandos.'),
          13, C.ink, 'middle');
        range('phase', 'Cycle marker', 'Señalador del circuito', 0, 3, phase);
      } else {
        s += pill(35, 374, 210, t('Full course: 00 to 30', 'Completo: 00 a 30'), C.mint);
        s += pill(265, 374, 210, t('Choose a unit', 'Elegí una unidad'), C.amber);
        s += pill(495, 374, 230, t('Shortcuts: 13 or 30', 'Atajos: 13 o 30'), C.panelAlt);
        s += txt(380, 432,
          t('One kit. A terminal. Free memory for the services.',
            'Un kit. Una terminal. Memoria libre para los servicios.'),
          13, C.muted, 'middle');
      }
    } else if (type === 'cluster') {
      s = heading(
        t('YOUR LOCAL LAB', 'TU LABORATORIO LOCAL'),
        t('One network. Clear responsibilities.', 'Una red. Responsabilidades claras.'),
      );
      s += `<rect x="190" y="100" width="370" height="275" rx="20" fill="${C.glass}" stroke="${C.line}" stroke-dasharray="6 6"/>`;
      s += txt(210, 128, t('DOCKER NETWORK', 'RED DE DOCKER'), 11, C.muted);
      for (let i = 0; i < 3; i++) {
        s += box(
          230,
          150 + i * 67,
          290,
          50,
          'kafka' + (i + 1),
          t('broker + controller', 'broker + controlador'),
          stages[i],
          'node' + i,
          t(
            'This node stores partition replicas and participates in the KRaft metadata quorum.',
            'Este nodo guarda réplicas y participa del quórum de metadatos KRaft.',
          ),
        );
      }
      s +=
        box(
          25,
          195,
          135,
          66,
          t('Producer', 'Productor'),
          'localhost:19092',
          C.orange,
          'producer',
          t(
            'Host clients discover brokers through the external listener.',
            'Los clientes del host descubren brokers por el listener externo.',
          ),
        ) + arrow(160, 226, 227, 175, step ? C.orange : C.line);
      s +=
        box(
          590,
          195,
          145,
          66,
          t('Lab client', 'Cliente lab'),
          'kafka1:9092',
          C.green,
          'client',
          t(
            'The lab container uses internal Docker hostnames.',
            'El contenedor de laboratorio usa nombres internos de Docker.',
          ),
        ) + arrow(590, 227, 523, 175, step ? C.green : C.line);
      s += pill(
        240,
        394,
        275,
        t('Named volumes keep the logs', 'Los volúmenes conservan los logs'),
      );
    } else if (['log', 'partitions', 'keys', 'offsets', 'retention', 'compaction'].includes(type)) {
      let rows = type === 'partitions' || type === 'keys' ? n : 1;
      let key = state.key || 'order-42';
      let target = murmur2(key) % rows;
      const labels = {
        log: [
          t('APPEND-ONLY LOG', 'LOG DE SOLO AGREGADO'),
          t('Reading does not remove a record.', 'Leer no elimina un mensaje.'),
        ],
        partitions: [
          t('TOPIC / ORDERS', 'TÓPICO / ORDERS'),
          t(
            'Each lane owns its own offset sequence.',
            'Cada carril tiene su secuencia de offsets.',
          ),
        ],
        keys: [
          t('THE KEY CHOOSES THE LANE', 'LA CLAVE ELIGE EL CARRIL'),
          t(
            'Same bytes. Same count. Same partition.',
            'Mismos bytes. Misma cantidad. Misma partición.',
          ),
        ],
        offsets: [
          t('THREE POSITIONS', 'TRES POSICIONES'),
          t(
            'Fetch position is not a durable bookmark.',
            'La posición de lectura no es un señalador durable.',
          ),
        ],
        retention: [
          t(
            'SEGMENTS AGE; OFFSETS DO NOT RESET',
            'LOS SEGMENTOS ENVEJECEN; LOS OFFSETS NO VUELVEN A CERO',
          ),
          t('The beginning of the log can move.', 'El comienzo del log puede avanzar.'),
        ],
        compaction: [
          t('A LOG THAT CAN REBUILD STATE', 'UN LOG QUE RECONSTRUYE ESTADO'),
          t('Latest value per key. Stable offsets.', 'Último valor por clave. Offsets estables.'),
        ],
      };
      s = heading(...labels[type]);
      if (type === 'keys') {
        s +=
          box(
            35,
            91,
            160,
            50,
            key,
            'UTF-8',
            C.orange,
            'key',
            t(
              'Hash the serialized key bytes. Other client partitioners can differ.',
              'Se calcula el hash de los bytes. Otros clientes pueden particionar distinto.',
            ),
          ) +
          arrow(195, 116, 254, 116, C.orange) +
          box(
            260,
            91,
            210,
            50,
            'Murmur2 % ' + rows,
            '= ' + target,
            C.green,
            'hash',
            t(
              'Actual Java-compatible Murmur2 calculation. A changed partition count changes the modulo.',
              'Cálculo Murmur2 compatible con Java. Cambiar la cantidad cambia el módulo.',
            ),
          );
        controls.push({ kind: 'text', key: 'key', label: t('Record key', 'Clave'), value: key });
      }
      for (let r = 0; r < rows; r++) {
        const y = (type === 'keys' ? 150 : 118) + r * (rows === 4 ? 68 : 80);
        let records = [];
        if (type === 'compaction')
          records = [
            { label: 'A=10', offset: 0, deleted: toggle },
            { label: 'B=20', offset: 1, deleted: toggle },
            { label: 'A=30', offset: 2 },
            { label: 'B=null', offset: 3, color: C.amber },
          ];
        else if (type === 'retention')
          records = Array.from({ length: 6 }, (_, i) => ({
            label: 'E' + i,
            offset: i,
            deleted: toggle && i < 3,
          }));
        else
          records = Array.from({ length: Math.min(count, 8) }, (_, i) => ({
            label: type === 'keys' ? (r === target ? key.slice(0, 8) : '·') : 'E' + (i + 1),
            offset: i,
            color: type === 'keys' && r === target ? C.amber : C.mint,
          }));
        s += lane(y, 'P' + r, records);
      }
      if (rows === 1) {
        const y = 249;
        if (type === 'offsets') {
          s +=
            arrow(144 + Math.min(pos, 7) * 69, 224, 144 + Math.min(pos, 7) * 69, 185, C.blue) +
            txt(150, y, t('Position: ', 'Posición: ') + pos, 14, C.blue);
          s += txt(
            150,
            y + 30,
            t('Committed next offset: ', 'Próximo offset confirmado: ') + commit,
            14,
            C.purple,
          );
          s += metric(610, 280, Math.max(0, count - commit), t('offset lag', 'lag en offsets'));
          button('read', 'Poll one', 'Leé uno');
          button('commit', 'Commit position', 'Confirmá posición');
        } else if (type === 'retention') {
          s +=
            box(
              130,
              235,
              230,
              65,
              toggle
                ? t('Expired segment', 'Segmento vencido')
                : t('Closed segment', 'Segmento cerrado'),
              '0 · 1 · 2',
              C.orange,
            ) + box(390, 235, 230, 65, t('Active segment', 'Segmento activo'), '3 · 4 · 5');
          s += metric(
            375,
            368,
            toggle ? 3 : 0,
            t('earliest retained offset', 'primer offset retenido'),
          );
          button('toggle', 'Expire closed segment', 'Vencé el segmento cerrado');
        } else if (type === 'compaction') {
          s +=
            arrow(380, 192, 380, 245) +
            box(
              245,
              251,
              270,
              95,
              t('Materialized table', 'Tabla materializada'),
              'A → 30     B → ∅',
              C.purple,
              'table',
              t(
                'Applying the tombstone deletes B even before log cleaning.',
                'Aplicar el tombstone borra B incluso antes de limpiar el log.',
              ),
            );
          button('toggle', 'Toggle cleaner view', 'Alterná la vista de limpieza');
        } else {
          s +=
            arrow(150 + Math.min(pos, 7) * 69, 249, 150 + Math.min(pos, 7) * 69, 187, C.orange) +
            txt(150, 279, t('Reader bookmark', 'Señalador del lector'), 14, C.orange) +
            pill(
              330,
              310,
              290,
              t('Records stay after the reader passes', 'Los mensajes quedan después de leer'),
            );
          button('append', 'Append event', 'Agregá evento');
          button('read', 'Move reader', 'Mové el lector');
        }
      }
      if (type === 'keys' || type === 'partitions')
        range('n', 'Partitions', 'Particiones', 1, 4, n);
    } else if (type === 'record') {
      s = heading(
        t('RECORD / ORDER-42', 'MENSAJE / ORDER-42'),
        t('The payload is only part of the story.', 'El valor es solo una parte de la historia.'),
      );
      s += box(
        60,
        110,
        640,
        65,
        t('Key', 'Clave') + ' → order-42',
        t('serialized bytes · entity identity', 'bytes serializados · identidad de entidad'),
        C.orange,
        'key',
        t(
          'Keys are not unique constraints. They guide routing.',
          'Las claves no imponen unicidad. Orientan el ruteo.',
        ),
      );
      s += box(
        60,
        190,
        640,
        85,
        t('Value', 'Valor') + ' → {"event":"OrderPlaced","amount":120}',
        t('serialized bytes · the business fact', 'bytes serializados · el hecho de negocio'),
        C.green,
        'value',
        t(
          'Kafka stores bytes. JSON is a choice of serializer, not a broker requirement.',
          'Kafka guarda bytes. JSON es una elección, no un requisito del broker.',
        ),
      );
      s += box(
        60,
        290,
        305,
        65,
        t('Headers', 'Cabeceras') + ' → trace-id',
        t('context, not routing', 'contexto, no ruteo'),
        C.purple,
        'headers',
        t(
          'Headers are optional metadata pairs.',
          'Las cabeceras son pares opcionales de metadatos.',
        ),
      );
      s += box(
        385,
        290,
        315,
        65,
        'Timestamp → 10:42:03',
        t('know which clock', 'identificá el reloj'),
        C.blue,
        'timestamp',
        t(
          'The broker timestamp and business event time need not be the same.',
          'El timestamp del broker y la hora de negocio pueden diferir.',
        ),
      );
      if (step > 0) s += pill(145, 382, 470, 'orders / partition 0 / offset 7', C.amber);
    } else if (['groups', 'rebalance', 'share'].includes(type)) {
      const members = state.n || 2;
      s = heading(
        type === 'share' ? 'SHARE GROUP' : 'CONSUMER GROUP',
        type === 'share'
          ? t('Acquire records; acknowledge each one.', 'Adquirí mensajes; confirmá cada uno.')
          : t(
              'One owner per partition, within this group.',
              'Un dueño por partición, dentro de este grupo.',
            ),
      );
      for (let i = 0; i < 3; i++) {
        s += box(
          45,
          115 + i * 85,
          185,
          56,
          'orders / P' + i,
          'E0 · E1 · E2',
          stages[i],
          'partition' + i,
          t(
            'Partition assignment belongs to this consumer group. Other groups read independently.',
            'La asignación pertenece a este grupo. Otros grupos leen por separado.',
          ),
        );
        if (type !== 'share')
          s += arrow(230, 143 + i * 85, 490, 117 + (i % members) * 70 + 26, stages[i]);
      }
      for (let i = 0; i < members; i++)
        s += box(
          490,
          117 + i * 70,
          210,
          52,
          t('Consumer ', 'Consumidor ') + (i + 1),
          i > 2 && type !== 'share'
            ? t('idle · no partition', 'libre · sin partición')
            : type === 'share'
              ? toggle
                ? 'ACCEPT'
                : 'ACQUIRE'
              : t('assigned', 'asignado'),
          i > 2 && type !== 'share' ? C.muted : stages[i % 3],
          'member' + i,
          t(
            'A process running the consumer client.',
            'Un proceso que ejecuta el cliente consumidor.',
          ),
        );
      if (type === 'share') {
        s +=
          arrow(230, 143, 490, 143, C.orange) +
          arrow(230, 143, 490, 213, C.purple, true) +
          pill(256, 260, 205, toggle ? 'ACCEPT → done' : 'RELEASE → retry', C.amber);
        button('toggle', 'Release / accept', 'Liberá / aceptá');
      }
      range('n', 'Group members', 'Miembros del grupo', 1, 4, members);
      s += txt(
        380,
        423,
        type === 'share'
          ? t(
              'Production-ready since Kafka 4.2; on in the pinned Kafka 4.4.0 lab',
              'Production-ready desde Kafka 4.2; activo en el laboratorio con Kafka 4.4.0',
            )
          : t(
              'A second group gets an independent set of assignments.',
              'Otro grupo obtiene sus propias asignaciones.',
            ),
        13,
        C.muted,
        'middle',
      );
    } else if (['replicas', 'durability', 'quorum'].includes(type)) {
      const live = state.n || 3,
        acks = state.acks || 'all';
      s = heading(
        type === 'quorum' ? 'KRAFT / METADATA' : 'ORDERS / P0',
        type === 'quorum'
          ? t(
              'A majority lets metadata move forward.',
              'Una mayoría permite avanzar con metadatos.',
            )
          : t('One partition. Several copies.', 'Una partición. Varias copias.'),
      );
      for (let i = 0; i < 3; i++) {
        const alive = i < live;
        let role =
          type === 'quorum'
            ? i === 0
              ? t('active controller', 'controlador activo')
              : t('voter', 'votante')
            : i === 0
              ? t('leader', 'líder')
              : t('follower', 'seguidora');
        s += box(
          35 + i * 245,
          129,
          210,
          120,
          'Broker ' + (i + 1),
          alive ? role : t('offline', 'caído'),
          alive ? stages[i] : C.red,
          'replica' + i,
          alive
            ? t(
                'This is a live member in the illustrative model.',
                'Es un miembro vivo en este modelo ilustrativo.',
              )
            : t(
                'This node is unavailable. Real failure detection takes time.',
                'Este nodo no está disponible. La detección real lleva tiempo.',
              ),
        );
        if (i < 2)
          s += arrow(245 + i * 245, 190, 280 + i * 245, 190, alive ? C.green : C.red, true);
      }
      const ok =
        type === 'quorum'
          ? live >= 2
          : type === 'durability'
            ? acks === '1' || live >= 2
            : live >= 2;
      s += pill(
        210,
        290,
        340,
        ok
          ? t('Progress is possible', 'Se puede avanzar')
          : t('The required condition is missing', 'Falta la condición requerida'),
        ok ? C.mint : C.fail,
      );
      if (type === 'quorum')
        s += metric(
          380,
          379,
          live + ' / 3',
          t('live voters · majority = 2', 'votantes vivos · mayoría = 2'),
        );
      else
        s += txt(
          380,
          359,
          `ISR = ${live}     acks = ${acks}     min.insync.replicas = 2`,
          15,
          C.muted,
          'middle',
        );
      range(
        'n',
        type === 'quorum' ? 'Live controllers' : 'ISR members',
        type === 'quorum' ? 'Controladores vivos' : 'Miembros del ISR',
        1,
        3,
        live,
      );
      if (type === 'durability') {
        controls.push({
          kind: 'select',
          key: 'acks',
          label: 'acks',
          value: acks,
          options: ['all', '1'],
        });
      }
    } else if (type === 'producer') {
      const batch = state.n || 3;
      s = heading(
        t('INSIDE THE PRODUCER', 'DENTRO DEL PRODUCTOR'),
        t('Buffer → batch → request → acknowledgment', 'Buffer → lote → pedido → confirmación'),
      );
      s +=
        box(
          35,
          160,
          135,
          90,
          'send()',
          t('application', 'aplicación'),
          C.orange,
          'send',
          t(
            'Completion is asynchronous. Inspect the future or callback.',
            'La finalización es asíncrona. Inspeccioná el future o callback.',
          ),
        ) + arrow(170, 205, 230, 205, C.orange);
      s += box(
        230,
        125,
        260,
        160,
        t('Partition buffer', 'Buffer de partición'),
        'batch.size / linger.ms',
        C.green,
        'batch',
        t(
          'A producer batches per partition, not one global batch for the topic.',
          'El productor arma lotes por partición, no un lote global.',
        ),
      );
      for (let i = 0; i < batch; i++) s += pill(250 + i * 48, 236, 40, 'E' + i);
      s +=
        arrow(490, 205, 565, 205) +
        box(
          565,
          160,
          160,
          90,
          t('Broker', 'Broker'),
          'acks=all',
          C.purple,
          'acks',
          t(
            'The acknowledgment is a broker result, not proof of downstream processing.',
            'La confirmación es un resultado del broker, no prueba de procesamiento posterior.',
          ),
        );
      s +=
        metric(230, 369, 12, t('records', 'mensajes')) +
        metric(530, 369, Math.ceil(12 / batch), t('modeled requests', 'pedidos del modelo'));
      range('n', 'Records per batch', 'Mensajes por lote', 1, 5, batch);
    } else if (type === 'spring') {
      s = heading(
        'SPRING BOOT / JAVA',
        t('One event, three different milestones.', 'Un evento, tres momentos distintos.'),
      );
      s += box(
        30,
        115,
        190,
        80,
        'OrderController',
        'POST /orders/order-42',
        C.orange,
        'http',
        t(
          'Accept a JSON OrderPlaced. The path supplies the key. HTTP 202 is sent after the broker acknowledgment.',
          'Recibí un OrderPlaced JSON. La ruta aporta la clave. HTTP 202 llega después de la confirmación del broker.',
        ),
      );
      s +=
        arrow(220, 155, 265, 155, C.orange) +
        box(
          270,
          115,
          215,
          80,
          'OrderProducer',
          'KafkaTemplate.send(...)',
          C.green,
          'template',
          t(
            'template.send("lab35", orderId, event) returns a CompletableFuture. Its result contains topic, partition and offset.',
            'template.send("lab35", orderId, event) devuelve un CompletableFuture. El resultado contiene tópico, partición y offset.',
          ),
        );
      s +=
        arrow(485, 155, 530, 155) +
        box(
          535,
          115,
          195,
          80,
          'lab35',
          'P0 · P1 · P2 / RF 3',
          C.purple,
          'topic',
          t(
            'TopicBuilder.name("lab35").partitions(3).replicas(3). KafkaConfig also sets min.insync.replicas=2.',
            'TopicBuilder.name("lab35").partitions(3).replicas(3). KafkaConfig también define min.insync.replicas=2.',
          ),
        );
      s +=
        arrow(630, 195, 630, 268, C.purple) +
        box(
          470,
          275,
          260,
          85,
          'OrderConsumer',
          '@KafkaListener',
          C.blue,
          'listener',
          t(
            '@KafkaListener(topics="lab35", groupId="spring-kitchen") receives a ConsumerRecord<String, OrderPlaced>.',
            '@KafkaListener(topics="lab35", groupId="spring-kitchen") recibe un ConsumerRecord<String, OrderPlaced>.',
          ),
        );
      s +=
        arrow(470, 317, 325, 317, C.blue) +
        box(
          45,
          275,
          275,
          85,
          t('Group checkpoint', 'Checkpoint del grupo'),
          toggle ? 'next offset = 1' : 'next offset = 0',
          C.green,
          'commit',
          t(
            'AckMode.RECORD commits after a successful listener return. A failure stops this example’s listener; the failed record stays uncommitted.',
            'AckMode.RECORD confirma después de un retorno exitoso. Una falla detiene el listener de este ejemplo; el mensaje fallido queda sin confirmar.',
          ),
        );
      s += pill(
        140,
        397,
        480,
        toggle
          ? t(
              'Listener returned → commit next offset',
              'El listener retornó → confirmar próximo offset',
            )
          : t('Broker ACK ≠ listener completed', 'ACK del broker ≠ listener terminado'),
        toggle ? C.mint : C.amber,
      );
      button('toggle', 'Broker ACK / listener done', 'ACK del broker / listener terminó');
    } else if (type === 'idempotence') {
      s = heading(
        t(
          'PROTOCOL IDENTITY ≠ BUSINESS IDENTITY',
          'IDENTIDAD DEL PROTOCOLO ≠ IDENTIDAD DE NEGOCIO',
        ),
        t('A retry and a new send are not the same.', 'Un reintento y otro envío no son lo mismo.'),
      );
      s +=
        box(
          30,
          125,
          220,
          95,
          t('Application', 'Aplicación'),
          toggle ? 'send(E42) · send(E42)' : 'send(E42) → retry',
          C.orange,
          'app',
          t(
            'Calling send twice creates two logical records even when their payload is identical.',
            'Llamar dos veces a send crea dos mensajes lógicos aunque el contenido sea idéntico.',
          ),
        ) + arrow(250, 173, 310, 173, C.orange);
      s +=
        box(
          315,
          125,
          190,
          95,
          t('Producer protocol', 'Protocolo productor'),
          toggle ? 'seq 0 · seq 1' : 'seq 0 · seq 0',
          C.green,
          'sequence',
          t(
            'The broker recognizes producer identity and sequence numbers for retries of the same batch.',
            'El broker reconoce identidad de productor y secuencias para reintentos del mismo lote.',
          ),
        ) + arrow(505, 173, 555, 173);
      s += box(
        560,
        125,
        170,
        95,
        t('Stored log', 'Log guardado'),
        toggle ? 'E42 · E42' : 'E42',
        C.purple,
        'stored',
        t(
          'A repeated key or event ID is not a uniqueness constraint in Kafka.',
          'Una clave o ID repetido no es una restricción de unicidad en Kafka.',
        ),
      );
      s +=
        metric(380, 310, toggle ? 2 : 1, t('logical records', 'mensajes lógicos')) +
        pill(
          155,
          375,
          450,
          t(
            'Business deduplication needs a durable event ID',
            'Deduplicar negocio necesita un ID de evento durable',
          ),
          C.amber,
        );
      button('toggle', 'Retry / new send', 'Reintento / otro envío');
    } else if (type === 'delivery') {
      const before = step === 0,
        crashed = toggle;
      s = heading(
        t('TWO SEPARATE ACTIONS', 'DOS ACCIONES SEPARADAS'),
        before
          ? t(
              'Commit first: a crash can skip the effect.',
              'Primero commit: una caída puede saltear el efecto.',
            )
          : t(
              'Effect first: a crash can repeat it.',
              'Primero el efecto: una caída puede repetirlo.',
            ),
      );
      s += box(
        35,
        135,
        190,
        90,
        before
          ? t('1. Commit offset', '1. Confirmar offset')
          : t('1. Apply effect', '1. Aplicar efecto'),
        before ? 'next = 1' : 'effect(E1)',
        C.green,
        'first',
        t(
          'This action completes before the failure point.',
          'Esta acción termina antes del punto de falla.',
        ),
      );
      s +=
        arrow(225, 180, 285, 180, crashed ? C.red : C.green) +
        box(
          290,
          135,
          180,
          90,
          crashed ? t('CRASH', 'CAÍDA') : t('Continue', 'Continuar'),
          crashed ? t('then restart', 'y reiniciar') : '→',
          crashed ? C.red : C.green,
          'gap',
          t(
            'Kafka cannot atomically include an arbitrary external side effect and an offset commit.',
            'Kafka no puede incluir atómicamente un efecto externo arbitrario y un commit de offset.',
          ),
        );
      s +=
        arrow(470, 180, 530, 180, crashed ? C.red : C.green) +
        box(
          535,
          135,
          190,
          90,
          before
            ? t('2. Apply effect', '2. Aplicar efecto')
            : t('2. Commit offset', '2. Confirmar offset'),
          crashed ? t('not reached', 'no llegó') : before ? 'effect(E1)' : 'next = 1',
          C.blue,
          'second',
          t(
            'A restart resumes from the last committed next offset.',
            'Un reinicio retoma desde el último próximo offset confirmado.',
          ),
        );
      s += metric(
        380,
        315,
        crashed ? (before ? 0 : 2) : 1,
        t('effects after recovery', 'efectos tras recuperar'),
        crashed ? C.orange : C.green,
      );
      s += pill(
        155,
        380,
        450,
        step === 2
          ? t(
              'Retries and DLT routing need a deliberate policy',
              'Reintentos y DLT necesitan una política explícita',
            )
          : before
            ? t('At most once: work can be lost', 'Como máximo una vez: se puede perder trabajo')
            : t(
                'At least once: make duplicates safe',
                'Al menos una vez: hacé seguros los duplicados',
              ),
        C.amber,
      );
      button('toggle', 'Crash / normal run', 'Caída / corrida normal');
    } else if (['transactions', 'capstone'].includes(type)) {
      s = heading(
        type === 'capstone'
          ? 'CAFÉ / END-TO-END'
          : t('THE FAILURE BOUNDARY', 'EL LÍMITE DE LA FALLA'),
        type === 'idempotence'
          ? t(
              'A retry and a new send are not the same.',
              'Un reintento y otro envío no son lo mismo.',
            )
          : t(
              'Follow the effect and the durable bookmark.',
              'Seguí el efecto y el señalador durable.',
            ),
      );
      s +=
        box(
          35,
          160,
          170,
          85,
          t('Input log', 'Log de entrada'),
          'E1 / offset 0',
          C.orange,
          'input',
          t(
            'The input record remains available for replay.',
            'El mensaje de entrada queda disponible para replay.',
          ),
        ) + arrow(205, 203, 284, 203, C.orange);
      s += box(
        285,
        126,
        195,
        155,
        type === 'idempotence'
          ? toggle
            ? 'send() + send()'
            : 'retry(sequence=0)'
          : t('Transaction', 'Transacción'),
        toggle ? t('aborted / crashed', 'abortada / caída') : t('committed', 'confirmada'),
        toggle ? C.red : C.green,
        'tx',
        t(
          'Kafka transactions can include output and input offsets. External systems are outside.',
          'Las transacciones pueden incluir salida y offsets de entrada. Los sistemas externos quedan afuera.',
        ),
      );
      s +=
        arrow(480, 203, 555, 203, toggle ? C.red : C.green) +
        box(
          555,
          160,
          170,
          85,
          t('Output', 'Salida'),
          type === 'idempotence'
            ? toggle
              ? 'E1 · E1'
              : 'E1'
            : type === 'delivery'
              ? toggle
                ? 'E1 · E1'
                : 'E1'
              : toggle
                ? '∅'
                : 'E1',
          C.purple,
          'output',
          t(
            'This view shows committed visibility, not physical storage.',
            'Esta vista muestra visibilidad confirmada, no almacenamiento físico.',
          ),
        );
      s += box(
        250,
        330,
        260,
        60,
        t('Durable bookmark', 'Señalador durable'),
        toggle ? 'next = 0' : 'next = 1',
        C.blue,
        'commit',
        t(
          'The next input offset to resume from after restart.',
          'El próximo offset de entrada desde el que retomar al reiniciar.',
        ),
      );
      s += arrow(381, 283, 381, 327, C.blue, true);
      button(
        'toggle',
        type === 'idempotence'
          ? 'Retry / new send'
          : type === 'delivery'
            ? 'Crash / normal run'
            : 'Abort / commit',
        type === 'idempotence'
          ? 'Reintento / otro envío'
          : type === 'delivery'
            ? 'Caída / corrida normal'
            : 'Abortá / confirmá',
      );
      if (type === 'transactions')
        s += txt(
          380,
          425,
          t(
            'read_committed view · aborted records can exist on disk',
            'Vista read_committed · los abortados pueden existir en disco',
          ),
          12,
          C.muted,
          'middle',
        );
    } else if (type === 'schema') {
      s = heading(
        t('WRITER ↔ READER CONTRACT', 'CONTRATO ESCRITOR ↔ LECTOR'),
        t(
          'Backward: can the new reader read old data?',
          'Hacia atrás: ¿el lector nuevo lee datos viejos?',
        ),
      );
      s +=
        box(
          40,
          145,
          220,
          130,
          t('Writer v1', 'Escritor v1'),
          'amount: string',
          C.orange,
          'writer',
          t(
            'The writer schema describes how the stored bytes were encoded.',
            'El esquema escritor describe cómo se codificaron los bytes.',
          ),
        ) + arrow(260, 210, 480, 210, toggle ? C.red : C.green);
      s += box(
        480,
        145,
        240,
        130,
        t('Reader v2', 'Lector v2'),
        toggle ? 'amount: record' : 'currency: default "ARS"',
        toggle ? C.red : C.green,
        'reader',
        t(
          'The reader schema describes the structure expected by the consumer.',
          'El esquema lector describe lo que espera el consumidor.',
        ),
      );
      s += pill(250, 325, 260, toggle ? 'INCOMPATIBLE' : 'COMPATIBLE', toggle ? C.fail : C.mint);
      button('toggle', 'Default field / type change', 'Campo por defecto / otro tipo');
    } else if (type === 'connect') {
      s = heading(
        t('CONNECT / RUNTIME AND WORK', 'CONNECT / EJECUCIÓN Y TRABAJO'),
        t(
          'A task can fail while a connector remains running.',
          'Una tarea puede fallar con el conector en marcha.',
        ),
      );
      s +=
        `<rect x="205" y="102" width="350" height="285" rx="18" fill="${C.glass}" stroke="${C.line}"/>` +
        txt(230, 133, 'WORKER', 13, C.green);
      s +=
        box(
          240,
          157,
          280,
          57,
          'Connector',
          'RUNNING',
          C.green,
          'connector',
          t('Defines the integration and creates tasks.', 'Define la integración y crea tareas.'),
        ) +
        box(
          240,
          236,
          125,
          75,
          'Task 0',
          toggle ? 'FAILED' : 'RUNNING',
          toggle ? C.red : C.green,
          'task',
          t(
            'A task executes actual work. Inspect its errors separately.',
            'Una tarea ejecuta trabajo real. Revisá sus errores por separado.',
          ),
        ) +
        box(
          385,
          236,
          135,
          75,
          t('Converter', 'Convertidor'),
          'bytes ↔ data',
          C.purple,
          'converter',
          t(
            'Converts the Connect data model to Kafka bytes or back.',
            'Convierte entre el modelo de Connect y bytes Kafka.',
          ),
        );
      s +=
        box(25, 230, 140, 75, t('File source', 'Archivo origen'), 'line 1', C.orange) +
        arrow(165, 266, 238, 266, C.orange) +
        arrow(522, 266, 594, 266, toggle ? C.red : C.green) +
        box(595, 230, 140, 75, 'Kafka', 'lab21');
      button('toggle', 'Fail / recover task', 'Fallá / recuperá la tarea');
    } else if (type === 'outbox') {
      s = heading(
        t('ONE DATABASE TRANSACTION', 'UNA TRANSACCIÓN DE BASE'),
        t('The order and its event are born together.', 'El pedido y su evento nacen juntos.'),
      );
      s +=
        `<rect x="30" y="110" width="325" height="230" rx="18" fill="${C.glass}" stroke="${C.green}"/>` +
        txt(55, 143, 'PostgreSQL', 17, C.green);
      s +=
        box(
          55,
          168,
          275,
          60,
          'orders',
          'order-42 → accepted',
          C.green,
          'order',
          t(
            'The business row and event row are inserted in one database transaction.',
            'La fila de negocio y el evento se insertan en la misma transacción.',
          ),
        ) +
        box(
          55,
          251,
          275,
          60,
          'outbox',
          'event-42 → pending',
          C.orange,
          'outbox',
          t(
            'A durable outbox row survives a crash before Kafka publication.',
            'La fila durable sobrevive a una caída anterior a publicar en Kafka.',
          ),
        );
      s +=
        arrow(355, 279, 420, 279, C.orange) +
        box(
          425,
          240,
          130,
          78,
          'Relay',
          toggle ? t('retry', 'reintento') : t('publish', 'publicar'),
        ) +
        arrow(555, 279, 600, 279) +
        box(605, 240, 130, 78, 'Kafka', toggle ? 'E42 · E42' : 'E42', C.purple);
      s += pill(
        200,
        377,
        360,
        t('Stable event ID survives relay retries', 'El ID estable sobrevive a los reintentos'),
      );
      button('toggle', 'Crash & retry relay', 'Caé y reintentá el relay');
    } else if (type === 'streams') {
      const c = state.count || 2;
      s = heading(
        'KAFKA STREAMS',
        t(
          'A topology lives inside your application.',
          'Una topología vive dentro de tu aplicación.',
        ),
      );
      s +=
        box(30, 160, 155, 80, 'KStream', 'A · A · B', C.orange) +
        arrow(185, 200, 262, 200, C.orange) +
        box(
          265,
          130,
          235,
          140,
          'groupByKey().count()',
          t('local state store', 'store local'),
          C.green,
          'store',
          t(
            'Each task maintains the state required for its assigned data.',
            'Cada tarea mantiene el estado que necesita para sus datos.',
          ),
        ) +
        arrow(500, 200, 570, 200) +
        box(575, 160, 155, 80, 'KTable', 'A → ' + c + '  B → 1', C.purple);
      s +=
        arrow(380, 270, 380, 328, C.blue, true) +
        box(
          220,
          333,
          320,
          66,
          'changelog',
          t('recoverable state updates', 'cambios de estado recuperables'),
          C.blue,
          'changelog',
          t(
            'The changelog backs the local store. It is not the same as the input topic.',
            'El changelog respalda el store. No es el mismo tópico de entrada.',
          ),
        );
      button('append', 'Apply another A', 'Aplicá otro A');
    } else if (type === 'windows') {
      const late = state.n || 1;
      s = heading(
        t('EVENT TIME / 10-SECOND WINDOWS', 'HORA DEL EVENTO / VENTANAS DE 10 SEGUNDOS'),
        t(
          'Window closes after end + grace, as stream time advances.',
          'La ventana cierra tras fin + tolerancia al avanzar el flujo.',
        ),
      );
      s += `<line x1="50" y1="235" x2="710" y2="235" stroke="${C.line}" stroke-width="3"/>`;
      for (let i = 0; i < 3; i++) {
        s +=
          `<rect x="${55 + i * 220}" y="135" width="205" height="98" rx="10" fill="${i === 0 ? C.mint : C.panelAlt}"/>` +
          txt(155 + i * 220, 170, `[${i * 10}, ${(i + 1) * 10})`, 20, C.ink, 'middle') +
          txt(
            155 + i * 220,
            207,
            i === 0 ? 'count = ' + (late === 2 ? 2 : late === 3 ? 2 : 1) : '·',
            16,
            C.green,
            'middle',
          ) +
          txt(55 + i * 220, 260, i * 10 + 's', 12, C.muted);
      }
      s += box(
        190,
        310,
        380,
        64,
        late === 1
          ? 't = 1s'
          : late === 2
            ? 't = 4s / stream time = 12s'
            : 't = 2s / stream time = 30s',
        late === 3
          ? t('too late → dropped', 'demasiado tarde → descartado')
          : t('accepted → update the window', 'aceptado → actualizá la ventana'),
        late === 3 ? C.red : C.green,
      );
      range('n', 'Arrival scenario', 'Escenario de llegada', 1, 3, late);
    } else if (type === 'console') {
      s = heading(
        t('A CONSOLE IS A WINDOW', 'UNA CONSOLA ES UNA VENTANA'),
        t(
          'Read-only lives in the console; permission lives in the broker.',
          'El solo lectura vive en la consola; el permiso, en el broker.',
        ),
      );
      s +=
        box(
          35, 120, 165, 90, t('Browser', 'Navegador'), t('the team', 'el equipo'), C.blue, 'browser',
          t('People look at the cluster through the console instead of the command line.',
            'Las personas miran el clúster por la consola en lugar de la línea de comandos.'),
        ) +
        arrow(200, 165, 262, 165, toggle ? C.red : C.blue) +
        box(
          265, 92, 215, 146, 'Kafbat UI',
          toggle ? t('write: refused', 'escritura: rechazada') : t('read: allowed', 'lectura: permitida'),
          toggle ? C.red : C.green, 'console',
          t('READONLY=true makes the console refuse its own write requests. The broker never sees that setting.',
            'READONLY=true hace que la consola rechace sus propios pedidos de escritura. El broker nunca ve esa opción.'),
        ) +
        pill(290, 198, 165, 'READONLY=true', toggle ? C.fail : C.mint);
      s += toggle
        ? txt(517, 174, '×', 30, C.red, 'middle', 'font-weight="700"')
        : arrow(480, 165, 552, 165, C.green);
      s += box(
        555, 120, 170, 90, t('3 brokers', '3 brokers'), 'ACL', C.orange, 'cluster',
        t('Authentication plus ACLs decide what each principal may do, whoever sends the request.',
          'La autenticación con ACL decide qué puede hacer cada principal, mande quien mande el pedido.'),
      );
      s +=
        box(
          35, 300, 165, 80, 'Script', t('same credentials', 'mismas credenciales'), C.purple, 'script',
          t('A client with the console credentials does not pass through the console; only the broker can refuse it.',
            'Un cliente con las credenciales de la consola no pasa por la consola; solo el broker lo puede rechazar.'),
        ) + arrow(200, 340, 638, 214, C.purple, true);
      if (step === 2) {
        s += pill(
          250, 398, 470,
          t('Console and CLI: log end minus committed = lag', 'Consola y CLI: fin del log menos confirmado = lag'),
          C.amber,
        );
      } else {
        s += txt(
          470, 420,
          step === 1
            ? t('The broker decides; the console filters only its own buttons.', 'Decide el broker; la consola filtra solo sus propios botones.')
            : t('Same APIs as the command line, on a shared screen.', 'Las mismas APIs que la línea de comandos, en una pantalla compartida.'),
          13, C.muted, 'middle',
        );
      }
      button('toggle', 'Look / try to change', 'Mirar / intentar modificar');
    } else if (type === 'security') {
      s = heading(
        t('IDENTITY ≠ PERMISSION', 'IDENTIDAD ≠ PERMISO'),
        t(
          'A valid identity can still be denied.',
          'Una identidad válida puede recibir un rechazo.',
        ),
      );
      s +=
        box(35, 170, 170, 90, toggle ? 'User:reader' : 'User:writer', 'SASL', C.orange) +
        arrow(205, 215, 280, 215, C.orange) +
        box(
          285,
          132,
          190,
          165,
          'ACL',
          toggle ? 'READ' : 'WRITE',
          C.green,
          'acl',
          t(
            'An ACL authorizes a principal, operation and resource.',
            'Una ACL autoriza un principal, operación y recurso.',
          ),
        ) +
        arrow(475, 215, 550, 215, toggle ? C.red : C.green) +
        box(
          555,
          170,
          170,
          90,
          'WRITE orders',
          toggle ? 'DENIED' : 'ALLOWED',
          toggle ? C.red : C.green,
        );
      s += pill(
        200,
        350,
        360,
        t('TLS encrypts the connection separately', 'TLS cifra la conexión por separado'),
      );
      button('toggle', 'Writer / reader identity', 'Identidad escritora / lectora');
    } else if (type === 'metrics' || type === 'scaling') {
      s = heading(
        type === 'metrics'
          ? t('BACKLOG IS A FLOW BALANCE', 'EL PENDIENTE DEPENDE DEL BALANCE')
          : t('ESTIMATE WITH UNITS', 'ESTIMÁ CON UNIDADES'),
        type === 'metrics'
          ? t(
              'Production minus consumption changes the backlog.',
              'Producción menos consumo cambia el pendiente.',
            )
          : t('Rate × bytes × retention × replicas', 'Tasa × bytes × retención × réplicas'),
      );
      const rate = state.rate || 1000,
        read = state.readRate || 800,
        days = state.days || 1;
      if (type === 'metrics') {
        s +=
          metric(160, 160, rate, t('events / second in', 'eventos / segundo entran')) +
          metric(590, 160, read, t('events / second out', 'eventos / segundo salen'));
        s +=
          arrow(220, 220, 540, 220) +
          box(
            245,
            266,
            270,
            90,
            (rate - read > 0 ? '+' : '') + (rate - read) + ' / s',
            rate > read
              ? t('backlog grows', 'el pendiente crece')
              : t('backlog can drain', 'el pendiente puede bajar'),
            rate > read ? C.orange : C.green,
          );
        range('rate', 'Producer rate', 'Tasa productora', 200, 2000, rate);
        range('readRate', 'Consumer rate', 'Tasa consumidora', 200, 2000, read);
      } else {
        s +=
          metric(155, 165, rate, t('events / second', 'eventos / segundo')) +
          metric(380, 165, '1 KB', t('serialized event', 'evento serializado')) +
          metric(605, 165, days, t('days of retention', 'días de retención'));
        s += box(
          140,
          250,
          480,
          110,
          ((rate * 1000 * 86400 * days * 3) / 1e9).toFixed(1) + ' GB',
          t(
            'raw replicated estimate · RF 3 · before overhead',
            'estimación bruta replicada · RF 3 · sin extras',
          ),
        );
        range('rate', 'Events / second', 'Eventos / segundo', 100, 5000, rate);
        range('days', 'Retention days', 'Días de retención', 1, 7, days);
      }
    } else if (type === 'mirror') {
      s = heading(
        t('CROSS-CLUSTER COPY', 'COPIA ENTRE CLÚSTERES'),
        t('Same fact. Different log coordinates.', 'Mismo hecho. Distintas coordenadas.'),
      );
      s +=
        box(
          45,
          130,
          265,
          170,
          t('Cluster A', 'Clúster A'),
          'E42 → offset 0',
          C.green,
          'source',
          t(
            'The source has its own independent log offsets.',
            'El origen tiene sus propios offsets independientes.',
          ),
        ) +
        arrow(310, 215, 450, 215, C.orange, true) +
        box(
          455,
          130,
          265,
          170,
          t('Cluster B', 'Clúster B'),
          toggle ? 'E42 → 1, 2' : 'E42 → offset 1',
          C.purple,
          'target',
          t(
            'A target can already contain records. Copying does not preserve source offsets.',
            'El destino puede tener mensajes previos. Copiar no conserva offsets del origen.',
          ),
        );
      s += pill(
        170,
        350,
        420,
        t(
          'Replication lag sets a recovery exposure',
          'El atraso de réplica expone a pérdida al recuperar',
        ),
        C.amber,
      );
      button('toggle', 'Repeat naive copy', 'Repetí la copia ingenua');
    }
    const defs = Object.values(C)
      .filter((x) => /^#[0-9a-f]{6}$/i.test(x))
      .map(
        (c) =>
          `<marker id="arrow-${c.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${c}"/></marker>`,
      )
      .join('');
    const focus = Object.keys(details).filter((k) => !k.startsWith('record-'));
    if (focus.length) {
      const selected = focus[Math.min(step, focus.length - 1)];
      s = s.replace(`data-node="${selected}"`, `data-node="${selected}" data-focus="true"`);
    }
    return {
      svg: `<svg viewBox="0 0 760 460" role="group" aria-label="${esc(t('Interactive teaching model. Select labeled objects for details.', 'Modelo didáctico interactivo. Seleccioná objetos para ver detalles.'))}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${s}</svg>`,
      controls,
      details,
    };
  }
  /* The animation of each model: a few moments, each a token that moves from one place of the
     drawing to another, what that moment adds to the drawing, and a short text. The app plays
     them; with reduced motion it shows them one at a time. Places are node ids of the model or
     points of its 760 x 460 drawing. */
  function animation(type, state, lang, theme) {
    language = lang;
    C = palette(theme || currentTheme());
    const M = (en, es, o = {}) => ({ text: t(en, es), ...o });
    const tok = (label, from, to, color = C.orange) => ({ label, from, to, color });
    const card = (x, y, w, h, label, sub = '', color = C.green) => box(x, y, w, h, label, sub, color);
    const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.white}" stroke="${C.line}"/>`;
    const cross = (x, y) => `<path d="M${x - 14} ${y - 14}L${x + 14} ${y + 14}M${x + 14} ${y - 14}L${x - 14} ${y + 14}" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`;
    const gone = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${C.ghost}" opacity="0.85"/><path d="M${x + 6} ${y + h / 2}H${x + w - 6}" stroke="${C.red}" stroke-width="2"/>`;
    const lane = (y) => y + 21.5;
    const slot = (k) => 163 + 69 * k;
    const n = Math.max(1, Math.min(6, Number(state.n) || 3));
    switch (type) {
      case 'method':
        return [
          M('In the browser you move the model and predict what will change.', 'En el navegador movés el modelo y predecís qué va a cambiar.', { token: tok(t('you', 'vos'), 'browser', 'cycle0', C.green) }),
          M('Then you state the rule, and the limit within which it holds.', 'Después formulás la regla, y el límite dentro del cual vale.', { token: tok(t('you', 'vos'), 'cycle0', 'cycle1', C.green) }),
          M('The experiment runs on real Kafka, in Docker, from your terminal.', 'El experimento corre sobre Kafka real, en Docker, desde tu terminal.', { token: tok(t('you', 'vos'), 'cycle1', 'docker', C.green), mark: ['cycle2'] }),
          M('The checkpoint asks you to explain what you saw. Marking the lab done is your word: no diagram checks it.', 'El control te pide explicar lo que viste. Marcar el lab como hecho es tu palabra: ningún diagrama lo comprueba.', { token: tok(t('you', 'vos'), 'docker', 'cycle3', C.green) }),
        ];
      case 'cluster':
        return [
          M('A producer on your computer connects to localhost:19092, the port that kafka1 publishes outside Docker.', 'Un productor en tu computadora se conecta a localhost:19092, el puerto que kafka1 publica fuera de Docker.', { token: tok('localhost:19092', 'producer', 'node0') }),
          M('The lab client lives inside the Docker network, so it reaches the same broker by name: kafka1:9092.', 'El cliente del lab vive adentro de la red de Docker, así que llega al mismo broker por nombre: kafka1:9092.', { token: tok('kafka1:9092', 'client', 'node0', C.green) }),
          M('The three nodes talk among themselves: they copy partitions and agree on the metadata of the cluster.', 'Los tres nodos hablan entre ellos: copian particiones y se ponen de acuerdo en los metadatos del clúster.', { token: tok(t('copy', 'copia'), 'node0', 'node2', C.blue), mark: ['node1'] }),
          M('Each node writes its log to its own named volume: stopping a container does not erase the data.', 'Cada nodo escribe su log en su propio volumen con nombre: detener un contenedor no borra los datos.', { token: tok('kafka3-data', 'node2', [377, 406], C.purple) }),
        ];
      case 'log':
        return [
          M('A new event is appended at the end of P0 and gets the next offset, 4. Nothing before it moves.', 'Un evento nuevo se agrega al final de P0 y recibe el offset siguiente, 4. Nada de lo anterior se mueve.', { token: tok('E5', [700, 92], [slot(4), lane(127)]), add: card(410, 127, 59, 43, 'E5', '4', C.orange) }),
          M('A reader keeps its own position and moves along the log, one record after another.', 'Un lector lleva su propia posición y avanza por el log, un mensaje tras otro.', { token: tok(t('reader', 'lector'), [slot(0), 220], [slot(3), 220], C.blue) }),
          M('Reading copies the records; it does not take them. All five are still there.', 'Leer copia los mensajes; no se los lleva. Los cinco siguen ahí.', { token: tok(t('reader', 'lector'), [slot(3), 220], [slot(4), 220], C.blue), at: [475, 324] }),
          M('Another reader can start from offset 0 and read the same history again.', 'Otro lector puede empezar en el offset 0 y leer la misma historia otra vez.', { token: tok(t('reader 2', 'lector 2'), [60, 220], [slot(0), 220], C.purple) }),
        ];
      case 'record': {
        const p = murmur2('order-42') % 3;
        const strip = panel(40, 368, 680, 82) + card(60, 382, 250, 54, t('Partitioner', 'Particionador'), 'murmur2(key) % 3', C.orange) + [0, 1, 2].map((k) => card(360 + 118 * k, 382, 104, 54, 'P' + k, '', k === p ? C.green : C.line)).join('');
        return [
          M('The producer looks only at the key. Its bytes go to the partitioner, which hashes them with murmur2.', 'El productor mira solo la clave. Sus bytes van al particionador, que los procesa con murmur2.', { token: tok('order-42', 'key', [185, 409]), add: strip, mark: ['key'] }),
          M(`The hash modulo the 3 partitions gives ${p}: the record goes to P${p} and gets the next offset there.`, `El hash módulo las 3 particiones da ${p}: el mensaje va a P${p} y recibe ahí el offset siguiente.`, { token: tok('order-42', [185, 409], [412 + 118 * p, 424]) }),
          M('Another event with the same key lands in the same partition, after the first one. That keeps the order of order-42.', 'Otro evento con la misma clave cae en la misma partición, después del primero. Eso conserva el orden de order-42.', { token: tok('order-42', 'key', [412 + 118 * p, 424], C.purple) }),
          M('Value, headers and timestamp travel with the record, but none of them chooses the partition.', 'El valor, las cabeceras y el timestamp viajan con el mensaje, pero ninguno elige la partición.', { mark: ['value', 'headers', 'timestamp'], at: 'value' }),
        ];
      }
      case 'partitions': {
        const p1 = murmur2('order-1') % 3, p2 = murmur2('order-2') % 3;
        return [
          M(`A record with key order-1 goes to P${p1} and gets the next offset of P${p1}, 4.`, `Un mensaje con clave order-1 va a P${p1} y recibe el offset siguiente de P${p1}, 4.`, { token: tok('order-1', [720, 92], [slot(4), lane(127 + 80 * p1)]), add: card(410, 127 + 80 * p1, 59, 43, 'order-1', '4', C.orange) }),
          M(`A record with key order-2 goes to P${p2}, and also gets offset 4 there: offsets count inside each partition.`, `Un mensaje con clave order-2 va a P${p2}, y también recibe ahí el offset 4: los offsets cuentan dentro de cada partición.`, { token: tok('order-2', [720, 92], [slot(4), lane(127 + 80 * p2)], C.purple), add: card(410, 127 + 80 * p2, 59, 43, 'order-2', '4', C.purple) }),
          M('So offset 4 names a record only together with its partition. Order holds inside a partition, not across the topic.', 'Así que el offset 4 nombra un mensaje solo junto con su partición. El orden vale adentro de una partición, no en todo el tópico.', { at: [439, 300] }),
        ];
      }
      case 'keys': {
        const key = state.key || 'order-42';
        const p = murmur2(key) % n;
        const y = 159 + 80 * p;
        return [
          M(`The producer encodes the key ${key} as UTF-8 bytes and hashes them with murmur2.`, `El productor codifica la clave ${key} en bytes UTF-8 y los procesa con murmur2.`, { token: tok(key, 'key', 'hash'), mark: ['key'] }),
          M(`The hash modulo ${n} partition${n === 1 ? '' : 's'} gives ${p}: the record goes to P${p}.`, `El hash módulo ${n} partici${n === 1 ? 'ón' : 'ones'} da ${p}: el mensaje va a P${p}.`, { token: tok(key, 'hash', [slot(4), lane(y)]), mark: ['hash'] }),
          M('The same key gives the same hash every time: while the partition count stays the same, it always lands in the same partition.', 'La misma clave da siempre el mismo hash: mientras la cantidad de particiones no cambie, siempre cae en la misma partición.', { token: tok(key, 'key', [slot(4), lane(y)], C.purple) }),
          M('Change the number of partitions with the slider: the modulo changes, and the same key can land in another partition.', 'Cambiá la cantidad de particiones con el control: cambia el módulo, y la misma clave puede caer en otra partición.', { at: 'hash' }),
        ];
      }
      case 'producer':
        return [
          M('send() puts the record in the buffer of its partition and returns at once: it does not wait for the network.', 'send() deja el mensaje en el buffer de su partición y vuelve enseguida: no espera a la red.', { token: tok('E3', 'send', [414, 251]), add: card(394, 236, 40, 29, 'E3', '', C.orange) }),
          M('Records of the same partition gather in one batch until it reaches batch.size or linger.ms passes.', 'Los mensajes de la misma partición se juntan en un lote hasta que llega a batch.size o pasa linger.ms.', { at: 'batch', mark: ['batch'] }),
          M('The I/O thread of the producer sends the whole batch in one request to the leader of the partition.', 'El hilo de E/S del productor envía el lote entero en un pedido al líder de la partición.', { token: tok(t('batch', 'lote'), 'batch', 'acks', C.green) }),
          M('With acks=all the broker answers once the in-sync replicas have the batch; then the future of each record completes.', 'Con acks=all el broker responde cuando las réplicas sincronizadas tienen el lote; ahí se completa el future de cada mensaje.', { token: tok('ack', 'acks', 'send', C.purple) }),
        ];
      case 'groups':
      case 'rebalance': {
        const members = Math.max(1, Math.min(4, Number(state.n) || 2));
        const owner = (k) => 'member' + (k % members);
        const first = M(`Inside the group each partition has one owner: P0 goes to consumer 1.`, `Adentro del grupo cada partición tiene un dueño: P0 va al consumidor 1.`, { token: tok('P0', 'partition0', owner(0), C.green) });
        if (type === 'groups')
          return [
            first,
            M(`The ${members} consumers share the partitions: one member can own several, but no partition has two owners in the group.`, `Los ${members} consumidores se reparten las particiones: un miembro puede tener varias, pero ninguna partición tiene dos dueños en el grupo.`, { token: tok('P2', 'partition2', owner(2), C.green), mark: ['partition1', owner(1)] }),
            M('A second group reads the same three partitions again, with its own assignment and its own bookmarks.', 'Un segundo grupo vuelve a leer las mismas tres particiones, con su propia asignación y sus propios señaladores.', { token: tok(t('group 2', 'grupo 2'), 'partition0', [595, 420], C.purple), add: panel(470, 395, 250, 50) + txt(595, 425, t('group billing: P0 P1 P2', 'grupo billing: P0 P1 P2'), 13, C.purple, 'middle') }),
          ];
        return [
          first,
          M('A new consumer joins: the group coordinator starts a rebalance to share the partitions again.', 'Entra un consumidor nuevo: el coordinador del grupo empieza un rebalanceo para repartir las particiones de nuevo.', { token: tok(t('joins', 'entra'), [720, 300], [595, 300], C.purple), add: card(490, 274, 210, 52, t('New consumer', 'Consumidor nuevo'), t('joining', 'entrando'), C.purple) }),
          M('One partition moves to the new member. While it moves nobody reads it, and its new owner starts at the committed offset.', 'Una partición pasa al miembro nuevo. Mientras se mueve nadie la lee, y su nuevo dueño empieza en el offset confirmado.', { token: tok('P2', 'partition2', [595, 300], C.green) }),
        ];
      }
      case 'offsets':
        return [
          M('poll() returns records and moves the position forward in memory: after reading three, the position is 3.', 'poll() devuelve mensajes y adelanta la posición en memoria: después de leer tres, la posición es 3.', { token: tok(t('position', 'posición'), [slot(0), 215], [slot(3), 215], C.blue) }),
          M('commitSync() saves offset 3, the next record to read, in the internal topic __consumer_offsets.', 'commitSync() guarda el offset 3, el siguiente mensaje a leer, en el tópico interno __consumer_offsets.', { token: tok('commit 3', [slot(3), 215], [595, 380], C.green), add: card(470, 352, 250, 56, '__consumer_offsets', t('group → next offset 3', 'grupo → offset siguiente 3'), C.green) }),
          M('If the consumer restarts, the group resumes at the committed offset, 3, not where the last poll() had arrived.', 'Si el consumidor se reinicia, el grupo sigue en el offset confirmado, 3, no donde había llegado el último poll().', { token: tok(t('restart', 'reinicio'), [595, 380], [slot(3), 215], C.purple) }),
        ];
      case 'replicas':
      case 'durability': {
        const steps = [
          M('The write goes to the leader of the partition, on Broker 1.', 'La escritura va al líder de la partición, en el Broker 1.', { token: tok('E5', [140, 100], 'replica0') }),
          M('The followers fetch from the leader and append the same records, in the same order.', 'Los seguidores le piden al líder y agregan los mismos mensajes, en el mismo orden.', { token: tok('E5', 'replica0', 'replica1', C.blue), mark: ['replica2'] }),
          M('A replica that keeps up stays in the ISR. Readers see a record once every in-sync replica has it: the high watermark.', 'Una réplica que acompaña queda en el ISR. Los lectores ven un mensaje cuando todas las réplicas sincronizadas lo tienen: el high watermark.', { token: tok('E5', 'replica0', 'replica2', C.blue), at: [380, 304] }),
        ];
        if (type === 'replicas') return steps;
        return [
          ...steps,
          M('Broker 3 stops and leaves the ISR. With min.insync.replicas=2, two copies are enough: acks=all writes go on.', 'El Broker 3 se detiene y sale del ISR. Con min.insync.replicas=2 alcanzan dos copias: las escrituras con acks=all siguen.', { add: cross(630, 189), at: [380, 304] }),
          M('If Broker 2 stops too, one copy is left: an acks=all write fails with NotEnoughReplicas instead of risking the record.', 'Si también se detiene el Broker 2, queda una copia: una escritura con acks=all falla con NotEnoughReplicas en vez de arriesgar el mensaje.', { add: cross(385, 189), token: tok('E6', [140, 100], 'replica0', C.red) }),
        ];
      }
      case 'idempotence':
        return [
          M('The idempotent producer numbers each batch: producer ID and sequence 0 for E42.', 'El productor idempotente numera cada lote: ID de productor y secuencia 0 para E42.', { token: tok('E42 · seq 0', 'app', 'sequence') }),
          M('The broker stores it. Its answer is lost, so the producer retries the same batch, with the same sequence.', 'El broker lo guarda. Su respuesta se pierde, así que el productor reintenta el mismo lote, con la misma secuencia.', { token: tok('E42 · seq 0', 'sequence', 'stored', C.green) }),
          M('The broker already has sequence 0 from this producer: it keeps one copy and answers as if it were new.', 'El broker ya tiene la secuencia 0 de este productor: guarda una sola copia y responde como si fuera nuevo.', { token: tok(t('retry · seq 0', 'reintento · seq 0'), 'sequence', 'stored', C.purple), at: 'stored' }),
          M('A second call to send() with the same data is a new record, with a new sequence: deduplicating it needs a business ID.', 'Una segunda llamada a send() con los mismos datos es un mensaje nuevo, con una secuencia nueva: deduplicarlo necesita un ID de negocio.', { token: tok('E42 · seq 1', 'app', 'stored', C.red), at: [380, 389] }),
        ];
      case 'retention':
        return [
          M('The log is split in segments. Retention looks only at closed segments: here 0 to 2. The active one, 3 to 5, still grows.', 'El log está partido en segmentos. La retención mira solo segmentos cerrados: acá 0 a 2. El activo, 3 a 5, todavía crece.', { at: [245, 268] }),
          M('When the closed segment is older than retention.ms, Kafka deletes it whole.', 'Cuando el segmento cerrado es más viejo que retention.ms, Kafka lo borra entero.', { add: [0, 1, 2].map((k) => gone(134 + 69 * k, 127, 59, 43)).join('') + gone(130, 235, 230, 65), at: [245, 268] }),
          M('The log start offset moves to 3, and offsets 3 to 5 keep their numbers: offsets never restart.', 'El inicio del log pasa a 3, y los offsets 3 a 5 conservan sus números: los offsets nunca vuelven a empezar.', { token: tok(t('start 3', 'inicio 3'), [slot(0), 210], [slot(3), 210], C.blue) }),
          M('A group whose bookmark pointed before 3 finds it gone, and auto.offset.reset decides where it starts.', 'Un grupo cuyo señalador apuntaba antes de 3 lo encuentra borrado, y auto.offset.reset decide dónde empieza.', { at: [375, 380] }),
        ];
      case 'compaction':
        return [
          M('The table keeps the latest value of each key: A=30 replaces A=10.', 'La tabla guarda el último valor de cada clave: A=30 reemplaza a A=10.', { token: tok('A=30', [slot(2), lane(127)], 'table', C.green) }),
          M('A record with a null value, a tombstone, removes B from the table.', 'Un mensaje con valor null, un tombstone, borra B de la tabla.', { token: tok('B=null', [slot(3), lane(127)], 'table', C.red) }),
          M('Later the cleaner copies the log without the older values of each key: A=10 and B=20 go, and A=30 keeps offset 2.', 'Más tarde el limpiador copia el log sin los valores viejos de cada clave: se van A=10 y B=20, y A=30 conserva el offset 2.', { add: gone(134, 127, 59, 43) + gone(203, 127, 59, 43), at: [232, 200] }),
          M('The tombstone itself stays for delete.retention.ms, so readers can see the delete, and then it goes too.', 'El tombstone mismo queda durante delete.retention.ms, para que los lectores vean el borrado, y después también se va.', { at: [370, 200] }),
        ];
      case 'delivery':
        return [
          M('The consumer commits the offset first: the group will resume after E1.', 'El consumidor confirma el offset primero: el grupo va a seguir después de E1.', { token: tok('commit', [130, 110], 'first', C.green) }),
          M('It crashes before applying the effect.', 'Se cae antes de aplicar el efecto.', { token: tok('E1', 'first', 'gap'), add: cross(380, 180) }),
          M('After the restart it continues after E1: the effect of E1 never happens. That is at most once.', 'Después del reinicio sigue después de E1: el efecto de E1 nunca ocurre. Eso es como mucho una vez.', { at: [380, 394], mark: ['second'] }),
          M('Effect first and commit after inverts the risk: a crash in between repeats the effect, at least once. Then the effect has to tolerate a repeat.', 'Efecto primero y commit después invierte el riesgo: una caída en el medio repite el efecto, al menos una vez. Entonces el efecto tiene que tolerar una repetición.', { at: 'second' }),
        ];
      case 'transactions':
      case 'capstone':
        return [
          M('The processor reads E1 from the input log, inside a transaction.', 'El procesador lee E1 del log de entrada, adentro de una transacción.', { token: tok('E1', 'input', 'tx') }),
          M('It writes its output, still invisible to read_committed readers.', 'Escribe su salida, todavía invisible para los lectores read_committed.', { token: tok(t('output', 'salida'), 'tx', 'output', C.purple) }),
          M('In the same transaction it writes the next input offset, 1, as the durable bookmark of the group.', 'En la misma transacción escribe el offset de entrada siguiente, 1, como señalador durable del grupo.', { token: tok('next = 1', 'tx', 'commit', C.blue) }),
          M('Commit makes the output and the bookmark visible together; abort discards both together. Aborted records stay on disk, and read_committed skips them.', 'El commit hace visibles juntos la salida y el señalador; el abort descarta los dos juntos. Los mensajes abortados quedan en disco, y read_committed los saltea.', { at: 'tx', mark: ['output', 'commit'] }),
        ];
      case 'schema':
        return [
          M('A record written with schema v1 carries amount as a string.', 'Un mensaje escrito con el esquema v1 lleva amount como texto.', { token: tok('{ amount }', 'writer', 'reader') }),
          M('Reader v2 adds currency with a default, ARS: the old record still reads, and currency takes the default. That is backward compatible.', 'El lector v2 agrega currency con un valor por defecto, ARS: el mensaje viejo se sigue leyendo, y currency toma el valor por defecto. Eso es compatible hacia atrás.', { at: 'reader', mark: ['reader'] }),
          M('A new field without a default would leave old records without a value for it: the checker answers INCOMPATIBLE.', 'Un campo nuevo sin valor por defecto dejaría a los mensajes viejos sin valor para él: el verificador responde INCOMPATIBLE.', { at: [380, 340] }),
        ];
      case 'connect':
        return [
          M('The task of the connector reads a new line of the file.', 'La tarea del conector lee una línea nueva del archivo.', { token: tok('line 1', [95, 268], 'task') }),
          M('The converter turns the data into bytes for Kafka.', 'El convertidor transforma los datos en bytes para Kafka.', { token: tok('line 1', 'task', 'converter', C.purple) }),
          M('The worker writes the record to the topic like any producer, and saves how far it read the file as a source offset.', 'El worker escribe el mensaje en el tópico como cualquier productor, y guarda hasta dónde leyó el archivo como offset de origen.', { token: tok(t('record', 'mensaje'), 'converter', [665, 268], C.green) }),
          M('The connector and its task have separate states: a task can be FAILED while the connector is RUNNING. Check both.', 'El conector y su tarea tienen estados separados: una tarea puede estar FAILED mientras el conector está RUNNING. Mirá los dos.', { at: 'connector', mark: ['connector', 'task'] }),
        ];
      case 'outbox':
        return [
          M('One database transaction writes the order row and its event row in the outbox: both or neither.', 'Una transacción de la base escribe la fila del pedido y la fila de su evento en el outbox: las dos o ninguna.', { mark: ['order', 'outbox'], at: 'outbox' }),
          M('The relay reads the pending rows of the outbox.', 'El relay lee las filas pendientes del outbox.', { token: tok('event-42', 'outbox', [490, 279]) }),
          M('It publishes each one to Kafka, and then marks it as sent.', 'Publica cada una en Kafka, y después la marca como enviada.', { token: tok('E42', [490, 279], [670, 279], C.green) }),
          M('If it crashes between publishing and marking, it publishes the row again: the stable event ID lets readers drop the copy.', 'Si se cae entre publicar y marcar, vuelve a publicar la fila: el ID estable del evento les permite a los lectores descartar la copia.', { token: tok('E42', [490, 279], [670, 279], C.red), at: [380, 392] }),
        ];
      case 'streams':
        return [
          M('A record with key A arrives from the input stream.', 'Llega un mensaje con clave A desde el flujo de entrada.', { token: tok('A', [107, 200], 'store') }),
          M('The topology adds one to the count of A in its local state store.', 'La topología le suma uno a la cuenta de A en su state store local.', { at: 'store', mark: ['store'] }),
          M('The new count goes out as an update of the table: A → 2.', 'La cuenta nueva sale como una actualización de la tabla: A → 2.', { token: tok('A → 2', 'store', [652, 200], C.green) }),
          M('Every change of the store is also written to a changelog topic, so another instance can rebuild the store.', 'Cada cambio del store también se escribe en un tópico changelog, así otra instancia puede reconstruir el store.', { token: tok('A → 2', 'store', 'changelog', C.blue) }),
        ];
      case 'windows':
        return [
          M('A record with event time 12 s belongs to the window [10, 20): stream time moves to 12.', 'Un mensaje con hora de evento 12 s pertenece a la ventana [10, 20): el tiempo del flujo pasa a 12.', { token: tok('t = 12s', [380, 342], [375, 190]) }),
          M('A record at 4 s comes late, but [0, 10) is still open: it closes at its end, 10 s, plus the grace, 5 s.', 'Un mensaje a los 4 s llega tarde, pero [0, 10) sigue abierta: cierra en su final, 10 s, más la tolerancia, 5 s.', { token: tok('t = 4s', [380, 342], [155, 190], C.purple) }),
          M('A record at 30 s moves stream time to 30: [0, 10) and [10, 20) close.', 'Un mensaje a los 30 s lleva el tiempo del flujo a 30: [0, 10) y [10, 20) se cierran.', { token: tok('t = 30s', [380, 342], [595, 190], C.green), add: gone(55, 135, 205, 98) + gone(275, 135, 205, 98) }),
          M('A record at 2 s that arrives now is dropped: its window already closed.', 'Un mensaje a los 2 s que llega ahora se descarta: su ventana ya se cerró.', { token: tok('t = 2s', [380, 342], [155, 190], C.red), add: cross(155, 260) }),
        ];
      case 'security':
        return [
          M('writer authenticates with SASL. Authentication says who is asking.', 'writer se autentica con SASL. La autenticación dice quién pide.', { token: tok('User:writer', [120, 215], 'acl') }),
          M('The ACL gives writer WRITE on the topic: the write is allowed.', 'La ACL le da WRITE sobre el tópico a writer: la escritura se permite.', { token: tok('WRITE', 'acl', [640, 215], C.green) }),
          M('reader authenticates too, but has only READ: its write is denied with TopicAuthorizationException.', 'reader también se autentica, pero solo tiene READ: su escritura se rechaza con TopicAuthorizationException.', { token: tok('User:reader', [120, 215], 'acl', C.red), add: cross(515, 215) }),
          M('Encryption is a separate setting: this lab uses SASL with no TLS, so passwords travel in clear inside the Docker network.', 'El cifrado es una configuración aparte: este lab usa SASL sin TLS, así que las contraseñas viajan en claro adentro de la red de Docker.', { at: [380, 364] }),
        ];
      case 'metrics':
        return [
          M('Producers write 1000 events per second.', 'Los productores escriben 1000 eventos por segundo.', { token: tok('1000/s', [160, 237], [380, 237]) }),
          M('Consumers read 800 per second.', 'Los consumidores leen 800 por segundo.', { token: tok('800/s', [380, 237], [590, 237], C.green) }),
          M('The difference stays in the log: the lag grows by 200 records each second.', 'La diferencia queda en el log: el lag crece 200 mensajes por segundo.', { at: [380, 311] }),
          M('Lag in records tells how far behind the group is; divided by how fast it drains, it tells how long it needs to catch up.', 'El lag en mensajes dice cuán atrasado está el grupo; dividido por la velocidad a la que baja, dice cuánto tarda en ponerse al día.', { at: [380, 330] }),
        ];
      case 'console':
        return [
          M('The console reads with the same Admin and consumer APIs as the command line.', 'La consola lee con las mismas APIs de Admin y de consumidor que la línea de comandos.', { token: tok(t('read', 'leer'), 'browser', 'cluster', C.green) }),
          M('In read-only mode the console itself refuses to create, delete or change: it answers 405.', 'En modo de solo lectura la consola misma se niega a crear, borrar o cambiar: responde 405.', { token: tok(t('delete', 'borrar'), 'browser', 'console', C.red), add: cross(232, 165) }),
          M('A script with the same credentials goes around the console: what it may do is decided by the ACLs of the broker.', 'Un script con las mismas credenciales pasa por fuera de la consola: lo que puede hacer lo deciden las ACL del broker.', { token: tok(t('write', 'escribir'), 'script', 'cluster', C.purple) }),
        ];
      case 'spring':
        return [
          M('The controller receives POST /orders/order-42 and hands the event to KafkaTemplate.send(), with order-42 as key.', 'El controlador recibe POST /orders/order-42 y le pasa el evento a KafkaTemplate.send(), con order-42 como clave.', { token: tok('order-42', 'http', 'template') }),
          M('The broker acknowledges the record, with its partition and offset; only then does the controller answer 202.', 'El broker confirma el mensaje, con su partición y su offset; recién ahí el controlador responde 202.', { token: tok('order-42', 'template', 'topic', C.green) }),
          M('The @KafkaListener of the group spring-kitchen receives it.', 'El @KafkaListener del grupo spring-kitchen lo recibe.', { token: tok('order-42', 'topic', 'listener', C.purple) }),
          M('When the listener returns, the container commits the next offset: acknowledged, received and committed are three different moments.', 'Cuando el listener termina, el contenedor confirma el offset siguiente: confirmado, recibido y commiteado son tres momentos distintos.', { token: tok('commit', 'listener', 'commit', C.blue) }),
        ];
      default:
        return [];
    }
  }
  return { render, animation, murmur2, palette, themes: Object.keys(PALETTES) };
})();

/* The tips of the checkpoints: one animation per question, drawn and moved by assets/tips.js.
   KAFKA_TIPS[id] = [cut, step, step, ...], and a step is [spanish, english, changes]: changes maps the
   name of a piece to the piece, or to null to take it away, over what the step before left. The first
   "cut" steps are the tip: they show how the thing works with other data than the question, name no
   option and stop before the consequence. The rest is shown only after the right answer.
   KAFKA_TIP_OF says which animation each question of a checkpoint has, in the order of the lesson. */
(() => {
  const { B, L, R, A, X, row, tray, chain, opts, Q, H } = window.KAFKA_TIP_KIT, D = (window.KAFKA_TIPS = {});
  window.KAFKA_TIP_OF = {
    'before-you-start': ['map-not-land', 'own-topic', 'your-word'],
    'start': ['inside-name', 'volumes', 'two-hats'],
    'event-log': ['read-stays', 'past-tense', 'still-there'],
    'record': ['same-key', 'take-a-number', 'business-id'],
    'partitions': ['order-scope', 'offset-place', 'more-lanes'],
    'keys-order': ['old-stay', 'key-order', 'which-key'],
    'producer': ['send-receipt', 'truck-leaves', 'no-answer'],
    'producer-java': ['ignored-slip', 'slow-callback', 'threads'],
    'consumer-groups': ['one-partition', 'two-teams', 'one-owner'],
    'offsets': ['next-page', 'lag-def', 'reset-when'],
    'consumer-loop': ['threads', 'poll-late', 'seek'],
    'rebalances': ['poll-late', 'who-tracks', 'new-protocol'],
    'replication': ['factor', 'in-sync', 'one-basket'],
    'durability': ['min-low', 'who-asks-min', 'receipt-limit'],
    'errors-retries': ['keep-trying', 'two-gates', 'stuck'],
    'retention': ['no-way-back', 'whole-boxes', 'first-moves'],
    'compaction': ['tombstone', 'cleaner-later', 'both-brooms'],
    'delivery': ['commit-after', 'commit-first', 'set-aside'],
    'idempotence': ['two-sends', 'how-recognize', 'id-and-effect'],
    'transactions': ['one-box', 'read-committed', 'fencing'],
    'schemas': ['backward-name', 'fill-gap', 'mail-carrier'],
    'connect': ['open-shop', 'connect-state', 'converter'],
    'connect-deploy': ['connect-failover', 'tasks-max', 'skipped'],
    'cdc-outbox': ['outbox', 'crash-window', 'relay-again'],
    'streams': ['changelog', 'where-runs', 'rekey'],
    'streams-state': ['result-type', 'late-rename', 'global-table'],
    'time-windows': ['stream-time', 'still-open', 'join-triggers'],
    'streams-internals': ['spare-instance', 'standby', 'thread-falls'],
    'security': ['badge', 'postcard', 'read-only-list'],
    'operations': ['hot-key', 'what-they-feel', 'narrow-pipe'],
    'admin-console': ['lock-on-door', 'three-lags', 'browse'],
    'admin-cli': ['new-group', 'partition-count', 'news-spreads'],
    'testing': ['plug-shape', 'test-driver', 'unit-or-not'],
    'deploy-clients': ['one-partition', 'static-member', 'client-id'],
    'capstone': ['txn-limit', 'read-committed', 'what-proved'],
    'spring-java': ['receipt-limit', 'when-noted', 'stop-or-skip'],
  };
  {
    const PROD = ["productor", "producer"], OVEN = ["horno-7", "oven-7"], OVEN9 = ["horno-9", "oven-9"];
    const log = (k, y, name, w = 290, x = 330) => ({ ["l" + k]: L(x, y, w, 46), ["n" + k]: X(x - 10, y + 28, name, "", "end") });
    const three = { ...log(0, 14, "P0"), ...log(1, 84, "P1"), ...log(2, 154, "P2") };
    const at = (y, i, w = 36) => [340 + i * (w + 5), y + 10];
    const rec = (y, i, name, cls, w) => R(...at(y, i, w), name, cls, w);
    const five = down => Object.fromEntries([0, 1, 2, 3, 4].map(i => ["k" + i, B(15 + i * 124, 70, 112, 56, "broker " + (i + 1), i < down ? "off" : "ok", i < down ? ["caído", "down"] : i === 4 ? ["líder", "leader"] : ["al día", "up to date"])]));
    const trio = down => Object.fromEntries([0, 1, 2, 3, 4].map(i => ["k" + i, i > 2 ? null : B(100 + i * 155, 70, 140, 56, "broker " + (i + 1), i < down ? "off" : "ok", i < down ? ["caído", "down"] : ["al día", "up to date"])]));
    const minTip = [
      ["Cinco copias de una partición. El tópico pide un mínimo de tres al día para aceptar escrituras con acks=all.", "Five copies of a partition. The topic asks for at least three up to date to accept writes with acks=all.", { ...five(0), m: X(320, 40, ["mínimo: 3 · al día: 5", "minimum: 3 · up to date: 5"], "big") }],
      ["Se cae un broker. Quedan cuatro, y cuatro es más que tres.", "One broker goes down. Four remain, and four is more than three.", { ...five(1), m: X(320, 40, ["mínimo: 3 · al día: 4", "minimum: 3 · up to date: 4"], "big") }],
      ["La cuenta es siempre la misma: cuántas quedan al día, contra el mínimo. Hacela con los números de la pregunta.", "The count is always the same: how many are still up to date, against the minimum. Do it with the numbers of the question.", { r: X(320, 165, ["¿quedan al día ≥ mínimo?", "up to date ≥ minimum?"], "big hot") }],
    ];
    const copies = (n, extra = {}) => {
      const out = {}; ["A", "B", "C"].forEach((c, k) => { const y = 14 + k * 70; Object.assign(out, { ["b" + c]: B(15, y, 150, 46, (k ? ["follower ", "follower "] : ["líder ", "leader "]).map(s => s + c), (extra[c] || "")), ["w" + c]: L(180, y, 300, 46) }); for (let i = 0; i < 6; i++) out[c + i] = i < n[k] ? R(190 + i * 41, y + 10, i, extra["r" + c] || "") : null; }); return out;
    };
    const temps = (list, y = 50) => Object.fromEntries(list.map((n, i) => ["t" + i, n && R(30 + i * 97, y, n[0], n[1] || "", 90)]));
    const O7 = v => ["h7 = " + v, "o7 = " + v], O9 = v => ["h9 = " + v, "o9 = " + v];
    D["key-order"] = [3,
      ["El productor toma la clave del mensaje y saca un número de ella.", "The producer takes the key of the record and works out a number from it.", { ...three, p: B(20, 84, 110, 46, PROD), r1: R(35, 140, OVEN, "hot", 80) }],
      ["Con ese número y la cantidad de particiones hace una cuenta. El resto dice adónde va.", "With that number and the count of partitions it does a sum. The remainder says where it goes.", { c: B(150, 84, 125, 46, ["número 14", "number 14"], "gold", ["14 entre 3: resto 2", "14 by 3: rest 2"]), r1: rec(154, 0, OVEN, "hot", 80) }],
      ["Llega otro mensaje con la misma clave. ¿Qué número sale, y qué resto da?", "Another record comes with the same key. Which number comes out, and which remainder?", { r2: R(35, 140, OVEN, "hot", 80) }],
      ["Los mismos: cae en la misma partición, detrás del primero. Así quedan en orden entre ellos.", "The same ones: it lands in the same partition, behind the first. That keeps them in order.", { r2: rec(154, 1, OVEN, "hot", 80) }],
      ["Otra clave puede dar otra partición. Entre dos particiones no hay ningún orden.", "Another key may give another partition. Between two partitions there is no order at all.", { r3: rec(14, 0, OVEN9, "", 80), c: B(150, 84, 125, 46, ["número 9", "number 9"], "gold", ["9 entre 3: resto 0", "9 by 3: rest 0"]) }],
    ];
    D["order-scope"] = [3,
      ["Dos puertas de un depósito, cada una con su propio cuaderno. Quien entra se anota abajo del último.", "Two doors of a warehouse, each with its own notebook. Whoever comes in signs below the last one.", { ...log(0, 40, ["cuaderno 0", "book 0"]), ...log(1, 130, ["cuaderno 1", "book 1"]), a0: rec(40, 0, "Ana"), a1: rec(40, 1, "Leo") }],
      ["En el otro cuaderno también se anotan, a su propio ritmo.", "In the other book people sign too, at its own pace.", { b0: rec(130, 0, "Eva"), b1: rec(130, 1, "Tom"), b2: rec(130, 2, "Sol") }],
      ["Alguien lee los dos cuadernos. ¿Puede saber si Leo entró antes que Eva? ¿Y si Leo entró antes que Ana?", "Someone reads both books. Can they tell whether Leo came in before Eva? And whether Leo came in before Ana?", { v: B(30, 84, 110, 46, ["quien lee", "reader"], "hot"), x0: A(145, 100, 225, 70), x1: A(145, 116, 225, 146), a1: rec(40, 1, "Leo", "gold") }],
      ["Solo lo segundo. Adentro de una partición el orden es seguro; entre particiones no existe.", "Only the second. Inside one partition the order is certain; between partitions there is none.", { a0: rec(40, 0, "Ana", "ok"), a1: rec(40, 1, "Leo", "ok") }],
    ];
    D["offset-place"] = [2,
      ["Cada mensaje que entra recibe el número siguiente. Acá ya van tres.", "Each record that comes in gets the next number. Three are in so far.", { ...log(0, 40, "P0"), ...log(1, 130, "P1"), ...row("a", 340, 50, ["0", "1", "2"]) }],
      ["Ahora un mensaje del mismo tópico entra en la otra partición, que está vacía. ¿Qué número recibe?", "Now a record of the same topic goes into the other partition, which is empty. Which number does it get?", { b0: R(120, 140, "?", "hot"), x: A(165, 153, 285, 153) }],
      ["El 0: cada partición cuenta por su lado. El offset es un lugar adentro de una partición.", "Number 0: each partition counts on its own. The offset is a place inside one partition.", { b0: rec(130, 0, "0", "ok"), x: null }],
      ["Por eso hay dos mensajes con offset 0. Para nombrar uno hacen falta tópico, partición y offset.", "So there are two records with offset 0. To name one you need topic, partition and offset.", { a0: R(340, 50, "0", "ok") }],
    ];
    D["partition-count"] = [3,
      ["Un tópico con tres particiones. Cada una guarda sus mensajes, con sus números.", "A topic with three partitions. Each one keeps its records, with their numbers.", { ...log(0, 4, "P0"), ...log(1, 57, "P1"), ...log(2, 110, "P2"), ...row("a", 340, 14, ["0", "1", "2"]), ...row("b", 340, 67, ["0", "1"]), ...row("c", 340, 120, ["0", "1", "2", "3"]) }],
      ["Agregar una es fácil: aparece un log vacío, y nada de lo que había se mueve.", "Adding one is easy: an empty log appears, and nothing that was there moves.", { ...log(3, 163, "P3") }],
      ["Ahora imaginá sacar P1. ¿Adónde van sus mensajes? ¿Con qué número? ¿Y los señaladores que apuntaban ahí?", "Now imagine taking P1 away. Where do its records go? With which number? And the bookmarks that pointed there?", { b0: R(340, 67, "0", "bad"), b1: R(381, 67, "1", "bad"), q: X(150, 85, "?", "big") }],
      ["No hay respuesta que respete el orden, así que Kafka no deja achicar. Se crea otro tópico y se copian los datos.", "No answer keeps the order, so Kafka does not let you go down. You create another topic and copy the data.", { q: X(150, 85, ["no se puede", "not allowed"], "big bad") }],
    ];
    D["min-low"] = [3, ...minTip,
      ["Tres copias y un mínimo de dos. Caen dos y queda una: el productor recibe NotEnoughReplicas.", "Three copies and a minimum of two. Two fall and one remains: the producer gets NotEnoughReplicas.", { ...trio(2), m: X(320, 40, ["mínimo: 2 · al día: 1", "minimum: 2 · up to date: 1"], "big"), r: X(320, 165, ["1 < 2: se rechaza", "1 < 2: rejected"], "big bad") }],
      ["Leer sigue funcionando. El mínimo solo frena las escrituras con acks=all.", "Reading still works. The minimum only stops writes with acks=all.", { r: X(320, 165, ["escribir: no · leer: sí", "writing: no · reading: yes"], "big") }],
    ];
    D["in-sync"] = [3,
      ["Tres copias de una partición. El líder tiene seis mensajes, y los otros dos le van pidiendo.", "Three copies of a partition. The leader has six records, and the other two keep asking it for them.", copies([6, 5, 5])],
      ["B pide seguido y alcanza al líder. C dejó de pedir hace un buen rato y se quedó en tres.", "B asks often and catches up with the leader. C stopped asking a good while ago and stayed at three.", copies([6, 6, 3], { C: "dim" })],
      ["Kafka lleva una lista de las copias en las que confía. ¿A quién anotarías? ¿El líder se cuenta a sí mismo?", "Kafka keeps a list of the copies it trusts. Who would you write down? Does the leader count itself?", { q: X(560, 110, "?", "big hot") }],
      ["Las que están al día con el líder, y él también: A y B. Esa lista es el ISR.", "The ones up to date with the leader, and the leader too: A and B. That list is the ISR.", { ...copies([6, 6, 3], { A: "ok", B: "ok", C: "off" }), q: X(560, 110, "ISR: A, B", "big ok") }],
      ["Si C vuelve a pedir y se pone al día, entra de nuevo.", "If C asks again and catches up, it comes back in.", { ...copies([6, 6, 6], { A: "ok", B: "ok", C: "ok" }), q: X(560, 110, "ISR: A, B, C", "big ok") }],
    ];
    D["tombstone"] = [3,
      ["Un tópico compactado: de cada horno queda el último valor.", "A compacted topic: the last value of each oven stays.", { w: L(20, 40, 600, 46), ...temps([[O7(210)], [O9(195)]]) }],
      ["El horno 7 se vendió, y su clave tiene que irse. Pero el limpiador nunca saca el último valor de una clave.", "Oven 7 was sold, and its key has to go. But the cleaner never takes out the last value of a key.", { t0: R(30, 50, O7(210), "bad", 90), c: B(20, 130, 120, 46, ["limpiador", "cleaner"], "gold") }],
      ["Lo único que se puede hacer es escribir otro. ¿Qué valor diría «acá ya no hay nada»?", "The only thing you can do is write another one. Which value would say “there is nothing here any more”?", { t2: R(224, 50, ["h7 = ?", "o7 = ?"], "hot", 90) }],
      ["Un null. Ese mensaje es un tombstone: le avisa al limpiador que saque la clave.", "A null. That record is a tombstone: it tells the cleaner to remove the key.", { t2: R(224, 50, ["h7 = null", "o7 = null"], "gold", 90) }],
      ["El valor viejo se va. El tombstone queda un tiempo más, para que los lectores lleguen a verlo, y después se va también.", "The old value goes. The tombstone stays a while longer, so that readers get to see it, and then it goes too.", { t0: null, z: X(269, 105, "delete.retention.ms", "sm") }],
    ];
    D["new-group"] = [3,
      ["Un tópico ya tiene cinco mensajes. Llega un grupo que ya había leído hasta el 2: sigue en el 3, donde está su señalador.", "A topic already has five records. A group that had read up to 2 comes: it carries on at 3, where its bookmark is.", { l: L(100, 60, 480, 46), ...row("a", 110, 70, ["0", "1", "2", "3", "4"], "", 48), g: X(294, 50, ["señalador", "bookmark"], "hot") }],
      ["Ahora llega un grupo nuevo. No tiene señalador, así que tiene que elegir un lado del log.", "Now a new group comes. It has no bookmark, so it has to choose one side of the log.", { g: null, c: B(260, 150, 130, 46, ["grupo nuevo", "new group"], "gold"), x1: A(255, 160, 140, 112), x2: A(395, 160, 400, 112) }],
      ["Existe una opción que se llama --from-beginning. Si hace falta pedirlo, ¿qué pasa cuando nadie lo pide?", "There is an option called --from-beginning. If you have to ask for it, what happens when nobody does?", { x1: A(255, 160, 140, 112, "gold"), z: X(120, 185, "--from-beginning", "gold") }],
      ["Empieza por el final: auto.offset.reset vale latest. Los cinco que ya estaban no aparecen.", "It starts at the end: auto.offset.reset is latest. The five that were already there do not show.", { x1: null, z: null, x2: A(395, 160, 400, 112, "ok"), ...row("a", 110, 70, ["0", "1", "2", "3", "4"], "dim", 48) }],
      ["Ve solo lo que llega después.", "It sees only what comes afterwards.", { a5: R(375, 70, "5", "ok", 48), a6: R(428, 70, "6", "ok", 48) }],
    ];
  }
  {
    const PROD = ["productor", "producer"], CONS = ["consumidor", "consumer"], COORD = ["coordinador", "coordinator"];
    const truck = (n, cls = "") => ({ t: L(200, 60, 280, 60, cls), tn: X(340, 50, ["camión: un batch", "truck: one batch"], ""), ...Object.fromEntries([0, 1, 2, 3, 4].map(i => ["c" + i, i < n ? R(212 + i * 53, 77, "r" + (i + 1), "hot", 46) : null])) });
    const own = (who, n, np) => ({ ...Object.fromEntries([0, 1, 2].map(i => ["p" + i, i < np ? B(400, 20 + i * 62, 130, 44, "P" + i) : null])), ...Object.fromEntries([0, 1, 2].map(i => ["c" + i, i < n ? B(70, 20 + i * 62, 160, 44, ["consumidor " + (i + 1), "consumer " + (i + 1)], who.includes(i) ? "ok" : "dim", who.includes(i) ? "" : ["espera", "waits"]) : null])), ...Object.fromEntries([0, 1, 2].map(i => ["x" + i, i < np ? A(395, 42 + i * 62, 236, 42 + who[i] * 62) : null])) });
    const work = (n, cls, mark) => ({ ...tray("r", 80, ["10", "11", "12", "13"].map((x, i) => x + (i < n ? "|" + x + "|" + cls : ""))), k: X(94 + mark * 53, 70, ["señalador", "bookmark"], "hot") });
    const beat = (n, cls) => Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(i => ["h" + i, i < n ? R(130 + i * 66, 52, "♥", cls, 40) : null]));
    const kbox = (o, m, cls) => ({ k: L(180, 40, 280, 130, cls), kn: X(320, 30, ["una transacción", "one transaction"], cls), o: B(200, 58, 240, 42, ["salida", "output"], o), m: B(200, 112, 240, 42, ["señalador de entrada", "input bookmark"], m) });
    D["truck-leaves"] = [3,
      ["Si el camión saliera solo cuando está lleno, en una noche tranquila una caja esperaría horas.", "If the truck left only when full, on a quiet night one box would wait for hours.", { ...truck(1), ...H(["solo lleno", "only when full"]) }],
      ["Si saliera solo a una hora fija, un camión lleno esperaría sin motivo.", "If it left only at a fixed time, a full truck would wait for nothing.", { ...truck(5), ...H(["solo a horario", "only on schedule"]) }],
      ["Hacen falta las dos reglas. ¿Cómo las combinarías?", "You need both rules. How would you combine them?", { ...H(["¿cuándo sale?", "when does it leave?"]), ...Q("?") }],
      ["La que se cumpla primero: batch.size o linger.ms. flush() y close() lo hacen salir ya.", "Whichever comes first: batch.size or linger.ms. flush() and close() make it leave now.", { ...H(["lo que pase primero", "whichever comes first"], "ok"), ...Q("batch.size | linger.ms", "ok") }],
    ];
    D["send-receipt"] = [2,
      ["Dejás un paquete en el correo. Te dan un talón al instante.", "You leave a parcel at the post office. You get a slip right away.", chain([["tu código", "your code"], ["talón", "slip", "gold", "Future"], ["en camino", "on its way", "dim"]])],
      ["Tener el talón no dice que llegó. ¿Cómo te enterás, sin quedarte parado en el mostrador por cada paquete?", "Having the slip does not say it arrived. How do you find out, without standing at the counter for each parcel?", Q("?")],
      ["Que te avisen: el callback de send(). O preguntás con el talón: get() sobre el Future, que te deja esperando.", "They let you know: the callback of send(). Or you ask with the slip: get() on the Future, which keeps you waiting.", { ...chain([["tu código", "your code"], ["talón", "slip", "gold", "Future"], ["guardado", "stored", "ok"]]), ...Q("callback | get()", "ok") }],
    ];
    D["one-partition"] = [2,
      ["Un grupo de tres con dos particiones. Cada partición tiene un solo dueño adentro del grupo, así que uno queda mirando.", "A group of three with two partitions. Each partition has a single owner inside the group, so one is left watching.", own([0, 1], 3, 2)],
      ["Hacé la misma cuenta con los números de la pregunta. ¿Y para qué sirve el que sobra?", "Do the same sum with the numbers of the question. And what is the spare one good for?", Q("?", "hot", 205)],
      ["Con una partición, trabaja uno. El otro espera, y toma su lugar si el primero falla.", "With one partition, one works. The other waits, and takes its place if the first one fails.", { ...own([0], 2, 1), q: null }],
    ];
    D["reset-when"] = [3,
      ["Un grupo vuelve después de una pausa. Tiene su señalador en el 4, así que sigue en el 4.", "A group comes back after a break. It has its bookmark at 4, so it carries on at 4.", { ...tray("r", 80, ["2", "3", "4", "5", "6"]), k: X(200, 70, ["señalador", "bookmark"], "ok") }],
      ["Este otro nunca confirmó nada: no hay señalador.", "This other one never committed anything: there is no bookmark.", { k: null, ...H(["grupo nuevo, sin señalador", "new group, no bookmark"], "gold") }],
      ["Y este apunta al 1, que la retention ya borró. ¿Quién de los tres necesita que alguien le diga dónde empezar?", "And this one points to 1, which retention already deleted. Which of the three needs someone to say where to start?", { ...H(["señalador en 1, ya borrado", "bookmark at 1, already deleted"], "bad"), ...Q("?") }],
      ["Los dos últimos. auto.offset.reset actúa solo si no hay señalador o si apunta afuera de lo que queda.", "The last two. auto.offset.reset acts only when there is no bookmark or it points outside of what is left.", Q("auto.offset.reset", "ok")],
    ];
    D["commit-first"] = [3,
      ["El consumidor recibe del 10 al 13, y anota enseguida que va por el 14.", "The consumer gets 10 to 13, and notes at once that it is at 14.", work(0, "", 4)],
      ["Empieza a trabajar. Termina dos y se cae.", "It starts working. It finishes two and crashes.", { ...work(2, "ok", 4), ...H(["se cae acá", "crashes here"], "bad") }],
      ["El que lo reemplaza mira el señalador. ¿Desde dónde sigue? ¿Qué pasa con el 12 y el 13?", "Its replacement looks at the bookmark. Where does it carry on from? What happens to 12 and 13?", Q("?")],
      ["Sigue en el 14. El 12 y el 13 no los hace nadie: at-most-once.", "It carries on at 14. Nobody does 12 and 13: at most once.", { r2: R(176, 90, "12", "bad", 48), r3: R(229, 90, "13", "bad", 48), ...Q(["perdidos", "lost"], "bad") }],
    ];
    D["commit-after"] = [3,
      ["El consumidor recibe del 10 al 13. Primero trabaja; anotar, anota al final.", "The consumer gets 10 to 13. It works first; it only notes at the end.", work(0, "", 0)],
      ["Termina los cuatro, y se cae justo antes de anotar.", "It finishes all four, and crashes right before noting it.", { ...work(4, "ok", 0), ...H(["se cae acá", "crashes here"], "bad") }],
      ["El que lo reemplaza mira el señalador, que sigue en el 10. ¿Qué va a hacer?", "Its replacement looks at the bookmark, still at 10. What will it do?", Q("?")],
      ["Los cuatro de nuevo: at-least-once. Por eso el trabajo tiene que aguantar repetirse sin hacer daño.", "All four again: at least once. That is why the work has to stand being repeated with no harm.", { ...work(4, "gold", 0), ...Q(["repetidos", "repeated"], "ok") }],
    ];
    D["poll-late"] = [3,
      ["Un consumidor da dos señales de vida: el heartbeat, que manda un hilo aparte, y el poll(), que lo hace tu código.", "A consumer gives two signs of life: the heartbeat, sent by a separate thread, and poll(), done by your code.", { ...beat(7, "ok"), n1: X(115, 70, ["heartbeat", "heartbeat"], "", "end"), n2: X(115, 128, "poll()", "", "end"), p0: R(130, 110, "poll", "ok", 50) }],
      ["Tu código está procesando, y tarda. El heartbeat sigue como si nada.", "Your code is processing, and it takes long. The heartbeat goes on as usual.", { w: B(190, 101, 380, 44, ["procesando", "processing"], "gold") }],
      ["Hay un límite para el tiempo entre dos poll(). ¿Cuál de las dos señales delata que está trabado?", "There is a limit for the time between two poll() calls. Which of the two signs gives it away?", { m: L(430, 92, 4, 62, "bad"), mn: X(432, 172, ["límite: 5 min", "limit: 5 min"], "bad"), q: X(200, 190, "?", "big hot") }],
      ["El poll(): pasó max.poll.interval.ms. Sale del grupo, sus particiones van a otro y su commit falla.", "poll(): max.poll.interval.ms went by. It leaves the group, its partitions go to someone else and its commit fails.", { q: X(200, 190, ["fuera del grupo", "out of the group"], "big bad") }],
      ["Se arregla pidiendo menos mensajes por vez, o con un límite más largo.", "You fix it by asking for fewer records at a time, or with a longer limit.", { q: X(200, 190, "max.poll.records ↓", "big ok") }],
    ];
    D["static-member"] = [3,
      ["Un consumidor se reinicia por una versión nueva. Se va, y sus particiones pasan a otro.", "A consumer restarts for a new version. It leaves, and its partitions go to another one.", chain([["se va", "leaves", "bad"], ["reparto", "reshuffle", "gold"], ["vuelve", "comes back", "ok"], ["reparto", "reshuffle", "gold"]])],
      ["Vuelve en veinte segundos, pero el coordinador lo toma por uno nuevo, y reparte otra vez.", "It is back in twenty seconds, but the coordinator takes it for a new one, and deals again.", H(["dos repartos por un reinicio", "two reshuffles for one restart"], "bad")],
      ["¿Qué tendría que traer para que lo reconozcan y le guarden el lugar un rato?", "What would it have to bring so that they recognize it and keep its place for a while?", Q("?")],
      ["Un nombre fijo: group.instance.id. Si vuelve dentro del session timeout, recupera sus particiones sin reparto.", "A fixed name: group.instance.id. If it is back within the session timeout, it gets its partitions back with no reshuffle.", { ...chain([["se va", "leaves"], ["le guardan el lugar", "place kept", "ok"], ["vuelve", "comes back", "ok"]]), b3: null, a2: null, ...H("group.instance.id", "ok"), q: null }],
    ];
    D["threads"] = [3,
      ["Un productor es un buzón: muchas manos pueden dejar cartas a la vez.", "A producer is a mailbox: many hands can drop letters at the same time.", { p: B(60, 80, 200, 60, PROD, "", ["un buzón", "a mailbox"]) }],
      ["Un consumidor tiene un señalador y una conversación con el grupo. Es un libro abierto en una página.", "A consumer has a bookmark and a conversation with the group. It is a book open at one page.", { c: B(380, 80, 200, 60, CONS, "", ["un libro abierto", "an open book"]) }],
      ["Dos personas pasan las páginas del mismo libro a la vez. ¿Cuál de los dos se puede compartir?", "Two people turn the pages of the same book at once. Which of the two can be shared?", Q("?")],
      ["El productor, entre todos los hilos. El consumidor, no: desde otro hilo solo se puede llamar a wakeup().", "The producer, among all the threads. The consumer, no: from another thread you can only call wakeup().", { p: B(60, 80, 200, 60, PROD, "ok", ["se comparte", "shared"]), c: B(380, 80, 200, 60, CONS, "bad", ["un solo hilo", "one thread"]), q: null }],
    ];
    D["read-committed"] = [3,
      ["Un log con mensajes de varias transacciones. A se confirmó. X se canceló. N va sin transacción.", "A log with records of several transactions. A was committed. X was cancelled. N goes with no transaction.", tray("r", 80, ["A||ok", "X||bad", "N", "A||ok", "O||gold", "N"], { w: 60 })],
      ["O pertenece a una que sigue abierta: todavía no se sabe cómo termina.", "O belongs to one that is still open: nobody knows yet how it ends.", { on: X(360, 70, ["abierta", "open"], "gold") }],
      ["Un lector que solo quiere lo seguro va avanzando. ¿Qué se saltea? ¿Puede pasar por encima de la O y seguir?", "A reader that wants only what is certain moves forward. What does it skip? Can it go over the O and carry on?", Q("?")],
      ["Saltea la X y se detiene antes de la O: ese límite es el last stable offset. Con read_uncommitted vería todo.", "It skips X and stops before O: that limit is the last stable offset. With read_uncommitted it would see everything.", { r1: R(135, 90, "X", "off", 60), s: L(326, 66, 4, 74, "ok"), ...Q("last stable offset", "ok") }],
    ];
    D["fencing"] = [3,
      ["Un productor se registra con un nombre. El coordinador le da un turno: el 1.", "A producer registers with a name. The coordinator gives it a turn: number 1.", { v: B(40, 40, 200, 54, ["instancia vieja", "old instance"], "", ["turno 1", "turn 1"]), c: B(400, 85, 200, 54, COORD, "", ["vale el turno 1", "turn 1 is valid"]) }],
      ["Se cuelga, y arranca otra con el mismo nombre. Recibe el turno 2.", "It hangs, and another one starts with the same name. It gets turn 2.", { n: B(40, 130, 200, 54, ["instancia nueva", "new instance"], "ok", ["turno 2", "turn 2"]), c: B(400, 85, 200, 54, COORD, "", ["vale el turno 2", "turn 2 is valid"]) }],
      ["La vieja se despierta, como si nada, y quiere escribir con su turno 1. ¿Qué le contestan?", "The old one wakes up, as if nothing had happened, and wants to write with turn 1. What do they answer?", { v: B(40, 40, 200, 54, ["instancia vieja", "old instance"], "hot", ["turno 1", "turn 1"]), x: A(245, 67, 395, 100, "hot"), ...Q("?", "hot", 205) }],
      ["Que ya no vale: ProducerFencedException. Tiene que cerrarse, no insistir.", "That it is no longer valid: ProducerFencedException. It has to close, not insist.", { v: B(40, 40, 200, 54, ["instancia vieja", "old instance"], "off", ["afuera", "fenced"]), x: A(245, 67, 395, 100, "bad"), ...Q("ProducerFencedException", "bad", 205) }],
    ];
    D["txn-limit"] = [2,
      ["Una transacción de Kafka es una caja: lo que está adentro vale todo junto, o no vale nada.", "A Kafka transaction is a box: what is inside counts all together, or not at all.", kbox("ok", "ok", "")],
      ["Se cancela, y lo de adentro no cuenta. Pero la aplicación también tocó algo que no es Kafka. ¿Eso vuelve atrás?", "It is cancelled, and what is inside does not count. But the application also touched something that is not Kafka. Does that go back?", { ...kbox("off", "off", "bad"), e: B(500, 80, 120, 50, "?", "hot", ["afuera", "outside"]) }],
      ["No. Una llamada REST, un email o una base quedan afuera, y al reintentar se repiten.", "No. A REST call, an email or a database stay outside, and a retry repeats them.", { e: B(500, 80, 120, 50, "REST", "bad", ["ya salió", "already sent"]) }],
    ];
    D["new-protocol"] = [3,
      ["En el protocolo clásico, un miembro del grupo hace el reparto y los demás esperan.", "In the classic protocol, one member of the group does the dealing and the rest wait.", { c0: B(40, 30, 170, 46, ["miembro que reparte", "dealing member"], "gold"), c1: B(40, 90, 170, 46, ["espera", "waits"], "dim"), c2: B(40, 150, 170, 46, ["espera", "waits"], "dim"), b: B(420, 85, 180, 56, "broker", "", COORD) }],
      ["Si ese miembro es lento o se va, todos lo sufren.", "If that member is slow or leaves, everyone suffers.", { c0: B(40, 30, 170, 46, ["miembro que reparte", "dealing member"], "bad") }],
      ["¿Y si las cuentas las hiciera alguien que está siempre, y que ya conoce a todos?", "What if the sums were done by someone who is always there, and already knows everyone?", Q("?", "hot", 212)],
      ["El coordinador, en el broker. Reparte de a poco, sin parar al grupo: group.protocol=consumer.", "The coordinator, on the broker. It deals little by little, without stopping the group: group.protocol=consumer.", { b: B(420, 85, 180, 56, "broker", "ok", ["reparte él", "it deals"]), c0: B(40, 30, 170, 46, ["lee", "reads"], "ok"), c1: B(40, 90, 170, 46, ["lee", "reads"], "ok"), c2: B(40, 150, 170, 46, ["lee", "reads"], "ok"), q: null }],
    ];
  }
  {
    const CONN = ["connector", "connector"], CONV = ["converter", "converter"], DB = ["base de datos", "database"];
    const three = cls => ({ t0: B(230, 24, 200, 42, ["configuración", "configuration"], cls), t1: B(230, 80, 200, 42, ["posición en el source", "position in the source"], cls), t2: B(230, 136, 200, 42, ["estado", "status"], cls) });
    const tasks = (n, cls) => Object.fromEntries([0, 1, 2, 3].map(i => ["t" + i, B(380, 14 + i * 48, 200, 40, i < n ? ["tarea " + i, "task " + i] : ["lugar libre", "free slot"], i < n ? cls : "off")]));
    const lagpic = { ...tray("r", 70, ["20", "21", "22", "23", "24", "25"]), k: X(147, 60, ["señalador", "bookmark"], "hot"), f: X(445, 98, ["final: 26", "end: 26"], "gold") };
    D["connect-state"] = [3,
      ["Un Connect worker lleva sus apuntes: qué connectors tiene, por dónde va cada uno y cómo están.", "A Connect worker keeps its notes: which connectors it has, how far each one is and how they are.", { w1: B(20, 80, 150, 50, "Connect worker 1", "ok"), ...three("") }],
      ["Se cae. Otro tiene que seguir desde el mismo lugar.", "It goes down. Another one has to carry on from the same place.", { w1: B(20, 80, 150, 50, "Connect worker 1", "off"), w2: B(470, 80, 150, 50, "Connect worker 2", "hot") }],
      ["Si los apuntes estaban en su disco, se fueron con él. ¿Dónde los pondrías, para que cualquiera los lea?", "If the notes were on its disk, they went with it. Where would you put them, so that anyone can read them?", { ...three("bad"), ...Q("?", "hot", 210) }],
      ["En Kafka: tres tópicos internos. En modo standalone la posición queda en un archivo local.", "In Kafka: three internal topics. In standalone mode the position stays in a local file.", { ...three("ok"), w2: B(470, 80, 150, 50, "Connect worker 2", "ok", ["sigue", "carries on"]), ...Q(["tres tópicos de Kafka", "three Kafka topics"], "ok", 210) }],
    ];
    D["connect-failover"] = [3,
      ["Tres tareas repartidas entre dos Connect workers. Los apuntes de cada una están en Kafka.", "Three tasks shared between two Connect workers. The notes of each one are in Kafka.", { w1: L(30, 40, 270, 80), w2: L(340, 40, 270, 80), n1: X(165, 30, "Connect worker 1"), n2: X(475, 30, "Connect worker 2"), t0: R(45, 67, ["tarea 0", "task 0"], "hot", 75), t1: R(125, 67, ["tarea 1", "task 1"], "hot", 75), t2: R(355, 67, ["tarea 2", "task 2"], "", 75), k: B(230, 150, 180, 44, ["apuntes en Kafka", "notes in Kafka"], "gold") }],
      ["Se cae el Connect worker 1.", "Connect worker 1 goes down.", { w1: L(30, 40, 270, 80, "bad"), n1: X(165, 30, ["Connect worker 1, caído", "Connect worker 1, down"], "bad"), t0: R(45, 67, ["tarea 0", "task 0"], "bad", 75), t1: R(125, 67, ["tarea 1", "task 1"], "bad", 75) }],
      ["El otro sigue vivo, y puede leer los apuntes. ¿Hace falta que alguien haga algo?", "The other is alive, and can read the notes. Does anyone have to do anything?", { q: X(560, 175, "?", "big hot") }],
      ["No. El grupo nota la caída y le pasa las tareas, que siguen desde donde estaban.", "No. The group notices the failure and hands it the tasks, which carry on where they were.", { t0: R(435, 67, ["tarea 0", "task 0"], "ok", 75), t1: R(515, 67, ["tarea 1", "task 1"], "ok", 75), q: null }],
    ];
    D["tasks-max"] = [3,
      ["El connector tiene permiso para cuatro tareas: tasks.max=4.", "The connector is allowed four tasks: tasks.max=4.", { c: B(40, 80, 200, 54, CONN, "", "tasks.max = 4"), ...tasks(0, "") }],
      ["Si lee cuatro tablas, puede dar una a cada tarea.", "If it reads four tables, it can give one to each task.", { ...tasks(4, "ok"), h: X(140, 60, ["cuatro tablas", "four tables"], "") }],
      ["Pero este lee un solo cuaderno, y no se puede leer entre varios. ¿Cuántas tareas va a crear?", "But this one reads a single notebook, and it cannot be read by several at once. How many tasks will it create?", { ...tasks(0, ""), h: X(140, 60, ["un solo cuaderno", "a single notebook"], "gold"), q: X(140, 175, "?", "big hot") }],
      ["Una. tasks.max es un tope: el connector crea las que puede repartir. En un sink, el otro tope son las particiones que lee.", "One. tasks.max is a ceiling: the connector creates as many as it can share out. In a sink, the other ceiling is the partitions it reads.", { ...tasks(1, "ok"), q: X(140, 175, ["un máximo, no una orden", "a maximum, not an order"], "ok") }],
    ];
    D["converter"] = [3,
      ["La tarea del connector sabe hablar con la base. Kafka solo guarda bytes.", "The task of the connector knows how to talk to the database. Kafka only stores bytes.", { ...chain([DB, CONN, ["Kafka", "Kafka", "gold", "bytes"]]) }],
      ["En el medio, Connect tiene los datos en un formato propio, con campos y tipos.", "In between, Connect holds the data in a format of its own, with fields and types.", { ...chain([DB, CONN, ["?", "?", "hot"], ["Kafka", "Kafka", "gold", "bytes"]]) }],
      ["Falta alguien que pase de ese formato a bytes, y al revés del otro lado. ¿Qué trabajo es ese?", "Someone is missing to go from that format to bytes, and back on the other side. What job is that?", Q(["campos ↔ bytes", "fields ↔ bytes"])],
      ["El del converter: JSON, Avro, Protobuf. Se elige con key.converter y value.converter.", "The converter's: JSON, Avro, Protobuf. You choose it with key.converter and value.converter.", { ...chain([DB, CONN, [...CONV, "ok"], ["Kafka", "Kafka", "gold", "bytes"]]), ...Q("key.converter · value.converter", "ok") }],
      ["En un source, el orden es: leer, transformar, convertir, escribir. Si lee con un converter distinto del que escribió, falla acá.", "In a source, the order is: read, transform, convert, write. If it reads with a converter other than the one that wrote, this is where it fails.", { ...chain([["leer", "read"], ["transformar", "transform"], ["convertir", "convert", "ok"], ["Kafka", "Kafka", "gold", "bytes"]]) }],
    ];
    D["lag-def"] = [2,
      ["El log va a escribir en el 26. El grupo confirmó el 21: es lo próximo que va a leer.", "The log is about to write at 26. The group committed 21: it is the next thing it will read.", lagpic],
      ["¿Con qué cuenta medirías qué tan atrás está? Fijate que no hace falta ningún reloj.", "Which sum would measure how far behind it is? Notice that you need no clock.", { ...tray("r", 70, ["20", "21||hot", "22||hot", "23||hot", "24||hot", "25||hot"]), ...Q("?") }],
      ["Final menos confirmado: 26 − 21 = 5. Son posiciones, no segundos ni pedidos.", "End minus committed: 26 − 21 = 5. They are positions, not seconds or orders.", Q("26 − 21 = 5", "ok")],
    ];
    D["client-id"] = [2,
      ["Tres copias de la aplicación. En el log del broker, las tres son una dirección y un puerto.", "Three copies of the application. In the log of the broker, all three are an address and a port.", opts(["10.0.0.7:51022", "10.0.0.7:51040", "10.0.0.9:40118"])],
      ["Una está pidiendo demasiado. ¿Qué te gustaría leer ahí en lugar de esos números?", "One of them is asking for too much. What would you like to read there instead of those numbers?", Q("?")],
      ["Un nombre: client.id. Sale en los logs, las métricas y las cuotas. No autentica ni arma grupos.", "A name: client.id. It shows in the logs, the metrics and the quotas. It does not authenticate or form groups.", { ...opts(["kitchen-1", "kitchen-2", "kitchen-3"]), ...Q("client.id", "ok") }],
    ];
  }
  {
    const TASK = i => ["tarea " + i, "task " + i], INST = n => ["instancia " + n, "instance " + n], TEST = ["tu test", "your test"];
    D["global-table"] = [3,
      ["Una tabla de clientes, partida entre dos instancias: cada una guarda la mitad.", "A table of customers, split between two instances: each one keeps half.", { i1: L(30, 50, 270, 110), i2: L(340, 50, 270, 110), n1: X(165, 40, INST("A")), n2: X(475, 40, INST("B")), t1: B(50, 100, 230, 44, ["clientes 1 a 50", "customers 1 to 50"]), t2: B(360, 100, 230, 44, ["clientes 51 a 100", "customers 51 to 100"]) }],
      ["A la instancia A le llega un pedido del cliente 80.", "Instance A gets an order from customer 80.", { o: R(120, 62, ["pedido, cliente 80", "order, customer 80"], "hot", 150) }],
      ["Ese cliente está en la otra. La tabla es chica y cambia poco. ¿Qué harías para que nunca falte?", "That customer is in the other one. The table is small and changes little. What would you do so that it is never missing?", Q("?")],
      ["Guardarla entera en cada instancia: GlobalKTable. No necesita co-partitioning; a cambio, ocupa más.", "Keep it whole in every instance: GlobalKTable. It needs no co-partitioning; in return, it takes more room.", { t1: B(50, 100, 230, 44, ["clientes 1 a 100", "customers 1 to 100"], "ok"), t2: B(360, 100, 230, 44, ["clientes 1 a 100", "customers 1 to 100"], "ok"), ...Q("GlobalKTable", "ok") }],
    ];
    D["rekey"] = [3,
      ["Los pedidos vienen por número de pedido. Querés contarlos por cliente.", "Orders come by order number. You want to count them by customer.", { t0: L(40, 30, 240, 60), t1: L(40, 120, 240, 60), n0: X(160, 24, TASK(0)), n1: X(160, 114, TASK(1)), r0: R(60, 47, ["pedido 1", "order 1"], "", 90), r1: R(60, 137, ["pedido 2", "order 2"], "", 90) }],
      ["Les cambiás la clave. Los dos son de Ana, pero cambiar la clave no los mueve: siguen en tareas distintas.", "You change their key. Both are Ana's, but a new key does not move them: they are still in different tasks.", { r0: R(60, 47, "Ana", "hot", 90), r1: R(60, 137, "Ana", "hot", 90) }],
      ["Cada tarea cuenta lo suyo: uno y uno, en vez de dos. ¿Qué tiene que pasar antes de contar?", "Each task counts its own: one and one, instead of two. What has to happen before counting?", { q: X(460, 110, "?", "big hot") }],
      ["Que pasen por un repartition topic: cada clave nueva va a su partición, y las dos Ana a la misma tarea.", "They go through a repartition topic: each new key goes to its partition, and both Anas to the same task.", { q: X(460, 40, ["repartition topic", "repartition topic"], "ok"), l: L(350, 60, 250, 60, "ok"), r0: R(370, 77, "Ana", "ok", 90), r1: R(470, 77, "Ana", "ok", 90) }],
      ["filter() y mapValues() no tocan la clave, así que no necesitan ese paso.", "filter() and mapValues() do not touch the key, so they do not need that step.", { z: X(475, 160, ["mapValues(): no hace falta", "mapValues(): not needed"], "") }],
    ];
    D["join-triggers"] = [3,
      ["Dos streams: pedidos y pagos. Llega un pedido; su pago puede llegar en un segundo, mañana o nunca.", "Two streams: orders and payments. An order arrives; its payment may arrive in a second, tomorrow or never.", { a: B(40, 40, 180, 50, ["pedidos", "orders"], "hot", ["stream", "stream"]), b: B(40, 130, 180, 50, ["pagos", "payments"], "", ["stream", "stream"]), j: B(400, 85, 180, 50, ["¿espera?", "does it wait?"], "gold"), x: A(225, 65, 394, 100), y: A(225, 155, 394, 120) }],
      ["Distinto es buscar en una tabla: el cliente ya está ahí, o no está. Se mira en el momento.", "Looking up in a table is different: the customer is already there, or is not. You look at that moment.", { b: B(40, 130, 180, 50, ["clientes", "customers"], "", ["tabla", "table"]), j: B(400, 85, 180, 50, ["mira ahora", "looks now"], "ok") }],
      ["Uno de los dos necesita un límite de tiempo para no guardar pedidos toda la vida. ¿Cuál?", "One of the two needs a time limit so as not to keep orders forever. Which one?", Q("?", "hot", 212)],
      ["El de dos streams: siempre lleva una ventana. Si las horas están muy lejos, no se unen aunque la clave sea igual.", "The one with two streams: it always has a window. If the times are too far apart, they do not join even with the same key.", { b: B(40, 130, 180, 50, ["pagos", "payments"], "", ["stream", "stream"]), j: B(400, 85, 180, 50, ["ventana", "window"], "ok", "JoinWindows"), q: null }],
      ["En el de stream con tabla dispara solo el stream. Si la tabla cambia después, lo que ya salió no se corrige.", "In the one of a stream with a table only the stream triggers. If the table changes later, what already came out is not corrected.", { b: B(40, 130, 180, 50, ["clientes", "customers"], "dim", ["no dispara", "does not trigger"]), j: B(400, 85, 180, 50, ["mira ahora", "looks now"], "ok"), y: null }],
    ];
    D["changelog"] = [2,
      ["La cuenta vive en el disco de la máquina. Es rápido, y si la máquina se rompe se va con ella.", "The count lives on the disk of the machine. It is fast, and if the machine breaks it goes with it.", { i: B(40, 60, 200, 60, INST("A"), "", "Ana = 3, Leo = 1") }],
      ["¿Qué tendrías que haber ido escribiendo en Kafka, con cada cambio, para que otra máquina la rehaga?", "What would you have had to write to Kafka, on each change, for another machine to rebuild it?", { i: B(40, 60, 200, 60, INST("A"), "off", ["rota", "broken"]), n: B(400, 60, 200, 60, INST("B"), "hot", ["vacía", "empty"]), ...Q("?") }],
      ["Cada cambio, en un tópico compactado: el changelog. La otra lo lee de principio a fin y sigue contando.", "Each change, in a compacted topic: the changelog. The other one reads it from start to end and carries on counting.", { ...tray("r", 145, ["Ana=1", "Leo=1", "Ana=2", "Ana=3||ok"], { w: 80 }), n: B(400, 60, 200, 60, INST("B"), "ok", "Ana = 3, Leo = 1"), q: null }],
    ];
    D["standby"] = [2,
      ["Se cae una instancia. Otra toma su trabajo, pero antes tiene que rehacer la cuenta leyendo el changelog: minutos.", "An instance fails. Another takes its work, but first it has to rebuild the count by reading the changelog: minutes.", chain([[...INST("A"), "off"], ["changelog", "changelog", "gold", ["minutos", "minutes"]], [...INST("B"), "hot", ["rehaciendo", "rebuilding"]]])],
      ["¿Qué tendría que haber tenido la segunda para arrancar en segundos?", "What would the second one have needed to have to start in seconds?", Q("?")],
      ["Una copia casi al día, que iba siguiendo el changelog: eso piden num.standby.replicas. Por defecto es 0: no hay ninguna.", "A nearly up to date copy, that was following the changelog: that is what num.standby.replicas asks for. By default it is 0: there is none.", { ...chain([[...INST("A"), "off"], ["changelog", "changelog", "gold"], [...INST("B"), "ok", ["con su copia lista", "with its copy ready"]]]), ...Q("num.standby.replicas", "ok") }],
    ];
    D["stream-time"] = [2,
      ["Hay un reloj que no funciona solo: avanza con la hora de cada mensaje que llega.", "There is a clock that does not run by itself: it moves with the time of each record that arrives.", { ...tray("r", 60, ["10:00", "10:01", "10:03||hot"], { w: 80 }), c: B(420, 130, 180, 50, ["stream time", "stream time"], "hot", "10:03") }],
      ["Es de noche y no llega nada. En la pared ya son las 10:30. ¿Qué hora marca el otro?", "It is night and nothing arrives. On the wall it is 10:30 already. What time does the other one show?", { p: B(40, 130, 180, 50, ["reloj de pared", "wall clock"], "", "10:30"), c: B(420, 130, 180, 50, ["stream time", "stream time"], "hot", "?") }],
      ["10:03, quieto. Lo que dependa de él no se dispara. Para eso está WALL_CLOCK_TIME.", "10:03, still. Whatever depends on it does not fire. That is what WALL_CLOCK_TIME is for.", { c: B(420, 130, 180, 50, ["stream time", "stream time"], "bad", ["10:03, parado", "10:03, stopped"]), p: B(40, 130, 180, 50, ["reloj de pared", "wall clock"], "ok", "WALL_CLOCK_TIME") }],
    ];
    D["test-driver"] = [2,
      ["Probar una topología en un clúster pide brokers, tópicos y esperar a que algo aparezca.", "Testing a topology on a cluster takes brokers, topics and waiting for something to appear.", chain([["tópico", "topic", "dim"], ["topología", "topology"], ["tópico", "topic", "dim"]])],
      ["Pero lo que querés probar es solo la caja del medio. ¿Qué le pondrías en cada punta?", "But what you want to test is only the box in the middle. What would you put at each end?", { ...chain([["?", "?", "hot"], ["topología", "topology", "ok"], ["?", "?", "hot"]]) }],
      ["El propio test: mete mensajes y lee lo que sale, en memoria y sin broker. Es TopologyTestDriver.", "The test itself: it feeds records and reads what comes out, in memory and with no broker. That is TopologyTestDriver.", { ...chain([["entra", "in", "ok", "TestInputTopic"], ["topología", "topology", "ok"], ["sale", "out", "ok", "TestOutputTopic"]]) }],
    ];
    D["unit-or-not"] = [2,
      ["Un test rápido corre en memoria. Le alcanza cuando lo que se prueba es tuyo: recibe algo y devuelve algo.", "A fast test runs in memory. That is enough when what you test is yours: it takes something and returns something.", opts([["código tuyo", "your code", "", ["en memoria", "in memory"]], ["comportamiento del broker", "behavior of the broker", "", ["un broker de verdad", "a real broker"]]], -1, 80, 56)],
      ["Con cada opción, preguntate quién la hace: ¿tu código, o Kafka?", "With each option, ask who does it: your code, or Kafka?", Q("?")],
      ["La lógica de una topología y un partitioner propio son tuyos. Un rebalance y la replicación son de Kafka.", "The logic of a topology and a custom partitioner are yours. A rebalance and replication are Kafka's.", { ...opts([["topología · partitioner", "topology · partitioner", "ok", ["en memoria", "in memory"]], ["rebalance · replicación", "rebalance · replication", "gold", ["un broker de verdad", "a real broker"]]], -1, 80, 56), q: null }],
    ];
  }
  {
    const PROD = ["productor", "producer"];
    D["business-id"] = [2,
      ["La venta E77 se copia de un tópico a otro. Allá recibe otro offset, porque es otro log.", "Sale E77 is copied from one topic to another. There it gets another offset, because it is another log.", { ...tray("a", 30, [["12", "12"], ["13", "13", "hot"], ["14", "14"]], { w: 80 }), ...tray("b", 125, [["840", "840"], ["841", "841", "hot"]], { w: 80 }), x: A(190, 80, 190, 120) }],
      ["Dos equipos quieren hablar de la misma venta. Uno dice «la 13», el otro «la 841». ¿Qué número tendría que viajar con ella?", "Two teams want to talk about the same sale. One says “number 13”, the other “number 841”. Which number should travel with it?", { q: X(470, 110, "?", "big hot") }],
      ["El suyo: E77, puesto por el negocio al nacer, en el valor o en un header. El offset es solo la dirección en un log.", "Its own: E77, given by the business at birth, in the value or in a header. The offset is only the address in one log.", { a1: R(155, 40, "E77", "ok", 80), b1: R(155, 135, "E77", "ok", 80), q: null }],
    ];
    D["two-sends"] = [2,
      ["El productor numera lo que manda. Si reintenta el batch 7, el broker ve otra vez un 7 y no lo guarda de nuevo.", "The producer numbers what it sends. If it retries batch 7, the broker sees a 7 again and does not store it twice.", { ...chain([[...PROD, "", ["reintenta el 7", "retries 7"]], ["broker", "broker", "ok", ["ya tengo el 7", "I have 7"]]], { y: 60 }) }],
      ["Ahora tu código llama dos veces a send() con la misma venta. ¿Qué número lleva cada llamada?", "Now your code calls send() twice with the same sale. Which number does each call carry?", { ...chain([["send(E77)", "send(E77)", "hot"], ["send(E77)", "send(E77)", "hot"], ["broker", "broker", "", "?"]], { y: 60 }), a0: null }],
      ["El 7 y el 8: para el broker son dos cosas distintas, y guarda las dos. Lo repetido del negocio lo tiene que ver el negocio.", "7 and 8: for the broker they are two different things, and it stores both. What is repeated in the business is for the business to see.", { ...tray("r", 140, [["7: E77", "7: E77", "bad"], ["8: E77", "8: E77", "bad"]], { w: 100 }), b0: B(20, 60, 160, 54, "send(E77)", "", "7"), b1: B(240, 60, 160, 54, "send(E77)", "", "8"), b2: B(460, 60, 160, 54, "broker", "", ["guarda los dos", "stores both"]) }],
    ];
    D["outbox"] = [3,
      ["Hay que guardar la venta en la base y avisar por Kafka. Son dos escrituras, en dos sistemas.", "The sale has to be stored in the database and announced through Kafka. Two writes, in two systems.", { d: B(60, 75, 220, 60, ["base", "database"], "ok", ["venta guardada", "sale stored"]), k: B(380, 75, 200, 60, "Kafka", "", ["falta avisar", "not announced yet"]) }],
      ["Se cae entre una y otra: la venta está, y nadie se enteró.", "It crashes between one and the other: the sale is there, and nobody heard about it.", { k: B(380, 75, 200, 60, "Kafka", "bad", ["nadie avisó", "no announcement"]) }],
      ["La base sabe hacer dos escrituras de una sola vez, si las dos son suyas. ¿Qué escribirías ahí, además de la venta?", "The database can do two writes at once, if both are its own. What would you write there, besides the sale?", Q("?")],
      ["El aviso, en otra tabla y en la misma transacción. Después un relevo lo publica en Kafka.", "The announcement, in another table and in the same transaction. Later a relay publishes it to Kafka.", { d: L(40, 50, 260, 120, "ok"), n: X(170, 40, ["una transacción", "one transaction"], "ok"), s: B(60, 62, 220, 42, ["venta", "sale"], "ok"), o: B(60, 116, 220, 42, ["aviso (outbox)", "announcement (outbox)"], "ok"), x: A(305, 137, 374, 112), k: B(380, 75, 200, 60, "Kafka", "ok", ["lo publica un relevo", "a relay publishes it"]), q: null }],
      ["Si el relevo se cae después de publicar, publica otra vez. Quien recibe tiene que reconocer el ID.", "If the relay crashes after publishing, it publishes again. The receiver has to recognize the ID.", { k: B(380, 75, 200, 60, "Kafka", "gold", ["quizás dos veces", "maybe twice"]) }],
    ];
    D["hot-key"] = [3,
      ["Un supermercado con tres cajas. Todos los del mismo apellido van a la misma.", "A supermarket with three tills. Everyone with the same surname goes to the same one.", { ...Object.fromEntries([0, 1, 2].flatMap(i => [["l" + i, L(150, 24 + i * 56, 440, 44)], ["n" + i, X(140, 51 + i * 56, "P" + i, "", "end")]])), a0: R(160, 33, "Leo", "", 50), b0: R(160, 89, "Mia", "", 50), c0: R(160, 145, "Ana", "hot", 50) }],
      ["Hay una familia enorme. Su caja no da abasto, y las otras miran.", "There is one huge family. Its till cannot cope, and the others watch.", Object.fromEntries([1, 2, 3, 4, 5, 6].map(i => ["c" + i, R(160 + i * 55, 145, "Ana", "hot", 50)]))],
      ["Agregar cajas no ayuda, porque van todos a la misma. ¿Qué número mirarías para descubrirlo: el total, o cada caja por separado?", "Adding tills does not help, because they all go to the same one. Which number would you look at to find out: the total, or each till on its own?", Q("?", "hot", 210)],
      ["Cada partición por separado: cuánto le entra, cuánto tarda y qué clave manda. Eso es una clave caliente.", "Each partition on its own: how much comes in, how long it takes and which key dominates. That is a hot key.", { l2: L(150, 136, 440, 44, "bad"), ...Q(["P2: una clave se lleva todo", "P2: one key takes it all"], "bad", 210) }],
    ];
    D["seek"] = [2,
      ["Un lector tiene dos cosas: el dedo, que marca lo próximo que lee, y el señalador guardado, para cuando vuelva.", "A reader has two things: a finger, on what it reads next, and the saved bookmark, for when it comes back.", { ...tray("r", 80, ["0", "1", "2", "3", "4", "5"]), f: X(306, 70, ["dedo", "finger"], "hot"), k: X(306, 146, ["señalador", "bookmark"], "gold") }],
      ["Con seek() vuelve al 1. ¿Qué se movió: el dedo, el señalador, el log, los otros lectores?", "With seek() it goes back to 1. What moved: the finger, the bookmark, the log, the other readers?", Q("seek(1)")],
      ["Solo el dedo. El señalador se mueve si después confirma. Y con assign() elige la partición, sin grupo que la reparta.", "Only the finger. The bookmark moves if it commits later. And with assign() it picks the partition, with no group dealing it.", { f: X(147, 70, ["dedo", "finger"], "ok") }],
    ];
  }

  // Getting started
  D["map-not-land"] = [2,
    ["Un mapa muestra un puente. El mapa está bien hecho: así cruza el río un puente como ese.", "A map shows a bridge. The map is well made: that is how a bridge like that crosses the river.", { a: B(60, 75, 220, 60, ["mapa", "map"], "ok", ["dibuja un puente", "draws a bridge"]) }],
    ["Vas al río. ¿El mapa te dijo cómo cruza un puente, o que el de tu pueblo está en pie hoy?", "You go to the river. Did the map tell you how a bridge crosses it, or that the one in your town is standing today?", { b: B(360, 75, 220, 60, ["tu río", "your river"], "hot", "?"), ...Q("?") }],
    ["Cómo cruza. Un diagrama explica el mecanismo; que tu clúster lo haga se ve en el laboratorio.", "How it crosses. A diagram explains the mechanism; whether your cluster does it is seen in the lab.", { b: B(360, 75, 220, 60, ["tu clúster", "your cluster"], "gold", ["se prueba en el lab", "tested in the lab"]), q: null }],
  ];
  D["own-topic"] = [2,
    ["Una mesa de trabajo compartida. Cada tarea tiene su bandeja, con el número escrito.", "A shared workbench. Each task has its tray, with its number on it.", opts([["bandeja 12", "tray 12", "", "lab12"], ["bandeja 13", "tray 13", "", "lab13"], ["bandeja 14", "tray 14", "", "lab14"]], -1, 75, 56)],
    ["Vas a repetir la tarea 13 y querés empezar en limpio. ¿Qué vaciarías? ¿Qué pasaría con las otras si vaciaras toda la mesa?", "You are going to repeat task 13 and want a clean start. What would you empty? What would happen to the others if you emptied the whole bench?", Q("prepare 13")],
    ["Solo la bandeja 13. Vaciar todo es otra cosa: la primera línea de cada laboratorio, down --volumes.", "Only tray 13. Emptying everything is another thing: the first line of each lab, down --volumes.", { ...opts([["bandeja 12", "tray 12", "", "lab12"], ["vacía", "empty", "", "lab13"], ["bandeja 14", "tray 14", "", "lab14"]], 1, 75, 56) }],
  ];
  D["your-word"] = [2,
    ["Los comandos corren en tu terminal. La página está en el navegador.", "The commands run in your terminal. The page is in the browser.", { a: B(60, 75, 220, 60, "terminal", "", ["corre el laboratorio", "runs the lab"]), b: B(360, 75, 220, 60, ["la página", "the page"], "", ["tiene el botón", "has the button"]) }],
    ["No hay ninguna línea entre las dos. Cuando apretás el botón, ¿quién sabe lo que pasó en la terminal?", "There is no line between the two. When you press the button, who knows what happened in the terminal?", { x: X(320, 110, "?", "big hot") }],
    ["Vos, y nadie más. La marca es tu palabra: nada la comprueba.", "You, and nobody else. The mark is your word: nothing checks it.", { x: null, b: B(360, 75, 220, 60, ["la página", "the page"], "gold", ["anota lo que decís", "notes what you say"]) }],
  ];
  D["inside-name"] = [2,
    ["Un hotel. Desde la calle llamás al número público. Desde una habitación, marcás el interno.", "A hotel. From the street you call the public number. From a room, you dial the extension.", { l: L(300, 30, 320, 140), n: X(460, 22, ["el hotel", "the hotel"]), a: B(20, 75, 170, 50, ["desde la calle", "from the street"], "", ["número público", "public number"]), b: B(420, 45, 180, 50, ["habitación", "room"], "", ["interno", "extension"]), k: B(320, 115, 180, 44, ["recepción", "front desk"], "gold"), x: A(195, 105, 314, 132), y: A(480, 99, 440, 112) }],
    ["Docker también tiene un adentro y un afuera. localhost, dicho desde adentro de un contenedor, es ese mismo contenedor. ¿Dónde está parado el cliente de la pregunta?", "Docker has an inside and an outside too. localhost, said from inside a container, is that same container. Where is the client of the question standing?", { n: X(460, 22, ["la red de Docker", "the Docker network"]), b: B(420, 45, 180, 50, ["cliente", "client"], "hot", ["¿qué marca?", "what does it dial?"]) }],
    ["Adentro: usa el nombre y el puerto internos, kafka1:9092. Los puertos publicados son para quien está afuera.", "Inside: it uses the internal name and port, kafka1:9092. The published ports are for whoever is outside.", { b: B(420, 45, 180, 50, ["cliente", "client"], "ok", "kafka1:9092"), a: B(20, 75, 170, 50, ["desde tu máquina", "from your machine"], "", "localhost:19092") }],
  ];
  D["volumes"] = [2,
    ["Apagás la computadora. El programa se cierra; el disco guarda lo que tenía.", "You switch off the computer. The program closes; the disk keeps what it had.", { a: B(80, 75, 200, 60, ["proceso", "process"], "off", ["cerrado", "closed"]), b: B(360, 75, 200, 60, ["disco", "disk"], "ok", ["sigue igual", "unchanged"]) }],
    ["Un contenedor con un volumen con nombre es parecido. stop hace una de las dos cosas: ¿cierra el proceso o borra el disco?", "A container with a named volume is similar. stop does one of the two: does it close the process or wipe the disk?", { a: B(80, 75, 200, 60, "broker", "off", "docker compose stop"), b: B(360, 75, 200, 60, ["volumen", "volume"], "hot", "?") }],
    ["Cierra el proceso. El volumen queda, con los mensajes. Lo que lo borra es down --volumes.", "It closes the process. The volume stays, with the records. What deletes it is down --volumes.", { b: B(360, 75, 200, 60, ["volumen", "volume"], "ok", ["con los mensajes", "with the records"]), ...Q(["lo borra: down --volumes", "deleted by: down --volumes"], "bad") }],
  ];
  D["two-hats"] = [2,
    ["En un restaurante chico, la misma persona cocina y cobra. En uno grande, son dos.", "In a small restaurant the same person cooks and takes the money. In a large one, they are two.", { a: B(60, 75, 220, 60, ["uno chico", "a small one"], "", ["cocina y cobra", "cooks and charges"]), b: B(360, 40, 220, 50, ["cocinero", "cook"]), c: B(360, 110, 220, 50, ["cajero", "cashier"]) }],
    ["Nadie obliga al chico: le alcanza con menos gente. ¿Qué gana el grande con separarlos, un sábado a la noche?", "Nobody forces the small one: it gets by with fewer people. What does the large one gain by keeping them apart, on a Saturday night?", Q("?")],
    ["Que el lío de la cocina no frene la caja. En producción, los controladores van aparte; acá se juntan para que el laboratorio sea chico.", "That trouble in the kitchen does not stop the till. In production the controllers go apart; here they are together to keep the lab small.", { a: B(60, 75, 220, 60, ["el laboratorio", "the lab"], "ok", "broker + controller"), b: B(360, 40, 220, 50, "broker", "", ["producción", "production"]), c: B(360, 110, 220, 50, "controller", "", ["producción", "production"]), q: null }],
  ];

  // The log and the record
  D["read-stays"] = [2,
    ["Un diario en la biblioteca. Una persona lo lee entero.", "A newspaper in the library. One person reads all of it.", { ...tray("r", 80, ["1", "2", "3", "4"], { w: 80 }), k: X(110, 70, ["un lector", "a reader"], "hot") }],
    ["Terminó. ¿Qué encuentra la persona que viene después? ¿Quién decide cuándo se tira ese diario?", "Finished. What does the next person find? Who decides when that newspaper is thrown away?", { k: X(365, 70, ["un lector", "a reader"], "hot"), ...Q("?") }],
    ["Encuentra todo. Leer no saca nada: decide la biblioteca, que en Kafka es la política de limpieza.", "They find it all. Reading takes nothing away: the library decides, which in Kafka is the cleanup policy.", Q("cleanup.policy", "ok")],
  ];
  D["past-tense"] = [2,
    ["Tres frases: «cerrá la puerta», «¿está cerrada la puerta?», «la puerta se cerró».", "Three sentences: “close the door”, “is the door closed?”, “the door was closed”.", opts([["cerrá la puerta", "close the door"], ["¿está cerrada?", "is it closed?"], ["se cerró", "it was closed"]])],
    ["Una pide algo, otra pregunta, y la tercera cuenta algo que ya pasó, y que nadie puede rechazar. ¿Cuál de los tres nombres de la pregunta suena como la tercera?", "One asks for something, another is a question, and the third tells something that already happened, and that nobody can refuse. Which of the three names in the question sounds like the third?", Q("?")],
    ["El que está en pasado: un evento es un hecho. Los otros son un comando y una consulta.", "The one in the past tense: an event is a fact. The others are a command and a query.", { ...opts([["ShipOrder", "ShipOrder", "", ["comando", "command"]], ["GetOrderStatus", "GetOrderStatus", "", ["consulta", "query"]], ["OrderPlaced", "OrderPlaced", "", ["evento", "event"]]], 2, 80, 56), q: null }],
  ];
  D["still-there"] = [2,
    ["Un canal repite los programas de la última semana. Los de antes ya no están.", "A channel repeats the programmes of the last week. The older ones are gone.", tray("r", 80, ["0||off", "1||off", "2||off", "3", "4", "5"], { w: 60 })],
    ["Hoy se suscribe alguien, y pide ver todo desde el principio. ¿Cuál es el principio para él?", "Someone subscribes today, and asks to see everything from the beginning. Which is the beginning for them?", Q("earliest = ?")],
    ["El primero que queda, no el primero que hubo. Lo que sacó la retention no vuelve.", "The first one left, not the first there was. What retention removed does not come back.", { r3: R(265, 90, "3", "ok", 60), ...Q("earliest = 3", "ok") }],
  ];
  D["same-key"] = [2,
    ["En la libreta de un taller, cada línea lleva la patente del auto. El auto AB123 vino en enero.", "In the notebook of a garage, each line has the plate of the car. Car AB123 came in January.", tray("r", 80, [["AB123, enero", "AB123, January"]], { w: 130 })],
    ["En marzo vuelve el mismo auto. ¿Anotás otra línea con la misma patente, o la libreta te la rechaza?", "In March the same car is back. Do you write another line with the same plate, or does the notebook refuse it?", { r1: R(205, 90, ["AB123, ¿marzo?", "AB123, March?"], "hot", 130) }],
    ["Otra línea. La clave dice de quién se habla, y se repite. No es un identificador único.", "Another line. The key says who it is about, and it repeats. It is not a unique identifier.", { r1: R(205, 90, ["AB123, marzo", "AB123, March"], "ok", 130), r2: R(340, 90, ["AB123, junio", "AB123, June"], "ok", 130) }],
  ];
  D["take-a-number"] = [2,
    ["Una fila con números. Entran dos personas por dos puertas, al mismo tiempo.", "A queue with numbers. Two people come in through two doors, at the same time.", { ...tray("r", 130, ["57", "58"]), a: B(60, 40, 160, 46, ["persona A", "person A"], "hot"), b: B(420, 40, 160, 46, ["persona B", "person B"], "hot") }],
    ["Si cada una eligiera su número en casa, las dos podrían traer el 59. ¿Quién tiene que darlo, y en qué momento?", "If each one chose its number at home, both could bring 59. Who has to give it, and at what moment?", { q: X(320, 70, "?", "big hot") }],
    ["Quien lleva la fila, cuando entran. En Kafka es el broker, al agregar el mensaje a la partición.", "Whoever keeps the queue, when they come in. In Kafka it is the broker, when it appends the record to the partition.", { r2: R(176, 140, "59", "ok", 48), r3: R(229, 140, "60", "ok", 48), q: X(320, 70, ["los da el broker", "the broker gives them"], "big ok") }],
  ];

  // Partitions and keys
  D["more-lanes"] = [2,
    ["Un peaje con una cabina: los autos salen en el orden en que llegaron.", "A toll with one booth: the cars leave in the order they arrived.", { l0: L(150, 85, 440, 40), n0: X(140, 110, ["cabina 1", "booth 1"], "", "end") }],
    ["Abren tres. ¿Pasan más autos por hora? ¿Siguen saliendo en el orden en que llegaron? ¿Alguien tiene que atender las nuevas?", "They open three. Do more cars get through per hour? Do they still leave in the order they arrived? Does anyone have to staff the new ones?", { l1: L(150, 35, 440, 40), n1: X(140, 60, ["cabina 2", "booth 2"], "", "end"), l2: L(150, 135, 440, 40), n2: X(140, 160, ["cabina 3", "booth 3"], "", "end"), q: X(370, 205, "?", "big hot") }],
    ["Más autos, sí. Un orden único, ya no. Y cada una cuesta: metadatos, archivos y trabajo al recuperarse.", "More cars, yes. A single order, not any more. And each one costs: metadata, files and work when recovering.", { q: X(370, 205, ["más en paralelo, más costo", "more in parallel, more cost"], "big ok") }],
  ];
  const lanes = (n, put) => ({ ...Object.fromEntries([0, 1, 2, 3].flatMap(i => i < n ? [["l" + i, L(150, 6 + i * 48, 440, 40)], ["n" + i, X(140, 31 + i * 48, "P" + i, "", "end")]] : [])), ...Object.fromEntries(put.map(([p, i, s, c], k) => ["m" + k, R(160 + i * 75, 13 + p * 48, s, c || "", 70)])) });
  D["old-stay"] = [2,
    ["Una oficina con tres cajones. Lo de cada cliente va a un cajón que sale de una cuenta con la cantidad de cajones.", "An office with three drawers. What belongs to each client goes to a drawer that comes from a sum with the number of drawers.", lanes(3, [[0, 0, "Ana 1"], [0, 1, "Ana 2"], [2, 0, "Leo 1"]])],
    ["Compran un cuarto cajón, y la cuenta cambia para lo que llega desde hoy. ¿Quién movería lo que ya estaba archivado?", "They buy a fourth drawer, and the sum changes for what arrives from today. Who would move what was already filed?", { ...lanes(4, []), q: X(320, 212, "?", "big hot") }],
    ["Nadie: queda donde estaba, con su número. Lo nuevo de Ana puede ir a otro cajón.", "Nobody: it stays where it was, with its number. What is new about Ana may go to another drawer.", { ...lanes(4, [[0, 0, "Ana 1", "ok"], [0, 1, "Ana 2", "ok"], [2, 0, "Leo 1", "ok"], [3, 0, "Ana 3", "hot"]]), q: null }],
  ];
  D["which-key"] = [2,
    ["Un correo con varios carteros. Todo lo que lleva la misma etiqueta va con el mismo cartero, en orden.", "A post office with several carriers. Everything with the same label goes with the same carrier, in order.", opts([["por ciudad", "by city", "", ["pocas etiquetas", "few labels"]], ["sin etiqueta", "no label", "", ["cualquier cartero", "any carrier"]], ["por casa", "by house", "", ["muchas etiquetas", "many labels"]]], -1, 75, 56)],
    ["Hace falta orden adentro de cada casa, y repartir bien el trabajo. ¿Con cuál se rompe el orden? ¿Con cuál un cartero se lleva casi todo?", "You need order inside each house, and the work well shared. With which one is order broken? With which one does one carrier take almost everything?", Q("?")],
    ["Por casa: lo más chico que necesita orden. En la pregunta, el pedido.", "By house: the smallest thing that needs order. In the question, the order ID.", { ...opts([["tienda", "store", "", ["todo junto", "all together"]], ["sin clave", "null key", "", ["sin orden", "no order"]], ["pedido", "order ID", "", ["orden y reparto", "order and spread"]]], 2, 75, 56), q: null }],
  ];

  // The producer
  D["no-answer"] = [2,
    ["Mandás un mensaje por teléfono a un amigo de viaje. Pasan dos minutos y no hay respuesta.", "You text a friend who is travelling. Two minutes go by and there is no answer.", chain([["vos", "you"], ["¿?", "?", "gold", ["sin señal", "no signal"]], ["tu amigo", "your friend"]])],
    ["Contá en cuántos lugares se pudo cortar: a la ida, o a la vuelta. En cada caso, ¿lo leyó?", "Count in how many places it could have been cut: on the way there, or on the way back. In each case, did they read it?", { a0: A(205, 100, 234, 100, "hot"), y: A(234, 122, 205, 122, "hot"), ...Q(["¿ida o vuelta?", "there or back?"]) }],
    ["A la ida, no; a la vuelta, sí. Desde acá se ven igual: el silencio no es un «no».", "On the way there, no; on the way back, yes. From here they look the same: silence is not a “no”.", Q(["quizás llegó, quizás no", "maybe it arrived, maybe not"], "ok")],
  ];
  D["ignored-slip"] = [2,
    ["Dejás un paquete en el mostrador y te dan un talón. El resultado del envío se va a leer ahí.", "You leave a parcel at the counter and they give you a slip. The outcome of the delivery will be read there.", chain([["tu código", "your code"], ["talón", "slip", "gold", "Future"], ["broker", "broker"]])],
    ["Tirás el talón y te vas. Más tarde rechazan el paquete. ¿Por dónde te enterarías?", "You throw the slip away and leave. Later the parcel is refused. How would you find out?", { ...chain([["tu código", "your code", "hot", ["ya siguió", "moved on"]], ["talón", "slip", "off", ["a la basura", "in the bin"]], ["broker", "broker", "bad", ["rechaza", "refuses"]]]), ...Q("?") }],
    ["Por ningún lado. Hay que leer el Future o pasar un callback: si no, la falla pasa en silencio.", "Nowhere. You have to read the Future or pass a callback: otherwise the failure goes by in silence.", Q(["la falla estaba en el talón", "the failure was in the slip"], "bad")],
  ];
  D["slow-callback"] = [2,
    ["Un solo cadete lleva todos los paquetes al correo. A la vuelta, te cuenta cómo le fue con cada uno.", "A single messenger takes every parcel to the post office. On the way back, they tell you how each one went.", chain([["tu código", "your code", "", "send()"], ["cadete", "messenger", "gold", ["otro hilo", "another thread"]], ["broker", "broker"]])],
    ["Un día le pedís que, antes de seguir, te escriba un informe de media hora. ¿Qué pasa con los demás paquetes? ¿Quién está haciendo tu informe?", "One day you ask them to write you a half hour report before going on. What happens to the other parcels? Who is doing your report?", { b1: B(240, 80, 160, 54, ["cadete", "messenger"], "hot", ["escribiendo…", "writing…"]), ...Q("?") }],
    ["Esperan. El callback corre en el hilo de red del productor: si es lento, frena todos los envíos.", "They wait. The callback runs on the producer’s I/O thread: if it is slow, it holds up every send.", { b1: B(240, 80, 160, 54, ["hilo de red", "I/O thread"], "bad", ["corre tu callback", "runs your callback"]), ...Q(["callback corto, siempre", "keep the callback short"], "ok") }],
  ];

  // Consumer groups
  D["two-teams"] = [2,
    ["Un diario llega a una oficina. Si dos personas comparten el mismo ejemplar, se lo reparten: una lee deportes, la otra, economía.", "A newspaper arrives at an office. If two people share the same copy, they split it: one reads sports, the other, business.", { ...tray("r", 30, ["1", "2", "3", "4"], { w: 80 }), a: B(100, 125, 180, 46, ["lee 1 y 2", "reads 1 and 2"]), b: B(360, 125, 180, 46, ["lee 3 y 4", "reads 3 and 4"]) }],
    ["Pero las dos necesitan leerlo todo. Compartir el ejemplar no sirve. ¿Qué cambiarías? ¿Qué es «el ejemplar» en Kafka?", "But both need to read all of it. Sharing the copy does not work. What would you change? What is “the copy” in Kafka?", { a: B(100, 125, 180, 46, ["cocina", "kitchen"], "hot", ["necesita todo", "needs it all"]), b: B(360, 125, 180, 46, ["facturación", "billing"], "hot", ["necesita todo", "needs it all"]), ...Q("?", "hot", 205) }],
    ["Un ejemplar para cada una: cada aplicación con su propio group.id. Adentro de un grupo se reparte; entre grupos, no.", "One copy for each: each application with its own group.id. Inside a group the work is split; between groups, it is not.", { a: B(100, 125, 180, 46, ["cocina", "kitchen"], "ok", "group.id = kitchen"), b: B(360, 125, 180, 46, ["facturación", "billing"], "ok", "group.id = billing"), q: null }],
  ];
  D["one-owner"] = [2,
    ["Una libreta con tareas en orden: abrir la caja, cobrar, cerrar la caja.", "A notebook with tasks in order: open the till, charge, close the till.", tray("r", 40, [["abrir", "open"], ["cobrar", "charge"], ["cerrar", "close"]], { w: 100 })],
    ["Dos personas toman tareas de la misma libreta a la vez. Una es rápida y la otra es lenta. ¿En qué orden terminan? Con eso en mente, ¿cuántas dejarías por libreta?", "Two people take tasks from the same notebook at the same time. One is fast and the other is slow. In what order do they finish? With that in mind, how many would you allow per notebook?", { a: B(100, 125, 180, 46, ["lenta", "slow"], "gold", ["cobrar…", "charge…"]), b: B(360, 125, 180, 46, ["rápida", "fast"], "hot", ["cerrar: listo", "close: done"]), ...Q("?", "hot", 205) }],
    ["Una sola: así el orden se cumple. En un grupo, cada partición tiene un único dueño.", "Just one: that way the order holds. In a group, each partition has a single owner.", { a: B(230, 125, 180, 46, ["un solo dueño", "a single owner"], "ok"), b: null, q: null }],
  ];
  D["next-page"] = [2,
    ["Un señalador va en la página que toca leer cuando vuelvas.", "A bookmark goes on the page to read when you come back.", { ...tray("r", 80, ["7||ok", "8", "9", "10"]), k: X(147, 70, ["señalador", "bookmark"], "hot"), h: X(320, 40, ["leíste la 7", "you read page 7"]) }],
    ["Leíste también la 8 y la 9. Si lo dejás en la 9, ¿qué vas a leer mañana? ¿Dónde lo pondrías?", "You read 8 and 9 too. If you leave it at 9, what will you read tomorrow? Where would you put it?", { r1: R(123, 90, "8", "ok", 48), r2: R(176, 90, "9", "ok", 48), k: X(200, 70, ["¿acá?", "here?"], "bad"), h: null, ...Q("?") }],
    ["En la 10, la próxima. Se confirma siempre uno más que el último que terminaste.", "At 10, the next one. You always commit one more than the last one you finished.", { k: X(253, 70, ["señalador", "bookmark"], "ok"), ...Q(["último + 1", "last + 1"], "ok") }],
  ];
  D["who-tracks"] = [2,
    ["Un turno de guardia. Cada persona avisa cada tanto que sigue ahí.", "A shift on duty. Each person reports now and then that they are still there.", { a: B(20, 30, 150, 44, ["miembro 1", "member 1"]), b: B(20, 88, 150, 44, ["miembro 2", "member 2"]), c: B(20, 146, 150, 44, ["miembro 3", "member 3"]) }],
    ["Si se avisaran entre ellos, y el que lleva la lista se va, se pierde la lista. ¿A quién le avisarían, que siempre esté?", "If they told each other, and the one who keeps the list leaves, the list is lost. Whom would they tell, that is always there?", { k: B(400, 88, 200, 50, "?", "hot", ["lleva la lista", "keeps the list"]), x: A(175, 52, 394, 100), y: A(175, 110, 394, 113), z: A(175, 168, 394, 126) }],
    ["A un broker, que hace de coordinador del grupo. Si alguien deja de avisar, reparte de nuevo sus particiones.", "A broker, which acts as the coordinator of the group. If someone stops reporting, it deals their partitions again.", { k: B(400, 88, 200, 50, ["coordinador", "coordinator"], "ok", ["un broker", "a broker"]) }],
  ];

  // Replication and durability
  D["factor"] = [2,
    ["Una partitura importante. El director manda hacer fotocopias, y guarda cada una en un edificio distinto.", "An important score. The conductor has photocopies made, and keeps each one in a different building.", opts([["edificio 1", "building 1", "ok", "P0"], ["edificio 2", "building 2", "ok", "P0"], ["edificio 3", "building 3", "ok", "P0"]], -1, 75, 56)],
    ["¿Ahora hay más música para tocar, o la misma, más segura? ¿Pueden tocar tres orquestas partes distintas gracias a eso?", "Is there more music to play now, or the same, only safer? Can three orchestras play different parts thanks to that?", Q("?")],
    ["La misma, tres veces. Las réplicas cuidan los datos; lo que reparte trabajo son las particiones.", "The same, three times. Replicas protect the data; what shares out work is partitions.", Q(["3 copias de cada partición", "3 copies of each partition"], "ok")],
  ];
  D["one-basket"] = [2,
    ["Tres copias de las llaves de tu casa, en tres llaveros. Los tres llaveros, en la misma mochila.", "Three copies of the keys to your home, on three key rings. The three key rings, in the same backpack.", { l: L(90, 50, 460, 100, "gold"), n: X(320, 40, ["la mochila", "the backpack"], "gold"), a: B(110, 75, 130, 50, ["llavero 1", "ring 1"], "ok"), b: B(255, 75, 130, 50, ["llavero 2", "ring 2"], "ok"), c: B(400, 75, 130, 50, ["llavero 3", "ring 3"], "ok") }],
    ["Se rompe un llavero: tenés otros dos. ¿Y si perdés la mochila? Pensá qué comparten los tres contenedores.", "One ring breaks: you have two more. And if you lose the backpack? Think what the three containers share.", { a: B(110, 75, 130, 50, ["llavero 1", "ring 1"], "off", ["roto", "broken"]), ...Q("?") }],
    ["La laptop. Las copias cuidan de lo que no comparten: un contenedor, sí; la máquina entera, no.", "The laptop. Copies protect against what they do not share: one container, yes; the whole machine, no.", { l: L(90, 50, 460, 100, "bad"), n: X(320, 40, ["la laptop", "the laptop"], "bad"), ...Q(["si cae ella, caen las tres", "if it goes, all three go"], "bad") }],
  ];
  D["who-asks-min"] = [2,
    ["Un portero cuenta cuántos hay adentro antes de dejar pasar. Pero solo a quien muestra una entrada que lo pide.", "A doorkeeper counts how many are inside before letting anyone in. But only for those whose ticket asks for it.", { p: B(230, 35, 180, 56, ["portero", "doorkeeper"], "gold", ["mínimo: 2 · hay 1", "minimum: 2 · there is 1"]), a: B(20, 40, 150, 46, "acks=all") }],
    ["Con acks=all, el portero cuenta y frena. ¿Qué dice la entrada con acks=1 sobre las otras copias? ¿Tendría algo que contar?", "With acks=all, the doorkeeper counts and stops you. What does a ticket with acks=1 say about the other copies? Would there be anything to count?", { a: B(20, 40, 150, 46, "acks=all", "bad", ["frenado", "stopped"]), b: B(20, 125, 150, 46, "acks=1", "hot", "?") }],
    ["Nada: solo le importa el líder. Pasa, y el mínimo no lo protege.", "Nothing: it only cares about the leader. It gets in, and the minimum does not protect it.", { b: B(20, 125, 150, 46, "acks=1", "gold", ["pasa", "gets in"]), d: B(470, 120, 150, 56, ["líder", "leader"], "gold", ["la única copia", "the only copy"]), x: A(175, 148, 464, 148) }],
  ];
  D["receipt-limit"] = [2,
    ["El correo te sella un recibo. El sello lo pone quien recibió el paquete en el mostrador.", "The post office stamps your receipt. The stamp is put by whoever took the parcel at the counter.", chain([["vos", "you", "gold", ["con el recibo", "with the receipt"]], ["correo", "post office", "ok", ["lo guardó", "stored it"]], ["destinatario", "addressee"]])],
    ["Con el sello en la mano, ¿qué podés afirmar de verdad? ¿Que lo abrieron? ¿Que nunca se va a perder? Mirá quién firmó.", "With the stamp in your hand, what can you really claim? That they opened it? That it will never be lost? Look at who signed.", { b2: B(460, 80, 160, 54, ["destinatario", "addressee"], "hot", "?"), ...Q("?") }],
    ["Solo que quien firmó lo guardó: los brokers, con las copias que pediste. De los lectores no dice nada.", "Only that whoever signed it stored it: the brokers, with the copies you asked for. It says nothing about the readers.", { ...chain([["productor", "producer", "gold", ["confirmado", "acknowledged"]], ["brokers", "brokers", "ok", ["lo guardaron", "stored it"]], ["consumidor", "consumer", "dim", ["no se sabe", "unknown"]]]), q: null }],
  ];

  // Errors and retries
  D["keep-trying"] = [2,
    ["Llamás y da ocupado. No es que el número no exista: en un rato puede atender.", "You call and the line is busy. It is not that the number does not exist: in a while someone may answer.", { ...tray("r", 80, [["ocupado", "busy", "gold"]], { w: 90 }) }],
    ["Faltan copias al día, y pueden volver. Es un «ocupado», no un «no existe». ¿Qué harías? ¿Para siempre?", "Some copies are not up to date, and they may come back. It is a “busy”, not a “does not exist”. What would you do? Forever?", { r1: R(165, 90, ["ocupado", "busy"], "gold", 90), r2: R(260, 90, "?", "hot", 90), ...Q("?") }],
    ["Insistir, con un reloj que pone el límite: delivery.timeout.ms. Recién ahí te enterás de la falla.", "Keep trying, with a clock that sets the limit: delivery.timeout.ms. Only then do you hear about the failure.", { r2: R(260, 90, ["ocupado", "busy"], "gold", 90), r3: R(355, 90, ["ocupado", "busy"], "gold", 90), e: L(455, 66, 4, 74, "bad"), ...Q("delivery.timeout.ms", "ok") }],
  ];
  D["two-gates"] = [2,
    ["Un ropero tiene que pasar dos puertas: la de tu casa y la del edificio.", "A wardrobe has to go through two doors: the one of your flat and the one of the building.", chain([["ropero", "wardrobe", "hot", "2 MB"], ["tu puerta", "your door", "", "1 MB"], ["la del edificio", "the building’s", "", "1 MB"]])],
    ["Agrandás la tuya, y pasa. ¿Alguien tocó la otra? ¿De quién es cada una?", "You widen yours, and it gets through. Did anyone touch the other? Whose is each one?", { b1: B(240, 80, 160, 54, ["tu puerta", "your door"], "ok", "3 MB"), b2: B(460, 80, 160, 54, ["la del edificio", "the building’s"], "hot", "1 MB"), ...Q("?") }],
    ["La otra es del tópico: max.message.bytes. Sigue en 1 MB, y ahora el que rechaza es el broker.", "The other belongs to the topic: max.message.bytes. It is still at 1 MB, and now it is the broker that refuses.", { b1: B(240, 80, 160, 54, ["productor", "producer"], "ok", "max.request.size"), b2: B(460, 80, 160, 54, ["tópico", "topic"], "bad", "max.message.bytes"), ...Q("RecordTooLargeException", "bad") }],
  ];
  D["stuck"] = [2,
    ["Leés un libro con una página pegada. Tu dedo está en la 7, y no la podés abrir.", "You read a book with a page glued shut. Your finger is on 7, and you cannot open it.", { ...tray("r", 80, ["5||ok", "6||ok", "7||bad", "8", "9"]), k: X(200, 70, ["dedo", "finger"], "hot") }],
    ["Cerrás el libro y lo volvés a abrir donde está tu dedo. ¿Qué página te toca? ¿Quién movió el dedo?", "You close the book and open it again where your finger is. Which page do you get? Who moved the finger?", Q("poll() → ?")],
    ["La 7, siempre la 7: nadie movió nada. Para seguir hay que decirlo: seek(partición, 8).", "Page 7, always 7: nobody moved anything. To go on you have to say so: seek(partition, 8).", { k: X(253, 70, ["dedo", "finger"], "ok"), ...Q("seek(…, 8)", "ok") }],
  ];

  // Retention and compaction
  D["no-way-back"] = [2,
    ["Rebobinás una cinta hasta donde empieza. Ayer alguien le cortó el primer tramo.", "You rewind a tape to where it starts. Yesterday someone cut off its first stretch.", { ...tray("r", 80, ["0||off", "1||off", "2||off", "3", "4", "5"]), k: X(306, 70, ["vos", "you"], "hot") }],
    ["Rebobinar mueve la cinta bajo el cabezal. ¿Vuelve a pegar lo que se cortó? ¿Hasta dónde llegás?", "Rewinding moves the tape under the head. Does it glue back what was cut? How far do you get?", Q("--to-earliest → ?")],
    ["Hasta el 3, el primero que queda. Un reset mueve al lector, no trae de vuelta los datos.", "To 3, the first one left. A reset moves the reader, it does not bring the data back.", { r0: null, r1: null, r2: null, k: X(253, 70, ["vos", "you"], "ok"), ...Q("earliest = 3", "ok") }],
  ];
  D["whole-boxes"] = [2,
    ["Archivás papeles en cajas. Cuando una se llena, la cerrás y empezás otra.", "You file papers in boxes. When one is full, you close it and start another.", { l0: L(40, 70, 180, 60), l1: L(230, 70, 180, 60), l2: L(420, 70, 180, 60, "hot"), n0: X(130, 60, ["cerrada", "closed"]), n1: X(320, 60, ["cerrada", "closed"]), n2: X(510, 60, ["en uso", "in use"], "hot"), ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(i => ["r" + i, R([50, 105, 160, 240, 295, 350, 430][i], 87, String(i), "", 48)])) }],
    ["Hay que tirar lo viejo. Abrir cada caja y sacar papel por papel lleva todo el día. ¿Qué sería lo rápido?", "What is old has to go. Opening each box and taking out paper by paper takes all day. What would be quick?", Q("?")],
    ["Tirar la caja cerrada entera, cuando todo lo que tiene es viejo. La caja es un segment: por eso el principio avanza a saltos.", "Throwing away the whole closed box, when everything in it is old. The box is a segment: that is why the beginning moves in jumps.", { l0: L(40, 70, 180, 60, "bad"), n0: X(130, 60, ["afuera", "out"], "bad"), r0: R(50, 87, "0", "off", 48), r1: R(105, 87, "1", "off", 48), r2: R(160, 87, "2", "off", 48), ...Q(["se va el segment entero", "the whole segment goes"], "ok") }],
  ];
  D["first-moves"] = [2,
    ["Una calle con casas numeradas del 1 al 6. Vivís en la 5, y te llegan cartas ahí.", "A street with houses numbered 1 to 6. You live at number 5, and your letters arrive there.", tray("r", 80, ["1", "2", "3", "4", "5||hot", "6"], { w: 60 })],
    ["Demuelen la 1, la 2 y la 3. Si te cambiaran el número, ¿qué pasaría con las cartas que ya están en camino?", "They knock down 1, 2 and 3. If they changed your number, what would happen to the letters already on their way?", { r0: R(70, 90, "1", "off", 60), r1: R(135, 90, "2", "off", 60), r2: R(200, 90, "3", "off", 60), ...Q("?") }],
    ["Se perderían, así que nadie cambia de número. Los offsets quedan; lo que cambia es cuál es el primero.", "They would get lost, so nobody changes number. The offsets stay; what changes is which one is the first.", { r0: null, r1: null, r2: null, r3: R(265, 90, "4", "ok", 60), ...Q(["primero = 4", "first = 4"], "ok") }],
  ];
  D["cleaner-later"] = [2,
    ["Una oficina con un servicio de limpieza que viene a la noche. De día, cada uno deja papeles en su escritorio.", "An office with a cleaning service that comes at night. By day, everyone leaves papers on their desk.", { ...tray("r", 40, ["Ana=1", "Leo=1", "Ana=2||hot"], { w: 90 }), c: B(230, 125, 180, 46, ["limpieza", "cleaner"], "dim", ["viene a la noche", "comes at night"]) }],
    ["Llega un papel nuevo que reemplaza a otro. A las tres de la tarde, ¿el viejo sigue en el escritorio?", "A new paper arrives that replaces another. At three in the afternoon, is the old one still on the desk?", Q(["¿y Ana=1?", "and Ana=1?"], "hot", 205)],
    ["Sí, hasta que pasa la limpieza, y solo por segments ya cerrados. Compactar no es pisar un valor al escribir.", "Yes, until the cleaner comes, and only through segments already closed. Compacting is not overwriting a value on write.", { c: B(230, 125, 180, 46, ["limpieza", "cleaner"], "ok", ["pasó", "came"]), r0: R(70, 50, "Ana=1", "off", 90), q: null }],
  ];
  D["both-brooms"] = [2,
    ["Dos personas limpian el mismo depósito. Una deja, de cada producto, solo la última caja.", "Two people clean the same warehouse. One keeps, of each product, only the last box.", { ...tray("r", 80, [["pan, lunes", "bread, Mon"], ["té, martes", "tea, Tue"], ["pan, jueves", "bread, Thu"]], { w: 120 }), h: X(320, 40, ["una mira el producto", "one looks at the product"]) }],
    ["La otra tira todo lo que tiene más de una semana, sin mirar qué es. El té no se movió en un mes, y su última caja es esa. ¿Quién la defiende?", "The other throws away everything older than a week, without looking at what it is. The tea has not moved in a month, and its last box is that one. Who defends it?", { r1: R(195, 90, ["té, hace un mes", "tea, a month ago"], "hot", 120), h: X(320, 40, ["la otra mira la fecha", "the other looks at the date"]), ...Q("?") }],
    ["Nadie. Con compact,delete se aplican las dos reglas: también puede irse el último valor de una clave.", "Nobody. With compact,delete both rules apply: the last value of a key can go too.", { r1: R(195, 90, ["té, hace un mes", "tea, a month ago"], "bad", 120), r0: R(70, 90, ["pan, lunes", "bread, Mon"], "off", 120), ...Q("compact,delete", "bad") }],
  ];

  // Delivery, idempotence and transactions
  D["set-aside"] = [2,
    ["Una fila de trámites de la misma persona: abrir la cuenta, depositar, cerrar la cuenta. El segundo viene mal escrito.", "A queue of paperwork from the same person: open the account, deposit, close the account. The second one is badly written.", tray("r", 40, [["abrir", "open", "ok"], ["depositar", "deposit", "bad"], ["cerrar", "close"]], { w: 110 })],
    ["Lo apartás en una caja y seguís con el tercero. ¿Qué pasa cuando alguien quiera hacer el segundo, después? ¿Y quién mira la caja?", "You set it aside in a box and go on with the third. What happens when someone wants to do the second one, later? And who looks at the box?", { r1: R(300, 135, ["depositar", "deposit"], "bad", 110), l: L(290, 125, 130, 46, "gold"), n: X(275, 153, ["la caja", "the box"], "gold", "end"), r2: R(300, 50, ["cerrar", "close"], "ok", 110), ...Q("?", "hot", 205) }],
    ["La cuenta ya está cerrada: se rompió el orden. Y sin alguien a cargo, la caja se llena. Mover el mensaje es lo fácil.", "The account is already closed: the order was broken. And with nobody in charge, the box fills up. Moving the record is the easy part.", Q(["orden roto · ¿y el dueño?", "order broken · and the owner?"], "bad", 205)],
  ];
  D["how-recognize"] = [2,
    ["Un cartero trae dos sobres iguales. Hay que saber si es el mismo que vuelve, o dos cartas distintas que dicen lo mismo.", "A postman brings two identical envelopes. You have to know whether it is the same one coming back, or two different letters that say the same.", opts([["sobre", "envelope", "", ["hola", "hello"]], ["sobre", "envelope", "", ["hola", "hello"]]])],
    ["Abrirlos no ayuda: adentro dicen lo mismo. ¿Qué tendría que escribir el remitente por fuera?", "Opening them does not help: they say the same inside. What would the sender have to write on the outside?", { ...opts([["sobre", "envelope", "hot", "?"], ["sobre", "envelope", "hot", "?"]]), ...Q("?") }],
    ["Quién es, y un número que sube con cada carta: producer ID y sequence number. El broker nunca mira adentro.", "Who they are, and a number that goes up with each letter: a producer ID and a sequence number. The broker never looks inside.", { ...opts([["productor 9", "producer 9", "ok", ["seq. number 4", "seq. number 4"]], ["productor 9", "producer 9", "bad", ["seq. number 4: repetido", "seq. number 4: repeated"]]], -1, 85, 50), q: null }],
  ];
  D["id-and-effect"] = [2,
    ["Un cajero paga un cheque y después lo tacha de la lista. Si vuelve el mismo cheque, mira la lista.", "A cashier pays a cheque and then crosses it off the list. If the same cheque comes back, they check the list.", chain([["cheque E9", "cheque E9"], ["paga", "pays", "ok"], ["lo anota", "notes it", "gold"]])],
    ["Se corta la luz entre pagar y anotar. Vuelve el cheque. ¿Qué dice la lista? ¿Y si la lista estaba solo en la cabeza del cajero?", "The power goes out between paying and noting it. The cheque comes back. What does the list say? And if the list was only in the cashier’s head?", { b2: B(460, 80, 160, 54, ["lo anota", "notes it"], "bad", ["no llegó", "never did"]), a1: A(405, 107, 454, 107, "bad"), ...Q("?") }],
    ["No dice nada, y se paga dos veces. El pago y la anotación tienen que ser una sola operación: los dos, o ninguno.", "It says nothing, and it is paid twice. The payment and the note have to be a single operation: both, or neither.", { l: L(228, 66, 404, 82, "ok"), b2: B(460, 80, 160, 54, ["lo anota", "notes it"], "ok"), a1: A(405, 107, 454, 107), ...Q(["una sola transacción", "a single transaction"], "ok") }],
  ];
  D["one-box"] = [2,
    ["Quien lleva un libro contable puede borrar una línea de ese libro si algo sale mal.", "Whoever keeps a ledger can cross out a line of that ledger if something goes wrong.", { l: L(60, 60, 280, 100, "ok"), n: X(200, 50, ["su propio libro", "their own ledger"], "ok"), a: B(80, 85, 240, 50, ["una línea", "a line"], "", ["se puede tachar", "can be crossed out"]) }],
    ["Lo que pasó en otro negocio, no lo puede deshacer. Kafka lleva su log. De la lista de la pregunta, ¿qué cosas están escritas ahí adentro?", "What happened in another shop, they cannot undo. Kafka keeps its log. Of the list in the question, which things are written in there?", { b: B(420, 85, 180, 50, ["otro negocio", "another shop"], "hot", ["fuera del libro", "not in the ledger"]), ...Q("?") }],
    ["Los mensajes de salida y los offsets del consumidor: las dos cosas son escrituras en Kafka. Un pago o una llamada HTTP, no.", "The output records and the consumer offsets: both are writes to Kafka. A payment or an HTTP call is not.", { n: X(200, 50, "Kafka", "ok"), a: B(80, 85, 240, 50, ["salida + offsets", "output + offsets"], "ok"), b: B(420, 85, 180, 50, ["pago · HTTP", "payment · HTTP"], "bad", ["afuera", "outside"]), q: null }],
  ];

  // Schemas
  D["backward-name"] = [2,
    ["Un reproductor nuevo de discos. Lo primero que preguntás: ¿pasa los discos que ya tengo?", "A new record player. The first thing you ask: does it play the discs I already have?", { a: B(40, 30, 200, 50, ["discos viejos", "old discs"]), b: B(400, 30, 200, 50, ["reproductor nuevo", "new player"]), c: B(40, 130, 200, 50, ["discos nuevos", "new discs"]), d: B(400, 130, 200, 50, ["reproductor viejo", "old player"]) }],
    ["Hay dos preguntas posibles, y miran para lados distintos. «Backward» es mirar para atrás. ¿Cuál de las dos mira al pasado?", "There are two possible questions, and they look in different directions. “Backward” is looking back. Which of the two looks at the past?", { x: A(245, 55, 394, 55, "hot"), y: A(245, 155, 394, 155, "hot"), ...Q("?", "hot", 110) }],
    ["La primera: el lector nuevo puede leer los datos viejos. La otra es forward.", "The first: the new reader can read the old data. The other is forward.", { x: A(245, 55, 394, 55, "ok"), y: A(245, 155, 394, 155), xn: X(320, 45, "backward", "ok"), yn: X(320, 145, "forward"), q: null }],
  ];
  D["fill-gap"] = [2,
    ["Un formulario nuevo tiene una casilla más que el viejo: «idioma».", "A new form has one more box than the old one: “language”.", { ...tray("o", 30, [["nombre", "name", "ok"], ["ciudad", "city", "ok"]], { w: 130, x: 180, W: 430 }), ...tray("n", 120, [["nombre", "name"], ["ciudad", "city"], ["idioma", "language", "hot"]], { w: 130, x: 180, W: 430 }), t1: X(165, 58, ["dato viejo", "old data"], "", "end"), t2: X(165, 148, ["lector nuevo", "new reader"], "", "end") }],
    ["Llega uno viejo, y esa casilla no existe. Quien lo lee necesita poner algo ahí. ¿De dónde lo saca? Fijate qué trae el campo de la pregunta.", "An old one arrives, and that box does not exist. Whoever reads it needs to put something there. Where do they get it from? Look at what the field in the question comes with.", { o2: R(460, 40, "?", "hot", 130) }],
    ["Del valor por defecto: llena lo que falta. Sin él, el dato viejo no se podría leer.", "From the default: it fills what is missing. Without it, the old data could not be read.", { o2: R(460, 40, ["por defecto", "default"], "ok", 130) }],
  ];
  D["mail-carrier"] = [2,
    ["Le das una carta al cartero. Está escrita en un idioma que nadie entiende.", "You give the postman a letter. It is written in a language nobody understands.", chain([["escribe", "writes", "hot", ["cualquier cosa", "anything"]], ["cartero", "postman"], ["lee", "reads"]])],
    ["El cartero mira la dirección y el peso. ¿Abre el sobre? ¿Quién se va a dar cuenta del problema, y cuándo?", "The postman looks at the address and the weight. Do they open the envelope? Who will notice the problem, and when?", { b1: B(240, 80, 160, 54, ["cartero", "postman"], "gold", ["¿lo abre?", "opens it?"]), ...Q("?") }],
    ["No lo abre. El broker guarda bytes; el schema lo miran quien escribe y quien lee, y ahí se rompe.", "They do not open it. The broker stores bytes; the schema is looked at by whoever writes and whoever reads, and that is where it breaks.", { b0: B(20, 80, 160, 54, ["productor", "producer"], "", ["¿valida?", "validates?"]), b1: B(240, 80, 160, 54, "broker", "ok", ["guarda bytes", "stores bytes"]), b2: B(460, 80, 160, 54, ["consumidor", "consumer"], "bad", ["no lo puede leer", "cannot read it"]), q: null }],
  ];

  // Connect
  D["open-shop"] = [2,
    ["Un cartel dice «abierto». El cartel lo prende el dueño, a la mañana.", "A sign says “open”. The owner turns it on, in the morning.", { a: B(60, 70, 220, 60, ["cartel", "sign"], "ok", ["abierto", "open"]) }],
    ["Adentro puede faltar el que atiende, o no haber nada en los estantes. ¿Qué mirarías para saber si se vende?", "Inside, the person who serves may be missing, or the shelves may be empty. What would you look at to know if anything is being sold?", { b: B(360, 30, 220, 50, ["quien atiende", "who serves"], "hot", "?"), c: B(360, 110, 220, 50, ["lo vendido hoy", "sold today"], "hot", "?"), ...Q("?") }],
    ["Las tareas, y si los datos avanzan. El connector y sus tareas tienen estados separados.", "The tasks, and whether the data moves forward. The connector and its tasks have separate states.", { a: B(60, 70, 220, 60, ["connector", "connector"], "ok", "RUNNING"), b: B(360, 30, 220, 50, ["tarea", "task"], "bad", "FAILED"), c: B(360, 110, 220, 50, ["datos", "data"], "bad", ["parados", "stopped"]), q: null }],
  ];
  D["skipped"] = [2,
    ["Una cinta con piezas. Antes, una pieza rota paraba la cinta. Ahora le dijiste que siga.", "A conveyor with pieces. Before, a broken piece stopped the belt. Now you told it to go on.", { ...tray("r", 40, ["1||ok", "2||ok", "✗||bad", "4||ok", "5||ok"], { w: 70 }), d: B(420, 125, 180, 46, ["destino", "destination"], "", "1, 2, 4, 5") }],
    ["La rota se saltea. ¿Le dijiste a alguien que la guarde, o que avise? Pensá qué queda escrito en algún lado.", "The broken one is skipped. Did you tell anyone to keep it, or to report it? Think what is left written anywhere.", { b: B(60, 125, 260, 46, ["¿la rota?", "the broken one?"], "hot") }],
    ["Nada. El destino no la recibe, y nadie la guarda. Para eso hace falta un dead letter topic.", "Nothing. The destination does not get it, and nobody keeps it. That is what a dead letter topic is for.", { b: B(60, 125, 260, 46, ["nadie la guardó", "nobody kept it"], "bad", ["falta el dead letter topic", "no dead letter topic"]) }],
  ];
  D["crash-window"] = [2,
    ["Escribís en la base, y después en Kafka. Son dos pasos, en dos sistemas.", "You write to the database, and then to Kafka. Two steps, in two systems.", chain([["base", "database", "ok", ["paso 1", "step 1"]], ["Kafka", "Kafka", "", ["paso 2", "step 2"]]])],
    ["El programa se puede caer en cualquier momento. Marcá los momentos con el dedo: antes, entre los dos, después. ¿En cuál queda algo a medias?", "The program can crash at any moment. Point at the moments with your finger: before, between the two, after. In which one is something left half done?", { m0: X(20, 160, ["¿antes?", "before?"], "hot", "start"), m1: X(320, 160, ["¿en el medio?", "in between?"], "hot"), m2: X(620, 160, ["¿después?", "after?"], "hot", "end") }],
    ["En el medio: la base tiene el pedido y Kafka no. El outbox escribe las dos cosas en la base, de una sola vez.", "In between: the database has the order and Kafka does not. The outbox writes both things to the database, at once.", { m0: null, m2: null, m1: X(320, 160, ["acá se pierde uno", "one is lost here"], "bad"), b1: B(440, 80, 180, 54, "Kafka", "bad", ["nunca llegó", "never arrived"]) }],
  ];
  D["relay-again"] = [2,
    ["Un cadete lleva avisos. Entrega uno, y al volver lo tacha de su lista.", "A messenger carries notices. They deliver one, and cross it off their list on the way back.", chain([["lista", "list", "", ["aviso 12", "notice 12"]], ["cadete", "messenger"], ["entregado", "delivered", "ok", ["aviso 12", "notice 12"]]])],
    ["Lo entrega, y se desmaya antes de tacharlo. Mañana otro cadete agarra la lista. ¿Qué ve? ¿Qué hace?", "They deliver it, and faint before crossing it off. Tomorrow another messenger takes the list. What do they see? What do they do?", { b0: B(20, 80, 160, 54, ["lista", "list"], "hot", ["12, sin tachar", "12, not crossed off"]), b1: B(240, 80, 160, 54, ["otro cadete", "another one"], "hot"), ...Q("?") }],
    ["Lo entrega otra vez. Quien recibe tiene que reconocer el 12: por eso viaja el ID del evento.", "They deliver it again. The receiver has to recognize number 12: that is why the event ID travels with it.", { b2: B(460, 80, 160, 54, ["dos veces", "twice"], "gold", ["aviso 12", "notice 12"]), ...Q(["se descarta por su ID", "dropped by its ID"], "ok") }],
  ];

  // Streams
  D["where-runs"] = [2,
    ["Hay herramientas que se instalan como un servidor aparte. Y hay bibliotecas, que agregás a tu proyecto como cualquier otra.", "There are tools you install as a separate server. And there are libraries, which you add to your project like any other.", { a: B(60, 75, 220, 60, ["servidor aparte", "separate server"], "", ["se instala", "installed"]), b: B(360, 75, 220, 60, ["biblioteca", "library"], "", ["se importa", "imported"]) }],
    ["En el laboratorio, para correr la topología, ¿levantaste un servicio nuevo, o arrancaste un programa Java?", "In the lab, to run the topology, did you start a new service, or a Java program?", Q("?")],
    ["Un programa Java. Kafka Streams corre adentro de tu proceso: la topología, sus tareas y su estado viven en tu JVM.", "A Java program. Kafka Streams runs inside your process: the topology, its tasks and its state live in your JVM.", { a: B(60, 75, 220, 60, ["servidor aparte", "separate server"], "off"), b: B(360, 75, 220, 60, ["tu aplicación", "your application"], "ok", "Kafka Streams"), q: null }],
  ];
  D["result-type"] = [2,
    ["Dos máquinas. Una junta cosas y devuelve lo mismo que entró: jugo con jugo, y sale jugo.", "Two machines. One combines things and returns the same that went in: juice with juice, and juice comes out.", { a: B(60, 40, 520, 50, ["jugo + jugo = jugo", "juice + juice = juice"], "", ["mismo tipo", "same type"]) }],
    ["La otra empieza con un recipiente que elegís vos, y puede devolver otra cosa: entran frutas, sale un peso. Tus importes entran como texto. ¿Qué querés que salga?", "The other starts with a container you choose, and can return something else: fruit goes in, a weight comes out. Your amounts go in as text. What do you want to come out?", { b: B(60, 115, 520, 50, ["fruta + fruta = kilos", "fruit + fruit = kilos"], "", ["otro tipo", "another type"]), ...Q(["texto → ?", "text → ?"], "hot", 200) }],
    ["Un número: otro tipo. Eso lo hace aggregate. reduce devuelve siempre el tipo que recibe.", "A number: another type. That is aggregate. reduce always returns the type it receives.", { a: B(60, 40, 520, 50, "reduce", "dim", ["mismo tipo", "same type"]), b: B(60, 115, 520, 50, "aggregate", "ok", ["texto → número", "text → number"]), q: null }],
  ];
  D["late-rename"] = [2,
    ["Una imprenta de tarjetas. Llega un pedido, mira la agenda, imprime con el nombre que figura hoy.", "A card printer. An order comes in, it looks at the address book, and prints with the name shown today.", chain([["pedido", "order", "hot"], ["agenda", "address book", "gold", "Ana"], ["tarjeta", "card", "ok", "Ana"]])],
    ["Mañana cambian la agenda: ahora dice «Ana María». ¿Alguien fue a buscar las tarjetas ya entregadas? ¿Qué hace arrancar la imprenta?", "Tomorrow the address book changes: now it says “Ana Maria”. Did anyone go and collect the cards already delivered? What sets the printer going?", { b0: B(20, 80, 160, 54, ["ningún pedido", "no order"], "dim"), b1: B(240, 80, 160, 54, ["agenda", "address book"], "hot", "Ana M."), ...Q("?") }],
    ["Solo un pedido la hace arrancar. La tabla cambió para lo que venga; lo que ya salió queda como estaba.", "Only an order sets it going. The table changed for what comes next; what already came out stays as it was.", Q(["dispara el stream, no la tabla", "the stream triggers, not the table"], "ok")],
  ];
  D["still-open"] = [2,
    ["Una mesa de votación junta votos de 20 a 30, y espera 10 más por los demorados. El reloj avanza con la hora de cada voto que llega.", "A polling station takes votes from 20 to 30, and waits 10 more for the late ones. The clock moves with the time of each vote that arrives.", { ax: L(60, 120, 520, 4), w: L(140, 70, 160, 44, "ok"), wn: X(220, 60, ["de 20 a 30", "from 20 to 30"], "ok"), g: L(302, 70, 160, 44, "gold"), gn: X(382, 60, ["espera: 10", "waits: 10"], "gold") }],
    ["El reloj va por 36, y llega un voto de las 24. Dos preguntas: ¿cuándo cierra la mesa? ¿Ya pasó esa hora?", "The clock is at 36, and a vote from 24 arrives. Two questions: when does the station close? Has that time gone by?", { now: L(396, 64, 4, 60, "hot"), nw: X(398, 150, ["ahora: 36", "now: 36"], "hot"), r: R(190, 14, "24", "hot", 40), ...Q("?") }],
    ["Cierra a las 40, y son las 36: entra. Hacé la misma suma con los números de la pregunta.", "It closes at 40, and it is 36: it gets in. Do the same sum with the numbers of the question.", { r: R(190, 79, "24", "ok", 40), ...Q(["cierre = fin + grace", "closing = end + grace"], "ok") }],
  ];
  D["spare-instance"] = [2,
    ["Un edificio con dos ascensores y un ascensorista para cada uno.", "A building with two lifts and one operator for each.", opts([["ascensor 1", "lift 1", "ok", ["con ascensorista", "with operator"]], ["ascensor 2", "lift 2", "ok", ["con ascensorista", "with operator"]]], -1, 80, 56)],
    ["Contratan a un tercero. ¿Aparece un ascensor más? ¿Qué decide cuántos hay? Ahora contá los de la pregunta: las particiones de entrada.", "They hire a third. Does another lift appear? What decides how many there are? Now count the ones in the question: the input partitions.", { ...opts([["ascensor 1", "lift 1", "ok"], ["ascensor 2", "lift 2", "ok"], ["¿?", "?", "hot", ["el tercero", "the third"]]], -1, 80, 56), ...Q("?") }],
    ["Una tarea por partición, y ni una más. La instancia que sobra espera, o guarda copias si se lo pedís.", "One task per partition, and not one more. The spare instance waits, or holds copies if you ask for it.", { ...opts([["tarea 0", "task 0", "ok"], ["tarea 1", "task 1", "ok"], ["sin tarea", "no task", "dim", ["espera", "waits"]]], -1, 80, 56), ...Q(["tareas = particiones", "tasks = partitions"], "ok") }],
  ];
  D["thread-falls"] = [2,
    ["En un taller, un empleado se desmaya. El encargado tiene que decidir algo, y solo puede decidir sobre lo que maneja.", "In a workshop, an employee faints. The manager has to decide something, and can only decide about what they run.", { l: L(40, 40, 560, 120), n: X(320, 32, ["la empresa", "the company"]), l2: L(60, 60, 330, 80), n2: X(225, 80, ["este taller", "this workshop"], "sm"), a: B(80, 90, 130, 40, ["empleado", "employee"], "bad"), b: B(230, 90, 130, 40, ["empleado", "employee"], "ok"), c: B(430, 80, 150, 50, ["otro taller", "another one"]) }],
    ["Mirá los tres tamaños: la persona, el taller, la empresa entera. ¿Qué podría hacer con cada uno? El trabajo que lo desmayó, ¿desaparece?", "Look at the three sizes: the person, the workshop, the whole company. What could they do with each? The job that made them faint, does it go away?", Q("?")],
    ["Poner a otro en su lugar, cerrar este taller, o cerrar todo: REPLACE_THREAD, SHUTDOWN_CLIENT, SHUTDOWN_APPLICATION. Quien reemplaza recibe el mismo trabajo.", "Put another in their place, close this workshop, or close everything: REPLACE_THREAD, SHUTDOWN_CLIENT, SHUTDOWN_APPLICATION. The replacement gets the same job.", { a: B(80, 90, 130, 40, ["otro hilo", "another thread"], "gold"), b: B(230, 90, 130, 40, ["hilo", "thread"], "ok"), n: X(320, 32, ["la aplicación", "the application"]), n2: X(225, 80, ["este cliente", "this client"], "sm"), c: B(430, 80, 150, 50, ["otro cliente", "another client"]), q: null }],
  ];

  // Security
  D["badge"] = [2,
    ["Entrás a la empresa con tu credencial. En la puerta ya saben cómo te llamás.", "You enter the company with your badge. At the door they already know your name.", chain([["vos", "you"], ["puerta", "door", "ok", ["sos Ana", "you are Ana"]], ["caja fuerte", "safe", "", "?"]])],
    ["Caminás hasta la caja fuerte. ¿Tu nombre alcanza para abrirla? ¿Qué habría que mirar ahí?", "You walk to the safe. Is your name enough to open it? What would have to be looked at there?", { b2: B(460, 80, 160, 54, ["caja fuerte", "safe"], "hot", ["¿la abre?", "opens?"]), ...Q("?") }],
    ["Otra lista: quién puede hacer qué, y con qué. Saber quién sos y dejarte escribir son dos controles.", "Another list: who may do what, and with what. Knowing who you are and letting you write are two checks.", { ...chain([["cliente", "client"], ["autenticación", "authentication", "ok", ["quién sos", "who you are"]], ["autorización", "authorization", "gold", ["qué podés", "what you may do"]]]), q: null }],
  ];
  D["postcard"] = [2,
    ["Mandás una postal firmada. Quien la recibe reconoce tu firma.", "You send a signed postcard. Whoever gets it recognizes your signature.", chain([["vos", "you", "ok", ["firmada", "signed"]], ["el camino", "the way", "", ["varias manos", "several hands"]], ["quien recibe", "receiver", "ok", ["te reconoce", "knows you"]]])],
    ["En el camino pasa por varias manos, sin sobre. Y la firma es tu contraseña. ¿Qué parte está resuelta, y cuál no?", "On the way it goes through several hands, with no envelope. And the signature is your password. Which part is solved, and which is not?", { b1: B(240, 80, 160, 54, ["el camino", "the way"], "hot", ["¿quién la lee?", "who reads it?"]), ...Q("?") }],
    ["Saben quién sos, pero cualquiera en el medio lee la contraseña. El sobre es TLS.", "They know who you are, but anyone in between reads the password. The envelope is TLS.", { b1: B(240, 80, 160, 54, ["el camino", "the way"], "bad", ["a la vista", "in plain sight"]), ...Q(["SASL dice quién · TLS cierra el sobre", "SASL says who · TLS seals the envelope"], "ok") }],
  ];
  D["read-only-list"] = [2,
    ["Una biblioteca con una lista de permisos. Al lado de tu nombre dice, para la sala azul: «leer».", "A library with a list of permissions. Next to your name it says, for the blue room: “read”.", tray("r", 80, [["Ana", "Ana"], ["sala azul", "blue room"], ["leer", "read", "ok"]], { w: 130 })],
    ["Sacás una birome y vas a escribir en un libro. ¿Qué busca el bibliotecario en la lista? ¿Lo encuentra?", "You take out a pen and go to write in a book. What does the librarian look for on the list? Is it there?", Q(["¿escribir?", "write?"])],
    ["No está, así que no. Los permisos van uno por operación: READ no incluye WRITE.", "It is not there, so no. Permissions go one per operation: READ does not include WRITE.", { ...tray("r", 80, [["billing", "billing"], ["orders", "orders"], ["READ", "READ", "ok"]], { w: 130 }), ...Q("WRITE → TopicAuthorizationException", "bad") }],
  ];

  // Operations and tools
  D["what-they-feel"] = [2,
    ["Una heladera hace ruido. La luz prende. El motor anda.", "A fridge hums. The light comes on. The motor runs.", opts([["hace ruido", "it hums", "ok"], ["prende la luz", "light on", "ok"], ["anda el motor", "motor runs", "ok"]])],
    ["La leche está tibia. ¿Cuál de esas tres cosas te lo dijo? ¿Qué te habría avisado a tiempo?", "The milk is warm. Which of those three told you? What would have warned you in time?", Q(["la leche: tibia", "the milk: warm"], "bad")],
    ["Medir la leche: lo que le importa a quien usa la heladera. Después, el motor ayuda a explicar por qué.", "Measuring the milk: what matters to whoever uses the fridge. After that, the motor helps explain why.", { ...opts([["¿llegó a tiempo?", "did it arrive in time?", "ok"], ["proceso", "process", "dim"], ["logs", "logs", "dim"]]), ...Q(["primero lo que vive el usuario", "first, what the user lives"], "ok") }],
  ];
  D["narrow-pipe"] = [2,
    ["Una cocina con tres cocineros y un solo horno. Los pedidos se acumulan.", "A kitchen with three cooks and a single oven. The orders pile up.", { a: B(40, 20, 150, 44, ["cocinero 1", "cook 1"], "gold", ["espera", "waits"]), b: B(40, 84, 150, 44, ["cocinero 2", "cook 2"], "gold", ["espera", "waits"]), c: B(40, 148, 150, 44, ["cocinero 3", "cook 3"], "gold", ["espera", "waits"]), h: B(430, 80, 170, 52, ["horno", "oven"], "bad", ["siempre lleno", "always full"]), x: A(195, 42, 424, 92), y: A(195, 106, 424, 106), z: A(195, 170, 424, 120) }],
    ["Contratás a dos más. ¿Cuántos platos por hora saca el horno ahora? ¿Qué están haciendo los cinco?", "You hire two more. How many dishes per hour does the oven make now? What are all five doing?", { q: X(300, 210, "?", "big hot") }],
    ["Los mismos platos, y cinco esperando. Primero se busca lo que frena: acá es la base de datos.", "The same dishes, and five waiting. First you look for what holds it back: here it is the database.", { h: B(430, 80, 170, 52, ["base de datos", "database"], "bad", ["el límite", "the limit"]), a: B(40, 20, 150, 44, ["consumidor 1", "consumer 1"], "gold", ["espera", "waits"]), b: B(40, 84, 150, 44, ["consumidor 2", "consumer 2"], "gold", ["espera", "waits"]), c: B(40, 148, 150, 44, ["consumidor 3", "consumer 3"], "gold", ["espera", "waits"]), q: null }],
  ];
  D["lock-on-door"] = [2,
    ["Una vidriera con un cartel: «solo mirar». Detrás hay una puerta de servicio, y vos tenés la llave.", "A shop window with a sign: “look only”. Behind it there is a service door, and you have the key.", { a: B(40, 30, 190, 50, ["vidriera", "window"], "", ["solo mirar", "look only"]), b: B(40, 130, 190, 50, ["puerta de servicio", "service door"], "", ["la misma llave", "the same key"]), k: B(430, 80, 170, 54, ["el depósito", "the store room"], "gold"), x: A(235, 55, 424, 98), y: A(235, 155, 424, 116) }],
    ["El cartel frena a quien entra por la vidriera. ¿Y a quien usa la llave por la otra puerta? ¿Quién tendría que decirle que no?", "The sign stops whoever comes through the window. And whoever uses the key at the other door? Who would have to say no?", { b: B(40, 130, 190, 50, ["un script", "a script"], "hot", ["con la misma llave", "with the same key"]), ...Q("?", "hot", 210) }],
    ["El depósito mismo: el broker, con sus ACL. El solo lectura es de la consola, y termina en la consola.", "The store room itself: the broker, with its ACLs. Read-only belongs to the console, and ends at the console.", { a: B(40, 30, 190, 50, ["consola", "console"], "", "READONLY=true"), k: B(430, 80, 170, 54, "broker", "ok", "ACL"), q: null }],
  ];
  D["three-lags"] = [2,
    ["Tres pilas de platos para lavar: 4, 1 y 3.", "Three piles of dishes to wash: 4, 1 and 3.", opts([["pila 1", "pile 1", "", "4"], ["pila 2", "pile 2", "", "1"], ["pila 3", "pile 3", "", "3"]], -1, 75, 56)],
    ["Uno te dice «quedan 8». Otro te dice «4, 1 y 3». ¿Alguno se equivoca? ¿Alguno habló de minutos?", "One tells you “there are 8 left”. Another says “4, 1 and 3”. Is either of them wrong? Did either of them talk about minutes?", Q("8 | 4, 1, 3")],
    ["Ninguno: es la misma cuenta, sumada o por partes. El lag se cuenta en offsets, por partición.", "Neither: it is the same count, added up or in parts. Lag is counted in offsets, per partition.", Q("4 + 1 + 3 = 8", "ok")],
  ];
  D["browse"] = [2,
    ["Un libro prestado tiene el señalador de Ana en la página 3. Vos lo hojeás en el estante.", "A library book has Ana’s bookmark at page 3. You leaf through it at the shelf.", { ...tray("r", 80, ["0", "1", "2", "3", "4", "5"]), k: X(253, 146, ["señalador de Ana", "Ana’s bookmark"], "gold"), f: X(94, 70, ["vos", "you"], "hot") }],
    ["Lo hojeás entero, hasta el final. ¿Moviste el señalador? ¿Qué tendrías que ser para moverlo?", "You leaf through all of it, to the end. Did you move the bookmark? What would you have to be to move it?", { f: X(359, 70, ["vos", "you"], "hot"), ...Q("?") }],
    ["No: es de Ana. Mirar mensajes en la consola no une a ningún grupo ni confirma nada.", "No: it is Ana’s. Looking at records in the console joins no group and commits nothing.", { k: X(253, 146, ["sigue en el 3", "still at 3"], "ok"), q: null }],
  ];
  D["news-spreads"] = [2,
    ["Abren una calle nueva. La oficina de catastro la registra hoy.", "A new street opens. The land office registers it today.", chain([["catastro", "land office", "ok", ["registrada", "registered"]], ["mapa 1", "map 1"], ["mapa 2", "map 2"]])],
    ["Le preguntás a un taxista con el mapa de ayer. ¿La calle no existe, o a él todavía no le llegó la noticia?", "You ask a taxi driver with yesterday’s map. Does the street not exist, or has the news not reached them yet?", { b1: B(240, 80, 160, 54, ["mapa 1", "map 1"], "ok", ["al día", "up to date"]), b2: B(460, 80, 160, 54, ["mapa 2", "map 2"], "hot", ["de ayer", "yesterday’s"]), ...Q("?") }],
    ["Existe. El tópico está creado, y por unos segundos algún broker puede no mostrarlo.", "It exists. The topic is created, and for a few seconds some broker may not show it.", { ...chain([["createTopics()", "createTopics()", "ok", ["creado", "created"]], ["broker 1", "broker 1", "ok"], ["broker 2", "broker 2", "gold", ["en unos segundos", "in a few seconds"]]]), q: null }],
  ];

  // Testing, the capstone and Spring
  D["plug-shape"] = [2,
    ["Un velador con un enchufe de una sola marca: solo entra en la pared de esa marca.", "A lamp with a plug of a single brand: it only fits the wall of that brand.", { a: B(40, 80, 200, 54, ["tu método", "your method"], "", ["pide KafkaProducer", "asks for KafkaProducer"]), b: B(400, 40, 200, 50, "KafkaProducer", "ok", ["entra", "fits"]), c: B(400, 130, 200, 50, "MockProducer", "bad", ["no entra", "does not fit"]) }],
    ["Las dos paredes cumplen una misma norma. ¿Qué tendría que pedir el velador para entrar en cualquiera?", "Both walls follow the same standard. What would the lamp have to ask for to fit either?", { a: B(40, 80, 200, 54, ["tu método", "your method"], "hot", ["pide ¿?", "asks for ?"]), ...Q("?", "hot", 210) }],
    ["La norma: la interfaz Producer. La cumplen el de verdad y el de prueba.", "The standard: the Producer interface. The real one and the test one both follow it.", { a: B(40, 80, 200, 54, ["tu método", "your method"], "ok", ["pide Producer", "asks for Producer"]), c: B(400, 130, 200, 50, "MockProducer", "ok", ["entra", "fits"]), q: null }],
  ];
  D["what-proved"] = [2,
    ["Probás un puente con un camión de diez toneladas. Aguanta.", "You test a bridge with a ten tonne lorry. It holds.", { a: B(60, 75, 220, 60, ["la prueba", "the test"], "ok", ["10 toneladas: aguanta", "10 tonnes: it holds"]) }],
    ["¿Qué podés escribir en el informe sobre un tren? ¿Y sobre un terremoto? Volvé a leer qué se apagó en el laboratorio, y qué no se tocó.", "What can you write in the report about a train? And about an earthquake? Read again what was stopped in the lab, and what was not touched.", { b: B(360, 30, 220, 50, ["un tren", "a train"], "hot", "?"), c: B(360, 110, 220, 50, ["un terremoto", "an earthquake"], "hot", "?") }],
    ["Nada: no se probaron. Acá se apagó un broker de tres, y lo confirmado siguió ahí. Hasta ahí llega la prueba.", "Nothing: they were not tested. Here one broker of three was stopped, and what was committed was still there. That is as far as the proof goes.", { a: B(60, 75, 220, 60, ["un broker menos", "one broker down"], "ok", ["los datos siguen", "the data is there"]), b: B(360, 30, 220, 50, ["dos brokers menos", "two brokers down"], "dim", ["sin probar", "not tested"]), c: B(360, 110, 220, 50, ["la API externa", "the external API"], "dim", ["sin probar", "not tested"]) }],
  ];
  D["when-noted"] = [2,
    ["Un inspector revisa casas de una lista. En una mano lleva la lista; en la otra, la casa que está mirando.", "An inspector checks houses on a list. In one hand, the list; in the other, the house they are looking at.", chain([["llega", "arrives"], ["revisa", "inspects", "hot", ["tu listener", "your listener"]], ["sale", "leaves"]])],
    ["Si la tacha al llegar, y se desmaya adentro, nadie vuelve. Tacha de a una casa. ¿En qué momento lo harías?", "If they cross it off on arrival, and faint inside, nobody goes back. They cross off one house at a time. At what moment would you do it?", { m: X(320, 160, ["¿tachar cuándo?", "cross it off when?"], "hot") }],
    ["Al salir, cuando terminó bien. AckMode.RECORD confirma después de que tu método vuelve, mensaje por mensaje.", "On the way out, when it went well. AckMode.RECORD commits after your method returns, record by record.", { b2: B(460, 80, 160, 54, ["vuelve bien", "returns well"], "ok", "commit"), m: null }],
  ];
  D["stop-or-skip"] = [2,
    ["Una línea de montaje. El operario encuentra una pieza que no puede poner.", "An assembly line. The operator finds a piece that does not fit.", tray("r", 80, ["1||ok", "2||ok", "✗||bad", "4"], { w: 90 })],
    ["Puede tirarla y seguir, y nadie se entera. O apretar el botón rojo. En el ejemplo, la clase que maneja el error se llama CommonContainerStoppingErrorHandler. ¿Qué dice su nombre?", "They can throw it away and go on, and nobody finds out. Or press the red button. In the example, the class that handles the error is called CommonContainerStoppingErrorHandler. What does its name say?", Q("?")],
    ["Que frena. El listener se detiene, y el mensaje queda sin confirmar: cuando vuelva, empieza por ese.", "That it stops. The listener stops, and the record is left uncommitted: when it comes back, it starts with that one.", { k: X(305, 70, ["señalador", "bookmark"], "ok"), ...Q(["línea parada, nada perdido", "line stopped, nothing lost"], "ok") }],
  ];
})();

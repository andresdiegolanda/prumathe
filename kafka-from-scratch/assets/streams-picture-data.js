/* The big picture of Kafka Streams: the topics above, two instances of one application below, and
   journeys through them. Drawn by assets/big-picture.js, like the big picture of the course; checked
   by scripts/check.mjs. The scene is the lab of lesson 25; journeys A, E and G use it to tell what
   the labs of lessons 24, 26 and 27 do. Partitions come from the default partitioner with three: o4
   in P0, o1 in P1, o2, o3 and o6 in P2; c2 in P1, c1 and c3 in P2. Which instance reads each partition
   is an example. In an instance, what runs is apart from what is kept: the calls to functions of the
   library and your endpoint are code of one Java program; the two tables are files on its disk. A stop changes what the pieces hold with its state. The code of each function comes
   from the kit: scripts/build.mjs writes it in assets/streams-code.js. */
window.BIG_PICTURE = (() => {
  const B = (en, es) => ({ en, es });
  const run = (c) => 'docker compose run --rm lab ' + c;
  const orders = [['o4', 'c3', 70, 0], ['o1', 'c1', 100, 1], ['o2', 'c2', 50, 2], ['o3', 'c1', 200, 2]];
  const lane = (p, cells, what) => ({ id: 'p' + p, name: 'P' + p, title: B(p < 2 ? 'instance 1 reads it' : 'instance 2 reads it', p < 2 ? 'la lee la instancia 1' : 'la lee la instancia 2'), cells, label: B(`Partition ${p}`, `Partición ${p}`), what });
  const oLane = (p) => lane(p, orders.filter((o) => o[3] === p).map(([o, c, n]) => ({ text: `${o} ${c}:${n}` })), B('Its key is the order, so the two orders of c1 are in different partitions: o1 in P1 and o3 in P2.', 'Su clave es el pedido, así que los dos pedidos de c1 están en particiones distintas: o1 en P1 y o3 en P2.'));
  const rLane = (p, cells) => lane(p, cells.map((text) => ({ text })), B('Its key is the customer: everything about one customer is in one partition.', 'Su clave es el cliente: todo lo de un cliente está en una sola partición.'));
  const E = '·';
  const inOut = (a, b) => [[B('comes in', 'llega'), a], [B('goes out', 'sale'), b]];
  const add = (a, b, c) => [[B('had', 'tenía'), a], [B('arrives', 'llega'), b], [B('now has', 'queda'), c]];
  const time = (a, b, c) => [[B('arrives', 'llega'), a], [B('stream time', 'stream time'), b], [B('window', 'ventana'), c]];
  const rows = (n) => (...r) => [...r, ...Array(n).fill([E, E])].slice(0, n);
  const log = rows(5), names = rows(3), st = rows(3);
  const ask = (a, b) => [[B('asked', 'piden'), a], [B('gives', 'da'), b]];
  const empty = {
    repart: { lanes: [[], [], []] }, totals: { rows: log() }, changelog: { rows: log() }, store1: { rows: st() }, store2: { rows: st() }, enriched: { rows: names() },
    read1: { rows: inOut(E, E) }, read2: { rows: inOut(E, E) }, join1: { rows: inOut(E, E) }, join2: { rows: inOut(E, E) }, group1: { rows: inOut(E, E) }, group2: { rows: inOut(E, E) },
    sum1: { rows: add(E, E, E) }, sum2: { rows: add(E, E, E) }, api1: { rows: ask(E, E) }, api2: { rows: ask(E, E) },
  };
  const unnamed = { names1: { rows: names() }, names2: { rows: names() } };
  // What each piece is in the real world, said before what it is for.
  const topicIs = (en, es) => B('A Kafka topic: files on the disks of the brokers, split into partitions. ' + en, 'Un tópico de Kafka: archivos en el disco de los brokers, repartidos en particiones. ' + es);
  const callIs = B('A call to a function of the library, written in your Java program. The call says which step you want, and the library runs that step inside the same program, for each record that arrives.', 'Una llamada a una función de la biblioteca, escrita en tu programa Java. La llamada dice qué paso querés, y la biblioteca corre ese paso adentro del mismo programa, por cada mensaje que llega.');
  const diskIs = (en, es) => B('Files on the disk of the machine where this instance runs: a small database, RocksDB by default, that the same Java program opens. ' + en, 'Archivos en el disco de la máquina donde corre esta instancia: una base de datos chica, RocksDB por defecto, que abre el mismo programa Java. ' + es);
  const node = (zone, x, y, w, h, icon, label, sub, short, is, what, not, lessons, rest = {}) => ({ zone, x, y, w, h, icon, label, sub, short, is, what, not, lessons, ...rest });
  const K = 66, KH = 204;
  const nodes = {
    customers: node('kafka', 26, K, 148, KH, 'table', B('Customers', 'Clientes'), B('topic · key: the customer', 'tópico · clave: el cliente'), B('Customers', 'Clientes'),
      topicIs('Another program writes it.', 'Lo escribe otro programa.'),
      B('The name of each customer. The latest record of each key is its current name.', 'El nombre de cada cliente. El último mensaje de cada clave es su nombre actual.'),
      B('It is not a database. Kafka Streams reads it whole and builds a table on the disk of each instance.', 'No es una base de datos. Kafka Streams lo lee entero y arma una tabla en el disco de cada instancia.'), ['streams-state'], { code: ['global'], table: { mono: true, rows: names(['c1', 'Ana'], ['c2', 'Beto']) } }),
    enriched: node('kafka', 186, K, 162, KH, 'topic', B('Orders with name', 'Pedidos con nombre'), B('topic · output', 'tópico · salida'), B('With name', 'Con nombre'),
      topicIs('Your application writes it, with join().', 'Lo escribe tu aplicación, con join().'),
      B('Each order, already with the name of its customer.', 'Cada pedido, ya con el nombre de su cliente.'),
      B('It is not corrected: if a customer changes name later, what is here stays as it is.', 'No se corrige: si un cliente cambia de nombre después, lo que está acá queda igual.'), ['streams-state'], { code: ['join'], table: { mono: true, rows: names(['o1', 'Ana 100'], ['o2', 'Beto 50'], ['o3', 'Ana 200']) } }),
    orders: node('kafka', 360, K, 268, KH, 'log', B('Orders', 'Pedidos'), B('topic · key: the order', 'tópico · clave: el pedido'), B('Orders', 'Pedidos'),
      topicIs('Another program writes it: the one that takes the orders.', 'Lo escribe otro programa: el que toma los pedidos.'),
      B('The input: what each customer ordered. The key is the order, and the customer and the amount are inside the value.', 'La entrada: qué pidió cada cliente. La clave es el pedido, y el cliente y el monto están adentro del valor.'),
      B('It does not know who reads it. Kafka Streams is one more reader, with a consumer group like any other.', 'No sabe quién lo lee. Kafka Streams es un lector más, con un consumer group como cualquiera.'), ['streams', 'keys-order'], { lanes: [oLane(0), oLane(1), oLane(2)] }),
    repart: node('kafka', 640, K, 268, KH, 'route', B('Repartition topic', 'Repartition topic'), B('topic · key: the customer', 'tópico · clave: el cliente'), B('Repartition', 'Repartition'),
      topicIs('The library creates it, writes it and reads it.', 'Lo crea, lo escribe y lo lee la biblioteca.'),
      B('The same orders, written again with the customer as the key. So all those of c1 are in P2, and a single instance adds them up.', 'Los mismos pedidos, escritos de nuevo con el cliente como clave. Así todos los de c1 están en P2, y los suma una sola instancia.'),
      B('It is not a result: nobody else has to read it. It exists only because the key changed.', 'No es un resultado: nadie más lo tiene que leer. Existe solo porque cambió la clave.'), ['streams', 'streams-state'], { lanes: [rLane(0, []), rLane(1, ['c2 50']), rLane(2, ['c1 100', 'c1 200', 'c3 70'])] }),
    totals: node('kafka', 920, K, 132, KH, 'topic', B('Totals', 'Totales'), B('topic · output', 'tópico · salida'), B('Totals', 'Totales'),
      topicIs('Your application writes it, with toStream().to().', 'Lo escribe tu aplicación, con toStream().to().'),
      B('Each new total of each customer, for whoever wants to read it.', 'Cada total nuevo de cada cliente, para quien lo quiera leer.'),
      B('It is not only the last total: every change is a record, so c1 appears with 100 and then with 300.', 'No es solo el último total: cada cambio es un mensaje, así que c1 aparece con 100 y después con 300.'), ['streams-state'], { code: ['totals'], table: { mono: true, rows: log(['c1', '100'], ['c2', '50'], ['c1', '300'], ['c3', '70']) } }),
    changelog: node('kafka', 1064, K, 142, KH, 'layers', B('Changelog', 'Changelog'), B('topic · copy of the stores', 'tópico · copia de los stores'), B('Changelog', 'Changelog'),
      topicIs('The library creates it and writes it.', 'Lo crea y lo escribe la biblioteca.'),
      B('Every change of the state stores. If an instance is lost, another one rebuilds its table by reading it.', 'Cada cambio de los state stores. Si se pierde una instancia, otra rehace su tabla leyéndolo.'),
      B('Nobody queries it: it is there to rebuild the state.', 'Nadie lo consulta: está para rehacer el estado.'), ['streams', 'streams-internals'], { table: { mono: true, rows: log(['c1', '100'], ['c2', '50'], ['c1', '300'], ['c3', '70']) } }),
    dlq: node('kafka', 1220, K, 136, KH, 'warning', B('Dead letter topic', 'Dead letter topic'), B('topic · what could not be read', 'tópico · lo que no se pudo leer'), B('Dead letter', 'Dead letter'),
      topicIs('The library writes it, if you give it a name.', 'Lo escribe la biblioteca, si le ponés un nombre.'),
      B('A copy of each record that stream() could not turn into data, and why. You look at it later.', 'Una copia de cada mensaje que stream() no pudo convertir en datos, y por qué. Lo mirás después.'),
      B('By default it does not exist, and a record that cannot be read stops the application.', 'Por defecto no existe, y un mensaje que no se puede leer detiene la aplicación.'), ['streams-internals', 'errors-retries'], { code: ['handler'], table: { mono: true, rows: names() } }),
    web: node('out', 1270, 352, 90, 92, '', B('Web page', 'Página web'), B('another program', 'otro programa'), B('Web', 'Web'),
      B('Another program: the browser of whoever asks. It is on another machine.', 'Otro programa: el navegador de quien pregunta. Está en otra máquina.'),
      B('It wants a total right now, without waiting for the output topic. It calls your endpoint over HTTP.', 'Quiere un total ahora, sin esperar el tópico de salida. Llama a tu endpoint por HTTP.'),
      B('It does not read Kafka, and it cannot open the state store: that is on the disk of the instance.', 'No lee Kafka, y no puede abrir el state store: está en el disco de la instancia.'), ['streams-state']),
  };
  // One instance: from left to right, the table that the join looks in, the functions in the order in
  // which a record goes through them, the table of totals, and the code that answers from outside.
  const inst = (n, z, data) => {
    const zone = 'inst' + n, Y = z + 12, H = 166;
    nodes['names' + n] = node('names' + n + 'z', 46, z + 34, 98, 142, '', B('Table of customers', 'Tabla de clientes'), undefined, B('Customers', 'Tabla'),
      diskIs('In the code it is a GlobalKTable.', 'En el código es una GlobalKTable.'),
      B('All the customers, with their names. join() looks here, without going out to the network.', 'Todos los clientes, con su nombre. join() busca acá, sin salir a la red.'),
      B('It is not split between the instances: each one has the whole table.', 'No está repartida entre las instancias: cada una tiene la tabla entera.'), ['streams-state'], { shape: 'disk', code: ['global'], ...(n === 2 ? { quiet: true } : {}), table: { mono: true, rows: names(['c1', 'Ana'], ['c2', 'Beto']) } });
    nodes['join' + n] = node(zone, 168, Y, 172, H, 'merge', B('join()', 'join()'), B('function · adds the name', 'función · agrega el nombre'), B('join', 'join'), callIs,
      B('Takes each order, looks up its customer in the table on the disk and writes the order with the name.', 'Toma cada pedido, busca a su cliente en la tabla del disco y escribe el pedido con el nombre.'),
      B('Only an order triggers it. A new name updates the table and nothing comes out.', 'Solo un pedido lo dispara. Un nombre nuevo actualiza la tabla y no sale nada.'), ['streams-state'], { code: ['join'], table: { mono: true, rows: data.join } });
    nodes['read' + n] = node(zone, 360, Y, 156, H, 'doc', B('stream()', 'stream()'), B('function · reads and converts', 'función · lee y convierte'), B('stream', 'stream'), callIs,
      B('Reads the topic of orders. A topic keeps bytes, so for each record it turns those bytes into data that the other functions can use.', 'Lee el tópico de pedidos. Un tópico guarda bytes, así que por cada mensaje convierte esos bytes en datos que las otras funciones pueden usar.'),
      B('A record that it cannot convert does not go on: no other function sees it. It stops the application, or goes to the dead letter topic.', 'Un mensaje que no puede convertir no sigue: ninguna otra función lo ve. Detiene la aplicación, o va al dead letter topic.'), ['streams', 'streams-internals'], { code: ['stream', 'handler'], table: { mono: true, rows: data.read } });
    nodes['group' + n] = node(zone, 538, Y, 164, H, 'swap', B('groupBy()', 'groupBy()'), B('function · changes the key', 'función · cambia la clave'), B('groupBy', 'groupBy'), callIs,
      B('Gives each order a new key, the customer. As the key changed, Kafka Streams writes it to the repartition topic.', 'Le da a cada pedido una clave nueva, el cliente. Como la clave cambió, Kafka Streams lo escribe en el repartition topic.'),
      B('It does not add anything up. It only prepares the records so that those of one customer end up together.', 'No suma nada. Solo prepara los mensajes para que los de un cliente queden juntos.'), ['streams-state'], { code: ['group'], table: { mono: true, rows: data.group } });
    nodes['sum' + n] = node(zone, 728, Y, 212, H, 'stack', B('aggregate()', 'aggregate()'), B('function · adds up, from 0', 'función · suma, desde 0'), B('aggregate', 'aggregate'), callIs,
      B('For each record, it takes the total of that customer from the state store, adds the amount and keeps the new total. A customer it had never seen starts at 0, the initializer.', 'Por cada mensaje, toma del state store el total de ese cliente, le suma el monto y guarda el total nuevo. Un cliente que nunca había visto arranca en 0, el initializer.'),
      B('It does not see all the customers, only those of the partitions of its instance.', 'No ve a todos los clientes, solo a los de las particiones de su instancia.'), ['streams-state'], { code: ['aggregate', 'count', 'window'], table: { mono: true, bars: 300, rows: data.sum } });
    nodes['store' + n] = node('store' + n + 'z', 962, z + 34, 128, 142, 'database', B('State store', 'State store'), B('table of totals', 'tabla de totales'), B('Store', 'Store'),
      diskIs('It is not a server: nobody can call it from outside.', 'No es un servidor: nadie lo puede llamar desde afuera.'),
      B('The totals of this instance. It is the memory of aggregate(), which reads it and writes it without going out to the network.', 'Los totales de esta instancia. Es la memoria de aggregate(), que lo lee y lo escribe sin salir a la red.'),
      B('It is not shared: the other instance has other customers, on its own disk.', 'No es compartido: la otra instancia tiene otros clientes, en su propio disco.'), ['streams', 'streams-state'], { shape: 'disk', table: { mono: true, bars: 300, rows: data.store } });
    nodes['api' + n] = node(zone, 1114, Y, 122, H, '', B('Your endpoint', 'Tu endpoint'), B('your code · answers over HTTP', 'código tuyo · contesta por HTTP'), B('Endpoint', 'Endpoint'),
      B('Code of yours, in the same Java program: an HTTP address that others can call. Kafka Streams does not bring it; you write it.', 'Código tuyo, en el mismo programa Java: una dirección HTTP que otros pueden llamar. Kafka Streams no lo trae; lo escribís vos.'),
      B('Receives the question, reads the state store with store() and answers. It can read it because it is in the same program.', 'Recibe la pregunta, lee el state store con store() y contesta. Lo puede leer porque está en el mismo programa.'),
      B('The lab does not have it: there, the program itself reads its state store every second and prints it.', 'El laboratorio no lo tiene: ahí, el propio programa lee su state store cada segundo y lo imprime.'), ['streams-state'], { code: ['query'], table: { mono: true, rows: data.api } });
  };
  inst(1, 300, { read: inOut('63 31 3A…', 'c1:100'), join: inOut('o1 c1:100', 'o1 Ana 100'), group: inOut('o1 c1:100', 'c1 100'), sum: add('0', '50', 'c2 50'), store: st(['c2', '50']), api: ask(E, E) });
  inst(2, 534, { read: inOut('63 31 3A…', 'c1:200'), join: inOut('o3 c1:200', 'o3 Ana 200'), group: inOut('o3 c1:200', 'c1 200'), sum: add('100', '200', 'c1 300'), store: st(['c1', '300'], ['c3', '70']), api: ask(E, E) });
  /* The journey of a datum: what happens to order o3, of c1, for 200, with no partitions, instances or
     disks. The data are the boxes and the functions are the arrows, the other way round than in the scene.
     The program has two results that do not touch each other, so there are two images: the total of the
     customer, which a web page asks for, and the order with a name, which goes out to another topic. The
     third is the other program, of lesson 24, with the functions that have no memory. */
  const tale = (en) => {
    const t = (a, b) => (en ? a : b), X = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const text = (x, y, s, cls = '', anchor = 'start') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${X(s)}</text>`;
    const lines = (x, y, list, cls = '', anchor = 'start', step = 18) => list.map((l, k) => text(x, y + k * step, l, cls, anchor)).join('');
    const link = (id, name, body) => (id ? `<a href="#" data-piece="${id}" aria-label="${X(name)}">${body}</a>` : body);
    const W = 150, H = 126;
    const box = (x, y, cls = '') => `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="11" class="bp-st-box ${cls}"/>`;
    const cell = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="bp-st-cell"/>`;
    const disk = (x, y) => `<path class="bp-st-disk" d="M${x} ${y + 7}V${y + H - 7}A${W / 2} 9 0 0 0 ${x + W} ${y + H - 7}V${y + 7}"/><ellipse class="bp-st-disk" cx="${x + W / 2}" cy="${y + 7}" rx="${W / 2}" ry="9"/>`;
    const arrow = (x1, x2, y, cls = '') => { const d = x2 > x1 ? 1 : -1; return `<path class="bp-st-line ${cls}" d="M${x1} ${y}H${x2 - 8 * d}"/><path class="bp-st-head ${cls}" d="M${x2} ${y}l${-11 * d} -6v12z"/>`; };
    const fn = (id, name, c, y) => link(id, name, text(c, y, name, 'bp-st-fn' + (name.endsWith('()') ? ' bp-st-mono' : ''), 'middle'));
    const svg = (y, h, name, body) => `<svg viewBox="-4 ${y} 1428 ${h}" role="group" aria-label="${name}">${body}</svg>`;
    // What a box holds.
    const bytes = (x, y) => box(x, y) + ['63', '31', '3A', '32', '30', '30'].map((v, k) => cell(x + 14 + (k % 3) * 42, y + 22 + Math.floor(k / 3) * 36, 38, 30) + text(x + 33 + (k % 3) * 42, y + 42 + Math.floor(k / 3) * 36, v, 'bp-st-mono', 'middle')).join('') + text(x + 75, y + 112, 'bytes', 'bp-st-soft bp-st-small', 'middle');
    const order = (x, y) => box(x, y) + [[t('order', 'pedido'), 'o3'], [t('customer', 'cliente'), 'c1'], [t('amount', 'monto'), '200']].map(([k, v], i) => text(x + 16, y + 38 + i * 30, k, 'bp-st-soft') + text(x + 134, y + 38 + i * 30, v, 'bp-st-mono bp-st-strong', 'end')).join('');
    const pair = (x, y, k, v) => box(x, y) + cell(x + 16, y + 36, 50, 38) + text(x + 41, y + 64, k, 'bp-st-big', 'middle') + text(x + 104, y + 64, v, 'bp-st-big', 'middle') + text(x + 41, y + 98, t('key', 'clave'), 'bp-st-soft bp-st-small', 'middle') + text(x + 104, y + 98, t('value', 'valor'), 'bp-st-soft bp-st-small', 'middle');
    const table = (x, y, rows) => disk(x, y) + cell(x + 12, y + 34, 126, 32) + rows.map(([k, v], i) => text(x + 22, y + 55 + i * 35, k, 'bp-st-mono ' + (i ? 'bp-st-soft' : 'bp-st-strong')) + text(x + 128, y + 55 + i * 35, v, 'bp-st-mono ' + (i ? 'bp-st-soft' : 'bp-st-strong'), 'end')).join('');
    const screen = (x, y, small, big) => box(x, y, 'bp-st-end') + `<path class="bp-st-line bp-st-side" d="M${x} ${y + 24}H${x + W}"/>` + [0, 1, 2].map((k) => `<circle cx="${x + 16 + k * 13}" cy="${y + 12}" r="4" class="bp-st-cell"/>`).join('') + text(x + 75, y + 54, small, '', 'middle') + text(x + 75, y + 92, big, 'bp-st-big', 'middle');
    const step = (x, y, n, id, title, body, says) => text(x, y - 14, (n ? n + ' · ' : '') + title, 'bp-st-title') + link(id, title, body) + lines(x, y + H + 26, says);

    // One: how much has c1 spent.
    const total = () => {
      const at = (i) => i * 244, Y = 48, mid = Y + H / 2;
      const go = (i, id, name, verb) => { const a = at(i) + 156, z = at(i + 1) - 6, c = (a + z) / 2; return arrow(a, z, mid) + fn(id, name, c, mid - 13) + lines(c, mid + 22, verb, 'bp-st-soft bp-st-small', 'middle', 15); };
      const sums = (x, y) => box(x, y) + [[t('had', 'tenía'), '100', 17], [t('arrives', 'llega'), '200', 34], [t('now has', 'queda'), '300', 51]].map(([k, v, w], i) => { const q = y + 36 + i * 32 + (i === 2 ? 6 : 0), c = i === 2 ? 'bp-st-strong' : ''; return text(x + 10, q, k, 'bp-st-small ' + (c || 'bp-st-soft')) + text(x + 85, q, v, 'bp-st-mono ' + c, 'end') + `<rect x="${x + 91}" y="${q - 12}" width="${w}" height="15" rx="3" class="bp-st-bar"/>`; }).join('') + `<path class="bp-st-line bp-st-side" d="M${x + 10} ${y + 82}H${x + 140}"/>`;
      let s = step(at(0), Y, 1, 'orders', t('In the topic', 'En el tópico'), bytes(at(0), Y), t(['Order o3 as Kafka keeps it:', 'c1:200, in bytes.'], ['El pedido o3 como lo guarda', 'Kafka: c1:200, en bytes.']));
      s += step(at(1), Y, 2, 'read2', t('An order', 'Un pedido'), order(at(1), Y), t(['Now the program understands it:', 'who ordered, and how much.'], ['Ahora el programa lo entiende:', 'quién pidió, y cuánto.']));
      s += step(at(2), Y, 3, 'group2', t('Of customer c1', 'Del cliente c1'), pair(at(2), Y, 'c1', '200'), t(['Which order it was no longer', 'matters. Whose it is does.'], ['Ya no importa qué pedido era.', 'Importa de quién es.']));
      s += step(at(3), Y, 4, 'sum2', t('Added up', 'Sumado'), sums(at(3), Y), t(['c1 already had 100, from an', 'earlier order.'], ['c1 ya llevaba 100, de un', 'pedido anterior.']));
      s += step(at(4), Y, 5, 'store2', t('In the memory', 'En la memoria'), table(at(4), Y, [['c1', '100 → 300'], ['c3', '70']]), t(['A table on the disk of your', 'application: the state store.'], ['Una tabla en el disco de tu', 'aplicación: el state store.']));
      s += step(at(5), Y, 6, 'web', t('On the page', 'En la página'), screen(at(5), Y, t('c1 has spent', 'c1 gastó'), '300'), t(['Someone asks how much c1 has', 'spent, and gets the total.'], ['Alguien pregunta cuánto gastó', 'c1, y recibe el total.']));
      s += go(0, 'read2', 'stream()', t(['turns it', 'into data'], ['lo convierte', 'en datos'])) + go(1, 'group2', 'groupBy()', t(['changes', 'the key'], ['le cambia', 'la clave'])) + go(2, 'sum2', 'aggregate()', t(['adds up'], ['suma'])) + go(4, 'api2', t('your endpoint', 'tu endpoint'), t(['reads it', 'and answers'], ['lo lee', 'y contesta']));
      // The two trips of aggregate(): it reads what there was, and keeps what there is now.
      const a = at(3) + 156, z = at(4) - 6, c = (a + z) / 2;
      s += arrow(z, a, mid - 24) + text(c, mid - 34, t('a · reads 100', 'a · lee 100'), 'bp-st-small', 'middle') + arrow(a, z, mid + 24) + text(c, mid + 45, t('b · keeps 300', 'b · guarda 300'), 'bp-st-small', 'middle') + fn('sum2', 'aggregate()', c, mid + 4);
      return svg(18, 204, t('How much c1 has spent', 'Cuánto gastó c1'), s);
    };

    // Two: who ordered. Below, where the name comes from.
    const name = () => {
      const at = (i) => 70 + i * 280, Y = 48, mid = Y + H / 2, Y2 = 274, mid2 = Y2 + H / 2;
      const go = (i, y, id, label, verb, cls = '') => { const a = at(i) + 156, z = at(i + 1) - 6, c = (a + z) / 2; return arrow(a, z, y, cls) + (label ? fn(id, label, c, y - 13) : '') + lines(c, y + (label ? 22 : -13), verb, 'bp-st-soft bp-st-small', 'middle', 15); };
      const named = (x, y) => box(x, y) + text(x + 75, y + 62, 'Ana', 'bp-st-big', 'middle') + text(x + 75, y + 92, t('ordered 200', 'pidió 200'), '', 'middle');
      let s = step(at(0), Y, 1, 'orders', t('In the topic', 'En el tópico'), bytes(at(0), Y), t(['The same order o3,', 'in bytes.'], ['El mismo pedido o3,', 'en bytes.']));
      s += step(at(1), Y, 2, 'read2', t('An order', 'Un pedido'), order(at(1), Y), t(['It says who ordered, but', 'with a code: c1.'], ['Dice quién pidió, pero', 'con un código: c1.']));
      s += step(at(2), Y, 3, 'join2', t('With its name', 'Con nombre'), named(at(2), Y), t(['The same order, with the name', 'in place of the code.'], ['El mismo pedido, con el nombre', 'en vez del código.']));
      s += step(at(3), Y, 4, 'enriched', t('In another topic', 'En otro tópico'), box(at(3), Y) + cell(at(3) + 12, Y + 30, 126, 32) + text(at(3) + 22, Y + 51, 'o3', 'bp-st-mono bp-st-strong') + text(at(3) + 128, Y + 51, 'Ana 200', 'bp-st-mono bp-st-strong', 'end') + lines(at(3) + 75, Y + 86, t(['Orders', 'with name'], ['Pedidos', 'con nombre']), 'bp-st-soft bp-st-small', 'middle', 15), t(['Your application ends here:', 'this is what it leaves written.'], ['Tu aplicación termina acá:', 'esto es lo que deja escrito.']));
      s += step(at(4), Y, 5, '', t('For whoever reads it', 'Para quien lo lea'), screen(at(4), Y, t('ordered 200', 'pidió 200'), 'Ana'), t(['For example, a screen in the', 'kitchen, with names.'], ['Por ejemplo, una pantalla de', 'la cocina, con nombres.']));
      s += go(0, mid, 'read2', 'stream()', t(['turns it into data'], ['lo convierte en datos'])) + go(1, mid, 'join2', 'join()', t(['looks c1 up and', 'puts its name'], ['busca a c1 y le', 'pone el nombre'])) + go(2, mid, 'enriched', 'to()', t(['writes it'], ['lo escribe'])) + go(3, mid, '', '', t(['another program', 'reads it'], ['otro programa', 'lo lee']).slice(0, 1), 'bp-st-side');
      s += step(at(0), Y2, 0, 'customers', t('Topic of customers', 'Tópico de clientes'), pair(at(0), Y2, 'c1', 'Ana'), t(['Another program writes there', 'the name of each customer.'], ['Otro programa escribe ahí', 'el nombre de cada cliente.']));
      s += step(at(1), Y2, 0, 'names2', t('Table of customers', 'Tabla de clientes'), table(at(1), Y2, [['c1', 'Ana'], ['c2', 'Beto']]), t(['A copy on your disk. It is', 'not the one of the totals.'], ['Una copia en tu disco.', 'No es la de los totales.']));
      s += go(0, mid2, 'names2', 'globalTable()', t(['copies it whole'], ['lo copia entero']));
      const c = at(1) + 215;
      s += `<path class="bp-st-line" d="M${at(1) + 156} ${mid2}H${c}V${mid + 60}"/><path class="bp-st-head" d="M${c} ${mid + 50}l-6 11h12z"/>` + lines(c + 14, mid2 - 24, t(['c1 is Ana'], ['c1 es Ana']), 'bp-st-strong') + lines(c + 14, mid2 - 5, t(['The name comes from here.'], ['El nombre sale de acá.']), 'bp-st-soft');
      return svg(18, 432, t('Who ordered', 'Quién pidió'), s);
    };

    // Three: only what is paid. Below, the event that filter() does not let through.
    const paid = () => {
      const at = (i) => 70 + i * 280, Y = 48, mid = Y + H / 2, Y2 = 274, mid2 = Y2 + H / 2;
      const go = (i, y, label, verb) => { const a = at(i) + 156, z = at(i + 1) - 6, c = (a + z) / 2; return arrow(a, z, y) + fn(label === 'stream()' ? 'read2' : '', label, c, y - 13) + lines(c, y + 22, verb, 'bp-st-soft bp-st-small', 'middle', 15); };
      const event = (x, y, id, status, amount) => box(x, y) + [[t('order', 'pedido'), id], [t('status', 'estado'), status], [t('amount', 'monto'), amount]].map(([k, v], i) => text(x + 14, y + 38 + i * 30, k, 'bp-st-soft') + text(x + 138, y + 38 + i * 30, v, 'bp-st-mono bp-st-strong', 'end')).join('');
      const raw = (x, y) => box(x, y) + ['50', '41', '49', '44', '3A', '31'].map((v, k) => cell(x + 14 + (k % 3) * 42, y + 22 + Math.floor(k / 3) * 36, 38, 30) + text(x + 33 + (k % 3) * 42, y + 42 + Math.floor(k / 3) * 36, v, 'bp-st-mono', 'middle')).join('') + text(x + 75, y + 112, 'bytes', 'bp-st-soft bp-st-small', 'middle');
      let s = step(at(0), Y, 1, '', t('In the topic', 'En el tópico'), raw(at(0), Y), t(['An event of order 3,', 'in bytes.'], ['Un evento del pedido 3,', 'en bytes.']));
      s += step(at(1), Y, 2, 'read2', t('An event', 'Un evento'), event(at(1), Y, '3', 'PAID', '150'), t(['Now the program understands', 'it: it says PAID.'], ['Ahora el programa lo', 'entiende: dice PAID.']));
      s += step(at(2), Y, 3, '', t('It goes on', 'Pasa'), event(at(2), Y, '3', 'PAID', '150'), t(['The same event, untouched.', 'Its key is still the order.'], ['El mismo evento, sin tocar.', 'Su clave sigue siendo el pedido.']));
      s += step(at(3), Y, 4, '', t('Only the amount', 'Solo el monto'), pair(at(3), Y, '3', '150'), t(['Another value, and the same', 'key: it need not go anywhere.'], ['Otro valor, y la misma clave:', 'no tiene que ir a otro lado.']));
      s += step(at(4), Y, 5, '', t('In another topic', 'En otro tópico'), box(at(4), Y) + cell(at(4) + 12, Y + 30, 126, 32) + text(at(4) + 22, Y + 51, '3', 'bp-st-mono bp-st-strong') + text(at(4) + 128, Y + 51, '150', 'bp-st-mono bp-st-strong', 'end') + lines(at(4) + 75, Y + 86, t(['Paid', 'orders'], ['Pedidos', 'pagados']), 'bp-st-soft bp-st-small', 'middle', 15), t(['And the program forgets it:', 'it keeps nothing on its disk.'], ['Y el programa lo olvida: no', 'guarda nada en su disco.']));
      s += go(0, mid, 'stream()', t(['turns it into data'], ['lo convierte en datos'])) + go(1, mid, 'filter()', t(['is it paid?', 'yes'], ['¿está pagado?', 'sí'])) + go(2, mid, 'mapValues()', t(['keeps the amount'], ['se queda', 'con el monto'])) + go(3, mid, 'to()', t(['writes it'], ['lo escribe']));
      s += step(at(1), Y2, 0, '', t('Another event', 'Otro evento'), event(at(1), Y2, '4', 'PENDING', '80'), t(['Of order 4: it says PENDING.'], ['Del pedido 4: dice PENDING.']));
      s += go(1, mid2, 'filter()', t(['is it paid?', 'no'], ['¿está pagado?', 'no']));
      s += step(at(2), Y2, 0, '', t('It does not go on', 'No pasa'), box(at(2), Y2, 'bp-st-end') + `<path class="bp-st-line" d="M${at(2) + 57} ${Y2 + 40}l36 36m0 -36l-36 36"/>` + text(at(2) + 75, Y2 + 106, t('nothing comes out', 'no sale nada'), 'bp-st-soft bp-st-small', 'middle'), t(['It is not an error, and it is not', 'lost: it is still in its topic.'], ['No es un error, y no se pierde:', 'sigue en su tópico.']));
      return svg(18, 432, t('Only what is paid', 'Solo lo pagado'), s);
    };
    return { total: total(), name: name(), paid: paid() };
  };
  const tales = { en: tale(true), es: tale(false) };
  const instanceIs = B('A Java process: your program running on a machine, with the Kafka Streams library inside.', 'Un proceso Java: tu programa corriendo en una máquina, con la biblioteca Kafka Streams adentro.');
  const diskZoneIs = B('A folder on the disk of the machine where this instance runs, the one of the state.dir setting.', 'Una carpeta en el disco de la máquina donde corre esta instancia, la de la configuración state.dir.');
  return {
    glossary: window.KAFKA_GLOSSARY,
    config: {
      course: 'KAFKA_COURSE', name: B('Kafka from scratch', 'Kafka desde cero'), langs: ['en', 'es'], themeKey: 'kafka-course-theme', langKey: 'kafka-course-language', home: 'index.html', table: { size: 13, line: 17 },
      scene: 'streams',
      scenes: {
        big: { href: 'big-picture.html', text: B('See it in the big picture of Kafka', 'Verlo en el panorama de Kafka') },
        streams: { href: 'streams-picture.html', text: B('See it in the big picture of Kafka Streams', 'Verlo en el panorama de Kafka Streams') },
      },
      items: B('What travels', 'Qué viaja'), item: B('Item', 'Elemento'), held: B('Where it lives', 'Dónde vive'),
    },
    title: B('Kafka Streams, the big picture', 'Panorama de Kafka Streams'),
    subtitle: B('What each function does, step by step', 'Qué hace cada función, paso a paso'),
    intro: [
      B('Above, Kafka: its topics. Below, your application, started twice: two instances of the same Java program. Inside each one, what runs, the functions, is apart from what is kept on its disk, the two tables.', 'Arriba, Kafka: sus tópicos. Abajo, tu aplicación, levantada dos veces: dos instancias del mismo programa Java. Adentro de cada una, lo que corre, las funciones, está separado de lo que se guarda en su disco, las dos tablas.'),
      B('Now nothing has run: there are only orders and customers. Pick a journey and move stop by stop, and the rest fills up. Click any box to see what it is, and its code if it has some.', 'Ahora no corrió nada: hay solo pedidos y clientes. Elegí un recorrido y andá parada por parada, y lo demás se va llenando. Hacé clic en cualquier caja para ver qué es, y su código si lo tiene.'),
    ],
    links: [
      { href: 'what-kafka-streams-is.html', text: B('What Kafka Streams is', 'Qué es Kafka Streams') },
      { href: 'big-picture.html', text: B('The big picture of Kafka', 'El panorama de Kafka') },
    ],
    tags: {
      lab: { label: B('Lab', 'Laboratorio'), text: B('You can run it in the Docker lab.', 'Lo podés ejecutar en el laboratorio de Docker.') },
      model: { label: B('Model', 'Modelo'), text: B('Explained by the lessons; the lab does not run it as shown.', 'Lo explican las lecciones; el laboratorio no lo ejecuta tal como se muestra.') },
    },
    legend: { edges: { call: B('reads or writes, in the direction of the arrow', 'lee o escribe, en el sentido de la flecha'), read: B('the state of the application', 'el estado de la aplicación') }, tones: { plain: B('your application', 'tu aplicación'), outside: B('Kafka', 'Kafka'), store: B('state', 'estado') }, stamps: { ok: B('it worked', 'funcionó'), deny: B('it was left out, or lost', 'quedó afuera, o se perdió'), info: B('only notes', 'solo anota') } },
    scene: { w: 1380, h: 768 },
    zones: [
      { id: 'kafka', x: 12, y: 36, w: 1356, h: 246, tone: 'outside', label: B('Kafka', 'Kafka'), note: B('each box is a topic, on the disks of the brokers', 'cada caja es un tópico, en el disco de los brokers'),
        is: B('Several servers, the brokers. Each box is a topic that they keep on their disks.', 'Varios servidores, los brokers. Cada caja es un tópico que guardan en su disco.'),
        what: B('The topics that your application reads and writes, and the two that the library creates for itself, the repartition topic and the changelog.', 'Los tópicos que tu aplicación lee y escribe, y los dos que la biblioteca crea para sí, el repartition topic y el changelog.'), not: B('The brokers do not add up or join anything. All of that is done below, in your application.', 'Los brokers no suman ni unen nada. Todo eso se hace abajo, en tu aplicación.'), lessons: ['streams'] },
      { id: 'inst1', x: 12, y: 300, w: 1238, h: 222, label: B('Instance 1', 'Instancia 1'), note: B('your Java program · reads P0 and P1', 'tu programa Java · lee P0 y P1'), labelBottom: true, labelDx: 30,
        is: instanceIs, what: B('It does all the work of the drawing for partitions P0 and P1. The boxes are the steps of the program; the ones in "Its disk" are what it keeps.', 'Hace todo el trabajo del dibujo para las particiones P0 y P1. Las cajas son los pasos del programa; las de "Su disco" son lo que guarda.'), not: B('It is not a server of Kafka: you start it, like any other application.', 'No es un servidor de Kafka: la levantás vos, como cualquier otra aplicación.'), lessons: ['streams-internals'] },
      { id: 'names1z', parent: 'inst1', x: 38, y: 308, w: 114, h: 174, tone: 'store', label: B('Its disk', 'Su disco'), is: diskZoneIs, what: B('The table that join() looks in.', 'La tabla en la que busca join().'), not: B('It is not code: it is data that the program keeps.', 'No es código: son datos que guarda el programa.'), lessons: ['streams-state'] },
      { id: 'store1z', parent: 'inst1', x: 954, y: 308, w: 144, h: 174, tone: 'store', label: B('Its disk', 'Su disco'), is: diskZoneIs, what: B('The table that aggregate() reads and writes.', 'La tabla que lee y escribe aggregate().'), not: B('It is not code: it is data that the program keeps.', 'No es código: son datos que guarda el programa.'), lessons: ['streams-state'] },
      { id: 'inst2', x: 12, y: 534, w: 1238, h: 222, label: B('Instance 2', 'Instancia 2'), note: B('the same program, on another machine · reads P2', 'el mismo programa, en otra máquina · lee P2'), labelBottom: true, labelDx: 30,
        is: instanceIs, what: B('The same program, started again. The two share the partitions; this one has P2.', 'El mismo programa, levantado otra vez. Las dos se reparten las particiones; a esta le toca P2.'), not: B('It does not repeat the work of the other one: each partition is read by a single instance.', 'No repite el trabajo de la otra: cada partición la lee una sola instancia.'), lessons: ['streams-internals'] },
      { id: 'names2z', parent: 'inst2', x: 38, y: 542, w: 114, h: 174, tone: 'store', label: B('Its disk', 'Su disco'), is: diskZoneIs, what: B('The table that join() looks in.', 'La tabla en la que busca join().'), not: B('It is not code: it is data that the program keeps.', 'No es código: son datos que guarda el programa.'), lessons: ['streams-state'] },
      { id: 'store2z', parent: 'inst2', x: 954, y: 542, w: 144, h: 174, tone: 'store', label: B('Its disk', 'Su disco'), is: diskZoneIs, what: B('The table that aggregate() reads and writes.', 'La tabla que lee y escribe aggregate().'), not: B('It is not code: it is data that the program keeps.', 'No es código: son datos que guarda el programa.'), lessons: ['streams-state'] },
      { id: 'out', x: 1262, y: 300, w: 106, h: 222, label: B('Outside', 'Afuera'),
        is: B('Another machine.', 'Otra máquina.'), what: B('Whoever calls your application.', 'Quien llama a tu aplicación.'), not: B('It is not part of Kafka, or of your application.', 'No es parte de Kafka, ni de tu aplicación.'), lessons: ['streams-state'] },
    ],
    nodes,
    edges: [
      { from: 'customers', to: 'names1', kind: 'call', shift: 30 }, { from: 'names1', to: 'join1', kind: 'read' }, { from: 'join1', to: 'enriched', kind: 'call' },
      { from: 'orders', to: 'read1', kind: 'call' }, { from: 'read1', to: 'join1', kind: 'call' }, { from: 'read1', to: 'group1', kind: 'call' }, { from: 'read1', to: 'dlq', kind: 'call', points: [[438, 490], [1240, 490]] },
      { from: 'group1', to: 'repart', kind: 'call' }, { from: 'group1', to: 'sum1', kind: 'call' }, { from: 'repart', to: 'sum1', kind: 'call' }, { from: 'sum1', to: 'store1', kind: 'read' }, { from: 'sum1', to: 'totals', kind: 'call' }, { from: 'store1', to: 'changelog', kind: 'read' }, { from: 'api1', to: 'store1', kind: 'read' },
      { from: 'customers', to: 'names2', kind: 'call', points: [[31, 640]] }, { from: 'names2', to: 'join2', kind: 'read' }, { from: 'join2', to: 'enriched', kind: 'call', points: [[345, 600]] },
      { from: 'orders', to: 'read2', kind: 'call', points: [[527, 600]] }, { from: 'read2', to: 'join2', kind: 'call' }, { from: 'read2', to: 'group2', kind: 'call' }, { from: 'read2', to: 'dlq', kind: 'call', points: [[438, 724], [1246, 724]] },
      { from: 'group2', to: 'repart', kind: 'call', points: [[710, 580]] }, { from: 'group2', to: 'sum2', kind: 'call' }, { from: 'repart', to: 'sum2', kind: 'call', points: [[720, 600]] }, { from: 'sum2', to: 'store2', kind: 'read' }, { from: 'sum2', to: 'totals', kind: 'call', points: [[947, 580]] }, { from: 'store2', to: 'changelog', kind: 'read', points: [[1106, 600]] }, { from: 'api2', to: 'store2', kind: 'read' },
      { from: 'web', to: 'api1', kind: 'call' }, { from: 'api1', to: 'api2', kind: 'call' },
    ],
    items: {
      P: { letter: 'P', color: 'c2', name: B('Order', 'Pedido'), what: B('One order: who ordered and how much. Its key is the order.', 'Un pedido: quién pidió y cuánto. Su clave es el pedido.'), from: B('The orders topic.', 'El tópico de pedidos.'), to: B('The join and the grouping.', 'El join y la agrupación.'), lessons: ['streams-state'] },
      C: { letter: 'C', color: 'c5', name: B('Amount of a customer', 'Monto de un cliente'), what: B('The same order with another key, the customer.', 'El mismo pedido con otra clave, el cliente.'), from: B('groupBy().', 'groupBy().'), to: B('The sum, through the repartition topic.', 'La suma, a través del repartition topic.'), lessons: ['streams-state'] },
      T: { letter: 'T', color: 'c6', name: B('Total', 'Total'), what: B('How much a customer has spent so far.', 'Cuánto lleva gastado un cliente.'), from: B('aggregate().', 'aggregate().'), to: B('The state store, its changelog and the output.', 'El state store, su changelog y la salida.'), lessons: ['streams-state'] },
      N: { letter: 'N', color: 'c4', name: B('Name', 'Nombre'), what: B('The name of a customer.', 'El nombre de un cliente.'), from: B('The customers topic.', 'El tópico de clientes.'), to: B('The table of each instance, and the joined order.', 'La tabla de cada instancia, y el pedido unido.'), lessons: ['streams-state'] },
      Q: { letter: '?', color: 'c1', name: B('Question', 'Pregunta'), what: B('A question about a total, from outside.', 'Una pregunta por un total, desde afuera.'), from: B('A web page.', 'Una página web.'), to: B('Your endpoint, and the state store that has the customer.', 'Tu endpoint, y el state store que tiene al cliente.'), lessons: ['streams-state'] },
    },
    story: {
      title: B('The journey of a datum', 'El viaje de un dato'),
      why: B('Start here: what happens to an order, from the topic to whoever uses it, in one image.', 'Empezá por acá: qué le pasa a un pedido, del tópico a quien lo usa, en una imagen.'),
      views: [
        {
          name: B('How much c1 has spent', 'Cuánto gastó c1'),
          intro: B('An order arrives as bytes and ends up in a total. The boxes are the datum, as it is at each moment; the arrows, who changes it.', 'Un pedido llega como bytes y termina en un total. Las cajas son el dato, tal como está en cada momento; las flechas, quién lo cambia.'),
          hint: B('Click a box or a function to see where it is in the big picture. The web page and the endpoint are not in the lab: there, the program prints its totals.', 'Hacé clic en una caja o en una función para ver dónde está en el panorama. La página web y el endpoint no están en el laboratorio: ahí, el programa imprime sus totales.'),
          svg: { en: tales.en.total, es: tales.es.total },
          steps: [
            B('In the topic: order o3 is bytes, 63 31 3A 32 30 30, which spell c1:200.', 'En el tópico: el pedido o3 son bytes, 63 31 3A 32 30 30, que se leen c1:200.'),
            B('stream() turns it into data: order o3, customer c1, amount 200.', 'stream() lo convierte en datos: pedido o3, cliente c1, monto 200.'),
            B('groupBy() changes its key: now it is 200, of c1.', 'groupBy() le cambia la clave: ahora es 200, de c1.'),
            B('aggregate() reads from the state store what c1 already had, 100, adds the 200 and keeps 300 there.', 'aggregate() lee del state store lo que c1 ya llevaba, 100, le suma los 200 y guarda ahí 300.'),
            B('Your endpoint reads the state store and answers the web page: c1 has spent 300.', 'Tu endpoint lee el state store y le contesta a la página web: c1 gastó 300.'),
          ],
        },
        {
          name: B('Who ordered', 'Quién pidió'),
          intro: B('The same program gives another result, apart from the total: the order with the name of the customer. It does not go to the web page; it goes out to another topic.', 'El mismo programa da otro resultado, aparte del total: el pedido con el nombre del cliente. No va a la página web; sale a otro tópico.'),
          hint: B('Click a box or a function to see where it is in the big picture. The screen in the kitchen is an example of who could read that topic.', 'Hacé clic en una caja o en una función para ver dónde está en el panorama. La pantalla de la cocina es un ejemplo de quién podría leer ese tópico.'),
          svg: { en: tales.en.name, es: tales.es.name },
          steps: [
            B('In the topic: order o3, in bytes.', 'En el tópico: el pedido o3, en bytes.'),
            B('stream() turns it into data. It says who ordered with a code, c1.', 'stream() lo convierte en datos. Dice quién pidió con un código, c1.'),
            B('Before that, globalTable() copied the topic of customers to a table on the disk of the application: c1 is Ana.', 'Antes, globalTable() copió el tópico de clientes a una tabla en el disco de la aplicación: c1 es Ana.'),
            B('join() looks c1 up in that table and puts its name: Ana ordered 200.', 'join() busca a c1 en esa tabla y le pone el nombre: Ana pidió 200.'),
            B('to() writes it in another topic, Orders with name, and there the application ends. Another program can read it.', 'to() lo escribe en otro tópico, Pedidos con nombre, y ahí termina la aplicación. Otro programa lo puede leer.'),
          ],
        },
        {
          name: B('Only what is paid', 'Solo lo pagado'),
          intro: B('Another program, the shortest one: the last step of the lab of lesson 24. filter() and mapValues() look at one record, let it go on or not, change it or not, and forget it. They have no memory, so there is no state store, no changelog and no repartition topic.', 'Otro programa, el más corto: el último paso del laboratorio de la lección 24. filter() y mapValues() miran un mensaje, lo dejan pasar o no, lo cambian o no, y lo olvidan. No tienen memoria, así que no hay state store, ni changelog, ni repartition topic.'),
          hint: B('These two functions are not in the big picture, because the program that it shows, the one of lesson 25, does not filter anything.', 'Estas dos funciones no están en el panorama, porque el programa que muestra, el de la lección 25, no filtra nada.'),
          svg: { en: tales.en.paid, es: tales.es.paid },
          steps: [
            B('In the topic: an event of order 3, in bytes.', 'En el tópico: un evento del pedido 3, en bytes.'),
            B('stream() turns it into data: order 3, PAID, 150.', 'stream() lo convierte en datos: pedido 3, PAID, 150.'),
            B('filter() asks whether it is paid. It is, so it goes on as it was. The event of order 4 says PENDING: nothing comes out for it, and it stays in its topic.', 'filter() pregunta si está pagado. Lo está, así que sigue tal como venía. El evento del pedido 4 dice PENDING: por él no sale nada, y sigue en su tópico.'),
            B('mapValues() changes the value and not the key: of the event it keeps the amount, 150.', 'mapValues() cambia el valor y no la clave: del evento se queda con el monto, 150.'),
            B('to() writes it in the topic of paid orders, and the program forgets it.', 'to() lo escribe en el tópico de pedidos pagados, y el programa lo olvida.'),
          ],
        },
      ],
    },
    // With no journey, nothing has run yet.
    state: { ...empty, ...unnamed },
    code: Object.fromEntries(Object.entries({
      stream: { title: B('stream()', 'stream()'), parts: [['b.stream(topic(25), …)', B('Reads the topic of orders as a stream: record by record, as they arrive.', 'Lee el tópico de pedidos como un stream: mensaje por mensaje, a medida que llegan.')], ['Serdes.String()', B('How to turn the bytes of the key and of the value into text.', 'Cómo pasar a texto los bytes de la clave y del valor.')]] },
      global: { title: B('globalTable()', 'globalTable()'), parts: [['b.globalTable("lab25-customers", …)', B('Reads the whole topic, all its partitions, in every instance.', 'Lee el tópico entero, con todas sus particiones, en cada instancia.')], ['Materialized.as("customers")', B('The name of the table on the disk.', 'El nombre de la tabla en el disco.')]] },
      join: { title: B('join()', 'join()'), parts: [['value.split(":")[0]', B('Which key to look up: the customer, taken from inside the value.', 'Qué clave buscar: el cliente, sacado de adentro del valor.')], ['name + " ordered " + …', B('What goes out: the name and the amount.', 'Qué sale: el nombre y el monto.')], ['.to("lab25-enriched", …)', B('Where it goes: the topic of orders with name.', 'Adónde va: al tópico de pedidos con nombre.')]] },
      group: { title: B('groupBy()', 'groupBy()'), parts: [['value.split(":")[0]', B('The new key: the customer.', 'La clave nueva: el cliente.')], ['Grouped.with("by-customer", …)', B('The name that the repartition topic takes.', 'El nombre que toma el repartition topic.')]] },
      aggregate: { title: B('aggregate()', 'aggregate()'), parts: [['() -> 0L', B('The initializer: a new customer starts at 0.', 'El initializer: un cliente nuevo arranca en 0.')], ['total + Long.parseLong(…)', B('For each record, adds the amount to the total that customer had.', 'Por cada mensaje, suma el monto al total que tenía ese cliente.')], ['…as("spend-by-customer")', B('The name of the state store. The changelog takes it too.', 'El nombre del state store. El changelog también lo toma.')]] },
      totals: { title: B('toStream().to()', 'toStream().to()'), parts: [['.toStream()', B('Each change of the table becomes a record.', 'Cada cambio de la tabla pasa a ser un mensaje.')], ['.mapValues(…)', B('Changes the value and not the key: here it turns the number into text, to write it. It has no memory.', 'Cambia el valor y no la clave: acá pasa el número a texto, para escribirlo. No tiene memoria.')], ['.to("lab25-totals", …)', B('And goes to the topic of totals.', 'Y va al tópico de totales.')]] },
      query: { title: B('store()', 'store()'), parts: [['current.store(…)', B('Asks for the state store by its name. Only to read it.', 'Pide el state store por su nombre. Solo para leerlo.')], ['store.all()', B('All the rows of this instance, not of the whole application.', 'Todas las filas de esta instancia, no de toda la aplicación.')]] },
      count: { title: B('groupByKey().count()', 'groupByKey().count()'), parts: [['.groupByKey()', B('Groups by the key that the record already has, so there is no repartition topic.', 'Agrupa por la clave que el mensaje ya tiene, así que no hay repartition topic.')], ['.count(…)', B('Adds one for each record. It is an aggregate that starts at 0 and adds 1.', 'Suma uno por cada mensaje. Es un aggregate que arranca en 0 y suma 1.')]] },
      window: { title: B('windowedBy().count()', 'windowedBy().count()'), parts: [['ofSizeAndGrace(10 s, 5 s)', B('Windows of ten seconds, that wait five more for whatever arrives late.', 'Ventanas de diez segundos, que esperan cinco más a lo que llegue tarde.')], ['.count(…)', B('One count for each key and each window.', 'Una cuenta por cada clave y cada ventana.')]] },
      handler: { title: B('If it cannot be read', 'Si no se puede leer'), parts: [['LogAndContinueExceptionHandler', B('If a record cannot be read, notes it in the log and goes on with the next one.', 'Si un mensaje no se puede leer, lo anota en el log y sigue con el próximo.')], ['errors.dead.letter.queue.topic.name', B('The topic where a copy of that record goes.', 'El tópico adonde va una copia de ese mensaje.')]] },
    }).map(([id, c]) => [id, { ...window.KAFKA_STREAMS_CODE[id], ...c }])),
    journeys: [
      { id: 'A', title: B('Count by order', 'Contar por pedido'), summary: B('the key does not change', 'la clave no cambia'), state: { ...empty, orders: { lanes: [[], [B('o1 placed', 'o1 pedido')], []] } },
        outcome: B('The key was already the good one, so the record never went back to Kafka. That is the shortest path: read, count, remember.', 'La clave ya era la que servía, así que el mensaje nunca volvió a Kafka. Ese es el camino más corto: leer, contar, acordarse.'),
        stops: [
          { node: 'orders', lane: 1, cell: 0, tag: 'lab', lesson: 'streams', lab: run('seed 24'), carries: ['P'], text: B('How many events does each order have? Here comes the first one of o1: it was placed.', '¿Cuántos eventos tiene cada pedido? Acá viene el primero de o1: lo pidieron.') },
          { node: 'read1', tag: 'lab', lesson: 'streams', lab: run('streams 24'), code: 'stream', carries: ['P'], state: { read1: { rows: inOut('6F 31', 'o1') } }, text: B('The program reads it with stream(). What arrives from Kafka is bytes; stream() turns them into data that the next functions can use.', 'El programa lo lee con stream(). Lo que llega de Kafka son bytes; stream() los convierte en datos que las funciones siguientes pueden usar.') },
          { node: 'group1', tag: 'lab', lesson: 'streams', code: 'count', carries: ['P'], state: { group1: { rows: inOut('o1', 'o1') } }, text: B('The count is by order, and the key is already the order. So groupByKey is enough: nothing changes, and nothing goes back to Kafka.', 'La cuenta es por pedido, y la clave ya es el pedido. Entonces alcanza con groupByKey: nada cambia, y nada vuelve a Kafka.') },
          { node: 'sum1', tag: 'lab', lesson: 'streams', code: 'count', carries: ['P'], state: { sum1: { bars: 2, rows: add('0', '1', 'o1 1') } }, text: B('count() adds one. It had nothing of o1, so it goes from 0 to 1.', 'count() suma uno. No tenía nada de o1, así que pasa de 0 a 1.') },
          { node: 'store1', tag: 'lab', lesson: 'streams', carries: ['T'], state: { store1: { bars: 2, rows: st(['o1', '1']) }, changelog: { rows: log(['o1', '1']) }, totals: { rows: log(['o1', '1']) } }, text: B('It writes it down in its state store. The copy goes to the changelog, and the count to the output topic.', 'Lo anota en su state store. La copia va al changelog, y la cuenta al tópico de salida.') },
          { node: 'orders', jump: true, lane: 1, cell: 1, tag: 'lab', lesson: 'streams', carries: ['P'], state: { orders: { lanes: [[], [B('o1 placed', 'o1 pedido'), B('o1 paid', 'o1 pagado')], []] } }, text: B('Later, another event of o1: it was paid.', 'Más tarde, otro evento de o1: lo pagaron.') },
          { node: 'sum1', via: ['read1', 'group1'], tag: 'lab', lesson: 'streams', lab: run('read-topic lab24-counts read_committed'), code: 'count', carries: ['P'], stamp: { text: B('o1 = 2', 'o1 = 2'), tone: 'ok' }, state: { sum1: { bars: 2, rows: add('1', '1', 'o1 2') }, store1: { bars: 2, rows: st(['o1', '2']) }, changelog: { rows: log(['o1', '1'], ['o1', '2']) }, totals: { rows: log(['o1', '1'], ['o1', '2']) } }, text: B('It remembers that it had 1, and now it has 2. That memory is what a plain consumer does not give you.', 'Se acuerda de que tenía 1, y ahora tiene 2. Esa memoria es lo que un consumidor solo no te da.') },
        ] },
      { id: 'B', title: B('Add up by customer', 'Sumar por cliente'), summary: B('two orders of c1, one total', 'dos pedidos de c1, un total'), state: empty,
        outcome: B('The two orders of c1 were in different partitions, and even in different instances. Changing the key brought them together, and a single instance added them up: 300.', 'Los dos pedidos de c1 estaban en particiones distintas, y hasta en instancias distintas. Cambiar la clave los juntó, y una sola instancia los sumó: 300.'),
        stops: [
          { node: 'orders', lane: 1, cell: 0, tag: 'lab', lesson: 'streams-state', lab: run('join-seed 25'), carries: ['P'], text: B('How much has c1 spent? There are two orders of c1, o1 with 100 and o3 with 200, in different partitions. Follow o1.', '¿Cuánto gastó c1? Hay dos pedidos de c1, o1 con 100 y o3 con 200, en particiones distintas. Seguí a o1.') },
          { node: 'read1', tag: 'lab', lesson: 'streams-state', lab: run('joins 25'), code: 'stream', carries: ['P'], state: { read1: { rows: inOut('63 31 3A…', 'c1:100') } }, text: B('Instance 1 reads P1, so o1 comes here. stream() turns its bytes into data: c1 and 100.', 'La instancia 1 lee P1, así que o1 viene acá. stream() convierte sus bytes en datos: c1 y 100.') },
          { node: 'group1', tag: 'lab', lesson: 'streams-state', code: 'group', carries: ['P'], state: { group1: { rows: inOut('o1 c1:100', 'c1 100') } }, text: B('groupBy changes its key: it was the order, now it is the customer.', 'groupBy le cambia la clave: era el pedido, ahora es el cliente.') },
          { node: 'repart', lane: 2, cell: 0, tag: 'lab', lesson: 'streams-state', carries: ['C'], stamp: { text: B('c1 → P2', 'c1 → P2'), tone: 'info' }, state: { repart: { lanes: [[], [], ['c1 100']] } }, text: B('With another key it may belong to another partition, so it goes back to Kafka. c1 always lands in P2.', 'Con otra clave le puede tocar otra partición, así que vuelve a Kafka. c1 cae siempre en P2.') },
          { node: 'sum2', tag: 'lab', lesson: 'streams-state', code: 'aggregate', carries: ['C'], state: { sum2: { rows: add('0', '100', 'c1 100') } }, text: B('P2 is read by instance 2. It had never seen c1, so it starts at 0 and adds 100.', 'A P2 la lee la instancia 2. Nunca había visto a c1, así que arranca en 0 y le suma 100.') },
          { node: 'store2', tag: 'lab', lesson: 'streams-state', carries: ['T'], state: { store2: { rows: st(['c1', '100']) } }, text: B('The total is kept in the state store, on its disk. Without it, the next order of c1 would start at 0 again.', 'El total queda en el state store, en su disco. Sin él, el próximo pedido de c1 arrancaría otra vez en 0.') },
          { node: 'changelog', tag: 'lab', lesson: 'streams-state', carries: ['T'], stamp: { text: B('copy', 'copia'), tone: 'ok' }, state: { changelog: { rows: log(['c1', '100']) }, totals: { rows: log(['c1', '100']) } }, text: B('And each change is copied to Kafka, in case this instance is lost. The new total also goes out to the output topic.', 'Y cada cambio se copia a Kafka, por si esta instancia se pierde. El total nuevo sale también al tópico de salida.') },
          { node: 'orders', jump: true, lane: 2, cell: 1, tag: 'lab', lesson: 'streams-state', carries: ['P'], text: B('Now the other one: o3, also of c1, with 200. It is in P2, so instance 2 reads it.', 'Ahora el otro: o3, también de c1, con 200. Está en P2, así que lo lee la instancia 2.') },
          { node: 'group2', via: ['read2'], tag: 'lab', lesson: 'streams-state', code: 'group', carries: ['P'], state: { read2: { rows: inOut('63 31 3A…', 'c1:200') }, group2: { rows: inOut('o3 c1:200', 'c1 200') } }, text: B('It is the same program, so it does the same: the key becomes the customer.', 'Es el mismo programa, así que hace lo mismo: la clave pasa a ser el cliente.') },
          { node: 'repart', lane: 2, cell: 1, tag: 'lab', lesson: 'streams-state', carries: ['C'], stamp: { text: B('c1 → P2', 'c1 → P2'), tone: 'info' }, state: { repart: { lanes: [[], [], ['c1 100', 'c1 200']] } }, text: B('Same key, same partition: it lands right behind the other one. The two orders of c1 are together at last.', 'Misma clave, misma partición: cae justo detrás del otro. Los dos pedidos de c1 por fin están juntos.') },
          { node: 'sum2', tag: 'lab', lesson: 'streams-state', code: 'aggregate', carries: ['C'], state: { sum2: { rows: add('100', '200', 'c1 300') }, store2: { rows: st(['c1', '300']) }, changelog: { rows: log(['c1', '100'], ['c1', '300']) } }, text: B('This time it does remember: it takes the 100 from its state store and adds 200.', 'Esta vez sí se acuerda: toma los 100 de su state store y le suma 200.') },
          { node: 'totals', tag: 'lab', lesson: 'streams-state', lab: run('read-topic lab25-totals read_committed'), code: 'totals', carries: ['T'], stamp: { text: B('c1 = 300', 'c1 = 300'), tone: 'ok' }, state: { totals: { rows: log(['c1', '100'], ['c1', '300']) } }, text: B('The new total goes out. c1 appears twice, with 100 and with 300: the topic keeps each change, and the last one is the good one.', 'Sale el total nuevo. c1 aparece dos veces, con 100 y con 300: el tópico guarda cada cambio, y el que vale es el último.') },
        ] },
      { id: 'C', title: B('Put a name on an order', 'Ponerle nombre a un pedido'), summary: B('a join with a table', 'un join con una tabla'), state: { ...empty, ...unnamed },
        outcome: B('An order triggers the join; a name does not. That is why o4 stayed out even though c3 got a name later.', 'Un pedido dispara el join; un nombre no. Por eso o4 quedó afuera aunque c3 tuvo nombre después.'),
        stops: [
          { node: 'customers', tag: 'lab', lesson: 'streams-state', lab: run('join-seed 25'), carries: ['N'], text: B('Two customers have a name: c1 is Ana and c2 is Beto. There is still no c3.', 'Dos clientes tienen nombre: c1 es Ana y c2 es Beto. Todavía no hay c3.') },
          { node: 'names1', tag: 'lab', lesson: 'streams-state', lab: run('joins 25'), code: 'global', carries: ['N'], state: { names1: { rows: names(['c1', 'Ana'], ['c2', 'Beto']) }, names2: { rows: names(['c1', 'Ana'], ['c2', 'Beto']) } }, text: B('Each instance reads that topic whole when it starts and keeps all the names in a table on its disk: that is a GlobalKTable. So any instance can complete any order.', 'Cada instancia lee ese tópico entero cuando arranca y guarda todos los nombres en una tabla de su disco: eso es una GlobalKTable. Así cualquier instancia puede completar cualquier pedido.') },
          { node: 'orders', jump: true, lane: 1, cell: 0, tag: 'lab', lesson: 'streams-state', carries: ['P'], text: B('Here comes o1. It says c1, and whoever reads it wants to see a name.', 'Acá viene o1. Dice c1, y quien lo lea quiere ver un nombre.') },
          { node: 'join1', via: ['read1'], tag: 'lab', lesson: 'streams-state', code: 'join', carries: ['P', 'N'], state: { read1: { rows: inOut('63 31 3A…', 'c1:100') }, join1: { rows: inOut('o1 c1:100', 'o1 Ana 100') } }, text: B('stream() reads it and hands it to join(), which takes the customer from inside the value, c1, and looks it up in the table on the disk: Ana.', 'stream() lo lee y se lo pasa a join(), que saca el cliente de adentro del valor, c1, y lo busca en la tabla del disco: Ana.') },
          { node: 'enriched', tag: 'lab', lesson: 'streams-state', lab: run('read-topic lab25-enriched read_committed'), carries: ['P', 'N'], stamp: { text: B('joined', 'unido'), tone: 'ok' }, state: { enriched: { rows: names(['o1', 'Ana 100']) } }, text: B('The order goes out complete.', 'El pedido sale completo.') },
          { node: 'orders', jump: true, lane: 2, cell: 1, tag: 'lab', lesson: 'streams-state', carries: ['P'], text: B('o3 is also of c1, but it is in P2: the other instance reads it.', 'o3 también es de c1, pero está en P2: lo lee la otra instancia.') },
          { node: 'join2', via: ['read2'], tag: 'lab', lesson: 'streams-state', code: 'join', carries: ['P', 'N'], state: { read2: { rows: inOut('63 31 3A…', 'c1:200') }, join2: { rows: inOut('o3 c1:200', 'o3 Ana 200') } }, text: B('It finds Ana too, because it has the whole table. That is why this join did not have to change the key first.', 'También encuentra a Ana, porque tiene la tabla entera. Por eso este join no tuvo que cambiar la clave primero.') },
          { node: 'enriched', tag: 'lab', lesson: 'streams-state', carries: ['P', 'N'], stamp: { text: B('joined', 'unido'), tone: 'ok' }, state: { enriched: { rows: names(['o1', 'Ana 100'], ['o3', 'Ana 200']) } }, text: B('The two orders of Ana have her name, and each one was completed by a different instance.', 'Los dos pedidos de Ana tienen su nombre, y a cada uno lo completó una instancia distinta.') },
          { node: 'orders', jump: true, lane: 0, cell: 0, tag: 'lab', lesson: 'streams-state', carries: ['P'], text: B('Now o4, of c3, who has no name yet.', 'Ahora o4, de c3, que todavía no tiene nombre.') },
          { node: 'join1', via: ['read1'], tag: 'lab', lesson: 'streams-state', code: 'join', carries: ['P'], stamp: { text: B('no customer', 'sin cliente'), tone: 'deny' }, state: { read1: { rows: inOut('63 33 3A…', 'c3:70') }, join1: { rows: inOut('o4 c3:70', E) } }, text: B('It looks up c3, does not find it, and the order does not go out. With leftJoin it would go out without a name.', 'Busca a c3, no lo encuentra, y el pedido no sale. Con leftJoin saldría sin nombre.') },
          { node: 'customers', jump: true, tag: 'lab', lesson: 'streams-state', lab: run('join-seed 25 more'), carries: ['N'], stamp: { text: B('c3 = Caro', 'c3 = Caro'), tone: 'info' }, state: Object.fromEntries(['customers', 'names1', 'names2'].map((x) => [x, { rows: names(['c1', 'Ana'], ['c2', 'Beto'], ['c3', 'Caro']) }])), text: B('Later c3 gets its name. The table of each instance is updated, and nothing else happens: o4 is not tried again.', 'Más tarde c3 recibe su nombre. La tabla de cada instancia se actualiza, y no pasa nada más: o4 no se vuelve a probar.') },
        ] },
      { id: 'D', title: B('Ask the application', 'Preguntarle a la aplicación'), summary: B('read a total without an output topic', 'leer un total sin tópico de salida'), state: {},
        outcome: B('The state store is never open to the outside: whoever asks goes through code of yours. And it is split, so sometimes that code has to ask the other instance.', 'El state store nunca queda abierto hacia afuera: quien pregunta pasa por código tuyo. Y está repartido, así que a veces ese código le tiene que preguntar a la otra instancia.'),
        stops: [
          { node: 'web', tag: 'model', lesson: 'streams-state', carries: ['Q'], text: B('A web page wants the total of c2 now. It calls your application over HTTP, like any other service.', 'Una página web quiere el total de c2 ahora. Llama a tu aplicación por HTTP, como a cualquier servicio.') },
          { node: 'api1', tag: 'model', lesson: 'streams-state', code: 'query', carries: ['Q'], state: { api1: { rows: ask('c2', E) } }, text: B('Your endpoint answers the call: code that you wrote, in the same Java program as the functions.', 'La llamada la atiende tu endpoint: código que escribiste vos, en el mismo programa Java que las funciones.') },
          { node: 'store1', tag: 'lab', lesson: 'streams-state', code: 'query', carries: ['Q'], stamp: { text: B('c2 = 50', 'c2 = 50'), tone: 'ok' }, state: { api1: { rows: ask('c2', '50') } }, text: B('As it is in the same program, it can read the state store: 50. That is an interactive query, and it can only read.', 'Como está en el mismo programa, puede leer el state store: 50. Eso es una interactive query, y solo puede leer.') },
          { node: 'web', via: ['api1'], tag: 'model', lesson: 'streams-state', carries: ['Q'], text: B('The page has its answer. Now it wants the total of c1, and calls the same instance.', 'La página tiene su respuesta. Ahora quiere el total de c1, y llama a la misma instancia.') },
          { node: 'store1', via: ['api1'], tag: 'model', lesson: 'streams-state', carries: ['Q'], stamp: { text: B('not here', 'acá no está'), tone: 'deny' }, state: { api1: { rows: ask('c1', E) } }, text: B('It is not in this state store: c1 is in P2. But Kafka Streams knows which instance has it, and tells your code.', 'No está en este state store: c1 está en P2. Pero Kafka Streams sabe qué instancia lo tiene, y se lo dice a tu código.') },
          { node: 'api2', via: ['api1'], tag: 'model', lesson: 'streams-state', carries: ['Q'], state: { api2: { rows: ask('c1', E) } }, text: B('So your endpoint calls the one of instance 2, also over HTTP. You write that call too.', 'Entonces tu endpoint llama al de la instancia 2, también por HTTP. Esa llamada también la escribís vos.') },
          { node: 'store2', tag: 'model', lesson: 'streams-state', carries: ['Q'], stamp: { text: B('c1 = 300', 'c1 = 300'), tone: 'ok' }, state: { api2: { rows: ask('c1', '300') }, api1: { rows: ask('c1', '300') } }, text: B('There it is: 300. The answer goes back the way it came.', 'Ahí está: 300. La respuesta vuelve por donde vino.') },
        ] },
      { id: 'E', title: B('An event that arrives late', 'Un evento que llega tarde'), summary: B('windows, stream time and grace', 'ventanas, stream time y grace period'), state: { ...empty, orders: { lanes: [[], [], []] } },
        outcome: B('Late is measured against the events that already went by, not against the clock on the wall. The grace period decides how much is forgiven.', 'Tarde se mide contra los eventos que ya pasaron, no contra el reloj de la pared. El grace period decide cuánto se perdona.'),
        stops: [
          { node: 'orders', lane: 1, cell: 0, tag: 'lab', lesson: 'time-windows', lab: run('window-seed 26'), carries: ['P'], state: { orders: { lanes: [[], ['o1 12s'], []] } }, text: B('Now the count is every ten seconds. This event happened at second 12: that time comes inside the record.', 'Ahora la cuenta es cada diez segundos. Este evento pasó en el segundo 12: esa hora viene adentro del mensaje.') },
          { node: 'sum1', via: ['read1', 'group1'], tag: 'lab', lesson: 'time-windows', lab: run('windows 26'), code: 'window', carries: ['P'], state: { group1: { rows: inOut('o1', 'o1') }, sum1: { rows: time('12 s', '12 s', '[10,20)') }, store1: { bars: 2, rows: st(['[10,20)', '1']) } }, text: B('It goes to the window from 10 to 20. And stream time, the highest time seen so far, is 12.', 'Va a la ventana de 10 a 20. Y el stream time, la hora más alta que vio hasta ahora, es 12.') },
          { node: 'orders', jump: true, lane: 1, cell: 1, tag: 'lab', lesson: 'time-windows', carries: ['P'], state: { orders: { lanes: [[], ['o1 12s', 'o1 4s'], []] } }, text: B('Now one of second 4 arrives. It happened before, but it arrived later.', 'Ahora llega uno del segundo 4. Pasó antes, pero llegó después.') },
          { node: 'sum1', via: ['read1', 'group1'], tag: 'lab', lesson: 'time-windows', code: 'window', carries: ['P'], stamp: { text: B('accepted', 'aceptado'), tone: 'ok' }, state: { sum1: { rows: time('4 s', '12 s', B('[0,10) open', '[0,10) abierta')) }, store1: { bars: 2, rows: st(['[0,10)', '1'], ['[10,20)', '1']) } }, text: B('Its window ended at 10, but it waits 5 more: it closes at 15. Stream time is 12, so it still counts.', 'Su ventana terminó en 10, pero espera 5 más: cierra en 15. El stream time es 12, así que todavía cuenta.') },
          { node: 'orders', jump: true, lane: 1, cell: 2, tag: 'lab', lesson: 'time-windows', carries: ['P'], state: { orders: { lanes: [[], ['o1 12s', 'o1 4s', 'o1 30s'], []] } }, text: B('One of second 30 arrives.', 'Llega uno del segundo 30.') },
          { node: 'sum1', via: ['read1', 'group1'], tag: 'lab', lesson: 'time-windows', code: 'window', carries: ['P'], state: { sum1: { rows: time('30 s', '30 s', '[30,40)') }, store1: { bars: 2, rows: st(['[0,10)', '1'], ['[10,20)', '1'], ['[30,40)', '1']) } }, text: B('Stream time jumps to 30. The two earlier windows close, although nobody waited 18 seconds.', 'El stream time salta a 30. Las dos ventanas de antes se cierran, aunque nadie esperó 18 segundos.') },
          { node: 'orders', jump: true, lane: 1, cell: 2, tag: 'lab', lesson: 'time-windows', carries: ['P'], state: { orders: { lanes: [[], ['…', 'o1 30s', 'o1 2s'], []] } }, text: B('And now one of second 2.', 'Y ahora uno del segundo 2.') },
          { node: 'sum1', via: ['read1', 'group1'], tag: 'lab', lesson: 'time-windows', lab: run('read-topic lab26-windows read_committed'), code: 'window', carries: ['P'], stamp: { text: B('dropped', 'descartado'), tone: 'deny' }, state: { sum1: { rows: time('2 s', '30 s', B('[0,10) closed', '[0,10) cerrada')) } }, text: B('Its window closed at 15 and we are at 30: it is not counted. The state store does not change.', 'Su ventana cerró en 15 y vamos por 30: no se cuenta. El state store no cambia.') },
        ] },
      { id: 'F', title: B('An instance goes down', 'Se cae una instancia'), summary: B('the changelog rebuilds the state', 'el changelog rehace el estado'), state: {},
        outcome: B('Nothing was lost, because the state was also in Kafka. What it costs is the time of reading it again; a standby replica shortens it.', 'No se perdió nada, porque el estado también estaba en Kafka. Lo que cuesta es el tiempo de volver a leerlo; una réplica standby lo acorta.'),
        stops: [
          { node: 'store2', tag: 'model', lesson: 'streams-internals', carries: ['T'], text: B('Instance 2 has the totals of c1 and c3 on its disk, because P2 is its partition.', 'La instancia 2 tiene los totales de c1 y c3 en su disco, porque P2 es su partición.') },
          { node: 'store2', tag: 'model', lesson: 'streams-internals', stamp: { text: B('down', 'caída'), tone: 'deny' }, state: { inst2: { down: true }, store2: { rows: st() } }, text: B('It goes down, and its disk goes with it. Nobody is reading P2, and that table is gone.', 'Se cae, y su disco se va con ella. A P2 no la lee nadie, y esa tabla ya no está.') },
          { node: 'store1', jump: true, tag: 'model', lesson: 'streams-internals', stamp: { text: B('+ P2', '+ P2'), tone: 'info' }, text: B('Kafka notices and gives P2 to instance 1. But its table has only c2: it knows nothing about c1 or c3.', 'Kafka se da cuenta y le da P2 a la instancia 1. Pero su tabla tiene solo a c2: de c1 y c3 no sabe nada.') },
          { node: 'changelog', tag: 'model', lesson: 'streams-internals', carries: ['T'], text: B('Before going on, it reads the changelog of P2 from the beginning. For each customer the last value is the good one: c1, 300.', 'Antes de seguir, lee el changelog de P2 desde el principio. De cada cliente vale el último valor: c1, 300.') },
          { node: 'store1', tag: 'model', lesson: 'streams-internals', carries: ['T'], stamp: { text: B('rebuilt', 'rehecha'), tone: 'ok' }, state: { store1: { rows: st(['c2', '50'], ['c1', '300'], ['c3', '70']) } }, text: B('The table is whole again, now in instance 1.', 'La tabla está entera otra vez, ahora en la instancia 1.') },
          { node: 'sum1', tag: 'model', lesson: 'streams-internals', code: 'aggregate', state: { sum1: { rows: add('c1 300', E, 'c1 300') } }, text: B('And it goes on adding from where it was: the next order of c1 starts at 300, not at 0.', 'Y sigue sumando desde donde estaba: el próximo pedido de c1 arranca en 300, no en 0.') },
        ] },
      { id: 'G', title: B('A record that cannot be read', 'Un mensaje que no se puede leer'), summary: B('stop, or set it aside', 'parar, o apartarlo'), state: { ...empty, orders: { lanes: [['o4 c3:70'], ['o1 c1:100'], ['o3 c1:200', 'o6 ???']] } },
        outcome: B('One bad record did not stop the others, and it was not lost either: it is in the dead letter topic, with the reason.', 'Un mensaje malo no frenó a los demás, y tampoco se perdió: está en el dead letter topic, con el motivo.'),
        stops: [
          { node: 'orders', lane: 2, cell: 1, tag: 'lab', lesson: 'streams-internals', lab: run('put 27 sensor-0 not-a-number'), carries: ['P'], text: B('Someone wrote o6 with something that is not an order. Kafka accepts it: it does not look inside.', 'Alguien escribió o6 con algo que no es un pedido. Kafka lo acepta: no mira adentro.') },
          { node: 'read2', tag: 'lab', lesson: 'streams-internals', lab: run('tasks 27 2'), code: 'handler', carries: ['P'], stamp: { text: B('unreadable', 'ilegible'), tone: 'deny' }, state: { read2: { rows: inOut('6E 6F 74…', '✗') } }, text: B('stream() cannot turn those bytes into data: it expected a number and letters came. No other function sees this record. By default the application stops; with this handler, it notes the failure and goes on.', 'stream() no puede convertir esos bytes en datos: esperaba un número y vinieron letras. Ninguna otra función ve este mensaje. Por defecto la aplicación se detiene; con este handler, anota la falla y sigue.') },
          { node: 'dlq', tag: 'lab', lesson: 'streams-internals', lab: run('dlq 27'), code: 'handler', carries: ['P'], stamp: { text: B('copy', 'copia'), tone: 'info' }, state: { dlq: { rows: names(['o6', '???']) } }, text: B('The record goes as it was to the dead letter topic. In its headers it says what failed and where it came from.', 'El mensaje va tal como estaba al dead letter topic. En sus headers dice qué falló y de dónde venía.') },
          { node: 'read2', tag: 'lab', lesson: 'streams-internals', stamp: { text: B('goes on', 'sigue'), tone: 'ok' }, state: { read2: { rows: inOut(E, E) } }, text: B('And stream() goes on with the next record of P2. groupBy(), join() and the totals never found out.', 'Y stream() sigue con el próximo mensaje de P2. groupBy(), join() y los totales ni se enteraron.') },
        ] },
    ],
  };
})();

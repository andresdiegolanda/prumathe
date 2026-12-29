/* The patterns: how the pieces of Kafka are put together to solve a problem. One page, patterns.html,
   with a list on the left and one pattern at a time, drawn by assets/big-picture.js like the big
   picture. Each pattern has a scene of its own, always with the same order of the café, a card (the
   problem, the idea, when to use it, when not, what it costs) and its journeys: what goes wrong
   without it, how it works, and what it does not solve. The pattern of the page comes in the address,
   as p. Lessons are named by slug, never by number. Checked by scripts/check.mjs. */
(() => {
  const B = (en, es) => ({ en, es });
  const lab = (c) => 'docker compose run --rm lab ' + c;
  const NONE = '·';

  /* The list, in the order in which a system meets each problem. A pattern without a scene is not a link. */
  const groups = [
    { label: B('Share out the topics', 'Repartir los tópicos'), items: [['per-entity', B('One topic per entity', 'Un tópico por entidad')], ['per-type', B('One topic per type of event', 'Un tópico por tipo de evento')], ['table-topic', B('A topic as a table', 'Un tópico como tabla')]] },
    { label: B('Read', 'Leer'), items: [['share-work', B('A group shares the work', 'Un grupo se reparte el trabajo')], ['fan-out', B('Every group reads everything', 'Cada grupo lee todo')]] },
    { label: B('Lose nothing, repeat nothing', 'Que nada se pierda ni se repita'), items: [['outbox', B('Outbox', 'Outbox')], ['idempotent-consumer', B('Idempotent consumer', 'Consumidor idempotente')], ['retries', B('Retries and dead letter topic', 'Reintentos y dead letter topic')]] },
    { label: B('Between systems', 'Entre sistemas'), items: [['own-view', B('A view of your own (CQRS)', 'Una vista propia (CQRS)')], ['saga', B('A process in several steps (saga)', 'Un proceso de varios pasos (saga)')]] },
  ];

  const tags = {
    lab: { label: B('Lab', 'Laboratorio'), text: B('You can run it in the Docker lab, with the command of the lesson.', 'Lo podés ejecutar en el laboratorio de Docker, con el comando de la lección.') },
    model: { label: B('Model', 'Modelo'), text: B('The drawing explains it; the lab does not run it as shown.', 'Lo explica el dibujo; el laboratorio no lo ejecuta tal como se muestra.') },
  };
  const legend = (risk) => ({
    edges: {
      call: B('a write, a read or a request, in the direction of the arrow', 'una escritura, una lectura o un pedido, en el sentido de la flecha'),
      risk,
    },
    tones: {
      plain: B('a program', 'un programa'),
      outside: B('Kafka', 'Kafka'),
      store: B('a database', 'una base de datos'),
    },
    stamps: { ok: B('it worked', 'funcionó'), deny: B('it failed or repeated', 'falló o se repitió'), info: B('only notes', 'solo anota') },
    short: { title: B('Reading the drawing', 'Cómo leer el dibujo'), call: B('write, read, request', 'escribe, lee, pide'), risk: B('without the pattern', 'sin el patrón') },
  });

  const outbox = () => {
    const steps = (a, b) => [['1', a], ['2', b]];
    const two = steps(B('saves the order', 'guarda el pedido'), B('sends the event to Kafka', 'manda el evento a Kafka'));
    const one = steps(B('saves the order', 'guarda el pedido'), B('saves the event, in the same transaction', 'guarda el evento, en la misma transacción'));
    const ordersRows = (saved) => [['order-41', '90'], saved ? ['order-42', '120'] : [NONE, NONE]];
    const outboxRows = (sent) => [['E41', 'order-41', 'true'], sent == null ? [NONE, NONE, NONE] : ['E42', 'order-42', sent]];
    const kitchenRows = (ticket, seen) => [[B('tickets', 'tickets'), ticket], [B('events applied', 'eventos aplicados'), seen]];
        const start = { orders: { rows: ordersRows(false) }, outbox: { rows: outboxRows(null) }, topic: { lanes: [['E41']] }, kitchen: { rows: kitchenRows('41', 'E41') } };
    return {
      subtitle: B('Outbox: save the event together with the order', 'Outbox: guardar el evento junto con el pedido'),
      intro: [
        B('Saving an order in your database and telling Kafka about it are two writes, to two systems. If the program crashes between them, one is done and the other is not.', 'Guardar un pedido en tu base de datos y avisarle a Kafka son dos escrituras, en dos sistemas. Si el programa se cae en el medio, una quedó hecha y la otra no.'),
      ],
      card: {
        lead: [
          [B('The problem', 'El problema'), B('Saving an order in your database and telling Kafka about it are two writes, to two systems. If the program crashes between them, one is done and the other is not.', 'Guardar un pedido en tu base de datos y avisarle a Kafka son dos escrituras, en dos sistemas. Si el programa se cae en el medio, una quedó hecha y la otra no.')],
          [B('The idea', 'La idea'), B('Write the event in a table of the same database, in the same transaction as the order. Another program sends it to Kafka later.', 'Escribir el evento en una tabla de la misma base, en la misma transacción que el pedido. Otro programa lo manda a Kafka después.')],
        ],
        rows: [
          [B('Use it when', 'Cuándo conviene'), B('A service keeps its data in its own database and others have to find out about every change.', 'Un servicio guarda sus datos en su propia base y otros se tienen que enterar de cada cambio.')],
          [B('Do not use it when', 'Cuándo no'), B('You read from Kafka and write only to Kafka: a Kafka transaction is enough. Or when losing an event now and then does not matter, as in a metric.', 'Leés de Kafka y escribís solo en Kafka: alcanza con una transacción de Kafka. O cuando no importa perder un evento de vez en cuando, como en una métrica.')],
          [B('What it costs', 'Qué cuesta'), B('One more table, which has to be cleaned, and one more program to run and watch. The event arrives a little later, and it can arrive twice.', 'Una tabla más, que hay que limpiar, y un programa más para correr y vigilar. El evento llega un poco después, y puede llegar dos veces.')],
          [B('The usual mistake', 'El error típico'), B('Calling Kafka inside the transaction of the database. If the transaction fails at the end, the order is undone and the event is already out.', 'Llamar a Kafka adentro de la transacción de la base. Si la transacción falla al final, el pedido se deshace y el evento ya salió.')],
        ],
        lessons: ['cdc-outbox', 'idempotence', 'transactions'],
      },
      legend: legend(B('what is done without the pattern: a second write, to another system', 'lo que se hace sin el patrón: una segunda escritura, en otro sistema')),
      scene: { w: 1100, h: 632 },
      sceneLegend: { x: 830, y: 356, w: 258, h: 136 },
      zones: [
        { id: 'app', x: 12, y: 36, w: 224, h: 290, label: B('Who takes the order', 'Quien toma el pedido'),
          is: B('The browser of a customer, and a program of yours running on a server.', 'El navegador de un cliente, y un programa tuyo corriendo en un servidor.'),
          what: B('Where the order is born. The service decides what is written, and where.', 'Donde nace el pedido. El servicio decide qué se escribe, y dónde.'),
          not: B('It does not know who needs to find out about the order.', 'No sabe quién se tiene que enterar del pedido.'), lessons: ['cdc-outbox'] },
        { id: 'kafka', x: 486, y: 36, w: 306, h: 290, tone: 'outside', label: B('Kafka', 'Kafka'),
          is: B('The brokers, with their disks.', 'Los brokers, con sus discos.'),
          what: B('It keeps each event for everyone who has to find out.', 'Guarda cada evento para todos los que se tienen que enterar.'),
          not: B('It does not commit or roll back together with your database: they are two systems.', 'No confirma ni deshace junto con tu base de datos: son dos sistemas.'), lessons: ['cdc-outbox', 'transactions'] },
        { id: 'readers', x: 830, y: 36, w: 258, h: 290, label: B('Who has to find out', 'Quienes se tienen que enterar'),
          is: B('Other programs, each with its own process.', 'Otros programas, cada uno con su propio proceso.'),
          what: B('The kitchen and billing. Each one is a group, so each one reads all the events.', 'La cocina y la caja. Cada una es un grupo, así que cada una lee todos los eventos.'),
          not: B('They do not look at the database of the orders: they only know what the topic says.', 'No miran la base de los pedidos: solo saben lo que dice el tópico.'), lessons: ['consumer-groups'] },
        { id: 'db', x: 12, y: 356, w: 560, h: 264, tone: 'store', label: B('PostgreSQL', 'PostgreSQL'),
          is: B('A database server, with its own process and its own disk.', 'Un servidor de base de datos, con su propio proceso y su propio disco.'),
          what: B('The database of the service. It can write in two of its tables as a single thing: that is all the pattern needs.', 'La base de datos del servicio. Puede escribir en dos de sus tablas como una sola cosa: es todo lo que el patrón necesita.'),
          not: B('It does not call Kafka.', 'No llama a Kafka.'), lessons: ['cdc-outbox'] },
        { id: 'tx', parent: 'db', x: 24, y: 388, w: 536, h: 220, tone: 'store', label: B('One transaction', 'Una transacción'), labelDx: 124 },
        { id: 'relayz', x: 612, y: 356, w: 180, h: 264, label: B('Another program', 'Otro programa'),
          is: B('A process apart from the service. It can run on the same machine or on another one.', 'Un proceso aparte del servicio. Puede correr en la misma máquina o en otra.'),
          what: B('It takes the events from the database to Kafka, at its own pace.', 'Lleva los eventos de la base a Kafka, a su ritmo.'),
          not: B('It does not take part in the transaction: that is why it can fail without losing anything.', 'No participa de la transacción: por eso puede fallar sin que se pierda nada.'), lessons: ['cdc-outbox'] },
      ],
      nodes: {
        client: { zone: 'app', x: 26, y: 66, w: 196, h: 56, icon: 'globe', label: B('Customer', 'Cliente'), sub: B('a browser', 'un navegador'), short: B('Customer', 'Cliente'),
          is: B('A browser, or an application on a phone.', 'Un navegador, o una aplicación en un teléfono.'),
          what: B('It orders: order-42, for 120.', 'Hace el pedido: order-42, por 120.'),
          not: B('It only knows that the order was taken, not whether the kitchen found out.', 'Solo sabe que le tomaron el pedido, no si la cocina se enteró.'), lessons: ['spring-java'] },
        service: { zone: 'app', x: 26, y: 176, w: 196, h: 136, icon: 'app', label: B('Order service', 'Servicio de pedidos'), sub: B('a program · your code', 'un programa · tu código'), short: B('Service', 'Servicio'),
          table: { rows: one },
          is: B('A program of yours, such as a Spring Boot application, with its own process.', 'Un programa tuyo, por ejemplo una aplicación Spring Boot, con su propio proceso.'),
          what: B('It takes the order and writes it down. With the pattern, it writes two rows in one transaction and does not talk to Kafka.', 'Toma el pedido y lo anota. Con el patrón, escribe dos filas en una transacción y no habla con Kafka.'),
          not: B('It does not wait for Kafka: it can take orders even while Kafka is down.', 'No espera a Kafka: puede tomar pedidos aunque Kafka esté caído.'), lessons: ['cdc-outbox'] },
        orders: { zone: 'tx', x: 36, y: 424, w: 226, h: 170, icon: 'database', label: B('Table orders', 'Tabla orders'), sub: B('a table · the orders', 'una tabla · los pedidos'), short: B('orders', 'orders'),
          table: { mono: true, head: [B('id', 'id'), B('amount', 'amount')], rows: ordersRows(true) }, holds: ['P'],
          is: B('A table of the database of the service.', 'Una tabla de la base de datos del servicio.'),
          what: B('The orders, as the service needs them.', 'Los pedidos, como los necesita el servicio.'),
          not: B('It does not say who has already found out about each order.', 'No dice quién ya se enteró de cada pedido.'), lessons: ['cdc-outbox'] },
        outbox: { zone: 'tx', x: 282, y: 424, w: 266, h: 170, icon: 'list', label: B('Table outbox', 'Tabla outbox'), sub: B('a table · events to be sent', 'una tabla · eventos por mandar'), short: B('outbox', 'outbox'),
          table: { mono: true, head: [B('event', 'evento'), B('order', 'pedido'), B('sent', 'enviado')], rows: outboxRows('true') }, holds: ['E'],
          is: B('Another table of the same database.', 'Otra tabla de la misma base de datos.'),
          what: B('A tray of outgoing mail. Each row is an event, with an ID of its own and a mark that says whether it was already sent.', 'Una bandeja de salida. Cada fila es un evento, con un ID propio y una marca que dice si ya se mandó.'),
          not: B('It is not a history: the rows that were sent can be deleted.', 'No es un historial: las filas enviadas se pueden borrar.'), lessons: ['cdc-outbox'] },
        relay: { zone: 'relayz', x: 626, y: 440, w: 152, h: 112, icon: 'swap', label: B('Relay', 'Relay'), sub: B('a program · reads, publishes, marks', 'un programa · lee, publica, marca'), short: B('Relay', 'Relay'),
          is: B('A program with its own process. In the lab, a small Java client.', 'Un programa con su propio proceso. En el laboratorio, un cliente Java chico.'),
          what: B('It looks for the rows that were not sent, publishes each one and, when Kafka confirms, marks it.', 'Busca las filas que no se mandaron, publica cada una y, cuando Kafka confirma, la marca.'),
          not: B('It does not promise to publish only once: if it crashes before marking the row, it publishes it again.', 'No promete publicar una sola vez: si se cae antes de marcar la fila, la publica de nuevo.'),
          facts: [{ label: B('In production', 'En producción'), text: B('It is often a CDC connector of Kafka Connect, such as Debezium, which reads the log of the database instead of asking the table.', 'Muchas veces es un connector de CDC de Kafka Connect, como Debezium, que lee el log de la base en vez de consultar la tabla.') }],
          lessons: ['cdc-outbox', 'connect'] },
        topic: { zone: 'kafka', x: 500, y: 158, w: 278, h: 124, icon: 'log', label: B('Topic of orders', 'Tópico de pedidos'), sub: B('files on the brokers', 'archivos en los brokers'), short: B('Topic', 'Tópico'),
          lanes: [{ id: 'p0', name: 'P0', title: B('partition 0', 'partición 0'), cells: [{ text: 'E41' }, { text: 'E42' }], label: B('Partition 0', 'Partición 0'), what: B('The events of the orders, in the order in which they arrived. Each one carries its ID.', 'Los eventos de los pedidos, en el orden en que llegaron. Cada uno lleva su ID.') }],
          is: B('A Kafka topic: files on the disks of the brokers.', 'Un tópico de Kafka: archivos en el disco de los brokers.'),
          what: B('What the rest of the system finds out about.', 'De lo que se entera el resto del sistema.'),
          not: B('It does not notice that two records are the same event: both stay.', 'No se da cuenta de que dos mensajes son el mismo evento: los dos quedan.'), lessons: ['event-log', 'cdc-outbox'] },
        kitchen: { zone: 'readers', x: 844, y: 66, w: 230, h: 140, icon: 'people', label: B('Kitchen', 'Cocina'), sub: B('a program · group kitchen', 'un programa · grupo kitchen'), short: B('Kitchen', 'Cocina'),
          table: { rows: kitchenRows('41, 42', 'E41, E42') },
          is: B('A program that reads the topic, with its own process.', 'Un programa que lee el tópico, con su propio proceso.'),
          what: B('It prints a ticket for each order, and writes down which events it has already applied.', 'Imprime un ticket por cada pedido, y anota qué eventos ya aplicó.'),
          not: B('It cannot cook an order that never reached the topic.', 'No puede cocinar un pedido que nunca llegó al tópico.'), lessons: ['consumer-groups', 'idempotence'] },
        billing: { zone: 'readers', x: 844, y: 236, w: 230, h: 64, icon: 'people', label: B('Billing', 'Caja'), sub: B('a program · group billing', 'un programa · grupo billing'), short: B('Billing', 'Caja'),
          is: B('Another program that reads the same topic.', 'Otro programa que lee el mismo tópico.'),
          what: B('It charges each order. The service did not have to know that it exists.', 'Cobra cada pedido. El servicio no tuvo que saber que existe.'),
          not: B('It takes nothing away from the kitchen: they are two groups.', 'No le saca nada a la cocina: son dos grupos.'), lessons: ['consumer-groups'] },
      },
      edges: [
        { from: 'client', to: 'service', kind: 'call' },
        { from: 'service', to: 'topic', kind: 'risk' },
        { from: 'service', to: 'orders', kind: 'call' },
        { from: 'service', to: 'outbox', kind: 'call', points: [[415, 290]] },
        { from: 'outbox', to: 'relay', kind: 'call' },
        { from: 'relay', to: 'topic', kind: 'call', shift: 46 },
        { from: 'topic', to: 'kitchen', kind: 'call' },
        { from: 'topic', to: 'billing', kind: 'call' },
      ],
      items: {
        P: { letter: 'P', color: 'c2', name: B('Order', 'Pedido'), what: B('order-42, for 120: what the customer asked for.', 'order-42, por 120: lo que pidió el cliente.'), from: B('The customer.', 'El cliente.'), to: B('The table orders.', 'La tabla orders.'), lessons: ['cdc-outbox'] },
        E: { letter: 'E', color: 'c5', name: B('Event', 'Evento'), what: B('E42: the fact that order-42 was placed, with an ID that never changes.', 'E42: el hecho de que se hizo el pedido order-42, con un ID que no cambia nunca.'), from: B('The service, which writes it with the order.', 'El servicio, que lo escribe junto con el pedido.'), to: B('The topic, and from there every group.', 'El tópico, y de ahí cada grupo.'), lessons: ['cdc-outbox', 'idempotence'] },
      },
      journeys: [
        { id: 'A', title: B('Without an outbox', 'Sin outbox'), summary: B('two writes, and a crash between them', 'dos escrituras, y una caída en el medio'), state: { ...start, service: { rows: two } },
          outcome: B('The order exists and nobody knows. Turning it around does not help: if the event goes first and saving fails, the kitchen cooks an order that does not exist.', 'El pedido existe y nadie lo sabe. Darlo vuelta no sirve: si primero sale el evento y falla el guardado, la cocina prepara un pedido que no existe.'),
          stops: [
            { node: 'client', tag: 'model', lesson: 'cdc-outbox', carries: ['P'], text: B('A customer orders: order-42, for 120.', 'Un cliente hace un pedido: order-42, por 120.') },
            { node: 'service', tag: 'model', lesson: 'cdc-outbox', carries: ['P'], text: B('The first idea is to do two things, one after the other: save the order in the database, and send the event to Kafka.', 'La primera idea es hacer dos cosas, una después de la otra: guardar el pedido en la base, y mandar el evento a Kafka.') },
            { node: 'orders', tag: 'model', lesson: 'cdc-outbox', carries: ['P'], stamp: { text: B('saved', 'guardado'), tone: 'ok' }, state: { orders: { rows: ordersRows(true) } }, text: B('The first one goes well: order-42 is saved.', 'La primera sale bien: order-42 queda guardado.') },
            { node: 'service', tag: 'model', lesson: 'cdc-outbox', stamp: { text: B('crash', 'se cayó'), tone: 'deny' }, state: { service: { down: true } }, text: B('And right here the program crashes, before the second one. No try/catch helps: there is nobody left to catch anything.', 'Y justo acá el programa se cae, antes de la segunda. No hay try/catch que sirva: no queda nadie para atajar nada.') },
            { node: 'topic', jump: 'cut', lane: 0, cell: false, tag: 'model', lesson: 'cdc-outbox', stamp: { text: B('nothing arrived', 'no llegó nada'), tone: 'deny' }, text: B('Nothing about order-42 reaches Kafka. There is no error either: Kafka does not know that something is missing.', 'A Kafka no llega nada de order-42. Tampoco hay un error: Kafka no sabe que falta algo.') },
            { node: 'kitchen', tag: 'model', lesson: 'cdc-outbox', text: B('The kitchen goes on as if nothing had happened. The customer is waiting for an order that nobody is preparing.', 'La cocina sigue como si nada. El cliente espera un pedido que nadie está preparando.') },
          ] },
        { id: 'B', title: B('With an outbox', 'Con outbox'), summary: B('one write, and another program that sends', 'una sola escritura, y otro programa que manda'), state: { ...start, service: { rows: one } },
          outcome: B('There is no longer a moment in which the order is saved and the event is lost. Whatever crashes, the row is there, waiting to be sent.', 'Ya no hay un momento en el que el pedido está guardado y el evento perdido. Se caiga lo que se caiga, la fila está ahí, esperando que la manden.'),
          stops: [
            { node: 'client', tag: 'model', lesson: 'cdc-outbox', carries: ['P'], text: B('The same order: order-42, for 120.', 'El mismo pedido: order-42, por 120.') },
            { node: 'service', tag: 'lab', lesson: 'cdc-outbox', lab: lab('outbox create'), carries: ['P', 'E'], text: B('Now the service writes only to its database: two rows, in a single transaction. It does not call Kafka.', 'Ahora el servicio escribe solo en su base: dos filas, en una sola transacción. No llama a Kafka.') },
            { node: 'orders', tag: 'lab', lesson: 'cdc-outbox', carries: ['P'], state: { orders: { rows: ordersRows(true) } }, text: B('One row is the order.', 'Una fila es el pedido.') },
            { node: 'outbox', via: ['service'], tag: 'lab', lesson: 'cdc-outbox', carries: ['E'], stamp: { text: B('both or none', 'las dos o ninguna'), tone: 'ok' }, state: { outbox: { rows: outboxRows('false') } }, text: B('The other is its event, E42, still not sent. As it is one transaction, the database saves both rows or neither.', 'La otra es su evento, E42, todavía sin mandar. Como es una sola transacción, la base guarda las dos filas o ninguna.') },
            { node: 'relay', tag: 'lab', lesson: 'cdc-outbox', lab: lab('outbox relay'), carries: ['E'], text: B('Later, another program looks for the rows that were not sent, and finds E42.', 'Más tarde, otro programa busca las filas que no se mandaron, y encuentra E42.') },
            { node: 'topic', lane: 0, tag: 'lab', lesson: 'cdc-outbox', carries: ['E'], stamp: { text: B('confirmed', 'confirmado'), tone: 'ok' }, state: { topic: { lanes: [['E41', 'E42']] } }, text: B('It publishes the event, and Kafka confirms that it has it.', 'Publica el evento, y Kafka le confirma que lo tiene.') },
            { node: 'outbox', via: ['relay'], tag: 'lab', lesson: 'cdc-outbox', carries: ['E'], state: { outbox: { rows: outboxRows('true') } }, text: B('Only then does it mark the row as sent. If it marked it before, a crash in between would lose the event again.', 'Recién ahí marca la fila como enviada. Si la marcara antes, una caída en el medio volvería a perder el evento.') },
            { node: 'kitchen', via: ['relay', 'topic'], tag: 'model', lesson: 'consumer-groups', carries: ['E'], stamp: { text: B('ticket', 'ticket'), tone: 'ok' }, state: { kitchen: { rows: kitchenRows('41, 42', 'E41, E42') } }, text: B('The kitchen reads the event and prints the ticket.', 'La cocina lee el evento e imprime el ticket.') },
            { node: 'billing', via: ['topic'], tag: 'model', lesson: 'consumer-groups', carries: ['E'], text: B('Billing reads it too. If tomorrow someone else has to find out, the service does not change.', 'La caja también lo lee. Si mañana se tiene que enterar alguien más, el servicio no cambia.') },
          ] },
        { id: 'C', title: B('And if the relay crashes?', '¿Y si se cae el relay?'), summary: B('nothing is lost, but something repeats', 'no se pierde nada, pero algo se repite'), state: { ...start, service: { rows: one }, orders: { rows: ordersRows(true) }, outbox: { rows: outboxRows('false') } },
          outcome: B('The outbox promises that the event gets there, not that it gets there once. That is why it always goes with a consumer that recognizes repeats.', 'El outbox promete que el evento llega, no que llega una sola vez. Por eso va siempre junto con un consumidor que reconoce los repetidos.'),
          stops: [
            { node: 'outbox', tag: 'lab', lesson: 'cdc-outbox', lab: lab('outbox create'), carries: ['E'], text: B('E42 is waiting to be sent.', 'E42 está esperando que lo manden.') },
            { node: 'relay', tag: 'lab', lesson: 'cdc-outbox', lab: lab('outbox crash'), carries: ['E'], text: B('The relay takes it.', 'El relay lo toma.') },
            { node: 'topic', lane: 0, tag: 'lab', lesson: 'cdc-outbox', carries: ['E'], stamp: { text: B('confirmed', 'confirmado'), tone: 'ok' }, state: { topic: { lanes: [['E41', 'E42']] } }, text: B('It publishes it, and Kafka confirms.', 'Lo publica, y Kafka confirma.') },
            { node: 'relay', tag: 'lab', lesson: 'cdc-outbox', stamp: { text: B('crash', 'se cayó'), tone: 'deny' }, state: { relay: { down: true } }, text: B('It crashes before marking the row. It did half of its work, and nobody wrote that down.', 'Se cae antes de marcar la fila. Hizo la mitad de su trabajo, y nadie lo anotó.') },
            { node: 'outbox', tag: 'lab', lesson: 'cdc-outbox', carries: ['E'], text: B('For the table, E42 was never sent: it still says false.', 'Para la tabla, E42 nunca se mandó: sigue diciendo false.') },
            { node: 'relay', tag: 'lab', lesson: 'cdc-outbox', lab: lab('outbox relay'), carries: ['E'], stamp: { text: B('it is back', 'volvió'), tone: 'info' }, state: { relay: { down: false } }, text: B('The relay starts again, finds E42 pending and does what it has to do: publish it.', 'El relay arranca de nuevo, encuentra E42 pendiente y hace lo que tiene que hacer: publicarlo.') },
            { node: 'topic', lane: 0, tag: 'lab', lesson: 'cdc-outbox', carries: ['E'], stamp: { text: B('2 copies', '2 copias'), tone: 'deny' }, state: { topic: { lanes: [['E41', 'E42', 'E42']] } }, text: B('Now the topic has the event twice. Kafka does not see a repeat: for it, they are two records.', 'Ahora el tópico tiene el evento dos veces. Kafka no ve un repetido: para él son dos mensajes.') },
            { node: 'kitchen', tag: 'model', lesson: 'idempotence', carries: ['E'], stamp: { text: B('ticket', 'ticket'), tone: 'ok' }, state: { kitchen: { rows: kitchenRows('41, 42', 'E41, E42') } }, text: B('The kitchen reads the first copy, prints the ticket and writes down that it has already applied E42.', 'La cocina lee la primera copia, imprime el ticket y anota que ya aplicó E42.') },
            { node: 'kitchen', tag: 'model', lesson: 'idempotence', carries: ['E'], stamp: { text: B('already applied', 'ya aplicado'), tone: 'info' }, text: B('The second copy has the same ID, so the kitchen lets it go by: a single ticket. Without that note there would be two.', 'La segunda copia tiene el mismo ID, así que la cocina la deja pasar: un solo ticket. Sin esa anotación habría dos.') },
          ] },
      ],
    };
  };

  /* What the other scenes share: a piece in one line, a stop in one line, and what each thing physically is. */
  const piece = (zone, [x, y, w, h], icon, label, sub, is, what, not, lessons, rest = {}) => ({ zone, x, y, w, h, icon, label, sub, is, what, not, lessons, ...rest });
  const area = (id, [x, y, w, h], label, is, what, not, lessons, rest = {}) => ({ id, x, y, w, h, label, is, what, not, lessons, ...rest });
  const at = (lesson) => (node, text, o = {}) => ({ node, tag: o.lab ? 'lab' : 'model', lesson, ...o, text });
  const ok = (en, es) => ({ text: B(en, es), tone: 'ok' });
  const bad = (en, es) => ({ text: B(en, es), tone: 'deny' });
  const note = (en, es) => ({ text: B(en, es), tone: 'info' });
  const lane = (k, cells, what, title) => ({ id: 'p' + k, name: 'P' + k, title, cells: cells.map((text) => ({ text })), label: B(`Partition ${k}`, `Partición ${k}`), what });
  const PROGRAM = B('A program with its own process, on a server.', 'Un programa con su propio proceso, en un servidor.');
  const TOPIC = B('A Kafka topic: files on the disks of the brokers.', 'Un tópico de Kafka: archivos en el disco de los brokers.');
  const BROKERS = B('The brokers, with their disks.', 'Los brokers, con sus discos.');
  const PROGRAMS = B('Programs that run apart from the brokers, each with its own process.', 'Programas que corren aparte de los brokers, cada uno con su propio proceso.');
  const TABLE = B('A table of a database.', 'Una tabla de una base de datos.');
  const files = B('files on the brokers', 'archivos en los brokers');
  const program = B('a program', 'un programa');
  const event = (what, lessons) => ({ letter: 'E', color: 'c5', name: B('Event', 'Evento'), what, from: B('Whoever knows the fact first.', 'Quien se entera primero del hecho.'), to: B('A topic, and from there every group that reads it.', 'Un tópico, y de ahí cada grupo que lo lee.'), lessons });
  const card = (problem, idea, use, avoid, cost, mistake, lessons) => ({
    lead: [[B('The problem', 'El problema'), problem], [B('The idea', 'La idea'), idea]],
    rows: [[B('Use it when', 'Cuándo conviene'), use], [B('Do not use it when', 'Cuándo no'), avoid], [B('What it costs', 'Qué cuesta'), cost], [B('The usual mistake', 'El error típico'), mistake]],
    lessons,
  });
  const see = (id, en, es) => ({ href: 'patterns.html', query: 'p=' + id, text: B(en, es) });
  const E = ['E'];

  /* One topic per entity: everything that happens to an order, in order. */
  const perEntity = () => {
    const kitchen = (state, ticket) => [['order-42', state], [B('ticket', 'ticket'), ticket]];
    const billing = (read, used) => [[B('read', 'leídos'), read], [B('of use', 'le sirven'), used]];
    const s = at('keys-order');
    const empty = { orders: { lanes: [['2 placed'], ['1 placed'], []] }, placed: { lanes: [['1 placed']] }, paid: { lanes: [[]] }, kitchen: { rows: kitchen(NONE, NONE) }, billing: { rows: billing('0', '0') } };
    const both = [['2 placed', '42 placed', '42 paid'], ['1 placed'], []];
    return {
      subtitle: B('One topic per entity: all that happens to an order, in order', 'Un tópico por entidad: todo lo que le pasa a un pedido, en orden'),
      intro: [B('All the events of an order go to one topic, with the order as key.', 'Todos los eventos de un pedido van a un tópico, con el pedido como clave.')],
      card: card(
        B('Several things happen to one order: it is placed, paid, delivered. If each one goes to a different topic, whoever reads them can receive them in another order.', 'A un pedido le pasan varias cosas: se hace, se paga, se entrega. Si cada una va a un tópico distinto, quien las lee las puede recibir en otro orden.'),
        B('All the events of the same thing go to one topic, with its ID as key. Same key, same partition: they are read in the order in which they were written.', 'Todos los eventos de una misma cosa van a un tópico, con su ID como clave. Misma clave, misma partición: se leen en el orden en que se escribieron.'),
        B('The order of what happens to one thing matters: an order, an account, a customer.', 'Importa el orden de lo que le pasa a una cosa: un pedido, una cuenta, un cliente.'),
        B('The events speak of things that have nothing to do with each other, belong to different teams, or one of the types has far more volume.', 'Los eventos hablan de cosas que no tienen relación, son de equipos distintos, o uno de los tipos tiene muchísimo más volumen.'),
        B('Each reader also receives the types it does not need, and has to look at the type of each event. The topic holds several schemas.', 'Cada lector recibe también los tipos que no le sirven, y tiene que mirar el tipo de cada evento. El tópico guarda varios schemas.'),
        B('A single topic, but with no key. The events of one order go to different partitions, and the order is lost all the same.', 'Un solo tópico, pero sin clave. Los eventos de un pedido van a particiones distintas, y el orden se pierde igual.'),
        ['keys-order', 'partitions', 'schemas']),
      legend: legend(B('what is done without the pattern: one topic for each type of event', 'lo que se hace sin el patrón: un tópico por cada tipo de evento')),
      scene: { w: 1100, h: 640 }, sceneLegend: { x: 770, y: 480, w: 318, h: 130 },
      zones: [
        area('writers', [12, 36, 224, 400], B('Who writes', 'Quien escribe'), PROGRAMS, B('The service that takes the orders. It publishes each thing that happens to them.', 'El servicio que toma los pedidos. Publica cada cosa que les pasa.'), B('It does not decide in which order they are read: the topics it chooses do.', 'No decide en qué orden se leen: lo deciden los tópicos que elige.'), ['producer']),
        area('kafka', [290, 36, 420, 592], B('Kafka', 'Kafka'), BROKERS, B('Above, the pattern: one topic with everything about the orders. Below, one topic for each type of event.', 'Arriba, el patrón: un tópico con todo lo de los pedidos. Abajo, un tópico por cada tipo de evento.'), B('It does not keep any order between two topics, nor between two partitions of the same one.', 'No guarda ningún orden entre dos tópicos, ni entre dos particiones del mismo.'), ['partitions'], { tone: 'outside' }),
        { id: 'apart', parent: 'kafka', x: 298, y: 330, w: 404, h: 288, tone: 'risk', label: B('Without the pattern: one topic per type', 'Sin el patrón: un tópico por tipo') },
        area('readers', [770, 36, 318, 400], B('Who reads', 'Quienes leen'), PROGRAMS, B('Two groups. The kitchen needs to follow each order; billing only cares about payments.', 'Dos grupos. La cocina necesita seguir cada pedido; a la caja solo le importan los pagos.'), B('They cannot put in order what Kafka gave them out of order, unless they wait and compare.', 'No pueden ordenar lo que Kafka les dio desordenado, salvo que esperen y comparen.'), ['consumer-groups']),
      ],
      nodes: {
        service: piece('writers', [26, 130, 196, 280], 'app', B('Order service', 'Servicio de pedidos'), program, PROGRAM, B('It publishes what happens to each order: placed, paid.', 'Publica lo que le pasa a cada pedido: hecho, pagado.'), B('It does not send the events to each reader: it writes them once.', 'No le manda los eventos a cada lector: los escribe una vez.'), ['producer'], { short: B('Service', 'Servicio') }),
        orders: piece('kafka', [304, 66, 392, 230], 'log', B('Topic orders', 'Tópico orders'), B('files on the brokers · key: the order', 'archivos en los brokers · clave: el pedido'), TOPIC, B('Everything that happens to the orders. The number is the order, and the word is what happened.', 'Todo lo que les pasa a los pedidos. El número es el pedido, y la palabra es lo que pasó.'), B('It keeps no order between two different orders, and nobody needs it.', 'No guarda orden entre dos pedidos distintos, y nadie lo necesita.'), ['keys-order'], { short: B('orders', 'orders'), holds: E,
          lanes: [0, 1, 2].map((k) => lane(k, both[k], [B('The key order-42 always falls here, with three partitions.', 'La clave order-42 cae siempre acá, con tres particiones.'), B('The key order-1 falls here.', 'La clave order-1 cae acá.'), B('No key of this example falls here.', 'Ninguna clave de este ejemplo cae acá.')][k])) }),
        placed: piece('apart', [312, 358, 376, 112], 'topic', B('Topic order-placed', 'Tópico order-placed'), files, TOPIC, B('Only the orders that were placed.', 'Solo los pedidos que se hicieron.'), B('It does not know what is in the other topic.', 'No sabe qué hay en el otro tópico.'), ['partitions'], { short: B('order-placed', 'order-placed'), lanes: [lane(0, ['1 placed', '42 placed'], B('The orders placed, in order among themselves.', 'Los pedidos hechos, en orden entre ellos.'))] }),
        paid: piece('apart', [312, 494, 376, 112], 'topic', B('Topic order-paid', 'Tópico order-paid'), files, TOPIC, B('Only the payments.', 'Solo los pagos.'), B('It does not wait for the other topic to be read first.', 'No espera a que se lea primero el otro tópico.'), ['partitions'], { short: B('order-paid', 'order-paid'), lanes: [lane(0, ['42 paid'], B('The payments, in order among themselves.', 'Los pagos, en orden entre ellos.'))] }),
        kitchen: piece('readers', [784, 66, 290, 150], 'people', B('Kitchen', 'Cocina'), B('a program · group kitchen', 'un programa · grupo kitchen'), PROGRAM, B('It prints the ticket when an order was placed and paid.', 'Imprime el ticket cuando un pedido se hizo y se pagó.'), B('It does not know an order that has not reached it yet.', 'No conoce un pedido que todavía no le llegó.'), ['consumer-groups'], { table: { rows: kitchen(B('placed, paid', 'hecho, pagado'), B('printed', 'impreso')) } }),
        billing: piece('readers', [784, 270, 290, 140], 'people', B('Billing', 'Caja'), B('a program · group billing', 'un programa · grupo billing'), PROGRAM, B('It adds up the payments.', 'Suma los pagos.'), B('It cannot ask Kafka for only one type of event: it reads the topic and chooses.', 'No le puede pedir a Kafka un solo tipo de evento: lee el tópico y elige.'), ['consumer-groups'], { table: { rows: billing('2', '1') } }),
      },
      edges: [
        { from: 'service', to: 'orders', kind: 'call' },
        { from: 'service', to: 'placed', kind: 'risk' },
        { from: 'service', to: 'paid', kind: 'risk', points: [[124, 550]] },
        { from: 'orders', to: 'kitchen', kind: 'call' },
        { from: 'orders', to: 'billing', kind: 'call' },
        { from: 'placed', to: 'kitchen', kind: 'risk', points: [[736, 414], [736, 176]] },
        { from: 'paid', to: 'kitchen', kind: 'risk', points: [[752, 550], [752, 196]] },
      ],
      items: { E: event(B('Something that happened to an order.', 'Algo que le pasó a un pedido.'), ['record']) },
      journeys: [
        { id: 'A', title: B('With one topic per type', 'Con un tópico por tipo'), summary: B('the payment arrives before the order', 'el pago llega antes que el pedido'), state: empty,
          outcome: B('It does not fail every time: only when one topic is read faster than the other. That is the worst part, because in a test it always works.', 'No falla siempre: solo cuando un tópico se lee más rápido que el otro. Es lo peor, porque en una prueba siempre anda.'),
          stops: [
            s('service', B('Someone places order-42 and pays for it a second later. They are two events, and each type has its own topic.', 'Alguien hace el pedido order-42 y lo paga un segundo después. Son dos eventos, y cada tipo tiene su tópico.'), { carries: E }),
            s('placed', B('The first one goes to the topic of the orders placed.', 'El primero va al tópico de los pedidos hechos.'), { lane: 0, carries: E, state: { placed: { lanes: [['1 placed', '42 placed']] } } }),
            s('paid', B('The second one goes to the topic of the payments.', 'El segundo va al tópico de los pagos.'), { via: ['service'], lane: 0, carries: E, state: { paid: { lanes: [['42 paid']] } } }),
            s('kitchen', B('The kitchen reads the two topics, and Kafka promises no order between them. Today the payment arrived first: the payment of an order that the kitchen does not know.', 'La cocina lee los dos tópicos, y Kafka no promete ningún orden entre ellos. Hoy llegó primero el pago: el pago de un pedido que la cocina no conoce.'), { carries: E, stamp: bad('which order?', '¿qué pedido?'), state: { kitchen: { rows: kitchen(B('unknown', 'desconocido'), NONE) } } }),
            s('kitchen', B('The order arrives later. If the kitchen dropped the payment, the ticket is never printed. If it kept it, it had to program by itself what Kafka could give it.', 'El pedido llega después. Si la cocina descartó el pago, el ticket no sale nunca. Si lo guardó, tuvo que programar por su cuenta lo que Kafka le podía dar.'), { via: ['placed'], carries: E, stamp: bad('no ticket', 'sin ticket'), state: { kitchen: { rows: kitchen(B('placed, not paid', 'hecho, sin pagar'), NONE) } } }),
          ] },
        { id: 'B', title: B('With one topic per entity', 'Con un tópico por entidad'), summary: B('same key, same partition, in order', 'misma clave, misma partición, en orden'), state: empty,
          outcome: B('What happens to one order is always read in order. Between two different orders there is no order, and that is what lets them be shared out among partitions.', 'Lo que le pasa a un pedido siempre se lee en orden. Entre dos pedidos distintos no hay orden, y eso es lo que permite repartirlos en particiones.'),
          stops: [
            s('service', B('The same two events. Now both go to orders, and both carry the same key: order-42.', 'Los mismos dos eventos. Ahora los dos van a orders, y los dos llevan la misma clave: order-42.'), { carries: E }),
            s('orders', B('The key chooses the partition: order-42 falls in P0.', 'La clave elige la partición: order-42 cae en P0.'), { lane: 0, carries: E, lab: lab('seed 5'), state: { orders: { lanes: [['2 placed', '42 placed'], ['1 placed'], []] } } }),
            s('orders', B('The payment has the same key, so it falls in P0 too, after the order.', 'El pago tiene la misma clave, así que también cae en P0, después del pedido.'), { lane: 0, carries: E, stamp: ok('in order', 'en orden'), state: { orders: { lanes: both } } }),
            s('kitchen', B('The kitchen reads P0 from first to last. First it finds out about the order.', 'La cocina lee P0 del primero al último. Primero se entera del pedido.'), { carries: E, lab: lab('read 5'), state: { kitchen: { rows: kitchen(B('placed', 'hecho'), NONE) } } }),
            s('kitchen', B('And then about the payment. It can never be the other way round.', 'Y después del pago. Nunca puede ser al revés.'), { carries: E, stamp: ok('ticket', 'ticket'), state: { kitchen: { rows: kitchen(B('placed, paid', 'hecho, pagado'), B('printed', 'impreso')) } } }),
          ] },
        { id: 'C', title: B('And if a reader wants only one type?', '¿Y si un lector quiere un solo tipo?'), summary: B('it reads everything and chooses', 'lee todo y elige'), state: { ...empty, orders: { lanes: both } },
          link: see('per-type', 'When a type deserves a topic of its own', 'Cuándo un tipo merece su propio tópico'),
          outcome: B('Reading a few events too many is cheap. If a reader throws away almost everything it reads, that type deserves a topic of its own.', 'Leer algunos eventos de más es barato. Si un lector tira casi todo lo que lee, ese tipo merece su propio tópico.'),
          stops: [
            s('orders', B('Billing only cares about the payments, but in this topic there is everything.', 'A la caja solo le importan los pagos, pero en este tópico hay de todo.'), { lane: 0, cell: false }),
            s('billing', B('It reads that order-42 was placed. It looks at the type, sees that it is not a payment, and goes on.', 'Lee que order-42 se hizo. Mira el tipo, ve que no es un pago, y sigue.'), { carries: E, stamp: note('skipped', 'salteado'), state: { billing: { rows: billing('1', '0') } } }),
            s('billing', B('It reads that it was paid. This one is for billing.', 'Lee que se pagó. Este sí es para la caja.'), { carries: E, stamp: ok('added', 'sumado'), state: { billing: { rows: billing('2', '1') } } }),
          ] },
      ],
    };
  };

  /* One topic per type of event: for facts that have nothing to do with each other. */
  const perType = () => {
    const count = (read, used) => [[B('read', 'leídos'), read], [B('of use', 'le sirven'), used]];
    const s = at('partitions'), LOOK = B('look', 'mirada');
    const empty = { orders: { lanes: [[]] }, views: { lanes: [[]] }, all: { lanes: [[]] }, kitchen: { rows: count('0', '0') }, stats: { rows: count('0', '0') } };
    return {
      subtitle: B('One topic per type of event: facts that have nothing to do with each other', 'Un tópico por tipo de evento: hechos que no tienen relación'),
      intro: [B('Facts that are not related go to different topics.', 'Los hechos que no tienen relación van a tópicos distintos.')],
      card: card(
        B('The app of the café records two things: the orders, and each time someone looks at the menu. There are a hundred looks for each order, and they matter to different people.', 'La app del café registra dos cosas: los pedidos, y cada vez que alguien mira el menú. Hay cien miradas por cada pedido, y le importan a gente distinta.'),
        B('A topic for each type of event. Each one has its own readers, its own partitions, its own retention and its own permissions.', 'Un tópico para cada tipo de evento. Cada uno tiene sus lectores, sus particiones, su retention y sus permisos.'),
        B('The types have nothing to do with each other, their volumes are very different, or they are kept for different times.', 'Los tipos no tienen relación entre sí, sus volúmenes son muy distintos, o se guardan por tiempos distintos.'),
        B('The types speak of the same thing and their order matters. There, one topic per entity.', 'Los tipos hablan de lo mismo y su orden importa. Ahí, un tópico por entidad.'),
        B('More topics to name, configure and watch. No order between one and another.', 'Más tópicos para nombrar, configurar y vigilar. Ningún orden entre uno y otro.'),
        B('One topic for each reader, each with a copy of the same events. For that there are groups: they all read the same topic.', 'Un tópico para cada lector, cada uno con una copia de los mismos eventos. Para eso están los grupos: todos leen el mismo tópico.'),
        ['partitions', 'retention', 'security']),
      legend: legend(B('what is done without the pattern: everything in one topic', 'lo que se hace sin el patrón: todo en un tópico')),
      scene: { w: 1100, h: 560 }, sceneLegend: { x: 770, y: 400, w: 318, h: 130 },
      zones: [
        area('writers', [12, 36, 224, 300], B('Who writes', 'Quien escribe'), PROGRAMS, B('The app that the customers use.', 'La app que usan los clientes.'), B('It does not know who uses each thing it records.', 'No sabe quién usa cada cosa que registra.'), ['producer']),
        area('kafka', [290, 36, 420, 500], B('Kafka', 'Kafka'), BROKERS, B('Above, the pattern: a topic for each type. Below, everything together.', 'Arriba, el patrón: un tópico para cada tipo. Abajo, todo junto.'), B('It does not look inside the events: it cannot give a reader only the ones it needs.', 'No mira adentro de los eventos: no le puede dar a un lector solo los que necesita.'), ['partitions'], { tone: 'outside' }),
        { id: 'together', parent: 'kafka', x: 298, y: 376, w: 404, h: 148, tone: 'risk', label: B('Without the pattern: all together', 'Sin el patrón: todo junto') },
        area('readers', [770, 36, 318, 330], B('Who reads', 'Quienes leen'), PROGRAMS, B('Two teams that care about different things.', 'Dos equipos a los que les importan cosas distintas.'), B('Neither needs what the other one reads.', 'Ninguno necesita lo que lee el otro.'), ['consumer-groups']),
      ],
      nodes: {
        app: piece('writers', [26, 100, 196, 210], 'app', B('App of the café', 'App del café'), program, PROGRAM, B('It publishes an event for each order, and another each time someone looks at the menu.', 'Publica un evento por cada pedido, y otro cada vez que alguien mira el menú.'), B('It does not relate one thing to the other: they are separate facts.', 'No relaciona una cosa con la otra: son hechos aparte.'), ['producer'], { short: B('App', 'App') }),
        orders: piece('kafka', [304, 66, 392, 112], 'topic', B('Topic orders', 'Tópico orders'), B('kept for 30 days', 'se guarda 30 días'), TOPIC, B('Only orders. As they are few, keeping them for a month costs little.', 'Solo pedidos. Como son pocos, guardarlos un mes cuesta poco.'), B('It does not have the looks at the menu.', 'No tiene las miradas al menú.'), ['retention'], { short: B('orders', 'orders'), holds: E, lanes: [lane(0, ['order 42'], B('The orders.', 'Los pedidos.'))] }),
        views: piece('kafka', [304, 220, 392, 112], 'topic', B('Topic menu-views', 'Tópico menu-views'), B('kept for one day', 'se guarda un día'), TOPIC, B('Only looks at the menu. They are many, and in a day nobody needs them any more.', 'Solo miradas al menú. Son muchas, y en un día ya nadie las necesita.'), B('It does not have the orders.', 'No tiene los pedidos.'), ['retention'], { short: B('menu-views', 'menu-views'), lanes: [lane(0, [LOOK, LOOK, LOOK], B('The looks at the menu.', 'Las miradas al menú.'))] }),
        all: piece('together', [312, 402, 376, 112], 'topic', B('Topic cafe-events', 'Tópico cafe-events'), B('kept for 30 days, all of it', 'se guarda 30 días, todo'), TOPIC, B('Everything that happens in the app, mixed.', 'Todo lo que pasa en la app, mezclado.'), B('It cannot keep one type for a month and the other for a day: the retention is of the topic.', 'No puede guardar un tipo un mes y el otro un día: la retention es del tópico.'), ['retention'], { short: B('cafe-events', 'cafe-events'), lanes: [lane(0, [LOOK, LOOK, 'order 42', LOOK], B('Orders and looks, in the order in which they arrived.', 'Pedidos y miradas, en el orden en que llegaron.'))] }),
        kitchen: piece('readers', [784, 66, 290, 130], 'people', B('Kitchen', 'Cocina'), B('a program · group kitchen', 'un programa · grupo kitchen'), PROGRAM, B('It needs the orders, and only the orders.', 'Necesita los pedidos, y solo los pedidos.'), B('It does nothing with the looks at the menu.', 'No hace nada con las miradas al menú.'), ['consumer-groups'], { table: { rows: count('1', '1') } }),
        stats: piece('readers', [784, 222, 290, 130], 'people', B('Statistics', 'Estadísticas'), B('a program · group stats', 'un programa · grupo stats'), PROGRAM, B('It counts what people look at in the menu.', 'Cuenta qué mira la gente en el menú.'), B('It does not need to know what was ordered, and perhaps it should not be able to see it.', 'No necesita saber qué se pidió, y quizá no debería poder verlo.'), ['consumer-groups', 'security'], { table: { rows: count('100', '100') } }),
      },
      edges: [
        { from: 'app', to: 'orders', kind: 'call' },
        { from: 'app', to: 'views', kind: 'call' },
        { from: 'app', to: 'all', kind: 'risk', points: [[124, 458]] },
        { from: 'orders', to: 'kitchen', kind: 'call' },
        { from: 'views', to: 'stats', kind: 'call' },
        { from: 'all', to: 'kitchen', kind: 'risk', points: [[736, 450], [736, 184]] },
        { from: 'all', to: 'stats', kind: 'risk', points: [[752, 470], [752, 340]] },
      ],
      items: { E: event(B('An order, or a look at the menu.', 'Un pedido, o una mirada al menú.'), ['record']) },
      journeys: [
        { id: 'A', title: B('Everything in one topic', 'Todo en un tópico'), summary: B('the kitchen reads 101 events to use one', 'la cocina lee 101 eventos para usar uno'), state: empty,
          outcome: B('Nothing breaks. You pay for it every day: the kitchen reads what it does not need, and the looks take up disk for a month because the orders are kept for a month.', 'No se rompe nada. Se paga todos los días: la cocina lee lo que no necesita, y las miradas ocupan disco un mes porque los pedidos se guardan un mes.'),
          stops: [
            s('app', B('The app records two things that have nothing to do with each other: orders, and looks at the menu.', 'La app registra dos cosas que no tienen nada que ver: pedidos, y miradas al menú.'), { carries: E }),
            s('all', B('It sends everything to the same topic. For each order there are a hundred looks.', 'Manda todo al mismo tópico. Por cada pedido hay cien miradas.'), { lane: 0, cell: 2, carries: E, state: { all: { lanes: [[LOOK, LOOK, 'order 42', LOOK]] } } }),
            s('kitchen', B('The kitchen has to read them all to find its order. It receives 101 events over the network, and 100 go in the bin.', 'La cocina las tiene que leer todas para encontrar su pedido. Recibe 101 eventos por la red, y 100 van a la basura.'), { carries: E, stamp: bad('100 too many', '100 de más'), state: { kitchen: { rows: count('101', '1') } } }),
            s('all', B('And the topic has a single retention and the same permissions for everything. If orders are kept for a month, looks too; and whoever may read the looks may read the orders.', 'Y el tópico tiene una sola retention y los mismos permisos para todo. Si los pedidos se guardan un mes, las miradas también; y quien puede leer las miradas puede leer los pedidos.'), { lane: 0, cell: false, lesson: 'retention' }),
          ] },
        { id: 'B', title: B('One topic per type', 'Un tópico por tipo'), summary: B('each one reads only what it needs', 'cada uno lee solo lo que necesita'), state: empty,
          link: see('per-entity', 'And if two types speak of the same order?', '¿Y si dos tipos hablan del mismo pedido?'),
          outcome: B('Each topic is adjusted by itself: how long it is kept, how many partitions it has, who may read it. In exchange, there is no order between the two.', 'Cada tópico se ajusta por su cuenta: cuánto se guarda, cuántas particiones tiene, quién lo puede leer. A cambio, entre los dos no hay orden.'),
          stops: [
            s('app', B('The same facts, but now each type goes to its own topic.', 'Los mismos hechos, pero ahora cada tipo va a su tópico.'), { carries: E }),
            s('orders', B('The order goes to orders, which is kept for a month.', 'El pedido va a orders, que se guarda un mes.'), { lane: 0, carries: E, state: { orders: { lanes: [['order 42']] } } }),
            s('kitchen', B('The kitchen reads one event, and it is the one it needed.', 'La cocina lee un evento, y es el que necesitaba.'), { carries: E, stamp: ok('none too many', 'ninguno de más'), state: { kitchen: { rows: count('1', '1') } } }),
            s('views', B('The looks go to menu-views, which is kept for one day and can have more partitions.', 'Las miradas van a menu-views, que se guarda un día y puede tener más particiones.'), { via: ['orders', 'app'], lane: 0, carries: E, lesson: 'retention', state: { views: { lanes: [[LOOK, LOOK, LOOK]] } } }),
            s('stats', B('Statistics reads the hundred looks, and has no way of seeing the orders.', 'Estadísticas lee las cien miradas, y no tiene forma de ver los pedidos.'), { carries: E, lesson: 'security', state: { stats: { rows: count('100', '100') } } }),
          ] },
      ],
    };
  };

  /* A topic as a table: compaction, for what matters only as it is now. */
  const tableTopic = () => {
    const c3 = B('coffee 3', 'café 3'), c4 = B('coffee 4', 'café 4'), t2 = B('tea 2', 'té 2'), tx = B('tea null', 'té null');
    const prices = (c, t) => [[B('coffee', 'café'), c], [B('tea', 'té'), t]];
    const s = at('compaction');
    const empty = { normal: { lanes: [[]] }, compacted: { lanes: [[]] }, menu: { rows: prices('3', '2') }, till: { rows: prices(NONE, NONE) } };
    const gone = B('not sold', 'no se vende');
    return {
      subtitle: B('A topic as a table: keep the last value of each key', 'Un tópico como tabla: guardar el último valor de cada clave'),
      intro: [B('A compacted topic keeps at least the last value of each key.', 'Un tópico compactado guarda al menos el último valor de cada clave.')],
      card: card(
        B('A new program starts and needs the prices as they are today. The one of the coffee changed three months ago, and a normal topic has already deleted it.', 'Arranca un programa nuevo y necesita los precios como están hoy. El del café cambió hace tres meses, y un tópico común ya lo borró.'),
        B('A topic with cleanup.policy=compact. Kafka deletes the old values of each key and keeps the last one. Whoever reads it from the beginning builds the whole table.', 'Un tópico con cleanup.policy=compact. Kafka borra los valores viejos de cada clave y se queda con el último. Quien lo lee desde el principio arma la tabla entera.'),
        B('What matters is how each thing is now: prices, customers, configuration.', 'Lo que importa es cómo está cada cosa ahora: precios, clientes, configuración.'),
        B('Each event matters by itself, like an order or a payment. Compaction would delete part of the history.', 'Cada evento importa por sí mismo, como un pedido o un pago. La compaction borraría parte de la historia.'),
        B('It does not clean at once: a reader can see an old value and then the new one. And whoever starts reads the topic whole.', 'No limpia en el momento: un lector puede ver un valor viejo y después el nuevo. Y quien arranca lee el tópico entero.'),
        B('Sending something without a key. A compacted topic refuses it: without a key, it does not know what it replaces.', 'Mandar algo sin clave. Un tópico compactado lo rechaza: sin clave, no sabe a qué reemplaza.'),
        ['compaction', 'retention', 'streams-state']),
      legend: legend(B('what is done without the pattern: a topic that deletes by age', 'lo que se hace sin el patrón: un tópico que borra por antigüedad')),
      scene: { w: 1100, h: 520 }, sceneLegend: { x: 770, y: 340, w: 318, h: 130 },
      zones: [
        area('writers', [12, 36, 244, 270], B('Who knows the prices', 'Quien sabe los precios'), PROGRAMS, B('The service of the menu. It publishes a price each time one changes.', 'El servicio del menú. Publica un precio cada vez que uno cambia.'), B('It does not answer anyone: whoever wants the prices reads them from the topic.', 'No le contesta a nadie: quien quiere los precios los lee del tópico.'), ['producer']),
        area('kafka', [310, 36, 400, 450], B('Kafka', 'Kafka'), BROKERS, B('Above, the pattern: a compacted topic. Below, a normal one, which deletes by age.', 'Arriba, el patrón: un tópico compactado. Abajo, uno común, que borra por antigüedad.'), B('It is not a database: it has no query for a single price. Whoever wants the table builds it by reading.', 'No es una base de datos: no hay una consulta por un solo precio. Quien quiere la tabla la arma leyendo.'), ['compaction'], { tone: 'outside' }),
        { id: 'aged', parent: 'kafka', x: 318, y: 300, w: 384, h: 176, tone: 'risk', label: B('Without the pattern: delete by age', 'Sin el patrón: borrar por antigüedad') },
        area('readers', [770, 36, 318, 270], B('Who needs them', 'Quien los necesita'), PROGRAMS, B('A till that has just been switched on.', 'Una caja que se acaba de prender.'), B('It has nothing of its own: it knows only what it reads.', 'No tiene nada propio: solo sabe lo que lee.'), ['consumer-groups']),
      ],
      nodes: {
        menu: piece('writers', [26, 80, 216, 200], 'app', B('Service of the menu', 'Servicio del menú'), program, PROGRAM, B('It publishes each price with the product as key.', 'Publica cada precio con el producto como clave.'), B('It does not send the whole list each time: only what changed.', 'No manda la lista entera cada vez: solo lo que cambió.'), ['producer'], { short: B('Menu', 'Menú'), table: { rows: prices('4', '2') } }),
        compacted: piece('kafka', [324, 100, 372, 124], 'layers', B('Topic prices', 'Tópico prices'), B('compacted · key: the product', 'compactado · clave: el producto'), TOPIC, B('At least the last price of each product, however old it is.', 'Al menos el último precio de cada producto, por viejo que sea.'), B('It does not keep the history of prices.', 'No guarda la historia de los precios.'), ['compaction'], { short: B('prices', 'prices'), holds: E, lanes: [lane(0, [t2, c4], B('The key is the product and the value is its price.', 'La clave es el producto y el valor es su precio.'))] }),
        normal: piece('aged', [332, 334, 356, 124], 'topic', B('Normal topic', 'Tópico común'), B('deletes what is over 7 days old', 'borra lo de más de 7 días'), TOPIC, B('The same prices, with the default retention: a week.', 'Los mismos precios, con la retention por defecto: una semana.'), B('It does not look at whether what it deletes was the last value of something.', 'No mira si lo que borra era el último valor de algo.'), ['retention'], { short: B('Normal topic', 'Tópico común'), lanes: [lane(0, [c3, t2], B('The prices, until their week is over.', 'Los precios, hasta que se cumple su semana.'))] }),
        till: piece('readers', [784, 80, 290, 200], 'people', B('New till', 'Caja nueva'), B('a program · group till', 'un programa · grupo till'), PROGRAM, B('It reads the topic from the beginning and keeps the last price that it sees of each product.', 'Lee el tópico desde el principio y se queda con el último precio que ve de cada producto.'), B('It does not ask the service of the menu: that one can be switched off.', 'No le pregunta al servicio del menú: ese puede estar apagado.'), ['consumer-loop'], { table: { rows: prices('4', '2') } }),
      },
      edges: [
        { from: 'menu', to: 'compacted', kind: 'call' },
        { from: 'menu', to: 'normal', kind: 'risk', points: [[134, 396]] },
        { from: 'compacted', to: 'till', kind: 'call' },
        { from: 'normal', to: 'till', kind: 'risk', points: [[740, 396], [740, 262]] },
      ],
      items: { E: event(B('A price: the product is the key, and the price is the value.', 'Un precio: el producto es la clave, y el precio es el valor.'), ['record']) },
      journeys: [
        { id: 'A', title: B('With a normal topic', 'Con un tópico común'), summary: B('the price was deleted for being old', 'el precio se borró por viejo'), state: empty,
          outcome: B('Keeping everything for ever would work, but the till would read years of prices to know the ones of today.', 'Guardar todo para siempre serviría, pero la caja leería años de precios para saber los de hoy.'),
          stops: [
            s('menu', B('In September the service of the menu published two prices: coffee 3, tea 2. They have not changed since.', 'En setiembre el servicio del menú publicó dos precios: café 3, té 2. No cambiaron más.'), { carries: E }),
            s('normal', B('They went to a normal topic, which keeps what it has for seven days.', 'Fueron a un tópico común, que guarda lo que tiene durante siete días.'), { lane: 0, carries: E, lesson: 'retention', state: { normal: { lanes: [[c3, t2]] } } }),
            s('normal', B('The weeks go by and Kafka deletes them for being old, although they are still the prices of today.', 'Pasan las semanas y Kafka los borra por viejos, aunque siguen siendo los precios de hoy.'), { lane: 0, cell: false, lesson: 'retention', stamp: bad('deleted', 'borrados'), state: { normal: { lanes: [[]] } } }),
            s('till', B('In December a new till is switched on. It reads the topic from the beginning and finds nothing: it does not know what a coffee costs.', 'En diciembre se prende una caja nueva. Lee el tópico desde el principio y no encuentra nada: no sabe cuánto sale un café.'), { stamp: bad('no prices', 'sin precios'), state: { till: { rows: prices('?', '?') } } }),
          ] },
        { id: 'B', title: B('With a compacted topic', 'Con un tópico compactado'), summary: B('the last value of each key stays', 'queda el último valor de cada clave'), state: empty,
          outcome: B('The topic grows with the number of products, not with the number of changes. A new reader builds the table by itself, at any time.', 'El tópico crece con la cantidad de productos, no con la cantidad de cambios. Un lector nuevo arma la tabla solo, en cualquier momento.'),
          stops: [
            s('menu', B('The same prices, each one with its key: the name of the product.', 'Los mismos precios, cada uno con su clave: el nombre del producto.'), { carries: E }),
            s('compacted', B('Now they go to a compacted topic.', 'Ahora van a un tópico compactado.'), { lane: 0, carries: E, lab: lab('compact-seed 16'), state: { compacted: { lanes: [[c3, t2]] } } }),
            s('compacted', B('The coffee goes up to 4. It is one more record, with the same key: nothing is corrected in place.', 'El café sube a 4. Es un mensaje más, con la misma clave: no se corrige nada en su lugar.'), { via: ['menu'], lane: 0, carries: E, state: { menu: { rows: prices('4', '2') }, compacted: { lanes: [[c3, t2, c4]] } } }),
            s('compacted', B('Later, Kafka cleans: of the coffee it deletes the 3, because there is a newer value. The tea stays, although it is older.', 'Más tarde, Kafka limpia: del café borra el 3, porque hay un valor más nuevo. El té queda, aunque es más viejo.'), { lane: 0, cell: false, stamp: ok('compacted', 'compactado'), state: { compacted: { lanes: [[t2, c4]] } } }),
            s('till', B('In December the new till reads the topic from the beginning. With two records it knows all the prices.', 'En diciembre la caja nueva lee el tópico desde el principio. Con dos mensajes sabe todos los precios.'), { carries: E, lab: lab('table 16'), stamp: ok('up to date', 'al día'), state: { till: { rows: prices('4', '2') } } }),
          ] },
        { id: 'C', title: B('And to delete something?', '¿Y para borrar algo?'), summary: B('a record with no value: a tombstone', 'un mensaje sin valor: un tombstone'), state: { ...empty, menu: { rows: prices('4', '2') }, compacted: { lanes: [[t2, c4]] }, till: { rows: prices('4', '2') } },
          outcome: B('If you do not send a tombstone, the key stays for ever: for the readers, tea would still be on sale. The text "null" is no use: the value has to be null.', 'Si no mandás un tombstone, la clave queda para siempre: para los lectores, el té seguiría a la venta. El texto "null" no sirve: el valor tiene que ser null.'),
          stops: [
            s('menu', B('Tea is no longer sold. Not sending anything does not say that: the last value would still be 2.', 'El té no se vende más. No mandar nada no lo dice: el último valor seguiría siendo 2.'), { state: { menu: { rows: prices('4', gone) } } }),
            s('compacted', B('The service sends the key tea with a null value. It is called a tombstone.', 'El servicio manda la clave té con el valor null. Se llama tombstone.'), { lane: 0, carries: E, stamp: note('tombstone', 'tombstone'), state: { compacted: { lanes: [[t2, c4, tx]] } } }),
            s('till', B('Whoever is reading sees it and removes the row.', 'Quien está leyendo lo ve y saca la fila.'), { carries: E, state: { till: { rows: prices('4', gone) } } }),
            s('compacted', B('Later, the cleaning deletes the old price, and after a while the tombstone too. By default it leaves it for a day, so that everyone finds out.', 'Después, la limpieza borra el precio viejo, y al tiempo también el tombstone. Por defecto lo deja un día, para que todos se enteren.'), { lane: 0, cell: false, state: { compacted: { lanes: [[c4]] } } }),
          ] },
      ],
    };
  };

  /* A group shares the work: more hands for the same job. */
  const shareWork = () => {
    const member = (reads, behind) => [[B('reads', 'lee'), reads], [B('behind', 'atrasado'), behind]];
    const nothing = B('nothing', 'nada');
    const s = at('consumer-groups');
    const full = [['order-2', 'order-3', 'order-42'], ['order-1', 'order-7'], ['order-4', 'order-5']];
    const off = { rows: member(NONE, NONE), down: true };
    const alone = { topic: { lanes: full }, m1: { rows: member('P0, P1, P2', '0') }, m2: off, m3: off, m4: off };
    const three = { topic: { lanes: full }, m1: { rows: member('P0', '0') }, m2: { rows: member('P1', '0') }, m3: { rows: member('P2', '0') } };
    const cook = (k, y) => piece('group', [734, y, 340, 104], 'people', B(`Kitchen, copy ${k}`, `Cocina, copia ${k}`), B('a process · group.id kitchen', 'un proceso · group.id kitchen'), PROGRAM, B('The same program as the others, started once more. Kafka gives it some of the partitions.', 'El mismo programa que los otros, levantado una vez más. Kafka le da algunas de las particiones.'), B('It does not choose which partitions it reads, and it does not see the ones of its companions.', 'No elige qué particiones lee, y no ve las de sus compañeras.'), ['consumer-groups', 'rebalances'], { short: B(`Copy ${k}`, `Copia ${k}`), table: { rows: member(k < 4 ? 'P' + (k - 1) : nothing, '0') } });
    return {
      subtitle: B('A group shares the work: more hands for the same job', 'Un grupo se reparte el trabajo: más manos para la misma tarea'),
      intro: [B('Several copies of one program, with the same group.id, share the partitions.', 'Varias copias de un programa, con el mismo group.id, se reparten las particiones.')],
      card: card(
        B('Orders arrive faster than one program can prepare them. The backlog grows, and never goes down.', 'Los pedidos llegan más rápido de lo que un programa los puede preparar. El atraso crece, y no baja nunca.'),
        B('Start several copies of the same program with the same group.id. Kafka shares the partitions among them, and each order goes to only one.', 'Levantar varias copias del mismo programa con el mismo group.id. Kafka les reparte las particiones, y cada pedido va a una sola.'),
        B('One reader is not enough, or you want another one to go on if it crashes.', 'Un lector no alcanza, o querés que siga otro si se cae.'),
        B('Each program has to see all the events. Those are different groups, not copies of the same one.', 'Cada programa tiene que ver todos los eventos. Esos son grupos distintos, no copias del mismo.'),
        B('There can be no more copies at work than partitions. When a copy comes or goes the group reorganizes itself, and some records can be read twice.', 'No puede haber más copias trabajando que particiones. Cuando una copia entra o sale el grupo se reorganiza, y algunos mensajes se pueden leer dos veces.'),
        B('Giving each copy its own group.id. Then nobody shares anything: each one does all the work, and each order is cooked three times.', 'Darle a cada copia su propio group.id. Entonces nadie se reparte nada: cada una hace todo el trabajo, y cada pedido se cocina tres veces.'),
        ['consumer-groups', 'rebalances', 'partitions']),
      legend: { ...legend(B('not used here', 'no se usa acá')), edges: { call: B('a write or a read, in the direction of the arrow', 'una escritura o una lectura, en el sentido de la flecha'), read: B('reads only if another copy stops', 'lee solo si otra copia deja de andar') }, short: { title: B('Reading the drawing', 'Cómo leer el dibujo'), call: B('writes, reads', 'escribe, lee'), read: B('only if another one stops', 'solo si otra deja de andar') } },
      scene: { w: 1100, h: 606 }, sceneLegend: { x: 12, y: 440, w: 224, h: 130 },
      zones: [
        area('writers', [12, 36, 224, 370], B('Who writes', 'Quien escribe'), PROGRAMS, B('The service that takes the orders.', 'El servicio que toma los pedidos.'), B('It does not know how many copies of the kitchen there are.', 'No sabe cuántas copias de la cocina hay.'), ['producer']),
        area('kafka', [290, 36, 360, 450], B('Kafka', 'Kafka'), BROKERS, B('The topic and its three partitions, which are what is shared out.', 'El tópico y sus tres particiones, que son lo que se reparte.'), B('It does not share out records one by one: it shares out whole partitions.', 'No reparte mensajes de a uno: reparte particiones enteras.'), ['partitions'], { tone: 'outside' }),
        area('group', [720, 36, 368, 558], B('One group: kitchen', 'Un solo grupo: kitchen'), B('Several processes, on the same machine or on several.', 'Varios procesos, en la misma máquina o en varias.'), B('Copies of the same program. As they share the group.id, for Kafka they are a single reader.', 'Copias del mismo programa. Como comparten el group.id, para Kafka son un solo lector.'), B('It is not a server: nobody is in charge inside. The one that keeps track of the group is a broker.', 'No es un servidor: adentro no manda nadie. El que lleva la cuenta del grupo es un broker.'), ['consumer-groups']),
      ],
      nodes: {
        service: piece('writers', [26, 211, 196, 110], 'app', B('Order service', 'Servicio de pedidos'), program, PROGRAM, B('It publishes the orders, with the order as key.', 'Publica los pedidos, con el pedido como clave.'), B('It does not wait for the kitchen.', 'No espera a la cocina.'), ['producer'], { short: B('Service', 'Servicio') }),
        topic: piece('kafka', [304, 66, 332, 400], 'log', B('Topic orders', 'Tópico orders'), B('files on the brokers · 3 partitions', 'archivos en los brokers · 3 particiones'), TOPIC, B('The orders, shared out by their key among three partitions.', 'Los pedidos, repartidos por su clave en tres particiones.'), B('It does not give a partition to two copies of the same group at a time.', 'No le da una partición a dos copias del mismo grupo a la vez.'), ['partitions'], { short: B('orders', 'orders'), holds: E, lanes: full.map((c, k) => lane(k, c, B('A single copy of the group reads it at a time, and that is why its order is kept.', 'La lee una sola copia del grupo a la vez, y por eso se conserva su orden.'))) }),
        m1: cook(1, 124), m2: cook(2, 236), m3: cook(3, 348), m4: cook(4, 476),
      },
      edges: [
        { from: 'service', to: 'topic', kind: 'call' },
        { from: 'topic', to: 'm1', kind: 'call' },
        { from: 'topic', to: 'm2', kind: 'call' },
        { from: 'topic', to: 'm3', kind: 'call' },
        { from: 'topic', to: 'm4', kind: 'read', points: [[685, 456], [685, 528]] },
      ],
      items: { E: event(B('An order.', 'Un pedido.'), ['record']) },
      journeys: [
        { id: 'A', title: B('With only one', 'Con uno solo'), summary: B('it works, and it cannot keep up', 'anda, y no da abasto'), state: alone,
          outcome: B('Nothing is lost: Kafka keeps the orders. But the customer waits longer and longer, and if the backlog goes past the retention, orders are deleted without anyone having read them.', 'No se pierde nada: Kafka guarda los pedidos. Pero el cliente espera cada vez más, y si el atraso pasa la retention, se borran pedidos que nadie leyó.'),
          stops: [
            s('service', B('It is noon: 30 orders a minute come in.', 'Es mediodía: entran 30 pedidos por minuto.'), { carries: E }),
            s('topic', B('They are shared out among the three partitions, by their key.', 'Se reparten en las tres particiones, por su clave.'), { lane: 0, carries: E }),
            s('m1', B('There is only one copy of the kitchen, so it reads all three. It prepares 10 a minute.', 'Hay una sola copia de la cocina, así que lee las tres. Prepara 10 por minuto.'), { carries: E, state: { m1: { rows: member('P0, P1, P2', '20') } } }),
            s('m1', B('An hour later it is 1,200 orders behind. It did not crash and there is no error: it is just slow. That distance is the lag.', 'Una hora después está 1.200 pedidos atrasada. No se cayó y no hay un error: es que no da más. Esa distancia es el lag.'), { lesson: 'operations', stamp: bad('it cannot keep up', 'no da abasto'), state: { m1: { rows: member('P0, P1, P2', '1200') } } }),
          ] },
        { id: 'B', title: B('With three', 'Con tres'), summary: B('one partition for each copy', 'una partición para cada copia'), state: { ...alone, m1: { rows: member('P0, P1, P2', '1200') } },
          outcome: B('Nobody had to say who reads what: it is enough that the three have the same group.id. And the orders of one key are still read in order, because each partition has a single reader in the group.', 'Nadie tuvo que decir quién lee qué: alcanza con que las tres tengan el mismo group.id. Y los pedidos de una clave se siguen leyendo en orden, porque cada partición tiene un solo lector en el grupo.'),
          stops: [
            s('m1', B('The same kitchen, 1,200 orders behind.', 'La misma cocina, 1.200 pedidos atrasada.'), { lab: lab('watch 8 kitchen') }),
            s('m2', B('You start a second copy, with the same group.id. The group shares out again: this one takes P1.', 'Levantás una segunda copia, con el mismo group.id. El grupo vuelve a repartir: a esta le toca P1.'), { via: ['topic'], lab: lab('watch 8 kitchen'), stamp: ok('joins', 'se suma'), state: { m1: { rows: member('P0, P2', '900') }, m2: { rows: member('P1', '300'), down: false } } }),
            s('m3', B('And a third one, which takes P2. Now each copy has one.', 'Y una tercera, a la que le toca P2. Ahora cada copia tiene una.'), { via: ['topic'], stamp: ok('joins', 'se suma'), state: { m1: { rows: member('P0', '600') }, m2: { rows: member('P1', '300') }, m3: { rows: member('P2', '300'), down: false } } }),
            s('topic', B('Together they prepare 30 a minute, as many as come in. The backlog no longer grows; for it to go down, each one has to be a little faster than that.', 'Entre las tres preparan 30 por minuto, los mismos que entran. El atraso ya no crece; para que baje, cada una tiene que ir un poco más rápido que eso.'), { lane: 0, cell: false }),
          ] },
        { id: 'C', title: B('And with four? And if one crashes?', '¿Y con cuatro? ¿Y si se cae una?'), summary: B('the ceiling is the number of partitions', 'el techo es la cantidad de particiones'), state: { ...three, m4: off },
          outcome: B('The fourth is not faster: it is a spare. For four to work at once the topic needs four partitions, and adding them later changes where each key falls.', 'La cuarta no hace que vaya más rápido: es un repuesto. Para que trabajen cuatro a la vez el tópico necesita cuatro particiones, y sumarlas después cambia dónde cae cada clave.'),
          stops: [
            s('m4', B('A fourth copy starts. There are three partitions and all three have someone, so it is left waiting.', 'Arranca una cuarta copia. Hay tres particiones y las tres tienen a alguien, así que queda esperando.'), { stamp: note('waiting', 'espera'), state: { m4: { rows: member(nothing, '0'), down: false } } }),
            s('m2', B('Copy 2 crashes, and nobody is reading P1.', 'La copia 2 se cae, y nadie está leyendo P1.'), { jump: 'cut', lesson: 'rebalances', stamp: bad('crash', 'se cayó'), state: { m2: { rows: member('P1', '30'), down: true } } }),
            s('topic', B('The group finds out because its heartbeats stop arriving, and shares out again. Meanwhile, the orders of P1 wait in the topic.', 'El grupo se entera porque dejan de llegar sus heartbeats, y vuelve a repartir. Mientras tanto, los pedidos de P1 esperan en el tópico.'), { lane: 1, cell: false, jump: 'cut', lesson: 'rebalances', stamp: note('rebalance', 'rebalance') }),
            s('m4', B('P1 goes to copy 4, which goes on from the last committed offset. What copy 2 had read and not committed is read again.', 'P1 pasa a la copia 4, que sigue desde el último committed offset. Lo que la copia 2 había leído sin confirmar se vuelve a leer.'), { carries: E, lesson: 'rebalances', stamp: ok('takes over', 'la reemplaza'), state: { m4: { rows: member('P1', '30') }, m2: { rows: member(NONE, NONE) } } }),
          ] },
      ],
    };
  };

  /* Every group reads everything: publish once, whoever reads. */
  const fanOut = () => {
    const steps = (a, b) => [['1', a], ['2', b]];
    const calls = steps(B('calls the kitchen', 'llama a la cocina'), B('calls billing', 'llama a la caja'));
    const once = steps(B('publishes the order', 'publica el pedido'), B('that is all', 'y nada más'));
    const has = (x) => [[B('orders', 'pedidos'), x]];
    const s = at('consumer-groups');
    const before = { topic: { lanes: [['order-41']] }, kitchen: { rows: has('41') }, billing: { rows: has('41') }, points: { rows: has(NONE), down: true } };
    const reader = (y, label, name, what) => piece('readers', [844, y, 230, 100], 'people', label, B('a program · group ' + name, 'un programa · grupo ' + name), PROGRAM, what, B('It takes nothing away from the others: each group keeps its own place.', 'No les saca nada a los demás: cada grupo lleva su propio lugar.'), ['consumer-groups'], { table: { rows: has('41, 42') } });
    return {
      subtitle: B('Every group reads everything: publish once, whoever reads', 'Cada grupo lee todo: publicar una vez, lea quien lea'),
      intro: [B('Each program that has to find out reads the same topic with a group of its own.', 'Cada programa que se tiene que enterar lee el mismo tópico con un grupo propio.')],
      card: card(
        B('Several programs have to find out about an order. If the service calls them one by one, it has to know them all, and any one that fails stops it.', 'Varios programas se tienen que enterar de un pedido. Si el servicio los llama uno por uno, los tiene que conocer a todos, y cualquiera que falle lo frena.'),
        B('The service publishes the order once. Each program reads the topic with its own group.id, at its own pace, and all receive everything.', 'El servicio publica el pedido una vez. Cada programa lee el tópico con su propio group.id, a su ritmo, y todos reciben todo.'),
        B('A fact interests several, or you do not know today who will need it tomorrow.', 'Un hecho les interesa a varios, o hoy no sabés quién lo va a necesitar mañana.'),
        B('Whoever asks needs the answer right now, such as the price of a product. There, a direct call is simpler.', 'Quien pregunta necesita la respuesta ya mismo, como el precio de un producto. Ahí, una llamada directa es más simple.'),
        B('The service no longer knows whether the others did their part: the answer, if there is one, arrives later as another event. And the format of the event becomes a contract with people you may not know.', 'El servicio ya no sabe si los demás hicieron su parte: la respuesta, si hay, llega después como otro evento. Y el formato del evento pasa a ser un contrato con gente que quizá no conocés.'),
        B('The kitchen and billing with the same group.id. They share out the orders: some are cooked and not charged, and others are charged and not cooked.', 'La cocina y la caja con el mismo group.id. Se reparten los pedidos: unos se cocinan y no se cobran, y otros se cobran y no se cocinan.'),
        ['consumer-groups', 'offsets', 'schemas']),
      legend: legend(B('what is done without the pattern: the service calls each one', 'lo que se hace sin el patrón: el servicio llama a cada uno')),
      scene: { w: 1100, h: 530 }, sceneLegend: { x: 400, y: 368, w: 300, h: 98 },
      zones: [
        area('writers', [12, 146, 224, 204], B('Who takes the order', 'Quien toma el pedido'), PROGRAMS, B('The service where the order is born.', 'El servicio donde nace el pedido.'), B('With the pattern, it does not know who reads.', 'Con el patrón, no sabe quién lee.'), ['producer']),
        area('kafka', [400, 206, 300, 150], B('Kafka', 'Kafka'), BROKERS, B('It keeps the order for everyone who wants to read it, now or later.', 'Guarda el pedido para todos los que lo quieran leer, ahora o después.'), B('It does not tell anyone: each group asks.', 'No le avisa a nadie: cada grupo pide.'), ['event-log'], { tone: 'outside' }),
        area('readers', [830, 36, 258, 474], B('Who has to find out', 'Quienes se tienen que enterar'), PROGRAMS, B('Three programs that do different things with the same order.', 'Tres programas que hacen cosas distintas con el mismo pedido.'), B('They do not know each other.', 'No se conocen entre ellos.'), ['consumer-groups']),
      ],
      nodes: {
        service: piece('writers', [26, 182, 196, 146], 'app', B('Order service', 'Servicio de pedidos'), program, PROGRAM, B('It takes the order and says that it was placed.', 'Toma el pedido y dice que se hizo.'), B('It does not decide what the others do with it.', 'No decide qué hacen los demás con él.'), ['producer'], { short: B('Service', 'Servicio'), table: { rows: once } }),
        topic: piece('kafka', [414, 236, 272, 110], 'log', B('Topic orders', 'Tópico orders'), files, TOPIC, B('Each order, written only once.', 'Cada pedido, escrito una sola vez.'), B('Reading does not delete: the order stays for the one who has not arrived yet.', 'Leer no borra: el pedido queda para el que todavía no llegó.'), ['event-log'], { short: B('orders', 'orders'), holds: E, lanes: [lane(0, ['order-41', 'order-42'], B('The orders. Each group has its own bookmark here.', 'Los pedidos. Cada grupo tiene acá su propio señalador.'))] }),
        kitchen: reader(66, B('Kitchen', 'Cocina'), 'kitchen', B('It prepares the orders.', 'Prepara los pedidos.')),
        billing: reader(232, B('Billing', 'Caja'), 'billing', B('It charges the orders.', 'Cobra los pedidos.')),
        points: reader(396, B('Points', 'Puntos'), 'points', B('It gives points to frequent customers. It did not exist when the service was written.', 'Les da puntos a los clientes frecuentes. No existía cuando se escribió el servicio.')),
      },
      edges: [
        { from: 'service', to: 'topic', kind: 'call' },
        { from: 'topic', to: 'kitchen', kind: 'call', points: [[764, 256], [764, 146]] },
        { from: 'topic', to: 'billing', kind: 'call' },
        { from: 'topic', to: 'points', kind: 'call', points: [[764, 330], [764, 420]] },
        { from: 'service', to: 'kitchen', kind: 'risk', points: [[178, 96]] },
        { from: 'service', to: 'billing', kind: 'risk', points: [[202, 124], [800, 124], [800, 254]] },
        { from: 'service', to: 'points', kind: 'risk', points: [[124, 480]] },
      ],
      items: { E: event(B('order-42 was placed.', 'Se hizo el pedido order-42.'), ['record']) },
      journeys: [
        { id: 'A', title: B('Calling each one', 'Llamando a cada uno'), summary: B('one is down and everything stops', 'uno está caído y se frena todo'), state: { ...before, service: { rows: calls } },
          outcome: B('The service that takes the orders depends on all the others being up at the same time, and it changes each time one more wants to find out.', 'El servicio que toma los pedidos depende de que todos los demás anden al mismo tiempo, y cambia cada vez que uno más se quiere enterar.'),
          stops: [
            s('service', B('order-42 comes in. The service calls, one by one, those who have to know.', 'Entra order-42. El servicio llama, uno por uno, a los que tienen que saber.')),
            s('kitchen', B('The kitchen answers: it has the order.', 'La cocina contesta: tiene el pedido.'), { stamp: ok('answers', 'contesta'), state: { kitchen: { rows: has('41, 42') } } }),
            s('billing', B('Billing is restarting and does not answer.', 'La caja se está reiniciando y no contesta.'), { via: ['service'], stamp: bad('no answer', 'no contesta'), state: { billing: { down: true } } }),
            s('service', B('What does the service do now? If it refuses the order, the kitchen is already cooking it. If it accepts it, nobody charges it. And the customer is waiting.', '¿Qué hace ahora el servicio? Si rechaza el pedido, la cocina ya lo está preparando. Si lo acepta, nadie lo cobra. Y el cliente está esperando.'), { stamp: bad('stuck', 'trabado') }),
            s('points', B('And next month there will be a points program. To include it, someone has to change the service that takes the orders.', 'Y el mes que viene va a haber un programa de puntos. Para sumarlo, alguien tiene que cambiar el servicio que toma los pedidos.'), { jump: 'cut' }),
          ] },
        { id: 'B', title: B('Publishing once', 'Publicando una vez'), summary: B('each one reads when it can', 'cada uno lee cuando puede'), state: { ...before, service: { rows: once }, billing: { rows: has('41'), down: true } },
          outcome: B('The service writes once and is done. Who reads, how many they are and when they do it stopped being its problem.', 'El servicio escribe una vez y terminó. Quién lee, cuántos son y cuándo lo hacen dejó de ser su problema.'),
          stops: [
            s('service', B('The same order. Now the service calls nobody: it publishes it.', 'El mismo pedido. Ahora el servicio no llama a nadie: lo publica.'), { carries: E }),
            s('topic', B('The order is in the topic, and the service can already answer the customer.', 'El pedido está en el tópico, y el servicio ya le puede contestar al cliente.'), { lane: 0, carries: E, stamp: ok('confirmed', 'confirmado'), state: { topic: { lanes: [['order-41', 'order-42']] } } }),
            s('kitchen', B('The kitchen reads it with its group.', 'La cocina lo lee con su grupo.'), { carries: E, lab: lab('watch 8 kitchen'), state: { kitchen: { rows: has('41, 42') } } }),
            s('billing', B('Billing was down. It comes back, goes on from where it was and finds the order: nobody had to send it again.', 'La caja estaba caída. Vuelve, sigue desde donde estaba y encuentra el pedido: nadie se lo tuvo que mandar de nuevo.'), { via: ['topic'], carries: E, lab: lab('watch 8 billing'), stamp: ok('caught up', 'al día'), state: { billing: { rows: has('41, 42'), down: false } } }),
            s('points', B('And the points program arrives with a new group. It can even read from the beginning, and give points for the orders that were there before it.', 'Y llega el programa de puntos con un grupo nuevo. Hasta puede leer desde el principio, y dar puntos por los pedidos que ya estaban antes que él.'), { via: ['topic'], carries: E, stamp: ok('new', 'nuevo'), state: { points: { rows: has('41, 42'), down: false } } }),
          ] },
        { id: 'C', title: B('What do you lose?', '¿Qué se pierde?'), summary: B('the answer arrives later', 'la respuesta llega después'), state: { ...before, service: { rows: once }, topic: { lanes: [['order-41', 'order-42']] }, kitchen: { rows: has('41, 42') } },
          link: see('saga', 'A process in several steps, with answers', 'Un proceso de varios pasos, con respuestas'),
          outcome: B('It is no longer possible to say to the customer, in the same instant, that everything went well. It is said that the order was taken, and the rest is told later.', 'Ya no se le puede decir al cliente, en el mismo instante, que salió todo bien. Se le dice que el pedido fue tomado, y el resto se le avisa después.'),
          stops: [
            s('topic', B('The service has the confirmation of Kafka. It says that the order is stored, not that someone did something with it.', 'El servicio tiene la confirmación de Kafka. Dice que el pedido está guardado, no que alguien hizo algo con él.'), { lane: 0, lesson: 'durability' }),
            s('billing', B('A second later billing reads the order, and the card is rejected. The service has already answered the customer.', 'Un segundo después la caja lee el pedido, y la tarjeta es rechazada. El servicio ya le contestó al cliente.'), { carries: E, stamp: bad('rejected', 'rechazada'), state: { billing: { rows: has('41') } } }),
            s('topic', B('The way to say it is another event: payment rejected.', 'La forma de decirlo es otro evento: pago rechazado.'), { lane: 0, carries: E, state: { topic: { lanes: [['order-41', 'order-42', B('rejected', 'rechazo')]] } } }),
            s('service', B('The service reads it, and lets the customer know.', 'El servicio lo lee, y le avisa al cliente.'), { carries: E, stamp: note('finds out', 'se entera') }),
          ] },
      ],
    };
  };

  /* Idempotent consumer: write down what was done together with doing it. */
  const idempotent = () => {
    const steps = (a, b, c) => [['1', a], ['2', b], ['3', c]];
    const plain = steps(B('reads', 'lee'), B('charges', 'cobra'), B('commits the offset', 'confirma el offset'));
    const noted = steps(B('reads', 'lee'), B('charges and writes down the ID', 'cobra y anota el ID'), B('commits the offset', 'confirma el offset'));
    const pays = (a, b) => [['order-41', '90'], a ? ['order-42', '120'] : [NONE, NONE], b ? ['order-42', '120'] : [NONE, NONE]];
    const ids = (...r) => [['E41'], ...r.map((x) => [x]), ...Array(2).fill([NONE])].slice(0, 3);
    const s = at('idempotence');
    const before = { topic: { lanes: [['E41', 'E42']] }, payments: { rows: pays() }, applied: { rows: ids() } };
    return {
      subtitle: B('Idempotent consumer: recognize what was already done', 'Consumidor idempotente: reconocer lo que ya se hizo'),
      intro: [B('The ID of each event is saved together with its effect.', 'El ID de cada evento se guarda junto con su efecto.')],
      card: card(
        B('Kafka delivers each event at least once: after a crash, some are read again. If the effect is charging a card, the customer pays twice.', 'Kafka entrega cada evento al menos una vez: después de una caída, algunos se leen de nuevo. Si el efecto es cobrar una tarjeta, el cliente paga dos veces.'),
        B('Save the ID of the event together with the effect, in one transaction of the database. If the ID was already there, the event was already applied: skip it.', 'Guardar el ID del evento junto con el efecto, en una sola transacción de la base. Si el ID ya estaba, el evento ya se aplicó: se saltea.'),
        B('Reading causes something outside Kafka that must not be repeated: a payment, a ticket, a movement of stock.', 'Leer causa algo afuera de Kafka que no se tiene que repetir: un pago, un ticket, un movimiento de stock.'),
        B('Repeating does no harm, such as setting the price of the coffee to 4. Or everything happens inside Kafka: there, transactions.', 'Repetir no hace daño, como poner el precio del café en 4. O todo pasa adentro de Kafka: ahí, transacciones.'),
        B('A table of IDs that grows, and from which the old ones have to be deleted. And it only covers what fits in that transaction: an email or a call to the bank stays out, and needs an ID that the other side recognizes.', 'Una tabla de IDs que crece, y de la que hay que borrar los viejos. Y solo cubre lo que entra en esa transacción: un correo o una llamada al banco quedan afuera, y necesitan un ID que reconozca el otro lado.'),
        B('Remembering the IDs in memory. It works until the program restarts, which is just when the repeats arrive.', 'Recordar los IDs en memoria. Funciona hasta que el programa se reinicia, que es justo cuando llegan los repetidos.'),
        ['idempotence', 'delivery', 'transactions']),
      legend: { ...legend(B('not used here', 'no se usa acá')), edges: { call: B('a write or a read, in the direction of the arrow', 'una escritura o una lectura, en el sentido de la flecha') }, short: { title: B('Reading the drawing', 'Cómo leer el dibujo'), call: B('writes, reads', 'escribe, lee') } },
      scene: { w: 1100, h: 500 }, sceneLegend: { x: 12, y: 330, w: 306, h: 130 },
      zones: [
        area('kafka', [12, 100, 306, 200], B('Kafka', 'Kafka'), BROKERS, B('The events to be applied. The group keeps here how far it has read.', 'Los eventos por aplicar. El grupo guarda acá hasta dónde leyó.'), B('It does not know what the reader did with each event.', 'No sabe qué hizo el lector con cada evento.'), ['offsets'], { tone: 'outside' }),
        area('app', [376, 100, 250, 260], B('Who charges', 'Quien cobra'), PROGRAMS, B('The program of billing.', 'El programa de la caja.'), B('It cannot charge and commit the offset as a single thing: they are two systems.', 'No puede cobrar y confirmar el offset como una sola cosa: son dos sistemas.'), ['delivery']),
        area('db', [684, 36, 404, 450], B('Database of billing', 'Base de datos de la caja'), B('A database server, with its own process and its own disk.', 'Un servidor de base de datos, con su propio proceso y su propio disco.'), B('It can save the payment and the ID as a single thing.', 'Puede guardar el pago y el ID como una sola cosa.'), B('It does not know what an offset is.', 'No sabe qué es un offset.'), ['idempotence'], { tone: 'store' }),
        { id: 'tx', parent: 'db', x: 698, y: 64, w: 376, h: 410, tone: 'store', label: B('One transaction', 'Una transacción') },
      ],
      nodes: {
        topic: piece('kafka', [26, 140, 278, 130], 'log', B('Topic orders', 'Tópico orders'), files, TOPIC, B('The events, each one with its ID.', 'Los eventos, cada uno con su ID.'), B('It does not notice that an event has already been applied.', 'No se da cuenta de que un evento ya se aplicó.'), ['event-log'], { short: B('Topic', 'Tópico'), holds: E, lanes: [lane(0, ['E41', 'E42'], B('E42 says that order-42 was placed, for 120.', 'E42 dice que se hizo el pedido order-42, por 120.'))] }),
        billing: piece('app', [390, 136, 222, 206], 'app', B('Billing', 'Caja'), B('a program · group billing', 'un programa · grupo billing'), PROGRAM, B('It reads each event, charges the order and tells Kafka how far it got.', 'Lee cada evento, cobra el pedido y le dice a Kafka hasta dónde llegó.'), B('It cannot know, by itself, whether it had already done something before a crash.', 'No puede saber, por sí sola, si ya había hecho algo antes de una caída.'), ['delivery', 'idempotence'], { table: { rows: noted } }),
        payments: piece('tx', [712, 94, 348, 166], 'database', B('Table payments', 'Tabla payments'), B('a table · what was charged', 'una tabla · lo que se cobró'), TABLE, B('One row for each payment.', 'Una fila por cada pago.'), B('It does not notice that two payments are the same: there could be two real ones.', 'No se da cuenta de que dos pagos son el mismo: podría haber dos de verdad.'), ['idempotence'], { short: B('payments', 'payments'), table: { mono: true, head: [B('order', 'pedido'), B('amount', 'monto')], rows: pays(true) } }),
        applied: piece('tx', [712, 290, 348, 166], 'list', B('Table applied', 'Tabla applied'), B('a table · IDs already applied', 'una tabla · los IDs ya aplicados'), TABLE, B('The ID of each event that was already applied. The ID is unique: the database refuses a repeated one.', 'El ID de cada evento que ya se aplicó. El ID es único: la base rechaza uno repetido.'), B('It does not keep the event: only its ID.', 'No guarda el evento: solo su ID.'), ['idempotence'], { short: B('applied', 'applied'), table: { mono: true, head: [B('event', 'evento')], rows: ids('E42') } }),
      },
      edges: [
        { from: 'topic', to: 'billing', kind: 'call' },
        { from: 'billing', to: 'payments', kind: 'call' },
        { from: 'billing', to: 'applied', kind: 'call' },
      ],
      items: { E: event(B('E42: order-42 was placed, for 120.', 'E42: se hizo el pedido order-42, por 120.'), ['record']) },
      journeys: [
        { id: 'A', title: B('Without writing it down', 'Sin anotar'), summary: B('it is charged twice', 'se cobra dos veces'), state: { ...before, billing: { rows: plain } },
          outcome: B('Kafka did what it promises: at least once. Committing before charging does not fix it: then the crash leaves an order that nobody charges.', 'Kafka hizo lo que promete: al menos una vez. Confirmar antes de cobrar no lo arregla: ahí la caída deja un pedido que nadie cobra.'),
          stops: [
            s('topic', B('E42 is the next one: order-42, for 120.', 'E42 es el que sigue: order-42, por 120.'), { lane: 0, carries: E, lesson: 'delivery' }),
            s('billing', B('Billing reads it. It has three things to do: read, charge, and tell Kafka that it is done.', 'La caja lo lee. Tiene tres cosas que hacer: leer, cobrar, y decirle a Kafka que ya está.'), { carries: E, lesson: 'delivery' }),
            s('payments', B('It charges the 120.', 'Cobra los 120.'), { carries: E, lesson: 'delivery', stamp: ok('charged', 'cobrado'), state: { payments: { rows: pays(true) } } }),
            s('billing', B('And it crashes before committing the offset. For Kafka, E42 is still to be read.', 'Y se cae antes de confirmar el offset. Para Kafka, E42 todavía está por leer.'), { lesson: 'delivery', lab: lab('delivery crash'), stamp: bad('crash', 'se cayó'), state: { billing: { down: true } } }),
            s('topic', B('It starts again and asks for what follows its last committed offset: E42.', 'Arranca de nuevo y pide lo que sigue a su último offset confirmado: E42.'), { lane: 0, carries: E, lesson: 'delivery', state: { billing: { down: false } } }),
            s('payments', B('It charges it again. For the customer, there are two payments of 120.', 'Lo cobra otra vez. Para el cliente, son dos pagos de 120.'), { via: ['billing'], carries: E, lesson: 'delivery', stamp: bad('charged twice', 'cobrado dos veces'), state: { payments: { rows: pays(true, true) } } }),
          ] },
        { id: 'B', title: B('Writing it down', 'Anotando'), summary: B('the payment and the ID, together', 'el pago y el ID, juntos'), state: { ...before, billing: { rows: noted } },
          outcome: B('Kafka still delivers twice, and there is a single payment. The ID and the payment are saved together, so there is never one without the other.', 'Kafka sigue entregando dos veces, y hay un solo pago. El ID y el pago se guardan juntos, así que nunca está uno sin el otro.'),
          stops: [
            s('topic', B('The same event, E42.', 'El mismo evento, E42.'), { lane: 0, carries: E }),
            s('billing', B('Now billing charges and writes down the ID of the event, in the same transaction.', 'Ahora la caja cobra y anota el ID del evento, en la misma transacción.'), { carries: E }),
            s('payments', B('One row is the payment.', 'Una fila es el pago.'), { carries: E, state: { payments: { rows: pays(true) } } }),
            s('applied', B('The other is the ID, E42. The database saves both or neither.', 'La otra es el ID, E42. La base guarda las dos o ninguna.'), { via: ['billing'], carries: E, stamp: ok('both or none', 'las dos o ninguna'), state: { applied: { rows: ids('E42') } } }),
            s('billing', B('The same crash as before: it charged, and did not get to commit the offset.', 'La misma caída de antes: cobró, y no llegó a confirmar el offset.'), { stamp: bad('crash', 'se cayó'), state: { billing: { down: true } } }),
            s('topic', B('On coming back, Kafka gives it E42 again.', 'Al volver, Kafka le da E42 otra vez.'), { lane: 0, carries: E, state: { billing: { down: false } } }),
            s('applied', B('It tries to write down E42, and the database refuses it: it is already there. As it is one transaction, the second payment is not saved either.', 'Intenta anotar E42, y la base lo rechaza: ya está. Como es una sola transacción, el segundo pago tampoco se guarda.'), { via: ['billing'], carries: E, lab: lab('dedup 18'), stamp: note('it was there', 'ya estaba') }),
            s('billing', B('So it knows that it had already been done. It commits the offset and goes on to the next one.', 'Entonces sabe que ya estaba hecho. Confirma el offset y sigue con el próximo.'), { stamp: ok('a single payment', 'un solo pago') }),
          ] },
        { id: 'C', title: B('Is any ID good enough?', '¿Sirve cualquier ID?'), summary: B('it has to be born with the fact', 'tiene que nacer con el hecho'), state: { ...before, billing: { rows: noted }, topic: { lanes: [['E41', 'E42', 'E43']] }, payments: { rows: pays(true) }, applied: { rows: ids('E42') } },
          link: see('outbox', 'The outbox: the ID is born with the order', 'El outbox: el ID nace con el pedido'),
          outcome: B('The ID is given by whoever creates the fact, only once, and it does not change however many times it is sent. One made up on each attempt recognizes nothing.', 'El ID lo pone quien crea el hecho, una sola vez, y no cambia aunque se mande muchas veces. Uno inventado en cada intento no reconoce nada.'),
          stops: [
            s('topic', B('The service had doubts and sent order-42 again, but gave it a new ID: E43. They are two events that say the same.', 'El servicio dudó y mandó order-42 de nuevo, pero le puso un ID nuevo: E43. Son dos eventos que dicen lo mismo.'), { lane: 0, carries: E }),
            s('billing', B('Billing reads E43.', 'La caja lee E43.'), { carries: E }),
            s('applied', B('E43 is not in the table, so for billing it is something new.', 'E43 no está en la tabla, así que para la caja es algo nuevo.'), { carries: E, stamp: note('it was not there', 'no estaba'), state: { applied: { rows: ids('E42', 'E43') } } }),
            s('payments', B('And it charges order-42 for the second time.', 'Y cobra order-42 por segunda vez.'), { via: ['billing'], carries: E, stamp: bad('charged twice', 'cobrado dos veces'), state: { payments: { rows: pays(true, true) } } }),
          ] },
      ],
    };
  };

  /* Retries and dead letter topic: what can be tried again, and what has to be put aside. */
  const retries = () => {
    const doing = (what, tries) => [[B('working on', 'está con'), what], [B('tries', 'intentos'), tries]];
    const s = at('errors-retries');
    const line = ['42', '43', '44', '45'], damaged = B('43 broken', '43 roto');
    const before = { topic: { lanes: [['42', damaged, '44', '45']] }, retry: { lanes: [[]] }, dlt: { lanes: [[]] }, billing: { rows: doing('42', '1') } };
    return {
      subtitle: B('Retries and dead letter topic: do not let one stop them all', 'Reintentos y dead letter topic: que uno no frene a todos'),
      intro: [B('What fails for a while is tried again; what always fails is put aside.', 'Lo que falla por un rato se reintenta; lo que falla siempre se aparta.')],
      card: card(
        B('One event fails. While the program insists on it, all the ones behind wait, because a partition is read in order.', 'Un evento falla. Mientras el programa insiste con él, todos los de atrás esperan, porque una partición se lee en orden.'),
        B('Tell two failures apart. If it can work later, retry, waiting more each time. If it will never work, put a copy in another topic, the dead letter topic, and go on.', 'Distinguir dos fallas. Si puede andar más tarde, reintentar, esperando cada vez más. Si no va a andar nunca, dejar una copia en otro tópico, el dead letter topic, y seguir.'),
        B('One bad event must not stop the rest, and someone can look at what was put aside.', 'Un evento malo no tiene que frenar al resto, y alguien puede mirar lo que se apartó.'),
        B('Skipping an event breaks everything that comes after it, as in the movements of an account. There it is better to stop and let someone know.', 'Saltear un evento arruina todo lo que viene después, como en los movimientos de una cuenta. Ahí es mejor frenar y avisar.'),
        B('The events that come after pass the one that was put aside: its order is lost. And the dead letter topic needs an owner, an alarm and a way to send things back.', 'Los eventos que siguen pasan al que se apartó: se pierde su orden. Y el dead letter topic necesita un dueño, una alarma y una forma de volver a mandar.'),
        B('A dead letter topic that nobody looks at. It is the same as losing the event, but with the feeling that it is safe.', 'Un dead letter topic que nadie mira. Es lo mismo que perder el evento, pero con la sensación de que está a salvo.'),
        ['errors-retries', 'delivery', 'streams-internals']),
      legend: { ...legend(B('not used here', 'no se usa acá')), edges: { call: B('a write, a read or a request, in the direction of the arrow', 'una escritura, una lectura o un pedido, en el sentido de la flecha') }, short: { title: B('Reading the drawing', 'Cómo leer el dibujo'), call: B('write, read, request', 'escribe, lee, pide') } },
      scene: { w: 1100, h: 560 }, sceneLegend: { x: 770, y: 226, w: 318, h: 118 },
      zones: [
        area('kafka', [12, 36, 372, 510], B('Kafka', 'Kafka'), BROKERS, B('Three topics: the one with the orders, one to try again later and one for what will never work.', 'Tres tópicos: el de los pedidos, uno para intentar más tarde y uno para lo que no va a andar nunca.'), B('It does not retry or put anything aside by itself: the program that reads decides that.', 'No reintenta ni aparta nada solo: eso lo decide el programa que lee.'), ['errors-retries'], { tone: 'outside' }),
        area('app', [450, 36, 254, 400], B('Who charges', 'Quien cobra'), PROGRAMS, B('The program of billing, which decides what to do with each failure.', 'El programa de la caja, que decide qué hacer con cada falla.'), B('It cannot repair an event that arrived broken.', 'No puede arreglar un evento que llegó roto.'), ['errors-retries']),
        area('outside', [770, 36, 318, 160], B('Outside', 'Afuera'), B('A system of another company.', 'Un sistema de otra empresa.'), B('What billing depends on in order to charge.', 'De lo que la caja depende para cobrar.'), B('It is not yours: you cannot make it come back sooner.', 'No es tuyo: no podés hacer que vuelva antes.'), ['errors-retries']),
        area('people', [770, 380, 318, 166], B('Someone', 'Alguien'), B('A person, with a screen and an alarm.', 'Una persona, con una pantalla y una alarma.'), B('Whoever is in charge of what was put aside.', 'Quien se ocupa de lo que se apartó.'), B('Without this part, the pattern is not complete.', 'Sin esta parte, el patrón no está completo.'), ['operations']),
      ],
      nodes: {
        topic: piece('kafka', [26, 66, 344, 124], 'log', B('Topic orders', 'Tópico orders'), files, TOPIC, B('The orders to be charged. The number is the order.', 'Los pedidos por cobrar. El número es el pedido.'), B('It does not let the 44 be read while the 43 is not finished: the offset moves forward in order.', 'No deja dar por leído el 44 mientras no se terminó con el 43: el offset avanza en orden.'), ['offsets'], { short: B('orders', 'orders'), holds: E, lanes: [lane(0, line, B('The orders, one behind the other.', 'Los pedidos, uno detrás del otro.'))] }),
        retry: piece('kafka', [26, 236, 344, 124], 'topic', B('Topic orders-retry', 'Tópico orders-retry'), B('files · to try again later', 'archivos · para más tarde'), TOPIC, B('What failed but can work in a while. Billing reads it too, with a delay.', 'Lo que falló pero puede andar en un rato. La caja también lo lee, con una demora.'), B('Kafka does not wait by itself before delivering: the program that reads does.', 'Kafka no espera solo antes de entregar: espera el programa que lee.'), ['errors-retries'], { short: B('retry', 'retry'), lanes: [lane(0, [], B('Orders waiting for another try.', 'Pedidos que esperan otro intento.'))] }),
        dlt: piece('kafka', [26, 406, 344, 124], 'warning', B('Topic orders-dlt', 'Tópico orders-dlt'), B('files · the dead letter topic', 'archivos · el dead letter topic'), TOPIC, B('A copy of each event that will never work, with the error and the place it came from.', 'Una copia de cada evento que no va a andar nunca, con el error y el lugar de donde salió.'), B('It does not repair anything: it keeps it until someone looks.', 'No arregla nada: lo guarda hasta que alguien mire.'), ['errors-retries'], { short: B('dlt', 'dlt'), lanes: [lane(0, [damaged], B('What was put aside.', 'Lo que se apartó.'))] }),
        billing: piece('app', [464, 66, 226, 350], 'app', B('Billing', 'Caja'), B('a program · group billing', 'un programa · grupo billing'), PROGRAM, B('It reads each order and asks the bank to charge it.', 'Lee cada pedido y le pide al banco que lo cobre.'), B('It must not commit the offset of an event that it has not finished with or put aside.', 'No tiene que confirmar el offset de un evento que no terminó ni apartó.'), ['errors-retries', 'delivery'], { table: { rows: doing('45', '1') } }),
        bank: piece('outside', [784, 72, 290, 104], 'door', B('Bank', 'Banco'), B('a server of another company', 'un servidor de otra empresa'), B('A system that is reached over the network.', 'Un sistema al que se llega por la red.'), B('It charges the card.', 'Cobra la tarjeta.'), B('It does not promise to be always available.', 'No promete estar siempre disponible.'), ['errors-retries']),
        person: piece('people', [784, 420, 290, 104], 'people', B('Whoever is on duty', 'Quien está de guardia'), B('a person', 'una persona'), B('Someone from the team of billing.', 'Alguien del equipo de la caja.'), B('They look at what failed, repair it and send it again to the first topic.', 'Mira qué falló, lo arregla y lo vuelve a mandar al primer tópico.'), B('They do not find out by themselves: an alarm on the topic tells them.', 'No se entera sola: le avisa una alarma sobre el tópico.'), ['operations'], { short: B('On duty', 'De guardia') }),
      },
      edges: [
        { from: 'topic', to: 'billing', kind: 'call' },
        { from: 'billing', to: 'retry', kind: 'call' },
        { from: 'billing', to: 'dlt', kind: 'call', points: [[577, 446]] },
        { from: 'billing', to: 'bank', kind: 'call' },
        { from: 'dlt', to: 'person', kind: 'call', points: [[600, 500]] },
      ],
      items: { E: event(B('An order to be charged.', 'Un pedido por cobrar.'), ['record']) },
      journeys: [
        { id: 'A', title: B('Insisting for ever', 'Insistir para siempre'), summary: B('one broken event stops them all', 'un evento roto frena a todos'), state: before,
          outcome: B('Skipping it without a word is no better: the queue moves, and nobody finds out that an order was lost.', 'Saltearlo sin decir nada no es mejor: la fila avanza, y nadie se entera de que se perdió un pedido.'),
          stops: [
            s('topic', B('Order 43 arrived broken: billing cannot understand what it says.', 'El pedido 43 llegó roto: la caja no puede entender lo que dice.'), { lane: 0, cell: 1, carries: E, lab: lab('poison-seed 14') }),
            s('billing', B('It tries to read it, and fails.', 'Intenta leerlo, y falla.'), { carries: E, stamp: bad('it fails', 'falla'), state: { billing: { rows: doing('43', '1') } } }),
            s('billing', B('It tries again, and again. It is not going to work: the event will be just as broken in an hour.', 'Intenta de nuevo, y de nuevo. No va a andar: el evento va a estar igual de roto dentro de una hora.'), { stamp: bad('again', 'otra vez'), state: { billing: { rows: doing('43', '9000') } } }),
            s('topic', B('Meanwhile, orders 44 and 45, which are fine, wait behind. It is called a poison event.', 'Mientras tanto, los pedidos 44 y 45, que están bien, esperan atrás. Se llama evento venenoso.'), { lane: 0, cell: 3, stamp: bad('stopped', 'frenado') }),
          ] },
        { id: 'B', title: B('Putting it aside', 'Apartarlo'), summary: B('a copy in the dead letter topic, and on', 'una copia en el dead letter topic, y a seguir'), state: { ...before, billing: { rows: doing('43', '0') } },
          outcome: B('The queue moves and the event is not lost: it is in a place where someone sees it, with the reason why it failed.', 'La fila avanza y el evento no se pierde: está en un lugar donde alguien lo ve, con el motivo por el que falló.'),
          stops: [
            s('topic', B('The same broken order.', 'El mismo pedido roto.'), { lane: 0, cell: 1, carries: E }),
            s('billing', B('Billing recognizes the kind of failure: this one is not going to get better by waiting.', 'La caja reconoce la clase de falla: esta no se va a arreglar por esperar.'), { carries: E, stamp: bad('it has no remedy', 'no tiene remedio'), state: { billing: { rows: doing('43', '1') } } }),
            s('dlt', B('It writes a copy in the dead letter topic, with the error and where it came from: which topic, partition and offset.', 'Escribe una copia en el dead letter topic, con el error y de dónde salió: qué tópico, partición y offset.'), { lane: 0, carries: E, lab: lab('poison 14'), stamp: ok('kept', 'guardado'), state: { dlt: { lanes: [[damaged]] } } }),
            s('billing', B('Only when that copy is confirmed does it commit the offset. The other way round, a crash in between would lose the event.', 'Recién cuando esa copia está confirmada, confirma el offset. Al revés, una caída en el medio perdería el evento.'), { stamp: ok('goes on', 'sigue'), state: { billing: { rows: doing('44', '1') } } }),
            s('topic', B('Order 44 is charged, and then the 45.', 'El pedido 44 se cobra, y después el 45.'), { lane: 0, cell: 2, carries: E, state: { billing: { rows: doing('45', '1') } } }),
            s('person', B('Someone sees the alarm, looks at the 43, understands what happened and sends it again, repaired.', 'Alguien ve la alarma, mira el 43, entiende qué pasó y lo manda de nuevo, arreglado.'), { via: ['billing', 'dlt'], carries: E, lab: lab('read-topic lab14-dlq'), stamp: note('looks at it', 'lo mira') }),
          ] },
        { id: 'C', title: B('And if the bank fails for a while?', '¿Y si falla el banco, por un rato?'), summary: B('that one is worth trying again', 'eso sí conviene reintentarlo'), state: { ...before, topic: { lanes: [['42', '43', '44', '45']] }, billing: { rows: doing('42', '0') } },
          outcome: B('It is worth it when one order fails now and then. If the bank is down for everyone, passing them all to another topic solves nothing: it is better to pause and wait for it to come back.', 'Sirve cuando falla algún pedido de vez en cuando. Si el banco está caído para todos, pasarlos todos a otro tópico no resuelve nada: es mejor pausar y esperar a que vuelva.'),
          stops: [
            s('billing', B('Now order 42 is fine, and billing asks the bank to charge it.', 'Ahora el pedido 42 está bien, y la caja le pide al banco que lo cobre.'), { carries: E }),
            s('bank', B('This time the bank does not answer. The order has nothing wrong: in a while it can work.', 'Esta vez el banco no contesta. El pedido no tiene nada malo: en un rato puede andar.'), { carries: E, stamp: bad('no answer', 'no contesta') }),
            s('retry', B('Billing leaves it in the retry topic, to try again in a minute, and commits the offset.', 'La caja lo deja en el tópico de reintentos, para probar de nuevo en un minuto, y confirma el offset.'), { via: ['billing'], lane: 0, carries: E, stamp: note('in a minute', 'en un minuto'), state: { retry: { lanes: [['42']] }, billing: { rows: doing('43', '1') } } }),
            s('billing', B('Meanwhile it goes on with the others. That is why the 43 can be charged before the 42: if their order mattered, this would not do.', 'Mientras tanto sigue con los demás. Por eso el 43 se puede cobrar antes que el 42: si importara su orden, esto no serviría.'), { state: { billing: { rows: doing('44', '1') } } }),
            s('retry', B('The minute is up, and billing reads the 42 from the retry topic.', 'Se cumple el minuto, y la caja lee el 42 del tópico de reintentos.'), { lane: 0, carries: E, state: { billing: { rows: doing('42', '2') } } }),
            s('bank', B('Now the bank answers, and charges it. If it had failed again, billing would wait longer; and after several tries, to the dead letter topic.', 'Ahora el banco contesta, y lo cobra. Si hubiera fallado otra vez, la caja esperaría más; y después de varios intentos, al dead letter topic.'), { via: ['billing'], carries: E, stamp: ok('charged', 'cobrado') }),
          ] },
      ],
    };
  };

  /* A view of your own (CQRS): a table made for one question. */
  const ownView = () => {
    const row = (state, paid) => [['41', B('delivered', 'entregado'), B('yes', 'sí')], ['42', state, paid]];
    const screen = (x) => [[B('it shows', 'muestra'), x]];
    const no = B('no', 'no'), yes = B('yes', 'sí');
    const s = at('streams-state');
    const before = { topic: { lanes: [[]] }, view: { rows: row(NONE, NONE) }, page: { rows: screen(NONE) } };
    const owner = (y, label, sub, what) => piece('owners', [26, y, 210, 78], 'app', label, sub, PROGRAM, what, B('It does not know what the others keep.', 'No sabe lo que guardan los demás.'), ['cdc-outbox']);
    return {
      subtitle: B('A view of your own (CQRS): a table made for one question', 'Una vista propia (CQRS): una tabla hecha para una pregunta'),
      intro: [B('A program reads the events of the others and keeps a table with what its question needs.', 'Un programa lee los eventos de los demás y guarda una tabla con lo que su pregunta necesita.')],
      card: card(
        B('A page shows how each order is going. The answer is spread out: the order is in one service, the payment in another and the preparation in another.', 'Una página muestra cómo va cada pedido. La respuesta está repartida: el pedido está en un servicio, el pago en otro y la preparación en otro.'),
        B('A program reads the events of the three and keeps a table of its own, with exactly what the page shows. Whoever writes and whoever asks use different tables: that is the CQRS.', 'Un programa lee los eventos de los tres y guarda una tabla propia, con justo lo que muestra la página. Quien escribe y quien pregunta usan tablas distintas: eso es CQRS.'),
        B('A question joins data from several services, is asked very often, or has to be answered even if one of them is down.', 'Una pregunta junta datos de varios servicios, se hace muchísimas veces, o se tiene que contestar aunque uno de ellos esté caído.'),
        B('All the data is in one database and a query is enough. A view would be one more copy to look after.', 'Todos los datos están en una sola base y alcanza con una consulta. Una vista sería una copia más para cuidar.'),
        B('The view is always a little behind. And each question that nobody foresaw needs another table, or a general one: reading everything and keeping it in a relational database is also a view, made for asking anything.', 'La vista siempre está un poco atrasada. Y cada pregunta que nadie previó necesita otra tabla, o una general: leer todo y guardarlo en una base relacional también es una vista, hecha para preguntar cualquier cosa.'),
        B('Writing in the view. It is a copy: if someone corrects it by hand, the next time it is rebuilt the correction is lost.', 'Escribir en la vista. Es una copia: si alguien la corrige a mano, la próxima vez que se rehace la corrección se pierde.'),
        ['streams-state', 'connect', 'retention']),
      legend: legend(B('what is done without the pattern: the page asks each service', 'lo que se hace sin el patrón: la página le pregunta a cada servicio')),
      scene: { w: 1100, h: 560 }, sceneLegend: { x: 330, y: 330, w: 306, h: 130 },
      zones: [
        area('owners', [12, 36, 238, 380], B('Who owns the data', 'Los dueños de los datos'), B('Three programs, each with its own database.', 'Tres programas, cada uno con su propia base de datos.'), B('Each one takes care of a part, and publishes what happens in it.', 'Cada uno se ocupa de una parte, y publica lo que pasa en ella.'), B('None has the whole answer.', 'Ninguno tiene la respuesta entera.'), ['cdc-outbox']),
        area('kafka', [330, 120, 306, 170], B('Kafka', 'Kafka'), BROKERS, B('What happened to the orders, told by the three.', 'Lo que les pasó a los pedidos, contado por los tres.'), B('It does not answer questions: it keeps events.', 'No contesta preguntas: guarda eventos.'), ['event-log'], { tone: 'outside' }),
        area('mine', [690, 36, 398, 290], B('Your view', 'Tu vista'), B('A program of yours, with its own database.', 'Un programa tuyo, con su propia base de datos.'), B('It turns events into a table ready to be asked.', 'Convierte los eventos en una tabla lista para preguntar.'), B('It is not the owner of the data: it can be deleted and rebuilt.', 'No es la dueña de los datos: se puede borrar y rehacer.'), ['streams-state']),
        area('asker', [880, 366, 208, 182], B('Who asks', 'Quien pregunta'), B('A browser.', 'Un navegador.'), B('The customer, looking at how the order is going.', 'El cliente, mirando cómo va su pedido.'), B('It does not know where each piece of data comes from.', 'No sabe de dónde sale cada dato.'), ['streams-state']),
      ],
      nodes: {
        orders: owner(72, B('Orders', 'Pedidos'), B('a service · its database', 'un servicio · su base'), B('It knows what was ordered.', 'Sabe qué se pidió.')),
        billing: owner(182, B('Billing', 'Caja'), B('a service · its database', 'un servicio · su base'), B('It knows whether it was paid.', 'Sabe si se pagó.')),
        kitchen: owner(292, B('Kitchen', 'Cocina'), B('a service · its database', 'un servicio · su base'), B('It knows how the preparation is going.', 'Sabe cómo va la preparación.')),
        topic: piece('kafka', [344, 150, 278, 124], 'log', B('Topic orders', 'Tópico orders'), files, TOPIC, B('The events of the three, with the order as key.', 'Los eventos de los tres, con el pedido como clave.'), B('It does not say how an order is now: it says everything that happened to it.', 'No dice cómo está un pedido ahora: dice todo lo que le pasó.'), ['keys-order'], { short: B('Topic', 'Tópico'), holds: E, lanes: [lane(0, ['placed', 'paid', 'ready'], B('What happened to order 42.', 'Lo que le pasó al pedido 42.'))] }),
        builder: piece('mine', [704, 150, 138, 124], 'flow', B('Builder', 'Armador'), B('a program · group view', 'un programa · grupo view'), PROGRAM, B('It reads each event and updates the row of its order. It can be a consumer, an application with Kafka Streams, or a sink connector.', 'Lee cada evento y actualiza la fila de su pedido. Puede ser un consumidor, una aplicación con Kafka Streams, o un sink connector.'), B('It does not ask the services anything.', 'No les pregunta nada a los servicios.'), ['streams-state', 'connect']),
        view: piece('mine', [868, 110, 206, 200], 'database', B('Table of the view', 'Tabla de la vista'), B('a table · for this page', 'una tabla · para esta página'), TABLE, B('One row for each order, with what the page shows and nothing else.', 'Una fila por cada pedido, con lo que muestra la página y nada más.'), B('It is not the truth: the truth is in the events.', 'No es la verdad: la verdad está en los eventos.'), ['streams-state'], { short: B('View', 'Vista'), table: { head: [B('#', '#'), B('how', 'cómo va'), B('paid', 'pagado')], rows: row(B('ready', 'listo'), yes) } }),
        page: piece('asker', [894, 406, 180, 120], 'globe', B('Page', 'Página'), B('a browser', 'un navegador'), B('A page in a browser.', 'Una página en un navegador.'), B('It shows how the order is going.', 'Muestra cómo va el pedido.'), B('It does not read Kafka.', 'No lee Kafka.'), ['streams-state'], { table: { rows: screen(B('ready, paid', 'listo, pagado')) } }),
      },
      edges: [
        { from: 'orders', to: 'topic', kind: 'call', points: [[300, 100], [300, 180]] },
        { from: 'billing', to: 'topic', kind: 'call' },
        { from: 'kitchen', to: 'topic', kind: 'call', points: [[300, 340], [300, 256]] },
        { from: 'topic', to: 'builder', kind: 'call' },
        { from: 'builder', to: 'view', kind: 'call' },
        { from: 'page', to: 'view', kind: 'call', shift: 62 },
        { from: 'page', to: 'orders', kind: 'risk', points: [[284, 484], [284, 126]] },
        { from: 'page', to: 'billing', kind: 'risk', points: [[270, 500], [270, 244]] },
        { from: 'page', to: 'kitchen', kind: 'risk', points: [[131, 514]] },
      ],
      items: { E: event(B('Something that happened to order 42.', 'Algo que le pasó al pedido 42.'), ['record']) },
      journeys: [
        { id: 'A', title: B('Asking each one', 'Preguntarle a cada uno'), summary: B('three calls, and one is down', 'tres llamadas, y uno está caído'), state: before,
          outcome: B('The page is as slow as the slowest of the three, and is down each time any one of them is down.', 'La página es tan lenta como el más lento de los tres, y se cae cada vez que se cae cualquiera de ellos.'),
          stops: [
            s('page', B('The customer opens the page: how is order 42 going?', 'El cliente abre la página: ¿cómo va el pedido 42?')),
            s('orders', B('The page asks the service of the orders what was ordered.', 'La página le pregunta al servicio de pedidos qué se pidió.'), { stamp: ok('answers', 'contesta') }),
            s('billing', B('Then it asks billing whether it was paid.', 'Después le pregunta a la caja si se pagó.'), { via: ['page'], stamp: ok('answers', 'contesta') }),
            s('kitchen', B('And then the kitchen, which is restarting.', 'Y después a la cocina, que se está reiniciando.'), { via: ['page'], stamp: bad('no answer', 'no contesta'), state: { kitchen: { down: true } } }),
            s('page', B('With one missing, the page has nothing complete to show. And each time someone refreshes it, it starts again.', 'Falta uno, y la página no tiene nada completo para mostrar. Y cada vez que alguien la refresca, empieza de nuevo.'), { stamp: bad('error', 'error'), state: { page: { rows: screen(B('an error', 'un error')) } } }),
          ] },
        { id: 'B', title: B('With a view of its own', 'Con una vista propia'), summary: B('the answer was already ready', 'la respuesta ya estaba lista'), state: before,
          outcome: B('The work is done when something happens, not each time someone asks. If the kitchen is down, the page goes on answering with the last thing it knew.', 'El trabajo se hace cuando algo pasa, no cada vez que alguien pregunta. Si la cocina está caída, la página sigue contestando con lo último que supo.'),
          stops: [
            s('orders', B('Someone places order 42, and the service publishes it.', 'Alguien hace el pedido 42, y el servicio lo publica.'), { carries: E }),
            s('topic', B('The event stays in the topic.', 'El evento queda en el tópico.'), { lane: 0, carries: E, state: { topic: { lanes: [['placed']] } } }),
            s('builder', B('Your program reads it.', 'Tu programa lo lee.'), { carries: E }),
            s('view', B('And it creates the row of order 42 in its table.', 'Y crea la fila del pedido 42 en su tabla.'), { carries: E, state: { view: { rows: row(B('placed', 'hecho'), no) } } }),
            s('billing', B('A while later, billing publishes that it was paid.', 'Un rato después, la caja publica que se pagó.'), { jump: 'cut', carries: E }),
            s('view', B('The same path, and the same row: now it says that it is paid. Nobody has asked anything yet.', 'El mismo camino, y la misma fila: ahora dice que está pagado. Todavía nadie preguntó nada.'), { via: ['topic', 'builder'], carries: E, state: { topic: { lanes: [['placed', 'paid']] }, view: { rows: row(B('placed', 'hecho'), yes) } } }),
            s('page', B('The customer opens the page. It is a single query, to a single table, with everything ready.', 'El cliente abre la página. Es una sola consulta, a una sola tabla, con todo listo.'), { stamp: ok('at once', 'al instante'), state: { page: { rows: screen(B('placed, paid', 'hecho, pagado')) } } }),
          ] },
        { id: 'C', title: B('And if the question changes?', '¿Y si cambia la pregunta?'), summary: B('the view is rebuilt from the events', 'la vista se rehace desde los eventos'), state: { ...before, topic: { lanes: [['placed', 'paid', 'ready']] }, view: { rows: row(B('placed', 'hecho'), yes) }, page: { rows: screen(B('placed, paid', 'hecho, pagado')) } },
          outcome: B('It is possible only if the topic still has the events. With seven days of retention, a new view knows only the last week: that is decided before, not on the day you need it.', 'Se puede solo si el tópico todavía tiene los eventos. Con siete días de retention, una vista nueva conoce solo la última semana: eso se decide antes, no el día que hace falta.'),
          stops: [
            s('page', B('Now the page also wants to show whether the order is ready. The table did not keep that.', 'Ahora la página también quiere mostrar si el pedido está listo. La tabla no guardaba eso.'), { stamp: note('a new question', 'otra pregunta') }),
            s('builder', B('You change the program, and start it with a new group and an empty table.', 'Cambiás el programa, y lo arrancás con un grupo nuevo y una tabla vacía.'), { via: ['view'], state: { view: { rows: [[NONE, NONE, NONE], [NONE, NONE, NONE]] } } }),
            s('topic', B('As it is a new group, it reads the topic from the beginning: everything that happened is still there.', 'Como es un grupo nuevo, lee el tópico desde el principio: todo lo que pasó sigue ahí.'), { lane: 0, cell: 0, carries: E, lesson: 'offsets' }),
            s('view', B('And it builds the table again, now with what was missing. When it catches up, the page starts to use the new one.', 'Y arma la tabla de nuevo, ahora con lo que faltaba. Cuando se pone al día, la página empieza a usar la nueva.'), { via: ['builder'], carries: E, stamp: ok('rebuilt', 'rehecha'), state: { view: { rows: row(B('ready', 'listo'), yes) } } }),
          ] },
      ],
    };
  };

  /* A process in several steps (saga): no transaction covers them all, so each step knows how to go back. */
  const saga = () => {
    const holds = (label, x) => [[label, x]];
    const O = B('order 42', 'pedido 42'), S = B('coffee kept', 'café apartado'), P = B('charged', 'cobrado');
    const s = at('transactions');
    const before = { topic: { lanes: [[]] }, orders: { rows: holds(O, NONE) }, stock: { rows: holds(S, NONE) }, payments: { rows: holds(P, NONE) } };
    const pend = B('pending', 'pendiente'), yes = B('yes', 'sí'), no = B('no', 'no');
    const service = (box, label, short, first, what) => piece('steps', box, 'app', label, B('a program · its database', 'un programa · su base'), PROGRAM, what, B('It cannot undo what another service did in its own database.', 'No puede deshacer lo que otro servicio hizo en su propia base.'), ['transactions', 'cdc-outbox'], { short, table: { rows: first } });
    return {
      subtitle: B('A process in several steps (saga): if one fails, go back', 'Un proceso de varios pasos (saga): si uno falla, volver atrás'),
      intro: [B('Each step is a transaction of its own service, and each one knows how to compensate for what it did.', 'Cada paso es una transacción de su propio servicio, y cada uno sabe cómo compensar lo que hizo.')],
      card: card(
        B('To accept an order the coffee has to be put aside and the card charged. They are two services with two databases, and no transaction covers both.', 'Para aceptar un pedido hay que apartar el café y cobrar la tarjeta. Son dos servicios con dos bases, y ninguna transacción cubre las dos.'),
        B('Each service does its step and publishes what happened. The next one reacts to that event. If one fails, it publishes that too, and the ones before undo their part.', 'Cada servicio hace su paso y publica lo que pasó. El siguiente reacciona a ese evento. Si uno falla, también lo publica, y los anteriores deshacen su parte.'),
        B('A process crosses several services, can take a while, and each step has a way of being compensated.', 'Un proceso cruza varios servicios, puede tardar, y cada paso tiene una forma de compensarse.'),
        B('Everything fits in one database: a normal transaction is simpler and safer. Or a step cannot be compensated, like sending an email: leave it for the end.', 'Todo entra en una sola base: una transacción común es más simple y más segura. O un paso no se puede compensar, como mandar un correo: dejalo para el final.'),
        B('While it lasts, others see it half done. And with many steps it is hard to know where each order is: there, one program that directs the others, an orchestrator, is easier to follow.', 'Mientras dura, los demás lo ven a medio hacer. Y con muchos pasos cuesta saber en qué anda cada pedido: ahí, un programa que dirige a los demás, un orquestador, es más fácil de seguir.'),
        B('Programming only the good path. Going back is half of the pattern, and it is the half that is used on the worst day.', 'Programar solo el camino bueno. Volver atrás es la mitad del patrón, y es la mitad que se usa el peor día.'),
        ['transactions', 'cdc-outbox', 'idempotence']),
      legend: legend(B('what is done without the pattern: one service calls the others', 'lo que se hace sin el patrón: un servicio llama a los otros')),
      scene: { w: 1100, h: 520 }, sceneLegend: { x: 340, y: 356, w: 420, h: 112 },
      zones: [
        area('steps', [12, 36, 1076, 470], B('The services of the café', 'Los servicios del café'), B('Three programs, each with its own database, and the topic through which they talk.', 'Tres programas, cada uno con su propia base de datos, y el tópico por el que se hablan.'), B('Each one does a step of the process.', 'Cada uno hace un paso del proceso.'), B('There is no transaction that covers them all.', 'No hay una transacción que los cubra a todos.'), ['transactions']),
        area('kafka', [330, 176, 440, 160], B('Kafka', 'Kafka'), BROKERS, B('What has happened to order 42 so far, one event for each step.', 'Lo que le pasó hasta ahora al pedido 42, un evento por cada paso.'), B('It does not direct the process: it only carries the news.', 'No dirige el proceso: solo lleva las novedades.'), ['event-log'], { tone: 'outside', parent: 'steps' }),
      ],
      nodes: {
        orders: service([26, 200, 220, 110], B('Orders', 'Pedidos'), B('Orders', 'Pedidos'), holds(O, B('confirmed', 'confirmado')), B('It starts the process, and ends it: it confirms the order or cancels it.', 'Empieza el proceso, y lo termina: confirma el pedido o lo cancela.')),
        topic: piece('kafka', [344, 206, 412, 116], 'log', B('Topic orders', 'Tópico orders'), B('files on the brokers · key: the order', 'archivos en los brokers · clave: el pedido'), TOPIC, B('One event for each step, in order, because they all carry the same key.', 'Un evento por cada paso, en orden, porque todos llevan la misma clave.'), B('It does not know whether the process is over.', 'No sabe si el proceso terminó.'), ['keys-order'], { short: B('Topic', 'Tópico'), holds: E, lanes: [lane(0, ['placed', 'reserved', 'charged'], B('What happened to order 42, step by step.', 'Lo que le pasó al pedido 42, paso por paso.'))] }),
        stock: service([854, 72, 220, 110], B('Stock', 'Stock'), B('Stock', 'Stock'), holds(S, yes), B('It puts the coffee of the order aside, and puts it back if the order does not go on.', 'Aparta el café del pedido, y lo devuelve si el pedido no sigue.')),
        payments: service([854, 376, 220, 110], B('Payments', 'Pagos'), B('Payments', 'Pagos'), holds(P, yes), B('It charges the card, and gives the money back if it has to.', 'Cobra la tarjeta, y devuelve la plata si hace falta.')),
      },
      edges: [
        { from: 'orders', to: 'topic', kind: 'call' },
        { from: 'topic', to: 'stock', kind: 'call', points: [[812, 234], [812, 150]] },
        { from: 'topic', to: 'payments', kind: 'call', points: [[812, 300], [812, 410]] },
        { from: 'orders', to: 'stock', kind: 'risk', points: [[136, 110]] },
        { from: 'orders', to: 'payments', kind: 'risk', points: [[136, 484]] },
      ],
      items: { E: event(B('What a step of the process did.', 'Lo que hizo un paso del proceso.'), ['record']) },
      journeys: [
        { id: 'A', title: B('One call after another', 'Una llamada detrás de otra'), summary: B('the coffee stays put aside for ever', 'el café queda apartado para siempre'), state: before,
          outcome: B('No transaction covers the three databases. If the one that directs crashes halfway, nobody remembers what was left to undo.', 'Ninguna transacción cubre las tres bases. Si se cae el que dirige a mitad de camino, nadie se acuerda de lo que faltaba deshacer.'),
          stops: [
            s('orders', B('Order 42 comes in. The service of the orders calls the other two, one after the other.', 'Entra el pedido 42. El servicio de pedidos llama a los otros dos, uno después del otro.'), { state: { orders: { rows: holds(O, pend) } } }),
            s('stock', B('First, the stock: the coffee is put aside, and that is saved in its database.', 'Primero, el stock: el café queda apartado, y eso queda guardado en su base.'), { stamp: ok('done', 'hecho'), state: { stock: { rows: holds(S, yes) } } }),
            s('payments', B('Then, the payment: the card is rejected.', 'Después, el pago: la tarjeta es rechazada.'), { via: ['orders'], stamp: bad('rejected', 'rechazada'), state: { payments: { rows: holds(P, no) } } }),
            s('orders', B('It would have to call the stock to undo the first step. But it crashes before doing it.', 'Tendría que llamar al stock para deshacer el primer paso. Pero se cae antes de hacerlo.'), { stamp: bad('crash', 'se cayó'), state: { orders: { down: true } } }),
            s('stock', B('Nobody tells the stock anything. That coffee stays put aside for an order that does not exist.', 'Nadie le avisa nada al stock. Ese café queda apartado para un pedido que no existe.'), { jump: 'cut', stamp: bad('put aside for ever', 'apartado para siempre') }),
          ] },
        { id: 'B', title: B('With events, and all goes well', 'Con eventos, y sale bien'), summary: B('each step wakes up the next one', 'cada paso despierta al siguiente'), state: before,
          outcome: B('Nobody directs: each one knows which event wakes it up and which one it publishes. If a service is down, the process waits in the topic and goes on when it comes back.', 'Nadie dirige: cada uno sabe qué evento lo despierta y cuál publica. Si un servicio está caído, el proceso espera en el tópico y sigue cuando vuelve.'),
          stops: [
            s('orders', B('The service saves order 42 as pending, and publishes that it was placed.', 'El servicio guarda el pedido 42 como pendiente, y publica que se hizo.'), { carries: E, state: { orders: { rows: holds(O, pend) } } }),
            s('topic', B('The first event.', 'El primer evento.'), { lane: 0, carries: E, state: { topic: { lanes: [['placed']] } } }),
            s('stock', B('The stock was waiting for that event. It puts the coffee aside in its database.', 'El stock estaba esperando ese evento. Aparta el café en su base.'), { carries: E, stamp: ok('done', 'hecho'), state: { stock: { rows: holds(S, yes) } } }),
            s('topic', B('And it says so: reserved.', 'Y lo dice: reservado.'), { lane: 0, carries: E, state: { topic: { lanes: [['placed', 'reserved']] } } }),
            s('payments', B('That is what wakes up the payments, which charge the card.', 'Eso es lo que despierta a los pagos, que cobran la tarjeta.'), { carries: E, stamp: ok('done', 'hecho'), state: { payments: { rows: holds(P, yes) } } }),
            s('topic', B('And they say so: charged.', 'Y lo dicen: cobrado.'), { lane: 0, carries: E, state: { topic: { lanes: [['placed', 'reserved', 'charged']] } } }),
            s('orders', B('The service of the orders reads it, and confirms order 42.', 'El servicio de pedidos lo lee, y confirma el pedido 42.'), { carries: E, stamp: ok('confirmed', 'confirmado'), state: { orders: { rows: holds(O, B('confirmed', 'confirmado')) } } }),
          ] },
        { id: 'C', title: B('And if the payment fails?', '¿Y si falla el pago?'), summary: B('the ones before undo their part', 'los anteriores deshacen su parte'), state: { topic: { lanes: [['placed', 'reserved']] }, orders: { rows: holds(O, pend) }, stock: { rows: holds(S, yes) }, payments: { rows: holds(P, NONE) } },
          link: see('outbox', 'Save and publish without losing the event: the outbox', 'Guardar y publicar sin perder el evento: el outbox'),
          outcome: B('It is not that nothing happened: it happened and it was compensated. Each service saves and publishes, so each one needs an outbox, and each one can receive an event twice.', 'No es que no pasó nada: pasó y se compensó. Cada servicio guarda y publica, así que cada uno necesita un outbox, y cada uno puede recibir un evento dos veces.'),
          stops: [
            s('payments', B('The coffee is already put aside. The payments try to charge, and the card is rejected.', 'El café ya está apartado. Los pagos intentan cobrar, y la tarjeta es rechazada.'), { carries: E, stamp: bad('rejected', 'rechazada'), state: { payments: { rows: holds(P, no) } } }),
            s('topic', B('That is news too, and it is published: rejected.', 'Eso también es una novedad, y se publica: rechazado.'), { lane: 0, carries: E, state: { topic: { lanes: [['placed', 'reserved', 'rejected']] } } }),
            s('stock', B('The stock reads it and puts the coffee back. It does not delete what it did: it does the opposite. It is called a compensation.', 'El stock lo lee y devuelve el café. No borra lo que hizo: hace lo contrario. Se llama compensación.'), { carries: E, stamp: note('compensates', 'compensa'), state: { stock: { rows: holds(S, no) } } }),
            s('topic', B('And it says so: released.', 'Y lo dice: liberado.'), { lane: 0, carries: E, state: { topic: { lanes: [['placed', 'reserved', 'rejected', 'released']] } } }),
            s('orders', B('The service of the orders reads it, cancels order 42 and lets the customer know.', 'El servicio de pedidos lo lee, cancela el pedido 42 y le avisa al cliente.'), { carries: E, stamp: note('cancelled', 'cancelado'), state: { orders: { rows: holds(O, B('cancelled', 'cancelado')) } } }),
          ] },
      ],
    };
  };

  const scenes = {
    'per-entity': perEntity(), 'per-type': perType(), 'table-topic': tableTopic(), 'share-work': shareWork(), 'fan-out': fanOut(),
    outbox: outbox(), 'idempotent-consumer': idempotent(), retries: retries(), 'own-view': ownView(), saga: saga(),
  };
  const names = Object.fromEntries(groups.flatMap((g) => g.items));
  // The data of the page for one pattern: what they all share, and its own scene.
  const page = (id) => ({
    glossary: window.KAFKA_GLOSSARY,
    config: {
      course: 'KAFKA_COURSE', name: B('Kafka from scratch', 'Kafka desde cero'), langs: ['en', 'es'], themeKey: 'kafka-course-theme', langKey: 'kafka-course-language', home: 'index.html',
      page: 'patterns.html', keep: { p: id }, table: { size: 12, line: 16, gap: 22 },
      items: B('What travels', 'Qué viaja'), item: B('Item', 'Elemento'), held: B('Where it lives', 'Dónde vive'),
    },
    title: B('Patterns', 'Patrones'),
    menu: { label: B('Patterns', 'Patrones'), soon: B('soon', 'pronto'), current: id, groups: groups.map((g) => ({ label: g.label, items: g.items.map(([k, label]) => ({ id: k, label, ready: !!scenes[k] })) })) },
    tags,
    ...scenes[id],
  });
  window.KAFKA_PATTERNS = { ids: Object.keys(scenes), names, page };
  const asked = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('p');
  window.BIG_PICTURE = page(Object.hasOwn(scenes, asked || '') ? asked : 'outbox');
})();

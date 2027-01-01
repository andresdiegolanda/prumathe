/* The page of the videos: twelve scenarios told from beginning to end over the drawings of the course.
   Each one has four files in videos/: <slug>.mp4, its picture <slug>.jpg and its subtitles <slug>.en.vtt
   and <slug>.es.vtt. `seconds` is how long it takes, as the player says it, and `see`, the lessons that teach what it tells. */
window.KAFKA_VIDEOS = (() => {
  const B = (en, es) => ({ en, es });
  return {
    eyebrow: B('TWELVE SCENARIOS, FROM BEGINNING TO END', 'DOCE ESCENARIOS, DE PUNTA A PUNTA'),
    title: B('The videos', 'Los videos'),
    lead: B(
      'Each one follows a single scenario over the drawings of the course, in two to four minutes, and closes with what to keep for a certification exam.',
      'Cada uno sigue un solo escenario sobre los dibujos del curso, en dos a cuatro minutos, y cierra con lo que conviene llevarse a un examen de certificación.',
    ),
    voice: B('The voice is in Spanish, with subtitles in English and in Spanish.', 'La página que se ve está en inglés, y la voz, en español. Hay subtítulos en los dos idiomas.'),
    lessons: B('Lessons:', 'Lecciones:'),
    items: [
      {
        slug: 'publish-and-read',
        seconds: 211,
        title: B('Publish an order and read it', 'Publicar un pedido y leerlo'),
        text: B(
          'An order from the HTTP call to the commit of the consumer: the key, the batch, the leader, the ISR, the high watermark and acks.',
          'Un pedido, desde la llamada HTTP hasta el commit del consumidor: la clave, el batch, el líder, el ISR, el high watermark y acks.',
        ),
        see: ['keys-order', 'producer', 'durability'],
      },
      {
        slug: 'the-life-of-a-topic',
        seconds: 206,
        title: B('The life of a topic', 'La vida de un tópico'),
        text: B(
          'A topic that nobody asked for, its controller, its copies in several zones, the time of its records, its segments, a slow follower and the cleaner.',
          'Un tópico que nadie pidió, su controller, sus copias en varias zonas, la hora de sus mensajes, sus segmentos, un follower lento y el cleaner.',
        ),
        see: ['admin-cli', 'replication', 'retention', 'compaction'],
      },
      {
        slug: 'no-copies-in-order',
        seconds: 193,
        title: B('No copies, and in order', 'Sin repetidos y en orden'),
        text: B(
          'What the producer does when the network fails: idempotence, the requests in flight, compression, its two metrics and the transactional.id.',
          'Qué hace el productor cuando la red falla: la idempotencia, los pedidos en vuelo, la compresión, sus dos métricas y el transactional.id.',
        ),
        see: ['producer', 'idempotence', 'transactions'],
      },
      {
        slug: 'the-group-changes',
        seconds: 198,
        title: B('The group changes', 'El grupo cambia'),
        text: B(
          'A consumer crashes, another one arrives, and the partitions are shared out again: what is read twice, and what decides it.',
          'Un consumidor se cae, llega otro, y las particiones se reparten de nuevo: qué se lee dos veces, y de qué depende.',
        ),
        see: ['offsets', 'consumer-loop', 'rebalances'],
      },
      {
        slug: 'where-does-the-group-go-on',
        seconds: 224,
        title: B('Where does the group go on from?', '¿Desde dónde sigue el grupo?'),
        text: B(
          'The four offsets of a consumer, the two ways to measure the lag, auto.offset.reset, how to read a topic again and how to stop well.',
          'Los cuatro offsets de un consumidor, las dos maneras de medir el lag, auto.offset.reset, cómo leer un tópico de nuevo y cómo apagar bien.',
        ),
        see: ['offsets', 'consumer-loop', 'rebalances'],
      },
      {
        slug: 'a-line-of-a-file',
        seconds: 164,
        title: B('A line of a file reaches Kafka', 'Una línea de un archivo llega a Kafka'),
        text: B(
          'Kafka Connect inside: the worker, the connector, its task, the transforms, the converter and the source offset.',
          'Kafka Connect por adentro: el worker, el connector, su tarea, los transforms, el converter y el source offset.',
        ),
        see: ['connect', 'connect-deploy'],
      },
      {
        slug: 'a-connector-day-by-day',
        seconds: 146,
        title: B('A connector, day by day', 'Un connector, día a día'),
        text: B(
          'What to do once it works: change its configuration, lose a worker, restart a task that failed and load the whole topic again.',
          'Qué hacer cuando ya anda: cambiarle la configuración, perder un worker, reiniciar una tarea que falló y cargar el tópico entero otra vez.',
        ),
        see: ['connect', 'connect-deploy'],
      },
      {
        slug: 'the-lag-grows',
        seconds: 177,
        title: B('The lag grows: who is slow?', 'El lag crece: ¿quién es el lento?'),
        text: B(
          'Which metrics tell whether the slow one is the consumer or Kafka, and when adding consumers fixes nothing.',
          'Qué métricas dicen si el lento es el consumidor o Kafka, y cuándo sumar consumidores no arregla nada.',
        ),
        see: ['operations', 'consumer-groups'],
      },
      {
        slug: 'add-up-by-customer',
        seconds: 167,
        title: B('Add up by customer', 'Sumar por cliente'),
        text: B(
          'A sum with Kafka Streams in two instances: the change of key, the repartition topic, the state store and its changelog.',
          'Una suma con Kafka Streams en dos instancias: el cambio de clave, el repartition topic, el state store y su changelog.',
        ),
        see: ['streams', 'streams-state', 'streams-internals'],
      },
      {
        slug: 'from-code-to-production',
        seconds: 250,
        title: B('An application, from code to production', 'Una aplicación, del código a producción'),
        text: B(
          'Where a Kafka Streams application runs, its tasks, the functions that are easy to confuse, the windows, the interactive queries and a new version.',
          'Dónde corre una aplicación de Kafka Streams, sus tareas, las funciones que se confunden, las ventanas, las interactive queries y una versión nueva.',
        ),
        see: ['streams-internals', 'time-windows', 'streams-state'],
      },
      {
        slug: 'test-without-a-cluster',
        seconds: 149,
        title: B('Test the sum without a cluster', 'Probar la suma sin un clúster'),
        text: B(
          'TopologyTestDriver, MockProducer and MockConsumer: what each one tests, and what only a real broker can tell you.',
          'TopologyTestDriver, MockProducer y MockConsumer: qué prueba cada uno, y qué te puede decir solamente un broker real.',
        ),
        see: ['testing'],
      },
      {
        slug: 'a-schema-changes',
        seconds: 164,
        title: B('A schema changes: how do you test it?', 'Cambia un schema: ¿cómo lo probás?'),
        text: B(
          'Who is updated first, who registers the new version, several types in one topic, and the tests that show that nothing breaks.',
          'Quién se actualiza primero, quién registra la versión nueva, varios tipos en un tópico, y las pruebas que muestran que no se rompe nada.',
        ),
        see: ['schemas', 'testing'],
      },
    ],
  };
})();

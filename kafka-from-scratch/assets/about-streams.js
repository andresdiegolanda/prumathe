/* The "What Kafka Streams is" page: the problem it solves, what it is and what it is not, streams and
   tables, when it fits and what to keep from it. It opens the unit of Kafka Streams, where the course
   goes from Kafka itself to programming an application, and it is read before its first lesson. It also
   compares it with what the reader already knows: SQL, MapReduce and a relational database.
   Bilingual like the curriculum; scripts/build.mjs puts it in what-kafka-streams-is.html and in the
   course notes, before that lesson, and scripts/check.mjs verifies it. Its two drawings are the model
   'streams-about' of assets/models.js. Product facts come from the sources listed at the end; the
   parts about when it does not fit, and about a database, are the course's own judgment and say so. */
window.KAFKA_ABOUT_STREAMS = (() => {
  const B = (en, es) => ({ en, es });
  return {
    eyebrow: B('A TEN MINUTE READ', 'DIEZ MINUTOS DE LECTURA'),
    title: B('What Kafka Streams is', 'Qué es Kafka Streams'),
    lead: B(
      'Up to here the course was about Kafka itself. This unit is about programming with it: a library that processes events inside your application.',
      'Hasta acá el curso trató de Kafka en sí. Esta unidad trata de programar con él: una biblioteca que procesa eventos adentro de tu aplicación.',
    ),
    problem: {
      title: B('A consumer that has to remember', 'Un consumidor que se tiene que acordar'),
      text: [
        B(
          'The consumer you know reads a record, does something with it and forgets it. That is enough to send an email. It is not enough to say how much each customer of the café has spent: for that, it has to remember the orders that came before.',
          'El consumidor que conocés lee un mensaje, hace algo con él y lo olvida. Para mandar un mail alcanza. Para decir cuánto gastó cada cliente del café no alcanza: se tiene que acordar de los pedidos anteriores.',
        ),
        B(
          'By hand, that memory is a database. For each order, the consumer adds the amount to the total of that customer, in a table, and sends the new total to another topic. It works, and many times it is a good solution. But now each record makes a trip to another server, and after a crash it is up to you to find out whether the last order had already been added.',
          'A mano, esa memoria es una base de datos. Por cada pedido, el consumidor suma el monto al total de ese cliente, en una tabla, y manda el total nuevo a otro tópico. Funciona, y muchas veces es una buena solución. Pero ahora cada mensaje hace un viaje a otro servidor, y después de una caída te toca a vos averiguar si el último pedido ya se había sumado.',
        ),
      ],
      note: B('By hand: the memory is in a database, apart from Kafka and from your application. Select a shape to inspect it.', 'A mano: la memoria está en una base de datos, aparte de Kafka y de tu aplicación. Seleccioná una figura para inspeccionarla.'),
      rule: B('Reading and forgetting is easy. The hard part is to remember, without losing or repeating anything.', 'Leer y olvidar es fácil. Lo difícil es acordarse, sin perder ni repetir nada.'),
    },
    what: {
      title: B('A library that keeps that memory', 'Una biblioteca que lleva esa memoria'),
      text: [
        B(
          'Kafka Streams is a Java library of the Apache Kafka project. You add it to your application, like any other, and you write the steps: read this topic, group by customer, add up, write the result there. That chain of steps is called a topology. The library runs it.',
          'Kafka Streams es una biblioteca de Java del proyecto Apache Kafka. La agregás a tu aplicación, como cualquier otra, y escribís los pasos: leé este tópico, agrupá por cliente, sumá, escribí el resultado allá. Esa cadena de pasos se llama topología. La biblioteca la ejecuta.',
        ),
        B(
          'The totals live in a state store: a small table on the disk of your own application, so there is no trip to another server. Each change of that table is also written to a topic, the changelog. If the machine is lost, another one reads the changelog, rebuilds the table and goes on.',
          'Los totales viven en un state store: una tabla chica en el disco de tu propia aplicación, así que no hay viaje a otro servidor. Cada cambio de esa tabla se escribe también en un tópico, el changelog. Si se pierde la máquina, otra lee el changelog, rehace la tabla y sigue.',
        ),
        B(
          'There is one more topic in the drawing. The orders come with the order as their key, so those of one customer are spread over several partitions. Before adding up, the library writes them again with the customer as the key, in a repartition topic, and reads them back. That way, all the orders of one customer reach the same total.',
          'En el dibujo hay un tópico más. Los pedidos vienen con el pedido como clave, así que los de un mismo cliente están repartidos en varias particiones. Antes de sumar, la biblioteca los vuelve a escribir con el cliente como clave, en un repartition topic, y los lee de nuevo. Así, todos los pedidos de un cliente llegan al mismo total.',
        ),
      ],
      note: B('With Kafka Streams: the topics on the left, in Kafka; the work and the memory on the right, in your application.', 'Con Kafka Streams: los tópicos a la izquierda, en Kafka; el trabajo y la memoria a la derecha, en tu aplicación.'),
      rule: B('Kafka stores the topics. The work is done by your application.', 'Kafka guarda los tópicos. El trabajo lo hace tu aplicación.'),
    },
    compare: {
      title: B('The same job, both ways', 'El mismo trabajo, de las dos formas'),
      headers: [B('What it takes', 'Qué hace falta'), B('By hand', 'A mano'), B('With Kafka Streams', 'Con Kafka Streams')],
      rows: [
        [B('The memory', 'La memoria'), B('A table in a database.', 'Una tabla en una base de datos.'), B('The state store, on the disk of the application.', 'El state store, en el disco de la aplicación.')],
        [B('Its copy', 'Su copia'), B('The backup of the database.', 'El respaldo de la base.'), B('The changelog, a topic of Kafka.', 'El changelog, un tópico de Kafka.')],
        [B('Adding an order', 'Sumar un pedido'), B('An UPDATE that you write.', 'Un UPDATE que escribís vos.'), B('aggregate, one of the operations of the library.', 'aggregate, una de las operaciones de la biblioteca.')],
        [B('More work', 'Más trabajo'), B('More consumers, and a database that can take them.', 'Más consumidores, y una base que los aguante.'), B('More instances of the application, up to as many as the partitions allow.', 'Más instancias de la aplicación, hasta donde den las particiones.')],
        [
          B('After a crash', 'Después de una caída'),
          B('You find out what had already been done.', 'Averiguás qué se había hecho.'),
          B('It goes on from its offsets and its changelog. By default a record can be processed twice; with exactly_once_v2, its effect inside Kafka happens once.', 'Sigue desde sus offsets y su changelog. Por defecto un mensaje se puede procesar dos veces; con exactly_once_v2, su efecto adentro de Kafka ocurre una sola vez.'),
        ],
      ],
    },
    not: {
      title: B('What it is not', 'Lo que no es'),
      items: [
        {
          title: B('It is not a server', 'No es un servidor'),
          text: B('There is no cluster of its own to install. It starts and stops with your application, wherever that runs.', 'No hay un clúster propio que instalar. Arranca y se detiene con tu aplicación, donde sea que corra.'),
        },
        {
          title: B('It is not in the brokers', 'No está en los brokers'),
          text: B('For them, your application is one more consumer and one more producer, with a few extra topics. They run none of your steps.', 'Para ellos, tu aplicación es un consumidor y un productor más, con unos tópicos extra. No ejecutan ninguno de tus pasos.'),
        },
        {
          title: B('It is not Kafka Connect', 'No es Kafka Connect'),
          text: B('Kafka Connect moves data between Kafka and other systems, with configuration. Kafka Streams transforms what is already in Kafka, with code.', 'Kafka Connect mueve datos entre Kafka y otros sistemas, con configuración. Kafka Streams transforma lo que ya está en Kafka, con código.'),
        },
      ],
    },
    duality: {
      title: B('A stream and a table', 'Un stream y una tabla'),
      text: [
        B(
          'The four lessons rest on this pair of ideas. A stream is a list of facts: each record says something that happened, and none replaces another. A table has the current value of each key: a new one replaces the one before. In the code they are called KStream and KTable.',
          'Las cuatro lecciones se apoyan en este par de ideas. Un stream es una lista de hechos: cada mensaje dice algo que pasó, y ninguno reemplaza a otro. Una tabla tiene el valor actual de cada clave: uno nuevo reemplaza al anterior. En el código se llaman KStream y KTable.',
        ),
      ],
      headers: [B('What arrives', 'Qué llega'), B('The stream of orders', 'El stream de pedidos'), B('The table of totals', 'La tabla de totales')],
      rows: [
        [B('c1 spends 100', 'c1 gasta 100'), B('c1 100', 'c1 100'), B('c1 → 100', 'c1 → 100')],
        [B('c2 spends 50', 'c2 gasta 50'), B('c1 100 · c2 50', 'c1 100 · c2 50'), B('c1 → 100 · c2 → 50', 'c1 → 100 · c2 → 50')],
        [B('c1 spends 200', 'c1 gasta 200'), B('c1 100 · c2 50 · c1 200', 'c1 100 · c2 50 · c1 200'), B('c1 → 300 · c2 → 50', 'c1 → 300 · c2 → 50')],
      ],
      after: B(
        'One gives the other. Adding up the stream makes the table, and the changes of the table, one after another, are a stream again. That is what the changelog has, and why the table can be rebuilt from it.',
        'Uno da lugar al otro. Sumar el stream arma la tabla, y los cambios de la tabla, uno tras otro, son otra vez un stream. Eso es lo que tiene el changelog, y por eso la tabla se puede rehacer desde ahí.',
      ),
      rule: B('The stream says what happened. The table says how things are now.', 'El stream dice qué pasó. La tabla dice cómo están las cosas ahora.'),
    },
    known: {
      title: B('If you know SQL or MapReduce', 'Si conocés SQL o MapReduce'),
      text: [
        B(
          'Its operations will sound familiar, and not by chance: the problem is the same. The data is spread over several machines, and you want one result for each key. That takes looking at each piece of data, bringing together those with the same key, and combining them.',
          'Sus operaciones te van a sonar, y no es casualidad: el problema es el mismo. Los datos están repartidos entre varias máquinas, y querés un resultado por clave. Para eso hay que mirar cada dato, juntar los que tienen la misma clave y combinarlos.',
        ),
      ],
      headers: [B('In Kafka Streams', 'En Kafka Streams'), B('In SQL', 'En SQL'), B('In MapReduce', 'En MapReduce')],
      rows: [
        [B('filter, mapValues', 'filter, mapValues'), B('WHERE, and the columns of the SELECT.', 'WHERE, y las columnas del SELECT.'), B('map', 'map')],
        [B('groupBy', 'groupBy'), B('GROUP BY', 'GROUP BY'), B('The shuffle. Here it goes through a topic: the repartition topic.', 'El shuffle. Acá pasa por un tópico: el repartition topic.')],
        [B('count, reduce, aggregate', 'count, reduce, aggregate'), B('COUNT, SUM and the other functions of a GROUP BY.', 'COUNT, SUM y las demás funciones de un GROUP BY.'), B('reduce', 'reduce')],
        [B('join', 'join'), B('JOIN', 'JOIN'), B('A reduce that receives both inputs.', 'Un reduce que recibe las dos entradas.')],
      ],
      after: B(
        'The difference is that a query ends: it reads everything and gives an answer. A topic does not end. So the result is always up to date and never final. What has been added up so far is kept in a state store, and to answer about a stretch of time there are windows.',
        'La diferencia es que una consulta termina: lee todo y da una respuesta. Un tópico no termina. Por eso el resultado está siempre al día y nunca es el definitivo. Lo acumulado se guarda en un state store, y para contestar sobre un tramo de tiempo están las ventanas.',
      ),
    },
    groups: {
      title: B('Three kinds of functions', 'Tres clases de funciones'),
      items: [
        {
          title: B('In and out', 'Entrar y salir'),
          text: B('stream and globalTable read a topic. to writes the result to another one.', 'stream y globalTable leen un tópico. to escribe el resultado en otro.'),
        },
        {
          title: B('Without memory', 'Sin memoria'),
          text: B('filter, mapValues and selectKey look at one record, pass it on, changed or not, and forget it.', 'filter, mapValues y selectKey miran un mensaje, lo pasan, cambiado o no, y lo olvidan.'),
        },
        {
          title: B('With memory', 'Con memoria'),
          text: B('count, reduce, aggregate and join need what came before, so they read a state store.', 'count, reduce, aggregate y join necesitan lo que llegó antes, así que leen un state store.'),
        },
      ],
    },
    database: {
      title: B('And why not a relational database?', '¿Y por qué no una base relacional?'),
      text: [
        B(
          'It is the first thing that comes to mind: save every event in tables, with a design that does not depend on any question, and then ask with SQL. It is a very common way to use Kafka, and for the total of a customer of the café it is what this course would do: a SUM with a WHERE. The two do the work at different moments.',
          'Es lo primero que se le ocurre a uno: guardar todos los eventos en tablas, con un diseño que no dependa de ninguna pregunta, y después consultar con SQL. Es una forma muy común de usar Kafka, y para el total de un cliente del café es lo que haría este curso: un SUM con un WHERE. Las dos hacen la cuenta en momentos distintos.',
        ),
      ],
      headers: [B('The difference', 'La diferencia'), B('Events in a database', 'Eventos en una base'), B('Kafka Streams', 'Kafka Streams')],
      rows: [
        [B('When it does the work', 'Cuándo hace la cuenta'), B('When someone asks.', 'Cuando alguien pregunta.'), B('When the event arrives.', 'Cuando llega el evento.')],
        [B('A new question', 'Una pregunta nueva'), B('You write another query.', 'Escribís otra consulta.'), B('You write another program.', 'Escribís otro programa.')],
        [B('The same question, thousands of times', 'La misma pregunta, miles de veces'), B('It does the work each time, unless you save the result.', 'Hace la cuenta cada vez, salvo que guardes el resultado.'), B('It is already answered.', 'Ya está contestada.')],
        [B('Reacting to something that happens', 'Reaccionar cuando algo pasa'), B('You ask again every so often.', 'Volvés a preguntar cada tanto.'), B('The new result comes out with the event.', 'El resultado nuevo sale con el evento.')],
      ],
      after: B(
        'So Kafka Streams is worth it when the question is known in advance and, besides, there is a reason to have the answer ready: reacting at once, such as stopping a card with five purchases in a minute; so many events that adding them up each time is expensive; or a result that feeds other systems. What nobody foresaw is not lost: the events stay in the topic for as long as its retention says, and another program, or a database, can read them from the start.',
        'Por eso Kafka Streams vale la pena cuando la pregunta se conoce de antemano y, además, hay un motivo para tener la respuesta lista: reaccionar enseguida, como frenar una tarjeta con cinco compras en un minuto; tantos eventos que sumarlos cada vez sale caro; o un resultado que alimenta a otros sistemas. Lo que nadie previó no se pierde: los eventos siguen en el tópico el tiempo que diga su retention, y otro programa, o una base, los puede leer desde el principio.',
      ),
      rule: B(
        'Most teams use both. The topic keeps what happened, a sink connector takes a copy to a database for the open questions, and Kafka Streams is for the few answers that always have to be ready.',
        'Lo habitual es usar las dos. El tópico guarda lo que pasó, un sink connector lleva una copia a una base para las preguntas abiertas, y Kafka Streams queda para las pocas respuestas que tienen que estar siempre listas.',
      ),
    },
    fits: {
      title: B('When it fits', 'Cuándo conviene'),
      items: [
        {
          title: B('Topics go in, topics come out', 'Entran tópicos y salen tópicos'),
          text: B('The data is already in Kafka, and whoever needs the result reads it from there.', 'Los datos ya están en Kafka, y quien necesita el resultado lo lee de ahí.'),
        },
        {
          title: B('The answer depends on the past', 'La respuesta depende de lo anterior'),
          text: B('Totals, counts for each ten minutes, an order together with the data of its customer.', 'Totales, conteos cada diez minutos, un pedido junto con los datos de su cliente.'),
        },
        {
          title: B('It has to be up to date', 'Tiene que estar al día'),
          text: B('The result changes with each event, and not once a night.', 'El resultado cambia con cada evento, y no una vez por noche.'),
        },
      ],
    },
    misfits: {
      title: B('When something else is better', 'Cuándo conviene otra cosa'),
      intro: B('This part is the course’s judgment, not official documentation. Each row says what to use instead.', 'Esta parte es criterio del curso, no documentación oficial. Cada fila dice qué usar en su lugar.'),
      headers: [B('The case', 'El caso'), B('Why not', 'Por qué no'), B('Use instead', 'Usá en su lugar')],
      rows: [
        [B('Each record stands on its own', 'Cada mensaje se resuelve solo'), B('There is nothing to remember, so the library adds pieces and solves nothing.', 'No hay nada que recordar, así que la biblioteca suma piezas y no resuelve nada.'), B('A plain consumer.', 'Un consumidor común.')],
        [B('Each record calls another service', 'Cada mensaje llama a otro servicio'), B('The trip is there anyway, and a Kafka transaction does not cover that call.', 'El viaje está igual, y una transacción de Kafka no cubre esa llamada.'), B('A plain consumer, with an operation that can be repeated.', 'Un consumidor común, con una operación que se pueda repetir.')],
        [B('Many systems ask about the result', 'Muchos sistemas consultan el resultado'), B('Each instance has only its part of the table.', 'Cada instancia tiene solo su parte de la tabla.'), B('Write the result to a topic, and take it to a database with a sink connector.', 'Escribí el resultado en un tópico, y llevalo a una base con un sink connector.')],
        [B('The team does not use Java', 'El equipo no usa Java'), B('It is a library for Java and Scala.', 'Es una biblioteca para Java y Scala.'), B('A consumer in your language, with a database.', 'Un consumidor en tu lenguaje, con una base de datos.')],
      ],
    },
    keep: {
      title: B('What to keep, even if you never program with it', 'Qué llevarte, aunque no programes con ella'),
      intro: B(
        'It has been part of Apache Kafka since version 0.10, of May 2016, and it puts to work what you have already seen: keys, partitions, consumer groups, compaction and transactions. To decide whether to use it, and to talk with whoever does, these five ideas are enough.',
        'Es parte de Apache Kafka desde la versión 0.10, de mayo de 2016, y pone a trabajar lo que ya viste: claves, particiones, consumer groups, compaction y transacciones. Para decidir si usarla, y para hablar con quien la usa, alcanzan estas cinco ideas.',
      ),
      ideas: [
        B('The memory lives in the application, and its copy, in Kafka.', 'La memoria vive en la aplicación, y su copia, en Kafka.'),
        B('Adding up by another key costs one more trip through Kafka.', 'Sumar por otra clave cuesta un viaje más por Kafka.'),
        B('The partitions decide how much can run at the same time.', 'Las particiones deciden cuánto puede correr a la vez.'),
        B('If an instance is lost, another one rebuilds its memory from the changelog.', 'Si se pierde una instancia, otra rehace su memoria desde el changelog.'),
        B('To join two topics by their key, both need the same number of partitions, and the same way of choosing them.', 'Para unir dos tópicos por su clave, los dos necesitan la misma cantidad de particiones, y la misma forma de elegirlas.'),
      ],
    },
    path: {
      title: B('What each lesson does', 'Qué hace cada lección'),
      lessons: [
        ['streams', B('A count for each key, and how it survives a crash.', 'Un conteo por clave, y cómo sobrevive a una caída.')],
        ['streams-state', B('A total for each customer, and an order joined with the data of its customer.', 'Un total por cliente, y un pedido unido con los datos de su cliente.')],
        ['time-windows', B('Counts for each stretch of time, and what to do with an event that comes late.', 'Conteos por tramo de tiempo, y qué hacer con un evento que llega tarde.')],
        ['streams-internals', B('How the work is shared among several instances, and what to do with a record that cannot be read.', 'Cómo se reparte el trabajo entre varias instancias, y qué hacer con un mensaje que no se puede leer.')],
      ],
      start: B('Start with lesson', 'Empezá por la lección'),
      story: B('The journey of a datum, in one image', 'El viaje de un dato, en una imagen'),
      picture: B('See it moving, in its big picture', 'Miralo en movimiento, en su panorama'),
      back: B('Back to the course', 'Volver al inicio'),
    },
    sources: {
      title: B('Sources', 'Fuentes'),
      intro: B('Official pages, checked on', 'Páginas oficiales, contrastadas el'),
      checked: '2026-12-26',
      items: [
        ['Apache Kafka 4.4 · Kafka Streams, introduction', 'https://kafka.apache.org/44/streams/introduction/'],
        ['Apache Kafka 4.4 · Kafka Streams, core concepts', 'https://kafka.apache.org/44/streams/core-concepts/'],
        ['Apache Kafka 4.4 · Kafka Streams, architecture', 'https://kafka.apache.org/44/streams/architecture/'],
        ['Apache · Announcement of Kafka 0.10.0.0 (May 2016)', 'https://mid.mail-archive.com/announce@apache.org/msg03227.html'],
      ],
    },
  };
})();
